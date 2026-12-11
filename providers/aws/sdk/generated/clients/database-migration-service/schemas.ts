// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isInt as Schema_isInt,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  Literal as Schema_Literal,
  Never as Schema_Never,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

export const InvalidResourceStateFault = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(Schema_String),
  }),
);

export type InvalidResourceStateFault = typeof InvalidResourceStateFault.Type;

export const ResourceNotFoundFault = InvalidResourceStateFault;

export type ResourceNotFoundFault = typeof ResourceNotFoundFault.Type;

export const ApplyPendingMaintenanceActionMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReplicationInstanceArn: Schema_String,
      ApplyAction: Schema_String,
      OptInType: Schema_String,
    }),
  );

export type ApplyPendingMaintenanceActionMessage =
  typeof ApplyPendingMaintenanceActionMessage.Type;

export const AccessDeniedFault = InvalidResourceStateFault;

export type AccessDeniedFault = typeof AccessDeniedFault.Type;

export const CancelReplicationTaskAssessmentRunMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReplicationTaskAssessmentRunArn: Schema_String,
    }),
  );

export type CancelReplicationTaskAssessmentRunMessage =
  typeof CancelReplicationTaskAssessmentRunMessage.Type;

export const FailedDependencyFault = InvalidResourceStateFault;

export type FailedDependencyFault = typeof FailedDependencyFault.Type;

export const InvalidOperationFault = InvalidResourceStateFault;

export type InvalidOperationFault = typeof InvalidOperationFault.Type;

export const ResourceAlreadyExistsFault = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(Schema_String),
    resourceArn: Schema_optionalKey(Schema_String),
  }),
);

export type ResourceAlreadyExistsFault = typeof ResourceAlreadyExistsFault.Type;

export const ResourceQuotaExceededFault = InvalidResourceStateFault;

export type ResourceQuotaExceededFault = typeof ResourceQuotaExceededFault.Type;

export const KMSKeyNotAccessibleFault = InvalidResourceStateFault;

export type KMSKeyNotAccessibleFault = typeof KMSKeyNotAccessibleFault.Type;

export const S3AccessDeniedFault = InvalidResourceStateFault;

export type S3AccessDeniedFault = typeof S3AccessDeniedFault.Type;

export const KMSAccessDeniedFault = InvalidResourceStateFault;

export type KMSAccessDeniedFault = typeof KMSAccessDeniedFault.Type;

export const KMSDisabledFault = InvalidResourceStateFault;

export type KMSDisabledFault = typeof KMSDisabledFault.Type;

export const KMSInvalidStateFault = InvalidResourceStateFault;

export type KMSInvalidStateFault = typeof KMSInvalidStateFault.Type;

export const KMSNotFoundFault = InvalidResourceStateFault;

export type KMSNotFoundFault = typeof KMSNotFoundFault.Type;

export const KMSThrottlingFault = InvalidResourceStateFault;

export type KMSThrottlingFault = typeof KMSThrottlingFault.Type;

export const SNSInvalidTopicFault = InvalidResourceStateFault;

export type SNSInvalidTopicFault = typeof SNSInvalidTopicFault.Type;

export const SNSNoAuthorizationFault = InvalidResourceStateFault;

export type SNSNoAuthorizationFault = typeof SNSNoAuthorizationFault.Type;

export const CreateFleetAdvisorCollectorRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CollectorName: Schema_String,
      Description: Schema_optionalKey(Schema_String),
      ServiceAccessRoleArn: Schema_String,
      S3BucketName: Schema_String,
    }),
  );

export type CreateFleetAdvisorCollectorRequest =
  typeof CreateFleetAdvisorCollectorRequest.Type;

export const CreateFleetAdvisorCollectorResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CollectorReferencedId: Schema_optionalKey(Schema_String),
      CollectorName: Schema_optionalKey(Schema_String),
      Description: Schema_optionalKey(Schema_String),
      ServiceAccessRoleArn: Schema_optionalKey(Schema_String),
      S3BucketName: Schema_optionalKey(Schema_String),
    }),
  );

export type CreateFleetAdvisorCollectorResponse =
  typeof CreateFleetAdvisorCollectorResponse.Type;

export const S3ResourceNotFoundFault = InvalidResourceStateFault;

export type S3ResourceNotFoundFault = typeof S3ResourceNotFoundFault.Type;

export const InvalidSubnet = InvalidResourceStateFault;

export type InvalidSubnet = typeof InvalidSubnet.Type;

export const ReplicationSubnetGroupDoesNotCoverEnoughAZs =
  InvalidResourceStateFault;

export type ReplicationSubnetGroupDoesNotCoverEnoughAZs =
  typeof ReplicationSubnetGroupDoesNotCoverEnoughAZs.Type;

export const InsufficientResourceCapacityFault = InvalidResourceStateFault;

export type InsufficientResourceCapacityFault =
  typeof InsufficientResourceCapacityFault.Type;

export const StorageQuotaExceededFault = InvalidResourceStateFault;

export type StorageQuotaExceededFault = typeof StorageQuotaExceededFault.Type;

export const DeleteCertificateMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CertificateArn: Schema_String,
  }),
);

export type DeleteCertificateMessage = typeof DeleteCertificateMessage.Type;

export const DeleteConnectionMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EndpointArn: Schema_String,
    ReplicationInstanceArn: Schema_String,
  }),
);

export type DeleteConnectionMessage = typeof DeleteConnectionMessage.Type;

export const DeleteDataMigrationMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataMigrationIdentifier: Schema_String,
  }),
);

export type DeleteDataMigrationMessage = typeof DeleteDataMigrationMessage.Type;

export const DeleteDataProviderMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataProviderIdentifier: Schema_String,
  }),
);

export type DeleteDataProviderMessage = typeof DeleteDataProviderMessage.Type;

export const DeleteEndpointMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EndpointArn: Schema_String,
  }),
);

export type DeleteEndpointMessage = typeof DeleteEndpointMessage.Type;

export const DeleteEventSubscriptionMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SubscriptionName: Schema_String,
    }),
);

export type DeleteEventSubscriptionMessage =
  typeof DeleteEventSubscriptionMessage.Type;

export const DeleteCollectorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CollectorReferencedId: Schema_String,
  }),
);

export type DeleteCollectorRequest = typeof DeleteCollectorRequest.Type;

export const CollectorNotFoundFault = InvalidResourceStateFault;

export type CollectorNotFoundFault = typeof CollectorNotFoundFault.Type;

export const DeleteFleetAdvisorDatabasesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DatabaseIds: Schema_Array(Schema_String),
    }),
  );

export type DeleteFleetAdvisorDatabasesRequest =
  typeof DeleteFleetAdvisorDatabasesRequest.Type;

export const DeleteFleetAdvisorDatabasesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DatabaseIds: Schema_optionalKey(Schema_Array(Schema_String)),
    }),
  );

export type DeleteFleetAdvisorDatabasesResponse =
  typeof DeleteFleetAdvisorDatabasesResponse.Type;

export const DeleteInstanceProfileMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceProfileIdentifier: Schema_String,
    }),
);

export type DeleteInstanceProfileMessage =
  typeof DeleteInstanceProfileMessage.Type;

export const DeleteMigrationProjectMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MigrationProjectIdentifier: Schema_String,
    }),
);

export type DeleteMigrationProjectMessage =
  typeof DeleteMigrationProjectMessage.Type;

export const DeleteReplicationConfigMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ReplicationConfigArn: Schema_String,
    }),
);

export type DeleteReplicationConfigMessage =
  typeof DeleteReplicationConfigMessage.Type;

export const DeleteReplicationInstanceMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReplicationInstanceArn: Schema_String,
    }),
  );

export type DeleteReplicationInstanceMessage =
  typeof DeleteReplicationInstanceMessage.Type;

export const DeleteReplicationSubnetGroupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReplicationSubnetGroupIdentifier: Schema_String,
    }),
  );

export type DeleteReplicationSubnetGroupMessage =
  typeof DeleteReplicationSubnetGroupMessage.Type;

export const DeleteReplicationTaskMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ReplicationTaskArn: Schema_String,
    }),
);

export type DeleteReplicationTaskMessage =
  typeof DeleteReplicationTaskMessage.Type;

export const DeleteReplicationTaskAssessmentRunMessage =
  CancelReplicationTaskAssessmentRunMessage;

export type DeleteReplicationTaskAssessmentRunMessage =
  typeof DeleteReplicationTaskAssessmentRunMessage.Type;

export const DescribeAccountAttributesMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, Schema_Never),
  );

export type DescribeAccountAttributesMessage =
  typeof DescribeAccountAttributesMessage.Type;

export const DescribeApplicableIndividualAssessmentsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IndividualAssessmentNames: Schema_optionalKey(
        Schema_Array(Schema_String),
      ),
      Marker: Schema_optionalKey(Schema_String),
    }),
  );

export type DescribeApplicableIndividualAssessmentsResponse =
  typeof DescribeApplicableIndividualAssessmentsResponse.Type;

export const DescribeConversionConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MigrationProjectIdentifier: Schema_optionalKey(Schema_String),
      ConversionConfiguration: Schema_optionalKey(Schema_String),
    }),
  );

export type DescribeConversionConfigurationResponse =
  typeof DescribeConversionConfigurationResponse.Type;

export const DescribeEndpointSettingsMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EngineName: Schema_String,
      MaxRecords: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      Marker: Schema_optionalKey(Schema_String),
    }),
);

export type DescribeEndpointSettingsMessage =
  typeof DescribeEndpointSettingsMessage.Type;

export const DescribeEngineVersionsMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MaxRecords: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      Marker: Schema_optionalKey(Schema_String),
    }),
);

export type DescribeEngineVersionsMessage =
  typeof DescribeEngineVersionsMessage.Type;

export const DescribeFleetAdvisorLsaAnalysisRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MaxRecords: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      NextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type DescribeFleetAdvisorLsaAnalysisRequest =
  typeof DescribeFleetAdvisorLsaAnalysisRequest.Type;

export const DescribeOrderableReplicationInstancesMessage =
  DescribeEngineVersionsMessage;

export type DescribeOrderableReplicationInstancesMessage =
  typeof DescribeOrderableReplicationInstancesMessage.Type;

export const DescribeRefreshSchemasStatusMessage = DeleteEndpointMessage;

export type DescribeRefreshSchemasStatusMessage =
  typeof DescribeRefreshSchemasStatusMessage.Type;

export const DescribeReplicationInstanceTaskLogsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReplicationInstanceArn: Schema_String,
      MaxRecords: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      Marker: Schema_optionalKey(Schema_String),
    }),
  );

export type DescribeReplicationInstanceTaskLogsMessage =
  typeof DescribeReplicationInstanceTaskLogsMessage.Type;

export const DescribeReplicationTaskAssessmentResultsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReplicationTaskArn: Schema_optionalKey(Schema_String),
      MaxRecords: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      Marker: Schema_optionalKey(Schema_String),
    }),
  );

export type DescribeReplicationTaskAssessmentResultsMessage =
  typeof DescribeReplicationTaskAssessmentResultsMessage.Type;

export const DescribeSchemasMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EndpointArn: Schema_String,
    MaxRecords: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    Marker: Schema_optionalKey(Schema_String),
  }),
);

export type DescribeSchemasMessage = typeof DescribeSchemasMessage.Type;

export const DescribeSchemasResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Marker: Schema_optionalKey(Schema_String),
    Schemas: Schema_optionalKey(Schema_Array(Schema_String)),
  }),
);

export type DescribeSchemasResponse = typeof DescribeSchemasResponse.Type;

export const GetTargetSelectionRulesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TargetSelectionRules: Schema_optionalKey(Schema_String),
    }),
);

export type GetTargetSelectionRulesResponse =
  typeof GetTargetSelectionRulesResponse.Type;

export const InvalidCertificateFault = InvalidResourceStateFault;

export type InvalidCertificateFault = typeof InvalidCertificateFault.Type;

export const ListTagsForResourceMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_optionalKey(Schema_String),
    ResourceArnList: Schema_optionalKey(Schema_Array(Schema_String)),
  }),
);

export type ListTagsForResourceMessage = typeof ListTagsForResourceMessage.Type;

export const ModifyConversionConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MigrationProjectIdentifier: Schema_optionalKey(Schema_String),
    }),
  );

export type ModifyConversionConfigurationResponse =
  typeof ModifyConversionConfigurationResponse.Type;

export const ModifyEventSubscriptionMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SubscriptionName: Schema_String,
      SnsTopicArn: Schema_optionalKey(Schema_String),
      SourceType: Schema_optionalKey(Schema_String),
      EventCategories: Schema_optionalKey(Schema_Array(Schema_String)),
      Enabled: Schema_optionalKey(Schema_Boolean),
    }),
);

export type ModifyEventSubscriptionMessage =
  typeof ModifyEventSubscriptionMessage.Type;

export const ModifyInstanceProfileMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceProfileIdentifier: Schema_String,
      AvailabilityZone: Schema_optionalKey(Schema_String),
      KmsKeyArn: Schema_optionalKey(Schema_String),
      PubliclyAccessible: Schema_optionalKey(Schema_Boolean),
      NetworkType: Schema_optionalKey(Schema_String),
      InstanceProfileName: Schema_optionalKey(Schema_String),
      Description: Schema_optionalKey(Schema_String),
      SubnetGroupIdentifier: Schema_optionalKey(Schema_String),
      VpcSecurityGroups: Schema_optionalKey(Schema_Array(Schema_String)),
    }),
);

export type ModifyInstanceProfileMessage =
  typeof ModifyInstanceProfileMessage.Type;

export const UpgradeDependencyFailureFault = InvalidResourceStateFault;

export type UpgradeDependencyFailureFault =
  typeof UpgradeDependencyFailureFault.Type;

export const ModifyReplicationSubnetGroupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReplicationSubnetGroupIdentifier: Schema_String,
      ReplicationSubnetGroupDescription: Schema_optionalKey(Schema_String),
      SubnetIds: Schema_Array(Schema_String),
    }),
  );

export type ModifyReplicationSubnetGroupMessage =
  typeof ModifyReplicationSubnetGroupMessage.Type;

export const SubnetAlreadyInUse = InvalidResourceStateFault;

export type SubnetAlreadyInUse = typeof SubnetAlreadyInUse.Type;

export const MoveReplicationTaskMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReplicationTaskArn: Schema_String,
    TargetReplicationInstanceArn: Schema_String,
  }),
);

export type MoveReplicationTaskMessage = typeof MoveReplicationTaskMessage.Type;

export const RebootReplicationInstanceMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReplicationInstanceArn: Schema_String,
      ForceFailover: Schema_optionalKey(Schema_Boolean),
      ForcePlannedFailover: Schema_optionalKey(Schema_Boolean),
    }),
  );

export type RebootReplicationInstanceMessage =
  typeof RebootReplicationInstanceMessage.Type;

export const RefreshSchemasMessage = DeleteConnectionMessage;

export type RefreshSchemasMessage = typeof RefreshSchemasMessage.Type;

export const ReloadReplicationTablesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ReplicationConfigArn: Schema_optionalKey(Schema_String),
    }),
);

export type ReloadReplicationTablesResponse =
  typeof ReloadReplicationTablesResponse.Type;

export const ReloadTablesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReplicationTaskArn: Schema_optionalKey(Schema_String),
  }),
);

export type ReloadTablesResponse = typeof ReloadTablesResponse.Type;

export const RemoveTagsFromResourceMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceArn: Schema_String,
      TagKeys: Schema_Array(Schema_String),
    }),
);

export type RemoveTagsFromResourceMessage =
  typeof RemoveTagsFromResourceMessage.Type;

export const Unit = DescribeAccountAttributesMessage;

export type Unit = typeof Unit.Type;

export const RunFleetAdvisorLsaAnalysisResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LsaAnalysisId: Schema_optionalKey(Schema_String),
      Status: Schema_optionalKey(Schema_String),
    }),
  );

export type RunFleetAdvisorLsaAnalysisResponse =
  typeof RunFleetAdvisorLsaAnalysisResponse.Type;

export const StartExtensionPackAssociationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RequestIdentifier: Schema_optionalKey(Schema_String),
    }),
  );

export type StartExtensionPackAssociationResponse =
  typeof StartExtensionPackAssociationResponse.Type;

export const StartMetadataModelAssessmentResponse =
  StartExtensionPackAssociationResponse;

export type StartMetadataModelAssessmentResponse =
  typeof StartMetadataModelAssessmentResponse.Type;

export const StartMetadataModelConversionResponse =
  StartExtensionPackAssociationResponse;

export type StartMetadataModelConversionResponse =
  typeof StartMetadataModelConversionResponse.Type;

export const StartMetadataModelCreationResponse =
  StartExtensionPackAssociationResponse;

export type StartMetadataModelCreationResponse =
  typeof StartMetadataModelCreationResponse.Type;

export const StartMetadataModelExportAsScriptResponse =
  StartExtensionPackAssociationResponse;

export type StartMetadataModelExportAsScriptResponse =
  typeof StartMetadataModelExportAsScriptResponse.Type;

export const StartMetadataModelExportToTargetResponse =
  StartExtensionPackAssociationResponse;

export type StartMetadataModelExportToTargetResponse =
  typeof StartMetadataModelExportToTargetResponse.Type;

export const StartMetadataModelImportResponse =
  StartExtensionPackAssociationResponse;

export type StartMetadataModelImportResponse =
  typeof StartMetadataModelImportResponse.Type;

export const StartReplicationMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReplicationConfigArn: Schema_String,
    StartReplicationType: Schema_String,
    PremigrationAssessmentSettings: Schema_optionalKey(Schema_String),
    CdcStartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CdcStartPosition: Schema_optionalKey(Schema_String),
    CdcStopPosition: Schema_optionalKey(Schema_String),
  }),
);

export type StartReplicationMessage = typeof StartReplicationMessage.Type;

export const StartReplicationTaskAssessmentMessage =
  DeleteReplicationTaskMessage;

export type StartReplicationTaskAssessmentMessage =
  typeof StartReplicationTaskAssessmentMessage.Type;

export const KMSFault = InvalidResourceStateFault;

export type KMSFault = typeof KMSFault.Type;

export const StopDataMigrationMessage = DeleteDataMigrationMessage;

export type StopDataMigrationMessage = typeof StopDataMigrationMessage.Type;

export const StopReplicationMessage = DeleteReplicationConfigMessage;

export type StopReplicationMessage = typeof StopReplicationMessage.Type;

export const StopReplicationTaskMessage = DeleteReplicationTaskMessage;

export type StopReplicationTaskMessage = typeof StopReplicationTaskMessage.Type;

export const TestConnectionMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReplicationInstanceArn: Schema_String,
    EndpointArn: Schema_String,
  }),
);

export type TestConnectionMessage = typeof TestConnectionMessage.Type;

export const UpdateSubscriptionsToEventBridgeMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ForceMove: Schema_optionalKey(Schema_Boolean),
    }),
  );

export type UpdateSubscriptionsToEventBridgeMessage =
  typeof UpdateSubscriptionsToEventBridgeMessage.Type;

export const UpdateSubscriptionsToEventBridgeResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Result: Schema_optionalKey(Schema_String),
    }),
  );

export type UpdateSubscriptionsToEventBridgeResponse =
  typeof UpdateSubscriptionsToEventBridgeResponse.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_optionalKey(Schema_String),
    Value: Schema_optionalKey(Schema_String),
    ResourceArn: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const BatchStartRecommendationsErrorEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DatabaseId: Schema_optionalKey(Schema_String),
      Message: Schema_optionalKey(Schema_String),
      Code: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "BatchStartRecommendationsErrorEntry" }),
  );

export type BatchStartRecommendationsErrorEntry =
  typeof BatchStartRecommendationsErrorEntry.Type;

export const MigrationProjectIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(255).annotate({
      identifier: "MigrationProjectIdentifier",
    }),
  ),
);

export type MigrationProjectIdentifier = typeof MigrationProjectIdentifier.Type;

export const MigrationTypeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("full-load"),
    Schema_Literal("cdc"),
    Schema_Literal("full-load-and-cdc"),
  ]).annotate({ identifier: "MigrationTypeValue" }),
);

export type MigrationTypeValue = typeof MigrationTypeValue.Type;

export const SourceDataSetting = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CDCStartPosition: Schema_optionalKey(Schema_String),
    CDCStartTime: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    CDCStopTime: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    SlotName: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "SourceDataSetting" }),
);

export type SourceDataSetting = typeof SourceDataSetting.Type;

export const ReplicationEndpointTypeValue = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([Schema_Literal("source"), Schema_Literal("target")]).annotate(
      { identifier: "ReplicationEndpointTypeValue" },
    ),
);

export type ReplicationEndpointTypeValue =
  typeof ReplicationEndpointTypeValue.Type;

export const DmsSslModeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("none"),
    Schema_Literal("require"),
    Schema_Literal("verify-ca"),
    Schema_Literal("verify-full"),
  ]).annotate({ identifier: "DmsSslModeValue" }),
);

export type DmsSslModeValue = typeof DmsSslModeValue.Type;

export const DynamoDbSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServiceAccessRoleArn: Schema_String,
  }).annotate({ identifier: "DynamoDbSettings" }),
);

export type DynamoDbSettings = typeof DynamoDbSettings.Type;

export const DmsTransferSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServiceAccessRoleArn: Schema_optionalKey(Schema_String),
    BucketName: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "DmsTransferSettings" }),
);

export type DmsTransferSettings = typeof DmsTransferSettings.Type;

export const ElasticsearchSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServiceAccessRoleArn: Schema_String,
    EndpointUri: Schema_String,
    FullLoadErrorPercentage: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ErrorRetryDuration: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    UseNewMappingType: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "ElasticsearchSettings" }),
);

export type ElasticsearchSettings = typeof ElasticsearchSettings.Type;

export const NeptuneSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServiceAccessRoleArn: Schema_optionalKey(Schema_String),
    S3BucketName: Schema_String,
    S3BucketFolder: Schema_String,
    ErrorRetryDuration: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    MaxFileSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    MaxRetryCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    IamAuthEnabled: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "NeptuneSettings" }),
);

export type NeptuneSettings = typeof NeptuneSettings.Type;

export const SybaseSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatabaseName: Schema_optionalKey(Schema_String),
    Password: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    Port: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ServerName: Schema_optionalKey(Schema_String),
    Username: Schema_optionalKey(Schema_String),
    SecretsManagerAccessRoleArn: Schema_optionalKey(Schema_String),
    SecretsManagerSecretId: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "SybaseSettings" }),
);

export type SybaseSettings = typeof SybaseSettings.Type;

export const IBMDb2Settings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatabaseName: Schema_optionalKey(Schema_String),
    Password: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    Port: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ServerName: Schema_optionalKey(Schema_String),
    SetDataCaptureChanges: Schema_optionalKey(Schema_Boolean),
    CurrentLsn: Schema_optionalKey(Schema_String),
    MaxKBytesPerRead: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    Username: Schema_optionalKey(Schema_String),
    SecretsManagerAccessRoleArn: Schema_optionalKey(Schema_String),
    SecretsManagerSecretId: Schema_optionalKey(Schema_String),
    LoadTimeout: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    WriteBufferSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    MaxFileSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    KeepCsvFiles: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "IBMDb2Settings" }),
);

export type IBMDb2Settings = typeof IBMDb2Settings.Type;

export const TimestreamSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatabaseName: Schema_String,
    MemoryDuration: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
    ),
    MagneticDuration: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
    ),
    CdcInsertsAndUpdates: Schema_optionalKey(Schema_Boolean),
    EnableMagneticStoreWrites: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "TimestreamSettings" }),
);

export type TimestreamSettings = typeof TimestreamSettings.Type;

export const EventSubscription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CustomerAwsId: Schema_optionalKey(Schema_String),
    CustSubscriptionId: Schema_optionalKey(Schema_String),
    SnsTopicArn: Schema_optionalKey(Schema_String),
    Status: Schema_optionalKey(Schema_String),
    SubscriptionCreationTime: Schema_optionalKey(Schema_String),
    SourceType: Schema_optionalKey(Schema_String),
    SourceIdsList: Schema_optionalKey(Schema_Array(Schema_String)),
    EventCategoriesList: Schema_optionalKey(Schema_Array(Schema_String)),
    Enabled: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
  }).annotate({ identifier: "EventSubscription" }),
);

export type EventSubscription = typeof EventSubscription.Type;

export const InstanceProfile = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceProfileArn: Schema_optionalKey(Schema_String),
    AvailabilityZone: Schema_optionalKey(Schema_String),
    KmsKeyArn: Schema_optionalKey(Schema_String),
    PubliclyAccessible: Schema_optionalKey(Schema_Boolean),
    NetworkType: Schema_optionalKey(Schema_String),
    InstanceProfileName: Schema_optionalKey(Schema_String),
    Description: Schema_optionalKey(Schema_String),
    InstanceProfileCreationTime: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    SubnetGroupIdentifier: Schema_optionalKey(Schema_String),
    VpcSecurityGroups: Schema_optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "InstanceProfile" }),
);

export type InstanceProfile = typeof InstanceProfile.Type;

export const DataProviderDescriptorDefinition =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DataProviderIdentifier: Schema_String,
      SecretsManagerSecretId: Schema_optionalKey(Schema_String),
      SecretsManagerAccessRoleArn: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "DataProviderDescriptorDefinition" }),
  );

export type DataProviderDescriptorDefinition =
  typeof DataProviderDescriptorDefinition.Type;

export const SCApplicationAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S3BucketPath: Schema_optionalKey(Schema_String),
    S3BucketRoleArn: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "SCApplicationAttributes" }),
);

export type SCApplicationAttributes = typeof SCApplicationAttributes.Type;

export const ComputeConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AvailabilityZone: Schema_optionalKey(Schema_String),
    DnsNameServers: Schema_optionalKey(Schema_String),
    KmsKeyId: Schema_optionalKey(Schema_String),
    MaxCapacityUnits: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    MinCapacityUnits: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    MultiAZ: Schema_optionalKey(Schema_Boolean),
    PreferredMaintenanceWindow: Schema_optionalKey(Schema_String),
    ReplicationSubnetGroupId: Schema_optionalKey(Schema_String),
    VpcSecurityGroupIds: Schema_optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "ComputeConfig" }),
);

export type ComputeConfig = typeof ComputeConfig.Type;

export const ReplicationInstanceClass = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(30).annotate({
      identifier: "ReplicationInstanceClass",
    }),
  ),
);

export type ReplicationInstanceClass = typeof ReplicationInstanceClass.Type;

export const KerberosAuthenticationSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      KeyCacheSecretId: Schema_optionalKey(Schema_String),
      KeyCacheSecretIamArn: Schema_optionalKey(Schema_String),
      Krb5FileContents: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "KerberosAuthenticationSettings" }),
);

export type KerberosAuthenticationSettings =
  typeof KerberosAuthenticationSettings.Type;

export const Certificate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CertificateIdentifier: Schema_optionalKey(Schema_String),
    CertificateCreationDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CertificatePem: Schema_optionalKey(Schema_String),
    CertificateWallet: Schema_optionalKey(Schema_String),
    CertificateArn: Schema_optionalKey(Schema_String),
    CertificateOwner: Schema_optionalKey(Schema_String),
    ValidFromDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ValidToDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SigningAlgorithm: Schema_optionalKey(Schema_String),
    KeyLength: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    KmsKeyId: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "Certificate" }),
);

export type Certificate = typeof Certificate.Type;

export const Connection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReplicationInstanceArn: Schema_optionalKey(Schema_String),
    EndpointArn: Schema_optionalKey(Schema_String),
    Status: Schema_optionalKey(Schema_String),
    LastFailureMessage: Schema_optionalKey(Schema_String),
    EndpointIdentifier: Schema_optionalKey(Schema_String),
    ReplicationInstanceIdentifier: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "Connection" }),
);

export type Connection = typeof Connection.Type;

export const AccountQuota = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountQuotaName: Schema_optionalKey(Schema_String),
    Used: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    Max: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
  }).annotate({ identifier: "AccountQuota" }),
);

export type AccountQuota = typeof AccountQuota.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String,
    Values: Schema_Array(Schema_String),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = typeof Filter.Type;

export const Marker = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024).annotate({ identifier: "Marker" }),
  ),
);

export type Marker = typeof Marker.Type;

export const EventCategoryGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SourceType: Schema_optionalKey(Schema_String),
    EventCategories: Schema_optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "EventCategoryGroup" }),
);

export type EventCategoryGroup = typeof EventCategoryGroup.Type;

export const SourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("replication-instance").annotate({ identifier: "SourceType" }),
);

export type SourceType = typeof SourceType.Type;

export const FleetAdvisorLsaAnalysisResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      LsaAnalysisId: Schema_optionalKey(Schema_String),
      Status: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "FleetAdvisorLsaAnalysisResponse" }),
);

export type FleetAdvisorLsaAnalysisResponse =
  typeof FleetAdvisorLsaAnalysisResponse.Type;

export const FleetAdvisorSchemaObjectResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SchemaId: Schema_optionalKey(Schema_String),
      ObjectType: Schema_optionalKey(Schema_String),
      NumberOfObjects: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
      CodeLineCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
      CodeSize: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
    }).annotate({ identifier: "FleetAdvisorSchemaObjectResponse" }),
  );

export type FleetAdvisorSchemaObjectResponse =
  typeof FleetAdvisorSchemaObjectResponse.Type;

export const OriginTypeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("SOURCE"), Schema_Literal("TARGET")]).annotate({
    identifier: "OriginTypeValue",
  }),
);

export type OriginTypeValue = typeof OriginTypeValue.Type;

export const MetadataModelReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MetadataModelName: Schema_optionalKey(Schema_String),
    SelectionRules: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "MetadataModelReference" }),
);

export type MetadataModelReference = typeof MetadataModelReference.Type;

export const Limitation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatabaseId: Schema_optionalKey(Schema_String),
    EngineName: Schema_optionalKey(Schema_String),
    Name: Schema_optionalKey(Schema_String),
    Description: Schema_optionalKey(Schema_String),
    Impact: Schema_optionalKey(Schema_String),
    Type: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "Limitation" }),
);

export type Limitation = typeof Limitation.Type;

export const ReplicationInstanceTaskLog = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReplicationTaskName: Schema_optionalKey(Schema_String),
    ReplicationTaskArn: Schema_optionalKey(Schema_String),
    ReplicationInstanceTaskLogSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
  }).annotate({ identifier: "ReplicationInstanceTaskLog" }),
);

export type ReplicationInstanceTaskLog = typeof ReplicationInstanceTaskLog.Type;

export const TableStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SchemaName: Schema_optionalKey(Schema_String),
    TableName: Schema_optionalKey(Schema_String),
    Inserts: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    Deletes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    Updates: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    Ddls: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    AppliedInserts: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    AppliedDeletes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    AppliedUpdates: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    AppliedDdls: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    FullLoadRows: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    FullLoadCondtnlChkFailedRows: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    FullLoadErrorRows: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    FullLoadStartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    FullLoadEndTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    FullLoadReloaded: Schema_optionalKey(Schema_Boolean),
    LastUpdateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    TableState: Schema_optionalKey(Schema_String),
    ValidationPendingRecords: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    ValidationFailedRecords: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    ValidationSuspendedRecords: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    ValidationState: Schema_optionalKey(Schema_String),
    ValidationStateDetails: Schema_optionalKey(Schema_String),
    ResyncState: Schema_optionalKey(Schema_String),
    ResyncRowsAttempted: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    ResyncRowsSucceeded: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    ResyncRowsFailed: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    ResyncProgress: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "TableStatistics" }),
);

export type TableStatistics = typeof TableStatistics.Type;

export const ReplicationTaskAssessmentResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ReplicationTaskIdentifier: Schema_optionalKey(Schema_String),
      ReplicationTaskArn: Schema_optionalKey(Schema_String),
      ReplicationTaskLastAssessmentDate: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      AssessmentStatus: Schema_optionalKey(Schema_String),
      AssessmentResultsFile: Schema_optionalKey(Schema_String),
      AssessmentResults: Schema_optionalKey(Schema_String),
      S3ObjectUrl: Schema_optionalKey(
        Schema_String.annotate({ format: "password" }),
      ),
    }).annotate({ identifier: "ReplicationTaskAssessmentResult" }),
);

export type ReplicationTaskAssessmentResult =
  typeof ReplicationTaskAssessmentResult.Type;

export const ReplicationTaskIndividualAssessment =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReplicationTaskIndividualAssessmentArn: Schema_optionalKey(Schema_String),
      ReplicationTaskAssessmentRunArn: Schema_optionalKey(Schema_String),
      IndividualAssessmentName: Schema_optionalKey(Schema_String),
      Status: Schema_optionalKey(Schema_String),
      ReplicationTaskIndividualAssessmentStartDate: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "ReplicationTaskIndividualAssessment" }),
  );

export type ReplicationTaskIndividualAssessment =
  typeof ReplicationTaskIndividualAssessment.Type;

export const AssessmentReportType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("pdf"), Schema_Literal("csv")]).annotate({
    identifier: "AssessmentReportType",
  }),
);

export type AssessmentReportType = typeof AssessmentReportType.Type;

export const ExportMetadataModelAssessmentResultEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      S3ObjectKey: Schema_optionalKey(Schema_String),
      ObjectURL: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "ExportMetadataModelAssessmentResultEntry" }),
  );

export type ExportMetadataModelAssessmentResultEntry =
  typeof ExportMetadataModelAssessmentResultEntry.Type;

export const TableToReload = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SchemaName: Schema_String,
    TableName: Schema_String,
  }).annotate({ identifier: "TableToReload" }),
);

export type TableToReload = typeof TableToReload.Type;

export const ReloadOptionValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("data-reload"),
    Schema_Literal("validate-only"),
  ]).annotate({ identifier: "ReloadOptionValue" }),
);

export type ReloadOptionValue = typeof ReloadOptionValue.Type;

export const StartReplicationMigrationTypeValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("reload-target"),
      Schema_Literal("resume-processing"),
      Schema_Literal("start-replication"),
    ]).annotate({ identifier: "StartReplicationMigrationTypeValue" }),
  );

export type StartReplicationMigrationTypeValue =
  typeof StartReplicationMigrationTypeValue.Type;

export const RecommendationSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceSizingType: Schema_String,
    WorkloadType: Schema_String,
  }).annotate({ identifier: "RecommendationSettings" }),
);

export type RecommendationSettings = typeof RecommendationSettings.Type;

export const StartReplicationTaskTypeValue = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("start-replication"),
      Schema_Literal("resume-processing"),
      Schema_Literal("reload-target"),
    ]).annotate({ identifier: "StartReplicationTaskTypeValue" }),
);

export type StartReplicationTaskTypeValue =
  typeof StartReplicationTaskTypeValue.Type;

export const PendingMaintenanceAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Action: Schema_optionalKey(Schema_String),
    AutoAppliedAfterDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ForcedApplyDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    OptInStatus: Schema_optionalKey(Schema_String),
    CurrentApplyDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Description: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "PendingMaintenanceAction" }),
);

export type PendingMaintenanceAction = typeof PendingMaintenanceAction.Type;

export const ExportSqlDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S3ObjectKey: Schema_optionalKey(Schema_String),
    ObjectURL: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "ExportSqlDetails" }),
);

export type ExportSqlDetails = typeof ExportSqlDetails.Type;

export const ReplicationTaskAssessmentRunProgress =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IndividualAssessmentCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
      IndividualAssessmentCompletedCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
    }).annotate({ identifier: "ReplicationTaskAssessmentRunProgress" }),
  );

export type ReplicationTaskAssessmentRunProgress =
  typeof ReplicationTaskAssessmentRunProgress.Type;

export const ReplicationTaskAssessmentRunResultStatistic =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Passed: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
      Failed: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
      Error: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
      Warning: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
      Cancelled: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
      Skipped: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
    }).annotate({ identifier: "ReplicationTaskAssessmentRunResultStatistic" }),
  );

export type ReplicationTaskAssessmentRunResultStatistic =
  typeof ReplicationTaskAssessmentRunResultStatistic.Type;

export const TablePreparationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("do-nothing"),
    Schema_Literal("truncate"),
    Schema_Literal("drop-tables-on-target"),
  ]).annotate({ identifier: "TablePreparationMode" }),
);

export type TablePreparationMode = typeof TablePreparationMode.Type;

export const DataMigrationSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NumberOfJobs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    CloudwatchLogsEnabled: Schema_optionalKey(Schema_Boolean),
    SelectionRules: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
  }).annotate({ identifier: "DataMigrationSettings" }),
);

export type DataMigrationSettings = typeof DataMigrationSettings.Type;

export const DataMigrationStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TablesLoaded: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    ElapsedTimeMillis: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    TablesLoading: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    FullLoadPercentage: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    CDCLatency: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    TablesQueued: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    TablesErrored: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    StartTime: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    StopTime: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
  }).annotate({ identifier: "DataMigrationStatistics" }),
);

export type DataMigrationStatistics = typeof DataMigrationStatistics.Type;

export const RedshiftDataProviderSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ServerName: Schema_optionalKey(Schema_String),
      Port: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      DatabaseName: Schema_optionalKey(Schema_String),
      S3Path: Schema_optionalKey(Schema_String),
      S3AccessRoleArn: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "RedshiftDataProviderSettings" }),
);

export type RedshiftDataProviderSettings =
  typeof RedshiftDataProviderSettings.Type;

export const CompressionTypeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("none"), Schema_Literal("gzip")]).annotate({
    identifier: "CompressionTypeValue",
  }),
);

export type CompressionTypeValue = typeof CompressionTypeValue.Type;

export const EncryptionModeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("sse-s3"), Schema_Literal("sse-kms")]).annotate({
    identifier: "EncryptionModeValue",
  }),
);

export type EncryptionModeValue = typeof EncryptionModeValue.Type;

export const DataFormatValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("csv"), Schema_Literal("parquet")]).annotate({
    identifier: "DataFormatValue",
  }),
);

export type DataFormatValue = typeof DataFormatValue.Type;

export const EncodingTypeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("plain"),
    Schema_Literal("plain-dictionary"),
    Schema_Literal("rle-dictionary"),
  ]).annotate({ identifier: "EncodingTypeValue" }),
);

export type EncodingTypeValue = typeof EncodingTypeValue.Type;

export const ParquetVersionValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("parquet-1-0"),
    Schema_Literal("parquet-2-0"),
  ]).annotate({ identifier: "ParquetVersionValue" }),
);

export type ParquetVersionValue = typeof ParquetVersionValue.Type;

export const DatePartitionSequenceValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("YYYYMMDD"),
    Schema_Literal("YYYYMMDDHH"),
    Schema_Literal("YYYYMM"),
    Schema_Literal("MMYYYYDD"),
    Schema_Literal("DDMMYYYY"),
  ]).annotate({ identifier: "DatePartitionSequenceValue" }),
);

export type DatePartitionSequenceValue = typeof DatePartitionSequenceValue.Type;

export const DatePartitionDelimiterValue = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("SLASH"),
      Schema_Literal("UNDERSCORE"),
      Schema_Literal("DASH"),
      Schema_Literal("NONE"),
    ]).annotate({ identifier: "DatePartitionDelimiterValue" }),
);

export type DatePartitionDelimiterValue =
  typeof DatePartitionDelimiterValue.Type;

export const CannedAclForObjectsValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("none"),
    Schema_Literal("private"),
    Schema_Literal("public-read"),
    Schema_Literal("public-read-write"),
    Schema_Literal("authenticated-read"),
    Schema_Literal("aws-exec-read"),
    Schema_Literal("bucket-owner-read"),
    Schema_Literal("bucket-owner-full-control"),
  ]).annotate({ identifier: "CannedAclForObjectsValue" }),
);

export type CannedAclForObjectsValue = typeof CannedAclForObjectsValue.Type;

export const AuthTypeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("no"), Schema_Literal("password")]).annotate({
    identifier: "AuthTypeValue",
  }),
);

export type AuthTypeValue = typeof AuthTypeValue.Type;

export const AuthMechanismValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("default"),
    Schema_Literal("mongodb_cr"),
    Schema_Literal("scram_sha_1"),
  ]).annotate({ identifier: "AuthMechanismValue" }),
);

export type AuthMechanismValue = typeof AuthMechanismValue.Type;

export const NestingLevelValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("none"), Schema_Literal("one")]).annotate({
    identifier: "NestingLevelValue",
  }),
);

export type NestingLevelValue = typeof NestingLevelValue.Type;

export const MessageFormatValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("json"),
    Schema_Literal("json-unformatted"),
  ]).annotate({ identifier: "MessageFormatValue" }),
);

export type MessageFormatValue = typeof MessageFormatValue.Type;

export const KafkaSecurityProtocol = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("plaintext"),
    Schema_Literal("ssl-authentication"),
    Schema_Literal("ssl-encryption"),
    Schema_Literal("sasl-ssl"),
  ]).annotate({ identifier: "KafkaSecurityProtocol" }),
);

export type KafkaSecurityProtocol = typeof KafkaSecurityProtocol.Type;

export const KafkaSaslMechanism = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("scram-sha-512"),
    Schema_Literal("plain"),
  ]).annotate({ identifier: "KafkaSaslMechanism" }),
);

export type KafkaSaslMechanism = typeof KafkaSaslMechanism.Type;

export const KafkaSslEndpointIdentificationAlgorithm =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([Schema_Literal("none"), Schema_Literal("https")]).annotate({
      identifier: "KafkaSslEndpointIdentificationAlgorithm",
    }),
  );

export type KafkaSslEndpointIdentificationAlgorithm =
  typeof KafkaSslEndpointIdentificationAlgorithm.Type;

export const PluginNameValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("no-preference"),
    Schema_Literal("test-decoding"),
    Schema_Literal("pglogical"),
  ]).annotate({ identifier: "PluginNameValue" }),
);

export type PluginNameValue = typeof PluginNameValue.Type;

export const LongVarcharMappingType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("wstring"),
    Schema_Literal("clob"),
    Schema_Literal("nclob"),
  ]).annotate({ identifier: "LongVarcharMappingType" }),
);

export type LongVarcharMappingType = typeof LongVarcharMappingType.Type;

export const DatabaseMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("default"),
    Schema_Literal("babelfish"),
  ]).annotate({ identifier: "DatabaseMode" }),
);

export type DatabaseMode = typeof DatabaseMode.Type;

export const PostgreSQLAuthenticationMethod = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([Schema_Literal("password"), Schema_Literal("iam")]).annotate({
      identifier: "PostgreSQLAuthenticationMethod",
    }),
);

export type PostgreSQLAuthenticationMethod =
  typeof PostgreSQLAuthenticationMethod.Type;

export const TargetDbType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("specific-database"),
    Schema_Literal("multiple-databases"),
  ]).annotate({ identifier: "TargetDbType" }),
);

export type TargetDbType = typeof TargetDbType.Type;

export const MySQLAuthenticationMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("password"), Schema_Literal("iam")]).annotate({
    identifier: "MySQLAuthenticationMethod",
  }),
);

export type MySQLAuthenticationMethod = typeof MySQLAuthenticationMethod.Type;

export const CharLengthSemantics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("default"),
    Schema_Literal("char"),
    Schema_Literal("byte"),
  ]).annotate({ identifier: "CharLengthSemantics" }),
);

export type CharLengthSemantics = typeof CharLengthSemantics.Type;

export const OracleAuthenticationMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("password"),
    Schema_Literal("kerberos"),
  ]).annotate({ identifier: "OracleAuthenticationMethod" }),
);

export type OracleAuthenticationMethod = typeof OracleAuthenticationMethod.Type;

export const SafeguardPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("rely-on-sql-server-replication-agent"),
    Schema_Literal("exclusive-automatic-truncation"),
    Schema_Literal("shared-automatic-truncation"),
  ]).annotate({ identifier: "SafeguardPolicy" }),
);

export type SafeguardPolicy = typeof SafeguardPolicy.Type;

export const TlogAccessMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("BackupOnly"),
    Schema_Literal("PreferBackup"),
    Schema_Literal("PreferTlog"),
    Schema_Literal("TlogOnly"),
  ]).annotate({ identifier: "TlogAccessMode" }),
);

export type TlogAccessMode = typeof TlogAccessMode.Type;

export const SqlServerAuthenticationMethod = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("password"),
      Schema_Literal("kerberos"),
    ]).annotate({ identifier: "SqlServerAuthenticationMethod" }),
);

export type SqlServerAuthenticationMethod =
  typeof SqlServerAuthenticationMethod.Type;

export const SslSecurityProtocolValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("plaintext"),
    Schema_Literal("ssl-encryption"),
  ]).annotate({ identifier: "SslSecurityProtocolValue" }),
);

export type SslSecurityProtocolValue = typeof SslSecurityProtocolValue.Type;

export const RedisAuthTypeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("none"),
    Schema_Literal("auth-role"),
    Schema_Literal("auth-token"),
  ]).annotate({ identifier: "RedisAuthTypeValue" }),
);

export type RedisAuthTypeValue = typeof RedisAuthTypeValue.Type;

export const LakehouseSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_String,
  }).annotate({ identifier: "LakehouseSettings" }),
);

export type LakehouseSettings = typeof LakehouseSettings.Type;

export const DataProviderDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SecretsManagerSecretId: Schema_optionalKey(Schema_String),
    SecretsManagerAccessRoleArn: Schema_optionalKey(Schema_String),
    DataProviderName: Schema_optionalKey(Schema_String),
    DataProviderArn: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "DataProviderDescriptor" }),
);

export type DataProviderDescriptor = typeof DataProviderDescriptor.Type;

export const VpcSecurityGroupMembership = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VpcSecurityGroupId: Schema_optionalKey(Schema_String),
    Status: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "VpcSecurityGroupMembership" }),
);

export type VpcSecurityGroupMembership = typeof VpcSecurityGroupMembership.Type;

export const ReplicationTaskStats = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FullLoadProgressPercent: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    ElapsedTimeMillis: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    TablesLoaded: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    TablesLoading: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    TablesQueued: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    TablesErrored: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    FreshStartDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    StartDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    StopDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    FullLoadStartDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    FullLoadFinishDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ReplicationTaskStats" }),
);

export type ReplicationTaskStats = typeof ReplicationTaskStats.Type;

export const EndpointSettingTypeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("string"),
    Schema_Literal("boolean"),
    Schema_Literal("integer"),
    Schema_Literal("enum"),
  ]).annotate({ identifier: "EndpointSettingTypeValue" }),
);

export type EndpointSettingTypeValue = typeof EndpointSettingTypeValue.Type;

export const ReleaseStatusValues = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("beta"), Schema_Literal("prod")]).annotate({
    identifier: "ReleaseStatusValues",
  }),
);

export type ReleaseStatusValues = typeof ReleaseStatusValues.Type;

export const VersionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("UP_TO_DATE"),
    Schema_Literal("OUTDATED"),
    Schema_Literal("UNSUPPORTED"),
  ]).annotate({ identifier: "VersionStatus" }),
);

export type VersionStatus = typeof VersionStatus.Type;

export const InventoryData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NumberOfDatabases: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    NumberOfSchemas: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "InventoryData" }),
);

export type InventoryData = typeof InventoryData.Type;

export const ServerShortInfoResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServerId: Schema_optionalKey(Schema_String),
    IpAddress: Schema_optionalKey(Schema_String),
    ServerName: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "ServerShortInfoResponse" }),
);

export type ServerShortInfoResponse = typeof ServerShortInfoResponse.Type;

export const DatabaseInstanceSoftwareDetailsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Engine: Schema_optionalKey(Schema_String),
      EngineVersion: Schema_optionalKey(Schema_String),
      EngineEdition: Schema_optionalKey(Schema_String),
      ServicePack: Schema_optionalKey(Schema_String),
      SupportLevel: Schema_optionalKey(Schema_String),
      OsArchitecture: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      Tooltip: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "DatabaseInstanceSoftwareDetailsResponse" }),
  );

export type DatabaseInstanceSoftwareDetailsResponse =
  typeof DatabaseInstanceSoftwareDetailsResponse.Type;

export const CollectorShortInfoResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CollectorReferencedId: Schema_optionalKey(Schema_String),
    CollectorName: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "CollectorShortInfoResponse" }),
);

export type CollectorShortInfoResponse = typeof CollectorShortInfoResponse.Type;

export const DatabaseShortInfoResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatabaseId: Schema_optionalKey(Schema_String),
    DatabaseName: Schema_optionalKey(Schema_String),
    DatabaseIpAddress: Schema_optionalKey(Schema_String),
    DatabaseEngine: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "DatabaseShortInfoResponse" }),
);

export type DatabaseShortInfoResponse = typeof DatabaseShortInfoResponse.Type;

export const SchemaShortInfoResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SchemaId: Schema_optionalKey(Schema_String),
    SchemaName: Schema_optionalKey(Schema_String),
    DatabaseId: Schema_optionalKey(Schema_String),
    DatabaseName: Schema_optionalKey(Schema_String),
    DatabaseIpAddress: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "SchemaShortInfoResponse" }),
);

export type SchemaShortInfoResponse = typeof SchemaShortInfoResponse.Type;

export const RefreshSchemasStatusTypeValue = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("successful"),
      Schema_Literal("failed"),
      Schema_Literal("refreshing"),
    ]).annotate({ identifier: "RefreshSchemasStatusTypeValue" }),
);

export type RefreshSchemasStatusTypeValue =
  typeof RefreshSchemasStatusTypeValue.Type;

export const ProvisionData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProvisionState: Schema_optionalKey(Schema_String),
    ProvisionedCapacityUnits: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    DateProvisioned: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    IsNewProvisioningAvailable: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    DateNewProvisioningDataAvailable: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ReasonForNewProvisioningData: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "ProvisionData" }),
);

export type ProvisionData = typeof ProvisionData.Type;

export const ReplicationStats = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FullLoadProgressPercent: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    ElapsedTimeMillis: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    TablesLoaded: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    TablesLoading: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    TablesQueued: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    TablesErrored: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    FreshStartDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    StartDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    StopDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    FullLoadStartDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    FullLoadFinishDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ReplicationStats" }),
);

export type ReplicationStats = typeof ReplicationStats.Type;

export const StatementProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Definition: Schema_String,
  }).annotate({ identifier: "StatementProperties" }),
);

export type StatementProperties = typeof StatementProperties.Type;

export const DefaultErrorDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "DefaultErrorDetails" }),
);

export type DefaultErrorDetails = typeof DefaultErrorDetails.Type;

export const ProcessedObject = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(Schema_String),
    Type: Schema_optionalKey(Schema_String),
    EndpointType: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "ProcessedObject" }),
);

export type ProcessedObject = typeof ProcessedObject.Type;

export const AvailabilityZone = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "AvailabilityZone" }),
);

export type AvailabilityZone = typeof AvailabilityZone.Type;

export const CollectorStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("UNREGISTERED"),
    Schema_Literal("ACTIVE"),
  ]).annotate({ identifier: "CollectorStatus" }),
);

export type CollectorStatus = typeof CollectorStatus.Type;

export const RdsRequirements = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EngineEdition: Schema_optionalKey(Schema_String),
    InstanceVcpu: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    InstanceMemory: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    StorageSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    StorageIops: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    DeploymentOption: Schema_optionalKey(Schema_String),
    EngineVersion: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "RdsRequirements" }),
);

export type RdsRequirements = typeof RdsRequirements.Type;

export const RdsConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EngineEdition: Schema_optionalKey(Schema_String),
    InstanceType: Schema_optionalKey(Schema_String),
    InstanceVcpu: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    InstanceMemory: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    StorageType: Schema_optionalKey(Schema_String),
    StorageSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    StorageIops: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    DeploymentOption: Schema_optionalKey(Schema_String),
    EngineVersion: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "RdsConfiguration" }),
);

export type RdsConfiguration = typeof RdsConfiguration.Type;

export const AddTagsToResourceMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String,
    Tags: Schema_Array(Tag),
  }),
);

export type AddTagsToResourceMessage = typeof AddTagsToResourceMessage.Type;

export const CreateEventSubscriptionMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SubscriptionName: Schema_String,
      SnsTopicArn: Schema_String,
      SourceType: Schema_optionalKey(Schema_String),
      EventCategories: Schema_optionalKey(Schema_Array(Schema_String)),
      SourceIds: Schema_optionalKey(Schema_Array(Schema_String)),
      Enabled: Schema_optionalKey(Schema_Boolean),
      Tags: Schema_optionalKey(Schema_Array(Tag)),
    }),
);

export type CreateEventSubscriptionMessage =
  typeof CreateEventSubscriptionMessage.Type;

export const CreateInstanceProfileMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AvailabilityZone: Schema_optionalKey(Schema_String),
      KmsKeyArn: Schema_optionalKey(Schema_String),
      PubliclyAccessible: Schema_optionalKey(Schema_Boolean),
      Tags: Schema_optionalKey(Schema_Array(Tag)),
      NetworkType: Schema_optionalKey(Schema_String),
      InstanceProfileName: Schema_optionalKey(Schema_String),
      Description: Schema_optionalKey(Schema_String),
      SubnetGroupIdentifier: Schema_optionalKey(Schema_String),
      VpcSecurityGroups: Schema_optionalKey(Schema_Array(Schema_String)),
    }),
);

export type CreateInstanceProfileMessage =
  typeof CreateInstanceProfileMessage.Type;

export const CreateReplicationSubnetGroupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReplicationSubnetGroupIdentifier: Schema_String,
      ReplicationSubnetGroupDescription: Schema_String,
      SubnetIds: Schema_Array(Schema_String),
      Tags: Schema_optionalKey(Schema_Array(Tag)),
    }),
  );

export type CreateReplicationSubnetGroupMessage =
  typeof CreateReplicationSubnetGroupMessage.Type;

export const ImportCertificateMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CertificateIdentifier: Schema_String,
    CertificatePem: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    CertificateWallet: Schema_optionalKey(Schema_String),
    Tags: Schema_optionalKey(Schema_Array(Tag)),
    KmsKeyId: Schema_optionalKey(Schema_String),
  }),
);

export type ImportCertificateMessage = typeof ImportCertificateMessage.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TagList: Schema_optionalKey(Schema_Array(Tag)),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const StartReplicationTaskAssessmentRunMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReplicationTaskArn: Schema_String,
      ServiceAccessRoleArn: Schema_String,
      ResultLocationBucket: Schema_String,
      ResultLocationFolder: Schema_optionalKey(Schema_String),
      ResultEncryptionMode: Schema_optionalKey(Schema_String),
      ResultKmsKeyArn: Schema_optionalKey(Schema_String),
      AssessmentRunName: Schema_String,
      IncludeOnly: Schema_optionalKey(Schema_Array(Schema_String)),
      Exclude: Schema_optionalKey(Schema_Array(Schema_String)),
      Tags: Schema_optionalKey(Schema_Array(Tag)),
    }),
  );

export type StartReplicationTaskAssessmentRunMessage =
  typeof StartReplicationTaskAssessmentRunMessage.Type;

export const BatchStartRecommendationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ErrorEntries: Schema_optionalKey(
        Schema_Array(BatchStartRecommendationsErrorEntry),
      ),
    }),
  );

export type BatchStartRecommendationsResponse =
  typeof BatchStartRecommendationsResponse.Type;

export const CancelMetadataModelConversionMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MigrationProjectIdentifier: MigrationProjectIdentifier,
      RequestIdentifier: Schema_String,
    }),
  );

export type CancelMetadataModelConversionMessage =
  typeof CancelMetadataModelConversionMessage.Type;

export const CancelMetadataModelCreationMessage =
  CancelMetadataModelConversionMessage;

export type CancelMetadataModelCreationMessage =
  typeof CancelMetadataModelCreationMessage.Type;

export const DescribeConversionConfigurationMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MigrationProjectIdentifier: MigrationProjectIdentifier,
    }),
  );

export type DescribeConversionConfigurationMessage =
  typeof DescribeConversionConfigurationMessage.Type;

export const GetTargetSelectionRulesMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MigrationProjectIdentifier: MigrationProjectIdentifier,
      SelectionRules: Schema_String,
    }),
);

export type GetTargetSelectionRulesMessage =
  typeof GetTargetSelectionRulesMessage.Type;

export const ModifyConversionConfigurationMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MigrationProjectIdentifier: MigrationProjectIdentifier,
      ConversionConfiguration: Schema_String,
    }),
  );

export type ModifyConversionConfigurationMessage =
  typeof ModifyConversionConfigurationMessage.Type;

export const StartExtensionPackAssociationMessage =
  DescribeConversionConfigurationMessage;

export type StartExtensionPackAssociationMessage =
  typeof StartExtensionPackAssociationMessage.Type;

export const StartMetadataModelAssessmentMessage =
  GetTargetSelectionRulesMessage;

export type StartMetadataModelAssessmentMessage =
  typeof StartMetadataModelAssessmentMessage.Type;

export const StartMetadataModelConversionMessage =
  GetTargetSelectionRulesMessage;

export type StartMetadataModelConversionMessage =
  typeof StartMetadataModelConversionMessage.Type;

export const StartMetadataModelExportToTargetMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MigrationProjectIdentifier: MigrationProjectIdentifier,
      SelectionRules: Schema_String,
      OverwriteExtensionPack: Schema_optionalKey(Schema_Boolean),
    }),
  );

export type StartMetadataModelExportToTargetMessage =
  typeof StartMetadataModelExportToTargetMessage.Type;

export const CreateReplicationTaskMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ReplicationTaskIdentifier: Schema_String,
      SourceEndpointArn: Schema_String,
      TargetEndpointArn: Schema_String,
      ReplicationInstanceArn: Schema_String,
      MigrationType: MigrationTypeValue,
      TableMappings: Schema_String,
      ReplicationTaskSettings: Schema_optionalKey(Schema_String),
      CdcStartTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CdcStartPosition: Schema_optionalKey(Schema_String),
      CdcStopPosition: Schema_optionalKey(Schema_String),
      Tags: Schema_optionalKey(Schema_Array(Tag)),
      TaskData: Schema_optionalKey(Schema_String),
      ResourceIdentifier: Schema_optionalKey(Schema_String),
    }),
);

export type CreateReplicationTaskMessage =
  typeof CreateReplicationTaskMessage.Type;

export const DescribeApplicableIndividualAssessmentsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReplicationTaskArn: Schema_optionalKey(Schema_String),
      ReplicationInstanceArn: Schema_optionalKey(Schema_String),
      ReplicationConfigArn: Schema_optionalKey(Schema_String),
      SourceEngineName: Schema_optionalKey(Schema_String),
      TargetEngineName: Schema_optionalKey(Schema_String),
      MigrationType: Schema_optionalKey(MigrationTypeValue),
      MaxRecords: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      Marker: Schema_optionalKey(Schema_String),
    }),
  );

export type DescribeApplicableIndividualAssessmentsMessage =
  typeof DescribeApplicableIndividualAssessmentsMessage.Type;

export const ModifyReplicationTaskMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ReplicationTaskArn: Schema_String,
      ReplicationTaskIdentifier: Schema_optionalKey(Schema_String),
      MigrationType: Schema_optionalKey(MigrationTypeValue),
      TableMappings: Schema_optionalKey(Schema_String),
      ReplicationTaskSettings: Schema_optionalKey(Schema_String),
      CdcStartTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CdcStartPosition: Schema_optionalKey(Schema_String),
      CdcStopPosition: Schema_optionalKey(Schema_String),
      TaskData: Schema_optionalKey(Schema_String),
    }),
);

export type ModifyReplicationTaskMessage =
  typeof ModifyReplicationTaskMessage.Type;

export const SupportedEndpointType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EngineName: Schema_optionalKey(Schema_String),
    SupportsCDC: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    EndpointType: Schema_optionalKey(ReplicationEndpointTypeValue),
    ReplicationInstanceEngineMinimumVersion: Schema_optionalKey(Schema_String),
    EngineDisplayName: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "SupportedEndpointType" }),
);

export type SupportedEndpointType = typeof SupportedEndpointType.Type;

export const PostgreSqlDataProviderSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ServerName: Schema_optionalKey(Schema_String),
      Port: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      DatabaseName: Schema_optionalKey(Schema_String),
      SslMode: Schema_optionalKey(DmsSslModeValue),
      CertificateArn: Schema_optionalKey(Schema_String),
      S3Path: Schema_optionalKey(Schema_String),
      S3AccessRoleArn: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "PostgreSqlDataProviderSettings" }),
);

export type PostgreSqlDataProviderSettings =
  typeof PostgreSqlDataProviderSettings.Type;

export const MySqlDataProviderSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServerName: Schema_optionalKey(Schema_String),
    Port: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    SslMode: Schema_optionalKey(DmsSslModeValue),
    CertificateArn: Schema_optionalKey(Schema_String),
    S3Path: Schema_optionalKey(Schema_String),
    S3AccessRoleArn: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "MySqlDataProviderSettings" }),
);

export type MySqlDataProviderSettings = typeof MySqlDataProviderSettings.Type;

export const OracleDataProviderSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServerName: Schema_optionalKey(Schema_String),
    Port: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    DatabaseName: Schema_optionalKey(Schema_String),
    SslMode: Schema_optionalKey(DmsSslModeValue),
    CertificateArn: Schema_optionalKey(Schema_String),
    AsmServer: Schema_optionalKey(Schema_String),
    SecretsManagerOracleAsmSecretId: Schema_optionalKey(Schema_String),
    SecretsManagerOracleAsmAccessRoleArn: Schema_optionalKey(Schema_String),
    SecretsManagerSecurityDbEncryptionSecretId:
      Schema_optionalKey(Schema_String),
    SecretsManagerSecurityDbEncryptionAccessRoleArn:
      Schema_optionalKey(Schema_String),
    S3Path: Schema_optionalKey(Schema_String),
    S3AccessRoleArn: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "OracleDataProviderSettings" }),
);

export type OracleDataProviderSettings = typeof OracleDataProviderSettings.Type;

export const SybaseAseDataProviderSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ServerName: Schema_optionalKey(Schema_String),
      Port: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      DatabaseName: Schema_optionalKey(Schema_String),
      SslMode: Schema_optionalKey(DmsSslModeValue),
      EncryptPassword: Schema_optionalKey(Schema_Boolean),
      CertificateArn: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "SybaseAseDataProviderSettings" }),
);

export type SybaseAseDataProviderSettings =
  typeof SybaseAseDataProviderSettings.Type;

export const MicrosoftSqlServerDataProviderSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ServerName: Schema_optionalKey(Schema_String),
      Port: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      DatabaseName: Schema_optionalKey(Schema_String),
      SslMode: Schema_optionalKey(DmsSslModeValue),
      CertificateArn: Schema_optionalKey(Schema_String),
      S3Path: Schema_optionalKey(Schema_String),
      S3AccessRoleArn: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "MicrosoftSqlServerDataProviderSettings" }),
  );

export type MicrosoftSqlServerDataProviderSettings =
  typeof MicrosoftSqlServerDataProviderSettings.Type;

export const DocDbDataProviderSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServerName: Schema_optionalKey(Schema_String),
    Port: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    DatabaseName: Schema_optionalKey(Schema_String),
    SslMode: Schema_optionalKey(DmsSslModeValue),
    CertificateArn: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "DocDbDataProviderSettings" }),
);

export type DocDbDataProviderSettings = typeof DocDbDataProviderSettings.Type;

export const MariaDbDataProviderSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ServerName: Schema_optionalKey(Schema_String),
      Port: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      SslMode: Schema_optionalKey(DmsSslModeValue),
      CertificateArn: Schema_optionalKey(Schema_String),
      S3Path: Schema_optionalKey(Schema_String),
      S3AccessRoleArn: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "MariaDbDataProviderSettings" }),
);

export type MariaDbDataProviderSettings =
  typeof MariaDbDataProviderSettings.Type;

export const IbmDb2LuwDataProviderSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ServerName: Schema_optionalKey(Schema_String),
      Port: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      DatabaseName: Schema_optionalKey(Schema_String),
      SslMode: Schema_optionalKey(DmsSslModeValue),
      CertificateArn: Schema_optionalKey(Schema_String),
      EncryptionAlgorithm: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      SecurityMechanism: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      S3Path: Schema_optionalKey(Schema_String),
      S3AccessRoleArn: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "IbmDb2LuwDataProviderSettings" }),
);

export type IbmDb2LuwDataProviderSettings =
  typeof IbmDb2LuwDataProviderSettings.Type;

export const IbmDb2zOsDataProviderSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ServerName: Schema_optionalKey(Schema_String),
      Port: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      DatabaseName: Schema_optionalKey(Schema_String),
      SslMode: Schema_optionalKey(DmsSslModeValue),
      CertificateArn: Schema_optionalKey(Schema_String),
      S3Path: Schema_optionalKey(Schema_String),
      S3AccessRoleArn: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "IbmDb2zOsDataProviderSettings" }),
);

export type IbmDb2zOsDataProviderSettings =
  typeof IbmDb2zOsDataProviderSettings.Type;

export const CreateEventSubscriptionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EventSubscription: Schema_optionalKey(EventSubscription),
    }),
);

export type CreateEventSubscriptionResponse =
  typeof CreateEventSubscriptionResponse.Type;

export const DeleteEventSubscriptionResponse = CreateEventSubscriptionResponse;

export type DeleteEventSubscriptionResponse =
  typeof DeleteEventSubscriptionResponse.Type;

export const DescribeEventSubscriptionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Marker: Schema_optionalKey(Schema_String),
      EventSubscriptionsList: Schema_optionalKey(
        Schema_Array(EventSubscription),
      ),
    }),
  );

export type DescribeEventSubscriptionsResponse =
  typeof DescribeEventSubscriptionsResponse.Type;

export const ModifyEventSubscriptionResponse = CreateEventSubscriptionResponse;

export type ModifyEventSubscriptionResponse =
  typeof ModifyEventSubscriptionResponse.Type;

export const CreateInstanceProfileResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceProfile: Schema_optionalKey(InstanceProfile),
    }),
);

export type CreateInstanceProfileResponse =
  typeof CreateInstanceProfileResponse.Type;

export const DeleteInstanceProfileResponse = CreateInstanceProfileResponse;

export type DeleteInstanceProfileResponse =
  typeof DeleteInstanceProfileResponse.Type;

export const DescribeInstanceProfilesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Marker: Schema_optionalKey(Schema_String),
      InstanceProfiles: Schema_optionalKey(Schema_Array(InstanceProfile)),
    }),
  );

export type DescribeInstanceProfilesResponse =
  typeof DescribeInstanceProfilesResponse.Type;

export const ModifyInstanceProfileResponse = CreateInstanceProfileResponse;

export type ModifyInstanceProfileResponse =
  typeof ModifyInstanceProfileResponse.Type;

export const CreateMigrationProjectMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MigrationProjectName: Schema_optionalKey(Schema_String),
      SourceDataProviderDescriptors: Schema_Array(
        DataProviderDescriptorDefinition,
      ),
      TargetDataProviderDescriptors: Schema_Array(
        DataProviderDescriptorDefinition,
      ),
      InstanceProfileIdentifier: Schema_String,
      TransformationRules: Schema_optionalKey(Schema_String),
      Description: Schema_optionalKey(Schema_String),
      Tags: Schema_optionalKey(Schema_Array(Tag)),
      SchemaConversionApplicationAttributes: Schema_optionalKey(
        SCApplicationAttributes,
      ),
    }),
);

export type CreateMigrationProjectMessage =
  typeof CreateMigrationProjectMessage.Type;

export const ModifyMigrationProjectMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MigrationProjectIdentifier: Schema_String,
      MigrationProjectName: Schema_optionalKey(Schema_String),
      SourceDataProviderDescriptors: Schema_optionalKey(
        Schema_Array(DataProviderDescriptorDefinition),
      ),
      TargetDataProviderDescriptors: Schema_optionalKey(
        Schema_Array(DataProviderDescriptorDefinition),
      ),
      InstanceProfileIdentifier: Schema_optionalKey(Schema_String),
      TransformationRules: Schema_optionalKey(Schema_String),
      Description: Schema_optionalKey(Schema_String),
      SchemaConversionApplicationAttributes: Schema_optionalKey(
        SCApplicationAttributes,
      ),
    }),
);

export type ModifyMigrationProjectMessage =
  typeof ModifyMigrationProjectMessage.Type;

export const CreateReplicationConfigMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ReplicationConfigIdentifier: Schema_String,
      SourceEndpointArn: Schema_String,
      TargetEndpointArn: Schema_String,
      ComputeConfig: ComputeConfig,
      ReplicationType: MigrationTypeValue,
      TableMappings: Schema_String,
      ReplicationSettings: Schema_optionalKey(Schema_String),
      SupplementalSettings: Schema_optionalKey(Schema_String),
      ResourceIdentifier: Schema_optionalKey(Schema_String),
      Tags: Schema_optionalKey(Schema_Array(Tag)),
    }),
);

export type CreateReplicationConfigMessage =
  typeof CreateReplicationConfigMessage.Type;

export const ModifyReplicationConfigMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ReplicationConfigArn: Schema_String,
      ReplicationConfigIdentifier: Schema_optionalKey(Schema_String),
      ReplicationType: Schema_optionalKey(MigrationTypeValue),
      TableMappings: Schema_optionalKey(Schema_String),
      ReplicationSettings: Schema_optionalKey(Schema_String),
      SupplementalSettings: Schema_optionalKey(Schema_String),
      ComputeConfig: Schema_optionalKey(ComputeConfig),
      SourceEndpointArn: Schema_optionalKey(Schema_String),
      TargetEndpointArn: Schema_optionalKey(Schema_String),
    }),
);

export type ModifyReplicationConfigMessage =
  typeof ModifyReplicationConfigMessage.Type;

export const ReplicationConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReplicationConfigIdentifier: Schema_optionalKey(Schema_String),
    ReplicationConfigArn: Schema_optionalKey(Schema_String),
    SourceEndpointArn: Schema_optionalKey(Schema_String),
    TargetEndpointArn: Schema_optionalKey(Schema_String),
    ReplicationType: Schema_optionalKey(MigrationTypeValue),
    ComputeConfig: Schema_optionalKey(ComputeConfig),
    ReplicationSettings: Schema_optionalKey(Schema_String),
    SupplementalSettings: Schema_optionalKey(Schema_String),
    TableMappings: Schema_optionalKey(Schema_String),
    ReplicationConfigCreateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ReplicationConfigUpdateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    IsReadOnly: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "ReplicationConfig" }),
);

export type ReplicationConfig = typeof ReplicationConfig.Type;

export const ReplicationPendingModifiedValues =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReplicationInstanceClass: Schema_optionalKey(ReplicationInstanceClass),
      AllocatedStorage: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      MultiAZ: Schema_optionalKey(Schema_Boolean),
      EngineVersion: Schema_optionalKey(Schema_String),
      NetworkType: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "ReplicationPendingModifiedValues" }),
  );

export type ReplicationPendingModifiedValues =
  typeof ReplicationPendingModifiedValues.Type;

export const CreateReplicationInstanceMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReplicationInstanceIdentifier: Schema_String,
      AllocatedStorage: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      ReplicationInstanceClass: ReplicationInstanceClass,
      VpcSecurityGroupIds: Schema_optionalKey(Schema_Array(Schema_String)),
      AvailabilityZone: Schema_optionalKey(Schema_String),
      ReplicationSubnetGroupIdentifier: Schema_optionalKey(Schema_String),
      PreferredMaintenanceWindow: Schema_optionalKey(Schema_String),
      MultiAZ: Schema_optionalKey(Schema_Boolean),
      EngineVersion: Schema_optionalKey(Schema_String),
      AutoMinorVersionUpgrade: Schema_optionalKey(Schema_Boolean),
      Tags: Schema_optionalKey(Schema_Array(Tag)),
      KmsKeyId: Schema_optionalKey(Schema_String),
      PubliclyAccessible: Schema_optionalKey(Schema_Boolean),
      DnsNameServers: Schema_optionalKey(Schema_String),
      ResourceIdentifier: Schema_optionalKey(Schema_String),
      NetworkType: Schema_optionalKey(Schema_String),
      KerberosAuthenticationSettings: Schema_optionalKey(
        KerberosAuthenticationSettings,
      ),
    }),
  );

export type CreateReplicationInstanceMessage =
  typeof CreateReplicationInstanceMessage.Type;

export const ModifyReplicationInstanceMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReplicationInstanceArn: Schema_String,
      AllocatedStorage: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      ApplyImmediately: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      ReplicationInstanceClass: Schema_optionalKey(ReplicationInstanceClass),
      VpcSecurityGroupIds: Schema_optionalKey(Schema_Array(Schema_String)),
      PreferredMaintenanceWindow: Schema_optionalKey(Schema_String),
      MultiAZ: Schema_optionalKey(Schema_Boolean),
      EngineVersion: Schema_optionalKey(Schema_String),
      AllowMajorVersionUpgrade: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      AutoMinorVersionUpgrade: Schema_optionalKey(Schema_Boolean),
      ReplicationInstanceIdentifier: Schema_optionalKey(Schema_String),
      NetworkType: Schema_optionalKey(Schema_String),
      KerberosAuthenticationSettings: Schema_optionalKey(
        KerberosAuthenticationSettings,
      ),
    }),
  );

export type ModifyReplicationInstanceMessage =
  typeof ModifyReplicationInstanceMessage.Type;

export const DeleteCertificateResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Certificate: Schema_optionalKey(Certificate),
  }),
);

export type DeleteCertificateResponse = typeof DeleteCertificateResponse.Type;

export const DescribeCertificatesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Marker: Schema_optionalKey(Schema_String),
      Certificates: Schema_optionalKey(Schema_Array(Certificate)),
    }),
);

export type DescribeCertificatesResponse =
  typeof DescribeCertificatesResponse.Type;

export const ImportCertificateResponse = DeleteCertificateResponse;

export type ImportCertificateResponse = typeof ImportCertificateResponse.Type;

export const DeleteConnectionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Connection: Schema_optionalKey(Connection),
  }),
);

export type DeleteConnectionResponse = typeof DeleteConnectionResponse.Type;

export const DescribeConnectionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Marker: Schema_optionalKey(Schema_String),
      Connections: Schema_optionalKey(Schema_Array(Connection)),
    }),
);

export type DescribeConnectionsResponse =
  typeof DescribeConnectionsResponse.Type;

export const TestConnectionResponse = DeleteConnectionResponse;

export type TestConnectionResponse = typeof TestConnectionResponse.Type;

export const DescribeAccountAttributesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AccountQuotas: Schema_optionalKey(Schema_Array(AccountQuota)),
      UniqueAccountIdentifier: Schema_optionalKey(Schema_String),
    }),
  );

export type DescribeAccountAttributesResponse =
  typeof DescribeAccountAttributesResponse.Type;

export const DescribeCertificatesMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Filters: Schema_optionalKey(Schema_Array(Filter)),
      MaxRecords: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      Marker: Schema_optionalKey(Schema_String),
    }),
);

export type DescribeCertificatesMessage =
  typeof DescribeCertificatesMessage.Type;

export const DescribeConnectionsMessage = DescribeCertificatesMessage;

export type DescribeConnectionsMessage = typeof DescribeConnectionsMessage.Type;

export const DescribeDataProvidersMessage = DescribeCertificatesMessage;

export type DescribeDataProvidersMessage =
  typeof DescribeDataProvidersMessage.Type;

export const DescribeEndpointTypesMessage = DescribeCertificatesMessage;

export type DescribeEndpointTypesMessage =
  typeof DescribeEndpointTypesMessage.Type;

export const DescribeEndpointsMessage = DescribeCertificatesMessage;

export type DescribeEndpointsMessage = typeof DescribeEndpointsMessage.Type;

export const DescribeEventCategoriesMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SourceType: Schema_optionalKey(Schema_String),
      Filters: Schema_optionalKey(Schema_Array(Filter)),
    }),
);

export type DescribeEventCategoriesMessage =
  typeof DescribeEventCategoriesMessage.Type;

export const DescribeEventSubscriptionsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SubscriptionName: Schema_optionalKey(Schema_String),
      Filters: Schema_optionalKey(Schema_Array(Filter)),
      MaxRecords: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      Marker: Schema_optionalKey(Schema_String),
    }),
  );

export type DescribeEventSubscriptionsMessage =
  typeof DescribeEventSubscriptionsMessage.Type;

export const DescribeExtensionPackAssociationsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MigrationProjectIdentifier: MigrationProjectIdentifier,
      Filters: Schema_optionalKey(Schema_Array(Filter)),
      Marker: Schema_optionalKey(Schema_String),
      MaxRecords: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
    }),
  );

export type DescribeExtensionPackAssociationsMessage =
  typeof DescribeExtensionPackAssociationsMessage.Type;

export const DescribeFleetAdvisorCollectorsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Filters: Schema_optionalKey(Schema_Array(Filter)),
      MaxRecords: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      NextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type DescribeFleetAdvisorCollectorsRequest =
  typeof DescribeFleetAdvisorCollectorsRequest.Type;

export const DescribeFleetAdvisorDatabasesRequest =
  DescribeFleetAdvisorCollectorsRequest;

export type DescribeFleetAdvisorDatabasesRequest =
  typeof DescribeFleetAdvisorDatabasesRequest.Type;

export const DescribeFleetAdvisorSchemaObjectSummaryRequest =
  DescribeFleetAdvisorCollectorsRequest;

export type DescribeFleetAdvisorSchemaObjectSummaryRequest =
  typeof DescribeFleetAdvisorSchemaObjectSummaryRequest.Type;

export const DescribeFleetAdvisorSchemasRequest =
  DescribeFleetAdvisorCollectorsRequest;

export type DescribeFleetAdvisorSchemasRequest =
  typeof DescribeFleetAdvisorSchemasRequest.Type;

export const DescribeInstanceProfilesMessage = DescribeCertificatesMessage;

export type DescribeInstanceProfilesMessage =
  typeof DescribeInstanceProfilesMessage.Type;

export const DescribeMetadataModelAssessmentsMessage =
  DescribeExtensionPackAssociationsMessage;

export type DescribeMetadataModelAssessmentsMessage =
  typeof DescribeMetadataModelAssessmentsMessage.Type;

export const DescribeMetadataModelConversionsMessage =
  DescribeExtensionPackAssociationsMessage;

export type DescribeMetadataModelConversionsMessage =
  typeof DescribeMetadataModelConversionsMessage.Type;

export const DescribeMetadataModelCreationsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Filters: Schema_optionalKey(Schema_Array(Filter)),
      Marker: Schema_optionalKey(Schema_String),
      MaxRecords: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      MigrationProjectIdentifier: MigrationProjectIdentifier,
    }),
  );

export type DescribeMetadataModelCreationsMessage =
  typeof DescribeMetadataModelCreationsMessage.Type;

export const DescribeMetadataModelExportsAsScriptMessage =
  DescribeExtensionPackAssociationsMessage;

export type DescribeMetadataModelExportsAsScriptMessage =
  typeof DescribeMetadataModelExportsAsScriptMessage.Type;

export const DescribeMetadataModelExportsToTargetMessage =
  DescribeExtensionPackAssociationsMessage;

export type DescribeMetadataModelExportsToTargetMessage =
  typeof DescribeMetadataModelExportsToTargetMessage.Type;

export const DescribeMetadataModelImportsMessage =
  DescribeExtensionPackAssociationsMessage;

export type DescribeMetadataModelImportsMessage =
  typeof DescribeMetadataModelImportsMessage.Type;

export const DescribeMigrationProjectsMessage = DescribeCertificatesMessage;

export type DescribeMigrationProjectsMessage =
  typeof DescribeMigrationProjectsMessage.Type;

export const DescribePendingMaintenanceActionsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReplicationInstanceArn: Schema_optionalKey(Schema_String),
      Filters: Schema_optionalKey(Schema_Array(Filter)),
      Marker: Schema_optionalKey(Schema_String),
      MaxRecords: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
    }),
  );

export type DescribePendingMaintenanceActionsMessage =
  typeof DescribePendingMaintenanceActionsMessage.Type;

export const DescribeRecommendationLimitationsRequest =
  DescribeFleetAdvisorCollectorsRequest;

export type DescribeRecommendationLimitationsRequest =
  typeof DescribeRecommendationLimitationsRequest.Type;

export const DescribeRecommendationsRequest =
  DescribeFleetAdvisorCollectorsRequest;

export type DescribeRecommendationsRequest =
  typeof DescribeRecommendationsRequest.Type;

export const DescribeReplicationConfigsMessage = DescribeCertificatesMessage;

export type DescribeReplicationConfigsMessage =
  typeof DescribeReplicationConfigsMessage.Type;

export const DescribeReplicationInstancesMessage = DescribeCertificatesMessage;

export type DescribeReplicationInstancesMessage =
  typeof DescribeReplicationInstancesMessage.Type;

export const DescribeReplicationSubnetGroupsMessage =
  DescribeCertificatesMessage;

export type DescribeReplicationSubnetGroupsMessage =
  typeof DescribeReplicationSubnetGroupsMessage.Type;

export const DescribeReplicationTableStatisticsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReplicationConfigArn: Schema_String,
      MaxRecords: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      Marker: Schema_optionalKey(Schema_String),
      Filters: Schema_optionalKey(Schema_Array(Filter)),
    }),
  );

export type DescribeReplicationTableStatisticsMessage =
  typeof DescribeReplicationTableStatisticsMessage.Type;

export const DescribeReplicationTaskAssessmentRunsMessage =
  DescribeCertificatesMessage;

export type DescribeReplicationTaskAssessmentRunsMessage =
  typeof DescribeReplicationTaskAssessmentRunsMessage.Type;

export const DescribeReplicationTaskIndividualAssessmentsMessage =
  DescribeCertificatesMessage;

export type DescribeReplicationTaskIndividualAssessmentsMessage =
  typeof DescribeReplicationTaskIndividualAssessmentsMessage.Type;

export const DescribeReplicationTasksMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Filters: Schema_optionalKey(Schema_Array(Filter)),
      MaxRecords: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      Marker: Schema_optionalKey(Schema_String),
      WithoutSettings: Schema_optionalKey(Schema_Boolean),
    }),
);

export type DescribeReplicationTasksMessage =
  typeof DescribeReplicationTasksMessage.Type;

export const DescribeReplicationsMessage = DescribeCertificatesMessage;

export type DescribeReplicationsMessage =
  typeof DescribeReplicationsMessage.Type;

export const DescribeTableStatisticsMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ReplicationTaskArn: Schema_String,
      MaxRecords: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      Marker: Schema_optionalKey(Schema_String),
      Filters: Schema_optionalKey(Schema_Array(Filter)),
    }),
);

export type DescribeTableStatisticsMessage =
  typeof DescribeTableStatisticsMessage.Type;

export const DescribeDataMigrationsMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Filters: Schema_optionalKey(Schema_Array(Filter)),
      MaxRecords: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      Marker: Schema_optionalKey(Marker),
      WithoutSettings: Schema_optionalKey(Schema_Boolean),
      WithoutStatistics: Schema_optionalKey(Schema_Boolean),
    }),
);

export type DescribeDataMigrationsMessage =
  typeof DescribeDataMigrationsMessage.Type;

export const DescribeEventCategoriesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EventCategoryGroupList: Schema_optionalKey(
        Schema_Array(EventCategoryGroup),
      ),
    }),
);

export type DescribeEventCategoriesResponse =
  typeof DescribeEventCategoriesResponse.Type;

export const DescribeEventsMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SourceIdentifier: Schema_optionalKey(Schema_String),
    SourceType: Schema_optionalKey(SourceType),
    StartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Duration: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    EventCategories: Schema_optionalKey(Schema_Array(Schema_String)),
    Filters: Schema_optionalKey(Schema_Array(Filter)),
    MaxRecords: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    Marker: Schema_optionalKey(Schema_String),
  }),
);

export type DescribeEventsMessage = typeof DescribeEventsMessage.Type;

export const Event = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SourceIdentifier: Schema_optionalKey(Schema_String),
    SourceType: Schema_optionalKey(SourceType),
    Message: Schema_optionalKey(Schema_String),
    EventCategories: Schema_optionalKey(Schema_Array(Schema_String)),
    Date: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "Event" }),
);

export type Event = typeof Event.Type;

export const DescribeFleetAdvisorLsaAnalysisResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Analysis: Schema_optionalKey(
        Schema_Array(FleetAdvisorLsaAnalysisResponse),
      ),
      NextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type DescribeFleetAdvisorLsaAnalysisResponse =
  typeof DescribeFleetAdvisorLsaAnalysisResponse.Type;

export const DescribeFleetAdvisorSchemaObjectSummaryResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FleetAdvisorSchemaObjects: Schema_optionalKey(
        Schema_Array(FleetAdvisorSchemaObjectResponse),
      ),
      NextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type DescribeFleetAdvisorSchemaObjectSummaryResponse =
  typeof DescribeFleetAdvisorSchemaObjectSummaryResponse.Type;

export const DescribeMetadataModelMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SelectionRules: Schema_String,
      MigrationProjectIdentifier: MigrationProjectIdentifier,
      Origin: OriginTypeValue,
    }),
);

export type DescribeMetadataModelMessage =
  typeof DescribeMetadataModelMessage.Type;

export const DescribeMetadataModelChildrenMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SelectionRules: Schema_String,
      MigrationProjectIdentifier: MigrationProjectIdentifier,
      Origin: OriginTypeValue,
      Marker: Schema_optionalKey(Schema_String),
      MaxRecords: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
    }),
  );

export type DescribeMetadataModelChildrenMessage =
  typeof DescribeMetadataModelChildrenMessage.Type;

export const StartMetadataModelExportAsScriptMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MigrationProjectIdentifier: MigrationProjectIdentifier,
      SelectionRules: Schema_String,
      Origin: OriginTypeValue,
      FileName: Schema_optionalKey(Schema_String),
    }),
  );

export type StartMetadataModelExportAsScriptMessage =
  typeof StartMetadataModelExportAsScriptMessage.Type;

export const StartMetadataModelImportMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MigrationProjectIdentifier: MigrationProjectIdentifier,
      SelectionRules: Schema_String,
      Origin: OriginTypeValue,
      Refresh: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    }),
);

export type StartMetadataModelImportMessage =
  typeof StartMetadataModelImportMessage.Type;

export const DescribeMetadataModelResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MetadataModelName: Schema_optionalKey(Schema_String),
      MetadataModelType: Schema_optionalKey(Schema_String),
      TargetMetadataModels: Schema_optionalKey(
        Schema_Array(MetadataModelReference),
      ),
      Definition: Schema_optionalKey(Schema_String),
    }),
);

export type DescribeMetadataModelResponse =
  typeof DescribeMetadataModelResponse.Type;

export const DescribeMetadataModelChildrenResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Marker: Schema_optionalKey(Schema_String),
      MetadataModelChildren: Schema_optionalKey(
        Schema_Array(MetadataModelReference),
      ),
    }),
  );

export type DescribeMetadataModelChildrenResponse =
  typeof DescribeMetadataModelChildrenResponse.Type;

export const DescribeRecommendationLimitationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(Schema_String),
      Limitations: Schema_optionalKey(Schema_Array(Limitation)),
    }),
  );

export type DescribeRecommendationLimitationsResponse =
  typeof DescribeRecommendationLimitationsResponse.Type;

export const DescribeReplicationInstanceTaskLogsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReplicationInstanceArn: Schema_optionalKey(Schema_String),
      ReplicationInstanceTaskLogs: Schema_optionalKey(
        Schema_Array(ReplicationInstanceTaskLog),
      ),
      Marker: Schema_optionalKey(Schema_String),
    }),
  );

export type DescribeReplicationInstanceTaskLogsResponse =
  typeof DescribeReplicationInstanceTaskLogsResponse.Type;

export const DescribeReplicationTableStatisticsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReplicationConfigArn: Schema_optionalKey(Schema_String),
      Marker: Schema_optionalKey(Schema_String),
      ReplicationTableStatistics: Schema_optionalKey(
        Schema_Array(TableStatistics),
      ),
    }),
  );

export type DescribeReplicationTableStatisticsResponse =
  typeof DescribeReplicationTableStatisticsResponse.Type;

export const DescribeTableStatisticsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ReplicationTaskArn: Schema_optionalKey(Schema_String),
      TableStatistics: Schema_optionalKey(Schema_Array(TableStatistics)),
      Marker: Schema_optionalKey(Schema_String),
    }),
);

export type DescribeTableStatisticsResponse =
  typeof DescribeTableStatisticsResponse.Type;

export const DescribeReplicationTaskAssessmentResultsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Marker: Schema_optionalKey(Schema_String),
      BucketName: Schema_optionalKey(Schema_String),
      ReplicationTaskAssessmentResults: Schema_optionalKey(
        Schema_Array(ReplicationTaskAssessmentResult),
      ),
    }),
  );

export type DescribeReplicationTaskAssessmentResultsResponse =
  typeof DescribeReplicationTaskAssessmentResultsResponse.Type;

export const DescribeReplicationTaskIndividualAssessmentsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Marker: Schema_optionalKey(Schema_String),
      ReplicationTaskIndividualAssessments: Schema_optionalKey(
        Schema_Array(ReplicationTaskIndividualAssessment),
      ),
    }),
  );

export type DescribeReplicationTaskIndividualAssessmentsResponse =
  typeof DescribeReplicationTaskIndividualAssessmentsResponse.Type;

export const ExportMetadataModelAssessmentMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MigrationProjectIdentifier: MigrationProjectIdentifier,
      SelectionRules: Schema_String,
      FileName: Schema_optionalKey(Schema_String),
      AssessmentReportTypes: Schema_optionalKey(
        Schema_Array(AssessmentReportType).check(Schema_isMinLength(1)),
      ),
    }),
  );

export type ExportMetadataModelAssessmentMessage =
  typeof ExportMetadataModelAssessmentMessage.Type;

export const ExportMetadataModelAssessmentResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PdfReport: Schema_optionalKey(ExportMetadataModelAssessmentResultEntry),
      CsvReport: Schema_optionalKey(ExportMetadataModelAssessmentResultEntry),
    }),
  );

export type ExportMetadataModelAssessmentResponse =
  typeof ExportMetadataModelAssessmentResponse.Type;

export const ReloadReplicationTablesMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ReplicationConfigArn: Schema_String,
      TablesToReload: Schema_Array(TableToReload),
      ReloadOption: Schema_optionalKey(ReloadOptionValue),
    }),
);

export type ReloadReplicationTablesMessage =
  typeof ReloadReplicationTablesMessage.Type;

export const ReloadTablesMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReplicationTaskArn: Schema_String,
    TablesToReload: Schema_Array(TableToReload),
    ReloadOption: Schema_optionalKey(ReloadOptionValue),
  }),
);

export type ReloadTablesMessage = typeof ReloadTablesMessage.Type;

export const StartDataMigrationMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataMigrationIdentifier: Schema_String,
    StartType: StartReplicationMigrationTypeValue,
  }),
);

export type StartDataMigrationMessage = typeof StartDataMigrationMessage.Type;

export const StartRecommendationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DatabaseId: Schema_String,
      Settings: RecommendationSettings,
    }),
);

export type StartRecommendationsRequest =
  typeof StartRecommendationsRequest.Type;

export const StartRecommendationsRequestEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DatabaseId: Schema_String,
      Settings: RecommendationSettings,
    }).annotate({ identifier: "StartRecommendationsRequestEntry" }),
  );

export type StartRecommendationsRequestEntry =
  typeof StartRecommendationsRequestEntry.Type;

export const StartReplicationTaskMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ReplicationTaskArn: Schema_String,
      StartReplicationTaskType: StartReplicationTaskTypeValue,
      CdcStartTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CdcStartPosition: Schema_optionalKey(Schema_String),
      CdcStopPosition: Schema_optionalKey(Schema_String),
    }),
);

export type StartReplicationTaskMessage =
  typeof StartReplicationTaskMessage.Type;

export const ResourcePendingMaintenanceActions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ResourceIdentifier: Schema_optionalKey(Schema_String),
      PendingMaintenanceActionDetails: Schema_optionalKey(
        Schema_Array(PendingMaintenanceAction),
      ),
    }).annotate({ identifier: "ResourcePendingMaintenanceActions" }),
  );

export type ResourcePendingMaintenanceActions =
  typeof ResourcePendingMaintenanceActions.Type;

export const ReplicationTaskAssessmentRun = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ReplicationTaskAssessmentRunArn: Schema_optionalKey(Schema_String),
      ReplicationTaskArn: Schema_optionalKey(Schema_String),
      Status: Schema_optionalKey(Schema_String),
      ReplicationTaskAssessmentRunCreationDate: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      AssessmentProgress: Schema_optionalKey(
        ReplicationTaskAssessmentRunProgress,
      ),
      LastFailureMessage: Schema_optionalKey(Schema_String),
      ServiceAccessRoleArn: Schema_optionalKey(Schema_String),
      ResultLocationBucket: Schema_optionalKey(Schema_String),
      ResultLocationFolder: Schema_optionalKey(Schema_String),
      ResultEncryptionMode: Schema_optionalKey(Schema_String),
      ResultKmsKeyArn: Schema_optionalKey(Schema_String),
      AssessmentRunName: Schema_optionalKey(Schema_String),
      IsLatestTaskAssessmentRun: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      ResultStatistic: Schema_optionalKey(
        ReplicationTaskAssessmentRunResultStatistic,
      ),
    }).annotate({ identifier: "ReplicationTaskAssessmentRun" }),
);

export type ReplicationTaskAssessmentRun =
  typeof ReplicationTaskAssessmentRun.Type;

export const PremigrationAssessmentStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PremigrationAssessmentRunArn: Schema_optionalKey(Schema_String),
      FailOnAssessmentFailure: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      Status: Schema_optionalKey(Schema_String),
      PremigrationAssessmentRunCreationDate: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      AssessmentProgress: Schema_optionalKey(
        ReplicationTaskAssessmentRunProgress,
      ),
      LastFailureMessage: Schema_optionalKey(Schema_String),
      ResultLocationBucket: Schema_optionalKey(Schema_String),
      ResultLocationFolder: Schema_optionalKey(Schema_String),
      ResultEncryptionMode: Schema_optionalKey(Schema_String),
      ResultKmsKeyArn: Schema_optionalKey(Schema_String),
      ResultStatistic: Schema_optionalKey(
        ReplicationTaskAssessmentRunResultStatistic,
      ),
    }).annotate({ identifier: "PremigrationAssessmentStatus" }),
);

export type PremigrationAssessmentStatus =
  typeof PremigrationAssessmentStatus.Type;

export const TargetDataSetting = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TablePreparationMode: Schema_optionalKey(TablePreparationMode),
  }).annotate({ identifier: "TargetDataSetting" }),
);

export type TargetDataSetting = typeof TargetDataSetting.Type;

export const RedshiftSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AcceptAnyDate: Schema_optionalKey(Schema_Boolean),
    AfterConnectScript: Schema_optionalKey(Schema_String),
    BucketFolder: Schema_optionalKey(Schema_String),
    BucketName: Schema_optionalKey(Schema_String),
    CaseSensitiveNames: Schema_optionalKey(Schema_Boolean),
    CompUpdate: Schema_optionalKey(Schema_Boolean),
    ConnectionTimeout: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    DatabaseName: Schema_optionalKey(Schema_String),
    DateFormat: Schema_optionalKey(Schema_String),
    EmptyAsNull: Schema_optionalKey(Schema_Boolean),
    EncryptionMode: Schema_optionalKey(EncryptionModeValue),
    ExplicitIds: Schema_optionalKey(Schema_Boolean),
    FileTransferUploadStreams: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    LoadTimeout: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    MaxFileSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    Password: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    Port: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    RemoveQuotes: Schema_optionalKey(Schema_Boolean),
    ReplaceInvalidChars: Schema_optionalKey(Schema_String),
    ReplaceChars: Schema_optionalKey(Schema_String),
    ServerName: Schema_optionalKey(Schema_String),
    ServiceAccessRoleArn: Schema_optionalKey(Schema_String),
    ServerSideEncryptionKmsKeyId: Schema_optionalKey(Schema_String),
    TimeFormat: Schema_optionalKey(Schema_String),
    TrimBlanks: Schema_optionalKey(Schema_Boolean),
    TruncateColumns: Schema_optionalKey(Schema_Boolean),
    Username: Schema_optionalKey(Schema_String),
    WriteBufferSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    SecretsManagerAccessRoleArn: Schema_optionalKey(Schema_String),
    SecretsManagerSecretId: Schema_optionalKey(Schema_String),
    MapBooleanAsBoolean: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "RedshiftSettings" }),
);

export type RedshiftSettings = typeof RedshiftSettings.Type;

export const S3Settings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServiceAccessRoleArn: Schema_optionalKey(Schema_String),
    ExternalTableDefinition: Schema_optionalKey(Schema_String),
    CsvRowDelimiter: Schema_optionalKey(Schema_String),
    CsvDelimiter: Schema_optionalKey(Schema_String),
    BucketFolder: Schema_optionalKey(Schema_String),
    BucketName: Schema_optionalKey(Schema_String),
    CompressionType: Schema_optionalKey(CompressionTypeValue),
    EncryptionMode: Schema_optionalKey(EncryptionModeValue),
    ServerSideEncryptionKmsKeyId: Schema_optionalKey(Schema_String),
    DataFormat: Schema_optionalKey(DataFormatValue),
    EncodingType: Schema_optionalKey(EncodingTypeValue),
    DictPageSizeLimit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    RowGroupLength: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    DataPageSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ParquetVersion: Schema_optionalKey(ParquetVersionValue),
    EnableStatistics: Schema_optionalKey(Schema_Boolean),
    IncludeOpForFullLoad: Schema_optionalKey(Schema_Boolean),
    CdcInsertsOnly: Schema_optionalKey(Schema_Boolean),
    TimestampColumnName: Schema_optionalKey(Schema_String),
    ParquetTimestampInMillisecond: Schema_optionalKey(Schema_Boolean),
    CdcInsertsAndUpdates: Schema_optionalKey(Schema_Boolean),
    DatePartitionEnabled: Schema_optionalKey(Schema_Boolean),
    DatePartitionSequence: Schema_optionalKey(DatePartitionSequenceValue),
    DatePartitionDelimiter: Schema_optionalKey(DatePartitionDelimiterValue),
    UseCsvNoSupValue: Schema_optionalKey(Schema_Boolean),
    CsvNoSupValue: Schema_optionalKey(Schema_String),
    PreserveTransactions: Schema_optionalKey(Schema_Boolean),
    CdcPath: Schema_optionalKey(Schema_String),
    UseTaskStartTimeForFullLoadTimestamp: Schema_optionalKey(Schema_Boolean),
    CannedAclForObjects: Schema_optionalKey(CannedAclForObjectsValue),
    AddColumnName: Schema_optionalKey(Schema_Boolean),
    CdcMaxBatchInterval: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    CdcMinFileSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    CsvNullValue: Schema_optionalKey(Schema_String),
    IgnoreHeaderRows: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    MaxFileSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    Rfc4180: Schema_optionalKey(Schema_Boolean),
    DatePartitionTimezone: Schema_optionalKey(Schema_String),
    AddTrailingPaddingCharacter: Schema_optionalKey(Schema_Boolean),
    ExpectedBucketOwner: Schema_optionalKey(Schema_String),
    GlueCatalogGeneration: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "S3Settings" }),
);

export type S3Settings = typeof S3Settings.Type;

export const MongoDbDataProviderSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ServerName: Schema_optionalKey(Schema_String),
      Port: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      DatabaseName: Schema_optionalKey(Schema_String),
      SslMode: Schema_optionalKey(DmsSslModeValue),
      CertificateArn: Schema_optionalKey(Schema_String),
      AuthType: Schema_optionalKey(AuthTypeValue),
      AuthSource: Schema_optionalKey(Schema_String),
      AuthMechanism: Schema_optionalKey(AuthMechanismValue),
    }).annotate({ identifier: "MongoDbDataProviderSettings" }),
);

export type MongoDbDataProviderSettings =
  typeof MongoDbDataProviderSettings.Type;

export const MongoDbSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Username: Schema_optionalKey(Schema_String),
    Password: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    ServerName: Schema_optionalKey(Schema_String),
    Port: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    DatabaseName: Schema_optionalKey(Schema_String),
    AuthType: Schema_optionalKey(AuthTypeValue),
    AuthMechanism: Schema_optionalKey(AuthMechanismValue),
    NestingLevel: Schema_optionalKey(NestingLevelValue),
    ExtractDocId: Schema_optionalKey(Schema_String),
    DocsToInvestigate: Schema_optionalKey(Schema_String),
    AuthSource: Schema_optionalKey(Schema_String),
    KmsKeyId: Schema_optionalKey(Schema_String),
    SecretsManagerAccessRoleArn: Schema_optionalKey(Schema_String),
    SecretsManagerSecretId: Schema_optionalKey(Schema_String),
    UseUpdateLookUp: Schema_optionalKey(Schema_Boolean),
    ReplicateShardCollections: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "MongoDbSettings" }),
);

export type MongoDbSettings = typeof MongoDbSettings.Type;

export const DocDbSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Username: Schema_optionalKey(Schema_String),
    Password: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    ServerName: Schema_optionalKey(Schema_String),
    Port: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    DatabaseName: Schema_optionalKey(Schema_String),
    NestingLevel: Schema_optionalKey(NestingLevelValue),
    ExtractDocId: Schema_optionalKey(Schema_Boolean),
    DocsToInvestigate: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    KmsKeyId: Schema_optionalKey(Schema_String),
    SecretsManagerAccessRoleArn: Schema_optionalKey(Schema_String),
    SecretsManagerSecretId: Schema_optionalKey(Schema_String),
    UseUpdateLookUp: Schema_optionalKey(Schema_Boolean),
    ReplicateShardCollections: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "DocDbSettings" }),
);

export type DocDbSettings = typeof DocDbSettings.Type;

export const KinesisSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StreamArn: Schema_optionalKey(Schema_String),
    MessageFormat: Schema_optionalKey(MessageFormatValue),
    ServiceAccessRoleArn: Schema_optionalKey(Schema_String),
    IncludeTransactionDetails: Schema_optionalKey(Schema_Boolean),
    IncludePartitionValue: Schema_optionalKey(Schema_Boolean),
    PartitionIncludeSchemaTable: Schema_optionalKey(Schema_Boolean),
    IncludeTableAlterOperations: Schema_optionalKey(Schema_Boolean),
    IncludeControlDetails: Schema_optionalKey(Schema_Boolean),
    IncludeNullAndEmpty: Schema_optionalKey(Schema_Boolean),
    NoHexPrefix: Schema_optionalKey(Schema_Boolean),
    UseLargeIntegerValue: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "KinesisSettings" }),
);

export type KinesisSettings = typeof KinesisSettings.Type;

export const KafkaSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Broker: Schema_optionalKey(Schema_String),
    Topic: Schema_optionalKey(Schema_String),
    MessageFormat: Schema_optionalKey(MessageFormatValue),
    IncludeTransactionDetails: Schema_optionalKey(Schema_Boolean),
    IncludePartitionValue: Schema_optionalKey(Schema_Boolean),
    PartitionIncludeSchemaTable: Schema_optionalKey(Schema_Boolean),
    IncludeTableAlterOperations: Schema_optionalKey(Schema_Boolean),
    IncludeControlDetails: Schema_optionalKey(Schema_Boolean),
    MessageMaxBytes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    IncludeNullAndEmpty: Schema_optionalKey(Schema_Boolean),
    SecurityProtocol: Schema_optionalKey(KafkaSecurityProtocol),
    SslClientCertificateArn: Schema_optionalKey(Schema_String),
    SslClientKeyArn: Schema_optionalKey(Schema_String),
    SslClientKeyPassword: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    SslCaCertificateArn: Schema_optionalKey(Schema_String),
    SaslUsername: Schema_optionalKey(Schema_String),
    SaslPassword: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    NoHexPrefix: Schema_optionalKey(Schema_Boolean),
    SaslMechanism: Schema_optionalKey(KafkaSaslMechanism),
    SslEndpointIdentificationAlgorithm: Schema_optionalKey(
      KafkaSslEndpointIdentificationAlgorithm,
    ),
    UseLargeIntegerValue: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "KafkaSettings" }),
);

export type KafkaSettings = typeof KafkaSettings.Type;

export const PostgreSQLSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AfterConnectScript: Schema_optionalKey(Schema_String),
    CaptureDdls: Schema_optionalKey(Schema_Boolean),
    MaxFileSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    DatabaseName: Schema_optionalKey(Schema_String),
    DdlArtifactsSchema: Schema_optionalKey(Schema_String),
    ExecuteTimeout: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    FailTasksOnLobTruncation: Schema_optionalKey(Schema_Boolean),
    HeartbeatEnable: Schema_optionalKey(Schema_Boolean),
    HeartbeatSchema: Schema_optionalKey(Schema_String),
    HeartbeatFrequency: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    Password: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    Port: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ServerName: Schema_optionalKey(Schema_String),
    Username: Schema_optionalKey(Schema_String),
    SlotName: Schema_optionalKey(Schema_String),
    PluginName: Schema_optionalKey(PluginNameValue),
    SecretsManagerAccessRoleArn: Schema_optionalKey(Schema_String),
    SecretsManagerSecretId: Schema_optionalKey(Schema_String),
    TrimSpaceInChar: Schema_optionalKey(Schema_Boolean),
    MapBooleanAsBoolean: Schema_optionalKey(Schema_Boolean),
    MapJsonbAsClob: Schema_optionalKey(Schema_Boolean),
    MapLongVarcharAs: Schema_optionalKey(LongVarcharMappingType),
    DatabaseMode: Schema_optionalKey(DatabaseMode),
    BabelfishDatabaseName: Schema_optionalKey(Schema_String),
    DisableUnicodeSourceFilter: Schema_optionalKey(Schema_Boolean),
    ServiceAccessRoleArn: Schema_optionalKey(Schema_String),
    AuthenticationMethod: Schema_optionalKey(PostgreSQLAuthenticationMethod),
  }).annotate({ identifier: "PostgreSQLSettings" }),
);

export type PostgreSQLSettings = typeof PostgreSQLSettings.Type;

export const GcpMySQLSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AfterConnectScript: Schema_optionalKey(Schema_String),
    CleanSourceMetadataOnMismatch: Schema_optionalKey(Schema_Boolean),
    DatabaseName: Schema_optionalKey(Schema_String),
    EventsPollInterval: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    TargetDbType: Schema_optionalKey(TargetDbType),
    MaxFileSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ParallelLoadThreads: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    Password: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    Port: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ServerName: Schema_optionalKey(Schema_String),
    ServerTimezone: Schema_optionalKey(Schema_String),
    Username: Schema_optionalKey(Schema_String),
    SecretsManagerAccessRoleArn: Schema_optionalKey(Schema_String),
    SecretsManagerSecretId: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "GcpMySQLSettings" }),
);

export type GcpMySQLSettings = typeof GcpMySQLSettings.Type;

export const MySQLSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AfterConnectScript: Schema_optionalKey(Schema_String),
    CleanSourceMetadataOnMismatch: Schema_optionalKey(Schema_Boolean),
    DatabaseName: Schema_optionalKey(Schema_String),
    EventsPollInterval: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    TargetDbType: Schema_optionalKey(TargetDbType),
    MaxFileSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ParallelLoadThreads: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    Password: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    Port: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ServerName: Schema_optionalKey(Schema_String),
    ServerTimezone: Schema_optionalKey(Schema_String),
    Username: Schema_optionalKey(Schema_String),
    SecretsManagerAccessRoleArn: Schema_optionalKey(Schema_String),
    SecretsManagerSecretId: Schema_optionalKey(Schema_String),
    ExecuteTimeout: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ServiceAccessRoleArn: Schema_optionalKey(Schema_String),
    AuthenticationMethod: Schema_optionalKey(MySQLAuthenticationMethod),
  }).annotate({ identifier: "MySQLSettings" }),
);

export type MySQLSettings = typeof MySQLSettings.Type;

export const OracleSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AddSupplementalLogging: Schema_optionalKey(Schema_Boolean),
    ArchivedLogDestId: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    AdditionalArchivedLogDestId: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ExtraArchivedLogDestIds: Schema_optionalKey(
      Schema_Array(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
    ),
    AllowSelectNestedTables: Schema_optionalKey(Schema_Boolean),
    ParallelAsmReadThreads: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ReadAheadBlocks: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    AccessAlternateDirectly: Schema_optionalKey(Schema_Boolean),
    UseAlternateFolderForOnline: Schema_optionalKey(Schema_Boolean),
    OraclePathPrefix: Schema_optionalKey(Schema_String),
    UsePathPrefix: Schema_optionalKey(Schema_String),
    ReplacePathPrefix: Schema_optionalKey(Schema_Boolean),
    EnableHomogenousTablespace: Schema_optionalKey(Schema_Boolean),
    DirectPathNoLog: Schema_optionalKey(Schema_Boolean),
    ArchivedLogsOnly: Schema_optionalKey(Schema_Boolean),
    AsmPassword: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    AsmServer: Schema_optionalKey(Schema_String),
    AsmUser: Schema_optionalKey(Schema_String),
    CharLengthSemantics: Schema_optionalKey(CharLengthSemantics),
    DatabaseName: Schema_optionalKey(Schema_String),
    DirectPathParallelLoad: Schema_optionalKey(Schema_Boolean),
    FailTasksOnLobTruncation: Schema_optionalKey(Schema_Boolean),
    NumberDatatypeScale: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    Password: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    Port: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ReadTableSpaceName: Schema_optionalKey(Schema_Boolean),
    RetryInterval: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    SecurityDbEncryption: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    SecurityDbEncryptionName: Schema_optionalKey(Schema_String),
    ServerName: Schema_optionalKey(Schema_String),
    SpatialDataOptionToGeoJsonFunctionName: Schema_optionalKey(Schema_String),
    StandbyDelayTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    Username: Schema_optionalKey(Schema_String),
    UseBFile: Schema_optionalKey(Schema_Boolean),
    UseDirectPathFullLoad: Schema_optionalKey(Schema_Boolean),
    UseLogminerReader: Schema_optionalKey(Schema_Boolean),
    SecretsManagerAccessRoleArn: Schema_optionalKey(Schema_String),
    SecretsManagerSecretId: Schema_optionalKey(Schema_String),
    SecretsManagerOracleAsmAccessRoleArn: Schema_optionalKey(Schema_String),
    SecretsManagerOracleAsmSecretId: Schema_optionalKey(Schema_String),
    TrimSpaceInChar: Schema_optionalKey(Schema_Boolean),
    ConvertTimestampWithZoneToUTC: Schema_optionalKey(Schema_Boolean),
    OpenTransactionWindow: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    AuthenticationMethod: Schema_optionalKey(OracleAuthenticationMethod),
  }).annotate({ identifier: "OracleSettings" }),
);

export type OracleSettings = typeof OracleSettings.Type;

export const MicrosoftSQLServerSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Port: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    BcpPacketSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    DatabaseName: Schema_optionalKey(Schema_String),
    ControlTablesFileGroup: Schema_optionalKey(Schema_String),
    Password: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    QuerySingleAlwaysOnNode: Schema_optionalKey(Schema_Boolean),
    ReadBackupOnly: Schema_optionalKey(Schema_Boolean),
    SafeguardPolicy: Schema_optionalKey(SafeguardPolicy),
    ServerName: Schema_optionalKey(Schema_String),
    Username: Schema_optionalKey(Schema_String),
    UseBcpFullLoad: Schema_optionalKey(Schema_Boolean),
    UseThirdPartyBackupDevice: Schema_optionalKey(Schema_Boolean),
    SecretsManagerAccessRoleArn: Schema_optionalKey(Schema_String),
    SecretsManagerSecretId: Schema_optionalKey(Schema_String),
    TrimSpaceInChar: Schema_optionalKey(Schema_Boolean),
    TlogAccessMode: Schema_optionalKey(TlogAccessMode),
    ForceLobLookup: Schema_optionalKey(Schema_Boolean),
    AuthenticationMethod: Schema_optionalKey(SqlServerAuthenticationMethod),
  }).annotate({ identifier: "MicrosoftSQLServerSettings" }),
);

export type MicrosoftSQLServerSettings = typeof MicrosoftSQLServerSettings.Type;

export const RedisSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServerName: Schema_String,
    Port: Schema_Number.annotate({ format: "int32", default: 0 }).check(
      Schema_isInt(),
    ),
    SslSecurityProtocol: Schema_optionalKey(SslSecurityProtocolValue),
    AuthType: Schema_optionalKey(RedisAuthTypeValue),
    AuthUserName: Schema_optionalKey(Schema_String),
    AuthPassword: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    SslCaCertificateArn: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "RedisSettings" }),
);

export type RedisSettings = typeof RedisSettings.Type;

export const MigrationProject = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MigrationProjectName: Schema_optionalKey(Schema_String),
    MigrationProjectArn: Schema_optionalKey(Schema_String),
    MigrationProjectCreationTime: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    SourceDataProviderDescriptors: Schema_optionalKey(
      Schema_Array(DataProviderDescriptor),
    ),
    TargetDataProviderDescriptors: Schema_optionalKey(
      Schema_Array(DataProviderDescriptor),
    ),
    InstanceProfileArn: Schema_optionalKey(Schema_String),
    InstanceProfileName: Schema_optionalKey(Schema_String),
    TransformationRules: Schema_optionalKey(Schema_String),
    Description: Schema_optionalKey(Schema_String),
    SchemaConversionApplicationAttributes: Schema_optionalKey(
      SCApplicationAttributes,
    ),
  }).annotate({ identifier: "MigrationProject" }),
);

export type MigrationProject = typeof MigrationProject.Type;

export const ReplicationTask = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReplicationTaskIdentifier: Schema_optionalKey(Schema_String),
    SourceEndpointArn: Schema_optionalKey(Schema_String),
    TargetEndpointArn: Schema_optionalKey(Schema_String),
    ReplicationInstanceArn: Schema_optionalKey(Schema_String),
    MigrationType: Schema_optionalKey(MigrationTypeValue),
    TableMappings: Schema_optionalKey(Schema_String),
    ReplicationTaskSettings: Schema_optionalKey(Schema_String),
    Status: Schema_optionalKey(Schema_String),
    LastFailureMessage: Schema_optionalKey(Schema_String),
    StopReason: Schema_optionalKey(Schema_String),
    ReplicationTaskCreationDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ReplicationTaskStartDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CdcStartPosition: Schema_optionalKey(Schema_String),
    CdcStopPosition: Schema_optionalKey(Schema_String),
    RecoveryCheckpoint: Schema_optionalKey(Schema_String),
    ReplicationTaskArn: Schema_optionalKey(Schema_String),
    ReplicationTaskStats: Schema_optionalKey(ReplicationTaskStats),
    TaskData: Schema_optionalKey(Schema_String),
    TargetReplicationInstanceArn: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "ReplicationTask" }),
);

export type ReplicationTask = typeof ReplicationTask.Type;

export const EndpointSetting = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(Schema_String),
    Type: Schema_optionalKey(EndpointSettingTypeValue),
    EnumValues: Schema_optionalKey(Schema_Array(Schema_String)),
    Sensitive: Schema_optionalKey(Schema_Boolean),
    Units: Schema_optionalKey(Schema_String),
    Applicability: Schema_optionalKey(Schema_String),
    IntValueMin: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    IntValueMax: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    DefaultValue: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "EndpointSetting" }),
);

export type EndpointSetting = typeof EndpointSetting.Type;

export const EngineVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Version: Schema_optionalKey(Schema_String),
    Lifecycle: Schema_optionalKey(Schema_String),
    ReleaseStatus: Schema_optionalKey(ReleaseStatusValues),
    LaunchDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    AutoUpgradeDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DeprecationDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ForceUpgradeDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    AvailableUpgrades: Schema_optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "EngineVersion" }),
);

export type EngineVersion = typeof EngineVersion.Type;

export const OrderableReplicationInstance = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EngineVersion: Schema_optionalKey(Schema_String),
      ReplicationInstanceClass: Schema_optionalKey(ReplicationInstanceClass),
      StorageType: Schema_optionalKey(Schema_String),
      MinAllocatedStorage: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
      MaxAllocatedStorage: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
      DefaultAllocatedStorage: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
      IncludedAllocatedStorage: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
      AvailabilityZones: Schema_optionalKey(Schema_Array(Schema_String)),
      ReleaseStatus: Schema_optionalKey(ReleaseStatusValues),
    }).annotate({ identifier: "OrderableReplicationInstance" }),
);

export type OrderableReplicationInstance =
  typeof OrderableReplicationInstance.Type;

export const DatabaseResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatabaseId: Schema_optionalKey(Schema_String),
    DatabaseName: Schema_optionalKey(Schema_String),
    IpAddress: Schema_optionalKey(Schema_String),
    NumberOfSchemas: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    Server: Schema_optionalKey(ServerShortInfoResponse),
    SoftwareDetails: Schema_optionalKey(
      DatabaseInstanceSoftwareDetailsResponse,
    ),
    Collectors: Schema_optionalKey(Schema_Array(CollectorShortInfoResponse)),
  }).annotate({ identifier: "DatabaseResponse" }),
);

export type DatabaseResponse = typeof DatabaseResponse.Type;

export const SchemaResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CodeLineCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    CodeSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    Complexity: Schema_optionalKey(Schema_String),
    Server: Schema_optionalKey(ServerShortInfoResponse),
    DatabaseInstance: Schema_optionalKey(DatabaseShortInfoResponse),
    SchemaId: Schema_optionalKey(Schema_String),
    SchemaName: Schema_optionalKey(Schema_String),
    OriginalSchema: Schema_optionalKey(SchemaShortInfoResponse),
    Similarity: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "SchemaResponse" }),
);

export type SchemaResponse = typeof SchemaResponse.Type;

export const RefreshSchemasStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EndpointArn: Schema_optionalKey(Schema_String),
    ReplicationInstanceArn: Schema_optionalKey(Schema_String),
    Status: Schema_optionalKey(RefreshSchemasStatusTypeValue),
    LastRefreshDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastFailureMessage: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "RefreshSchemasStatus" }),
);

export type RefreshSchemasStatus = typeof RefreshSchemasStatus.Type;

export const MetadataModelProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        StatementProperties: StatementProperties,
      }).annotate({ title: "StatementProperties" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "MetadataModelProperties" }),
);

export type MetadataModelProperties = typeof MetadataModelProperties.Type;

export const ErrorDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        defaultErrorDetails: DefaultErrorDetails,
      }).annotate({ title: "defaultErrorDetails" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ErrorDetails" }),
);

export type ErrorDetails = typeof ErrorDetails.Type;

export const Progress = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProgressPercent: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    TotalObjects: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    ProgressStep: Schema_optionalKey(Schema_String),
    ProcessedObject: Schema_optionalKey(ProcessedObject),
  }).annotate({ identifier: "Progress" }),
);

export type Progress = typeof Progress.Type;

export const Subnet = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SubnetIdentifier: Schema_optionalKey(Schema_String),
    SubnetAvailabilityZone: Schema_optionalKey(AvailabilityZone),
    SubnetStatus: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "Subnet" }),
);

export type Subnet = typeof Subnet.Type;

export const CollectorHealthCheck = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CollectorStatus: Schema_optionalKey(CollectorStatus),
    LocalCollectorS3Access: Schema_optionalKey(Schema_Boolean),
    WebCollectorS3Access: Schema_optionalKey(Schema_Boolean),
    WebCollectorGrantedRoleBasedAccess: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "CollectorHealthCheck" }),
);

export type CollectorHealthCheck = typeof CollectorHealthCheck.Type;

export const RdsRecommendation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RequirementsToTarget: Schema_optionalKey(RdsRequirements),
    TargetConfiguration: Schema_optionalKey(RdsConfiguration),
  }).annotate({ identifier: "RdsRecommendation" }),
);

export type RdsRecommendation = typeof RdsRecommendation.Type;

export const DescribeEndpointTypesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Marker: Schema_optionalKey(Schema_String),
      SupportedEndpointTypes: Schema_optionalKey(
        Schema_Array(SupportedEndpointType),
      ),
    }),
);

export type DescribeEndpointTypesResponse =
  typeof DescribeEndpointTypesResponse.Type;

export const CreateReplicationConfigResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ReplicationConfig: Schema_optionalKey(ReplicationConfig),
    }),
);

export type CreateReplicationConfigResponse =
  typeof CreateReplicationConfigResponse.Type;

export const DeleteReplicationConfigResponse = CreateReplicationConfigResponse;

export type DeleteReplicationConfigResponse =
  typeof DeleteReplicationConfigResponse.Type;

export const DescribeReplicationConfigsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Marker: Schema_optionalKey(Schema_String),
      ReplicationConfigs: Schema_optionalKey(Schema_Array(ReplicationConfig)),
    }),
  );

export type DescribeReplicationConfigsResponse =
  typeof DescribeReplicationConfigsResponse.Type;

export const ModifyReplicationConfigResponse = CreateReplicationConfigResponse;

export type ModifyReplicationConfigResponse =
  typeof ModifyReplicationConfigResponse.Type;

export const DescribeEventsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Marker: Schema_optionalKey(Schema_String),
    Events: Schema_optionalKey(Schema_Array(Event)),
  }),
);

export type DescribeEventsResponse = typeof DescribeEventsResponse.Type;

export const BatchStartRecommendationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Data: Schema_optionalKey(Schema_Array(StartRecommendationsRequestEntry)),
    }),
  );

export type BatchStartRecommendationsRequest =
  typeof BatchStartRecommendationsRequest.Type;

export const ApplyPendingMaintenanceActionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ResourcePendingMaintenanceActions: Schema_optionalKey(
        ResourcePendingMaintenanceActions,
      ),
    }),
  );

export type ApplyPendingMaintenanceActionResponse =
  typeof ApplyPendingMaintenanceActionResponse.Type;

export const DescribePendingMaintenanceActionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PendingMaintenanceActions: Schema_optionalKey(
        Schema_Array(ResourcePendingMaintenanceActions),
      ),
      Marker: Schema_optionalKey(Schema_String),
    }),
  );

export type DescribePendingMaintenanceActionsResponse =
  typeof DescribePendingMaintenanceActionsResponse.Type;

export const CancelReplicationTaskAssessmentRunResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReplicationTaskAssessmentRun: Schema_optionalKey(
        ReplicationTaskAssessmentRun,
      ),
    }),
  );

export type CancelReplicationTaskAssessmentRunResponse =
  typeof CancelReplicationTaskAssessmentRunResponse.Type;

export const DeleteReplicationTaskAssessmentRunResponse =
  CancelReplicationTaskAssessmentRunResponse;

export type DeleteReplicationTaskAssessmentRunResponse =
  typeof DeleteReplicationTaskAssessmentRunResponse.Type;

export const DescribeReplicationTaskAssessmentRunsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Marker: Schema_optionalKey(Schema_String),
      ReplicationTaskAssessmentRuns: Schema_optionalKey(
        Schema_Array(ReplicationTaskAssessmentRun),
      ),
    }),
  );

export type DescribeReplicationTaskAssessmentRunsResponse =
  typeof DescribeReplicationTaskAssessmentRunsResponse.Type;

export const StartReplicationTaskAssessmentRunResponse =
  CancelReplicationTaskAssessmentRunResponse;

export type StartReplicationTaskAssessmentRunResponse =
  typeof StartReplicationTaskAssessmentRunResponse.Type;

export const Replication = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReplicationConfigIdentifier: Schema_optionalKey(Schema_String),
    ReplicationConfigArn: Schema_optionalKey(Schema_String),
    SourceEndpointArn: Schema_optionalKey(Schema_String),
    TargetEndpointArn: Schema_optionalKey(Schema_String),
    ReplicationType: Schema_optionalKey(MigrationTypeValue),
    Status: Schema_optionalKey(Schema_String),
    ProvisionData: Schema_optionalKey(ProvisionData),
    PremigrationAssessmentStatuses: Schema_optionalKey(
      Schema_Array(PremigrationAssessmentStatus),
    ),
    StopReason: Schema_optionalKey(Schema_String),
    FailureMessages: Schema_optionalKey(Schema_Array(Schema_String)),
    ReplicationStats: Schema_optionalKey(ReplicationStats),
    StartReplicationType: Schema_optionalKey(Schema_String),
    CdcStartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CdcStartPosition: Schema_optionalKey(Schema_String),
    CdcStopPosition: Schema_optionalKey(Schema_String),
    RecoveryCheckpoint: Schema_optionalKey(Schema_String),
    ReplicationCreateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ReplicationUpdateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ReplicationLastStopTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ReplicationDeprovisionTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    IsReadOnly: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "Replication" }),
);

export type Replication = typeof Replication.Type;

export const CreateDataMigrationMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataMigrationName: Schema_optionalKey(Schema_String),
    MigrationProjectIdentifier: Schema_String,
    DataMigrationType: MigrationTypeValue,
    ServiceAccessRoleArn: Schema_String,
    EnableCloudwatchLogs: Schema_optionalKey(Schema_Boolean),
    SourceDataSettings: Schema_optionalKey(Schema_Array(SourceDataSetting)),
    TargetDataSettings: Schema_optionalKey(Schema_Array(TargetDataSetting)),
    NumberOfJobs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    Tags: Schema_optionalKey(Schema_Array(Tag)),
    SelectionRules: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
  }),
);

export type CreateDataMigrationMessage = typeof CreateDataMigrationMessage.Type;

export const ModifyDataMigrationMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataMigrationIdentifier: Schema_String,
    DataMigrationName: Schema_optionalKey(Schema_String),
    EnableCloudwatchLogs: Schema_optionalKey(Schema_Boolean),
    ServiceAccessRoleArn: Schema_optionalKey(Schema_String),
    DataMigrationType: Schema_optionalKey(MigrationTypeValue),
    SourceDataSettings: Schema_optionalKey(Schema_Array(SourceDataSetting)),
    TargetDataSettings: Schema_optionalKey(Schema_Array(TargetDataSetting)),
    NumberOfJobs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    SelectionRules: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
  }),
);

export type ModifyDataMigrationMessage = typeof ModifyDataMigrationMessage.Type;

export const DataMigration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataMigrationName: Schema_optionalKey(Schema_String),
    DataMigrationArn: Schema_optionalKey(Schema_String),
    DataMigrationCreateTime: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    DataMigrationStartTime: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    DataMigrationEndTime: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    ServiceAccessRoleArn: Schema_optionalKey(Schema_String),
    MigrationProjectArn: Schema_optionalKey(Schema_String),
    DataMigrationType: Schema_optionalKey(MigrationTypeValue),
    DataMigrationSettings: Schema_optionalKey(DataMigrationSettings),
    SourceDataSettings: Schema_optionalKey(Schema_Array(SourceDataSetting)),
    TargetDataSettings: Schema_optionalKey(Schema_Array(TargetDataSetting)),
    DataMigrationStatistics: Schema_optionalKey(DataMigrationStatistics),
    DataMigrationStatus: Schema_optionalKey(Schema_String),
    PublicIpAddresses: Schema_optionalKey(
      Schema_Array(Schema_String).annotate({ format: "password" }),
    ),
    DataMigrationCidrBlocks: Schema_optionalKey(Schema_Array(Schema_String)),
    LastFailureMessage: Schema_optionalKey(Schema_String),
    StopReason: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "DataMigration" }),
);

export type DataMigration = typeof DataMigration.Type;

export const DataProviderSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        RedshiftSettings: RedshiftDataProviderSettings,
      }).annotate({ title: "RedshiftSettings" }),
      Schema_Struct({
        PostgreSqlSettings: PostgreSqlDataProviderSettings,
      }).annotate({ title: "PostgreSqlSettings" }),
      Schema_Struct({
        MySqlSettings: MySqlDataProviderSettings,
      }).annotate({ title: "MySqlSettings" }),
      Schema_Struct({
        OracleSettings: OracleDataProviderSettings,
      }).annotate({ title: "OracleSettings" }),
      Schema_Struct({
        SybaseAseSettings: SybaseAseDataProviderSettings,
      }).annotate({ title: "SybaseAseSettings" }),
      Schema_Struct({
        MicrosoftSqlServerSettings: MicrosoftSqlServerDataProviderSettings,
      }).annotate({ title: "MicrosoftSqlServerSettings" }),
      Schema_Struct({
        DocDbSettings: DocDbDataProviderSettings,
      }).annotate({ title: "DocDbSettings" }),
      Schema_Struct({
        MariaDbSettings: MariaDbDataProviderSettings,
      }).annotate({ title: "MariaDbSettings" }),
      Schema_Struct({
        IbmDb2LuwSettings: IbmDb2LuwDataProviderSettings,
      }).annotate({ title: "IbmDb2LuwSettings" }),
      Schema_Struct({
        IbmDb2zOsSettings: IbmDb2zOsDataProviderSettings,
      }).annotate({ title: "IbmDb2zOsSettings" }),
      Schema_Struct({
        MongoDbSettings: MongoDbDataProviderSettings,
      }).annotate({ title: "MongoDbSettings" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "DataProviderSettings" }),
);

export type DataProviderSettings = typeof DataProviderSettings.Type;

export const CreateEndpointMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EndpointIdentifier: Schema_String,
    EndpointType: ReplicationEndpointTypeValue,
    EngineName: Schema_String,
    Username: Schema_optionalKey(Schema_String),
    Password: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    ServerName: Schema_optionalKey(Schema_String),
    Port: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    DatabaseName: Schema_optionalKey(Schema_String),
    ExtraConnectionAttributes: Schema_optionalKey(Schema_String),
    KmsKeyId: Schema_optionalKey(Schema_String),
    Tags: Schema_optionalKey(Schema_Array(Tag)),
    CertificateArn: Schema_optionalKey(Schema_String),
    SslMode: Schema_optionalKey(DmsSslModeValue),
    ServiceAccessRoleArn: Schema_optionalKey(Schema_String),
    ExternalTableDefinition: Schema_optionalKey(Schema_String),
    DynamoDbSettings: Schema_optionalKey(DynamoDbSettings),
    S3Settings: Schema_optionalKey(S3Settings),
    DmsTransferSettings: Schema_optionalKey(DmsTransferSettings),
    MongoDbSettings: Schema_optionalKey(MongoDbSettings),
    KinesisSettings: Schema_optionalKey(KinesisSettings),
    KafkaSettings: Schema_optionalKey(KafkaSettings),
    ElasticsearchSettings: Schema_optionalKey(ElasticsearchSettings),
    NeptuneSettings: Schema_optionalKey(NeptuneSettings),
    RedshiftSettings: Schema_optionalKey(RedshiftSettings),
    PostgreSQLSettings: Schema_optionalKey(PostgreSQLSettings),
    MySQLSettings: Schema_optionalKey(MySQLSettings),
    OracleSettings: Schema_optionalKey(OracleSettings),
    SybaseSettings: Schema_optionalKey(SybaseSettings),
    MicrosoftSQLServerSettings: Schema_optionalKey(MicrosoftSQLServerSettings),
    IBMDb2Settings: Schema_optionalKey(IBMDb2Settings),
    ResourceIdentifier: Schema_optionalKey(Schema_String),
    DocDbSettings: Schema_optionalKey(DocDbSettings),
    RedisSettings: Schema_optionalKey(RedisSettings),
    GcpMySQLSettings: Schema_optionalKey(GcpMySQLSettings),
    TimestreamSettings: Schema_optionalKey(TimestreamSettings),
  }),
);

export type CreateEndpointMessage = typeof CreateEndpointMessage.Type;

export const ModifyEndpointMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EndpointArn: Schema_String,
    EndpointIdentifier: Schema_optionalKey(Schema_String),
    EndpointType: Schema_optionalKey(ReplicationEndpointTypeValue),
    EngineName: Schema_optionalKey(Schema_String),
    Username: Schema_optionalKey(Schema_String),
    Password: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    ServerName: Schema_optionalKey(Schema_String),
    Port: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    DatabaseName: Schema_optionalKey(Schema_String),
    ExtraConnectionAttributes: Schema_optionalKey(Schema_String),
    CertificateArn: Schema_optionalKey(Schema_String),
    SslMode: Schema_optionalKey(DmsSslModeValue),
    ServiceAccessRoleArn: Schema_optionalKey(Schema_String),
    ExternalTableDefinition: Schema_optionalKey(Schema_String),
    DynamoDbSettings: Schema_optionalKey(DynamoDbSettings),
    S3Settings: Schema_optionalKey(S3Settings),
    DmsTransferSettings: Schema_optionalKey(DmsTransferSettings),
    MongoDbSettings: Schema_optionalKey(MongoDbSettings),
    KinesisSettings: Schema_optionalKey(KinesisSettings),
    KafkaSettings: Schema_optionalKey(KafkaSettings),
    ElasticsearchSettings: Schema_optionalKey(ElasticsearchSettings),
    NeptuneSettings: Schema_optionalKey(NeptuneSettings),
    RedshiftSettings: Schema_optionalKey(RedshiftSettings),
    PostgreSQLSettings: Schema_optionalKey(PostgreSQLSettings),
    MySQLSettings: Schema_optionalKey(MySQLSettings),
    OracleSettings: Schema_optionalKey(OracleSettings),
    SybaseSettings: Schema_optionalKey(SybaseSettings),
    MicrosoftSQLServerSettings: Schema_optionalKey(MicrosoftSQLServerSettings),
    IBMDb2Settings: Schema_optionalKey(IBMDb2Settings),
    DocDbSettings: Schema_optionalKey(DocDbSettings),
    RedisSettings: Schema_optionalKey(RedisSettings),
    ExactSettings: Schema_optionalKey(Schema_Boolean),
    GcpMySQLSettings: Schema_optionalKey(GcpMySQLSettings),
    TimestreamSettings: Schema_optionalKey(TimestreamSettings),
  }),
);

export type ModifyEndpointMessage = typeof ModifyEndpointMessage.Type;

export const Endpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EndpointIdentifier: Schema_optionalKey(Schema_String),
    EndpointType: Schema_optionalKey(ReplicationEndpointTypeValue),
    EngineName: Schema_optionalKey(Schema_String),
    EngineDisplayName: Schema_optionalKey(Schema_String),
    Username: Schema_optionalKey(Schema_String),
    ServerName: Schema_optionalKey(Schema_String),
    Port: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    DatabaseName: Schema_optionalKey(Schema_String),
    ExtraConnectionAttributes: Schema_optionalKey(Schema_String),
    Status: Schema_optionalKey(Schema_String),
    KmsKeyId: Schema_optionalKey(Schema_String),
    EndpointArn: Schema_optionalKey(Schema_String),
    CertificateArn: Schema_optionalKey(Schema_String),
    SslMode: Schema_optionalKey(DmsSslModeValue),
    ServiceAccessRoleArn: Schema_optionalKey(Schema_String),
    ExternalTableDefinition: Schema_optionalKey(Schema_String),
    ExternalId: Schema_optionalKey(Schema_String),
    IsReadOnly: Schema_optionalKey(Schema_Boolean),
    DynamoDbSettings: Schema_optionalKey(DynamoDbSettings),
    S3Settings: Schema_optionalKey(S3Settings),
    DmsTransferSettings: Schema_optionalKey(DmsTransferSettings),
    MongoDbSettings: Schema_optionalKey(MongoDbSettings),
    KinesisSettings: Schema_optionalKey(KinesisSettings),
    KafkaSettings: Schema_optionalKey(KafkaSettings),
    ElasticsearchSettings: Schema_optionalKey(ElasticsearchSettings),
    NeptuneSettings: Schema_optionalKey(NeptuneSettings),
    RedshiftSettings: Schema_optionalKey(RedshiftSettings),
    PostgreSQLSettings: Schema_optionalKey(PostgreSQLSettings),
    MySQLSettings: Schema_optionalKey(MySQLSettings),
    OracleSettings: Schema_optionalKey(OracleSettings),
    SybaseSettings: Schema_optionalKey(SybaseSettings),
    MicrosoftSQLServerSettings: Schema_optionalKey(MicrosoftSQLServerSettings),
    IBMDb2Settings: Schema_optionalKey(IBMDb2Settings),
    DocDbSettings: Schema_optionalKey(DocDbSettings),
    RedisSettings: Schema_optionalKey(RedisSettings),
    GcpMySQLSettings: Schema_optionalKey(GcpMySQLSettings),
    TimestreamSettings: Schema_optionalKey(TimestreamSettings),
    LakehouseSettings: Schema_optionalKey(LakehouseSettings),
  }).annotate({ identifier: "Endpoint" }),
);

export type Endpoint = typeof Endpoint.Type;

export const CreateMigrationProjectResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MigrationProject: Schema_optionalKey(MigrationProject),
    }),
);

export type CreateMigrationProjectResponse =
  typeof CreateMigrationProjectResponse.Type;

export const DeleteMigrationProjectResponse = CreateMigrationProjectResponse;

export type DeleteMigrationProjectResponse =
  typeof DeleteMigrationProjectResponse.Type;

export const DescribeMigrationProjectsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Marker: Schema_optionalKey(Schema_String),
      MigrationProjects: Schema_optionalKey(Schema_Array(MigrationProject)),
    }),
  );

export type DescribeMigrationProjectsResponse =
  typeof DescribeMigrationProjectsResponse.Type;

export const ModifyMigrationProjectResponse = CreateMigrationProjectResponse;

export type ModifyMigrationProjectResponse =
  typeof ModifyMigrationProjectResponse.Type;

export const CreateReplicationTaskResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ReplicationTask: Schema_optionalKey(ReplicationTask),
    }),
);

export type CreateReplicationTaskResponse =
  typeof CreateReplicationTaskResponse.Type;

export const DeleteReplicationTaskResponse = CreateReplicationTaskResponse;

export type DeleteReplicationTaskResponse =
  typeof DeleteReplicationTaskResponse.Type;

export const DescribeReplicationTasksResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Marker: Schema_optionalKey(Schema_String),
      ReplicationTasks: Schema_optionalKey(Schema_Array(ReplicationTask)),
    }),
  );

export type DescribeReplicationTasksResponse =
  typeof DescribeReplicationTasksResponse.Type;

export const ModifyReplicationTaskResponse = CreateReplicationTaskResponse;

export type ModifyReplicationTaskResponse =
  typeof ModifyReplicationTaskResponse.Type;

export const MoveReplicationTaskResponse = CreateReplicationTaskResponse;

export type MoveReplicationTaskResponse =
  typeof MoveReplicationTaskResponse.Type;

export const StartReplicationTaskResponse = CreateReplicationTaskResponse;

export type StartReplicationTaskResponse =
  typeof StartReplicationTaskResponse.Type;

export const StartReplicationTaskAssessmentResponse =
  CreateReplicationTaskResponse;

export type StartReplicationTaskAssessmentResponse =
  typeof StartReplicationTaskAssessmentResponse.Type;

export const StopReplicationTaskResponse = CreateReplicationTaskResponse;

export type StopReplicationTaskResponse =
  typeof StopReplicationTaskResponse.Type;

export const DescribeEndpointSettingsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Marker: Schema_optionalKey(Schema_String),
      EndpointSettings: Schema_optionalKey(Schema_Array(EndpointSetting)),
    }),
  );

export type DescribeEndpointSettingsResponse =
  typeof DescribeEndpointSettingsResponse.Type;

export const DescribeEngineVersionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EngineVersions: Schema_optionalKey(Schema_Array(EngineVersion)),
      Marker: Schema_optionalKey(Schema_String),
    }),
);

export type DescribeEngineVersionsResponse =
  typeof DescribeEngineVersionsResponse.Type;

export const DescribeOrderableReplicationInstancesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      OrderableReplicationInstances: Schema_optionalKey(
        Schema_Array(OrderableReplicationInstance),
      ),
      Marker: Schema_optionalKey(Schema_String),
    }),
  );

export type DescribeOrderableReplicationInstancesResponse =
  typeof DescribeOrderableReplicationInstancesResponse.Type;

export const DescribeFleetAdvisorDatabasesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Databases: Schema_optionalKey(Schema_Array(DatabaseResponse)),
      NextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type DescribeFleetAdvisorDatabasesResponse =
  typeof DescribeFleetAdvisorDatabasesResponse.Type;

export const DescribeFleetAdvisorSchemasResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FleetAdvisorSchemas: Schema_optionalKey(Schema_Array(SchemaResponse)),
      NextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type DescribeFleetAdvisorSchemasResponse =
  typeof DescribeFleetAdvisorSchemasResponse.Type;

export const DescribeRefreshSchemasStatusResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RefreshSchemasStatus: Schema_optionalKey(RefreshSchemasStatus),
    }),
  );

export type DescribeRefreshSchemasStatusResponse =
  typeof DescribeRefreshSchemasStatusResponse.Type;

export const RefreshSchemasResponse = DescribeRefreshSchemasStatusResponse;

export type RefreshSchemasResponse = typeof RefreshSchemasResponse.Type;

export const StartMetadataModelCreationMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MigrationProjectIdentifier: MigrationProjectIdentifier,
      SelectionRules: Schema_String,
      MetadataModelName: Schema_String,
      Properties: MetadataModelProperties,
    }),
  );

export type StartMetadataModelCreationMessage =
  typeof StartMetadataModelCreationMessage.Type;

export const SchemaConversionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Status: Schema_optionalKey(Schema_String),
    RequestIdentifier: Schema_optionalKey(Schema_String),
    MigrationProjectArn: Schema_optionalKey(Schema_String),
    Error: Schema_optionalKey(ErrorDetails),
    ExportSqlDetails: Schema_optionalKey(ExportSqlDetails),
    Progress: Schema_optionalKey(Progress),
  }).annotate({ identifier: "SchemaConversionRequest" }),
);

export type SchemaConversionRequest = typeof SchemaConversionRequest.Type;

export const ReplicationSubnetGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReplicationSubnetGroupIdentifier: Schema_optionalKey(Schema_String),
    ReplicationSubnetGroupDescription: Schema_optionalKey(Schema_String),
    VpcId: Schema_optionalKey(Schema_String),
    SubnetGroupStatus: Schema_optionalKey(Schema_String),
    Subnets: Schema_optionalKey(Schema_Array(Subnet)),
    SupportedNetworkTypes: Schema_optionalKey(Schema_Array(Schema_String)),
    IsReadOnly: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "ReplicationSubnetGroup" }),
);

export type ReplicationSubnetGroup = typeof ReplicationSubnetGroup.Type;

export const CollectorResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CollectorReferencedId: Schema_optionalKey(Schema_String),
    CollectorName: Schema_optionalKey(Schema_String),
    CollectorVersion: Schema_optionalKey(Schema_String),
    VersionStatus: Schema_optionalKey(VersionStatus),
    Description: Schema_optionalKey(Schema_String),
    S3BucketName: Schema_optionalKey(Schema_String),
    ServiceAccessRoleArn: Schema_optionalKey(Schema_String),
    CollectorHealthCheck: Schema_optionalKey(CollectorHealthCheck),
    LastDataReceived: Schema_optionalKey(Schema_String),
    RegisteredDate: Schema_optionalKey(Schema_String),
    CreatedDate: Schema_optionalKey(Schema_String),
    ModifiedDate: Schema_optionalKey(Schema_String),
    InventoryData: Schema_optionalKey(InventoryData),
  }).annotate({ identifier: "CollectorResponse" }),
);

export type CollectorResponse = typeof CollectorResponse.Type;

export const RecommendationData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RdsEngine: Schema_optionalKey(RdsRecommendation),
  }).annotate({ identifier: "RecommendationData" }),
);

export type RecommendationData = typeof RecommendationData.Type;

export const DescribeReplicationsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Marker: Schema_optionalKey(Schema_String),
      Replications: Schema_optionalKey(Schema_Array(Replication)),
    }),
);

export type DescribeReplicationsResponse =
  typeof DescribeReplicationsResponse.Type;

export const StartReplicationResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Replication: Schema_optionalKey(Replication),
  }),
);

export type StartReplicationResponse = typeof StartReplicationResponse.Type;

export const StopReplicationResponse = StartReplicationResponse;

export type StopReplicationResponse = typeof StopReplicationResponse.Type;

export const CreateDataMigrationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DataMigration: Schema_optionalKey(DataMigration),
    }),
);

export type CreateDataMigrationResponse =
  typeof CreateDataMigrationResponse.Type;

export const DeleteDataMigrationResponse = CreateDataMigrationResponse;

export type DeleteDataMigrationResponse =
  typeof DeleteDataMigrationResponse.Type;

export const DescribeDataMigrationsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DataMigrations: Schema_optionalKey(Schema_Array(DataMigration)),
      Marker: Schema_optionalKey(Marker),
    }),
);

export type DescribeDataMigrationsResponse =
  typeof DescribeDataMigrationsResponse.Type;

export const ModifyDataMigrationResponse = CreateDataMigrationResponse;

export type ModifyDataMigrationResponse =
  typeof ModifyDataMigrationResponse.Type;

export const StartDataMigrationResponse = CreateDataMigrationResponse;

export type StartDataMigrationResponse = typeof StartDataMigrationResponse.Type;

export const StopDataMigrationResponse = CreateDataMigrationResponse;

export type StopDataMigrationResponse = typeof StopDataMigrationResponse.Type;

export const CreateDataProviderMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataProviderName: Schema_optionalKey(Schema_String),
    Description: Schema_optionalKey(Schema_String),
    Engine: Schema_String,
    Virtual: Schema_optionalKey(Schema_Boolean),
    Settings: DataProviderSettings,
    Tags: Schema_optionalKey(Schema_Array(Tag)),
  }),
);

export type CreateDataProviderMessage = typeof CreateDataProviderMessage.Type;

export const ModifyDataProviderMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataProviderIdentifier: Schema_String,
    DataProviderName: Schema_optionalKey(Schema_String),
    Description: Schema_optionalKey(Schema_String),
    Engine: Schema_optionalKey(Schema_String),
    Virtual: Schema_optionalKey(Schema_Boolean),
    ExactSettings: Schema_optionalKey(Schema_Boolean),
    Settings: Schema_optionalKey(DataProviderSettings),
  }),
);

export type ModifyDataProviderMessage = typeof ModifyDataProviderMessage.Type;

export const DataProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataProviderName: Schema_optionalKey(Schema_String),
    DataProviderArn: Schema_optionalKey(Schema_String),
    DataProviderCreationTime: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    Description: Schema_optionalKey(Schema_String),
    Engine: Schema_optionalKey(Schema_String),
    Virtual: Schema_optionalKey(Schema_Boolean),
    Settings: Schema_optionalKey(DataProviderSettings),
  }).annotate({ identifier: "DataProvider" }),
);

export type DataProvider = typeof DataProvider.Type;

export const CreateEndpointResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Endpoint: Schema_optionalKey(Endpoint),
  }),
);

export type CreateEndpointResponse = typeof CreateEndpointResponse.Type;

export const DeleteEndpointResponse = CreateEndpointResponse;

export type DeleteEndpointResponse = typeof DeleteEndpointResponse.Type;

export const DescribeEndpointsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Marker: Schema_optionalKey(Schema_String),
    Endpoints: Schema_optionalKey(Schema_Array(Endpoint)),
  }),
);

export type DescribeEndpointsResponse = typeof DescribeEndpointsResponse.Type;

export const ModifyEndpointResponse = CreateEndpointResponse;

export type ModifyEndpointResponse = typeof ModifyEndpointResponse.Type;

export const CancelMetadataModelConversionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Request: Schema_optionalKey(SchemaConversionRequest),
    }),
  );

export type CancelMetadataModelConversionResponse =
  typeof CancelMetadataModelConversionResponse.Type;

export const CancelMetadataModelCreationResponse =
  CancelMetadataModelConversionResponse;

export type CancelMetadataModelCreationResponse =
  typeof CancelMetadataModelCreationResponse.Type;

export const DescribeExtensionPackAssociationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Marker: Schema_optionalKey(Schema_String),
      Requests: Schema_optionalKey(Schema_Array(SchemaConversionRequest)),
    }),
  );

export type DescribeExtensionPackAssociationsResponse =
  typeof DescribeExtensionPackAssociationsResponse.Type;

export const DescribeMetadataModelAssessmentsResponse =
  DescribeExtensionPackAssociationsResponse;

export type DescribeMetadataModelAssessmentsResponse =
  typeof DescribeMetadataModelAssessmentsResponse.Type;

export const DescribeMetadataModelConversionsResponse =
  DescribeExtensionPackAssociationsResponse;

export type DescribeMetadataModelConversionsResponse =
  typeof DescribeMetadataModelConversionsResponse.Type;

export const DescribeMetadataModelCreationsResponse =
  DescribeExtensionPackAssociationsResponse;

export type DescribeMetadataModelCreationsResponse =
  typeof DescribeMetadataModelCreationsResponse.Type;

export const DescribeMetadataModelExportsAsScriptResponse =
  DescribeExtensionPackAssociationsResponse;

export type DescribeMetadataModelExportsAsScriptResponse =
  typeof DescribeMetadataModelExportsAsScriptResponse.Type;

export const DescribeMetadataModelExportsToTargetResponse =
  DescribeExtensionPackAssociationsResponse;

export type DescribeMetadataModelExportsToTargetResponse =
  typeof DescribeMetadataModelExportsToTargetResponse.Type;

export const DescribeMetadataModelImportsResponse =
  DescribeExtensionPackAssociationsResponse;

export type DescribeMetadataModelImportsResponse =
  typeof DescribeMetadataModelImportsResponse.Type;

export const CreateReplicationSubnetGroupResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReplicationSubnetGroup: Schema_optionalKey(ReplicationSubnetGroup),
    }),
  );

export type CreateReplicationSubnetGroupResponse =
  typeof CreateReplicationSubnetGroupResponse.Type;

export const DescribeReplicationSubnetGroupsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Marker: Schema_optionalKey(Schema_String),
      ReplicationSubnetGroups: Schema_optionalKey(
        Schema_Array(ReplicationSubnetGroup),
      ),
    }),
  );

export type DescribeReplicationSubnetGroupsResponse =
  typeof DescribeReplicationSubnetGroupsResponse.Type;

export const ModifyReplicationSubnetGroupResponse =
  CreateReplicationSubnetGroupResponse;

export type ModifyReplicationSubnetGroupResponse =
  typeof ModifyReplicationSubnetGroupResponse.Type;

export const ReplicationInstance = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReplicationInstanceIdentifier: Schema_optionalKey(Schema_String),
    ReplicationInstanceClass: Schema_optionalKey(ReplicationInstanceClass),
    ReplicationInstanceStatus: Schema_optionalKey(Schema_String),
    AllocatedStorage: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    InstanceCreateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    VpcSecurityGroups: Schema_optionalKey(
      Schema_Array(VpcSecurityGroupMembership),
    ),
    AvailabilityZone: Schema_optionalKey(Schema_String),
    ReplicationSubnetGroup: Schema_optionalKey(ReplicationSubnetGroup),
    PreferredMaintenanceWindow: Schema_optionalKey(Schema_String),
    PendingModifiedValues: Schema_optionalKey(ReplicationPendingModifiedValues),
    MultiAZ: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    EngineVersion: Schema_optionalKey(Schema_String),
    AutoMinorVersionUpgrade: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    KmsKeyId: Schema_optionalKey(Schema_String),
    ReplicationInstanceArn: Schema_optionalKey(Schema_String),
    ReplicationInstancePublicIpAddress: Schema_optionalKey(Schema_String),
    ReplicationInstancePrivateIpAddress: Schema_optionalKey(Schema_String),
    ReplicationInstancePublicIpAddresses: Schema_optionalKey(
      Schema_Array(Schema_String),
    ),
    ReplicationInstancePrivateIpAddresses: Schema_optionalKey(
      Schema_Array(Schema_String),
    ),
    ReplicationInstanceIpv6Addresses: Schema_optionalKey(
      Schema_Array(Schema_String),
    ),
    PubliclyAccessible: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    SecondaryAvailabilityZone: Schema_optionalKey(Schema_String),
    FreeUntil: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DnsNameServers: Schema_optionalKey(Schema_String),
    NetworkType: Schema_optionalKey(Schema_String),
    KerberosAuthenticationSettings: Schema_optionalKey(
      KerberosAuthenticationSettings,
    ),
  }).annotate({ identifier: "ReplicationInstance" }),
);

export type ReplicationInstance = typeof ReplicationInstance.Type;

export const DescribeFleetAdvisorCollectorsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Collectors: Schema_optionalKey(Schema_Array(CollectorResponse)),
      NextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type DescribeFleetAdvisorCollectorsResponse =
  typeof DescribeFleetAdvisorCollectorsResponse.Type;

export const Recommendation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatabaseId: Schema_optionalKey(Schema_String),
    EngineName: Schema_optionalKey(Schema_String),
    CreatedDate: Schema_optionalKey(Schema_String),
    Status: Schema_optionalKey(Schema_String),
    Preferred: Schema_optionalKey(Schema_Boolean),
    Settings: Schema_optionalKey(RecommendationSettings),
    Data: Schema_optionalKey(RecommendationData),
  }).annotate({ identifier: "Recommendation" }),
);

export type Recommendation = typeof Recommendation.Type;

export const CreateDataProviderResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataProvider: Schema_optionalKey(DataProvider),
  }),
);

export type CreateDataProviderResponse = typeof CreateDataProviderResponse.Type;

export const DeleteDataProviderResponse = CreateDataProviderResponse;

export type DeleteDataProviderResponse = typeof DeleteDataProviderResponse.Type;

export const DescribeDataProvidersResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Marker: Schema_optionalKey(Schema_String),
      DataProviders: Schema_optionalKey(Schema_Array(DataProvider)),
    }),
);

export type DescribeDataProvidersResponse =
  typeof DescribeDataProvidersResponse.Type;

export const ModifyDataProviderResponse = CreateDataProviderResponse;

export type ModifyDataProviderResponse = typeof ModifyDataProviderResponse.Type;

export const CreateReplicationInstanceResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReplicationInstance: Schema_optionalKey(ReplicationInstance),
    }),
  );

export type CreateReplicationInstanceResponse =
  typeof CreateReplicationInstanceResponse.Type;

export const DeleteReplicationInstanceResponse =
  CreateReplicationInstanceResponse;

export type DeleteReplicationInstanceResponse =
  typeof DeleteReplicationInstanceResponse.Type;

export const DescribeReplicationInstancesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Marker: Schema_optionalKey(Schema_String),
      ReplicationInstances: Schema_optionalKey(
        Schema_Array(ReplicationInstance),
      ),
    }),
  );

export type DescribeReplicationInstancesResponse =
  typeof DescribeReplicationInstancesResponse.Type;

export const ModifyReplicationInstanceResponse =
  CreateReplicationInstanceResponse;

export type ModifyReplicationInstanceResponse =
  typeof ModifyReplicationInstanceResponse.Type;

export const RebootReplicationInstanceResponse =
  CreateReplicationInstanceResponse;

export type RebootReplicationInstanceResponse =
  typeof RebootReplicationInstanceResponse.Type;

export const DescribeRecommendationsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(Schema_String),
      Recommendations: Schema_optionalKey(Schema_Array(Recommendation)),
    }),
);

export type DescribeRecommendationsResponse =
  typeof DescribeRecommendationsResponse.Type;
