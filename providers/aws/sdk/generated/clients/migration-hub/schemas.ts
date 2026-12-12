// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isInt as Schema_isInt,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  Literal as Schema_Literal,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^/:|\\x00-\\x1f]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^:|]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.{1,1600}$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z-]+:[a-z0-9-]+:(?:[a-z0-9-]+|):(?:[0-9]{12}|):",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\/\\+=]{0,2048}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.{0,500}$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.{0,2500}$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.{1,256}$", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(Schema_String),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const DryRunOperation = AccessDeniedException;

export type DryRunOperation = typeof DryRunOperation.Type;

export const HomeRegionNotSetException = AccessDeniedException;

export type HomeRegionNotSetException = typeof HomeRegionNotSetException.Type;

export const InvalidInputException = AccessDeniedException;

export type InvalidInputException = typeof InvalidInputException.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const UnauthorizedOperation = AccessDeniedException;

export type UnauthorizedOperation = typeof UnauthorizedOperation.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
    RetryAfterSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const InternalServerError = AccessDeniedException;

export type InternalServerError = typeof InternalServerError.Type;

export const ServiceUnavailableException = AccessDeniedException;

export type ServiceUnavailableException =
  typeof ServiceUnavailableException.Type;

export const PolicyErrorException = AccessDeniedException;

export type PolicyErrorException = typeof PolicyErrorException.Type;

export const ProgressUpdateStream = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(50),
    schemaPattern.annotate({ identifier: "ProgressUpdateStream" }),
  ),
);

export type ProgressUpdateStream = typeof ProgressUpdateStream.Type;

export const MigrationTaskName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_2.annotate({ identifier: "MigrationTaskName" }),
  ),
);

export type MigrationTaskName = typeof MigrationTaskName.Type;

export const ApplicationId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1600),
    schemaPattern_3.annotate({ identifier: "ApplicationId" }),
  ),
);

export type ApplicationId = typeof ApplicationId.Type;

export const ApplicationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NOT_STARTED"),
    Schema_Literal("IN_PROGRESS"),
    Schema_Literal("COMPLETED"),
  ]).annotate({ identifier: "ApplicationStatus" }),
);

export type ApplicationStatus = typeof ApplicationStatus.Type;

export const CreatedArtifactName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1600),
    schemaPattern_4.annotate({ identifier: "CreatedArtifactName" }),
  ),
);

export type CreatedArtifactName = typeof CreatedArtifactName.Type;

export const ConfigurationId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1600),
    schemaPattern_3.annotate({ identifier: "ConfigurationId" }),
  ),
);

export type ConfigurationId = typeof ConfigurationId.Type;

export const SourceResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1600).annotate({ identifier: "SourceResourceName" }),
  ),
);

export type SourceResourceName = typeof SourceResourceName.Type;

export const Token = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2048),
    schemaPattern_5.annotate({ identifier: "Token" }),
  ),
);

export type Token = typeof Token.Type;

export const ResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1600),
    schemaPattern_3.annotate({ identifier: "ResourceName" }),
  ),
);

export type ResourceName = typeof ResourceName.Type;

export const CreatedArtifactDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(500),
    schemaPattern_6.annotate({ identifier: "CreatedArtifactDescription" }),
  ),
);

export type CreatedArtifactDescription = typeof CreatedArtifactDescription.Type;

export const DiscoveredResourceDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(500),
      schemaPattern_6.annotate({ identifier: "DiscoveredResourceDescription" }),
    ),
);

export type DiscoveredResourceDescription =
  typeof DiscoveredResourceDescription.Type;

export const SourceResourceDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(500),
    schemaPattern_6.annotate({ identifier: "SourceResourceDescription" }),
  ),
);

export type SourceResourceDescription = typeof SourceResourceDescription.Type;

export const StatusDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2500),
    schemaPattern_7.annotate({ identifier: "StatusDetail" }),
  ),
);

export type StatusDetail = typeof StatusDetail.Type;

export const UpdateType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("MIGRATION_TASK_STATE_UPDATED").annotate({
    identifier: "UpdateType",
  }),
);

export type UpdateType = typeof UpdateType.Type;

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NOT_STARTED"),
    Schema_Literal("IN_PROGRESS"),
    Schema_Literal("FAILED"),
    Schema_Literal("COMPLETED"),
  ]).annotate({ identifier: "Status" }),
);

export type Status = typeof Status.Type;

export const ResourceAttributeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("IPV4_ADDRESS"),
    Schema_Literal("IPV6_ADDRESS"),
    Schema_Literal("MAC_ADDRESS"),
    Schema_Literal("FQDN"),
    Schema_Literal("VM_MANAGER_ID"),
    Schema_Literal("VM_MANAGED_OBJECT_REFERENCE"),
    Schema_Literal("VM_NAME"),
    Schema_Literal("VM_PATH"),
    Schema_Literal("BIOS_ID"),
    Schema_Literal("MOTHERBOARD_SERIAL_NUMBER"),
  ]).annotate({ identifier: "ResourceAttributeType" }),
);

export type ResourceAttributeType = typeof ResourceAttributeType.Type;

export const ResourceAttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_8.annotate({ identifier: "ResourceAttributeValue" }),
  ),
);

export type ResourceAttributeValue = typeof ResourceAttributeValue.Type;

export const CreateProgressUpdateStreamRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProgressUpdateStreamName: ProgressUpdateStream,
      DryRun: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    }),
  );

export type CreateProgressUpdateStreamRequest =
  typeof CreateProgressUpdateStreamRequest.Type;

export const DeleteProgressUpdateStreamRequest =
  CreateProgressUpdateStreamRequest;

export type DeleteProgressUpdateStreamRequest =
  typeof DeleteProgressUpdateStreamRequest.Type;

export const ProgressUpdateStreamSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ProgressUpdateStreamName: Schema_optionalKey(ProgressUpdateStream),
    }).annotate({ identifier: "ProgressUpdateStreamSummary" }),
);

export type ProgressUpdateStreamSummary =
  typeof ProgressUpdateStreamSummary.Type;

export const DescribeMigrationTaskRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ProgressUpdateStream: ProgressUpdateStream,
      MigrationTaskName: MigrationTaskName,
    }),
);

export type DescribeMigrationTaskRequest =
  typeof DescribeMigrationTaskRequest.Type;

export const ImportMigrationTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProgressUpdateStream: ProgressUpdateStream,
    MigrationTaskName: MigrationTaskName,
    DryRun: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
  }),
);

export type ImportMigrationTaskRequest = typeof ImportMigrationTaskRequest.Type;

export const DescribeApplicationStateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApplicationId: ApplicationId,
    }),
);

export type DescribeApplicationStateRequest =
  typeof DescribeApplicationStateRequest.Type;

export const DescribeApplicationStateResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApplicationStatus: Schema_optionalKey(ApplicationStatus),
      LastUpdatedTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
);

export type DescribeApplicationStateResult =
  typeof DescribeApplicationStateResult.Type;

export const NotifyApplicationStateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApplicationId: ApplicationId,
      Status: ApplicationStatus,
      UpdateDateTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      DryRun: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    }),
);

export type NotifyApplicationStateRequest =
  typeof NotifyApplicationStateRequest.Type;

export const ApplicationState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_optionalKey(ApplicationId),
    ApplicationStatus: Schema_optionalKey(ApplicationStatus),
    LastUpdatedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ApplicationState" }),
);

export type ApplicationState = typeof ApplicationState.Type;

export const DisassociateCreatedArtifactRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProgressUpdateStream: ProgressUpdateStream,
      MigrationTaskName: MigrationTaskName,
      CreatedArtifactName: CreatedArtifactName,
      DryRun: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    }),
  );

export type DisassociateCreatedArtifactRequest =
  typeof DisassociateCreatedArtifactRequest.Type;

export const DisassociateDiscoveredResourceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProgressUpdateStream: ProgressUpdateStream,
      MigrationTaskName: MigrationTaskName,
      ConfigurationId: ConfigurationId,
      DryRun: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    }),
  );

export type DisassociateDiscoveredResourceRequest =
  typeof DisassociateDiscoveredResourceRequest.Type;

export const DisassociateSourceResourceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProgressUpdateStream: ProgressUpdateStream,
      MigrationTaskName: MigrationTaskName,
      SourceResourceName: SourceResourceName,
      DryRun: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    }),
  );

export type DisassociateSourceResourceRequest =
  typeof DisassociateSourceResourceRequest.Type;

export const ListApplicationStatesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApplicationIds: Schema_optionalKey(
        Schema_Array(ApplicationId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
      NextToken: Schema_optionalKey(Token),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
);

export type ListApplicationStatesRequest =
  typeof ListApplicationStatesRequest.Type;

export const ListCreatedArtifactsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ProgressUpdateStream: ProgressUpdateStream,
      MigrationTaskName: MigrationTaskName,
      NextToken: Schema_optionalKey(Token),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
    }),
);

export type ListCreatedArtifactsRequest =
  typeof ListCreatedArtifactsRequest.Type;

export const ListDiscoveredResourcesRequest = ListCreatedArtifactsRequest;

export type ListDiscoveredResourcesRequest =
  typeof ListDiscoveredResourcesRequest.Type;

export const ListMigrationTaskUpdatesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ProgressUpdateStream: ProgressUpdateStream,
      MigrationTaskName: MigrationTaskName,
      NextToken: Schema_optionalKey(Token),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
);

export type ListMigrationTaskUpdatesRequest =
  typeof ListMigrationTaskUpdatesRequest.Type;

export const ListProgressUpdateStreamsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(Token),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
  );

export type ListProgressUpdateStreamsRequest =
  typeof ListProgressUpdateStreamsRequest.Type;

export const ListSourceResourcesRequest = ListCreatedArtifactsRequest;

export type ListSourceResourcesRequest = typeof ListSourceResourcesRequest.Type;

export const ListMigrationTasksRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(Token),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    ResourceName: Schema_optionalKey(ResourceName),
  }),
);

export type ListMigrationTasksRequest = typeof ListMigrationTasksRequest.Type;

export const CreatedArtifact = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: CreatedArtifactName,
    Description: Schema_optionalKey(CreatedArtifactDescription),
  }).annotate({ identifier: "CreatedArtifact" }),
);

export type CreatedArtifact = typeof CreatedArtifact.Type;

export const DiscoveredResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConfigurationId: ConfigurationId,
    Description: Schema_optionalKey(DiscoveredResourceDescription),
  }).annotate({ identifier: "DiscoveredResource" }),
);

export type DiscoveredResource = typeof DiscoveredResource.Type;

export const SourceResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: SourceResourceName,
    Description: Schema_optionalKey(SourceResourceDescription),
    StatusDetail: Schema_optionalKey(StatusDetail),
  }).annotate({ identifier: "SourceResource" }),
);

export type SourceResource = typeof SourceResource.Type;

export const MigrationTaskSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProgressUpdateStream: Schema_optionalKey(ProgressUpdateStream),
    MigrationTaskName: Schema_optionalKey(MigrationTaskName),
    Status: Schema_optionalKey(Status),
    ProgressPercent: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    StatusDetail: Schema_optionalKey(StatusDetail),
    UpdateDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "MigrationTaskSummary" }),
);

export type MigrationTaskSummary = typeof MigrationTaskSummary.Type;

export const Task = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Status: Status,
    StatusDetail: Schema_optionalKey(StatusDetail),
    ProgressPercent: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }).annotate({ identifier: "Task" }),
);

export type Task = typeof Task.Type;

export const ResourceAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: ResourceAttributeType,
    Value: ResourceAttributeValue,
  }).annotate({ identifier: "ResourceAttribute" }),
);

export type ResourceAttribute = typeof ResourceAttribute.Type;

export const ListProgressUpdateStreamsResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ProgressUpdateStreamSummaryList: Schema_optionalKey(
        Schema_Array(ProgressUpdateStreamSummary),
      ),
      NextToken: Schema_optionalKey(Token),
    }),
);

export type ListProgressUpdateStreamsResult =
  typeof ListProgressUpdateStreamsResult.Type;

export const ListApplicationStatesResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApplicationStateList: Schema_optionalKey(
        Schema_Array(ApplicationState).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(1000),
        ),
      ),
      NextToken: Schema_optionalKey(Token),
    }),
);

export type ListApplicationStatesResult =
  typeof ListApplicationStatesResult.Type;

export const AssociateCreatedArtifactRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ProgressUpdateStream: ProgressUpdateStream,
      MigrationTaskName: MigrationTaskName,
      CreatedArtifact: CreatedArtifact,
      DryRun: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    }),
);

export type AssociateCreatedArtifactRequest =
  typeof AssociateCreatedArtifactRequest.Type;

export const ListCreatedArtifactsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(Token),
    CreatedArtifactList: Schema_optionalKey(Schema_Array(CreatedArtifact)),
  }),
);

export type ListCreatedArtifactsResult = typeof ListCreatedArtifactsResult.Type;

export const AssociateDiscoveredResourceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProgressUpdateStream: ProgressUpdateStream,
      MigrationTaskName: MigrationTaskName,
      DiscoveredResource: DiscoveredResource,
      DryRun: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    }),
  );

export type AssociateDiscoveredResourceRequest =
  typeof AssociateDiscoveredResourceRequest.Type;

export const ListDiscoveredResourcesResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(Token),
      DiscoveredResourceList: Schema_optionalKey(
        Schema_Array(DiscoveredResource),
      ),
    }),
);

export type ListDiscoveredResourcesResult =
  typeof ListDiscoveredResourcesResult.Type;

export const AssociateSourceResourceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ProgressUpdateStream: ProgressUpdateStream,
      MigrationTaskName: MigrationTaskName,
      SourceResource: SourceResource,
      DryRun: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    }),
);

export type AssociateSourceResourceRequest =
  typeof AssociateSourceResourceRequest.Type;

export const ListSourceResourcesResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(Token),
    SourceResourceList: Schema_optionalKey(Schema_Array(SourceResource)),
  }),
);

export type ListSourceResourcesResult = typeof ListSourceResourcesResult.Type;

export const ListMigrationTasksResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(Token),
    MigrationTaskSummaryList: Schema_optionalKey(
      Schema_Array(MigrationTaskSummary),
    ),
  }),
);

export type ListMigrationTasksResult = typeof ListMigrationTasksResult.Type;

export const NotifyMigrationTaskStateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ProgressUpdateStream: ProgressUpdateStream,
      MigrationTaskName: MigrationTaskName,
      Task: Task,
      UpdateDateTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      NextUpdateSeconds: Schema_Number.annotate({
        format: "int32",
        default: 0,
      }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      DryRun: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    }),
);

export type NotifyMigrationTaskStateRequest =
  typeof NotifyMigrationTaskStateRequest.Type;

export const MigrationTaskUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UpdateDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpdateType: Schema_optionalKey(UpdateType),
    MigrationTaskState: Schema_optionalKey(Task),
  }).annotate({ identifier: "MigrationTaskUpdate" }),
);

export type MigrationTaskUpdate = typeof MigrationTaskUpdate.Type;

export const PutResourceAttributesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ProgressUpdateStream: ProgressUpdateStream,
      MigrationTaskName: MigrationTaskName,
      ResourceAttributeList: Schema_Array(ResourceAttribute).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
      DryRun: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    }),
);

export type PutResourceAttributesRequest =
  typeof PutResourceAttributesRequest.Type;

export const MigrationTask = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProgressUpdateStream: Schema_optionalKey(ProgressUpdateStream),
    MigrationTaskName: Schema_optionalKey(MigrationTaskName),
    Task: Schema_optionalKey(Task),
    UpdateDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ResourceAttributeList: Schema_optionalKey(
      Schema_Array(ResourceAttribute).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
    ),
  }).annotate({ identifier: "MigrationTask" }),
);

export type MigrationTask = typeof MigrationTask.Type;

export const ListMigrationTaskUpdatesResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(Token),
      MigrationTaskUpdateList: Schema_optionalKey(
        Schema_Array(MigrationTaskUpdate),
      ),
    }),
);

export type ListMigrationTaskUpdatesResult =
  typeof ListMigrationTaskUpdatesResult.Type;

export const DescribeMigrationTaskResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MigrationTask: Schema_optionalKey(MigrationTask),
    }),
);

export type DescribeMigrationTaskResult =
  typeof DescribeMigrationTaskResult.Type;
