// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isPropertyNames as Schema_isPropertyNames,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

export const CreateBrokerResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      brokerArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      brokerId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type CreateBrokerResponseContent =
  typeof CreateBrokerResponseContent.Type;

export const CreateUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BrokerId: Schema_String,
    consoleAccess: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    groups: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    password: Schema_String,
    Username: Schema_String,
    replicationUser: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type CreateUserRequest = typeof CreateUserRequest.Type;

export const DeleteBrokerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BrokerId: Schema_String,
  }),
);

export type DeleteBrokerRequest = typeof DeleteBrokerRequest.Type;

export const DeleteBrokerResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      brokerId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type DeleteBrokerResponseContent =
  typeof DeleteBrokerResponseContent.Type;

export const DeleteConfigurationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConfigurationId: Schema_String,
  }),
);

export type DeleteConfigurationRequest = typeof DeleteConfigurationRequest.Type;

export const DeleteConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      configurationId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type DeleteConfigurationResponseContent =
  typeof DeleteConfigurationResponseContent.Type;

export const DeleteTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String,
    TagKeys: Schema_Array(Schema_String),
  }),
);

export type DeleteTagsRequest = typeof DeleteTagsRequest.Type;

export const DeleteUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BrokerId: Schema_String,
    Username: Schema_String,
  }),
);

export type DeleteUserRequest = typeof DeleteUserRequest.Type;

export const DescribeBrokerRequest = DeleteBrokerRequest;

export type DescribeBrokerRequest = typeof DescribeBrokerRequest.Type;

export const DescribeBrokerEngineTypesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EngineType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeBrokerEngineTypesRequest =
  typeof DescribeBrokerEngineTypesRequest.Type;

export const DescribeBrokerInstanceOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EngineType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      HostInstanceType: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      StorageType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeBrokerInstanceOptionsRequest =
  typeof DescribeBrokerInstanceOptionsRequest.Type;

export const DescribeConfigurationRequest = DeleteConfigurationRequest;

export type DescribeConfigurationRequest =
  typeof DescribeConfigurationRequest.Type;

export const DescribeConfigurationRevisionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConfigurationId: Schema_String,
      ConfigurationRevision: Schema_String,
    }),
  );

export type DescribeConfigurationRevisionRequest =
  typeof DescribeConfigurationRevisionRequest.Type;

export const DescribeConfigurationRevisionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      configurationId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      created: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      data: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeConfigurationRevisionResponseContent =
  typeof DescribeConfigurationRevisionResponseContent.Type;

export const DescribeSharedResourcesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      BrokerId: Schema_String,
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type DescribeSharedResourcesRequest =
  typeof DescribeSharedResourcesRequest.Type;

export const DescribeUserRequest = DeleteUserRequest;

export type DescribeUserRequest = typeof DescribeUserRequest.Type;

export const ListBrokersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListBrokersRequest = typeof ListBrokersRequest.Type;

export const ListConfigurationRevisionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConfigurationId: Schema_String,
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListConfigurationRevisionsRequest =
  typeof ListConfigurationRevisionsRequest.Type;

export const ListConfigurationsRequest = ListBrokersRequest;

export type ListConfigurationsRequest = typeof ListConfigurationsRequest.Type;

export const ListTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String,
  }),
);

export type ListTagsRequest = typeof ListTagsRequest.Type;

export const ListUsersRequest = DescribeSharedResourcesRequest;

export type ListUsersRequest = typeof ListUsersRequest.Type;

export const PromoteResponseContent = DeleteBrokerResponseContent;

export type PromoteResponseContent = typeof PromoteResponseContent.Type;

export const RebootBrokerRequest = DeleteBrokerRequest;

export type RebootBrokerRequest = typeof RebootBrokerRequest.Type;

export const UpdateConfigurationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConfigurationId: Schema_String,
    data: Schema_String,
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type UpdateConfigurationRequest = typeof UpdateConfigurationRequest.Type;

export const UpdateUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BrokerId: Schema_String,
    consoleAccess: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    groups: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    password: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Username: Schema_String,
    replicationUser: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type UpdateUserRequest = typeof UpdateUserRequest.Type;

export const AuthenticationStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AuthenticationStrategy" }),
);

export type AuthenticationStrategy = typeof AuthenticationStrategy.Type;

export const ConfigurationId = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String,
    revision: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ConfigurationId" }),
);

export type ConfigurationId = typeof ConfigurationId.Type;

export const DeploymentMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeploymentMode" }),
);

export type DeploymentMode = typeof DeploymentMode.Type;

export const EncryptionOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    kmsKeyId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    useAwsOwnedKey: Schema_Boolean,
  }).annotate({ identifier: "EncryptionOptions" }),
);

export type EncryptionOptions = typeof EncryptionOptions.Type;

export const EngineType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EngineType" }),
);

export type EngineType = typeof EngineType.Type;

export const LdapServerMetadataInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    hosts: Schema_Array(Schema_String),
    roleBase: Schema_String,
    roleName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    roleSearchMatching: Schema_String,
    roleSearchSubtree: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    serviceAccountPassword: Schema_String,
    serviceAccountUsername: Schema_String,
    userBase: Schema_String,
    userRoleName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    userSearchMatching: Schema_String,
    userSearchSubtree: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "LdapServerMetadataInput" }),
);

export type LdapServerMetadataInput = typeof LdapServerMetadataInput.Type;

export const Logs = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    audit: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    general: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "Logs" }),
);

export type Logs = typeof Logs.Type;

export const BrokerStorageType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BrokerStorageType" }),
);

export type BrokerStorageType = typeof BrokerStorageType.Type;

export const __mapOf__string = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "__mapOf__string",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type __mapOf__string = typeof __mapOf__string.Type;

export const User = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    consoleAccess: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    groups: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    password: Schema_String,
    username: Schema_String,
    replicationUser: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "User" }),
);

export type User = typeof User.Type;

export const DataReplicationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataReplicationMode" }),
);

export type DataReplicationMode = typeof DataReplicationMode.Type;

export const ResourceShareError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    errorCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    resourceShareArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    status: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ResourceShareError" }),
);

export type ResourceShareError = typeof ResourceShareError.Type;

export const ConfigurationRevision = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    created: Schema_String.annotate({ format: "date-time" }),
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    revision: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "ConfigurationRevision" }),
);

export type ConfigurationRevision = typeof ConfigurationRevision.Type;

export const ActionRequired = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    actionRequiredCode: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    actionRequiredInfo: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "ActionRequired" }),
);

export type ActionRequired = typeof ActionRequired.Type;

export const BrokerInstance = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    consoleURL: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    endpoints: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    ipAddress: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "BrokerInstance" }),
);

export type BrokerInstance = typeof BrokerInstance.Type;

export const BrokerState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BrokerState" }),
);

export type BrokerState = typeof BrokerState.Type;

export const LdapServerMetadataOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    hosts: Schema_Array(Schema_String),
    roleBase: Schema_String,
    roleName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    roleSearchMatching: Schema_String,
    roleSearchSubtree: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    serviceAccountUsername: Schema_String,
    userBase: Schema_String,
    userRoleName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    userSearchMatching: Schema_String,
    userSearchSubtree: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "LdapServerMetadataOutput" }),
);

export type LdapServerMetadataOutput = typeof LdapServerMetadataOutput.Type;

export const PromoteMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PromoteMode" }),
);

export type PromoteMode = typeof PromoteMode.Type;

export const DayOfWeek = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DayOfWeek" }),
);

export type DayOfWeek = typeof DayOfWeek.Type;

export const PendingLogs = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    audit: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    general: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "PendingLogs" }),
);

export type PendingLogs = typeof PendingLogs.Type;

export const ChangeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChangeType" }),
);

export type ChangeType = typeof ChangeType.Type;

export const DataReplicationCounterpart = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    brokerId: Schema_String,
    region: Schema_String,
  }).annotate({ identifier: "DataReplicationCounterpart" }),
);

export type DataReplicationCounterpart = typeof DataReplicationCounterpart.Type;

export const EngineVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "EngineVersion" }),
);

export type EngineVersion = typeof EngineVersion.Type;

export const AvailabilityZone = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AvailabilityZone" }),
);

export type AvailabilityZone = typeof AvailabilityZone.Type;

export const SharedResourceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SharedResourceStatus" }),
);

export type SharedResourceStatus = typeof SharedResourceStatus.Type;

export const SharedResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SharedResourceType" }),
);

export type SharedResourceType = typeof SharedResourceType.Type;

export const SanitizationWarningReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SanitizationWarningReason" }),
);

export type SanitizationWarningReason = typeof SanitizationWarningReason.Type;

export const SharedResourceErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SharedResourceErrorCode" }),
);

export type SharedResourceErrorCode = typeof SharedResourceErrorCode.Type;

export const Configurations = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    current: Schema_optionalKey(optionalRestJsonMember(ConfigurationId)),
    history: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ConfigurationId)),
    ),
    pending: Schema_optionalKey(optionalRestJsonMember(ConfigurationId)),
  }).annotate({ identifier: "Configurations" }),
);

export type Configurations = typeof Configurations.Type;

export const CreateConfigurationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    authenticationStrategy: Schema_optionalKey(
      optionalRestJsonMember(AuthenticationStrategy),
    ),
    engineType: EngineType,
    engineVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    name: Schema_String,
    tags: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
  }),
);

export type CreateConfigurationRequest = typeof CreateConfigurationRequest.Type;

export const CreateTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String,
    tags: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
  }),
);

export type CreateTagsRequest = typeof CreateTagsRequest.Type;

export const ListTagsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    tags: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
  }),
);

export type ListTagsResponseContent = typeof ListTagsResponseContent.Type;

export const BadRequestException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    errorAttribute: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    resourceShareErrors: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ResourceShareError)),
    ),
  }),
);

export type BadRequestException = typeof BadRequestException.Type;

export const ConflictException = BadRequestException;

export type ConflictException = typeof ConflictException.Type;

export const ForbiddenException = BadRequestException;

export type ForbiddenException = typeof ForbiddenException.Type;

export const InternalServerErrorException = BadRequestException;

export type InternalServerErrorException =
  typeof InternalServerErrorException.Type;

export const UnauthorizedException = BadRequestException;

export type UnauthorizedException = typeof UnauthorizedException.Type;

export const NotFoundException = BadRequestException;

export type NotFoundException = typeof NotFoundException.Type;

export const CreateConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      authenticationStrategy: Schema_optionalKey(
        optionalRestJsonMember(AuthenticationStrategy),
      ),
      created: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      latestRevision: Schema_optionalKey(
        optionalRestJsonMember(ConfigurationRevision),
      ),
      name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateConfigurationResponseContent =
  typeof CreateConfigurationResponseContent.Type;

export const DescribeConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      authenticationStrategy: Schema_optionalKey(
        optionalRestJsonMember(AuthenticationStrategy),
      ),
      created: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      engineType: Schema_optionalKey(optionalRestJsonMember(EngineType)),
      engineVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      latestRevision: Schema_optionalKey(
        optionalRestJsonMember(ConfigurationRevision),
      ),
      name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      tags: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
    }),
  );

export type DescribeConfigurationResponseContent =
  typeof DescribeConfigurationResponseContent.Type;

export const ListConfigurationRevisionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      configurationId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      revisions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ConfigurationRevision)),
      ),
    }),
  );

export type ListConfigurationRevisionsResponseContent =
  typeof ListConfigurationRevisionsResponseContent.Type;

export const Configuration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String,
    authenticationStrategy: AuthenticationStrategy,
    created: Schema_String.annotate({ format: "date-time" }),
    description: Schema_String,
    engineType: EngineType,
    engineVersion: Schema_String,
    id: Schema_String,
    latestRevision: ConfigurationRevision,
    name: Schema_String,
    tags: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
  }).annotate({ identifier: "Configuration" }),
);

export type Configuration = typeof Configuration.Type;

export const BrokerSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    brokerArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    brokerId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    brokerName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    brokerState: Schema_optionalKey(optionalRestJsonMember(BrokerState)),
    created: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    deploymentMode: DeploymentMode,
    engineType: EngineType,
    hostInstanceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "BrokerSummary" }),
);

export type BrokerSummary = typeof BrokerSummary.Type;

export const PromoteRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BrokerId: Schema_String,
    mode: PromoteMode,
  }),
);

export type PromoteRequest = typeof PromoteRequest.Type;

export const WeeklyStartTime = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dayOfWeek: DayOfWeek,
    timeOfDay: Schema_String,
    timeZone: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "WeeklyStartTime" }),
);

export type WeeklyStartTime = typeof WeeklyStartTime.Type;

export const LogsSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    audit: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    auditLogGroup: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    general: Schema_Boolean,
    generalLogGroup: Schema_String,
    pending: Schema_optionalKey(optionalRestJsonMember(PendingLogs)),
  }).annotate({ identifier: "LogsSummary" }),
);

export type LogsSummary = typeof LogsSummary.Type;

export const UserSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pendingChange: Schema_optionalKey(optionalRestJsonMember(ChangeType)),
    username: Schema_String,
  }).annotate({ identifier: "UserSummary" }),
);

export type UserSummary = typeof UserSummary.Type;

export const UserPendingChanges = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    consoleAccess: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    groups: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    pendingChange: ChangeType,
  }).annotate({ identifier: "UserPendingChanges" }),
);

export type UserPendingChanges = typeof UserPendingChanges.Type;

export const DataReplicationMetadataOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      dataReplicationCounterpart: Schema_optionalKey(
        optionalRestJsonMember(DataReplicationCounterpart),
      ),
      dataReplicationRole: Schema_String,
    }).annotate({ identifier: "DataReplicationMetadataOutput" }),
);

export type DataReplicationMetadataOutput =
  typeof DataReplicationMetadataOutput.Type;

export const BrokerEngineType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    engineType: Schema_optionalKey(optionalRestJsonMember(EngineType)),
    engineVersions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(EngineVersion)),
    ),
  }).annotate({ identifier: "BrokerEngineType" }),
);

export type BrokerEngineType = typeof BrokerEngineType.Type;

export const BrokerInstanceOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    availabilityZones: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AvailabilityZone)),
    ),
    engineType: Schema_optionalKey(optionalRestJsonMember(EngineType)),
    hostInstanceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    storageType: Schema_optionalKey(optionalRestJsonMember(BrokerStorageType)),
    supportedDeploymentModes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(DeploymentMode)),
    ),
    supportedEngineVersions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "BrokerInstanceOption" }),
);

export type BrokerInstanceOption = typeof BrokerInstanceOption.Type;

export const SanitizationWarning = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    attributeName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    elementName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    reason: SanitizationWarningReason,
  }).annotate({ identifier: "SanitizationWarning" }),
);

export type SanitizationWarning = typeof SanitizationWarning.Type;

export const SharedResourceError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    code: SharedResourceErrorCode,
    message: Schema_String,
  }).annotate({ identifier: "SharedResourceError" }),
);

export type SharedResourceError = typeof SharedResourceError.Type;

export const ListConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      configurations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Configuration)),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListConfigurationsResponseContent =
  typeof ListConfigurationsResponseContent.Type;

export const ListBrokersResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    brokerSummaries: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(BrokerSummary)),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListBrokersResponseContent = typeof ListBrokersResponseContent.Type;

export const CreateBrokerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    authenticationStrategy: Schema_optionalKey(
      optionalRestJsonMember(AuthenticationStrategy),
    ),
    autoMinorVersionUpgrade: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    brokerName: Schema_String,
    configuration: Schema_optionalKey(optionalRestJsonMember(ConfigurationId)),
    creatorRequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    deploymentMode: DeploymentMode,
    encryptionOptions: Schema_optionalKey(
      optionalRestJsonMember(EncryptionOptions),
    ),
    engineType: EngineType,
    engineVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    hostInstanceType: Schema_String,
    ldapServerMetadata: Schema_optionalKey(
      optionalRestJsonMember(LdapServerMetadataInput),
    ),
    logs: Schema_optionalKey(optionalRestJsonMember(Logs)),
    maintenanceWindowStartTime: Schema_optionalKey(
      optionalRestJsonMember(WeeklyStartTime),
    ),
    publiclyAccessible: Schema_Boolean,
    securityGroups: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    storageSize: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    storageType: Schema_optionalKey(optionalRestJsonMember(BrokerStorageType)),
    subnetIds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
    users: Schema_optionalKey(optionalRestJsonMember(Schema_Array(User))),
    dataReplicationMode: Schema_optionalKey(
      optionalRestJsonMember(DataReplicationMode),
    ),
    dataReplicationPrimaryBrokerArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }),
);

export type CreateBrokerRequest = typeof CreateBrokerRequest.Type;

export const UpdateBrokerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    authenticationStrategy: Schema_optionalKey(
      optionalRestJsonMember(AuthenticationStrategy),
    ),
    autoMinorVersionUpgrade: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    BrokerId: Schema_String,
    configuration: Schema_optionalKey(optionalRestJsonMember(ConfigurationId)),
    engineVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    hostInstanceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ldapServerMetadata: Schema_optionalKey(
      optionalRestJsonMember(LdapServerMetadataInput),
    ),
    logs: Schema_optionalKey(optionalRestJsonMember(Logs)),
    maintenanceWindowStartTime: Schema_optionalKey(
      optionalRestJsonMember(WeeklyStartTime),
    ),
    resourceShareArns: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    securityGroups: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    storageSize: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    dataReplicationMode: Schema_optionalKey(
      optionalRestJsonMember(DataReplicationMode),
    ),
  }),
);

export type UpdateBrokerRequest = typeof UpdateBrokerRequest.Type;

export const ListUsersResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    brokerId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    users: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(UserSummary)),
    ),
  }),
);

export type ListUsersResponseContent = typeof ListUsersResponseContent.Type;

export const DescribeUserResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      brokerId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      consoleAccess: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      groups: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      pending: Schema_optionalKey(optionalRestJsonMember(UserPendingChanges)),
      username: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      replicationUser: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }),
);

export type DescribeUserResponseContent =
  typeof DescribeUserResponseContent.Type;

export const DescribeBrokerResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      actionsRequired: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ActionRequired)),
      ),
      authenticationStrategy: Schema_optionalKey(
        optionalRestJsonMember(AuthenticationStrategy),
      ),
      autoMinorVersionUpgrade: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      brokerArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      brokerId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      brokerInstances: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(BrokerInstance)),
      ),
      brokerName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      brokerState: Schema_optionalKey(optionalRestJsonMember(BrokerState)),
      configurations: Schema_optionalKey(
        optionalRestJsonMember(Configurations),
      ),
      created: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      deploymentMode: Schema_optionalKey(
        optionalRestJsonMember(DeploymentMode),
      ),
      encryptionOptions: Schema_optionalKey(
        optionalRestJsonMember(EncryptionOptions),
      ),
      engineType: Schema_optionalKey(optionalRestJsonMember(EngineType)),
      engineVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      hostInstanceType: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      ldapServerMetadata: Schema_optionalKey(
        optionalRestJsonMember(LdapServerMetadataOutput),
      ),
      logs: Schema_optionalKey(optionalRestJsonMember(LogsSummary)),
      maintenanceWindowStartTime: Schema_optionalKey(
        optionalRestJsonMember(WeeklyStartTime),
      ),
      pendingAuthenticationStrategy: Schema_optionalKey(
        optionalRestJsonMember(AuthenticationStrategy),
      ),
      pendingEngineVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      pendingHostInstanceType: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      pendingLdapServerMetadata: Schema_optionalKey(
        optionalRestJsonMember(LdapServerMetadataOutput),
      ),
      pendingSecurityGroups: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      pendingStorageSize: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      publiclyAccessible: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      securityGroups: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      storageSize: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      storageType: Schema_optionalKey(
        optionalRestJsonMember(BrokerStorageType),
      ),
      subnetIds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
      users: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(UserSummary)),
      ),
      dataReplicationMetadata: Schema_optionalKey(
        optionalRestJsonMember(DataReplicationMetadataOutput),
      ),
      dataReplicationMode: Schema_optionalKey(
        optionalRestJsonMember(DataReplicationMode),
      ),
      pendingDataReplicationMetadata: Schema_optionalKey(
        optionalRestJsonMember(DataReplicationMetadataOutput),
      ),
      pendingDataReplicationMode: Schema_optionalKey(
        optionalRestJsonMember(DataReplicationMode),
      ),
    }),
);

export type DescribeBrokerResponseContent =
  typeof DescribeBrokerResponseContent.Type;

export const UpdateBrokerResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      authenticationStrategy: Schema_optionalKey(
        optionalRestJsonMember(AuthenticationStrategy),
      ),
      autoMinorVersionUpgrade: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      brokerId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      configuration: Schema_optionalKey(
        optionalRestJsonMember(ConfigurationId),
      ),
      engineVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      hostInstanceType: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      ldapServerMetadata: Schema_optionalKey(
        optionalRestJsonMember(LdapServerMetadataOutput),
      ),
      logs: Schema_optionalKey(optionalRestJsonMember(Logs)),
      maintenanceWindowStartTime: Schema_optionalKey(
        optionalRestJsonMember(WeeklyStartTime),
      ),
      resourceShareArns: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      securityGroups: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      dataReplicationMetadata: Schema_optionalKey(
        optionalRestJsonMember(DataReplicationMetadataOutput),
      ),
      dataReplicationMode: Schema_optionalKey(
        optionalRestJsonMember(DataReplicationMode),
      ),
      pendingDataReplicationMetadata: Schema_optionalKey(
        optionalRestJsonMember(DataReplicationMetadataOutput),
      ),
      pendingDataReplicationMode: Schema_optionalKey(
        optionalRestJsonMember(DataReplicationMode),
      ),
      storageSize: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type UpdateBrokerResponseContent =
  typeof UpdateBrokerResponseContent.Type;

export const DescribeBrokerEngineTypesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      brokerEngineTypes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(BrokerEngineType)),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(5).annotate({
              expected: "a value greater than or equal to 5",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeBrokerEngineTypesResponseContent =
  typeof DescribeBrokerEngineTypesResponseContent.Type;

export const DescribeBrokerInstanceOptionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      brokerInstanceOptions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(BrokerInstanceOption)),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(5).annotate({
              expected: "a value greater than or equal to 5",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeBrokerInstanceOptionsResponseContent =
  typeof DescribeBrokerInstanceOptionsResponseContent.Type;

export const UpdateConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      created: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      latestRevision: Schema_optionalKey(
        optionalRestJsonMember(ConfigurationRevision),
      ),
      name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      warnings: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SanitizationWarning)),
      ),
    }),
  );

export type UpdateConfigurationResponseContent =
  typeof UpdateConfigurationResponseContent.Type;

export const SharedResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dnsNames: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    error: Schema_optionalKey(optionalRestJsonMember(SharedResourceError)),
    resourceArn: Schema_String,
    resourceShareArns: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    status: SharedResourceStatus,
    type: SharedResourceType,
  }).annotate({ identifier: "SharedResource" }),
);

export type SharedResource = typeof SharedResource.Type;

export const DescribeSharedResourcesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      sharedResources: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SharedResource)),
      ),
    }),
  );

export type DescribeSharedResourcesResponseContent =
  typeof DescribeSharedResourcesResponseContent.Type;
