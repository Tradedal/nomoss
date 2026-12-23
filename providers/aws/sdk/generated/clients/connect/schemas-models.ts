// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { Function as Fn } from "effect";
import {
  type Codec,
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMaxProperties,
  isMinCodePoints,
  isMinLength,
  isMinProperties,
  isPropertyNames,
  Json,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  suspend,
  Union,
} from "effect/Schema";
import {
  schemaPattern_2,
  schemaPattern_3,
  schemaPattern_4,
  schemaPattern_5,
  schemaPattern_6,
  schemaPattern_7,
  schemaPattern_8,
  schemaPattern_10,
  schemaPattern_11,
  schemaPattern_12,
  schemaPattern_13,
  schemaPattern_14,
  schemaPattern_15,
  schemaPattern_16,
  schemaPattern_17,
  schemaPattern_18,
  schemaPattern_19,
  schemaPattern_21,
  schemaPattern_23,
  schemaPattern_25,
  schemaPattern_27,
  schemaPattern_28,
  schemaPattern_32,
  schemaPattern_33,
  schemaPattern_34,
  schemaPattern_35,
  schemaPattern_36,
  schemaPattern_37,
  schemaPattern_38,
  schemaPattern_39,
  schemaPattern_40,
  schemaPattern_41,
  schemaPattern_44,
  schemaPattern_45,
  schemaPattern_46,
  schemaPattern_48,
  schemaPattern_49,
  schemaPattern_50,
  schemaPattern_51,
  schemaPattern_52,
  schemaPattern_53,
  schemaPattern_54,
  schemaPattern_55,
  schemaPattern_56,
  schemaPattern_57,
  schemaPattern_58,
  schemaPattern_59,
  schemaPattern_60,
  schemaPattern_61,
  schemaPattern_62,
  schemaPattern_63,
} from "./schemaPatterns.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);

export const LexBot = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(50)),
    LexRegion: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(60)),
  }).annotate({ identifier: "LexBot" }),
);

export type LexBot = typeof LexBot.Type;

export const LexV2Bot = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AliasArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ),
    ),
  }).annotate({ identifier: "LexV2Bot" }),
);

export type LexV2Bot = typeof LexV2Bot.Type;

export const VocabularyLanguageCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VocabularyLanguageCode" }),
);

export type VocabularyLanguageCode = typeof VocabularyLanguageCode.Type;

export const AliasConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EmailAddressId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
  }).annotate({ identifier: "AliasConfiguration" }),
);

export type AliasConfiguration = typeof AliasConfiguration.Type;

export const FlowAssociationResourceType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "FlowAssociationResourceType" }),
);

export type FlowAssociationResourceType =
  typeof FlowAssociationResourceType.Type;

export const ParentHoursOfOperationConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      HoursOfOperationId: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "ParentHoursOfOperationConfig" }),
);

export type ParentHoursOfOperationConfig =
  typeof ParentHoursOfOperationConfig.Type;

export const InstanceStorageResourceType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "InstanceStorageResourceType" }),
);

export type InstanceStorageResourceType =
  typeof InstanceStorageResourceType.Type;

export const EmailAddressConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EmailAddressId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
  }).annotate({ identifier: "EmailAddressConfig" }),
);

export type EmailAddressConfig = typeof EmailAddressConfig.Type;

export const SecurityProfileItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SecurityProfileItem" }),
);

export type SecurityProfileItem = typeof SecurityProfileItem.Type;

export const EntityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EntityType" }),
);

export type EntityType = typeof EntityType.Type;

export const UserProficiency = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AttributeName: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    AttributeValue: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    Level: Schema_Number.annotate({ format: "float", default: 1 }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(5).annotate({
        expected: "a value less than or equal to 5",
      }),
    ),
  }).annotate({ identifier: "UserProficiency" }),
);

export type UserProficiency = typeof UserProficiency.Type;

export const SuccessfulBatchAssociationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourceArn: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "SuccessfulBatchAssociationSummary" }),
  );

export type SuccessfulBatchAssociationSummary =
  typeof SuccessfulBatchAssociationSummary.Type;

export const FailedBatchAssociationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceArn: optionalKey(optionalRestJsonMember(Schema_String)),
      ErrorCode: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_48)),
      ),
      ErrorMessage: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
    }).annotate({ identifier: "FailedBatchAssociationSummary" }),
);

export type FailedBatchAssociationSummary =
  typeof FailedBatchAssociationSummary.Type;

export const AnalyticsDataAssociationResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DataSetId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
      TargetAccountId: optionalKey(optionalRestJsonMember(Schema_String)),
      ResourceShareId: optionalKey(optionalRestJsonMember(Schema_String)),
      ResourceShareArn: optionalKey(optionalRestJsonMember(Schema_String)),
      ResourceShareStatus: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "AnalyticsDataAssociationResult" }),
);

export type AnalyticsDataAssociationResult =
  typeof AnalyticsDataAssociationResult.Type;

export const ErrorResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ErrorCode: optionalKey(optionalRestJsonMember(Schema_String)),
    ErrorMessage: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ErrorResult" }),
);

export type ErrorResult = typeof ErrorResult.Type;

export const AttachedFileError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ErrorCode: optionalKey(optionalRestJsonMember(Schema_String)),
    ErrorMessage: optionalKey(optionalRestJsonMember(Schema_String)),
    FileId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
  }).annotate({ identifier: "AttachedFileError" }),
);

export type AttachedFileError = typeof AttachedFileError.Type;

export const ListFlowAssociationResourceType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "ListFlowAssociationResourceType" }),
);

export type ListFlowAssociationResourceType =
  typeof ListFlowAssociationResourceType.Type;

export const SuccessfulRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RequestIdentifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(80)),
      ),
    ),
    ContactId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
  }).annotate({ identifier: "SuccessfulRequest" }),
);

export type SuccessfulRequest = typeof SuccessfulRequest.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
  ).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_45,
      ),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const AgentStatusState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AgentStatusState" }),
);

export type AgentStatusState = typeof AgentStatusState.Type;

export const AnalyticsDashboardStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AnalyticsDashboardStatus" }),
);

export type AnalyticsDashboardStatus = typeof AnalyticsDashboardStatus.Type;

export const AnalyticsFilterOption = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AnalyticsFilterOption" }),
);

export type AnalyticsFilterOption = typeof AnalyticsFilterOption.Type;

export const AnalyticsWidgetStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AnalyticsWidgetStatus" }),
);

export type AnalyticsWidgetStatus = typeof AnalyticsWidgetStatus.Type;

export const FileUseCaseType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FileUseCaseType" }),
);

export type FileUseCaseType = typeof FileUseCaseType.Type;

export const FileStatusType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FileStatusType" }),
);

export type FileStatusType = typeof FileStatusType.Type;

export const AuthCodeEntityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AuthCodeEntityType" }),
);

export type AuthCodeEntityType = typeof AuthCodeEntityType.Type;

export const Attributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(32767)),
  ).check(
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(32767)),
    ).annotate({
      identifier: "Attributes",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Attributes = typeof Attributes.Type;

export const Channel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Channel" }),
);

export type Channel = typeof Channel.Type;

export const ContactInitiationMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContactInitiationMethod" }),
);

export type ContactInitiationMethod = typeof ContactInitiationMethod.Type;

export const UserInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
  }).annotate({ identifier: "UserInfo" }),
);

export type UserInfo = typeof UserInfo.Type;

export const InitiateAs = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InitiateAs" }),
);

export type InitiateAs = typeof InitiateAs.Type;

export const ContactFlowType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContactFlowType" }),
);

export type ContactFlowType = typeof ContactFlowType.Type;

export const ContactFlowStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContactFlowStatus" }),
);

export type ContactFlowStatus = typeof ContactFlowStatus.Type;

export const ProblemDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
  }).annotate({ identifier: "ProblemDetail" }),
);

export type ProblemDetail = typeof ProblemDetail.Type;

export const ExternalInvocationConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Enabled: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }).annotate({ identifier: "ExternalInvocationConfiguration" }),
);

export type ExternalInvocationConfiguration =
  typeof ExternalInvocationConfiguration.Type;

export const DataTableLockLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataTableLockLevel" }),
);

export type DataTableLockLevel = typeof DataTableLockLevel.Type;

export const DataTableStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataTableStatus" }),
);

export type DataTableStatus = typeof DataTableStatus.Type;

export const DataTableLockVersion = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DataTable: optionalKey(optionalRestJsonMember(Schema_String)),
    Attribute: optionalKey(optionalRestJsonMember(Schema_String)),
    PrimaryValues: optionalKey(optionalRestJsonMember(Schema_String)),
    Value: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DataTableLockVersion" }),
);

export type DataTableLockVersion = typeof DataTableLockVersion.Type;

export const DataTableAttributeValueType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "DataTableAttributeValueType" }),
);

export type DataTableAttributeValueType =
  typeof DataTableAttributeValueType.Type;

export const EvaluationFormAutoEvaluationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Enabled: Schema_Boolean.annotate({ default: false }),
    }).annotate({ identifier: "EvaluationFormAutoEvaluationConfiguration" }),
  );

export type EvaluationFormAutoEvaluationConfiguration =
  typeof EvaluationFormAutoEvaluationConfiguration.Type;

export const ExtractionDefinitionDisplay = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Label: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(25)),
        ),
      ),
    }).annotate({ identifier: "ExtractionDefinitionDisplay" }),
);

export type ExtractionDefinitionDisplay =
  typeof ExtractionDefinitionDisplay.Type;

export const OverrideType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OverrideType" }),
);

export type OverrideType = typeof OverrideType.Type;

export const DirectoryType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DirectoryType" }),
);

export type DirectoryType = typeof DirectoryType.Type;

export const IntegrationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IntegrationType" }),
);

export type IntegrationType = typeof IntegrationType.Type;

export const SourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SourceType" }),
);

export type SourceType = typeof SourceType.Type;

export const MetricUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MetricUnit" }),
);

export type MetricUnit = typeof MetricUnit.Type;

export const MetricStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MetricStatus" }),
);

export type MetricStatus = typeof MetricStatus.Type;

export const TrendIndicator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TrendIndicator" }),
);

export type TrendIndicator = typeof TrendIndicator.Type;

export const ConfigurableNotificationPriority =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "ConfigurableNotificationPriority" }),
  );

export type ConfigurableNotificationPriority =
  typeof ConfigurableNotificationPriority.Type;

export const NotificationContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(3000)),
  ).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "NotificationContent",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type NotificationContent = typeof NotificationContent.Type;

export const ParticipantTokenCredentials = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ParticipantToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
        ),
      ),
      Expiry: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "ParticipantTokenCredentials" }),
);

export type ParticipantTokenCredentials =
  typeof ParticipantTokenCredentials.Type;

export const RehydrationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RehydrationType" }),
);

export type RehydrationType = typeof RehydrationType.Type;

export const PredefinedAttributeValues = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        StringList: Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
        ).check(isMinLength(0), isMaxLength(500)),
      }).annotate({ title: "StringList" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "PredefinedAttributeValues" }),
);

export type PredefinedAttributeValues = typeof PredefinedAttributeValues.Type;

export const InputPredefinedAttributeConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EnableValueValidationOnAssociation: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }).annotate({ identifier: "InputPredefinedAttributeConfiguration" }),
  );

export type InputPredefinedAttributeConfiguration =
  typeof InputPredefinedAttributeConfiguration.Type;

export const DeviceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeviceType" }),
);

export type DeviceType = typeof DeviceType.Type;

export const OutboundCallerConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OutboundCallerIdName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    OutboundCallerIdNumberId: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    OutboundFlowId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
      ),
    ),
  }).annotate({ identifier: "OutboundCallerConfig" }),
);

export type OutboundCallerConfig = typeof OutboundCallerConfig.Type;

export const OutboundEmailConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OutboundEmailAddressId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      ),
    ),
  }).annotate({ identifier: "OutboundEmailConfig" }),
);

export type OutboundEmailConfig = typeof OutboundEmailConfig.Type;

export const AgentAvailabilityTimer = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AgentAvailabilityTimer" }),
);

export type AgentAvailabilityTimer = typeof AgentAvailabilityTimer.Type;

export const RulePublishStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RulePublishStatus" }),
);

export type RulePublishStatus = typeof RulePublishStatus.Type;

export const AllowedAccessControlTags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
  ).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(4).annotate({ expected: "a value with at most 4 entries" }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).annotate({
      identifier: "AllowedAccessControlTags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AllowedAccessControlTags = typeof AllowedAccessControlTags.Type;

export const TaskTemplateContactHooks = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WrapUpFlowId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
  }).annotate({ identifier: "TaskTemplateContactHooks" }),
);

export type TaskTemplateContactHooks = typeof TaskTemplateContactHooks.Type;

export const TaskTemplateStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TaskTemplateStatus" }),
);

export type TaskTemplateStatus = typeof TaskTemplateStatus.Type;

export const TestCaseStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TestCaseStatus" }),
);

export type TestCaseStatus = typeof TestCaseStatus.Type;

export const UseCaseType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UseCaseType" }),
);

export type UseCaseType = typeof UseCaseType.Type;

export const UserIdentityInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FirstName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(255),
        ),
      ),
    ),
    LastName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(300),
        ),
      ),
    ),
    Email: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    SecondaryEmail: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    Mobile: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
  }).annotate({ identifier: "UserIdentityInfo" }),
);

export type UserIdentityInfo = typeof UserIdentityInfo.Type;

export const UserPhoneConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PhoneType: optionalKey(
      optionalRestJsonMember(
        suspend((): Codec<PhoneType> => PhoneType).annotate({
          default: "SOFT_PHONE",
        }),
      ),
    ),
    AutoAccept: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    AfterContactWorkTimeLimit: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    DeskPhoneNumber: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_51),
      ),
    ),
    PersistentConnection: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "UserPhoneConfig" }),
);

export type UserPhoneConfig = {
  readonly PhoneType?: PhoneType;
  readonly AutoAccept?: typeof Schema_Boolean.Type;
  readonly AfterContactWorkTimeLimit?: typeof Schema_Number.Type;
  readonly DeskPhoneNumber?: typeof Schema_String.Type;
  readonly PersistentConnection?: typeof Schema_Boolean.Type;
};

export const ViewStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ViewStatus" }),
);

export type ViewStatus = typeof ViewStatus.Type;

export const ViewInputContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Template: optionalKey(optionalRestJsonMember(Schema_String)),
    Actions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_33,
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "ViewInputContent" }),
);

export type ViewInputContent = typeof ViewInputContent.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const VocabularyState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VocabularyState" }),
);

export type VocabularyState = typeof VocabularyState.Type;

export const SessionEntityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SessionEntityType" }),
);

export type SessionEntityType = typeof SessionEntityType.Type;

export const ContactField = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContactField" }),
);

export type ContactField = typeof ContactField.Type;

export const MediaType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MediaType" }),
);

export type MediaType = typeof MediaType.Type;

export const AttachmentScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AttachmentScope" }),
);

export type AttachmentScope = typeof AttachmentScope.Type;

export const AuthenticationProfile = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ),
    ),
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(250)),
      ),
    ),
    AllowedIps: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(2),
            isMaxCodePoints(50),
            schemaPattern_46,
          ),
        ),
      ),
    ),
    BlockedIps: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(2),
            isMaxCodePoints(50),
            schemaPattern_46,
          ),
        ),
      ),
    ),
    IsDefault: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    CreatedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastModifiedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastModifiedRegion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
    ),
    PeriodicSessionDuration: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(10).annotate({
            expected: "a value greater than or equal to 10",
          }),
          isLessThanOrEqualTo(60).annotate({
            expected: "a value less than or equal to 60",
          }),
        ),
      ),
    ),
    MaxSessionDuration: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(360).annotate({
            expected: "a value greater than or equal to 360",
          }),
          isLessThanOrEqualTo(720).annotate({
            expected: "a value less than or equal to 720",
          }),
        ),
      ),
    ),
    SessionInactivityDuration: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(15).annotate({
            expected: "a value greater than or equal to 15",
          }),
          isLessThanOrEqualTo(720).annotate({
            expected: "a value less than or equal to 720",
          }),
        ),
      ),
    ),
    SessionInactivityHandlingEnabled: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "AuthenticationProfile" }),
);

export type AuthenticationProfile = typeof AuthenticationProfile.Type;

export const ContactFlowAliasInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ContactFlowId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      ),
    ),
    ContactFlowArn: optionalKey(optionalRestJsonMember(Schema_String)),
    AliasId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      ),
    ),
    Version: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    Name: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    Description: optionalKey(optionalRestJsonMember(Schema_String)),
    LastModifiedRegion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
    ),
    LastModifiedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ContactFlowAliasInfo" }),
);

export type ContactFlowAliasInfo = typeof ContactFlowAliasInfo.Type;

export const ContactFlowModuleAliasInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ContactFlowModuleId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      ),
    ),
    ContactFlowModuleArn: optionalKey(optionalRestJsonMember(Schema_String)),
    AliasId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(100),
          schemaPattern_11,
        ),
      ),
    ),
    Version: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(100),
          schemaPattern_11,
        ),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(500),
          schemaPattern_10,
        ),
      ),
    ),
    LastModifiedRegion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
    ),
    LastModifiedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ContactFlowModuleAliasInfo" }),
);

export type ContactFlowModuleAliasInfo = typeof ContactFlowModuleAliasInfo.Type;

export const InstanceAttributeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InstanceAttributeType" }),
);

export type InstanceAttributeType = typeof InstanceAttributeType.Type;

export const UserProficiencyDisassociate = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AttributeName: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      AttributeValue: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    }).annotate({ identifier: "UserProficiencyDisassociate" }),
);

export type UserProficiencyDisassociate =
  typeof UserProficiencyDisassociate.Type;

export const ContentDisposition = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContentDisposition" }),
);

export type ContentDisposition = typeof ContentDisposition.Type;

export const CreatedByInfo = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        ConnectUserArn: Schema_String,
      }).annotate({ title: "ConnectUserArn" }),
      Struct({
        AWSIdentityArn: Schema_String,
      }).annotate({ title: "AWSIdentityArn" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "CreatedByInfo" }),
);

export type CreatedByInfo = typeof CreatedByInfo.Type;

export const DownloadUrlMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Url: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
      ),
    ),
    UrlExpiry: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DownloadUrlMetadata" }),
);

export type DownloadUrlMetadata = typeof DownloadUrlMetadata.Type;

export const Grouping = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Grouping" }),
);

export type Grouping = typeof Grouping.Type;

export const EvaluationFormValidationStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "EvaluationFormValidationStatus" }),
);

export type EvaluationFormValidationStatus =
  typeof EvaluationFormValidationStatus.Type;

export const Credentials = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccessToken: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    AccessTokenExpiration: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    RefreshToken: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    RefreshTokenExpiration: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "Credentials", format: "password" }),
);

export type Credentials = typeof Credentials.Type;

export const TestCaseExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TestCaseExecutionStatus" }),
);

export type TestCaseExecutionStatus = typeof TestCaseExecutionStatus.Type;

export const ObservationSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TotalObservations: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ObservationsPassed: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ObservationsFailed: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ObservationSummary" }),
);

export type ObservationSummary = typeof ObservationSummary.Type;

export const AgentStatusType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AgentStatusType" }),
);

export type AgentStatusType = typeof AgentStatusType.Type;

export const AnalyticsDashboardType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AnalyticsDashboardType" }),
);

export type AnalyticsDashboardType = typeof AnalyticsDashboardType.Type;

export const AnalyticsDataSetsResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DataSetId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    DataSetName: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AnalyticsDataSetsResult" }),
);

export type AnalyticsDataSetsResult = typeof AnalyticsDataSetsResult.Type;

export const AnalyticsWidgetType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AnalyticsWidgetType" }),
);

export type AnalyticsWidgetType = typeof AnalyticsWidgetType.Type;

export const AuthenticationProfileSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
        ),
      ),
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
      IsDefault: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      LastModifiedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedRegion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
    }).annotate({ identifier: "AuthenticationProfileSummary" }),
);

export type AuthenticationProfileSummary =
  typeof AuthenticationProfileSummary.Type;

export const LexVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LexVersion" }),
);

export type LexVersion = typeof LexVersion.Type;

export const HoursOfOperationsIdentifier = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: Schema_String.check(isMinLength(1), isMaxCodePoints(127)),
      Id: Schema_String,
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "HoursOfOperationsIdentifier" }),
);

export type HoursOfOperationsIdentifier =
  typeof HoursOfOperationsIdentifier.Type;

export const ContactFlowAliasSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    AliasId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      ),
    ),
    Version: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    AliasName: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    AliasDescription: optionalKey(optionalRestJsonMember(Schema_String)),
    LastModifiedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastModifiedRegion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
    ),
  }).annotate({ identifier: "ContactFlowAliasSummary" }),
);

export type ContactFlowAliasSummary = typeof ContactFlowAliasSummary.Type;

export const ContactFlowModuleAliasSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      AliasId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
        ),
      ),
      Version: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      AliasName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(127),
            schemaPattern_10,
          ),
        ),
      ),
      AliasDescription: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(500),
            schemaPattern_10,
          ),
        ),
      ),
      LastModifiedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "ContactFlowModuleAliasSummary" }),
);

export type ContactFlowModuleAliasSummary =
  typeof ContactFlowModuleAliasSummary.Type;

export const ContactFlowModuleVersionSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      VersionDescription: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(500),
            schemaPattern_10,
          ),
        ),
      ),
      Version: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "ContactFlowModuleVersionSummary" }),
);

export type ContactFlowModuleVersionSummary =
  typeof ContactFlowModuleVersionSummary.Type;

export const ContactFlowModuleState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContactFlowModuleState" }),
);

export type ContactFlowModuleState = typeof ContactFlowModuleState.Type;

export const ContactFlowVersionSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    VersionDescription: optionalKey(optionalRestJsonMember(Schema_String)),
    Version: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    LastModifiedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastModifiedRegion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
    ),
  }).annotate({ identifier: "ContactFlowVersionSummary" }),
);

export type ContactFlowVersionSummary = typeof ContactFlowVersionSummary.Type;

export const ReferenceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReferenceType" }),
);

export type ReferenceType = typeof ReferenceType.Type;

export const PrimaryAttributeValueFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AttributeName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(127),
        schemaPattern_13,
      ),
      Values: Schema_Array(Schema_String),
    }).annotate({ identifier: "PrimaryAttributeValueFilter" }),
);

export type PrimaryAttributeValueFilter =
  typeof PrimaryAttributeValueFilter.Type;

export const DataTableSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_13,
        ),
      ),
    ),
    Id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    LastModifiedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastModifiedRegion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
    ),
  }).annotate({ identifier: "DataTableSummary" }),
);

export type DataTableSummary = typeof DataTableSummary.Type;

export const ContactInteractionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContactInteractionType" }),
);

export type ContactInteractionType = typeof ContactInteractionType.Type;

export const EvaluationFormSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EvaluationFormId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    EvaluationFormArn: Schema_String,
    Title: Schema_String,
    CreatedTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    CreatedBy: Schema_String,
    LastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    LastModifiedBy: Schema_String,
    LastActivatedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastActivatedBy: optionalKey(optionalRestJsonMember(Schema_String)),
    LatestVersion: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
    ),
    ActiveVersion: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "EvaluationFormSummary" }),
);

export type EvaluationFormSummary = typeof EvaluationFormSummary.Type;

export const ExtractionDefinitionSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ExtractionDefinitionId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
      ),
      ExtractionDefinitionArn: Schema_String,
      CreatedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      LastUpdatedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      LastUpdatedBy: Schema_String,
    }).annotate({ identifier: "ExtractionDefinitionSummary" }),
);

export type ExtractionDefinitionSummary =
  typeof ExtractionDefinitionSummary.Type;

export const HoursOfOperationSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(optionalRestJsonMember(Schema_String)),
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    Name: optionalKey(optionalRestJsonMember(Schema_String)),
    LastModifiedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastModifiedRegion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
    ),
  }).annotate({ identifier: "HoursOfOperationSummary" }),
);

export type HoursOfOperationSummary = typeof HoursOfOperationSummary.Type;

export const MetricType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MetricType" }),
);

export type MetricType = typeof MetricType.Type;

export const PhoneNumberType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PhoneNumberType" }),
);

export type PhoneNumberType = typeof PhoneNumberType.Type;

export const PhoneNumberCountryCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PhoneNumberCountryCode" }),
);

export type PhoneNumberCountryCode = typeof PhoneNumberCountryCode.Type;

export const PredefinedAttributeSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ),
    ),
    LastModifiedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastModifiedRegion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
    ),
  }).annotate({ identifier: "PredefinedAttributeSummary" }),
);

export type PredefinedAttributeSummary = typeof PredefinedAttributeSummary.Type;

export const PromptSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    LastModifiedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastModifiedRegion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
    ),
  }).annotate({ identifier: "PromptSummary" }),
);

export type PromptSummary = typeof PromptSummary.Type;

export const EmailAddressSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      ),
    ),
    Arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      ),
    ),
    IsDefaultOutboundEmail: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "EmailAddressSummary" }),
);

export type EmailAddressSummary = typeof EmailAddressSummary.Type;

export const QueueType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QueueType" }),
);

export type QueueType = typeof QueueType.Type;

export const QuickConnectType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QuickConnectType" }),
);

export type QuickConnectType = typeof QuickConnectType.Type;

export const RealTimeContactAnalysisOutputType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "RealTimeContactAnalysisOutputType" }),
  );

export type RealTimeContactAnalysisOutputType =
  typeof RealTimeContactAnalysisOutputType.Type;

export const RealTimeContactAnalysisSegmentType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "RealTimeContactAnalysisSegmentType",
    }),
  );

export type RealTimeContactAnalysisSegmentType =
  typeof RealTimeContactAnalysisSegmentType.Type;

export const RealTimeContactAnalysisSupportedChannel =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "RealTimeContactAnalysisSupportedChannel",
    }),
  );

export type RealTimeContactAnalysisSupportedChannel =
  typeof RealTimeContactAnalysisSupportedChannel.Type;

export const RealTimeContactAnalysisStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "RealTimeContactAnalysisStatus" }),
);

export type RealTimeContactAnalysisStatus =
  typeof RealTimeContactAnalysisStatus.Type;

export const ReplicationFinding = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: Schema_String,
    Id: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    Region: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(8),
          isMaxCodePoints(31),
          schemaPattern_12,
        ),
      ),
    ),
    ResourceType: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
    Operation: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    ReferenceCode: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    Message: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
      ),
    ),
  }).annotate({ identifier: "ReplicationFinding" }),
);

export type ReplicationFinding = typeof ReplicationFinding.Type;

export const ApproximateDriftedResourceCount = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Region: Schema_String.check(
        isMinCodePoints(8),
        isMaxCodePoints(31),
        schemaPattern_12,
      ),
      Count: Schema_Number.check(Schema_isFinite()),
      Timestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }).annotate({ identifier: "ApproximateDriftedResourceCount" }),
);

export type ApproximateDriftedResourceCount =
  typeof ApproximateDriftedResourceCount.Type;

export const ResourceReplicationStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Region: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(31),
      schemaPattern_12,
    ),
    Status: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
  }).annotate({ identifier: "ResourceReplicationStatus" }),
);

export type ResourceReplicationStatus = typeof ResourceReplicationStatus.Type;

export const RoutingProfileSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(optionalRestJsonMember(Schema_String)),
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(127)),
      ),
    ),
    LastModifiedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastModifiedRegion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
    ),
  }).annotate({ identifier: "RoutingProfileSummary" }),
);

export type RoutingProfileSummary = typeof RoutingProfileSummary.Type;

export const EventSourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EventSourceName" }),
);

export type EventSourceName = typeof EventSourceName.Type;

export const SecurityKey = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AssociationId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ),
    ),
    Key: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    CreationTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "SecurityKey" }),
);

export type SecurityKey = typeof SecurityKey.Type;

export const TrafficDistributionGroupUserSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UserId: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "TrafficDistributionGroupUserSummary" }),
  );

export type TrafficDistributionGroupUserSummary =
  typeof TrafficDistributionGroupUserSummary.Type;

export const HierarchyGroupSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(optionalRestJsonMember(Schema_String)),
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    Name: optionalKey(optionalRestJsonMember(Schema_String)),
    LastModifiedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastModifiedRegion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
    ),
  }).annotate({ identifier: "HierarchyGroupSummary" }),
);

export type HierarchyGroupSummary = typeof HierarchyGroupSummary.Type;

export const UserSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(optionalRestJsonMember(Schema_String)),
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    Username: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ),
    ),
    LastModifiedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastModifiedRegion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
    ),
  }).annotate({ identifier: "UserSummary" }),
);

export type UserSummary = typeof UserSummary.Type;

export const ViewType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ViewType" }),
);

export type ViewType = typeof ViewType.Type;

export const WorkspacePage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: optionalKey(optionalRestJsonMember(Schema_String)),
    Page: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(25),
          schemaPattern_39,
        ),
      ),
    ),
    Slug: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(63),
          schemaPattern_40,
        ),
      ),
    ),
    InputData: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
      ),
    ),
  }).annotate({ identifier: "WorkspacePage" }),
);

export type WorkspacePage = typeof WorkspacePage.Type;

export const WorkspaceSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_36,
        ),
      ),
    ),
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    LastModifiedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastModifiedRegion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
    ),
  }).annotate({ identifier: "WorkspaceSummary" }),
);

export type WorkspaceSummary = typeof WorkspaceSummary.Type;

export const MonitorCapability = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MonitorCapability" }),
);

export type MonitorCapability = typeof MonitorCapability.Type;

export const ContactRecordingType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContactRecordingType" }),
);

export type ContactRecordingType = typeof ContactRecordingType.Type;

export const TagSet = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_45,
        ),
      ),
    ),
    value: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    ),
  }).annotate({ identifier: "TagSet" }),
);

export type TagSet = typeof TagSet.Type;

export const WorkspaceAssociationSearchSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WorkspaceId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      WorkspaceArn: optionalKey(optionalRestJsonMember(Schema_String)),
      ResourceId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      ResourceArn: optionalKey(optionalRestJsonMember(Schema_String)),
      ResourceType: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      ResourceName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(127),
            schemaPattern_36,
          ),
        ),
      ),
    }).annotate({ identifier: "WorkspaceAssociationSearchSummary" }),
  );

export type WorkspaceAssociationSearchSummary =
  typeof WorkspaceAssociationSearchSummary.Type;

export const EmailAddressInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EmailAddress: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_15,
    ),
    DisplayName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
        ),
      ),
    ),
  }).annotate({ identifier: "EmailAddressInfo" }),
);

export type EmailAddressInfo = typeof EmailAddressInfo.Type;

export const TrafficType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TrafficType" }),
);

export type TrafficType = typeof TrafficType.Type;

export const SourceCampaign = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CampaignId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ),
    ),
    OutboundRequestId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(36), isMaxCodePoints(36)),
      ),
    ),
  }).annotate({ identifier: "SourceCampaign" }),
);

export type SourceCampaign = typeof SourceCampaign.Type;

export const WidgetDestination = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WidgetId: Schema_String.check(isMinLength(1), isMaxCodePoints(36)),
    ProfileId: Schema_String.check(isMinLength(1), isMaxCodePoints(32)),
  }).annotate({ identifier: "WidgetDestination" }),
);

export type WidgetDestination = typeof WidgetDestination.Type;

export const AiAgentInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AiAgentId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(128),
      schemaPattern_54,
    ),
  }).annotate({ identifier: "AiAgentInput" }),
);

export type AiAgentInput = typeof AiAgentInput.Type;

export const ParticipantDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DisplayName: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
  }).annotate({ identifier: "ParticipantDetails" }),
);

export type ParticipantDetails = typeof ParticipantDetails.Type;

export const ChatMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ContentType: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    Content: Schema_String.check(isMinLength(1), isMaxCodePoints(16384)),
  }).annotate({ identifier: "ChatMessage" }),
);

export type ChatMessage = typeof ChatMessage.Type;

export const DisconnectOnCustomerExitParticipantType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "DisconnectOnCustomerExitParticipantType",
    }),
  );

export type DisconnectOnCustomerExitParticipantType =
  typeof DisconnectOnCustomerExitParticipantType.Type;

export const ConnectionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConnectionType" }),
);

export type ConnectionType = typeof ConnectionType.Type;

export const ChatStreamingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StreamingEndpointArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(350),
    ),
  }).annotate({ identifier: "ChatStreamingConfiguration" }),
);

export type ChatStreamingConfiguration = typeof ChatStreamingConfiguration.Type;

export const ConnectionCredentials = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConnectionToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
      ),
    ),
    Expiry: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ConnectionCredentials" }),
);

export type ConnectionCredentials = typeof ConnectionCredentials.Type;

export const Websocket = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Url: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
      ),
    ),
    ConnectionExpiry: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Websocket" }),
);

export type Websocket = typeof Websocket.Type;

export const AnalyticsMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AnalyticsMode" }),
);

export type AnalyticsMode = typeof AnalyticsMode.Type;

export const AutoEvaluationConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Enabled: Schema_Boolean.annotate({ default: false }),
    }).annotate({ identifier: "AutoEvaluationConfiguration" }),
);

export type AutoEvaluationConfiguration =
  typeof AutoEvaluationConfiguration.Type;

export const ContactMediaProcessingFailureMode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "ContactMediaProcessingFailureMode" }),
  );

export type ContactMediaProcessingFailureMode =
  typeof ContactMediaProcessingFailureMode.Type;

export const EmailAttachment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FileName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_41,
    ),
    S3Url: Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
  }).annotate({ identifier: "EmailAttachment" }),
);

export type EmailAttachment = typeof EmailAttachment.Type;

export const AnswerMachineDetectionConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EnableAnswerMachineDetection: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      AwaitAnswerMachinePrompt: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }).annotate({ identifier: "AnswerMachineDetectionConfig" }),
);

export type AnswerMachineDetectionConfig =
  typeof AnswerMachineDetectionConfig.Type;

export const TaskAttachment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FileName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_41,
    ),
    S3Url: Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
  }).annotate({ identifier: "TaskAttachment" }),
);

export type TaskAttachment = typeof TaskAttachment.Type;

export const DisconnectReason = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Code: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DisconnectReason" }),
);

export type DisconnectReason = typeof DisconnectReason.Type;

export const EvaluatorUserUnion = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        ConnectUserArn: Schema_String,
      }).annotate({ title: "ConnectUserArn" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "EvaluatorUserUnion" }),
);

export type EvaluatorUserUnion = typeof EvaluatorUserUnion.Type;

export const ContactTagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
  ).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(6).annotate({ expected: "a value with at most 6 entries" }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_44,
      ),
    ).annotate({
      identifier: "ContactTagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ContactTagMap = typeof ContactTagMap.Type;

export const QueueInfoInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "QueueInfoInput" }),
);

export type QueueInfoInput = typeof QueueInfoInput.Type;

export const ContactFlowState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContactFlowState" }),
);

export type ContactFlowState = typeof ContactFlowState.Type;

export const PrimaryValue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AttributeName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(127),
      schemaPattern_13,
    ),
    Value: Schema_String,
  }).annotate({ identifier: "PrimaryValue" }),
);

export type PrimaryValue = typeof PrimaryValue.Type;

export const QueueStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QueueStatus" }),
);

export type QueueStatus = typeof QueueStatus.Type;

export const NotificationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NotificationStatus" }),
);

export type NotificationStatus = typeof NotificationStatus.Type;

export const Visibility = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Visibility" }),
);

export type Visibility = typeof Visibility.Type;

export const AttachedFileInvalidRequestExceptionReason =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "AttachedFileInvalidRequestExceptionReason",
    }),
  );

export type AttachedFileInvalidRequestExceptionReason =
  typeof AttachedFileInvalidRequestExceptionReason.Type;

export const AttachedFileServiceQuotaExceededExceptionReason =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "AttachedFileServiceQuotaExceededExceptionReason",
    }),
  );

export type AttachedFileServiceQuotaExceededExceptionReason =
  typeof AttachedFileServiceQuotaExceededExceptionReason.Type;

export const StorageType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StorageType" }),
);

export type StorageType = typeof StorageType.Type;

export const KinesisStreamConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StreamArn: Schema_String,
  }).annotate({ identifier: "KinesisStreamConfig" }),
);

export type KinesisStreamConfig = typeof KinesisStreamConfig.Type;

export const KinesisFirehoseConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FirehoseArn: Schema_String,
  }).annotate({ identifier: "KinesisFirehoseConfig" }),
);

export type KinesisFirehoseConfig = typeof KinesisFirehoseConfig.Type;

export const PrimaryValueResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AttributeName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_13,
        ),
      ),
    ),
    AttributeId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    Value: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "PrimaryValueResponse" }),
);

export type PrimaryValueResponse = typeof PrimaryValueResponse.Type;

export const Campaign = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CampaignId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ),
    ),
  }).annotate({ identifier: "Campaign" }),
);

export type Campaign = typeof Campaign.Type;

export const FailureReasonCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FailureReasonCode" }),
);

export type FailureReasonCode = typeof FailureReasonCode.Type;

export const AnalyticsTimeRangeSegment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Start: Schema_String.check(isMinLength(1), isMaxCodePoints(25)),
    End: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(25)),
      ),
    ),
    Timezone: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(50)),
      ),
    ),
  }).annotate({ identifier: "AnalyticsTimeRangeSegment" }),
);

export type AnalyticsTimeRangeSegment = typeof AnalyticsTimeRangeSegment.Type;

export const AnalyticsWidgetGrouping = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(optionalRestJsonMember(Schema_String)),
    DisplayProperties: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(10000)),
      ),
    ),
  }).annotate({ identifier: "AnalyticsWidgetGrouping" }),
);

export type AnalyticsWidgetGrouping = typeof AnalyticsWidgetGrouping.Type;

export const ValidationEnum = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Strict: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    Values: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
  }).annotate({ identifier: "ValidationEnum" }),
);

export type ValidationEnum = typeof ValidationEnum.Type;

export const EvaluationFormScoringMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EvaluationFormScoringMode" }),
);

export type EvaluationFormScoringMode = typeof EvaluationFormScoringMode.Type;

export const EvaluationFormScoringStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "EvaluationFormScoringStatus" }),
);

export type EvaluationFormScoringStatus =
  typeof EvaluationFormScoringStatus.Type;

export const EvaluationFormAutomatedParticipantRole =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "EvaluationFormAutomatedParticipantRole",
    }),
  );

export type EvaluationFormAutomatedParticipantRole =
  typeof EvaluationFormAutomatedParticipantRole.Type;

export const EvaluationFormLanguageCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EvaluationFormLanguageCode" }),
);

export type EvaluationFormLanguageCode = typeof EvaluationFormLanguageCode.Type;

export const HoursOfOperationDays = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HoursOfOperationDays" }),
);

export type HoursOfOperationDays = typeof HoursOfOperationDays.Type;

export const HoursOfOperationTimeSlice = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Hours: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(23).annotate({
        expected: "a value less than or equal to 23",
      }),
    ),
    Minutes: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(59).annotate({
        expected: "a value less than or equal to 59",
      }),
    ),
  }).annotate({ identifier: "HoursOfOperationTimeSlice" }),
);

export type HoursOfOperationTimeSlice = typeof HoursOfOperationTimeSlice.Type;

export const OverrideDays = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OverrideDays" }),
);

export type OverrideDays = typeof OverrideDays.Type;

export const OverrideTimeSlice = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Hours: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(23).annotate({
        expected: "a value less than or equal to 23",
      }),
    ),
    Minutes: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(59).annotate({
        expected: "a value less than or equal to 59",
      }),
    ),
  }).annotate({ identifier: "OverrideTimeSlice" }),
);

export type OverrideTimeSlice = typeof OverrideTimeSlice.Type;

export const ParticipantRole = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ParticipantRole" }),
);

export type ParticipantRole = typeof ParticipantRole.Type;

export const UserQuickConnectConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserId: Schema_String,
    ContactFlowId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(500),
    ),
  }).annotate({ identifier: "UserQuickConnectConfig" }),
);

export type UserQuickConnectConfig = typeof UserQuickConnectConfig.Type;

export const QueueQuickConnectConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    QueueId: Schema_String,
    ContactFlowId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(500),
    ),
  }).annotate({ identifier: "QueueQuickConnectConfig" }),
);

export type QueueQuickConnectConfig = typeof QueueQuickConnectConfig.Type;

export const PhoneNumberQuickConnectConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PhoneNumber: Schema_String.check(schemaPattern_2),
    }).annotate({ identifier: "PhoneNumberQuickConnectConfig" }),
);

export type PhoneNumberQuickConnectConfig =
  typeof PhoneNumberQuickConnectConfig.Type;

export const FlowQuickConnectConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ContactFlowId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(500),
    ),
  }).annotate({ identifier: "FlowQuickConnectConfig" }),
);

export type FlowQuickConnectConfig = typeof FlowQuickConnectConfig.Type;

export const ActionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ActionType" }),
);

export type ActionType = typeof ActionType.Type;

export const EventBridgeActionDefinition = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    }).annotate({ identifier: "EventBridgeActionDefinition" }),
);

export type EventBridgeActionDefinition =
  typeof EventBridgeActionDefinition.Type;

export const AssignContactCategoryActionDefinition =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "AssignContactCategoryActionDefinition" }),
  );

export type AssignContactCategoryActionDefinition =
  typeof AssignContactCategoryActionDefinition.Type;

export const EndAssociatedTasksActionDefinition =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "EndAssociatedTasksActionDefinition" }),
  );

export type EndAssociatedTasksActionDefinition =
  typeof EndAssociatedTasksActionDefinition.Type;

export const EndAssociatedEmailsActionDefinition =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "EndAssociatedEmailsActionDefinition" }),
  );

export type EndAssociatedEmailsActionDefinition =
  typeof EndAssociatedEmailsActionDefinition.Type;

export const ApplicationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApplicationType" }),
);

export type ApplicationType = typeof ApplicationType.Type;

export const FlowModuleType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FlowModuleType" }),
);

export type FlowModuleType = typeof FlowModuleType.Type;

export const AIAgentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AIAgentType" }),
);

export type AIAgentType = typeof AIAgentType.Type;

export const TaskTemplateFieldIdentifier = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
        ),
      ),
    }).annotate({ identifier: "TaskTemplateFieldIdentifier" }),
);

export type TaskTemplateFieldIdentifier =
  typeof TaskTemplateFieldIdentifier.Type;

export const TaskTemplateFieldType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TaskTemplateFieldType" }),
);

export type TaskTemplateFieldType = typeof TaskTemplateFieldType.Type;

export const PropertyValidationExceptionReason =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "PropertyValidationExceptionReason" }),
  );

export type PropertyValidationExceptionReason =
  typeof PropertyValidationExceptionReason.Type;

export const TestCaseEntryPointType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TestCaseEntryPointType" }),
);

export type TestCaseEntryPointType = typeof TestCaseEntryPointType.Type;

export const VoiceCallEntryPointParameters = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SourcePhoneNumber: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      DestinationPhoneNumber: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      FlowId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
      TranscriptionLanguageCodes: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(20),
              schemaPattern_56,
            ),
          ).check(isMinLength(0), isMaxLength(5)),
        ),
      ),
    }).annotate({ identifier: "VoiceCallEntryPointParameters" }),
);

export type VoiceCallEntryPointParameters =
  typeof VoiceCallEntryPointParameters.Type;

export const ChatEntryPointParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FlowId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
      ),
    ),
  }).annotate({ identifier: "ChatEntryPointParameters" }),
);

export type ChatEntryPointParameters = typeof ChatEntryPointParameters.Type;

export const PhoneType: Codec<PhoneType> = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "PhoneType" }),
);

export type PhoneType = typeof Schema_String.Type;

export const AfterContactWorkConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AfterContactWorkTimeLimit: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "AfterContactWorkConfig" }),
);

export type AfterContactWorkConfig = typeof AfterContactWorkConfig.Type;

export const VoiceEnhancementMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VoiceEnhancementMode" }),
);

export type VoiceEnhancementMode = typeof VoiceEnhancementMode.Type;

export const ViewContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InputSchema: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    Template: optionalKey(optionalRestJsonMember(Schema_String)),
    Actions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_33,
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "ViewContent" }),
);

export type ViewContent = typeof ViewContent.Type;

export const QueueInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(optionalRestJsonMember(Schema_String)),
    EnqueueTimestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "QueueInfo" }),
);

export type QueueInfo = typeof QueueInfo.Type;

export const AnsweringMachineDetectionStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "AnsweringMachineDetectionStatus" }),
);

export type AnsweringMachineDetectionStatus =
  typeof AnsweringMachineDetectionStatus.Type;

export const CustomerVoiceActivity = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GreetingStartTimestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    GreetingEndTimestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "CustomerVoiceActivity" }),
);

export type CustomerVoiceActivity = typeof CustomerVoiceActivity.Type;

export const DisconnectDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PotentialDisconnectIssue: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(128)),
      ),
    ),
  }).annotate({ identifier: "DisconnectDetails" }),
);

export type DisconnectDetails = typeof DisconnectDetails.Type;

export const TaskTemplateInfoV2 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ),
    ),
  }).annotate({ identifier: "TaskTemplateInfoV2" }),
);

export type TaskTemplateInfoV2 = typeof TaskTemplateInfoV2.Type;

export const CaseEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CaseId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(36)),
      ),
    ),
    CaseReferenceNumber: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(50)),
      ),
    ),
    CaseReferenceId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(50)),
      ),
    ),
  }).annotate({ identifier: "CaseEntry" }),
);

export type CaseEntry = typeof CaseEntry.Type;

export const ContactDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
  }).annotate({ identifier: "ContactDetails" }),
);

export type ContactDetails = typeof ContactDetails.Type;

export const GlobalResiliencyMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ActiveRegion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    OriginRegion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    TrafficDistributionGroupId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_57)),
    ),
  }).annotate({ identifier: "GlobalResiliencyMetadata" }),
);

export type GlobalResiliencyMetadata = typeof GlobalResiliencyMetadata.Type;

export const VoicemailInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NumberOfVoicemails: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(3).annotate({
            expected: "a value less than or equal to 3",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "VoicemailInfo" }),
);

export type VoicemailInfo = typeof VoicemailInfo.Type;

export const EvaluationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EvaluationStatus" }),
);

export type EvaluationStatus = typeof EvaluationStatus.Type;

export const EvaluationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EvaluationType" }),
);

export type EvaluationType = typeof EvaluationType.Type;

export const EvaluationItemResolutionStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "EvaluationItemResolutionStatus" }),
);

export type EvaluationItemResolutionStatus =
  typeof EvaluationItemResolutionStatus.Type;

export const ContactFlowModuleStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContactFlowModuleStatus" }),
);

export type ContactFlowModuleStatus = typeof ContactFlowModuleStatus.Type;

export const EvaluationFormVersionStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "EvaluationFormVersionStatus" }),
);

export type EvaluationFormVersionStatus =
  typeof EvaluationFormVersionStatus.Type;

export const InstanceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InstanceStatus" }),
);

export type InstanceStatus = typeof InstanceStatus.Type;

export const InstanceStatusReason = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "InstanceStatusReason" }),
);

export type InstanceStatusReason = typeof InstanceStatusReason.Type;

export const MetricCreationMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MetricCreationMethod" }),
);

export type MetricCreationMethod = typeof MetricCreationMethod.Type;

export const NotificationPriority = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NotificationPriority" }),
);

export type NotificationPriority = typeof NotificationPriority.Type;

export const PredefinedAttributeConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EnableValueValidationOnAssociation: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      IsReadOnly: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }).annotate({ identifier: "PredefinedAttributeConfiguration" }),
  );

export type PredefinedAttributeConfiguration =
  typeof PredefinedAttributeConfiguration.Type;

export const RuleCapabilityTier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RuleCapabilityTier" }),
);

export type RuleCapabilityTier = typeof RuleCapabilityTier.Type;

export const SecurityProfileType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SecurityProfileType" }),
);

export type SecurityProfileType = typeof SecurityProfileType.Type;

export const TrafficDistributionGroupStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "TrafficDistributionGroupStatus" }),
);

export type TrafficDistributionGroupStatus =
  typeof TrafficDistributionGroupStatus.Type;

export const HierarchyLevel = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(optionalRestJsonMember(Schema_String)),
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    Name: optionalKey(optionalRestJsonMember(Schema_String)),
    LastModifiedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastModifiedRegion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
    ),
  }).annotate({ identifier: "HierarchyLevel" }),
);

export type HierarchyLevel = typeof HierarchyLevel.Type;

export const ContactMetricName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContactMetricName" }),
);

export type ContactMetricName = typeof ContactMetricName.Type;

export const ContactMetricValue = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        Number: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
      }).annotate({ title: "Number" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ContactMetricValue" }),
);

export type ContactMetricValue = typeof ContactMetricValue.Type;

export const CurrentMetricName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CurrentMetricName" }),
);

export type CurrentMetricName = typeof CurrentMetricName.Type;

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Unit" }),
);

export type Unit = typeof Unit.Type;

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SortOrder" }),
);

export type SortOrder = typeof SortOrder.Type;

export const UserReference = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(optionalRestJsonMember(Schema_String)),
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "UserReference" }),
);

export type UserReference = typeof UserReference.Type;

export const RoutingProfileReference = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(optionalRestJsonMember(Schema_String)),
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "RoutingProfileReference" }),
);

export type RoutingProfileReference = typeof RoutingProfileReference.Type;

export const AgentStatusReference = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StatusStartTimestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    StatusArn: optionalKey(optionalRestJsonMember(Schema_String)),
    StatusName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(127)),
      ),
    ),
  }).annotate({ identifier: "AgentStatusReference" }),
);

export type AgentStatusReference = typeof AgentStatusReference.Type;

export const ChannelToCountMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  ).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "ChannelToCountMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ChannelToCountMap = typeof ChannelToCountMap.Type;

export const EvaluationFormValidationFindingItem =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RefId: optionalKey(optionalRestJsonMember(Schema_String)),
      Property: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "EvaluationFormValidationFindingItem" }),
  );

export type EvaluationFormValidationFindingItem =
  typeof EvaluationFormValidationFindingItem.Type;

export const EvaluationFormValidationFindingSeverity =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "EvaluationFormValidationFindingSeverity",
    }),
  );

export type EvaluationFormValidationFindingSeverity =
  typeof EvaluationFormValidationFindingSeverity.Type;

export const HistoricalMetricName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HistoricalMetricName" }),
);

export type HistoricalMetricName = typeof HistoricalMetricName.Type;

export const Statistic = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Statistic" }),
);

export type Statistic = typeof Statistic.Type;

export const IntervalPeriod = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IntervalPeriod" }),
);

export type IntervalPeriod = typeof IntervalPeriod.Type;

export const ThresholdV2 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Comparison: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(250)),
      ),
    ),
    ThresholdValue: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ThresholdV2" }),
);

export type ThresholdV2 = typeof ThresholdV2.Type;

export const MetricFilterV2 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MetricFilterKey: optionalKey(optionalRestJsonMember(Schema_String)),
    MetricFilterValues: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    Negate: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "MetricFilterV2" }),
);

export type MetricFilterV2 = typeof MetricFilterV2.Type;

export const DimensionsV2Map = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "DimensionsV2Map",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type DimensionsV2Map = typeof DimensionsV2Map.Type;

export const Distribution = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Region: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(31),
      schemaPattern_12,
    ),
    Percentage: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
  }).annotate({ identifier: "Distribution" }),
);

export type Distribution = typeof Distribution.Type;

export const SignInDistribution = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Region: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(31),
      schemaPattern_12,
    ),
    Enabled: Schema_Boolean.annotate({ default: false }),
  }).annotate({ identifier: "SignInDistribution" }),
);

export type SignInDistribution = typeof SignInDistribution.Type;

export const ChannelsDistribution = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Region: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(31),
      schemaPattern_12,
    ),
    Enabled: Schema_Boolean.annotate({ default: false }),
  }).annotate({ identifier: "ChannelsDistribution" }),
);

export type ChannelsDistribution = typeof ChannelsDistribution.Type;

export const AutoEvaluationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AutoEvaluationStatus" }),
);

export type AutoEvaluationStatus = typeof AutoEvaluationStatus.Type;

export const EvaluationAcknowledgementSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AcknowledgedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      AcknowledgedBy: optionalKey(optionalRestJsonMember(Schema_String)),
      AcknowledgerComment: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(3072)),
        ),
      ),
    }).annotate({ identifier: "EvaluationAcknowledgementSummary" }),
  );

export type EvaluationAcknowledgementSummary =
  typeof EvaluationAcknowledgementSummary.Type;

export const UrlReference = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
    ),
    Value: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
      ),
    ),
  }).annotate({ identifier: "UrlReference" }),
);

export type UrlReference = typeof UrlReference.Type;

export const EmailMessageReference = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
    ),
    Arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(256),
          schemaPattern_55,
        ),
      ),
    ),
  }).annotate({ identifier: "EmailMessageReference" }),
);

export type EmailMessageReference = typeof EmailMessageReference.Type;

export const StringReference = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
    ),
    Value: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
      ),
    ),
  }).annotate({ identifier: "StringReference" }),
);

export type StringReference = typeof StringReference.Type;

export const NumberReference = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
    ),
    Value: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
      ),
    ),
  }).annotate({ identifier: "NumberReference" }),
);

export type NumberReference = typeof NumberReference.Type;

export const DateReference = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
    ),
    Value: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
      ),
    ),
  }).annotate({ identifier: "DateReference" }),
);

export type DateReference = typeof DateReference.Type;

export const EmailReference = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
    ),
    Value: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
      ),
    ),
  }).annotate({ identifier: "EmailReference" }),
);

export type EmailReference = typeof EmailReference.Type;

export const ExecutionRecordStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExecutionRecordStatus" }),
);

export type ExecutionRecordStatus = typeof ExecutionRecordStatus.Type;

export const RecordType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecordType" }),
);

export type RecordType = typeof RecordType.Type;

export const NotificationSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NotificationSource" }),
);

export type NotificationSource = typeof NotificationSource.Type;

export const SearchContactsTimeRangeType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "SearchContactsTimeRangeType" }),
);

export type SearchContactsTimeRangeType =
  typeof SearchContactsTimeRangeType.Type;

export const AgentHierarchyGroups = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    L1Ids: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(10)),
      ),
    ),
    L2Ids: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(10)),
      ),
    ),
    L3Ids: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(10)),
      ),
    ),
    L4Ids: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(10)),
      ),
    ),
    L5Ids: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "AgentHierarchyGroups" }),
);

export type AgentHierarchyGroups = typeof AgentHierarchyGroups.Type;

export const SortableFieldName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SortableFieldName" }),
);

export type SortableFieldName = typeof SortableFieldName.Type;

export const ContactSearchSummaryQueueInfo = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Id: optionalKey(optionalRestJsonMember(Schema_String)),
      EnqueueTimestamp: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "ContactSearchSummaryQueueInfo" }),
);

export type ContactSearchSummaryQueueInfo =
  typeof ContactSearchSummaryQueueInfo.Type;

export const ContactSearchSummaryAgentInfo = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      ConnectedToAgentTimestamp: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "ContactSearchSummaryAgentInfo" }),
);

export type ContactSearchSummaryAgentInfo =
  typeof ContactSearchSummaryAgentInfo.Type;

export const SearchableQueueType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SearchableQueueType" }),
);

export type SearchableQueueType = typeof SearchableQueueType.Type;

export const UserIdentityInfoLite = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FirstName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(255),
        ),
      ),
    ),
    LastName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(300),
        ),
      ),
    ),
  }).annotate({ identifier: "UserIdentityInfoLite" }),
);

export type UserIdentityInfoLite = typeof UserIdentityInfoLite.Type;

export const ChatEventType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChatEventType" }),
);

export type ChatEventType = typeof ChatEventType.Type;

export const OutboundMessageSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OutboundMessageSourceType" }),
);

export type OutboundMessageSourceType = typeof OutboundMessageSourceType.Type;

export const OutboundRawMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Subject: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(998),
    ),
    Body: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(5242880),
    ),
    ContentType: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
  }).annotate({ identifier: "OutboundRawMessage" }),
);

export type OutboundRawMessage = typeof OutboundRawMessage.Type;

export const NotificationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NotificationType" }),
);

export type NotificationType = typeof NotificationType.Type;

export const UrlMetadataSignedHeaders = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
  ).check(
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).annotate({
      identifier: "UrlMetadataSignedHeaders",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type UrlMetadataSignedHeaders = typeof UrlMetadataSignedHeaders.Type;

export const ResponseMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResponseMode" }),
);

export type ResponseMode = typeof ResponseMode.Type;

export const LanguageConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LanguageLocale: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "LanguageConfiguration" }),
);

export type LanguageConfiguration = typeof LanguageConfiguration.Type;

export const ContactParticipantRole = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContactParticipantRole" }),
);

export type ContactParticipantRole = typeof ContactParticipantRole.Type;

export const VoiceRecordingTrack = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VoiceRecordingTrack" }),
);

export type VoiceRecordingTrack = typeof VoiceRecordingTrack.Type;

export const IvrRecordingTrack = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IvrRecordingTrack" }),
);

export type IvrRecordingTrack = typeof IvrRecordingTrack.Type;

export const InboundMessageSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InboundMessageSourceType" }),
);

export type InboundMessageSourceType = typeof InboundMessageSourceType.Type;

export const EndpointType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EndpointType" }),
);

export type EndpointType = typeof EndpointType.Type;

export const OutboundStrategyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OutboundStrategyType" }),
);

export type OutboundStrategyType = typeof OutboundStrategyType.Type;

export const Attendee = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AttendeeId: optionalKey(optionalRestJsonMember(Schema_String)),
    JoinToken: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "Attendee" }),
);

export type Attendee = typeof Attendee.Type;

export const EvaluationNote = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Value: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(3072)),
      ),
    ),
  }).annotate({ identifier: "EvaluationNote" }),
);

export type EvaluationNote = typeof EvaluationNote.Type;

export const AllowedExtension = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Extension: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(10),
      schemaPattern_59,
    ),
  }).annotate({ identifier: "AllowedExtension" }),
);

export type AllowedExtension = typeof AllowedExtension.Type;

export const UpdateOutboundEmailMessageSourceType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "UpdateOutboundEmailMessageSourceType",
    }),
  );

export type UpdateOutboundEmailMessageSourceType =
  typeof UpdateOutboundEmailMessageSourceType.Type;

export const UpdateOutboundRawMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Body: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(5242880),
    ),
    ContentType: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
  }).annotate({ identifier: "UpdateOutboundRawMessage" }),
);

export type UpdateOutboundRawMessage = typeof UpdateOutboundRawMessage.Type;

export const HierarchyLevelUpdate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String,
  }).annotate({ identifier: "HierarchyLevelUpdate" }),
);

export type HierarchyLevelUpdate = typeof HierarchyLevelUpdate.Type;

export const AnalyticsNumberConditionComparison =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "AnalyticsNumberConditionComparison",
    }),
  );

export type AnalyticsNumberConditionComparison =
  typeof AnalyticsNumberConditionComparison.Type;

export const AnalyticsWidgetUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AnalyticsWidgetUnit" }),
);

export type AnalyticsWidgetUnit = typeof AnalyticsWidgetUnit.Type;

export const AnalyticsStringConditionComparison =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "AnalyticsStringConditionComparison",
    }),
  );

export type AnalyticsStringConditionComparison =
  typeof AnalyticsStringConditionComparison.Type;

export const AnalyticsBooleanConditionComparison =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "AnalyticsBooleanConditionComparison",
    }),
  );

export type AnalyticsBooleanConditionComparison =
  typeof AnalyticsBooleanConditionComparison.Type;

export const AnalyticsMetricConditionComparison =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "AnalyticsMetricConditionComparison",
    }),
  );

export type AnalyticsMetricConditionComparison =
  typeof AnalyticsMetricConditionComparison.Type;

export const AnalyticsTagFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: Schema_String,
    Value: Schema_String,
  }).annotate({ identifier: "AnalyticsTagFilterValue" }),
);

export type AnalyticsTagFilterValue = typeof AnalyticsTagFilterValue.Type;

export const AnalyticsWidgetMetricOverrides = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
    }).annotate({ identifier: "AnalyticsWidgetMetricOverrides" }),
);

export type AnalyticsWidgetMetricOverrides =
  typeof AnalyticsWidgetMetricOverrides.Type;

export const AnalyticsWidgetSortDirection = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "AnalyticsWidgetSortDirection" }),
);

export type AnalyticsWidgetSortDirection =
  typeof AnalyticsWidgetSortDirection.Type;

export const ReferenceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReferenceStatus" }),
);

export type ReferenceStatus = typeof ReferenceStatus.Type;

export const SegmentAttributeValueMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    suspend((): Codec<SegmentAttributeValue> => SegmentAttributeValue),
  ).check(
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).annotate({
      identifier: "SegmentAttributeValueMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type SegmentAttributeValueMap = Readonly<
  Record<typeof Schema_String.Type, SegmentAttributeValue>
>;

export const EvaluationFormQuestionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EvaluationFormQuestionType" }),
);

export type EvaluationFormQuestionType = typeof EvaluationFormQuestionType.Type;

export const PerformanceCategoryName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PerformanceCategoryName" }),
);

export type PerformanceCategoryName = typeof PerformanceCategoryName.Type;

export const EvaluationReviewNotificationRecipientType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "EvaluationReviewNotificationRecipientType",
    }),
  );

export type EvaluationReviewNotificationRecipientType =
  typeof EvaluationReviewNotificationRecipientType.Type;

export const EvaluationReviewNotificationRecipientValue =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UserId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
        ),
      ),
    }).annotate({ identifier: "EvaluationReviewNotificationRecipientValue" }),
  );

export type EvaluationReviewNotificationRecipientValue =
  typeof EvaluationReviewNotificationRecipientValue.Type;

export const NotFoundBehaviorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NotFoundBehaviorType" }),
);

export type NotFoundBehaviorType = typeof NotFoundBehaviorType.Type;

export const RecurrenceFrequency = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecurrenceFrequency" }),
);

export type RecurrenceFrequency = typeof RecurrenceFrequency.Type;

export const VideoCapability = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VideoCapability" }),
);

export type VideoCapability = typeof VideoCapability.Type;

export const ScreenShareCapability = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScreenShareCapability" }),
);

export type ScreenShareCapability = typeof ScreenShareCapability.Type;

export const BehaviorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BehaviorType" }),
);

export type BehaviorType = typeof BehaviorType.Type;

export const NotificationDeliveryType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NotificationDeliveryType" }),
);

export type NotificationDeliveryType = typeof NotificationDeliveryType.Type;

export const NotificationContentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NotificationContentType" }),
);

export type NotificationContentType = typeof NotificationContentType.Type;

export const SlaAssignmentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SlaAssignmentType" }),
);

export type SlaAssignmentType = typeof SlaAssignmentType.Type;

export const RulesExtractionDefinitionIdentifier =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Identifier: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    }).annotate({ identifier: "RulesExtractionDefinitionIdentifier" }),
  );

export type RulesExtractionDefinitionIdentifier =
  typeof RulesExtractionDefinitionIdentifier.Type;

export const PreEvaluationFilterResourceType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "PreEvaluationFilterResourceType" }),
);

export type PreEvaluationFilterResourceType =
  typeof PreEvaluationFilterResourceType.Type;

export const PreEvaluationFilterType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PreEvaluationFilterType" }),
);

export type PreEvaluationFilterType = typeof PreEvaluationFilterType.Type;

export const PreEvaluationFilterOperator = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "PreEvaluationFilterOperator" }),
);

export type PreEvaluationFilterOperator =
  typeof PreEvaluationFilterOperator.Type;

export const PersonaCommunicationStyle = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PersonaCommunicationStyle" }),
);

export type PersonaCommunicationStyle = typeof PersonaCommunicationStyle.Type;

export const PersonaVoiceEngine = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PersonaVoiceEngine" }),
);

export type PersonaVoiceEngine = typeof PersonaVoiceEngine.Type;

export const PersonaEmotionalState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PersonaEmotionalState" }),
);

export type PersonaEmotionalState = typeof PersonaEmotionalState.Type;

export const PersonaCooperativeness = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PersonaCooperativeness" }),
);

export type PersonaCooperativeness = typeof PersonaCooperativeness.Type;

export const ScenarioStopConditions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxTurns: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "ScenarioStopConditions" }),
);

export type ScenarioStopConditions = typeof ScenarioStopConditions.Type;

export const ScenarioKnownInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InputName: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(32),
    ),
    InputValue: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(256),
    ),
  }).annotate({ identifier: "ScenarioKnownInput" }),
);

export type ScenarioKnownInput = typeof ScenarioKnownInput.Type;

export const DeviceInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PlatformName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(128)),
      ),
    ),
    PlatformVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(128)),
      ),
    ),
    OperatingSystem: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(128)),
      ),
    ),
  }).annotate({ identifier: "DeviceInfo" }),
);

export type DeviceInfo = typeof DeviceInfo.Type;

export const ChatContactMetrics = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MultiParty: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    TotalMessages: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    TotalBotMessages: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    TotalBotMessageLengthInChars: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ConversationCloseTimeInMillis: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    ConversationTurnCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    AgentFirstResponseTimestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    AgentFirstResponseTimeInMillis: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "ChatContactMetrics" }),
);

export type ChatContactMetrics = typeof ChatContactMetrics.Type;

export const EmailRecipient = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Address: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    ),
    DisplayName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    ),
  }).annotate({ identifier: "EmailRecipient" }),
);

export type EmailRecipient = typeof EmailRecipient.Type;

export const MediaStreamType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MediaStreamType" }),
);

export type MediaStreamType = typeof MediaStreamType.Type;

export const ParticipantType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ParticipantType" }),
);

export type ParticipantType = typeof ParticipantType.Type;

export const RecordingStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecordingStatus" }),
);

export type RecordingStatus = typeof RecordingStatus.Type;

export const NextContactType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NextContactType" }),
);

export type NextContactType = typeof NextContactType.Type;

export const EvaluationAcknowledgement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AcknowledgedTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    AcknowledgedBy: Schema_String,
    AcknowledgerComment: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(3072)),
      ),
    ),
  }).annotate({ identifier: "EvaluationAcknowledgement" }),
);

export type EvaluationAcknowledgement = typeof EvaluationAcknowledgement.Type;

export const EvaluationEnablementStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EvaluationEnablementStatus" }),
);

export type EvaluationEnablementStatus = typeof EvaluationEnablementStatus.Type;

export const InstanceReplicationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InstanceReplicationStatus" }),
);

export type InstanceReplicationStatus = typeof InstanceReplicationStatus.Type;

export const AvailableFilterType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AvailableFilterType" }),
);

export type AvailableFilterType = typeof AvailableFilterType.Type;

export const PhoneNumberWorkflowStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PhoneNumberWorkflowStatus" }),
);

export type PhoneNumberWorkflowStatus = typeof PhoneNumberWorkflowStatus.Type;

export const QueueReference = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(optionalRestJsonMember(Schema_String)),
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "QueueReference" }),
);

export type QueueReference = typeof QueueReference.Type;

export const AgentStatusIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    Id: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AgentStatusIdentifier" }),
);

export type AgentStatusIdentifier = typeof AgentStatusIdentifier.Type;

export const ContactState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContactState" }),
);

export type ContactState = typeof ContactState.Type;

export const HierarchyGroupSummaryReference = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Id: optionalKey(optionalRestJsonMember(Schema_String)),
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "HierarchyGroupSummaryReference" }),
);

export type HierarchyGroupSummaryReference =
  typeof HierarchyGroupSummaryReference.Type;

export const OperationalStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OperationalStatus" }),
);

export type OperationalStatus = typeof OperationalStatus.Type;

export const Comparison = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Comparison" }),
);

export type Comparison = typeof Comparison.Type;

export const FilterV2StringConditionComparisonOperator =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "FilterV2StringConditionComparisonOperator",
    }),
  );

export type FilterV2StringConditionComparisonOperator =
  typeof FilterV2StringConditionComparisonOperator.Type;

export const EvaluationFormAIVersionStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "EvaluationFormAIVersionStatus" }),
);

export type EvaluationFormAIVersionStatus =
  typeof EvaluationFormAIVersionStatus.Type;

export const TagCondition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TagKey: optionalKey(optionalRestJsonMember(Schema_String)),
    TagValue: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "TagCondition" }),
);

export type TagCondition = typeof TagCondition.Type;

export const RealTimeContactAnalysisTimeData = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          AbsoluteTime: Schema_String.annotate({ format: "date-time" }),
        }).annotate({ title: "AbsoluteTime" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "RealTimeContactAnalysisTimeData" }),
);

export type RealTimeContactAnalysisTimeData =
  typeof RealTimeContactAnalysisTimeData.Type;

export const RealTimeContactAnalysisSentimentLabel =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "RealTimeContactAnalysisSentimentLabel",
    }),
  );

export type RealTimeContactAnalysisSentimentLabel =
  typeof RealTimeContactAnalysisSentimentLabel.Type;

export const RealTimeContactAnalysisPostContactSummaryStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "RealTimeContactAnalysisPostContactSummaryStatus",
    }),
  );

export type RealTimeContactAnalysisPostContactSummaryStatus =
  typeof RealTimeContactAnalysisPostContactSummaryStatus.Type;

export const RealTimeContactAnalysisPostContactSummaryFailureCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "RealTimeContactAnalysisPostContactSummaryFailureCode",
    }),
  );

export type RealTimeContactAnalysisPostContactSummaryFailureCode =
  typeof RealTimeContactAnalysisPostContactSummaryFailureCode.Type;

export const RealTimeContactAnalysisExtractedInformationFailureCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "RealTimeContactAnalysisExtractedInformationFailureCode",
    }),
  );

export type RealTimeContactAnalysisExtractedInformationFailureCode =
  typeof RealTimeContactAnalysisExtractedInformationFailureCode.Type;

export const StringComparisonType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StringComparisonType" }),
);

export type StringComparisonType = typeof StringComparisonType.Type;

export const DateTimeComparisonType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DateTimeComparisonType" }),
);

export type DateTimeComparisonType = typeof DateTimeComparisonType.Type;

export const NumberComparisonType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NumberComparisonType" }),
);

export type NumberComparisonType = typeof NumberComparisonType.Type;

export const BooleanComparisonType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BooleanComparisonType" }),
);

export type BooleanComparisonType = typeof BooleanComparisonType.Type;

export const DecimalComparisonType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DecimalComparisonType" }),
);

export type DecimalComparisonType = typeof DecimalComparisonType.Type;

export const SearchContactsMatchType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SearchContactsMatchType" }),
);

export type SearchContactsMatchType = typeof SearchContactsMatchType.Type;

export const SearchableContactAttributesCriteria =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Key: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(100),
      ),
      Values: Schema_Array(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(100),
        ),
      ).check(isMinLength(0), isMaxLength(20)),
    }).annotate({ identifier: "SearchableContactAttributesCriteria" }),
  );

export type SearchableContactAttributesCriteria =
  typeof SearchableContactAttributesCriteria.Type;

export const SearchableSegmentAttributesCriteria =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Key: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(64),
      ),
      Values: Schema_Array(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(128),
        ),
      )
        .annotate({ format: "password" })
        .check(isMinLength(1), isMaxLength(20)),
    }).annotate({ identifier: "SearchableSegmentAttributesCriteria" }),
  );

export type SearchableSegmentAttributesCriteria =
  typeof SearchableSegmentAttributesCriteria.Type;

export const AiUseCase = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AiUseCase" }),
);

export type AiUseCase = typeof AiUseCase.Type;

export const DateComparisonType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DateComparisonType" }),
);

export type DateComparisonType = typeof DateComparisonType.Type;

export const TargetListType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TargetListType" }),
);

export type TargetListType = typeof TargetListType.Type;

export const HierarchyGroupMatchType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HierarchyGroupMatchType" }),
);

export type HierarchyGroupMatchType = typeof HierarchyGroupMatchType.Type;

export const Behavior = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Behavior" }),
);

export type Behavior = typeof Behavior.Type;

export const Policy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Policy" }),
);

export type Policy = typeof Policy.Type;

export const MaskMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MaskMode" }),
);

export type MaskMode = typeof MaskMode.Type;

export const SummaryMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SummaryMode" }),
);

export type SummaryMode = typeof SummaryMode.Type;

export const EmailHeaders = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinLength(1), isMaxCodePoints(20000)),
  ).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "EmailHeaders",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EmailHeaders = typeof EmailHeaders.Type;

export const MediaPlacement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AudioHostUrl: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
      ),
    ),
    AudioFallbackUrl: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
      ),
    ),
    SignalingUrl: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
      ),
    ),
    TurnControlUrl: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
      ),
    ),
    EventIngestionUrl: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
      ),
    ),
  }).annotate({ identifier: "MediaPlacement" }),
);

export type MediaPlacement = typeof MediaPlacement.Type;

export const EvaluationAnswerData = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        StringValue: Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(300),
        ),
      }).annotate({ title: "StringValue" }),
      Struct({
        NumericValue: Schema_Number.annotate({
          format: "double",
          default: 0,
        }).check(Schema_isFinite()),
      }).annotate({ title: "NumericValue" }),
      Struct({
        StringValues: Schema_Array(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(300)),
        ),
      }).annotate({ title: "StringValues" }),
      Struct({
        DateTimeValue: Schema_String,
      }).annotate({ title: "DateTimeValue" }),
      Struct({
        NotApplicable: Schema_Boolean.annotate({ default: false }),
      }).annotate({ title: "NotApplicable" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "EvaluationAnswerData" }),
);

export type EvaluationAnswerData = typeof EvaluationAnswerData.Type;

export const RoutingCriteriaInputStepExpiry = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DurationInSeconds: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "RoutingCriteriaInputStepExpiry" }),
);

export type RoutingCriteriaInputStepExpiry =
  typeof RoutingCriteriaInputStepExpiry.Type;

export const EncryptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EncryptionType" }),
);

export type EncryptionType = typeof EncryptionType.Type;

export const EvaluationFormItemEnablementAction =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "EvaluationFormItemEnablementAction",
    }),
  );

export type EvaluationFormItemEnablementAction =
  typeof EvaluationFormItemEnablementAction.Type;

export const QuestionPointsConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MaxPointValue: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      MinPointValue: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      IsBonus: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }).annotate({ identifier: "QuestionPointsConfiguration" }),
);

export type QuestionPointsConfiguration =
  typeof QuestionPointsConfiguration.Type;

export const EvaluationFormMetricType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EvaluationFormMetricType" }),
);

export type EvaluationFormMetricType = typeof EvaluationFormMetricType.Type;

export const ChannelWorkloadBehaviorType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ChannelWorkloadBehaviorType" }),
);

export type ChannelWorkloadBehaviorType =
  typeof ChannelWorkloadBehaviorType.Type;

export const UserTagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "UserTagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type UserTagMap = typeof UserTagMap.Type;

export const SlaType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SlaType" }),
);

export type SlaType = typeof SlaType.Type;

export const AutoEvaluationParticipantType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "AutoEvaluationParticipantType" }),
);

export type AutoEvaluationParticipantType =
  typeof AutoEvaluationParticipantType.Type;

export const AutoEvaluationParticipantSelectionMode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "AutoEvaluationParticipantSelectionMode",
    }),
  );

export type AutoEvaluationParticipantSelectionMode =
  typeof AutoEvaluationParticipantSelectionMode.Type;

export const PaletteHeader = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Background: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_36,
        ),
      ),
    ),
    Text: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_36,
        ),
      ),
    ),
    TextHover: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_36,
        ),
      ),
    ),
    InvertActionsColors: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "PaletteHeader" }),
);

export type PaletteHeader = typeof PaletteHeader.Type;

export const PaletteNavigation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Background: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_36,
        ),
      ),
    ),
    TextBackgroundHover: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_36,
        ),
      ),
    ),
    TextBackgroundActive: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_36,
        ),
      ),
    ),
    Text: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_36,
        ),
      ),
    ),
    TextHover: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_36,
        ),
      ),
    ),
    TextActive: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_36,
        ),
      ),
    ),
    InvertActionsColors: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "PaletteNavigation" }),
);

export type PaletteNavigation = typeof PaletteNavigation.Type;

export const PaletteCanvas = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ContainerBackground: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_36,
        ),
      ),
    ),
    PageBackground: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_36,
        ),
      ),
    ),
    ActiveBackground: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_36,
        ),
      ),
    ),
  }).annotate({ identifier: "PaletteCanvas" }),
);

export type PaletteCanvas = typeof PaletteCanvas.Type;

export const PalettePrimary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Default: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_36,
        ),
      ),
    ),
    Active: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_36,
        ),
      ),
    ),
    ContrastText: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_36,
        ),
      ),
    ),
  }).annotate({ identifier: "PalettePrimary" }),
);

export type PalettePrimary = typeof PalettePrimary.Type;

export const ImagesLogo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Default: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(254),
          schemaPattern_36,
        ),
      ),
    ),
    Favicon: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(254),
          schemaPattern_36,
        ),
      ),
    ),
  }).annotate({ identifier: "ImagesLogo" }),
);

export type ImagesLogo = typeof ImagesLogo.Type;

export const AgentHierarchyGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AgentHierarchyGroup" }),
);

export type AgentHierarchyGroup = typeof AgentHierarchyGroup.Type;

export const ParticipantState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ParticipantState" }),
);

export type ParticipantState = typeof ParticipantState.Type;

export const Expiry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DurationInSeconds: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ExpiryTimestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "Expiry" }),
);

export type Expiry = typeof Expiry.Type;

export const RoutingCriteriaStepStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RoutingCriteriaStepStatus" }),
);

export type RoutingCriteriaStepStatus = typeof RoutingCriteriaStepStatus.Type;

export const AudioQualityMetricsInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    QualityScore: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
    PotentialQualityIssues: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(128)),
        ).check(isMinLength(0), isMaxLength(3)),
      ),
    ),
  }).annotate({ identifier: "AudioQualityMetricsInfo" }),
);

export type AudioQualityMetricsInfo = typeof AudioQualityMetricsInfo.Type;

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Status" }),
);

export type Status = typeof Status.Type;

export const ContactAnalysisReferenceState = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Status: optionalKey(optionalRestJsonMember(Schema_String)),
      StatusReason: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "ContactAnalysisReferenceState" }),
);

export type ContactAnalysisReferenceState =
  typeof ContactAnalysisReferenceState.Type;

export const EvaluationReviewRequestComment = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Comment: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
      CreatedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      CreatedBy: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "EvaluationReviewRequestComment" }),
);

export type EvaluationReviewRequestComment =
  typeof EvaluationReviewRequestComment.Type;

export const EvaluationFormItemEnablementSourceType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "EvaluationFormItemEnablementSourceType",
    }),
  );

export type EvaluationFormItemEnablementSourceType =
  typeof EvaluationFormItemEnablementSourceType.Type;

export const EvaluationFormContactField = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EvaluationFormContactField" }),
);

export type EvaluationFormContactField = typeof EvaluationFormContactField.Type;

export const EvaluationFormEvaluationMetadataField =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "EvaluationFormEvaluationMetadataField",
    }),
  );

export type EvaluationFormEvaluationMetadataField =
  typeof EvaluationFormEvaluationMetadataField.Type;

export const EvaluationFormAiMetricsField = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "EvaluationFormAiMetricsField" }),
);

export type EvaluationFormAiMetricsField =
  typeof EvaluationFormAiMetricsField.Type;

export const EvaluationFormItemEnablementSourceValueType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "EvaluationFormItemEnablementSourceValueType",
    }),
  );

export type EvaluationFormItemEnablementSourceValueType =
  typeof EvaluationFormItemEnablementSourceValueType.Type;

export const RealTimeContactAnalysisCharacterInterval =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BeginOffsetChar: Schema_Number.annotate({ default: 0 }).check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      EndOffsetChar: Schema_Number.annotate({ default: 0 }).check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    }).annotate({ identifier: "RealTimeContactAnalysisCharacterInterval" }),
  );

export type RealTimeContactAnalysisCharacterInterval =
  typeof RealTimeContactAnalysisCharacterInterval.Type;

export const ArtifactStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ArtifactStatus" }),
);

export type ArtifactStatus = typeof ArtifactStatus.Type;

export const ContactEvaluationAttributeKey = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ContactEvaluationAttributeKey" }),
);

export type ContactEvaluationAttributeKey =
  typeof ContactEvaluationAttributeKey.Type;

export const ContactEvaluationAttributeValue = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      StringValue: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "ContactEvaluationAttributeValue" }),
);

export type ContactEvaluationAttributeValue =
  typeof ContactEvaluationAttributeValue.Type;

export const ContactEvaluationAttributeComparisonType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "ContactEvaluationAttributeComparisonType",
    }),
  );

export type ContactEvaluationAttributeComparisonType =
  typeof ContactEvaluationAttributeComparisonType.Type;

export const RecommenderContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
  ).check(
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    ).annotate({
      identifier: "RecommenderContext",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RecommenderContext = typeof RecommenderContext.Type;

export const TimerEligibleParticipantRoles = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "TimerEligibleParticipantRoles" }),
);

export type TimerEligibleParticipantRoles =
  typeof TimerEligibleParticipantRoles.Type;

export const ParticipantTimerType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ParticipantTimerType" }),
);

export type ParticipantTimerType = typeof ParticipantTimerType.Type;

export const MetricThresholdComparison = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MetricThresholdComparison" }),
);

export type MetricThresholdComparison = typeof MetricThresholdComparison.Type;

export const EvaluationFormItemEnablementOperator =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "EvaluationFormItemEnablementOperator",
    }),
  );

export type EvaluationFormItemEnablementOperator =
  typeof EvaluationFormItemEnablementOperator.Type;

export const EvaluationFormSingleSelectQuestionDisplayMode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "EvaluationFormSingleSelectQuestionDisplayMode",
    }),
  );

export type EvaluationFormSingleSelectQuestionDisplayMode =
  typeof EvaluationFormSingleSelectQuestionDisplayMode.Type;

export const EvaluationFormMultiSelectQuestionDisplayMode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "EvaluationFormMultiSelectQuestionDisplayMode",
    }),
  );

export type EvaluationFormMultiSelectQuestionDisplayMode =
  typeof EvaluationFormMultiSelectQuestionDisplayMode.Type;

export const MetricFilterNumberConditionComparison =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "MetricFilterNumberConditionComparison",
    }),
  );

export type MetricFilterNumberConditionComparison =
  typeof MetricFilterNumberConditionComparison.Type;

export const MetricFilterStringConditionComparison =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "MetricFilterStringConditionComparison",
    }),
  );

export type MetricFilterStringConditionComparison =
  typeof MetricFilterStringConditionComparison.Type;

export const MetricFilterBooleanConditionComparison =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "MetricFilterBooleanConditionComparison",
    }),
  );

export type MetricFilterBooleanConditionComparison =
  typeof MetricFilterBooleanConditionComparison.Type;

export const EmptyFieldValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "EmptyFieldValue" }),
);

export type EmptyFieldValue = typeof EmptyFieldValue.Type;

export const AccessType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AccessType" }),
);

export type AccessType = typeof AccessType.Type;

export const WorkspaceFontFamily = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WorkspaceFontFamily" }),
);

export type WorkspaceFontFamily = typeof WorkspaceFontFamily.Type;

export const ContactLensChannelConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AnalyticsModes: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }).annotate({ identifier: "ContactLensChannelConfiguration" }),
);

export type ContactLensChannelConfiguration =
  typeof ContactLensChannelConfiguration.Type;

export const ContactLensRedactionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Behavior: optionalKey(optionalRestJsonMember(Schema_String)),
      Policy: optionalKey(optionalRestJsonMember(Schema_String)),
      Entities: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      MaskMode: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "ContactLensRedactionConfiguration" }),
  );

export type ContactLensRedactionConfiguration =
  typeof ContactLensRedactionConfiguration.Type;

export const ContactLensSummaryConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SummaryModes: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }).annotate({ identifier: "ContactLensSummaryConfiguration" }),
);

export type ContactLensSummaryConfiguration =
  typeof ContactLensSummaryConfiguration.Type;

export const ContactLensSentimentConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Behavior: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "ContactLensSentimentConfiguration" }),
  );

export type ContactLensSentimentConfiguration =
  typeof ContactLensSentimentConfiguration.Type;

export const EvaluationSuggestedAnswerStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "EvaluationSuggestedAnswerStatus" }),
);

export type EvaluationSuggestedAnswerStatus =
  typeof EvaluationSuggestedAnswerStatus.Type;

export const EvaluationQuestionAnswerAnalysisType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "EvaluationQuestionAnswerAnalysisType",
    }),
  );

export type EvaluationQuestionAnswerAnalysisType =
  typeof EvaluationQuestionAnswerAnalysisType.Type;

export const SearchContactsTimeRangeConditionType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "SearchContactsTimeRangeConditionType",
    }),
  );

export type SearchContactsTimeRangeConditionType =
  typeof SearchContactsTimeRangeConditionType.Type;

export const PostAcceptTimeoutConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DurationInSeconds: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "PostAcceptTimeoutConfig" }),
);

export type PostAcceptTimeoutConfig = typeof PostAcceptTimeoutConfig.Type;

export const AllowedUserAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AllowedUserAction" }),
);

export type AllowedUserAction = typeof AllowedUserAction.Type;

export const MeetingFeatureStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MeetingFeatureStatus" }),
);

export type MeetingFeatureStatus = typeof MeetingFeatureStatus.Type;

export const Range = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MinProficiencyLevel: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(5).annotate({
            expected: "a value less than or equal to 5",
          }),
        ),
      ),
    ),
    MaxProficiencyLevel: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(5).annotate({
            expected: "a value less than or equal to 5",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "Range" }),
);

export type Range = typeof Range.Type;

export const ParticipantTimerAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ParticipantTimerAction" }),
);

export type ParticipantTimerAction = typeof ParticipantTimerAction.Type;

export const AutomaticFailConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TargetSection: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AutomaticFailConfiguration" }),
);

export type AutomaticFailConfiguration = typeof AutomaticFailConfiguration.Type;

export const QuestionOptionPointsConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PointValue: Schema_Number.annotate({ default: 0 }).check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
      IsBonus: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }).annotate({ identifier: "QuestionOptionPointsConfiguration" }),
  );

export type QuestionOptionPointsConfiguration =
  typeof QuestionOptionPointsConfiguration.Type;

export const EvaluationTranscriptType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EvaluationTranscriptType" }),
);

export type EvaluationTranscriptType = typeof EvaluationTranscriptType.Type;

export const AgentsCriteria = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AgentIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ),
      ),
    ),
  }).annotate({ identifier: "AgentsCriteria" }),
);

export type AgentsCriteria = typeof AgentsCriteria.Type;

export const EvaluationFormItemSourceValuesComparator =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "EvaluationFormItemSourceValuesComparator",
    }),
  );

export type EvaluationFormItemSourceValuesComparator =
  typeof EvaluationFormItemSourceValuesComparator.Type;

export const NumericQuestionPropertyAutomationLabel =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "NumericQuestionPropertyAutomationLabel",
    }),
  );

export type NumericQuestionPropertyAutomationLabel =
  typeof NumericQuestionPropertyAutomationLabel.Type;

export const EvaluationFormQuestionAutomationAnswerSourceType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "EvaluationFormQuestionAutomationAnswerSourceType",
    }),
  );

export type EvaluationFormQuestionAutomationAnswerSourceType =
  typeof EvaluationFormQuestionAutomationAnswerSourceType.Type;

export const SingleSelectQuestionRuleCategoryAutomationCondition =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "SingleSelectQuestionRuleCategoryAutomationCondition",
    }),
  );

export type SingleSelectQuestionRuleCategoryAutomationCondition =
  typeof SingleSelectQuestionRuleCategoryAutomationCondition.Type;

export const MultiSelectQuestionRuleCategoryAutomationCondition =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "MultiSelectQuestionRuleCategoryAutomationCondition",
    }),
  );

export type MultiSelectQuestionRuleCategoryAutomationCondition =
  typeof MultiSelectQuestionRuleCategoryAutomationCondition.Type;

export const EvaluationSuggestedAnswerTranscriptMillisecondOffsets =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BeginOffsetMillis: Schema_Number.annotate({ default: 0 }).check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    }).annotate({
      identifier: "EvaluationSuggestedAnswerTranscriptMillisecondOffsets",
    }),
  );

export type EvaluationSuggestedAnswerTranscriptMillisecondOffsets =
  typeof EvaluationSuggestedAnswerTranscriptMillisecondOffsets.Type;

export const QuestionRuleCategoryAutomationCondition =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "QuestionRuleCategoryAutomationCondition",
    }),
  );

export type QuestionRuleCategoryAutomationCondition =
  typeof QuestionRuleCategoryAutomationCondition.Type;

export const LexBotConfig: Codec<LexBotConfig> = /* @__PURE__ */ suspend(
  (): Codec<LexBotConfig> =>
    Struct({
      LexBot: optionalKey(optionalRestJsonMember(LexBot)),
      LexV2Bot: optionalKey(optionalRestJsonMember(LexV2Bot)),
    }).annotate({ identifier: "LexBotConfig" }),
);

export type LexBotConfig = {
  readonly LexBot?: LexBot;
  readonly LexV2Bot?: LexV2Bot;
};

export const DefaultVocabulary: Codec<DefaultVocabulary> =
  /* @__PURE__ */ suspend(
    (): Codec<DefaultVocabulary> =>
      Struct({
        InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
        LanguageCode: VocabularyLanguageCode,
        VocabularyId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
        VocabularyName: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(140),
          schemaPattern_23,
        ),
      }).annotate({ identifier: "DefaultVocabulary" }),
  );

export type DefaultVocabulary = {
  readonly InstanceId: typeof Schema_String.Type;
  readonly LanguageCode: VocabularyLanguageCode;
  readonly VocabularyId: typeof Schema_String.Type;
  readonly VocabularyName: typeof Schema_String.Type;
};

export const EmailAddressMetadata: Codec<EmailAddressMetadata> =
  /* @__PURE__ */ suspend(
    (): Codec<EmailAddressMetadata> =>
      Struct({
        EmailAddressId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
          ),
        ),
        EmailAddressArn: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
          ),
        ),
        EmailAddress: optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }).check(
              isMinLength(1),
              isMaxCodePoints(255),
              schemaPattern_15,
            ),
          ),
        ),
        Description: optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }).check(
              isMinCodePoints(0),
              isMaxCodePoints(4096),
            ),
          ),
        ),
        DisplayName: optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }).check(
              isMinCodePoints(0),
              isMaxCodePoints(256),
            ),
          ),
        ),
        AliasConfigurations: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AliasConfiguration).check(
              isMinLength(0),
              isMaxLength(1),
            ),
          ),
        ),
      }).annotate({ identifier: "EmailAddressMetadata" }),
  );

export type EmailAddressMetadata = {
  readonly EmailAddressId?: typeof Schema_String.Type;
  readonly EmailAddressArn?: typeof Schema_String.Type;
  readonly EmailAddress?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly DisplayName?: typeof Schema_String.Type;
  readonly AliasConfigurations?: ReadonlyArray<AliasConfiguration>;
};

export const FlowAssociationSummary: Codec<FlowAssociationSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<FlowAssociationSummary> =>
      Struct({
        ResourceId: optionalKey(optionalRestJsonMember(Schema_String)),
        FlowId: optionalKey(optionalRestJsonMember(Schema_String)),
        ResourceType: optionalKey(
          optionalRestJsonMember(ListFlowAssociationResourceType),
        ),
      }).annotate({ identifier: "FlowAssociationSummary" }),
  );

export type FlowAssociationSummary = {
  readonly ResourceId?: typeof Schema_String.Type;
  readonly FlowId?: typeof Schema_String.Type;
  readonly ResourceType?: ListFlowAssociationResourceType;
};

export const Prompt: Codec<Prompt> = /* @__PURE__ */ suspend(
  (): Codec<Prompt> =>
    Struct({
      PromptARN: optionalKey(optionalRestJsonMember(Schema_String)),
      PromptId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(127)),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(250)),
        ),
      ),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
      LastModifiedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedRegion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
    }).annotate({ identifier: "Prompt" }),
);

export type Prompt = {
  readonly PromptARN?: typeof Schema_String.Type;
  readonly PromptId?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly Tags?: TagMap;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
  readonly LastModifiedRegion?: typeof Schema_String.Type;
};

export const AuthScope: Codec<AuthScope> = /* @__PURE__ */ suspend(
  (): Codec<AuthScope> =>
    Struct({
      SecurityProfileIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
      EntityType: AuthCodeEntityType,
      EntityId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_7,
          ),
        ),
      ),
      DomainName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_27,
          ),
        ),
      ),
    }).annotate({ identifier: "AuthScope" }),
);

export type AuthScope = {
  readonly SecurityProfileIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly EntityType: AuthCodeEntityType;
  readonly EntityId?: typeof Schema_String.Type;
  readonly DomainName?: typeof Schema_String.Type;
};

export const TemplateAttributes: Codec<TemplateAttributes> =
  /* @__PURE__ */ suspend(
    (): Codec<TemplateAttributes> =>
      Struct({
        CustomAttributes: optionalKey(optionalRestJsonMember(Attributes)),
        CustomerProfileAttributes: optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
      }).annotate({ identifier: "TemplateAttributes" }),
  );

export type TemplateAttributes = {
  readonly CustomAttributes?: Attributes;
  readonly CustomerProfileAttributes?: typeof Schema_String.Type;
};

export const AutoAcceptConfig: Codec<AutoAcceptConfig> =
  /* @__PURE__ */ suspend(
    (): Codec<AutoAcceptConfig> =>
      Struct({
        Channel: Channel,
        AutoAccept: Schema_Boolean.annotate({ default: false }),
        AgentFirstCallbackAutoAccept: optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
      }).annotate({ identifier: "AutoAcceptConfig" }),
  );

export type AutoAcceptConfig = {
  readonly Channel: Channel;
  readonly AutoAccept: typeof Schema_Boolean.Type;
  readonly AgentFirstCallbackAutoAccept?: typeof Schema_Boolean.Type;
};

export const PersistentConnectionConfig: Codec<PersistentConnectionConfig> =
  /* @__PURE__ */ suspend(
    (): Codec<PersistentConnectionConfig> =>
      Struct({
        Channel: Channel,
        PersistentConnection: Schema_Boolean,
      }).annotate({ identifier: "PersistentConnectionConfig" }),
  );

export type PersistentConnectionConfig = {
  readonly Channel: Channel;
  readonly PersistentConnection: typeof Schema_Boolean.Type;
};

export const RoutingProfileQueueReference: Codec<RoutingProfileQueueReference> =
  /* @__PURE__ */ suspend(
    (): Codec<RoutingProfileQueueReference> =>
      Struct({
        QueueId: Schema_String,
        Channel: Channel,
      }).annotate({ identifier: "RoutingProfileQueueReference" }),
  );

export type RoutingProfileQueueReference = {
  readonly QueueId: typeof Schema_String.Type;
  readonly Channel: Channel;
};

export const Filters: Codec<Filters> = /* @__PURE__ */ suspend(
  (): Codec<Filters> =>
    Struct({
      Queues: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(100)),
        ),
      ),
      Channels: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Channel).check(isMinLength(0), isMaxLength(4)),
        ),
      ),
      RoutingProfiles: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(100)),
        ),
      ),
      RoutingStepExpressions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(3000)),
          ).check(isMinLength(0), isMaxLength(50)),
        ),
      ),
      AgentStatuses: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      Subtypes: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
          ).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
      ValidationTestTypes: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
    }).annotate({ identifier: "Filters" }),
);

export type Filters = {
  readonly Queues?: ReadonlyArray<typeof Schema_String.Type>;
  readonly Channels?: ReadonlyArray<Channel>;
  readonly RoutingProfiles?: ReadonlyArray<typeof Schema_String.Type>;
  readonly RoutingStepExpressions?: ReadonlyArray<typeof Schema_String.Type>;
  readonly AgentStatuses?: ReadonlyArray<typeof Schema_String.Type>;
  readonly Subtypes?: ReadonlyArray<typeof Schema_String.Type>;
  readonly ValidationTestTypes?: ReadonlyArray<typeof Schema_String.Type>;
};

export const RoutingProfileManualAssignmentQueueConfigSummary: Codec<RoutingProfileManualAssignmentQueueConfigSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<RoutingProfileManualAssignmentQueueConfigSummary> =>
      Struct({
        QueueId: Schema_String,
        QueueArn: Schema_String,
        QueueName: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        Channel: Channel,
      }).annotate({
        identifier: "RoutingProfileManualAssignmentQueueConfigSummary",
      }),
  );

export type RoutingProfileManualAssignmentQueueConfigSummary = {
  readonly QueueId: typeof Schema_String.Type;
  readonly QueueArn: typeof Schema_String.Type;
  readonly QueueName: typeof Schema_String.Type;
  readonly Channel: Channel;
};

export const RoutingProfileQueueConfigSummary: Codec<RoutingProfileQueueConfigSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<RoutingProfileQueueConfigSummary> =>
      Struct({
        QueueId: Schema_String,
        QueueArn: Schema_String,
        QueueName: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        Priority: Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(99).annotate({
            expected: "a value less than or equal to 99",
          }),
        ),
        Delay: Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(9999).annotate({
            expected: "a value less than or equal to 9999",
          }),
        ),
        Channel: Channel,
      }).annotate({ identifier: "RoutingProfileQueueConfigSummary" }),
  );

export type RoutingProfileQueueConfigSummary = {
  readonly QueueId: typeof Schema_String.Type;
  readonly QueueArn: typeof Schema_String.Type;
  readonly QueueName: typeof Schema_String.Type;
  readonly Priority: typeof Schema_Number.Type;
  readonly Delay: typeof Schema_Number.Type;
  readonly Channel: Channel;
};

export const AssociatedContactSummary: Codec<AssociatedContactSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<AssociatedContactSummary> =>
      Struct({
        ContactId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
          ),
        ),
        ContactArn: optionalKey(optionalRestJsonMember(Schema_String)),
        InitiationTimestamp: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        DisconnectTimestamp: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        InitialContactId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
          ),
        ),
        PreviousContactId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
          ),
        ),
        RelatedContactId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
          ),
        ),
        InitiationMethod: optionalKey(
          optionalRestJsonMember(ContactInitiationMethod),
        ),
        Channel: optionalKey(optionalRestJsonMember(Channel)),
      }).annotate({ identifier: "AssociatedContactSummary" }),
  );

export type AssociatedContactSummary = {
  readonly ContactId?: typeof Schema_String.Type;
  readonly ContactArn?: typeof Schema_String.Type;
  readonly InitiationTimestamp?: typeof Schema_Number.Type;
  readonly DisconnectTimestamp?: typeof Schema_Number.Type;
  readonly InitialContactId?: typeof Schema_String.Type;
  readonly PreviousContactId?: typeof Schema_String.Type;
  readonly RelatedContactId?: typeof Schema_String.Type;
  readonly InitiationMethod?: ContactInitiationMethod;
  readonly Channel?: Channel;
};

export const ContactFlowTypeCondition: Codec<ContactFlowTypeCondition> =
  /* @__PURE__ */ suspend(
    (): Codec<ContactFlowTypeCondition> =>
      Struct({
        ContactFlowType: optionalKey(optionalRestJsonMember(ContactFlowType)),
      }).annotate({ identifier: "ContactFlowTypeCondition" }),
  );

export type ContactFlowTypeCondition = {
  readonly ContactFlowType?: ContactFlowType;
};

export const DataTable: Codec<DataTable> = /* @__PURE__ */ suspend(
  (): Codec<DataTable> =>
    Struct({
      Name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(127),
        schemaPattern_13,
      ),
      Id: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      Arn: Schema_String,
      TimeZone: Schema_String,
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(250),
            schemaPattern_14,
          ),
        ),
      ),
      ValueLockLevel: optionalKey(optionalRestJsonMember(DataTableLockLevel)),
      LockVersion: optionalKey(optionalRestJsonMember(DataTableLockVersion)),
      Version: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(128)),
        ),
      ),
      VersionDescription: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(250),
            schemaPattern_14,
          ),
        ),
      ),
      Status: optionalKey(optionalRestJsonMember(DataTableStatus)),
      CreatedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      LastModifiedRegion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }).annotate({ identifier: "DataTable" }),
);

export type DataTable = {
  readonly Name: typeof Schema_String.Type;
  readonly Id: typeof Schema_String.Type;
  readonly Arn: typeof Schema_String.Type;
  readonly TimeZone: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly ValueLockLevel?: DataTableLockLevel;
  readonly LockVersion?: DataTableLockVersion;
  readonly Version?: typeof Schema_String.Type;
  readonly VersionDescription?: typeof Schema_String.Type;
  readonly Status?: DataTableStatus;
  readonly CreatedTime?: typeof Schema_Number.Type;
  readonly LastModifiedTime: typeof Schema_Number.Type;
  readonly LastModifiedRegion?: typeof Schema_String.Type;
  readonly Tags?: TagMap;
};

export const IntegrationAssociationSummary: Codec<IntegrationAssociationSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<IntegrationAssociationSummary> =>
      Struct({
        IntegrationAssociationId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
          ),
        ),
        IntegrationAssociationArn: optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        InstanceId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
          ),
        ),
        IntegrationType: optionalKey(optionalRestJsonMember(IntegrationType)),
        IntegrationArn: optionalKey(optionalRestJsonMember(Schema_String)),
        SourceApplicationUrl: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
          ),
        ),
        SourceApplicationName: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(100),
              schemaPattern_21,
            ),
          ),
        ),
        SourceType: optionalKey(optionalRestJsonMember(SourceType)),
        LastModifiedTime: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LastModifiedRegion: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
        ),
      }).annotate({ identifier: "IntegrationAssociationSummary" }),
  );

export type IntegrationAssociationSummary = {
  readonly IntegrationAssociationId?: typeof Schema_String.Type;
  readonly IntegrationAssociationArn?: typeof Schema_String.Type;
  readonly InstanceId?: typeof Schema_String.Type;
  readonly IntegrationType?: IntegrationType;
  readonly IntegrationArn?: typeof Schema_String.Type;
  readonly SourceApplicationUrl?: typeof Schema_String.Type;
  readonly SourceApplicationName?: typeof Schema_String.Type;
  readonly SourceType?: SourceType;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
  readonly LastModifiedRegion?: typeof Schema_String.Type;
};

export const PersistentChat: Codec<PersistentChat> = /* @__PURE__ */ suspend(
  (): Codec<PersistentChat> =>
    Struct({
      RehydrationType: optionalKey(optionalRestJsonMember(RehydrationType)),
      SourceContactId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
    }).annotate({ identifier: "PersistentChat" }),
);

export type PersistentChat = {
  readonly RehydrationType?: RehydrationType;
  readonly SourceContactId?: typeof Schema_String.Type;
};

export const TaskTemplateMetadata: Codec<TaskTemplateMetadata> =
  /* @__PURE__ */ suspend(
    (): Codec<TaskTemplateMetadata> =>
      Struct({
        Id: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
          ),
        ),
        Arn: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
          ),
        ),
        Name: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
          ),
        ),
        Description: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
          ),
        ),
        Status: optionalKey(optionalRestJsonMember(TaskTemplateStatus)),
        LastModifiedTime: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        CreatedTime: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
      }).annotate({ identifier: "TaskTemplateMetadata" }),
  );

export type TaskTemplateMetadata = {
  readonly Id?: typeof Schema_String.Type;
  readonly Arn?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly Status?: TaskTemplateStatus;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
  readonly CreatedTime?: typeof Schema_Number.Type;
};

export const TestCaseSummary: Codec<TestCaseSummary> = /* @__PURE__ */ suspend(
  (): Codec<TestCaseSummary> =>
    Struct({
      Id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      Name: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMinLength(1))),
      ),
      Status: optionalKey(optionalRestJsonMember(TestCaseStatus)),
      LastModifiedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedRegion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
    }).annotate({ identifier: "TestCaseSummary" }),
);

export type TestCaseSummary = {
  readonly Id?: typeof Schema_String.Type;
  readonly Arn?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Status?: TestCaseStatus;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
  readonly LastModifiedRegion?: typeof Schema_String.Type;
};

export const UseCase: Codec<UseCase> = /* @__PURE__ */ suspend(
  (): Codec<UseCase> =>
    Struct({
      UseCaseId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
        ),
      ),
      UseCaseArn: optionalKey(optionalRestJsonMember(Schema_String)),
      UseCaseType: optionalKey(optionalRestJsonMember(UseCaseType)),
    }).annotate({ identifier: "UseCase" }),
);

export type UseCase = {
  readonly UseCaseId?: typeof Schema_String.Type;
  readonly UseCaseArn?: typeof Schema_String.Type;
  readonly UseCaseType?: UseCaseType;
};

export const Vocabulary: Codec<Vocabulary> = /* @__PURE__ */ suspend(
  (): Codec<Vocabulary> =>
    Struct({
      Name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(140),
        schemaPattern_23,
      ),
      Id: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      Arn: Schema_String,
      LanguageCode: VocabularyLanguageCode,
      State: VocabularyState,
      LastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      FailureReason: optionalKey(optionalRestJsonMember(Schema_String)),
      Content: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(60000)),
        ),
      ),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }).annotate({ identifier: "Vocabulary" }),
);

export type Vocabulary = {
  readonly Name: typeof Schema_String.Type;
  readonly Id: typeof Schema_String.Type;
  readonly Arn: typeof Schema_String.Type;
  readonly LanguageCode: VocabularyLanguageCode;
  readonly State: VocabularyState;
  readonly LastModifiedTime: typeof Schema_Number.Type;
  readonly FailureReason?: typeof Schema_String.Type;
  readonly Content?: typeof Schema_String.Type;
  readonly Tags?: TagMap;
};

export const VocabularySummary: Codec<VocabularySummary> =
  /* @__PURE__ */ suspend(
    (): Codec<VocabularySummary> =>
      Struct({
        Name: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(140),
          schemaPattern_23,
        ),
        Id: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
        Arn: Schema_String,
        LanguageCode: VocabularyLanguageCode,
        State: VocabularyState,
        LastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        FailureReason: optionalKey(optionalRestJsonMember(Schema_String)),
      }).annotate({ identifier: "VocabularySummary" }),
  );

export type VocabularySummary = {
  readonly Name: typeof Schema_String.Type;
  readonly Id: typeof Schema_String.Type;
  readonly Arn: typeof Schema_String.Type;
  readonly LanguageCode: VocabularyLanguageCode;
  readonly State: VocabularyState;
  readonly LastModifiedTime: typeof Schema_Number.Type;
  readonly FailureReason?: typeof Schema_String.Type;
};

export const MediaItem: Codec<MediaItem> = /* @__PURE__ */ suspend(
  (): Codec<MediaItem> =>
    Struct({
      Type: optionalKey(optionalRestJsonMember(MediaType)),
      Source: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(533333),
            schemaPattern_36,
          ),
        ),
      ),
    }).annotate({ identifier: "MediaItem" }),
);

export type MediaItem = {
  readonly Type?: MediaType;
  readonly Source?: typeof Schema_String.Type;
};

export const Attribute: Codec<Attribute> = /* @__PURE__ */ suspend(
  (): Codec<Attribute> =>
    Struct({
      AttributeType: optionalKey(optionalRestJsonMember(InstanceAttributeType)),
      Value: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
        ),
      ),
    }).annotate({ identifier: "Attribute" }),
);

export type Attribute = {
  readonly AttributeType?: InstanceAttributeType;
  readonly Value?: typeof Schema_String.Type;
};

export const AttachedFile: Codec<AttachedFile> = /* @__PURE__ */ suspend(
  (): Codec<AttachedFile> =>
    Struct({
      CreationTime: Schema_String,
      FileArn: Schema_String,
      FileId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      FileName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_41,
      ),
      FileSizeInBytes: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
      FileStatus: FileStatusType,
      CreatedBy: optionalKey(optionalRestJsonMember(CreatedByInfo)),
      FileUseCaseType: optionalKey(optionalRestJsonMember(FileUseCaseType)),
      AssociatedResourceArn: optionalKey(optionalRestJsonMember(Schema_String)),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }).annotate({ identifier: "AttachedFile" }),
);

export type AttachedFile = {
  readonly CreationTime: typeof Schema_String.Type;
  readonly FileArn: typeof Schema_String.Type;
  readonly FileId: typeof Schema_String.Type;
  readonly FileName: typeof Schema_String.Type;
  readonly FileSizeInBytes: typeof Schema_Number.Type;
  readonly FileStatus: FileStatusType;
  readonly CreatedBy?: CreatedByInfo;
  readonly FileUseCaseType?: FileUseCaseType;
  readonly AssociatedResourceArn?: typeof Schema_String.Type;
  readonly Tags?: TagMap;
};

export const TestCaseExecution: Codec<TestCaseExecution> =
  /* @__PURE__ */ suspend(
    (): Codec<TestCaseExecution> =>
      Struct({
        StartTime: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        EndTime: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        TestCaseExecutionId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
          ),
        ),
        TestCaseId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
          ),
        ),
        TestCaseExecutionStatus: optionalKey(
          optionalRestJsonMember(TestCaseExecutionStatus),
        ),
        Tags: optionalKey(optionalRestJsonMember(TagMap)),
      }).annotate({ identifier: "TestCaseExecution" }),
  );

export type TestCaseExecution = {
  readonly StartTime?: typeof Schema_Number.Type;
  readonly EndTime?: typeof Schema_Number.Type;
  readonly TestCaseExecutionId?: typeof Schema_String.Type;
  readonly TestCaseId?: typeof Schema_String.Type;
  readonly TestCaseExecutionStatus?: TestCaseExecutionStatus;
  readonly Tags?: TagMap;
};

export const AgentStatus: Codec<AgentStatus> = /* @__PURE__ */ suspend(
  (): Codec<AgentStatus> =>
    Struct({
      AgentStatusARN: optionalKey(optionalRestJsonMember(Schema_String)),
      AgentStatusId: optionalKey(optionalRestJsonMember(Schema_String)),
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(127)),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(250)),
        ),
      ),
      Type: optionalKey(optionalRestJsonMember(AgentStatusType)),
      DisplayOrder: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(50).annotate({
              expected: "a value less than or equal to 50",
            }),
          ),
        ),
      ),
      State: optionalKey(optionalRestJsonMember(AgentStatusState)),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
      LastModifiedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedRegion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
    }).annotate({ identifier: "AgentStatus" }),
);

export type AgentStatus = {
  readonly AgentStatusARN?: typeof Schema_String.Type;
  readonly AgentStatusId?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly Type?: AgentStatusType;
  readonly DisplayOrder?: typeof Schema_Number.Type;
  readonly State?: AgentStatusState;
  readonly Tags?: TagMap;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
  readonly LastModifiedRegion?: typeof Schema_String.Type;
};

export const AgentStatusSummary: Codec<AgentStatusSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<AgentStatusSummary> =>
      Struct({
        Id: optionalKey(optionalRestJsonMember(Schema_String)),
        Arn: optionalKey(optionalRestJsonMember(Schema_String)),
        Name: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(127)),
          ),
        ),
        Type: optionalKey(optionalRestJsonMember(AgentStatusType)),
        LastModifiedTime: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LastModifiedRegion: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
        ),
      }).annotate({ identifier: "AgentStatusSummary" }),
  );

export type AgentStatusSummary = {
  readonly Id?: typeof Schema_String.Type;
  readonly Arn?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Type?: AgentStatusType;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
  readonly LastModifiedRegion?: typeof Schema_String.Type;
};

export const AnalyticsDashboardSummary: Codec<AnalyticsDashboardSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<AnalyticsDashboardSummary> =>
      Struct({
        Arn: Schema_String,
        Id: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(150),
          schemaPattern_6,
        ),
        Name: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        Status: AnalyticsDashboardStatus,
        Type: AnalyticsDashboardType,
        LastModifiedRegion: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
        ),
        LastModifiedTime: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
      }).annotate({ identifier: "AnalyticsDashboardSummary" }),
  );

export type AnalyticsDashboardSummary = {
  readonly Arn: typeof Schema_String.Type;
  readonly Id: typeof Schema_String.Type;
  readonly Name: typeof Schema_String.Type;
  readonly Status: AnalyticsDashboardStatus;
  readonly Type: AnalyticsDashboardType;
  readonly LastModifiedRegion?: typeof Schema_String.Type;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
};

export const AnalyticsWidgetSummary: Codec<AnalyticsWidgetSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<AnalyticsWidgetSummary> =>
      Struct({
        Arn: Schema_String,
        Id: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(150),
          schemaPattern_6,
        ),
        Name: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        Status: AnalyticsWidgetStatus,
        Type: AnalyticsWidgetType,
        LastModifiedRegion: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
        ),
        LastModifiedTime: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
      }).annotate({ identifier: "AnalyticsWidgetSummary" }),
  );

export type AnalyticsWidgetSummary = {
  readonly Arn: typeof Schema_String.Type;
  readonly Id: typeof Schema_String.Type;
  readonly Name: typeof Schema_String.Type;
  readonly Status: AnalyticsWidgetStatus;
  readonly Type: AnalyticsWidgetType;
  readonly LastModifiedRegion?: typeof Schema_String.Type;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
};

export const ContactFlowModuleSummary: Codec<ContactFlowModuleSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<ContactFlowModuleSummary> =>
      Struct({
        Id: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
          ),
        ),
        Arn: optionalKey(optionalRestJsonMember(Schema_String)),
        Name: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(127),
              schemaPattern_10,
            ),
          ),
        ),
        State: optionalKey(optionalRestJsonMember(ContactFlowModuleState)),
      }).annotate({ identifier: "ContactFlowModuleSummary" }),
  );

export type ContactFlowModuleSummary = {
  readonly Id?: typeof Schema_String.Type;
  readonly Arn?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly State?: ContactFlowModuleState;
};

export const MetricSummary: Codec<MetricSummary> = /* @__PURE__ */ suspend(
  (): Codec<MetricSummary> =>
    Struct({
      Arn: Schema_String,
      Id: Schema_String.check(isMinLength(1), isMaxCodePoints(150)),
      Name: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      Status: MetricStatus,
      Type: MetricType,
      LastModifiedRegion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
      LastModifiedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "MetricSummary" }),
);

export type MetricSummary = {
  readonly Arn: typeof Schema_String.Type;
  readonly Id: typeof Schema_String.Type;
  readonly Name: typeof Schema_String.Type;
  readonly Status: MetricStatus;
  readonly Type: MetricType;
  readonly LastModifiedRegion?: typeof Schema_String.Type;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
};

export const PhoneNumberSummary: Codec<PhoneNumberSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<PhoneNumberSummary> =>
      Struct({
        Id: optionalKey(optionalRestJsonMember(Schema_String)),
        Arn: optionalKey(optionalRestJsonMember(Schema_String)),
        PhoneNumber: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
        ),
        PhoneNumberType: optionalKey(optionalRestJsonMember(PhoneNumberType)),
        PhoneNumberCountryCode: optionalKey(
          optionalRestJsonMember(PhoneNumberCountryCode),
        ),
      }).annotate({ identifier: "PhoneNumberSummary" }),
  );

export type PhoneNumberSummary = {
  readonly Id?: typeof Schema_String.Type;
  readonly Arn?: typeof Schema_String.Type;
  readonly PhoneNumber?: typeof Schema_String.Type;
  readonly PhoneNumberType?: PhoneNumberType;
  readonly PhoneNumberCountryCode?: PhoneNumberCountryCode;
};

export const ListPhoneNumbersSummary: Codec<ListPhoneNumbersSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<ListPhoneNumbersSummary> =>
      Struct({
        PhoneNumberId: optionalKey(optionalRestJsonMember(Schema_String)),
        PhoneNumberArn: optionalKey(optionalRestJsonMember(Schema_String)),
        PhoneNumber: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
        ),
        PhoneNumberCountryCode: optionalKey(
          optionalRestJsonMember(PhoneNumberCountryCode),
        ),
        PhoneNumberType: optionalKey(optionalRestJsonMember(PhoneNumberType)),
        TargetArn: optionalKey(optionalRestJsonMember(Schema_String)),
        InstanceId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
          ),
        ),
        PhoneNumberDescription: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(500),
              schemaPattern_3,
            ),
          ),
        ),
        SourcePhoneNumberArn: optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
      }).annotate({ identifier: "ListPhoneNumbersSummary" }),
  );

export type ListPhoneNumbersSummary = {
  readonly PhoneNumberId?: typeof Schema_String.Type;
  readonly PhoneNumberArn?: typeof Schema_String.Type;
  readonly PhoneNumber?: typeof Schema_String.Type;
  readonly PhoneNumberCountryCode?: PhoneNumberCountryCode;
  readonly PhoneNumberType?: PhoneNumberType;
  readonly TargetArn?: typeof Schema_String.Type;
  readonly InstanceId?: typeof Schema_String.Type;
  readonly PhoneNumberDescription?: typeof Schema_String.Type;
  readonly SourcePhoneNumberArn?: typeof Schema_String.Type;
};

export const AvailableNumberSummary: Codec<AvailableNumberSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<AvailableNumberSummary> =>
      Struct({
        PhoneNumber: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
        ),
        PhoneNumberCountryCode: optionalKey(
          optionalRestJsonMember(PhoneNumberCountryCode),
        ),
        PhoneNumberType: optionalKey(optionalRestJsonMember(PhoneNumberType)),
      }).annotate({ identifier: "AvailableNumberSummary" }),
  );

export type AvailableNumberSummary = {
  readonly PhoneNumber?: typeof Schema_String.Type;
  readonly PhoneNumberCountryCode?: PhoneNumberCountryCode;
  readonly PhoneNumberType?: PhoneNumberType;
};

export const QueueSummary: Codec<QueueSummary> = /* @__PURE__ */ suspend(
  (): Codec<QueueSummary> =>
    Struct({
      Id: optionalKey(optionalRestJsonMember(Schema_String)),
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      QueueType: optionalKey(optionalRestJsonMember(QueueType)),
      LastModifiedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedRegion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
    }).annotate({ identifier: "QueueSummary" }),
);

export type QueueSummary = {
  readonly Id?: typeof Schema_String.Type;
  readonly Arn?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly QueueType?: QueueType;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
  readonly LastModifiedRegion?: typeof Schema_String.Type;
};

export const QuickConnectSummary: Codec<QuickConnectSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<QuickConnectSummary> =>
      Struct({
        Id: optionalKey(optionalRestJsonMember(Schema_String)),
        Arn: optionalKey(optionalRestJsonMember(Schema_String)),
        Name: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(127)),
          ),
        ),
        QuickConnectType: optionalKey(optionalRestJsonMember(QuickConnectType)),
        LastModifiedTime: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LastModifiedRegion: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
        ),
      }).annotate({ identifier: "QuickConnectSummary" }),
  );

export type QuickConnectSummary = {
  readonly Id?: typeof Schema_String.Type;
  readonly Arn?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly QuickConnectType?: QuickConnectType;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
  readonly LastModifiedRegion?: typeof Schema_String.Type;
};

export const QuickConnectContactData: Codec<QuickConnectContactData> =
  /* @__PURE__ */ suspend(
    (): Codec<QuickConnectContactData> =>
      Struct({
        ContactId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
          ),
        ),
        InitiationTimestamp: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        QuickConnectId: optionalKey(optionalRestJsonMember(Schema_String)),
        QuickConnectName: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(127)),
          ),
        ),
        QuickConnectType: optionalKey(optionalRestJsonMember(QuickConnectType)),
      }).annotate({ identifier: "QuickConnectContactData" }),
  );

export type QuickConnectContactData = {
  readonly ContactId?: typeof Schema_String.Type;
  readonly InitiationTimestamp?: typeof Schema_Number.Type;
  readonly QuickConnectId?: typeof Schema_String.Type;
  readonly QuickConnectName?: typeof Schema_String.Type;
  readonly QuickConnectType?: QuickConnectType;
};

export const RuleTriggerEventSource: Codec<RuleTriggerEventSource> =
  /* @__PURE__ */ suspend(
    (): Codec<RuleTriggerEventSource> =>
      Struct({
        EventSourceName: EventSourceName,
        IntegrationAssociationId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
          ),
        ),
      }).annotate({ identifier: "RuleTriggerEventSource" }),
  );

export type RuleTriggerEventSource = {
  readonly EventSourceName: EventSourceName;
  readonly IntegrationAssociationId?: typeof Schema_String.Type;
};

export const HierarchyPath: Codec<HierarchyPath> = /* @__PURE__ */ suspend(
  (): Codec<HierarchyPath> =>
    Struct({
      LevelOne: optionalKey(optionalRestJsonMember(HierarchyGroupSummary)),
      LevelTwo: optionalKey(optionalRestJsonMember(HierarchyGroupSummary)),
      LevelThree: optionalKey(optionalRestJsonMember(HierarchyGroupSummary)),
      LevelFour: optionalKey(optionalRestJsonMember(HierarchyGroupSummary)),
      LevelFive: optionalKey(optionalRestJsonMember(HierarchyGroupSummary)),
    }).annotate({ identifier: "HierarchyPath" }),
);

export type HierarchyPath = {
  readonly LevelOne?: HierarchyGroupSummary;
  readonly LevelTwo?: HierarchyGroupSummary;
  readonly LevelThree?: HierarchyGroupSummary;
  readonly LevelFour?: HierarchyGroupSummary;
  readonly LevelFive?: HierarchyGroupSummary;
};

export const ViewVersionSummary: Codec<ViewVersionSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<ViewVersionSummary> =>
      Struct({
        Id: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(500),
              schemaPattern_34,
            ),
          ),
        ),
        Arn: optionalKey(optionalRestJsonMember(Schema_String)),
        Description: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(4096),
              schemaPattern_32,
            ),
          ),
        ),
        Name: optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }).check(
              isMinLength(1),
              isMaxCodePoints(255),
              schemaPattern_33,
            ),
          ),
        ),
        Type: optionalKey(optionalRestJsonMember(ViewType)),
        Version: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
          ),
        ),
        VersionDescription: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(4096),
              schemaPattern_32,
            ),
          ),
        ),
      }).annotate({ identifier: "ViewVersionSummary" }),
  );

export type ViewVersionSummary = {
  readonly Id?: typeof Schema_String.Type;
  readonly Arn?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Type?: ViewType;
  readonly Version?: typeof Schema_Number.Type;
  readonly VersionDescription?: typeof Schema_String.Type;
};

export const ViewSummary: Codec<ViewSummary> = /* @__PURE__ */ suspend(
  (): Codec<ViewSummary> =>
    Struct({
      Id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(500),
            schemaPattern_34,
          ),
        ),
      ),
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_33,
          ),
        ),
      ),
      Type: optionalKey(optionalRestJsonMember(ViewType)),
      Status: optionalKey(optionalRestJsonMember(ViewStatus)),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(4096),
            schemaPattern_32,
          ),
        ),
      ),
    }).annotate({ identifier: "ViewSummary" }),
);

export type ViewSummary = {
  readonly Id?: typeof Schema_String.Type;
  readonly Arn?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Type?: ViewType;
  readonly Status?: ViewStatus;
  readonly Description?: typeof Schema_String.Type;
};

export const OutboundAdditionalRecipients: Codec<OutboundAdditionalRecipients> =
  /* @__PURE__ */ suspend(
    (): Codec<OutboundAdditionalRecipients> =>
      Struct({
        CcEmailAddresses: optionalKey(
          optionalRestJsonMember(
            Schema_Array(EmailAddressInfo).check(
              isMinLength(1),
              isMaxLength(50),
            ),
          ),
        ),
      }).annotate({ identifier: "OutboundAdditionalRecipients" }),
  );

export type OutboundAdditionalRecipients = {
  readonly CcEmailAddresses?: ReadonlyArray<EmailAddressInfo>;
};

export const InboundAdditionalRecipients: Codec<InboundAdditionalRecipients> =
  /* @__PURE__ */ suspend(
    (): Codec<InboundAdditionalRecipients> =>
      Struct({
        ToAddresses: optionalKey(
          optionalRestJsonMember(
            Schema_Array(EmailAddressInfo).check(
              isMinLength(1),
              isMaxLength(50),
            ),
          ),
        ),
        CcAddresses: optionalKey(
          optionalRestJsonMember(
            Schema_Array(EmailAddressInfo).check(
              isMinLength(1),
              isMaxLength(50),
            ),
          ),
        ),
      }).annotate({ identifier: "InboundAdditionalRecipients" }),
  );

export type InboundAdditionalRecipients = {
  readonly ToAddresses?: ReadonlyArray<EmailAddressInfo>;
  readonly CcAddresses?: ReadonlyArray<EmailAddressInfo>;
};

export const NullableAdditionalRecipients: Codec<NullableAdditionalRecipients> =
  /* @__PURE__ */ suspend(
    (): Codec<NullableAdditionalRecipients> =>
      Struct({
        CcEmailAddresses: optionalKey(
          optionalRestJsonMember(
            Schema_Array(EmailAddressInfo).check(
              isMinLength(0),
              isMaxLength(50),
            ),
          ),
        ),
      }).annotate({ identifier: "NullableAdditionalRecipients" }),
  );

export type NullableAdditionalRecipients = {
  readonly CcEmailAddresses?: ReadonlyArray<EmailAddressInfo>;
};

export const WebNotificationSource: Codec<WebNotificationSource> =
  /* @__PURE__ */ suspend(
    (): Codec<WebNotificationSource> =>
      Struct({
        SourceCampaign: SourceCampaign,
      }).annotate({ identifier: "WebNotificationSource" }),
  );

export type WebNotificationSource = {
  readonly SourceCampaign: SourceCampaign;
};

export const NewSessionDetails: Codec<NewSessionDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<NewSessionDetails> =>
      Struct({
        SupportedMessagingContentTypes: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
            ),
          ),
        ),
        ParticipantDetails: optionalKey(
          optionalRestJsonMember(ParticipantDetails),
        ),
        Attributes: optionalKey(optionalRestJsonMember(Attributes)),
        StreamingConfiguration: optionalKey(
          optionalRestJsonMember(ChatStreamingConfiguration),
        ),
      }).annotate({ identifier: "NewSessionDetails" }),
  );

export type NewSessionDetails = {
  readonly SupportedMessagingContentTypes?: ReadonlyArray<
    typeof Schema_String.Type
  >;
  readonly ParticipantDetails?: ParticipantDetails;
  readonly Attributes?: Attributes;
  readonly StreamingConfiguration?: ChatStreamingConfiguration;
};

export const ContactFlow: Codec<ContactFlow> = /* @__PURE__ */ suspend(
  (): Codec<ContactFlow> =>
    Struct({
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      Id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
      Name: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMinLength(1))),
      ),
      Type: optionalKey(optionalRestJsonMember(ContactFlowType)),
      State: optionalKey(optionalRestJsonMember(ContactFlowState)),
      Status: optionalKey(optionalRestJsonMember(ContactFlowStatus)),
      Description: optionalKey(optionalRestJsonMember(Schema_String)),
      Content: optionalKey(optionalRestJsonMember(Schema_String)),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
      FlowContentSha256: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_8,
          ),
        ),
      ),
      Version: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      VersionDescription: optionalKey(optionalRestJsonMember(Schema_String)),
      LastModifiedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedRegion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
    }).annotate({ identifier: "ContactFlow" }),
);

export type ContactFlow = {
  readonly Arn?: typeof Schema_String.Type;
  readonly Id?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Type?: ContactFlowType;
  readonly State?: ContactFlowState;
  readonly Status?: ContactFlowStatus;
  readonly Description?: typeof Schema_String.Type;
  readonly Content?: typeof Schema_String.Type;
  readonly Tags?: TagMap;
  readonly FlowContentSha256?: typeof Schema_String.Type;
  readonly Version?: typeof Schema_Number.Type;
  readonly VersionDescription?: typeof Schema_String.Type;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
  readonly LastModifiedRegion?: typeof Schema_String.Type;
};

export const ContactFlowSummary: Codec<ContactFlowSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<ContactFlowSummary> =>
      Struct({
        Id: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
          ),
        ),
        Arn: optionalKey(optionalRestJsonMember(Schema_String)),
        Name: optionalKey(
          optionalRestJsonMember(Schema_String.check(isMinLength(1))),
        ),
        ContactFlowType: optionalKey(optionalRestJsonMember(ContactFlowType)),
        ContactFlowState: optionalKey(optionalRestJsonMember(ContactFlowState)),
        ContactFlowStatus: optionalKey(
          optionalRestJsonMember(ContactFlowStatus),
        ),
      }).annotate({ identifier: "ContactFlowSummary" }),
  );

export type ContactFlowSummary = {
  readonly Id?: typeof Schema_String.Type;
  readonly Arn?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly ContactFlowType?: ContactFlowType;
  readonly ContactFlowState?: ContactFlowState;
  readonly ContactFlowStatus?: ContactFlowStatus;
};

export const DataTableValue: Codec<DataTableValue> = /* @__PURE__ */ suspend(
  (): Codec<DataTableValue> =>
    Struct({
      PrimaryValues: optionalKey(
        optionalRestJsonMember(Schema_Array(PrimaryValue)),
      ),
      AttributeName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(127),
        schemaPattern_13,
      ),
      Value: Schema_String,
      LockVersion: optionalKey(optionalRestJsonMember(DataTableLockVersion)),
      LastModifiedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedRegion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
    }).annotate({ identifier: "DataTableValue" }),
);

export type DataTableValue = {
  readonly PrimaryValues?: ReadonlyArray<PrimaryValue>;
  readonly AttributeName: typeof Schema_String.Type;
  readonly Value: typeof Schema_String.Type;
  readonly LockVersion?: DataTableLockVersion;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
  readonly LastModifiedRegion?: typeof Schema_String.Type;
};

export const BatchCreateDataTableValueSuccessResult: Codec<BatchCreateDataTableValueSuccessResult> =
  /* @__PURE__ */ suspend(
    (): Codec<BatchCreateDataTableValueSuccessResult> =>
      Struct({
        PrimaryValues: Schema_Array(PrimaryValue),
        AttributeName: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_13,
        ),
        RecordId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        LockVersion: DataTableLockVersion,
      }).annotate({ identifier: "BatchCreateDataTableValueSuccessResult" }),
  );

export type BatchCreateDataTableValueSuccessResult = {
  readonly PrimaryValues: ReadonlyArray<PrimaryValue>;
  readonly AttributeName: typeof Schema_String.Type;
  readonly RecordId: typeof Schema_String.Type;
  readonly LockVersion: DataTableLockVersion;
};

export const BatchCreateDataTableValueFailureResult: Codec<BatchCreateDataTableValueFailureResult> =
  /* @__PURE__ */ suspend(
    (): Codec<BatchCreateDataTableValueFailureResult> =>
      Struct({
        PrimaryValues: Schema_Array(PrimaryValue),
        AttributeName: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_13,
        ),
        Message: Schema_String,
      }).annotate({ identifier: "BatchCreateDataTableValueFailureResult" }),
  );

export type BatchCreateDataTableValueFailureResult = {
  readonly PrimaryValues: ReadonlyArray<PrimaryValue>;
  readonly AttributeName: typeof Schema_String.Type;
  readonly Message: typeof Schema_String.Type;
};

export const DataTableDeleteValueIdentifier: Codec<DataTableDeleteValueIdentifier> =
  /* @__PURE__ */ suspend(
    (): Codec<DataTableDeleteValueIdentifier> =>
      Struct({
        PrimaryValues: optionalKey(
          optionalRestJsonMember(Schema_Array(PrimaryValue)),
        ),
        AttributeName: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_13,
        ),
        LockVersion: DataTableLockVersion,
      }).annotate({ identifier: "DataTableDeleteValueIdentifier" }),
  );

export type DataTableDeleteValueIdentifier = {
  readonly PrimaryValues?: ReadonlyArray<PrimaryValue>;
  readonly AttributeName: typeof Schema_String.Type;
  readonly LockVersion: DataTableLockVersion;
};

export const BatchDeleteDataTableValueSuccessResult: Codec<BatchDeleteDataTableValueSuccessResult> =
  /* @__PURE__ */ suspend(
    (): Codec<BatchDeleteDataTableValueSuccessResult> =>
      Struct({
        PrimaryValues: Schema_Array(PrimaryValue),
        AttributeName: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_13,
        ),
        LockVersion: DataTableLockVersion,
      }).annotate({ identifier: "BatchDeleteDataTableValueSuccessResult" }),
  );

export type BatchDeleteDataTableValueSuccessResult = {
  readonly PrimaryValues: ReadonlyArray<PrimaryValue>;
  readonly AttributeName: typeof Schema_String.Type;
  readonly LockVersion: DataTableLockVersion;
};

export const BatchDeleteDataTableValueFailureResult: Codec<BatchDeleteDataTableValueFailureResult> =
  /* @__PURE__ */ suspend(
    (): Codec<BatchDeleteDataTableValueFailureResult> =>
      Struct({
        PrimaryValues: Schema_Array(PrimaryValue),
        AttributeName: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_13,
        ),
        Message: Schema_String,
      }).annotate({ identifier: "BatchDeleteDataTableValueFailureResult" }),
  );

export type BatchDeleteDataTableValueFailureResult = {
  readonly PrimaryValues: ReadonlyArray<PrimaryValue>;
  readonly AttributeName: typeof Schema_String.Type;
  readonly Message: typeof Schema_String.Type;
};

export const DataTableValueIdentifier: Codec<DataTableValueIdentifier> =
  /* @__PURE__ */ suspend(
    (): Codec<DataTableValueIdentifier> =>
      Struct({
        PrimaryValues: optionalKey(
          optionalRestJsonMember(Schema_Array(PrimaryValue)),
        ),
        AttributeName: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_13,
        ),
      }).annotate({ identifier: "DataTableValueIdentifier" }),
  );

export type DataTableValueIdentifier = {
  readonly PrimaryValues?: ReadonlyArray<PrimaryValue>;
  readonly AttributeName: typeof Schema_String.Type;
};

export const BatchDescribeDataTableValueFailureResult: Codec<BatchDescribeDataTableValueFailureResult> =
  /* @__PURE__ */ suspend(
    (): Codec<BatchDescribeDataTableValueFailureResult> =>
      Struct({
        PrimaryValues: Schema_Array(PrimaryValue),
        AttributeName: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_13,
        ),
        Message: Schema_String,
      }).annotate({ identifier: "BatchDescribeDataTableValueFailureResult" }),
  );

export type BatchDescribeDataTableValueFailureResult = {
  readonly PrimaryValues: ReadonlyArray<PrimaryValue>;
  readonly AttributeName: typeof Schema_String.Type;
  readonly Message: typeof Schema_String.Type;
};

export const BatchUpdateDataTableValueSuccessResult: Codec<BatchUpdateDataTableValueSuccessResult> =
  /* @__PURE__ */ suspend(
    (): Codec<BatchUpdateDataTableValueSuccessResult> =>
      Struct({
        PrimaryValues: Schema_Array(PrimaryValue),
        AttributeName: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_13,
        ),
        LockVersion: DataTableLockVersion,
      }).annotate({ identifier: "BatchUpdateDataTableValueSuccessResult" }),
  );

export type BatchUpdateDataTableValueSuccessResult = {
  readonly PrimaryValues: ReadonlyArray<PrimaryValue>;
  readonly AttributeName: typeof Schema_String.Type;
  readonly LockVersion: DataTableLockVersion;
};

export const BatchUpdateDataTableValueFailureResult: Codec<BatchUpdateDataTableValueFailureResult> =
  /* @__PURE__ */ suspend(
    (): Codec<BatchUpdateDataTableValueFailureResult> =>
      Struct({
        PrimaryValues: Schema_Array(PrimaryValue),
        AttributeName: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_13,
        ),
        Message: Schema_String,
      }).annotate({ identifier: "BatchUpdateDataTableValueFailureResult" }),
  );

export type BatchUpdateDataTableValueFailureResult = {
  readonly PrimaryValues: ReadonlyArray<PrimaryValue>;
  readonly AttributeName: typeof Schema_String.Type;
  readonly Message: typeof Schema_String.Type;
};

export const DataTableValueEvaluationSet: Codec<DataTableValueEvaluationSet> =
  /* @__PURE__ */ suspend(
    (): Codec<DataTableValueEvaluationSet> =>
      Struct({
        PrimaryValues: optionalKey(
          optionalRestJsonMember(Schema_Array(PrimaryValue)),
        ),
        AttributeNames: Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(127),
            schemaPattern_13,
          ),
        ),
      }).annotate({ identifier: "DataTableValueEvaluationSet" }),
  );

export type DataTableValueEvaluationSet = {
  readonly PrimaryValues?: ReadonlyArray<PrimaryValue>;
  readonly AttributeNames: ReadonlyArray<typeof Schema_String.Type>;
};

export const DataTableEvaluatedValue: Codec<DataTableEvaluatedValue> =
  /* @__PURE__ */ suspend(
    (): Codec<DataTableEvaluatedValue> =>
      Struct({
        RecordId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        PrimaryValues: Schema_Array(PrimaryValue),
        AttributeName: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_13,
        ),
        ValueType: DataTableAttributeValueType,
        Found: Schema_Boolean.annotate({ default: false }),
        Error: Schema_Boolean.annotate({ default: false }),
        EvaluatedValue: Schema_String,
      }).annotate({ identifier: "DataTableEvaluatedValue" }),
  );

export type DataTableEvaluatedValue = {
  readonly RecordId: typeof Schema_String.Type;
  readonly PrimaryValues: ReadonlyArray<PrimaryValue>;
  readonly AttributeName: typeof Schema_String.Type;
  readonly ValueType: DataTableAttributeValueType;
  readonly Found: typeof Schema_Boolean.Type;
  readonly Error: typeof Schema_Boolean.Type;
  readonly EvaluatedValue: typeof Schema_String.Type;
};

export const Queue: Codec<Queue> = /* @__PURE__ */ suspend(
  (): Codec<Queue> =>
    Struct({
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(127)),
        ),
      ),
      QueueArn: optionalKey(optionalRestJsonMember(Schema_String)),
      QueueId: optionalKey(optionalRestJsonMember(Schema_String)),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(250)),
        ),
      ),
      OutboundCallerConfig: optionalKey(
        optionalRestJsonMember(OutboundCallerConfig),
      ),
      OutboundEmailConfig: optionalKey(
        optionalRestJsonMember(OutboundEmailConfig),
      ),
      HoursOfOperationId: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxContacts: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      Status: optionalKey(optionalRestJsonMember(QueueStatus)),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
      LastModifiedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedRegion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
    }).annotate({ identifier: "Queue" }),
);

export type Queue = {
  readonly Name?: typeof Schema_String.Type;
  readonly QueueArn?: typeof Schema_String.Type;
  readonly QueueId?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly OutboundCallerConfig?: OutboundCallerConfig;
  readonly OutboundEmailConfig?: OutboundEmailConfig;
  readonly HoursOfOperationId?: typeof Schema_String.Type;
  readonly MaxContacts?: typeof Schema_Number.Type;
  readonly Status?: QueueStatus;
  readonly Tags?: TagMap;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
  readonly LastModifiedRegion?: typeof Schema_String.Type;
};

export const WorkspaceSearchSummary: Codec<WorkspaceSearchSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<WorkspaceSearchSummary> =>
      Struct({
        Id: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
          ),
        ),
        Name: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(127),
              schemaPattern_36,
            ),
          ),
        ),
        Visibility: optionalKey(optionalRestJsonMember(Visibility)),
        Description: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(500),
              schemaPattern_37,
            ),
          ),
        ),
        Title: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(127),
              schemaPattern_38,
            ),
          ),
        ),
        Arn: optionalKey(optionalRestJsonMember(Schema_String)),
        CreatedAt: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        Tags: optionalKey(optionalRestJsonMember(TagMap)),
      }).annotate({ identifier: "WorkspaceSearchSummary" }),
  );

export type WorkspaceSearchSummary = {
  readonly Id?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Visibility?: Visibility;
  readonly Description?: typeof Schema_String.Type;
  readonly Title?: typeof Schema_String.Type;
  readonly Arn?: typeof Schema_String.Type;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly Tags?: TagMap;
};

export const InvalidRequestExceptionReason: Codec<InvalidRequestExceptionReason> =
  /* @__PURE__ */ suspend(
    (): Codec<InvalidRequestExceptionReason> =>
      Union(
        [
          Struct({
            AttachedFileInvalidRequestExceptionReason:
              AttachedFileInvalidRequestExceptionReason,
          }).annotate({ title: "AttachedFileInvalidRequestExceptionReason" }),
        ],
        {
          mode: "oneOf",
        },
      ).annotate({ identifier: "InvalidRequestExceptionReason" }),
  );

export type InvalidRequestExceptionReason = {
  readonly AttachedFileInvalidRequestExceptionReason: AttachedFileInvalidRequestExceptionReason;
};

export const ServiceQuotaExceededExceptionReason: Codec<ServiceQuotaExceededExceptionReason> =
  /* @__PURE__ */ suspend(
    (): Codec<ServiceQuotaExceededExceptionReason> =>
      Union(
        [
          Struct({
            AttachedFileServiceQuotaExceededExceptionReason:
              AttachedFileServiceQuotaExceededExceptionReason,
          }).annotate({
            title: "AttachedFileServiceQuotaExceededExceptionReason",
          }),
        ],
        {
          mode: "oneOf",
        },
      ).annotate({ identifier: "ServiceQuotaExceededExceptionReason" }),
  );

export type ServiceQuotaExceededExceptionReason = {
  readonly AttachedFileServiceQuotaExceededExceptionReason: AttachedFileServiceQuotaExceededExceptionReason;
};

export const BatchDescribeDataTableValueSuccessResult: Codec<BatchDescribeDataTableValueSuccessResult> =
  /* @__PURE__ */ suspend(
    (): Codec<BatchDescribeDataTableValueSuccessResult> =>
      Struct({
        RecordId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        AttributeId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        PrimaryValues: Schema_Array(PrimaryValueResponse),
        AttributeName: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_13,
        ),
        Value: optionalKey(optionalRestJsonMember(Schema_String)),
        LockVersion: DataTableLockVersion,
        LastModifiedTime: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LastModifiedRegion: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
        ),
      }).annotate({ identifier: "BatchDescribeDataTableValueSuccessResult" }),
  );

export type BatchDescribeDataTableValueSuccessResult = {
  readonly RecordId: typeof Schema_String.Type;
  readonly AttributeId: typeof Schema_String.Type;
  readonly PrimaryValues: ReadonlyArray<PrimaryValueResponse>;
  readonly AttributeName: typeof Schema_String.Type;
  readonly Value?: typeof Schema_String.Type;
  readonly LockVersion: DataTableLockVersion;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
  readonly LastModifiedRegion?: typeof Schema_String.Type;
};

export const RecordPrimaryValue: Codec<RecordPrimaryValue> =
  /* @__PURE__ */ suspend(
    (): Codec<RecordPrimaryValue> =>
      Struct({
        RecordId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
          ),
        ),
        PrimaryValues: optionalKey(
          optionalRestJsonMember(Schema_Array(PrimaryValueResponse)),
        ),
        LastModifiedTime: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LastModifiedRegion: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
        ),
      }).annotate({ identifier: "RecordPrimaryValue" }),
  );

export type RecordPrimaryValue = {
  readonly RecordId?: typeof Schema_String.Type;
  readonly PrimaryValues?: ReadonlyArray<PrimaryValueResponse>;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
  readonly LastModifiedRegion?: typeof Schema_String.Type;
};

export const DataTableValueSummary: Codec<DataTableValueSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<DataTableValueSummary> =>
      Struct({
        RecordId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
          ),
        ),
        AttributeId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
          ),
        ),
        PrimaryValues: Schema_Array(PrimaryValueResponse),
        AttributeName: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_13,
        ),
        ValueType: DataTableAttributeValueType,
        Value: Schema_String,
        LockVersion: optionalKey(optionalRestJsonMember(DataTableLockVersion)),
        LastModifiedTime: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LastModifiedRegion: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
        ),
      }).annotate({ identifier: "DataTableValueSummary" }),
  );

export type DataTableValueSummary = {
  readonly RecordId?: typeof Schema_String.Type;
  readonly AttributeId?: typeof Schema_String.Type;
  readonly PrimaryValues: ReadonlyArray<PrimaryValueResponse>;
  readonly AttributeName: typeof Schema_String.Type;
  readonly ValueType: DataTableAttributeValueType;
  readonly Value: typeof Schema_String.Type;
  readonly LockVersion?: DataTableLockVersion;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
  readonly LastModifiedRegion?: typeof Schema_String.Type;
};

export const FailedRequest: Codec<FailedRequest> = /* @__PURE__ */ suspend(
  (): Codec<FailedRequest> =>
    Struct({
      RequestIdentifier: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(80)),
        ),
      ),
      FailureReasonCode: optionalKey(optionalRestJsonMember(FailureReasonCode)),
      FailureReasonMessage: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "FailedRequest" }),
);

export type FailedRequest = {
  readonly RequestIdentifier?: typeof Schema_String.Type;
  readonly FailureReasonCode?: FailureReasonCode;
  readonly FailureReasonMessage?: typeof Schema_String.Type;
};

export const Validation: Codec<Validation> = /* @__PURE__ */ suspend(
  (): Codec<Validation> =>
    Struct({
      MinLength: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      MaxLength: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      MinValues: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      MaxValues: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      IgnoreCase: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      Minimum: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double", default: 0 }).check(
            Schema_isFinite(),
          ),
        ),
      ),
      Maximum: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double", default: 0 }).check(
            Schema_isFinite(),
          ),
        ),
      ),
      ExclusiveMinimum: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double", default: 0 }).check(
            Schema_isFinite(),
          ),
        ),
      ),
      ExclusiveMaximum: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double", default: 0 }).check(
            Schema_isFinite(),
          ),
        ),
      ),
      MultipleOf: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double", default: 0 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      Enum: optionalKey(optionalRestJsonMember(ValidationEnum)),
    }).annotate({ identifier: "Validation" }),
);

export type Validation = {
  readonly MinLength?: typeof Schema_Number.Type;
  readonly MaxLength?: typeof Schema_Number.Type;
  readonly MinValues?: typeof Schema_Number.Type;
  readonly MaxValues?: typeof Schema_Number.Type;
  readonly IgnoreCase?: typeof Schema_Boolean.Type;
  readonly Minimum?: typeof Schema_Number.Type;
  readonly Maximum?: typeof Schema_Number.Type;
  readonly ExclusiveMinimum?: typeof Schema_Number.Type;
  readonly ExclusiveMaximum?: typeof Schema_Number.Type;
  readonly MultipleOf?: typeof Schema_Number.Type;
  readonly Enum?: ValidationEnum;
};

export const EvaluationFormTargetConfiguration: Codec<EvaluationFormTargetConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationFormTargetConfiguration> =>
      Struct({
        ContactInteractionType: ContactInteractionType,
        AutomatedParticipantRole: optionalKey(
          optionalRestJsonMember(EvaluationFormAutomatedParticipantRole),
        ),
      }).annotate({ identifier: "EvaluationFormTargetConfiguration" }),
  );

export type EvaluationFormTargetConfiguration = {
  readonly ContactInteractionType: ContactInteractionType;
  readonly AutomatedParticipantRole?: EvaluationFormAutomatedParticipantRole;
};

export const EvaluationFormLanguageConfiguration: Codec<EvaluationFormLanguageConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationFormLanguageConfiguration> =>
      Struct({
        FormLanguage: optionalKey(
          optionalRestJsonMember(EvaluationFormLanguageCode),
        ),
      }).annotate({ identifier: "EvaluationFormLanguageConfiguration" }),
  );

export type EvaluationFormLanguageConfiguration = {
  readonly FormLanguage?: EvaluationFormLanguageCode;
};

export const HoursOfOperationConfig: Codec<HoursOfOperationConfig> =
  /* @__PURE__ */ suspend(
    (): Codec<HoursOfOperationConfig> =>
      Struct({
        Day: HoursOfOperationDays,
        StartTime: HoursOfOperationTimeSlice,
        EndTime: HoursOfOperationTimeSlice,
      }).annotate({ identifier: "HoursOfOperationConfig" }),
  );

export type HoursOfOperationConfig = {
  readonly Day: HoursOfOperationDays;
  readonly StartTime: HoursOfOperationTimeSlice;
  readonly EndTime: HoursOfOperationTimeSlice;
};

export const HoursOfOperationOverrideConfig: Codec<HoursOfOperationOverrideConfig> =
  /* @__PURE__ */ suspend(
    (): Codec<HoursOfOperationOverrideConfig> =>
      Struct({
        Day: optionalKey(optionalRestJsonMember(OverrideDays)),
        StartTime: optionalKey(optionalRestJsonMember(OverrideTimeSlice)),
        EndTime: optionalKey(optionalRestJsonMember(OverrideTimeSlice)),
      }).annotate({ identifier: "HoursOfOperationOverrideConfig" }),
  );

export type HoursOfOperationOverrideConfig = {
  readonly Day?: OverrideDays;
  readonly StartTime?: OverrideTimeSlice;
  readonly EndTime?: OverrideTimeSlice;
};

export const OperationalHour: Codec<OperationalHour> = /* @__PURE__ */ suspend(
  (): Codec<OperationalHour> =>
    Struct({
      Start: optionalKey(optionalRestJsonMember(OverrideTimeSlice)),
      End: optionalKey(optionalRestJsonMember(OverrideTimeSlice)),
    }).annotate({ identifier: "OperationalHour" }),
);

export type OperationalHour = {
  readonly Start?: OverrideTimeSlice;
  readonly End?: OverrideTimeSlice;
};

export const ContactConfiguration: Codec<ContactConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<ContactConfiguration> =>
      Struct({
        ContactId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ParticipantRole: optionalKey(optionalRestJsonMember(ParticipantRole)),
        IncludeRawMessage: optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
      }).annotate({ identifier: "ContactConfiguration" }),
  );

export type ContactConfiguration = {
  readonly ContactId: typeof Schema_String.Type;
  readonly ParticipantRole?: ParticipantRole;
  readonly IncludeRawMessage?: typeof Schema_Boolean.Type;
};

export const QuickConnectConfig: Codec<QuickConnectConfig> =
  /* @__PURE__ */ suspend(
    (): Codec<QuickConnectConfig> =>
      Struct({
        QuickConnectType: QuickConnectType,
        UserConfig: optionalKey(optionalRestJsonMember(UserQuickConnectConfig)),
        QueueConfig: optionalKey(
          optionalRestJsonMember(QueueQuickConnectConfig),
        ),
        PhoneConfig: optionalKey(
          optionalRestJsonMember(PhoneNumberQuickConnectConfig),
        ),
        FlowConfig: optionalKey(optionalRestJsonMember(FlowQuickConnectConfig)),
      }).annotate({ identifier: "QuickConnectConfig" }),
  );

export type QuickConnectConfig = {
  readonly QuickConnectType: QuickConnectType;
  readonly UserConfig?: UserQuickConnectConfig;
  readonly QueueConfig?: QueueQuickConnectConfig;
  readonly PhoneConfig?: PhoneNumberQuickConnectConfig;
  readonly FlowConfig?: FlowQuickConnectConfig;
};

export const ActionSummary: Codec<ActionSummary> = /* @__PURE__ */ suspend(
  (): Codec<ActionSummary> =>
    Struct({
      ActionType: ActionType,
    }).annotate({ identifier: "ActionSummary" }),
);

export type ActionSummary = {
  readonly ActionType: ActionType;
};

export const Application: Codec<Application> = /* @__PURE__ */ suspend(
  (): Codec<Application> =>
    Struct({
      Namespace: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
      ApplicationPermissions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
          ).check(isMinLength(1), isMaxLength(50)),
        ),
      ),
      Type: optionalKey(optionalRestJsonMember(ApplicationType)),
    }).annotate({ identifier: "Application" }),
);

export type Application = {
  readonly Namespace?: typeof Schema_String.Type;
  readonly ApplicationPermissions?: ReadonlyArray<typeof Schema_String.Type>;
  readonly Type?: ApplicationType;
};

export const FlowModule: Codec<FlowModule> = /* @__PURE__ */ suspend(
  (): Codec<FlowModule> =>
    Struct({
      Type: optionalKey(optionalRestJsonMember(FlowModuleType)),
      FlowModuleId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
    }).annotate({ identifier: "FlowModule" }),
);

export type FlowModule = {
  readonly Type?: FlowModuleType;
  readonly FlowModuleId?: typeof Schema_String.Type;
};

export const AIAgent: Codec<AIAgent> = /* @__PURE__ */ suspend(
  (): Codec<AIAgent> =>
    Struct({
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      Type: optionalKey(optionalRestJsonMember(AIAgentType)),
    }).annotate({ identifier: "AIAgent" }),
);

export type AIAgent = {
  readonly Arn?: typeof Schema_String.Type;
  readonly Type?: AIAgentType;
};

export const RequiredFieldInfo: Codec<RequiredFieldInfo> =
  /* @__PURE__ */ suspend(
    (): Codec<RequiredFieldInfo> =>
      Struct({
        Id: optionalKey(optionalRestJsonMember(TaskTemplateFieldIdentifier)),
      }).annotate({ identifier: "RequiredFieldInfo" }),
  );

export type RequiredFieldInfo = {
  readonly Id?: TaskTemplateFieldIdentifier;
};

export const ReadOnlyFieldInfo: Codec<ReadOnlyFieldInfo> =
  /* @__PURE__ */ suspend(
    (): Codec<ReadOnlyFieldInfo> =>
      Struct({
        Id: optionalKey(optionalRestJsonMember(TaskTemplateFieldIdentifier)),
      }).annotate({ identifier: "ReadOnlyFieldInfo" }),
  );

export type ReadOnlyFieldInfo = {
  readonly Id?: TaskTemplateFieldIdentifier;
};

export const InvisibleFieldInfo: Codec<InvisibleFieldInfo> =
  /* @__PURE__ */ suspend(
    (): Codec<InvisibleFieldInfo> =>
      Struct({
        Id: optionalKey(optionalRestJsonMember(TaskTemplateFieldIdentifier)),
      }).annotate({ identifier: "InvisibleFieldInfo" }),
  );

export type InvisibleFieldInfo = {
  readonly Id?: TaskTemplateFieldIdentifier;
};

export const TaskTemplateDefaultFieldValue: Codec<TaskTemplateDefaultFieldValue> =
  /* @__PURE__ */ suspend(
    (): Codec<TaskTemplateDefaultFieldValue> =>
      Struct({
        Id: optionalKey(optionalRestJsonMember(TaskTemplateFieldIdentifier)),
        DefaultValue: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
          ),
        ),
      }).annotate({ identifier: "TaskTemplateDefaultFieldValue" }),
  );

export type TaskTemplateDefaultFieldValue = {
  readonly Id?: TaskTemplateFieldIdentifier;
  readonly DefaultValue?: typeof Schema_String.Type;
};

export const TaskTemplateField: Codec<TaskTemplateField> =
  /* @__PURE__ */ suspend(
    (): Codec<TaskTemplateField> =>
      Struct({
        Id: TaskTemplateFieldIdentifier,
        Description: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
          ),
        ),
        Type: optionalKey(optionalRestJsonMember(TaskTemplateFieldType)),
        SingleSelectOptions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
            ),
          ),
        ),
      }).annotate({ identifier: "TaskTemplateField" }),
  );

export type TaskTemplateField = {
  readonly Id: TaskTemplateFieldIdentifier;
  readonly Description?: typeof Schema_String.Type;
  readonly Type?: TaskTemplateFieldType;
  readonly SingleSelectOptions?: ReadonlyArray<typeof Schema_String.Type>;
};

export const PropertyValidationExceptionProperty: Codec<PropertyValidationExceptionProperty> =
  /* @__PURE__ */ suspend(
    (): Codec<PropertyValidationExceptionProperty> =>
      Struct({
        PropertyPath: Schema_String,
        Reason: PropertyValidationExceptionReason,
        Message: Schema_String,
      }).annotate({ identifier: "PropertyValidationExceptionProperty" }),
  );

export type PropertyValidationExceptionProperty = {
  readonly PropertyPath: typeof Schema_String.Type;
  readonly Reason: PropertyValidationExceptionReason;
  readonly Message: typeof Schema_String.Type;
};

export const TestCaseEntryPoint: Codec<TestCaseEntryPoint> =
  /* @__PURE__ */ suspend(
    (): Codec<TestCaseEntryPoint> =>
      Struct({
        Type: optionalKey(optionalRestJsonMember(TestCaseEntryPointType)),
        VoiceCallEntryPointParameters: optionalKey(
          optionalRestJsonMember(VoiceCallEntryPointParameters),
        ),
        ChatEntryPointParameters: optionalKey(
          optionalRestJsonMember(ChatEntryPointParameters),
        ),
      }).annotate({ identifier: "TestCaseEntryPoint" }),
  );

export type TestCaseEntryPoint = {
  readonly Type?: TestCaseEntryPointType;
  readonly VoiceCallEntryPointParameters?: VoiceCallEntryPointParameters;
  readonly ChatEntryPointParameters?: ChatEntryPointParameters;
};

export const PhoneNumberConfig: Codec<PhoneNumberConfig> =
  /* @__PURE__ */ suspend(
    (): Codec<PhoneNumberConfig> =>
      Struct({
        Channel: Channel,
        PhoneType: PhoneType,
        PhoneNumber: optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }).check(
              schemaPattern_51,
            ),
          ),
        ),
      }).annotate({ identifier: "PhoneNumberConfig" }),
  );

export type PhoneNumberConfig = {
  readonly Channel: Channel;
  readonly PhoneType: PhoneType;
  readonly PhoneNumber?: typeof Schema_String.Type;
};

export const AfterContactWorkConfigPerChannel: Codec<AfterContactWorkConfigPerChannel> =
  /* @__PURE__ */ suspend(
    (): Codec<AfterContactWorkConfigPerChannel> =>
      Struct({
        Channel: Channel,
        AfterContactWorkConfig: AfterContactWorkConfig,
        AgentFirstCallbackAfterContactWorkConfig: optionalKey(
          optionalRestJsonMember(AfterContactWorkConfig),
        ),
      }).annotate({ identifier: "AfterContactWorkConfigPerChannel" }),
  );

export type AfterContactWorkConfigPerChannel = {
  readonly Channel: Channel;
  readonly AfterContactWorkConfig: AfterContactWorkConfig;
  readonly AgentFirstCallbackAfterContactWorkConfig?: AfterContactWorkConfig;
};

export const VoiceEnhancementConfig: Codec<VoiceEnhancementConfig> =
  /* @__PURE__ */ suspend(
    (): Codec<VoiceEnhancementConfig> =>
      Struct({
        Channel: Channel,
        VoiceEnhancementMode: VoiceEnhancementMode,
      }).annotate({ identifier: "VoiceEnhancementConfig" }),
  );

export type VoiceEnhancementConfig = {
  readonly Channel: Channel;
  readonly VoiceEnhancementMode: VoiceEnhancementMode;
};

export const View: Codec<View> = /* @__PURE__ */ suspend(
  (): Codec<View> =>
    Struct({
      Id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(500),
            schemaPattern_34,
          ),
        ),
      ),
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_33,
          ),
        ),
      ),
      Status: optionalKey(optionalRestJsonMember(ViewStatus)),
      Type: optionalKey(optionalRestJsonMember(ViewType)),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(4096),
            schemaPattern_32,
          ),
        ),
      ),
      Version: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      VersionDescription: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(4096),
            schemaPattern_32,
          ),
        ),
      ),
      Content: optionalKey(optionalRestJsonMember(ViewContent)),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
      CreatedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      ViewContentSha256: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_35,
          ),
        ),
      ),
    }).annotate({ identifier: "View" }),
);

export type View = {
  readonly Id?: typeof Schema_String.Type;
  readonly Arn?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Status?: ViewStatus;
  readonly Type?: ViewType;
  readonly Description?: typeof Schema_String.Type;
  readonly Version?: typeof Schema_Number.Type;
  readonly VersionDescription?: typeof Schema_String.Type;
  readonly Content?: ViewContent;
  readonly Tags?: TagMap;
  readonly CreatedTime?: typeof Schema_Number.Type;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
  readonly ViewContentSha256?: typeof Schema_String.Type;
};

export const ContactFlowModule: Codec<ContactFlowModule> =
  /* @__PURE__ */ suspend(
    (): Codec<ContactFlowModule> =>
      Struct({
        Arn: optionalKey(optionalRestJsonMember(Schema_String)),
        Id: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
          ),
        ),
        Name: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(127),
              schemaPattern_10,
            ),
          ),
        ),
        Content: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(256000)),
          ),
        ),
        Description: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(500),
              schemaPattern_10,
            ),
          ),
        ),
        State: optionalKey(optionalRestJsonMember(ContactFlowModuleState)),
        Status: optionalKey(optionalRestJsonMember(ContactFlowModuleStatus)),
        Tags: optionalKey(optionalRestJsonMember(TagMap)),
        FlowModuleContentSha256: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(64),
              schemaPattern_8,
            ),
          ),
        ),
        Version: optionalKey(
          optionalRestJsonMember(
            Schema_Number.check(
              Schema_isFinite(),
              isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
            ),
          ),
        ),
        VersionDescription: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(500),
              schemaPattern_10,
            ),
          ),
        ),
        Settings: optionalKey(optionalRestJsonMember(Schema_String)),
        ExternalInvocationConfiguration: optionalKey(
          optionalRestJsonMember(ExternalInvocationConfiguration),
        ),
      }).annotate({ identifier: "ContactFlowModule" }),
  );

export type ContactFlowModule = {
  readonly Arn?: typeof Schema_String.Type;
  readonly Id?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Content?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly State?: ContactFlowModuleState;
  readonly Status?: ContactFlowModuleStatus;
  readonly Tags?: TagMap;
  readonly FlowModuleContentSha256?: typeof Schema_String.Type;
  readonly Version?: typeof Schema_Number.Type;
  readonly VersionDescription?: typeof Schema_String.Type;
  readonly Settings?: typeof Schema_String.Type;
  readonly ExternalInvocationConfiguration?: ExternalInvocationConfiguration;
};

export const EvaluationFormVersionSummary: Codec<EvaluationFormVersionSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationFormVersionSummary> =>
      Struct({
        EvaluationFormArn: Schema_String,
        EvaluationFormId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(500),
        ),
        EvaluationFormVersion: Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
        ),
        Locked: Schema_Boolean.annotate({ default: false }),
        Status: EvaluationFormVersionStatus,
        CreatedTime: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        CreatedBy: Schema_String,
        LastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        LastModifiedBy: Schema_String,
      }).annotate({ identifier: "EvaluationFormVersionSummary" }),
  );

export type EvaluationFormVersionSummary = {
  readonly EvaluationFormArn: typeof Schema_String.Type;
  readonly EvaluationFormId: typeof Schema_String.Type;
  readonly EvaluationFormVersion: typeof Schema_Number.Type;
  readonly Locked: typeof Schema_Boolean.Type;
  readonly Status: EvaluationFormVersionStatus;
  readonly CreatedTime: typeof Schema_Number.Type;
  readonly CreatedBy: typeof Schema_String.Type;
  readonly LastModifiedTime: typeof Schema_Number.Type;
  readonly LastModifiedBy: typeof Schema_String.Type;
};

export const EvaluationFormSearchSummary: Codec<EvaluationFormSearchSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationFormSearchSummary> =>
      Struct({
        EvaluationFormId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(500),
        ),
        EvaluationFormArn: Schema_String,
        Title: Schema_String,
        Status: EvaluationFormVersionStatus,
        Description: optionalKey(optionalRestJsonMember(Schema_String)),
        CreatedTime: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        CreatedBy: Schema_String,
        LastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        LastModifiedBy: Schema_String,
        LastActivatedTime: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LastActivatedBy: optionalKey(optionalRestJsonMember(Schema_String)),
        LatestVersion: Schema_Number.check(Schema_isFinite()),
        ActiveVersion: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        AutoEvaluationEnabled: optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        EvaluationFormLanguage: optionalKey(
          optionalRestJsonMember(EvaluationFormLanguageCode),
        ),
        ContactInteractionType: optionalKey(
          optionalRestJsonMember(ContactInteractionType),
        ),
        AutomatedParticipantRole: optionalKey(
          optionalRestJsonMember(EvaluationFormAutomatedParticipantRole),
        ),
        Tags: optionalKey(optionalRestJsonMember(TagMap)),
        AIVersion: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
          ),
        ),
      }).annotate({ identifier: "EvaluationFormSearchSummary" }),
  );

export type EvaluationFormSearchSummary = {
  readonly EvaluationFormId: typeof Schema_String.Type;
  readonly EvaluationFormArn: typeof Schema_String.Type;
  readonly Title: typeof Schema_String.Type;
  readonly Status: EvaluationFormVersionStatus;
  readonly Description?: typeof Schema_String.Type;
  readonly CreatedTime: typeof Schema_Number.Type;
  readonly CreatedBy: typeof Schema_String.Type;
  readonly LastModifiedTime: typeof Schema_Number.Type;
  readonly LastModifiedBy: typeof Schema_String.Type;
  readonly LastActivatedTime?: typeof Schema_Number.Type;
  readonly LastActivatedBy?: typeof Schema_String.Type;
  readonly LatestVersion: typeof Schema_Number.Type;
  readonly ActiveVersion?: typeof Schema_Number.Type;
  readonly AutoEvaluationEnabled?: typeof Schema_Boolean.Type;
  readonly EvaluationFormLanguage?: EvaluationFormLanguageCode;
  readonly ContactInteractionType?: ContactInteractionType;
  readonly AutomatedParticipantRole?: EvaluationFormAutomatedParticipantRole;
  readonly Tags?: TagMap;
  readonly AIVersion?: typeof Schema_String.Type;
};

export const InstanceSummary: Codec<InstanceSummary> = /* @__PURE__ */ suspend(
  (): Codec<InstanceSummary> =>
    Struct({
      Id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
        ),
      ),
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      IdentityManagementType: optionalKey(
        optionalRestJsonMember(DirectoryType),
      ),
      InstanceAlias: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(45),
            schemaPattern_19,
          ),
        ),
      ),
      CreatedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      ServiceRole: optionalKey(optionalRestJsonMember(Schema_String)),
      InstanceStatus: optionalKey(optionalRestJsonMember(InstanceStatus)),
      InboundCallsEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      OutboundCallsEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      InstanceAccessUrl: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "InstanceSummary" }),
);

export type InstanceSummary = {
  readonly Id?: typeof Schema_String.Type;
  readonly Arn?: typeof Schema_String.Type;
  readonly IdentityManagementType?: DirectoryType;
  readonly InstanceAlias?: typeof Schema_String.Type;
  readonly CreatedTime?: typeof Schema_Number.Type;
  readonly ServiceRole?: typeof Schema_String.Type;
  readonly InstanceStatus?: InstanceStatus;
  readonly InboundCallsEnabled?: typeof Schema_Boolean.Type;
  readonly OutboundCallsEnabled?: typeof Schema_Boolean.Type;
  readonly InstanceAccessUrl?: typeof Schema_String.Type;
};

export const Instance: Codec<Instance> = /* @__PURE__ */ suspend(
  (): Codec<Instance> =>
    Struct({
      Id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
        ),
      ),
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      IdentityManagementType: optionalKey(
        optionalRestJsonMember(DirectoryType),
      ),
      InstanceAlias: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(45),
            schemaPattern_19,
          ),
        ),
      ),
      CreatedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      ServiceRole: optionalKey(optionalRestJsonMember(Schema_String)),
      InstanceStatus: optionalKey(optionalRestJsonMember(InstanceStatus)),
      StatusReason: optionalKey(optionalRestJsonMember(InstanceStatusReason)),
      InboundCallsEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      OutboundCallsEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      InstanceAccessUrl: optionalKey(optionalRestJsonMember(Schema_String)),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }).annotate({ identifier: "Instance" }),
);

export type Instance = {
  readonly Id?: typeof Schema_String.Type;
  readonly Arn?: typeof Schema_String.Type;
  readonly IdentityManagementType?: DirectoryType;
  readonly InstanceAlias?: typeof Schema_String.Type;
  readonly CreatedTime?: typeof Schema_Number.Type;
  readonly ServiceRole?: typeof Schema_String.Type;
  readonly InstanceStatus?: InstanceStatus;
  readonly StatusReason?: InstanceStatusReason;
  readonly InboundCallsEnabled?: typeof Schema_Boolean.Type;
  readonly OutboundCallsEnabled?: typeof Schema_Boolean.Type;
  readonly InstanceAccessUrl?: typeof Schema_String.Type;
  readonly Tags?: TagMap;
};

export const Notification: Codec<Notification> = /* @__PURE__ */ suspend(
  (): Codec<Notification> =>
    Struct({
      Content: optionalKey(optionalRestJsonMember(NotificationContent)),
      Id: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      Arn: Schema_String,
      Priority: optionalKey(optionalRestJsonMember(NotificationPriority)),
      Recipients: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(200)),
        ),
      ),
      LastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      CreatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      ExpiresAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedRegion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }).annotate({ identifier: "Notification" }),
);

export type Notification = {
  readonly Content?: NotificationContent;
  readonly Id: typeof Schema_String.Type;
  readonly Arn: typeof Schema_String.Type;
  readonly Priority?: NotificationPriority;
  readonly Recipients?: ReadonlyArray<typeof Schema_String.Type>;
  readonly LastModifiedTime: typeof Schema_Number.Type;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly ExpiresAt?: typeof Schema_Number.Type;
  readonly LastModifiedRegion?: typeof Schema_String.Type;
  readonly Tags?: TagMap;
};

export const NotificationSearchSummary: Codec<NotificationSearchSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<NotificationSearchSummary> =>
      Struct({
        Id: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
          ),
        ),
        Arn: optionalKey(optionalRestJsonMember(Schema_String)),
        InstanceId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
          ),
        ),
        Content: optionalKey(optionalRestJsonMember(NotificationContent)),
        Priority: optionalKey(optionalRestJsonMember(NotificationPriority)),
        Recipients: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(200)),
          ),
        ),
        CreatedAt: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        ExpiresAt: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LastModifiedRegion: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
        ),
        LastModifiedTime: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        Tags: optionalKey(optionalRestJsonMember(TagMap)),
      }).annotate({ identifier: "NotificationSearchSummary" }),
  );

export type NotificationSearchSummary = {
  readonly Id?: typeof Schema_String.Type;
  readonly Arn?: typeof Schema_String.Type;
  readonly InstanceId?: typeof Schema_String.Type;
  readonly Content?: NotificationContent;
  readonly Priority?: NotificationPriority;
  readonly Recipients?: ReadonlyArray<typeof Schema_String.Type>;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly ExpiresAt?: typeof Schema_Number.Type;
  readonly LastModifiedRegion?: typeof Schema_String.Type;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
  readonly Tags?: TagMap;
};

export const PredefinedAttribute: Codec<PredefinedAttribute> =
  /* @__PURE__ */ suspend(
    (): Codec<PredefinedAttribute> =>
      Struct({
        Name: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
          ),
        ),
        Values: optionalKey(optionalRestJsonMember(PredefinedAttributeValues)),
        Purposes: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
            ).check(isMinLength(0), isMaxLength(10)),
          ),
        ),
        AttributeConfiguration: optionalKey(
          optionalRestJsonMember(PredefinedAttributeConfiguration),
        ),
        LastModifiedTime: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LastModifiedRegion: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
        ),
      }).annotate({ identifier: "PredefinedAttribute" }),
  );

export type PredefinedAttribute = {
  readonly Name?: typeof Schema_String.Type;
  readonly Values?: PredefinedAttributeValues;
  readonly Purposes?: ReadonlyArray<typeof Schema_String.Type>;
  readonly AttributeConfiguration?: PredefinedAttributeConfiguration;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
  readonly LastModifiedRegion?: typeof Schema_String.Type;
};

export const SecurityProfileSummary: Codec<SecurityProfileSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<SecurityProfileSummary> =>
      Struct({
        Id: optionalKey(optionalRestJsonMember(Schema_String)),
        Arn: optionalKey(optionalRestJsonMember(Schema_String)),
        Name: optionalKey(optionalRestJsonMember(Schema_String)),
        LastModifiedTime: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LastModifiedRegion: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
        ),
        Type: optionalKey(optionalRestJsonMember(SecurityProfileType)),
      }).annotate({ identifier: "SecurityProfileSummary" }),
  );

export type SecurityProfileSummary = {
  readonly Id?: typeof Schema_String.Type;
  readonly Arn?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
  readonly LastModifiedRegion?: typeof Schema_String.Type;
  readonly Type?: SecurityProfileType;
};

export const SecurityProfileSearchSummary: Codec<SecurityProfileSearchSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<SecurityProfileSearchSummary> =>
      Struct({
        Id: optionalKey(optionalRestJsonMember(Schema_String)),
        OrganizationResourceId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
          ),
        ),
        Arn: optionalKey(optionalRestJsonMember(Schema_String)),
        SecurityProfileName: optionalKey(optionalRestJsonMember(Schema_String)),
        Description: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(250)),
          ),
        ),
        Tags: optionalKey(optionalRestJsonMember(TagMap)),
        Type: optionalKey(optionalRestJsonMember(SecurityProfileType)),
      }).annotate({ identifier: "SecurityProfileSearchSummary" }),
  );

export type SecurityProfileSearchSummary = {
  readonly Id?: typeof Schema_String.Type;
  readonly OrganizationResourceId?: typeof Schema_String.Type;
  readonly Arn?: typeof Schema_String.Type;
  readonly SecurityProfileName?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly Tags?: TagMap;
  readonly Type?: SecurityProfileType;
};

export const TrafficDistributionGroup: Codec<TrafficDistributionGroup> =
  /* @__PURE__ */ suspend(
    (): Codec<TrafficDistributionGroup> =>
      Struct({
        Id: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_27)),
        ),
        Arn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_28)),
        ),
        Name: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(128),
              schemaPattern_25,
            ),
          ),
        ),
        Description: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(250),
              schemaPattern_25,
            ),
          ),
        ),
        InstanceArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_52)),
        ),
        Status: optionalKey(
          optionalRestJsonMember(TrafficDistributionGroupStatus),
        ),
        Tags: optionalKey(optionalRestJsonMember(TagMap)),
        IsDefault: optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
      }).annotate({ identifier: "TrafficDistributionGroup" }),
  );

export type TrafficDistributionGroup = {
  readonly Id?: typeof Schema_String.Type;
  readonly Arn?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly InstanceArn?: typeof Schema_String.Type;
  readonly Status?: TrafficDistributionGroupStatus;
  readonly Tags?: TagMap;
  readonly IsDefault?: typeof Schema_Boolean.Type;
};

export const TrafficDistributionGroupSummary: Codec<TrafficDistributionGroupSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<TrafficDistributionGroupSummary> =>
      Struct({
        Id: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_27)),
        ),
        Arn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_28)),
        ),
        Name: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(128),
              schemaPattern_25,
            ),
          ),
        ),
        InstanceArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_52)),
        ),
        Status: optionalKey(
          optionalRestJsonMember(TrafficDistributionGroupStatus),
        ),
        IsDefault: optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
      }).annotate({ identifier: "TrafficDistributionGroupSummary" }),
  );

export type TrafficDistributionGroupSummary = {
  readonly Id?: typeof Schema_String.Type;
  readonly Arn?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly InstanceArn?: typeof Schema_String.Type;
  readonly Status?: TrafficDistributionGroupStatus;
  readonly IsDefault?: typeof Schema_Boolean.Type;
};

export const HierarchyStructure: Codec<HierarchyStructure> =
  /* @__PURE__ */ suspend(
    (): Codec<HierarchyStructure> =>
      Struct({
        LevelOne: optionalKey(optionalRestJsonMember(HierarchyLevel)),
        LevelTwo: optionalKey(optionalRestJsonMember(HierarchyLevel)),
        LevelThree: optionalKey(optionalRestJsonMember(HierarchyLevel)),
        LevelFour: optionalKey(optionalRestJsonMember(HierarchyLevel)),
        LevelFive: optionalKey(optionalRestJsonMember(HierarchyLevel)),
      }).annotate({ identifier: "HierarchyStructure" }),
  );

export type HierarchyStructure = {
  readonly LevelOne?: HierarchyLevel;
  readonly LevelTwo?: HierarchyLevel;
  readonly LevelThree?: HierarchyLevel;
  readonly LevelFour?: HierarchyLevel;
  readonly LevelFive?: HierarchyLevel;
};

export const ContactMetricInfo: Codec<ContactMetricInfo> =
  /* @__PURE__ */ suspend(
    (): Codec<ContactMetricInfo> =>
      Struct({
        Name: ContactMetricName,
      }).annotate({ identifier: "ContactMetricInfo" }),
  );

export type ContactMetricInfo = {
  readonly Name: ContactMetricName;
};

export const ContactMetricResult: Codec<ContactMetricResult> =
  /* @__PURE__ */ suspend(
    (): Codec<ContactMetricResult> =>
      Struct({
        Name: ContactMetricName,
        Value: ContactMetricValue,
      }).annotate({ identifier: "ContactMetricResult" }),
  );

export type ContactMetricResult = {
  readonly Name: ContactMetricName;
  readonly Value: ContactMetricValue;
};

export const CurrentMetric: Codec<CurrentMetric> = /* @__PURE__ */ suspend(
  (): Codec<CurrentMetric> =>
    Struct({
      Name: optionalKey(optionalRestJsonMember(CurrentMetricName)),
      MetricId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_53)),
      ),
      Unit: optionalKey(optionalRestJsonMember(Unit)),
    }).annotate({ identifier: "CurrentMetric" }),
);

export type CurrentMetric = {
  readonly Name?: CurrentMetricName;
  readonly MetricId?: typeof Schema_String.Type;
  readonly Unit?: Unit;
};

export const CurrentMetricSortCriteria: Codec<CurrentMetricSortCriteria> =
  /* @__PURE__ */ suspend(
    (): Codec<CurrentMetricSortCriteria> =>
      Struct({
        SortByMetric: optionalKey(optionalRestJsonMember(CurrentMetricName)),
        SortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
      }).annotate({ identifier: "CurrentMetricSortCriteria" }),
  );

export type CurrentMetricSortCriteria = {
  readonly SortByMetric?: CurrentMetricName;
  readonly SortOrder?: SortOrder;
};

export const EvaluationFormValidationFinding: Codec<EvaluationFormValidationFinding> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationFormValidationFinding> =>
      Struct({
        IssueCode: Schema_String,
        Items: optionalKey(
          optionalRestJsonMember(
            Schema_Array(EvaluationFormValidationFindingItem),
          ),
        ),
        Description: Schema_String,
        Suggestion: optionalKey(optionalRestJsonMember(Schema_String)),
        Severity: EvaluationFormValidationFindingSeverity,
      }).annotate({ identifier: "EvaluationFormValidationFinding" }),
  );

export type EvaluationFormValidationFinding = {
  readonly IssueCode: typeof Schema_String.Type;
  readonly Items?: ReadonlyArray<EvaluationFormValidationFindingItem>;
  readonly Description: typeof Schema_String.Type;
  readonly Suggestion?: typeof Schema_String.Type;
  readonly Severity: EvaluationFormValidationFindingSeverity;
};

export const IntervalDetails: Codec<IntervalDetails> = /* @__PURE__ */ suspend(
  (): Codec<IntervalDetails> =>
    Struct({
      TimeZone: optionalKey(optionalRestJsonMember(Schema_String)),
      IntervalPeriod: optionalKey(optionalRestJsonMember(IntervalPeriod)),
    }).annotate({ identifier: "IntervalDetails" }),
);

export type IntervalDetails = {
  readonly TimeZone?: typeof Schema_String.Type;
  readonly IntervalPeriod?: IntervalPeriod;
};

export const MetricInterval: Codec<MetricInterval> = /* @__PURE__ */ suspend(
  (): Codec<MetricInterval> =>
    Struct({
      Interval: optionalKey(optionalRestJsonMember(IntervalPeriod)),
      StartTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      EndTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "MetricInterval" }),
);

export type MetricInterval = {
  readonly Interval?: IntervalPeriod;
  readonly StartTime?: typeof Schema_Number.Type;
  readonly EndTime?: typeof Schema_Number.Type;
};

export const MetricV2: Codec<MetricV2> = /* @__PURE__ */ suspend(
  (): Codec<MetricV2> =>
    Struct({
      Name: optionalKey(optionalRestJsonMember(Schema_String)),
      Threshold: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ThresholdV2).check(isMinLength(0), isMaxLength(1)),
        ),
      ),
      MetricId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(150)),
        ),
      ),
      MetricFilters: optionalKey(
        optionalRestJsonMember(
          Schema_Array(MetricFilterV2).check(isMinLength(0), isMaxLength(2)),
        ),
      ),
    }).annotate({ identifier: "MetricV2" }),
);

export type MetricV2 = {
  readonly Name?: typeof Schema_String.Type;
  readonly Threshold?: ReadonlyArray<ThresholdV2>;
  readonly MetricId?: typeof Schema_String.Type;
  readonly MetricFilters?: ReadonlyArray<MetricFilterV2>;
};

export const TelephonyConfig: Codec<TelephonyConfig> = /* @__PURE__ */ suspend(
  (): Codec<TelephonyConfig> =>
    Struct({
      Distributions: Schema_Array(Distribution),
    }).annotate({ identifier: "TelephonyConfig" }),
);

export type TelephonyConfig = {
  readonly Distributions: ReadonlyArray<Distribution>;
};

export const AgentConfig: Codec<AgentConfig> = /* @__PURE__ */ suspend(
  (): Codec<AgentConfig> =>
    Struct({
      Distributions: Schema_Array(Distribution),
    }).annotate({ identifier: "AgentConfig" }),
);

export type AgentConfig = {
  readonly Distributions: ReadonlyArray<Distribution>;
};

export const SignInConfig: Codec<SignInConfig> = /* @__PURE__ */ suspend(
  (): Codec<SignInConfig> =>
    Struct({
      Distributions: Schema_Array(SignInDistribution),
    }).annotate({ identifier: "SignInConfig" }),
);

export type SignInConfig = {
  readonly Distributions: ReadonlyArray<SignInDistribution>;
};

export const ChannelsConfig: Codec<ChannelsConfig> = /* @__PURE__ */ suspend(
  (): Codec<ChannelsConfig> =>
    Struct({
      Distributions: Schema_Array(ChannelsDistribution),
    }).annotate({ identifier: "ChannelsConfig" }),
);

export type ChannelsConfig = {
  readonly Distributions: ReadonlyArray<ChannelsDistribution>;
};

export const AutoEvaluationDetails: Codec<AutoEvaluationDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AutoEvaluationDetails> =>
      Struct({
        AutoEvaluationEnabled: Schema_Boolean.annotate({ default: false }),
        AutoEvaluationStatus: optionalKey(
          optionalRestJsonMember(AutoEvaluationStatus),
        ),
      }).annotate({ identifier: "AutoEvaluationDetails" }),
  );

export type AutoEvaluationDetails = {
  readonly AutoEvaluationEnabled: typeof Schema_Boolean.Type;
  readonly AutoEvaluationStatus?: AutoEvaluationStatus;
};

export const ExecutionRecord: Codec<ExecutionRecord> = /* @__PURE__ */ suspend(
  (): Codec<ExecutionRecord> =>
    Struct({
      ObservationId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      Status: optionalKey(optionalRestJsonMember(ExecutionRecordStatus)),
      Timestamp: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Record: optionalKey(optionalRestJsonMember(Schema_String)),
      RecordType: optionalKey(optionalRestJsonMember(RecordType)),
    }).annotate({ identifier: "ExecutionRecord" }),
);

export type ExecutionRecord = {
  readonly ObservationId?: typeof Schema_String.Type;
  readonly Status?: ExecutionRecordStatus;
  readonly Timestamp?: typeof Schema_Number.Type;
  readonly Record?: typeof Schema_String.Type;
  readonly RecordType?: RecordType;
};

export const UserNotificationSummary: Codec<UserNotificationSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<UserNotificationSummary> =>
      Struct({
        NotificationId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
          ),
        ),
        NotificationStatus: optionalKey(
          optionalRestJsonMember(NotificationStatus),
        ),
        InstanceId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
          ),
        ),
        RecipientId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
          ),
        ),
        Content: optionalKey(optionalRestJsonMember(NotificationContent)),
        Priority: optionalKey(optionalRestJsonMember(NotificationPriority)),
        Source: optionalKey(optionalRestJsonMember(NotificationSource)),
        CreatedAt: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        ExpiresAt: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
      }).annotate({ identifier: "UserNotificationSummary" }),
  );

export type UserNotificationSummary = {
  readonly NotificationId?: typeof Schema_String.Type;
  readonly NotificationStatus?: NotificationStatus;
  readonly InstanceId?: typeof Schema_String.Type;
  readonly RecipientId?: typeof Schema_String.Type;
  readonly Content?: NotificationContent;
  readonly Priority?: NotificationPriority;
  readonly Source?: NotificationSource;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly ExpiresAt?: typeof Schema_Number.Type;
};

export const SearchContactsTimeRange: Codec<SearchContactsTimeRange> =
  /* @__PURE__ */ suspend(
    (): Codec<SearchContactsTimeRange> =>
      Struct({
        Type: SearchContactsTimeRangeType,
        StartTime: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        EndTime: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
      }).annotate({ identifier: "SearchContactsTimeRange" }),
  );

export type SearchContactsTimeRange = {
  readonly Type: SearchContactsTimeRangeType;
  readonly StartTime: typeof Schema_Number.Type;
  readonly EndTime: typeof Schema_Number.Type;
};

export const Sort: Codec<Sort> = /* @__PURE__ */ suspend(
  (): Codec<Sort> =>
    Struct({
      FieldName: SortableFieldName,
      Order: SortOrder,
    }).annotate({ identifier: "Sort" }),
);

export type Sort = {
  readonly FieldName: SortableFieldName;
  readonly Order: SortOrder;
};

export const ChatEvent: Codec<ChatEvent> = /* @__PURE__ */ suspend(
  (): Codec<ChatEvent> =>
    Struct({
      Type: ChatEventType,
      ContentType: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
        ),
      ),
      Content: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(16384)),
        ),
      ),
    }).annotate({ identifier: "ChatEvent" }),
);

export type ChatEvent = {
  readonly Type: ChatEventType;
  readonly ContentType?: typeof Schema_String.Type;
  readonly Content?: typeof Schema_String.Type;
};

export const UploadUrlMetadata: Codec<UploadUrlMetadata> =
  /* @__PURE__ */ suspend(
    (): Codec<UploadUrlMetadata> =>
      Struct({
        Url: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
          ),
        ),
        UrlExpiry: optionalKey(optionalRestJsonMember(Schema_String)),
        HeadersToInclude: optionalKey(
          optionalRestJsonMember(UrlMetadataSignedHeaders),
        ),
      }).annotate({ identifier: "UploadUrlMetadata" }),
  );

export type UploadUrlMetadata = {
  readonly Url?: typeof Schema_String.Type;
  readonly UrlExpiry?: typeof Schema_String.Type;
  readonly HeadersToInclude?: UrlMetadataSignedHeaders;
};

export const ParticipantConfiguration: Codec<ParticipantConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<ParticipantConfiguration> =>
      Struct({
        ResponseMode: optionalKey(optionalRestJsonMember(ResponseMode)),
      }).annotate({ identifier: "ParticipantConfiguration" }),
  );

export type ParticipantConfiguration = {
  readonly ResponseMode?: ResponseMode;
};

export const EvaluationContactParticipant: Codec<EvaluationContactParticipant> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationContactParticipant> =>
      Struct({
        ContactParticipantRole: optionalKey(
          optionalRestJsonMember(ContactParticipantRole),
        ),
        ContactParticipantId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
          ),
        ),
      }).annotate({ identifier: "EvaluationContactParticipant" }),
  );

export type EvaluationContactParticipant = {
  readonly ContactParticipantRole?: ContactParticipantRole;
  readonly ContactParticipantId?: typeof Schema_String.Type;
};

export const VoiceRecordingConfiguration: Codec<VoiceRecordingConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<VoiceRecordingConfiguration> =>
      Struct({
        VoiceRecordingTrack: optionalKey(
          optionalRestJsonMember(VoiceRecordingTrack),
        ),
        IvrRecordingTrack: optionalKey(
          optionalRestJsonMember(IvrRecordingTrack),
        ),
      }).annotate({ identifier: "VoiceRecordingConfiguration" }),
  );

export type VoiceRecordingConfiguration = {
  readonly VoiceRecordingTrack?: VoiceRecordingTrack;
  readonly IvrRecordingTrack?: IvrRecordingTrack;
};

export const Endpoint: Codec<Endpoint> = /* @__PURE__ */ suspend(
  (): Codec<Endpoint> =>
    Struct({
      Type: optionalKey(optionalRestJsonMember(EndpointType)),
      Address: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ),
      ),
    }).annotate({ identifier: "Endpoint" }),
);

export type Endpoint = {
  readonly Type?: EndpointType;
  readonly Address?: typeof Schema_String.Type;
};

export const EndpointInfo: Codec<EndpointInfo> = /* @__PURE__ */ suspend(
  (): Codec<EndpointInfo> =>
    Struct({
      Type: optionalKey(optionalRestJsonMember(EndpointType)),
      Address: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ),
      ),
      DisplayName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ),
      ),
    }).annotate({ identifier: "EndpointInfo" }),
);

export type EndpointInfo = {
  readonly Type?: EndpointType;
  readonly Address?: typeof Schema_String.Type;
  readonly DisplayName?: typeof Schema_String.Type;
};

export const EvaluationNotesMap: Codec<EvaluationNotesMap> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationNotesMap> =>
      Schema_Record(Schema_String, EvaluationNote).check(
        isMinProperties(0).annotate({
          expected: "a value with at least 0 entries",
        }),
        isMaxProperties(100).annotate({
          expected: "a value with at most 100 entries",
        }),
        isPropertyNames(
          Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
        ).annotate({
          identifier: "EvaluationNotesMap",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type EvaluationNotesMap = Readonly<
  Record<typeof Schema_String.Type, EvaluationNote>
>;

export const ExtensionConfiguration: Codec<ExtensionConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<ExtensionConfiguration> =>
      Struct({
        AllowedExtensions: Schema_Array(AllowedExtension),
      }).annotate({ identifier: "ExtensionConfiguration" }),
  );

export type ExtensionConfiguration = {
  readonly AllowedExtensions: ReadonlyArray<AllowedExtension>;
};

export const UpdateOutboundEmailContent: Codec<UpdateOutboundEmailContent> =
  /* @__PURE__ */ suspend(
    (): Codec<UpdateOutboundEmailContent> =>
      Struct({
        MessageSourceType: UpdateOutboundEmailMessageSourceType,
        RawMessage: UpdateOutboundRawMessage,
      }).annotate({ identifier: "UpdateOutboundEmailContent" }),
  );

export type UpdateOutboundEmailContent = {
  readonly MessageSourceType: UpdateOutboundEmailMessageSourceType;
  readonly RawMessage: UpdateOutboundRawMessage;
};

export const HierarchyStructureUpdate: Codec<HierarchyStructureUpdate> =
  /* @__PURE__ */ suspend(
    (): Codec<HierarchyStructureUpdate> =>
      Struct({
        LevelOne: optionalKey(optionalRestJsonMember(HierarchyLevelUpdate)),
        LevelTwo: optionalKey(optionalRestJsonMember(HierarchyLevelUpdate)),
        LevelThree: optionalKey(optionalRestJsonMember(HierarchyLevelUpdate)),
        LevelFour: optionalKey(optionalRestJsonMember(HierarchyLevelUpdate)),
        LevelFive: optionalKey(optionalRestJsonMember(HierarchyLevelUpdate)),
      }).annotate({ identifier: "HierarchyStructureUpdate" }),
  );

export type HierarchyStructureUpdate = {
  readonly LevelOne?: HierarchyLevelUpdate;
  readonly LevelTwo?: HierarchyLevelUpdate;
  readonly LevelThree?: HierarchyLevelUpdate;
  readonly LevelFour?: HierarchyLevelUpdate;
  readonly LevelFive?: HierarchyLevelUpdate;
};

export const AnalyticsNumberFilterCondition: Codec<AnalyticsNumberFilterCondition> =
  /* @__PURE__ */ suspend(
    (): Codec<AnalyticsNumberFilterCondition> =>
      Struct({
        Key: Schema_String,
        Comparison: AnalyticsNumberConditionComparison,
        Values: Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ).check(isMinLength(1), isMaxLength(100)),
        FilterKeyType: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(25),
              schemaPattern_6,
            ),
          ),
        ),
        Unit: optionalKey(optionalRestJsonMember(AnalyticsWidgetUnit)),
      }).annotate({ identifier: "AnalyticsNumberFilterCondition" }),
  );

export type AnalyticsNumberFilterCondition = {
  readonly Key: typeof Schema_String.Type;
  readonly Comparison: AnalyticsNumberConditionComparison;
  readonly Values: ReadonlyArray<typeof Schema_Number.Type>;
  readonly FilterKeyType?: typeof Schema_String.Type;
  readonly Unit?: AnalyticsWidgetUnit;
};

export const AnalyticsStringFilterCondition: Codec<AnalyticsStringFilterCondition> =
  /* @__PURE__ */ suspend(
    (): Codec<AnalyticsStringFilterCondition> =>
      Struct({
        Key: Schema_String,
        Comparison: AnalyticsStringConditionComparison,
        Values: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(100)),
          ),
        ),
        FilterKeyType: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(25),
              schemaPattern_6,
            ),
          ),
        ),
      }).annotate({ identifier: "AnalyticsStringFilterCondition" }),
  );

export type AnalyticsStringFilterCondition = {
  readonly Key: typeof Schema_String.Type;
  readonly Comparison: AnalyticsStringConditionComparison;
  readonly Values?: ReadonlyArray<typeof Schema_String.Type>;
  readonly FilterKeyType?: typeof Schema_String.Type;
};

export const AnalyticsBooleanFilterCondition: Codec<AnalyticsBooleanFilterCondition> =
  /* @__PURE__ */ suspend(
    (): Codec<AnalyticsBooleanFilterCondition> =>
      Struct({
        Key: Schema_String,
        Comparison: AnalyticsBooleanConditionComparison,
      }).annotate({ identifier: "AnalyticsBooleanFilterCondition" }),
  );

export type AnalyticsBooleanFilterCondition = {
  readonly Key: typeof Schema_String.Type;
  readonly Comparison: AnalyticsBooleanConditionComparison;
};

export const AnalyticsMetricFilterCondition: Codec<AnalyticsMetricFilterCondition> =
  /* @__PURE__ */ suspend(
    (): Codec<AnalyticsMetricFilterCondition> =>
      Struct({
        MetricAlias: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_49,
        ),
        Comparison: AnalyticsMetricConditionComparison,
        Values: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_Number.annotate({ format: "double" }).check(
                Schema_isFinite(),
              ),
            ).check(isMinLength(1), isMaxLength(100)),
          ),
        ),
      }).annotate({ identifier: "AnalyticsMetricFilterCondition" }),
  );

export type AnalyticsMetricFilterCondition = {
  readonly MetricAlias: typeof Schema_String.Type;
  readonly Comparison: AnalyticsMetricConditionComparison;
  readonly Values?: ReadonlyArray<typeof Schema_Number.Type>;
};

export const AnalyticsTagFilterCondition: Codec<AnalyticsTagFilterCondition> =
  /* @__PURE__ */ suspend(
    (): Codec<AnalyticsTagFilterCondition> =>
      Struct({
        ResourceType: Schema_String,
        Values: optionalKey(
          optionalRestJsonMember(Schema_Array(AnalyticsTagFilterValue)),
        ),
      }).annotate({ identifier: "AnalyticsTagFilterCondition" }),
  );

export type AnalyticsTagFilterCondition = {
  readonly ResourceType: typeof Schema_String.Type;
  readonly Values?: ReadonlyArray<AnalyticsTagFilterValue>;
};

export const AnalyticsWidgetSortOrder: Codec<AnalyticsWidgetSortOrder> =
  /* @__PURE__ */ suspend(
    (): Codec<AnalyticsWidgetSortOrder> =>
      Struct({
        MetricAlias: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(128),
              schemaPattern_49,
            ),
          ),
        ),
        Direction: optionalKey(
          optionalRestJsonMember(AnalyticsWidgetSortDirection),
        ),
      }).annotate({ identifier: "AnalyticsWidgetSortOrder" }),
  );

export type AnalyticsWidgetSortOrder = {
  readonly MetricAlias?: typeof Schema_String.Type;
  readonly Direction?: AnalyticsWidgetSortDirection;
};

export const Reference: Codec<Reference> = /* @__PURE__ */ suspend(
  (): Codec<Reference> =>
    Struct({
      Value: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ default: "" }).check(
            isMinCodePoints(0),
            isMaxCodePoints(4096),
          ),
        ),
      ),
      Type: ReferenceType,
      Status: optionalKey(optionalRestJsonMember(ReferenceStatus)),
      Arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(256),
            schemaPattern_55,
          ),
        ),
      ),
      StatusReason: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(100)),
        ),
      ),
    }).annotate({ identifier: "Reference" }),
);

export type Reference = {
  readonly Value?: typeof Schema_String.Type;
  readonly Type: ReferenceType;
  readonly Status?: ReferenceStatus;
  readonly Arn?: typeof Schema_String.Type;
  readonly StatusReason?: typeof Schema_String.Type;
};

export const AttachmentReference: Codec<AttachmentReference> =
  /* @__PURE__ */ suspend(
    (): Codec<AttachmentReference> =>
      Struct({
        Name: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
          ),
        ),
        Value: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
          ),
        ),
        Status: optionalKey(optionalRestJsonMember(ReferenceStatus)),
        Arn: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinCodePoints(20),
              isMaxCodePoints(256),
              schemaPattern_55,
            ),
          ),
        ),
      }).annotate({ identifier: "AttachmentReference" }),
  );

export type AttachmentReference = {
  readonly Name?: typeof Schema_String.Type;
  readonly Value?: typeof Schema_String.Type;
  readonly Status?: ReferenceStatus;
  readonly Arn?: typeof Schema_String.Type;
};

export const ContactAnalysisReference: Codec<ContactAnalysisReference> =
  /* @__PURE__ */ suspend(
    (): Codec<ContactAnalysisReference> =>
      Struct({
        Name: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
          ),
        ),
        Value: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
          ),
        ),
        Status: optionalKey(optionalRestJsonMember(ReferenceStatus)),
        Arn: optionalKey(optionalRestJsonMember(Schema_String)),
        AnalyticsMode: optionalKey(optionalRestJsonMember(AnalyticsMode)),
        IsRedacted: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      }).annotate({ identifier: "ContactAnalysisReference" }),
  );

export type ContactAnalysisReference = {
  readonly Name?: typeof Schema_String.Type;
  readonly Value?: typeof Schema_String.Type;
  readonly Status?: ReferenceStatus;
  readonly Arn?: typeof Schema_String.Type;
  readonly AnalyticsMode?: AnalyticsMode;
  readonly IsRedacted?: typeof Schema_Boolean.Type;
};

export const VoicemailRecordingReference: Codec<VoicemailRecordingReference> =
  /* @__PURE__ */ suspend(
    (): Codec<VoicemailRecordingReference> =>
      Struct({
        Name: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
          ),
        ),
        Value: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
          ),
        ),
        Status: optionalKey(optionalRestJsonMember(ReferenceStatus)),
        Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      }).annotate({ identifier: "VoicemailRecordingReference" }),
  );

export type VoicemailRecordingReference = {
  readonly Name?: typeof Schema_String.Type;
  readonly Value?: typeof Schema_String.Type;
  readonly Status?: ReferenceStatus;
  readonly Arn?: typeof Schema_String.Type;
};

export const VoicemailAnalysisReference: Codec<VoicemailAnalysisReference> =
  /* @__PURE__ */ suspend(
    (): Codec<VoicemailAnalysisReference> =>
      Struct({
        Name: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
          ),
        ),
        Value: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
          ),
        ),
        Status: optionalKey(optionalRestJsonMember(ReferenceStatus)),
        Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      }).annotate({ identifier: "VoicemailAnalysisReference" }),
  );

export type VoicemailAnalysisReference = {
  readonly Name?: typeof Schema_String.Type;
  readonly Value?: typeof Schema_String.Type;
  readonly Status?: ReferenceStatus;
  readonly Arn?: typeof Schema_String.Type;
};

export const SegmentAttributeValue: Codec<SegmentAttributeValue> =
  /* @__PURE__ */ suspend(
    (): Codec<SegmentAttributeValue> =>
      Struct({
        ValueString: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
          ),
        ),
        ValueMap: optionalKey(optionalRestJsonMember(SegmentAttributeValueMap)),
        ValueInteger: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        ValueList: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend(
                (): Codec<SegmentAttributeValue> => SegmentAttributeValue,
              ),
            ),
          ),
        ),
        ValueArn: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
          ),
        ),
      }).annotate({ identifier: "SegmentAttributeValue" }),
  );

export type SegmentAttributeValue = {
  readonly ValueString?: typeof Schema_String.Type;
  readonly ValueMap?: SegmentAttributeValueMap;
  readonly ValueInteger?: typeof Schema_Number.Type;
  readonly ValueList?: ReadonlyArray<SegmentAttributeValue>;
  readonly ValueArn?: typeof Schema_String.Type;
};

export const ContactSearchSummarySegmentAttributeValue: Codec<ContactSearchSummarySegmentAttributeValue> =
  /* @__PURE__ */ suspend(
    (): Codec<ContactSearchSummarySegmentAttributeValue> =>
      Struct({
        ValueString: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
          ),
        ),
        ValueMap: optionalKey(optionalRestJsonMember(SegmentAttributeValueMap)),
      }).annotate({ identifier: "ContactSearchSummarySegmentAttributeValue" }),
  );

export type ContactSearchSummarySegmentAttributeValue = {
  readonly ValueString?: typeof Schema_String.Type;
  readonly ValueMap?: SegmentAttributeValueMap;
};

export const EvaluationFormScoreThreshold: Codec<EvaluationFormScoreThreshold> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationFormScoreThreshold> =>
      Struct({
        PerformanceCategory: PerformanceCategoryName,
        MinScorePercentage: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double", default: 0 }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        MaxScorePercentage: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double", default: 0 }).check(
              Schema_isFinite(),
            ),
          ),
        ),
      }).annotate({ identifier: "EvaluationFormScoreThreshold" }),
  );

export type EvaluationFormScoreThreshold = {
  readonly PerformanceCategory: PerformanceCategoryName;
  readonly MinScorePercentage?: typeof Schema_Number.Type;
  readonly MaxScorePercentage?: typeof Schema_Number.Type;
};

export const EvaluationScore: Codec<EvaluationScore> = /* @__PURE__ */ suspend(
  (): Codec<EvaluationScore> =>
    Struct({
      Percentage: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double", default: 0 }).check(
            Schema_isFinite(),
          ),
        ),
      ),
      NotApplicable: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      AutomaticFail: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      AppliedWeight: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      EarnedPoints: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      MaxBasePoint: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      PerformanceCategory: optionalKey(
        optionalRestJsonMember(PerformanceCategoryName),
      ),
    }).annotate({ identifier: "EvaluationScore" }),
);

export type EvaluationScore = {
  readonly Percentage?: typeof Schema_Number.Type;
  readonly NotApplicable?: typeof Schema_Boolean.Type;
  readonly AutomaticFail?: typeof Schema_Boolean.Type;
  readonly AppliedWeight?: typeof Schema_Number.Type;
  readonly EarnedPoints?: typeof Schema_Number.Type;
  readonly MaxBasePoint?: typeof Schema_Number.Type;
  readonly PerformanceCategory?: PerformanceCategoryName;
};

export const EvaluationSearchMetadata: Codec<EvaluationSearchMetadata> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationSearchMetadata> =>
      Struct({
        ContactId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        EvaluatorArn: Schema_String,
        ContactAgentId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
          ),
        ),
        CalibrationSessionId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
          ),
        ),
        ScorePercentage: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double", default: 0 }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        ScoreAutomaticFail: optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        ScoreNotApplicable: optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        AutoEvaluationEnabled: optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        AutoEvaluationStatus: optionalKey(
          optionalRestJsonMember(AutoEvaluationStatus),
        ),
        AcknowledgedTime: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        AcknowledgedBy: optionalKey(optionalRestJsonMember(Schema_String)),
        AcknowledgerComment: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(3072)),
          ),
        ),
        SamplingJobId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
          ),
        ),
        ReviewId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
          ),
        ),
        ContactParticipantRole: optionalKey(
          optionalRestJsonMember(ContactParticipantRole),
        ),
        ContactParticipantId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
          ),
        ),
        EarnedPoints: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        MaxBasePoint: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        PerformanceCategory: optionalKey(
          optionalRestJsonMember(PerformanceCategoryName),
        ),
      }).annotate({ identifier: "EvaluationSearchMetadata" }),
  );

export type EvaluationSearchMetadata = {
  readonly ContactId: typeof Schema_String.Type;
  readonly EvaluatorArn: typeof Schema_String.Type;
  readonly ContactAgentId?: typeof Schema_String.Type;
  readonly CalibrationSessionId?: typeof Schema_String.Type;
  readonly ScorePercentage?: typeof Schema_Number.Type;
  readonly ScoreAutomaticFail?: typeof Schema_Boolean.Type;
  readonly ScoreNotApplicable?: typeof Schema_Boolean.Type;
  readonly AutoEvaluationEnabled?: typeof Schema_Boolean.Type;
  readonly AutoEvaluationStatus?: AutoEvaluationStatus;
  readonly AcknowledgedTime?: typeof Schema_Number.Type;
  readonly AcknowledgedBy?: typeof Schema_String.Type;
  readonly AcknowledgerComment?: typeof Schema_String.Type;
  readonly SamplingJobId?: typeof Schema_String.Type;
  readonly ReviewId?: typeof Schema_String.Type;
  readonly ContactParticipantRole?: ContactParticipantRole;
  readonly ContactParticipantId?: typeof Schema_String.Type;
  readonly EarnedPoints?: typeof Schema_Number.Type;
  readonly MaxBasePoint?: typeof Schema_Number.Type;
  readonly PerformanceCategory?: PerformanceCategoryName;
};

export const EvaluationReviewNotificationRecipient: Codec<EvaluationReviewNotificationRecipient> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationReviewNotificationRecipient> =>
      Struct({
        Type: EvaluationReviewNotificationRecipientType,
        Value: EvaluationReviewNotificationRecipientValue,
      }).annotate({ identifier: "EvaluationReviewNotificationRecipient" }),
  );

export type EvaluationReviewNotificationRecipient = {
  readonly Type: EvaluationReviewNotificationRecipientType;
  readonly Value: EvaluationReviewNotificationRecipientValue;
};

export const ExtractionDefinitionNotFoundBehavior: Codec<ExtractionDefinitionNotFoundBehavior> =
  /* @__PURE__ */ suspend(
    (): Codec<ExtractionDefinitionNotFoundBehavior> =>
      Struct({
        Behavior: NotFoundBehaviorType,
        DefaultValue: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
          ),
        ),
      }).annotate({ identifier: "ExtractionDefinitionNotFoundBehavior" }),
  );

export type ExtractionDefinitionNotFoundBehavior = {
  readonly Behavior: NotFoundBehaviorType;
  readonly DefaultValue?: typeof Schema_String.Type;
};

export const RecurrencePattern: Codec<RecurrencePattern> =
  /* @__PURE__ */ suspend(
    (): Codec<RecurrencePattern> =>
      Struct({
        Frequency: RecurrenceFrequency,
        Interval: Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(6).annotate({
            expected: "a value less than or equal to 6",
          }),
        ),
        ByMonth: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_Number.check(
                Schema_isFinite(),
                isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
                isLessThanOrEqualTo(12).annotate({
                  expected: "a value less than or equal to 12",
                }),
              ),
            ),
          ),
        ),
        ByMonthDay: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_Number.check(
                Schema_isFinite(),
                isGreaterThanOrEqualTo(-1).annotate({
                  expected: "a value greater than or equal to -1",
                }),
                isLessThanOrEqualTo(31).annotate({
                  expected: "a value less than or equal to 31",
                }),
              ),
            ),
          ),
        ),
        ByWeekdayOccurrence: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_Number.check(
                Schema_isFinite(),
                isGreaterThanOrEqualTo(-1).annotate({
                  expected: "a value greater than or equal to -1",
                }),
                isLessThanOrEqualTo(4).annotate({
                  expected: "a value less than or equal to 4",
                }),
              ),
            ).check(isMinLength(0), isMaxLength(1)),
          ),
        ),
      }).annotate({ identifier: "RecurrencePattern" }),
  );

export type RecurrencePattern = {
  readonly Frequency: RecurrenceFrequency;
  readonly Interval: typeof Schema_Number.Type;
  readonly ByMonth?: ReadonlyArray<typeof Schema_Number.Type>;
  readonly ByMonthDay?: ReadonlyArray<typeof Schema_Number.Type>;
  readonly ByWeekdayOccurrence?: ReadonlyArray<typeof Schema_Number.Type>;
};

export const ParticipantCapabilities: Codec<ParticipantCapabilities> =
  /* @__PURE__ */ suspend(
    (): Codec<ParticipantCapabilities> =>
      Struct({
        Video: optionalKey(optionalRestJsonMember(VideoCapability)),
        ScreenShare: optionalKey(optionalRestJsonMember(ScreenShareCapability)),
      }).annotate({ identifier: "ParticipantCapabilities" }),
  );

export type ParticipantCapabilities = {
  readonly Video?: VideoCapability;
  readonly ScreenShare?: ScreenShareCapability;
};

export const CrossChannelBehavior: Codec<CrossChannelBehavior> =
  /* @__PURE__ */ suspend(
    (): Codec<CrossChannelBehavior> =>
      Struct({
        BehaviorType: BehaviorType,
      }).annotate({ identifier: "CrossChannelBehavior" }),
  );

export type CrossChannelBehavior = {
  readonly BehaviorType: BehaviorType;
};

export const ExtractInformationActionDefinition: Codec<ExtractInformationActionDefinition> =
  /* @__PURE__ */ suspend(
    (): Codec<ExtractInformationActionDefinition> =>
      Struct({
        RulesExtractionDefinitions: Schema_Array(
          RulesExtractionDefinitionIdentifier,
        ),
      }).annotate({ identifier: "ExtractInformationActionDefinition" }),
  );

export type ExtractInformationActionDefinition = {
  readonly RulesExtractionDefinitions: ReadonlyArray<RulesExtractionDefinitionIdentifier>;
};

export const PreEvaluationFilter: Codec<PreEvaluationFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<PreEvaluationFilter> =>
      Struct({
        ResourceType: PreEvaluationFilterResourceType,
        FilterType: PreEvaluationFilterType,
        FilterKey: Schema_String,
        FilterValue: Schema_String,
        Operator: PreEvaluationFilterOperator,
      }).annotate({ identifier: "PreEvaluationFilter" }),
  );

export type PreEvaluationFilter = {
  readonly ResourceType: PreEvaluationFilterResourceType;
  readonly FilterType: PreEvaluationFilterType;
  readonly FilterKey: typeof Schema_String.Type;
  readonly FilterValue: typeof Schema_String.Type;
  readonly Operator: PreEvaluationFilterOperator;
};

export const SyntheticCustomerPersona: Codec<SyntheticCustomerPersona> =
  /* @__PURE__ */ suspend(
    (): Codec<SyntheticCustomerPersona> =>
      Struct({
        Name: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
          ),
        ),
        CommunicationStyle: optionalKey(
          optionalRestJsonMember(PersonaCommunicationStyle),
        ),
        Language: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
          ),
        ),
        Voice: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
          ),
        ),
        VoiceEngine: optionalKey(optionalRestJsonMember(PersonaVoiceEngine)),
        DomainKnowledge: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
          ),
        ),
        EmotionalState: optionalKey(
          optionalRestJsonMember(PersonaEmotionalState),
        ),
        Cooperativeness: optionalKey(
          optionalRestJsonMember(PersonaCooperativeness),
        ),
      }).annotate({ identifier: "SyntheticCustomerPersona" }),
  );

export type SyntheticCustomerPersona = {
  readonly Name?: typeof Schema_String.Type;
  readonly CommunicationStyle?: PersonaCommunicationStyle;
  readonly Language?: typeof Schema_String.Type;
  readonly Voice?: typeof Schema_String.Type;
  readonly VoiceEngine?: PersonaVoiceEngine;
  readonly DomainKnowledge?: typeof Schema_String.Type;
  readonly EmotionalState?: PersonaEmotionalState;
  readonly Cooperativeness?: PersonaCooperativeness;
};

export const SyntheticCustomerScenario: Codec<SyntheticCustomerScenario> =
  /* @__PURE__ */ suspend(
    (): Codec<SyntheticCustomerScenario> =>
      Struct({
        Name: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
          ),
        ),
        Goal: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
          ),
        ),
        ExpectedOutcome: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
          ),
        ),
        InitialQuery: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(512)),
          ),
        ),
        StopConditions: optionalKey(
          optionalRestJsonMember(ScenarioStopConditions),
        ),
        KnownInputs: optionalKey(
          optionalRestJsonMember(
            Schema_Array(ScenarioKnownInput).check(
              isMinLength(0),
              isMaxLength(20),
            ),
          ),
        ),
      }).annotate({ identifier: "SyntheticCustomerScenario" }),
  );

export type SyntheticCustomerScenario = {
  readonly Name?: typeof Schema_String.Type;
  readonly Goal?: typeof Schema_String.Type;
  readonly ExpectedOutcome?: typeof Schema_String.Type;
  readonly InitialQuery?: typeof Schema_String.Type;
  readonly StopConditions?: ScenarioStopConditions;
  readonly KnownInputs?: ReadonlyArray<ScenarioKnownInput>;
};

export const AdditionalEmailRecipients: Codec<AdditionalEmailRecipients> =
  /* @__PURE__ */ suspend(
    (): Codec<AdditionalEmailRecipients> =>
      Struct({
        ToList: optionalKey(
          optionalRestJsonMember(Schema_Array(EmailRecipient)),
        ),
        CcList: optionalKey(
          optionalRestJsonMember(Schema_Array(EmailRecipient)),
        ),
      }).annotate({ identifier: "AdditionalEmailRecipients" }),
  );

export type AdditionalEmailRecipients = {
  readonly ToList?: ReadonlyArray<EmailRecipient>;
  readonly CcList?: ReadonlyArray<EmailRecipient>;
};

export const ParticipantMetrics: Codec<ParticipantMetrics> =
  /* @__PURE__ */ suspend(
    (): Codec<ParticipantMetrics> =>
      Struct({
        ParticipantId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
          ),
        ),
        ParticipantType: optionalKey(optionalRestJsonMember(ParticipantType)),
        ConversationAbandon: optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        MessagesSent: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        NumResponses: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        MessageLengthInChars: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        TotalResponseTimeInMillis: optionalKey(
          optionalRestJsonMember(
            Schema_Number.check(
              Schema_isFinite(),
              isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
            ),
          ),
        ),
        MaxResponseTimeInMillis: optionalKey(
          optionalRestJsonMember(
            Schema_Number.check(
              Schema_isFinite(),
              isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
            ),
          ),
        ),
        LastMessageTimestamp: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
      }).annotate({ identifier: "ParticipantMetrics" }),
  );

export type ParticipantMetrics = {
  readonly ParticipantId?: typeof Schema_String.Type;
  readonly ParticipantType?: ParticipantType;
  readonly ConversationAbandon?: typeof Schema_Boolean.Type;
  readonly MessagesSent?: typeof Schema_Number.Type;
  readonly NumResponses?: typeof Schema_Number.Type;
  readonly MessageLengthInChars?: typeof Schema_Number.Type;
  readonly TotalResponseTimeInMillis?: typeof Schema_Number.Type;
  readonly MaxResponseTimeInMillis?: typeof Schema_Number.Type;
  readonly LastMessageTimestamp?: typeof Schema_Number.Type;
};

export const RecordingInfo: Codec<RecordingInfo> = /* @__PURE__ */ suspend(
  (): Codec<RecordingInfo> =>
    Struct({
      StorageType: optionalKey(optionalRestJsonMember(StorageType)),
      Location: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
      ),
      MediaStreamType: optionalKey(optionalRestJsonMember(MediaStreamType)),
      ParticipantType: optionalKey(optionalRestJsonMember(ParticipantType)),
      FragmentStartNumber: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(128)),
        ),
      ),
      FragmentStopNumber: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(128)),
        ),
      ),
      StartTimestamp: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      StopTimestamp: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Status: optionalKey(optionalRestJsonMember(RecordingStatus)),
      DeletionReason: optionalKey(optionalRestJsonMember(Schema_String)),
      UnprocessedTranscriptLocation: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
      ),
    }).annotate({ identifier: "RecordingInfo" }),
);

export type RecordingInfo = {
  readonly StorageType?: StorageType;
  readonly Location?: typeof Schema_String.Type;
  readonly MediaStreamType?: MediaStreamType;
  readonly ParticipantType?: ParticipantType;
  readonly FragmentStartNumber?: typeof Schema_String.Type;
  readonly FragmentStopNumber?: typeof Schema_String.Type;
  readonly StartTimestamp?: typeof Schema_Number.Type;
  readonly StopTimestamp?: typeof Schema_Number.Type;
  readonly Status?: RecordingStatus;
  readonly DeletionReason?: typeof Schema_String.Type;
  readonly UnprocessedTranscriptLocation?: typeof Schema_String.Type;
};

export const EvaluationEnablementStatusMap: Codec<EvaluationEnablementStatusMap> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationEnablementStatusMap> =>
      Schema_Record(Schema_String, EvaluationEnablementStatus).check(
        isMinProperties(0).annotate({
          expected: "a value with at least 0 entries",
        }),
        isMaxProperties(100).annotate({
          expected: "a value with at most 100 entries",
        }),
        isPropertyNames(Schema_String).annotate({
          identifier: "EvaluationEnablementStatusMap",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type EvaluationEnablementStatusMap = Readonly<
  Record<typeof Schema_String.Type, EvaluationEnablementStatus>
>;

export const ReplicationStatusSummary: Codec<ReplicationStatusSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<ReplicationStatusSummary> =>
      Struct({
        Region: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinCodePoints(8),
              isMaxCodePoints(31),
              schemaPattern_12,
            ),
          ),
        ),
        ReplicationStatus: optionalKey(
          optionalRestJsonMember(InstanceReplicationStatus),
        ),
        ReplicationStatusReason: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
          ),
        ),
        RegionalAccessUrl: optionalKey(optionalRestJsonMember(Schema_String)),
      }).annotate({ identifier: "ReplicationStatusSummary" }),
  );

export type ReplicationStatusSummary = {
  readonly Region?: typeof Schema_String.Type;
  readonly ReplicationStatus?: InstanceReplicationStatus;
  readonly ReplicationStatusReason?: typeof Schema_String.Type;
  readonly RegionalAccessUrl?: typeof Schema_String.Type;
};

export const AvailableFilter: Codec<AvailableFilter> = /* @__PURE__ */ suspend(
  (): Codec<AvailableFilter> =>
    Struct({
      Id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
        ),
      ),
      Type: optionalKey(optionalRestJsonMember(AvailableFilterType)),
    }).annotate({ identifier: "AvailableFilter" }),
);

export type AvailableFilter = {
  readonly Id?: typeof Schema_String.Type;
  readonly Type?: AvailableFilterType;
};

export const PhoneNumberStatus: Codec<PhoneNumberStatus> =
  /* @__PURE__ */ suspend(
    (): Codec<PhoneNumberStatus> =>
      Struct({
        Status: optionalKey(optionalRestJsonMember(PhoneNumberWorkflowStatus)),
        Message: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(255),
              schemaPattern_3,
            ),
          ),
        ),
      }).annotate({ identifier: "PhoneNumberStatus" }),
  );

export type PhoneNumberStatus = {
  readonly Status?: PhoneNumberWorkflowStatus;
  readonly Message?: typeof Schema_String.Type;
};

export const Dimensions: Codec<Dimensions> = /* @__PURE__ */ suspend(
  (): Codec<Dimensions> =>
    Struct({
      Queue: optionalKey(optionalRestJsonMember(QueueReference)),
      Channel: optionalKey(optionalRestJsonMember(Channel)),
      RoutingProfile: optionalKey(
        optionalRestJsonMember(RoutingProfileReference),
      ),
      RoutingStepExpression: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(3000)),
        ),
      ),
      AgentStatus: optionalKey(optionalRestJsonMember(AgentStatusIdentifier)),
      Subtype: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
        ),
      ),
      ValidationTestType: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "Dimensions" }),
);

export type Dimensions = {
  readonly Queue?: QueueReference;
  readonly Channel?: Channel;
  readonly RoutingProfile?: RoutingProfileReference;
  readonly RoutingStepExpression?: typeof Schema_String.Type;
  readonly AgentStatus?: AgentStatusIdentifier;
  readonly Subtype?: typeof Schema_String.Type;
  readonly ValidationTestType?: typeof Schema_String.Type;
};

export const ContactFilter: Codec<ContactFilter> = /* @__PURE__ */ suspend(
  (): Codec<ContactFilter> =>
    Struct({
      ContactStates: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ContactState).check(isMinLength(0), isMaxLength(9)),
        ),
      ),
    }).annotate({ identifier: "ContactFilter" }),
);

export type ContactFilter = {
  readonly ContactStates?: ReadonlyArray<ContactState>;
};

export const AgentContactReference: Codec<AgentContactReference> =
  /* @__PURE__ */ suspend(
    (): Codec<AgentContactReference> =>
      Struct({
        ContactId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
          ),
        ),
        Channel: optionalKey(optionalRestJsonMember(Channel)),
        InitiationMethod: optionalKey(
          optionalRestJsonMember(ContactInitiationMethod),
        ),
        AgentContactState: optionalKey(optionalRestJsonMember(ContactState)),
        StateStartTimestamp: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        ConnectedToAgentTimestamp: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        Queue: optionalKey(optionalRestJsonMember(QueueReference)),
      }).annotate({ identifier: "AgentContactReference" }),
  );

export type AgentContactReference = {
  readonly ContactId?: typeof Schema_String.Type;
  readonly Channel?: Channel;
  readonly InitiationMethod?: ContactInitiationMethod;
  readonly AgentContactState?: ContactState;
  readonly StateStartTimestamp?: typeof Schema_Number.Type;
  readonly ConnectedToAgentTimestamp?: typeof Schema_Number.Type;
  readonly Queue?: QueueReference;
};

export const HierarchyPathReference: Codec<HierarchyPathReference> =
  /* @__PURE__ */ suspend(
    (): Codec<HierarchyPathReference> =>
      Struct({
        LevelOne: optionalKey(
          optionalRestJsonMember(HierarchyGroupSummaryReference),
        ),
        LevelTwo: optionalKey(
          optionalRestJsonMember(HierarchyGroupSummaryReference),
        ),
        LevelThree: optionalKey(
          optionalRestJsonMember(HierarchyGroupSummaryReference),
        ),
        LevelFour: optionalKey(
          optionalRestJsonMember(HierarchyGroupSummaryReference),
        ),
        LevelFive: optionalKey(
          optionalRestJsonMember(HierarchyGroupSummaryReference),
        ),
      }).annotate({ identifier: "HierarchyPathReference" }),
  );

export type HierarchyPathReference = {
  readonly LevelOne?: HierarchyGroupSummaryReference;
  readonly LevelTwo?: HierarchyGroupSummaryReference;
  readonly LevelThree?: HierarchyGroupSummaryReference;
  readonly LevelFour?: HierarchyGroupSummaryReference;
  readonly LevelFive?: HierarchyGroupSummaryReference;
};

export const OverrideHour: Codec<OverrideHour> = /* @__PURE__ */ suspend(
  (): Codec<OverrideHour> =>
    Struct({
      Start: optionalKey(optionalRestJsonMember(OverrideTimeSlice)),
      End: optionalKey(optionalRestJsonMember(OverrideTimeSlice)),
      OverrideName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_16)),
      ),
      OperationalStatus: optionalKey(optionalRestJsonMember(OperationalStatus)),
    }).annotate({ identifier: "OverrideHour" }),
);

export type OverrideHour = {
  readonly Start?: OverrideTimeSlice;
  readonly End?: OverrideTimeSlice;
  readonly OverrideName?: typeof Schema_String.Type;
  readonly OperationalStatus?: OperationalStatus;
};

export const Threshold: Codec<Threshold> = /* @__PURE__ */ suspend(
  (): Codec<Threshold> =>
    Struct({
      Comparison: optionalKey(optionalRestJsonMember(Comparison)),
      ThresholdValue: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "Threshold" }),
);

export type Threshold = {
  readonly Comparison?: Comparison;
  readonly ThresholdValue?: typeof Schema_Number.Type;
};

export const FilterV2StringCondition: Codec<FilterV2StringCondition> =
  /* @__PURE__ */ suspend(
    (): Codec<FilterV2StringCondition> =>
      Struct({
        Comparison: optionalKey(
          optionalRestJsonMember(FilterV2StringConditionComparisonOperator),
        ),
      }).annotate({ identifier: "FilterV2StringCondition" }),
  );

export type FilterV2StringCondition = {
  readonly Comparison?: FilterV2StringConditionComparisonOperator;
};

export const EvaluationFormAIVersionLifecycle: Codec<EvaluationFormAIVersionLifecycle> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationFormAIVersionLifecycle> =>
      Struct({
        Status: EvaluationFormAIVersionStatus,
        StartOfLifeTime: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        EndOfLifeTime: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
      }).annotate({ identifier: "EvaluationFormAIVersionLifecycle" }),
  );

export type EvaluationFormAIVersionLifecycle = {
  readonly Status: EvaluationFormAIVersionStatus;
  readonly StartOfLifeTime: typeof Schema_Number.Type;
  readonly EndOfLifeTime?: typeof Schema_Number.Type;
};

export const ControlPlaneTagFilter: Codec<ControlPlaneTagFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<ControlPlaneTagFilter> =>
      Struct({
        OrConditions: optionalKey(
          optionalRestJsonMember(Schema_Array(Schema_Array(TagCondition))),
        ),
        AndConditions: optionalKey(
          optionalRestJsonMember(Schema_Array(TagCondition)),
        ),
        TagCondition: optionalKey(optionalRestJsonMember(TagCondition)),
      }).annotate({ identifier: "ControlPlaneTagFilter" }),
  );

export type ControlPlaneTagFilter = {
  readonly OrConditions?: ReadonlyArray<ReadonlyArray<TagCondition>>;
  readonly AndConditions?: ReadonlyArray<TagCondition>;
  readonly TagCondition?: TagCondition;
};

export const CategoriesAttributeAndCondition: Codec<CategoriesAttributeAndCondition> =
  /* @__PURE__ */ suspend(
    (): Codec<CategoriesAttributeAndCondition> =>
      Struct({
        TagConditions: optionalKey(
          optionalRestJsonMember(Schema_Array(TagCondition)),
        ),
      }).annotate({ identifier: "CategoriesAttributeAndCondition" }),
  );

export type CategoriesAttributeAndCondition = {
  readonly TagConditions?: ReadonlyArray<TagCondition>;
};

export const CommonAttributeAndCondition: Codec<CommonAttributeAndCondition> =
  /* @__PURE__ */ suspend(
    (): Codec<CommonAttributeAndCondition> =>
      Struct({
        TagConditions: optionalKey(
          optionalRestJsonMember(Schema_Array(TagCondition)),
        ),
      }).annotate({ identifier: "CommonAttributeAndCondition" }),
  );

export type CommonAttributeAndCondition = {
  readonly TagConditions?: ReadonlyArray<TagCondition>;
};

export const RuleAttributeAndCondition: Codec<RuleAttributeAndCondition> =
  /* @__PURE__ */ suspend(
    (): Codec<RuleAttributeAndCondition> =>
      Struct({
        TagConditions: optionalKey(
          optionalRestJsonMember(Schema_Array(TagCondition)),
        ),
      }).annotate({ identifier: "RuleAttributeAndCondition" }),
  );

export type RuleAttributeAndCondition = {
  readonly TagConditions?: ReadonlyArray<TagCondition>;
};

export const RealTimeContactAnalysisSegmentEvent: Codec<RealTimeContactAnalysisSegmentEvent> =
  /* @__PURE__ */ suspend(
    (): Codec<RealTimeContactAnalysisSegmentEvent> =>
      Struct({
        Id: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ParticipantId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
          ),
        ),
        ParticipantRole: optionalKey(optionalRestJsonMember(ParticipantRole)),
        DisplayName: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
          ),
        ),
        EventType: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        Time: RealTimeContactAnalysisTimeData,
      }).annotate({ identifier: "RealTimeContactAnalysisSegmentEvent" }),
  );

export type RealTimeContactAnalysisSegmentEvent = {
  readonly Id: typeof Schema_String.Type;
  readonly ParticipantId?: typeof Schema_String.Type;
  readonly ParticipantRole?: ParticipantRole;
  readonly DisplayName?: typeof Schema_String.Type;
  readonly EventType: typeof Schema_String.Type;
  readonly Time: RealTimeContactAnalysisTimeData;
};

export const RealTimeContactAnalysisSegmentPostContactSummary: Codec<RealTimeContactAnalysisSegmentPostContactSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<RealTimeContactAnalysisSegmentPostContactSummary> =>
      Struct({
        Content: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(1270)),
          ),
        ),
        Status: RealTimeContactAnalysisPostContactSummaryStatus,
        FailureCode: optionalKey(
          optionalRestJsonMember(
            RealTimeContactAnalysisPostContactSummaryFailureCode,
          ),
        ),
      }).annotate({
        identifier: "RealTimeContactAnalysisSegmentPostContactSummary",
      }),
  );

export type RealTimeContactAnalysisSegmentPostContactSummary = {
  readonly Content?: typeof Schema_String.Type;
  readonly Status: RealTimeContactAnalysisPostContactSummaryStatus;
  readonly FailureCode?: RealTimeContactAnalysisPostContactSummaryFailureCode;
};

export const StringCondition: Codec<StringCondition> = /* @__PURE__ */ suspend(
  (): Codec<StringCondition> =>
    Struct({
      FieldName: optionalKey(optionalRestJsonMember(Schema_String)),
      Value: optionalKey(optionalRestJsonMember(Schema_String)),
      ComparisonType: optionalKey(optionalRestJsonMember(StringComparisonType)),
    }).annotate({ identifier: "StringCondition" }),
);

export type StringCondition = {
  readonly FieldName?: typeof Schema_String.Type;
  readonly Value?: typeof Schema_String.Type;
  readonly ComparisonType?: StringComparisonType;
};

export const TagSearchCondition: Codec<TagSearchCondition> =
  /* @__PURE__ */ suspend(
    (): Codec<TagSearchCondition> =>
      Struct({
        tagKey: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(128)),
          ),
        ),
        tagValue: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
          ),
        ),
        tagKeyComparisonType: optionalKey(
          optionalRestJsonMember(StringComparisonType),
        ),
        tagValueComparisonType: optionalKey(
          optionalRestJsonMember(StringComparisonType),
        ),
      }).annotate({ identifier: "TagSearchCondition" }),
  );

export type TagSearchCondition = {
  readonly tagKey?: typeof Schema_String.Type;
  readonly tagValue?: typeof Schema_String.Type;
  readonly tagKeyComparisonType?: StringComparisonType;
  readonly tagValueComparisonType?: StringComparisonType;
};

export const DateTimeCondition: Codec<DateTimeCondition> =
  /* @__PURE__ */ suspend(
    (): Codec<DateTimeCondition> =>
      Struct({
        FieldName: optionalKey(optionalRestJsonMember(Schema_String)),
        MinValue: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_58)),
        ),
        MaxValue: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_58)),
        ),
        ComparisonType: optionalKey(
          optionalRestJsonMember(DateTimeComparisonType),
        ),
      }).annotate({ identifier: "DateTimeCondition" }),
  );

export type DateTimeCondition = {
  readonly FieldName?: typeof Schema_String.Type;
  readonly MinValue?: typeof Schema_String.Type;
  readonly MaxValue?: typeof Schema_String.Type;
  readonly ComparisonType?: DateTimeComparisonType;
};

export const NumberCondition: Codec<NumberCondition> = /* @__PURE__ */ suspend(
  (): Codec<NumberCondition> =>
    Struct({
      FieldName: optionalKey(optionalRestJsonMember(Schema_String)),
      MinValue: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      MaxValue: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      ComparisonType: optionalKey(optionalRestJsonMember(NumberComparisonType)),
    }).annotate({ identifier: "NumberCondition" }),
);

export type NumberCondition = {
  readonly FieldName?: typeof Schema_String.Type;
  readonly MinValue?: typeof Schema_Number.Type;
  readonly MaxValue?: typeof Schema_Number.Type;
  readonly ComparisonType?: NumberComparisonType;
};

export const BooleanCondition: Codec<BooleanCondition> =
  /* @__PURE__ */ suspend(
    (): Codec<BooleanCondition> =>
      Struct({
        FieldName: optionalKey(optionalRestJsonMember(Schema_String)),
        ComparisonType: optionalKey(
          optionalRestJsonMember(BooleanComparisonType),
        ),
      }).annotate({ identifier: "BooleanCondition" }),
  );

export type BooleanCondition = {
  readonly FieldName?: typeof Schema_String.Type;
  readonly ComparisonType?: BooleanComparisonType;
};

export const DecimalCondition: Codec<DecimalCondition> =
  /* @__PURE__ */ suspend(
    (): Codec<DecimalCondition> =>
      Struct({
        FieldName: optionalKey(optionalRestJsonMember(Schema_String)),
        MinValue: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        MaxValue: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        ComparisonType: optionalKey(
          optionalRestJsonMember(DecimalComparisonType),
        ),
      }).annotate({ identifier: "DecimalCondition" }),
  );

export type DecimalCondition = {
  readonly FieldName?: typeof Schema_String.Type;
  readonly MinValue?: typeof Schema_Number.Type;
  readonly MaxValue?: typeof Schema_Number.Type;
  readonly ComparisonType?: DecimalComparisonType;
};

export const NameCriteria: Codec<NameCriteria> = /* @__PURE__ */ suspend(
  (): Codec<NameCriteria> =>
    Struct({
      SearchText: Schema_Array(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(128),
        ),
      ).check(isMinLength(0), isMaxLength(100)),
      MatchType: SearchContactsMatchType,
    }).annotate({ identifier: "NameCriteria" }),
);

export type NameCriteria = {
  readonly SearchText: ReadonlyArray<typeof Schema_String.Type>;
  readonly MatchType: SearchContactsMatchType;
};

export const TranscriptCriteria: Codec<TranscriptCriteria> =
  /* @__PURE__ */ suspend(
    (): Codec<TranscriptCriteria> =>
      Struct({
        ParticipantRole: ParticipantRole,
        SearchText: Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(0),
            isMaxCodePoints(128),
          ),
        ).check(isMinLength(0), isMaxLength(100)),
        MatchType: SearchContactsMatchType,
      }).annotate({ identifier: "TranscriptCriteria" }),
  );

export type TranscriptCriteria = {
  readonly ParticipantRole: ParticipantRole;
  readonly SearchText: ReadonlyArray<typeof Schema_String.Type>;
  readonly MatchType: SearchContactsMatchType;
};

export const SearchableAgentCriteriaStep: Codec<SearchableAgentCriteriaStep> =
  /* @__PURE__ */ suspend(
    (): Codec<SearchableAgentCriteriaStep> =>
      Struct({
        AgentIds: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
            ).check(isMinLength(0), isMaxLength(100)),
          ),
        ),
        MatchType: optionalKey(optionalRestJsonMember(SearchContactsMatchType)),
      }).annotate({ identifier: "SearchableAgentCriteriaStep" }),
  );

export type SearchableAgentCriteriaStep = {
  readonly AgentIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly MatchType?: SearchContactsMatchType;
};

export const SearchableContactAttributes: Codec<SearchableContactAttributes> =
  /* @__PURE__ */ suspend(
    (): Codec<SearchableContactAttributes> =>
      Struct({
        Criteria: Schema_Array(SearchableContactAttributesCriteria).check(
          isMinLength(0),
          isMaxLength(15),
        ),
        MatchType: optionalKey(optionalRestJsonMember(SearchContactsMatchType)),
      }).annotate({ identifier: "SearchableContactAttributes" }),
  );

export type SearchableContactAttributes = {
  readonly Criteria: ReadonlyArray<SearchableContactAttributesCriteria>;
  readonly MatchType?: SearchContactsMatchType;
};

export const SearchableSegmentAttributes: Codec<SearchableSegmentAttributes> =
  /* @__PURE__ */ suspend(
    (): Codec<SearchableSegmentAttributes> =>
      Struct({
        Criteria: Schema_Array(SearchableSegmentAttributesCriteria).check(
          isMinLength(1),
          isMaxLength(15),
        ),
        MatchType: optionalKey(optionalRestJsonMember(SearchContactsMatchType)),
      }).annotate({ identifier: "SearchableSegmentAttributes" }),
  );

export type SearchableSegmentAttributes = {
  readonly Criteria: ReadonlyArray<SearchableSegmentAttributesCriteria>;
  readonly MatchType?: SearchContactsMatchType;
};

export const ContactSearchSummaryAiAgentInfo: Codec<ContactSearchSummaryAiAgentInfo> =
  /* @__PURE__ */ suspend(
    (): Codec<ContactSearchSummaryAiAgentInfo> =>
      Struct({
        AiAgentVersionId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(128)),
          ),
        ),
        AiAgentEscalated: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        AiUseCase: optionalKey(optionalRestJsonMember(AiUseCase)),
      }).annotate({ identifier: "ContactSearchSummaryAiAgentInfo" }),
  );

export type ContactSearchSummaryAiAgentInfo = {
  readonly AiAgentVersionId?: typeof Schema_String.Type;
  readonly AiAgentEscalated?: typeof Schema_Boolean.Type;
  readonly AiUseCase?: AiUseCase;
};

export const AiAgentInfo: Codec<AiAgentInfo> = /* @__PURE__ */ suspend(
  (): Codec<AiAgentInfo> =>
    Struct({
      AiUseCase: optionalKey(optionalRestJsonMember(AiUseCase)),
      AiAgentVersionId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(128)),
        ),
      ),
      AiAgentEscalated: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }).annotate({ identifier: "AiAgentInfo" }),
);

export type AiAgentInfo = {
  readonly AiUseCase?: AiUseCase;
  readonly AiAgentVersionId?: typeof Schema_String.Type;
  readonly AiAgentEscalated?: typeof Schema_Boolean.Type;
};

export const AiAgentSearchCriteria: Codec<AiAgentSearchCriteria> =
  /* @__PURE__ */ suspend(
    (): Codec<AiAgentSearchCriteria> =>
      Struct({
        Id: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(128),
              schemaPattern_54,
            ),
          ),
        ),
        VersionNumber: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        AiAgentEscalated: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        AiUseCase: optionalKey(optionalRestJsonMember(AiUseCase)),
      }).annotate({ identifier: "AiAgentSearchCriteria" }),
  );

export type AiAgentSearchCriteria = {
  readonly Id?: typeof Schema_String.Type;
  readonly VersionNumber?: typeof Schema_Number.Type;
  readonly AiAgentEscalated?: typeof Schema_Boolean.Type;
  readonly AiUseCase?: AiUseCase;
};

export const DateCondition: Codec<DateCondition> = /* @__PURE__ */ suspend(
  (): Codec<DateCondition> =>
    Struct({
      FieldName: optionalKey(optionalRestJsonMember(Schema_String)),
      Value: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
      ),
      ComparisonType: optionalKey(optionalRestJsonMember(DateComparisonType)),
    }).annotate({ identifier: "DateCondition" }),
);

export type DateCondition = {
  readonly FieldName?: typeof Schema_String.Type;
  readonly Value?: typeof Schema_String.Type;
  readonly ComparisonType?: DateComparisonType;
};

export const HierarchyGroupCondition: Codec<HierarchyGroupCondition> =
  /* @__PURE__ */ suspend(
    (): Codec<HierarchyGroupCondition> =>
      Struct({
        Value: optionalKey(optionalRestJsonMember(Schema_String)),
        HierarchyGroupMatchType: optionalKey(
          optionalRestJsonMember(HierarchyGroupMatchType),
        ),
      }).annotate({ identifier: "HierarchyGroupCondition" }),
  );

export type HierarchyGroupCondition = {
  readonly Value?: typeof Schema_String.Type;
  readonly HierarchyGroupMatchType?: HierarchyGroupMatchType;
};

export const SentimentConfiguration: Codec<SentimentConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<SentimentConfiguration> =>
      Struct({
        Behavior: Behavior,
      }).annotate({ identifier: "SentimentConfiguration" }),
  );

export type SentimentConfiguration = {
  readonly Behavior: Behavior;
};

export const RulesConfiguration: Codec<RulesConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<RulesConfiguration> =>
      Struct({
        Behavior: optionalKey(optionalRestJsonMember(Behavior)),
      }).annotate({ identifier: "RulesConfiguration" }),
  );

export type RulesConfiguration = {
  readonly Behavior?: Behavior;
};

export const RedactionConfiguration: Codec<RedactionConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<RedactionConfiguration> =>
      Struct({
        Behavior: Behavior,
        Policy: Policy,
        Entities: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(isMinLength(1))),
          ),
        ),
        MaskMode: optionalKey(optionalRestJsonMember(MaskMode)),
      }).annotate({ identifier: "RedactionConfiguration" }),
  );

export type RedactionConfiguration = {
  readonly Behavior: Behavior;
  readonly Policy: Policy;
  readonly Entities?: ReadonlyArray<typeof Schema_String.Type>;
  readonly MaskMode?: MaskMode;
};

export const SummaryConfiguration: Codec<SummaryConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<SummaryConfiguration> =>
      Struct({
        SummaryModes: Schema_Array(SummaryMode).check(
          isMinLength(0),
          isMaxLength(2),
        ),
      }).annotate({ identifier: "SummaryConfiguration" }),
  );

export type SummaryConfiguration = {
  readonly SummaryModes: ReadonlyArray<SummaryMode>;
};

export const InboundRawMessage: Codec<InboundRawMessage> =
  /* @__PURE__ */ suspend(
    (): Codec<InboundRawMessage> =>
      Struct({
        Subject: Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(998),
        ),
        Body: Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(5242880),
        ),
        ContentType: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
        Headers: optionalKey(optionalRestJsonMember(EmailHeaders)),
      }).annotate({ identifier: "InboundRawMessage" }),
  );

export type InboundRawMessage = {
  readonly Subject: typeof Schema_String.Type;
  readonly Body: typeof Schema_String.Type;
  readonly ContentType: typeof Schema_String.Type;
  readonly Headers?: EmailHeaders;
};

export const EvaluationAnswerInput: Codec<EvaluationAnswerInput> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationAnswerInput> =>
      Struct({
        Value: optionalKey(optionalRestJsonMember(EvaluationAnswerData)),
      }).annotate({ identifier: "EvaluationAnswerInput" }),
  );

export type EvaluationAnswerInput = {
  readonly Value?: EvaluationAnswerData;
};

export const EncryptionConfig: Codec<EncryptionConfig> =
  /* @__PURE__ */ suspend(
    (): Codec<EncryptionConfig> =>
      Struct({
        EncryptionType: EncryptionType,
        KeyId: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      }).annotate({ identifier: "EncryptionConfig" }),
  );

export type EncryptionConfig = {
  readonly EncryptionType: EncryptionType;
  readonly KeyId: typeof Schema_String.Type;
};

export const EvaluationFormMetricConfiguration: Codec<EvaluationFormMetricConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationFormMetricConfiguration> =>
      Struct({
        MetricType: EvaluationFormMetricType,
        MetricName: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_60,
        ),
      }).annotate({ identifier: "EvaluationFormMetricConfiguration" }),
  );

export type EvaluationFormMetricConfiguration = {
  readonly MetricType: EvaluationFormMetricType;
  readonly MetricName: typeof Schema_String.Type;
};

export const CrossChannelWorkloadBehavior: Codec<CrossChannelWorkloadBehavior> =
  /* @__PURE__ */ suspend(
    (): Codec<CrossChannelWorkloadBehavior> =>
      Struct({
        ChannelWorkloadBehaviorType: optionalKey(
          optionalRestJsonMember(ChannelWorkloadBehaviorType),
        ),
      }).annotate({ identifier: "CrossChannelWorkloadBehavior" }),
  );

export type CrossChannelWorkloadBehavior = {
  readonly ChannelWorkloadBehaviorType?: ChannelWorkloadBehaviorType;
};

export const NotificationRecipientType: Codec<NotificationRecipientType> =
  /* @__PURE__ */ suspend(
    (): Codec<NotificationRecipientType> =>
      Struct({
        UserTags: optionalKey(optionalRestJsonMember(UserTagMap)),
        UserIds: optionalKey(
          optionalRestJsonMember(Schema_Array(Schema_String)),
        ),
      }).annotate({ identifier: "NotificationRecipientType" }),
  );

export type NotificationRecipientType = {
  readonly UserTags?: UserTagMap;
  readonly UserIds?: ReadonlyArray<typeof Schema_String.Type>;
};

export const AutoEvaluationParticipantSelection: Codec<AutoEvaluationParticipantSelection> =
  /* @__PURE__ */ suspend(
    (): Codec<AutoEvaluationParticipantSelection> =>
      Struct({
        ParticipantType: AutoEvaluationParticipantType,
        SelectionMode: AutoEvaluationParticipantSelectionMode,
        ParticipantIdentifiers: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
            ).check(isMinLength(1), isMaxLength(100)),
          ),
        ),
      }).annotate({ identifier: "AutoEvaluationParticipantSelection" }),
  );

export type AutoEvaluationParticipantSelection = {
  readonly ParticipantType: AutoEvaluationParticipantType;
  readonly SelectionMode: AutoEvaluationParticipantSelectionMode;
  readonly ParticipantIdentifiers?: ReadonlyArray<typeof Schema_String.Type>;
};

export const WorkspaceThemePalette: Codec<WorkspaceThemePalette> =
  /* @__PURE__ */ suspend(
    (): Codec<WorkspaceThemePalette> =>
      Struct({
        Header: optionalKey(optionalRestJsonMember(PaletteHeader)),
        Navigation: optionalKey(optionalRestJsonMember(PaletteNavigation)),
        Canvas: optionalKey(optionalRestJsonMember(PaletteCanvas)),
        Primary: optionalKey(optionalRestJsonMember(PalettePrimary)),
      }).annotate({ identifier: "WorkspaceThemePalette" }),
  );

export type WorkspaceThemePalette = {
  readonly Header?: PaletteHeader;
  readonly Navigation?: PaletteNavigation;
  readonly Canvas?: PaletteCanvas;
  readonly Primary?: PalettePrimary;
};

export const WorkspaceThemeImages: Codec<WorkspaceThemeImages> =
  /* @__PURE__ */ suspend(
    (): Codec<WorkspaceThemeImages> =>
      Struct({
        Logo: optionalKey(optionalRestJsonMember(ImagesLogo)),
      }).annotate({ identifier: "WorkspaceThemeImages" }),
  );

export type WorkspaceThemeImages = {
  readonly Logo?: ImagesLogo;
};

export const HierarchyGroups: Codec<HierarchyGroups> = /* @__PURE__ */ suspend(
  (): Codec<HierarchyGroups> =>
    Struct({
      Level1: optionalKey(optionalRestJsonMember(AgentHierarchyGroup)),
      Level2: optionalKey(optionalRestJsonMember(AgentHierarchyGroup)),
      Level3: optionalKey(optionalRestJsonMember(AgentHierarchyGroup)),
      Level4: optionalKey(optionalRestJsonMember(AgentHierarchyGroup)),
      Level5: optionalKey(optionalRestJsonMember(AgentHierarchyGroup)),
    }).annotate({ identifier: "HierarchyGroups" }),
);

export type HierarchyGroups = {
  readonly Level1?: AgentHierarchyGroup;
  readonly Level2?: AgentHierarchyGroup;
  readonly Level3?: AgentHierarchyGroup;
  readonly Level4?: AgentHierarchyGroup;
  readonly Level5?: AgentHierarchyGroup;
};

export const StateTransition: Codec<StateTransition> = /* @__PURE__ */ suspend(
  (): Codec<StateTransition> =>
    Struct({
      State: optionalKey(optionalRestJsonMember(ParticipantState)),
      StateStartTimestamp: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      StateEndTimestamp: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "StateTransition" }),
);

export type StateTransition = {
  readonly State?: ParticipantState;
  readonly StateStartTimestamp?: typeof Schema_Number.Type;
  readonly StateEndTimestamp?: typeof Schema_Number.Type;
};

export const AgentQualityMetrics: Codec<AgentQualityMetrics> =
  /* @__PURE__ */ suspend(
    (): Codec<AgentQualityMetrics> =>
      Struct({
        Audio: optionalKey(optionalRestJsonMember(AudioQualityMetricsInfo)),
      }).annotate({ identifier: "AgentQualityMetrics" }),
  );

export type AgentQualityMetrics = {
  readonly Audio?: AudioQualityMetricsInfo;
};

export const CustomerQualityMetrics: Codec<CustomerQualityMetrics> =
  /* @__PURE__ */ suspend(
    (): Codec<CustomerQualityMetrics> =>
      Struct({
        Audio: optionalKey(optionalRestJsonMember(AudioQualityMetricsInfo)),
      }).annotate({ identifier: "CustomerQualityMetrics" }),
  );

export type CustomerQualityMetrics = {
  readonly Audio?: AudioQualityMetricsInfo;
};

export const ContactEvaluation: Codec<ContactEvaluation> =
  /* @__PURE__ */ suspend(
    (): Codec<ContactEvaluation> =>
      Struct({
        FormId: optionalKey(optionalRestJsonMember(Schema_String)),
        EvaluationArn: optionalKey(optionalRestJsonMember(Schema_String)),
        Status: optionalKey(optionalRestJsonMember(Status)),
        StartTimestamp: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        EndTimestamp: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        DeleteTimestamp: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        ExportLocation: optionalKey(optionalRestJsonMember(Schema_String)),
      }).annotate({ identifier: "ContactEvaluation" }),
  );

export type ContactEvaluation = {
  readonly FormId?: typeof Schema_String.Type;
  readonly EvaluationArn?: typeof Schema_String.Type;
  readonly Status?: Status;
  readonly StartTimestamp?: typeof Schema_Number.Type;
  readonly EndTimestamp?: typeof Schema_Number.Type;
  readonly DeleteTimestamp?: typeof Schema_Number.Type;
  readonly ExportLocation?: typeof Schema_String.Type;
};

export const EvaluationReviewMetadata: Codec<EvaluationReviewMetadata> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationReviewMetadata> =>
      Struct({
        ReviewId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
          ),
        ),
        RequestedTime: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        RequestedBy: optionalKey(optionalRestJsonMember(Schema_String)),
        CreatedTime: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double", default: 0 }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        CreatedBy: optionalKey(
          optionalRestJsonMember(Schema_String.annotate({ default: "n/a" })),
        ),
        ReviewRequestComments: Schema_Array(
          EvaluationReviewRequestComment,
        ).check(isMinLength(0), isMaxLength(1)),
      }).annotate({ identifier: "EvaluationReviewMetadata" }),
  );

export type EvaluationReviewMetadata = {
  readonly ReviewId?: typeof Schema_String.Type;
  readonly RequestedTime?: typeof Schema_Number.Type;
  readonly RequestedBy?: typeof Schema_String.Type;
  readonly CreatedTime?: typeof Schema_Number.Type;
  readonly CreatedBy?: typeof Schema_String.Type;
  readonly ReviewRequestComments: ReadonlyArray<EvaluationReviewRequestComment>;
};

export const EvaluationFormItemEnablementSource: Codec<EvaluationFormItemEnablementSource> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationFormItemEnablementSource> =>
      Struct({
        Type: EvaluationFormItemEnablementSourceType,
        RefId: optionalKey(optionalRestJsonMember(Schema_String)),
        ContactField: optionalKey(
          optionalRestJsonMember(EvaluationFormContactField),
        ),
        ContactAttributeKey: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(32767)),
          ),
        ),
        SegmentAttributeKey: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
          ),
        ),
        EvaluationMetadataField: optionalKey(
          optionalRestJsonMember(EvaluationFormEvaluationMetadataField),
        ),
        AiMetricsField: optionalKey(
          optionalRestJsonMember(EvaluationFormAiMetricsField),
        ),
      }).annotate({ identifier: "EvaluationFormItemEnablementSource" }),
  );

export type EvaluationFormItemEnablementSource = {
  readonly Type: EvaluationFormItemEnablementSourceType;
  readonly RefId?: typeof Schema_String.Type;
  readonly ContactField?: EvaluationFormContactField;
  readonly ContactAttributeKey?: typeof Schema_String.Type;
  readonly SegmentAttributeKey?: typeof Schema_String.Type;
  readonly EvaluationMetadataField?: EvaluationFormEvaluationMetadataField;
  readonly AiMetricsField?: EvaluationFormAiMetricsField;
};

export const EvaluationFormItemEnablementSourceValue: Codec<EvaluationFormItemEnablementSourceValue> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationFormItemEnablementSourceValue> =>
      Struct({
        Type: EvaluationFormItemEnablementSourceValueType,
        RefId: optionalKey(optionalRestJsonMember(Schema_String)),
        StringValue: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(512)),
          ),
        ),
        NumericValue: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        BooleanValue: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        DateTimeValue: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
      }).annotate({ identifier: "EvaluationFormItemEnablementSourceValue" }),
  );

export type EvaluationFormItemEnablementSourceValue = {
  readonly Type: EvaluationFormItemEnablementSourceValueType;
  readonly RefId?: typeof Schema_String.Type;
  readonly StringValue?: typeof Schema_String.Type;
  readonly NumericValue?: typeof Schema_Number.Type;
  readonly BooleanValue?: typeof Schema_Boolean.Type;
  readonly DateTimeValue?: typeof Schema_Number.Type;
};

export const RealTimeContactAnalysisTranscriptItemRedaction: Codec<RealTimeContactAnalysisTranscriptItemRedaction> =
  /* @__PURE__ */ suspend(
    (): Codec<RealTimeContactAnalysisTranscriptItemRedaction> =>
      Struct({
        CharacterOffsets: optionalKey(
          optionalRestJsonMember(
            Schema_Array(RealTimeContactAnalysisCharacterInterval),
          ),
        ),
      }).annotate({
        identifier: "RealTimeContactAnalysisTranscriptItemRedaction",
      }),
  );

export type RealTimeContactAnalysisTranscriptItemRedaction = {
  readonly CharacterOffsets?: ReadonlyArray<RealTimeContactAnalysisCharacterInterval>;
};

export const RealTimeContactAnalysisTranscriptItemWithContent: Codec<RealTimeContactAnalysisTranscriptItemWithContent> =
  /* @__PURE__ */ suspend(
    (): Codec<RealTimeContactAnalysisTranscriptItemWithContent> =>
      Struct({
        Content: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(16384)),
          ),
        ),
        Id: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        CharacterOffsets: optionalKey(
          optionalRestJsonMember(RealTimeContactAnalysisCharacterInterval),
        ),
      }).annotate({
        identifier: "RealTimeContactAnalysisTranscriptItemWithContent",
      }),
  );

export type RealTimeContactAnalysisTranscriptItemWithContent = {
  readonly Content?: typeof Schema_String.Type;
  readonly Id: typeof Schema_String.Type;
  readonly CharacterOffsets?: RealTimeContactAnalysisCharacterInterval;
};

export const RealTimeContactAnalysisTranscriptItemWithCharacterOffsets: Codec<RealTimeContactAnalysisTranscriptItemWithCharacterOffsets> =
  /* @__PURE__ */ suspend(
    (): Codec<RealTimeContactAnalysisTranscriptItemWithCharacterOffsets> =>
      Struct({
        Id: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        CharacterOffsets: optionalKey(
          optionalRestJsonMember(RealTimeContactAnalysisCharacterInterval),
        ),
      }).annotate({
        identifier: "RealTimeContactAnalysisTranscriptItemWithCharacterOffsets",
      }),
  );

export type RealTimeContactAnalysisTranscriptItemWithCharacterOffsets = {
  readonly Id: typeof Schema_String.Type;
  readonly CharacterOffsets?: RealTimeContactAnalysisCharacterInterval;
};

export const RealTimeContactAnalysisAttachment: Codec<RealTimeContactAnalysisAttachment> =
  /* @__PURE__ */ suspend(
    (): Codec<RealTimeContactAnalysisAttachment> =>
      Struct({
        AttachmentName: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
        ),
        ContentType: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
          ),
        ),
        AttachmentId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        Status: optionalKey(optionalRestJsonMember(ArtifactStatus)),
      }).annotate({ identifier: "RealTimeContactAnalysisAttachment" }),
  );

export type RealTimeContactAnalysisAttachment = {
  readonly AttachmentName: typeof Schema_String.Type;
  readonly ContentType?: typeof Schema_String.Type;
  readonly AttachmentId: typeof Schema_String.Type;
  readonly Status?: ArtifactStatus;
};

export const ContactEvaluationAttributeCondition: Codec<ContactEvaluationAttributeCondition> =
  /* @__PURE__ */ suspend(
    (): Codec<ContactEvaluationAttributeCondition> =>
      Struct({
        AttributeKey: optionalKey(
          optionalRestJsonMember(ContactEvaluationAttributeKey),
        ),
        AttributeValue: optionalKey(
          optionalRestJsonMember(ContactEvaluationAttributeValue),
        ),
        ComparisonType: optionalKey(
          optionalRestJsonMember(ContactEvaluationAttributeComparisonType),
        ),
      }).annotate({ identifier: "ContactEvaluationAttributeCondition" }),
  );

export type ContactEvaluationAttributeCondition = {
  readonly AttributeKey?: ContactEvaluationAttributeKey;
  readonly AttributeValue?: ContactEvaluationAttributeValue;
  readonly ComparisonType?: ContactEvaluationAttributeComparisonType;
};

export const RecommenderConfig: Codec<RecommenderConfig> =
  /* @__PURE__ */ suspend(
    (): Codec<RecommenderConfig> =>
      Struct({
        DomainName: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        RecommenderName: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
        ),
        Context: optionalKey(optionalRestJsonMember(RecommenderContext)),
      }).annotate({ identifier: "RecommenderConfig" }),
  );

export type RecommenderConfig = {
  readonly DomainName: typeof Schema_String.Type;
  readonly RecommenderName: typeof Schema_String.Type;
  readonly Context?: RecommenderContext;
};

export const MetricThreshold: Codec<MetricThreshold> = /* @__PURE__ */ suspend(
  (): Codec<MetricThreshold> =>
    Struct({
      Comparison: MetricThresholdComparison,
      ThresholdValue: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      Unit: optionalKey(optionalRestJsonMember(AnalyticsWidgetUnit)),
    }).annotate({ identifier: "MetricThreshold" }),
);

export type MetricThreshold = {
  readonly Comparison: MetricThresholdComparison;
  readonly ThresholdValue: typeof Schema_Number.Type;
  readonly Unit?: AnalyticsWidgetUnit;
};

export const MetricFilterNumberCondition: Codec<MetricFilterNumberCondition> =
  /* @__PURE__ */ suspend(
    (): Codec<MetricFilterNumberCondition> =>
      Struct({
        Comparison: MetricFilterNumberConditionComparison,
        Values: Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ).check(isMinLength(1), isMaxLength(10)),
      }).annotate({ identifier: "MetricFilterNumberCondition" }),
  );

export type MetricFilterNumberCondition = {
  readonly Comparison: MetricFilterNumberConditionComparison;
  readonly Values: ReadonlyArray<typeof Schema_Number.Type>;
};

export const MetricFilterStringCondition: Codec<MetricFilterStringCondition> =
  /* @__PURE__ */ suspend(
    (): Codec<MetricFilterStringCondition> =>
      Struct({
        Comparison: MetricFilterStringConditionComparison,
        Values: Schema_Array(Schema_String).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      }).annotate({ identifier: "MetricFilterStringCondition" }),
  );

export type MetricFilterStringCondition = {
  readonly Comparison: MetricFilterStringConditionComparison;
  readonly Values: ReadonlyArray<typeof Schema_String.Type>;
};

export const MetricFilterBooleanCondition: Codec<MetricFilterBooleanCondition> =
  /* @__PURE__ */ suspend(
    (): Codec<MetricFilterBooleanCondition> =>
      Struct({
        Comparison: MetricFilterBooleanConditionComparison,
      }).annotate({ identifier: "MetricFilterBooleanCondition" }),
  );

export type MetricFilterBooleanCondition = {
  readonly Comparison: MetricFilterBooleanConditionComparison;
};

export const FieldValueUnion: Codec<FieldValueUnion> = /* @__PURE__ */ suspend(
  (): Codec<FieldValueUnion> =>
    Struct({
      BooleanValue: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      DoubleValue: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      EmptyValue: optionalKey(optionalRestJsonMember(EmptyFieldValue)),
      StringValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
    }).annotate({ identifier: "FieldValueUnion" }),
);

export type FieldValueUnion = {
  readonly BooleanValue?: typeof Schema_Boolean.Type;
  readonly DoubleValue?: typeof Schema_Number.Type;
  readonly EmptyValue?: EmptyFieldValue;
  readonly StringValue?: typeof Schema_String.Type;
};

export const PrimaryAttributeValue: Codec<PrimaryAttributeValue> =
  /* @__PURE__ */ suspend(
    (): Codec<PrimaryAttributeValue> =>
      Struct({
        AccessType: optionalKey(optionalRestJsonMember(AccessType)),
        AttributeName: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(127),
              schemaPattern_62,
            ),
          ),
        ),
        Values: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern_63)).check(
              isMinLength(0),
              isMaxLength(2),
            ),
          ),
        ),
      }).annotate({ identifier: "PrimaryAttributeValue" }),
  );

export type PrimaryAttributeValue = {
  readonly AccessType?: AccessType;
  readonly AttributeName?: typeof Schema_String.Type;
  readonly Values?: ReadonlyArray<typeof Schema_String.Type>;
};

export const FontFamily: Codec<FontFamily> = /* @__PURE__ */ suspend(
  (): Codec<FontFamily> =>
    Struct({
      Default: optionalKey(optionalRestJsonMember(WorkspaceFontFamily)),
    }).annotate({ identifier: "FontFamily" }),
);

export type FontFamily = {
  readonly Default?: WorkspaceFontFamily;
};

export const ConversationalAnalyticsConfiguration: Codec<ConversationalAnalyticsConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<ConversationalAnalyticsConfiguration> =>
      Struct({
        Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        LanguageLocale: optionalKey(optionalRestJsonMember(Schema_String)),
        LanguageLocales: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(5)),
          ),
        ),
        ChannelConfiguration: optionalKey(
          optionalRestJsonMember(ContactLensChannelConfiguration),
        ),
        RedactionConfiguration: optionalKey(
          optionalRestJsonMember(ContactLensRedactionConfiguration),
        ),
        SummaryConfiguration: optionalKey(
          optionalRestJsonMember(ContactLensSummaryConfiguration),
        ),
        SentimentConfiguration: optionalKey(
          optionalRestJsonMember(ContactLensSentimentConfiguration),
        ),
      }).annotate({ identifier: "ConversationalAnalyticsConfiguration" }),
  );

export type ConversationalAnalyticsConfiguration = {
  readonly Enabled?: typeof Schema_Boolean.Type;
  readonly LanguageLocale?: typeof Schema_String.Type;
  readonly LanguageLocales?: ReadonlyArray<typeof Schema_String.Type>;
  readonly ChannelConfiguration?: ContactLensChannelConfiguration;
  readonly RedactionConfiguration?: ContactLensRedactionConfiguration;
  readonly SummaryConfiguration?: ContactLensSummaryConfiguration;
  readonly SentimentConfiguration?: ContactLensSentimentConfiguration;
};

export const SearchContactsTimestampCondition: Codec<SearchContactsTimestampCondition> =
  /* @__PURE__ */ suspend(
    (): Codec<SearchContactsTimestampCondition> =>
      Struct({
        Type: SearchContactsTimeRangeType,
        ConditionType: SearchContactsTimeRangeConditionType,
      }).annotate({ identifier: "SearchContactsTimestampCondition" }),
  );

export type SearchContactsTimestampCondition = {
  readonly Type: SearchContactsTimeRangeType;
  readonly ConditionType: SearchContactsTimeRangeConditionType;
};

export const Preview: Codec<Preview> = /* @__PURE__ */ suspend(
  (): Codec<Preview> =>
    Struct({
      PostAcceptTimeoutConfig: PostAcceptTimeoutConfig,
      AllowedUserActions: Schema_Array(AllowedUserAction),
    }).annotate({ identifier: "Preview" }),
);

export type Preview = {
  readonly PostAcceptTimeoutConfig: PostAcceptTimeoutConfig;
  readonly AllowedUserActions: ReadonlyArray<AllowedUserAction>;
};

export const AudioFeatures: Codec<AudioFeatures> = /* @__PURE__ */ suspend(
  (): Codec<AudioFeatures> =>
    Struct({
      EchoReduction: optionalKey(optionalRestJsonMember(MeetingFeatureStatus)),
    }).annotate({ identifier: "AudioFeatures" }),
);

export type AudioFeatures = {
  readonly EchoReduction?: MeetingFeatureStatus;
};

export const ParticipantTimerValue: Codec<ParticipantTimerValue> =
  /* @__PURE__ */ suspend(
    (): Codec<ParticipantTimerValue> =>
      Union(
        [
          Struct({
            ParticipantTimerAction: ParticipantTimerAction,
          }).annotate({ title: "ParticipantTimerAction" }),
          Struct({
            ParticipantTimerDurationInMinutes: Schema_Number.check(
              Schema_isFinite(),
              isGreaterThanOrEqualTo(2).annotate({
                expected: "a value greater than or equal to 2",
              }),
              isLessThanOrEqualTo(480).annotate({
                expected: "a value less than or equal to 480",
              }),
            ),
          }).annotate({ title: "ParticipantTimerDurationInMinutes" }),
        ],
        {
          mode: "oneOf",
        },
      ).annotate({ identifier: "ParticipantTimerValue" }),
  );

export type ParticipantTimerValue =
  | {
      readonly ParticipantTimerAction: ParticipantTimerAction;
    }
  | {
      readonly ParticipantTimerDurationInMinutes: typeof Schema_Number.Type;
    };

export const EvaluationFormNumericQuestionOption: Codec<EvaluationFormNumericQuestionOption> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationFormNumericQuestionOption> =>
      Struct({
        MinValue: Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
        ),
        MaxValue: Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
        ),
        Score: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
          ),
        ),
        AutomaticFail: optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        AutomaticFailConfiguration: optionalKey(
          optionalRestJsonMember(AutomaticFailConfiguration),
        ),
        PointsConfiguration: optionalKey(
          optionalRestJsonMember(QuestionOptionPointsConfiguration),
        ),
      }).annotate({ identifier: "EvaluationFormNumericQuestionOption" }),
  );

export type EvaluationFormNumericQuestionOption = {
  readonly MinValue: typeof Schema_Number.Type;
  readonly MaxValue: typeof Schema_Number.Type;
  readonly Score?: typeof Schema_Number.Type;
  readonly AutomaticFail?: typeof Schema_Boolean.Type;
  readonly AutomaticFailConfiguration?: AutomaticFailConfiguration;
  readonly PointsConfiguration?: QuestionOptionPointsConfiguration;
};

export const EvaluationFormSingleSelectQuestionOption: Codec<EvaluationFormSingleSelectQuestionOption> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationFormSingleSelectQuestionOption> =>
      Struct({
        RefId: Schema_String,
        Text: Schema_String,
        Score: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
          ),
        ),
        AutomaticFail: optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        AutomaticFailConfiguration: optionalKey(
          optionalRestJsonMember(AutomaticFailConfiguration),
        ),
        PointsConfiguration: optionalKey(
          optionalRestJsonMember(QuestionOptionPointsConfiguration),
        ),
      }).annotate({ identifier: "EvaluationFormSingleSelectQuestionOption" }),
  );

export type EvaluationFormSingleSelectQuestionOption = {
  readonly RefId: typeof Schema_String.Type;
  readonly Text: typeof Schema_String.Type;
  readonly Score?: typeof Schema_Number.Type;
  readonly AutomaticFail?: typeof Schema_Boolean.Type;
  readonly AutomaticFailConfiguration?: AutomaticFailConfiguration;
  readonly PointsConfiguration?: QuestionOptionPointsConfiguration;
};

export const EvaluationFormMultiSelectQuestionOption: Codec<EvaluationFormMultiSelectQuestionOption> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationFormMultiSelectQuestionOption> =>
      Struct({
        RefId: Schema_String,
        Text: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(128)),
        Score: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
          ),
        ),
        AutomaticFail: optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        AutomaticFailConfiguration: optionalKey(
          optionalRestJsonMember(AutomaticFailConfiguration),
        ),
        PointsConfiguration: optionalKey(
          optionalRestJsonMember(QuestionOptionPointsConfiguration),
        ),
      }).annotate({ identifier: "EvaluationFormMultiSelectQuestionOption" }),
  );

export type EvaluationFormMultiSelectQuestionOption = {
  readonly RefId: typeof Schema_String.Type;
  readonly Text: typeof Schema_String.Type;
  readonly Score?: typeof Schema_Number.Type;
  readonly AutomaticFail?: typeof Schema_Boolean.Type;
  readonly AutomaticFailConfiguration?: AutomaticFailConfiguration;
  readonly PointsConfiguration?: QuestionOptionPointsConfiguration;
};

export const EvaluationQuestionInputDetails: Codec<EvaluationQuestionInputDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationQuestionInputDetails> =>
      Struct({
        TranscriptType: optionalKey(
          optionalRestJsonMember(EvaluationTranscriptType),
        ),
      }).annotate({ identifier: "EvaluationQuestionInputDetails" }),
  );

export type EvaluationQuestionInputDetails = {
  readonly TranscriptType?: EvaluationTranscriptType;
};

export const MatchCriteria: Codec<MatchCriteria> = /* @__PURE__ */ suspend(
  (): Codec<MatchCriteria> =>
    Struct({
      AgentsCriteria: optionalKey(optionalRestJsonMember(AgentsCriteria)),
    }).annotate({ identifier: "MatchCriteria" }),
);

export type MatchCriteria = {
  readonly AgentsCriteria?: AgentsCriteria;
};

export const NumericQuestionPropertyValueAutomation: Codec<NumericQuestionPropertyValueAutomation> =
  /* @__PURE__ */ suspend(
    (): Codec<NumericQuestionPropertyValueAutomation> =>
      Struct({
        Label: NumericQuestionPropertyAutomationLabel,
      }).annotate({ identifier: "NumericQuestionPropertyValueAutomation" }),
  );

export type NumericQuestionPropertyValueAutomation = {
  readonly Label: NumericQuestionPropertyAutomationLabel;
};

export const EvaluationFormQuestionAutomationAnswerSource: Codec<EvaluationFormQuestionAutomationAnswerSource> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationFormQuestionAutomationAnswerSource> =>
      Struct({
        SourceType: EvaluationFormQuestionAutomationAnswerSourceType,
      }).annotate({
        identifier: "EvaluationFormQuestionAutomationAnswerSource",
      }),
  );

export type EvaluationFormQuestionAutomationAnswerSource = {
  readonly SourceType: EvaluationFormQuestionAutomationAnswerSourceType;
};

export const SingleSelectQuestionRuleCategoryAutomation: Codec<SingleSelectQuestionRuleCategoryAutomation> =
  /* @__PURE__ */ suspend(
    (): Codec<SingleSelectQuestionRuleCategoryAutomation> =>
      Struct({
        Category: Schema_String,
        Condition: SingleSelectQuestionRuleCategoryAutomationCondition,
        OptionRefId: Schema_String,
      }).annotate({ identifier: "SingleSelectQuestionRuleCategoryAutomation" }),
  );

export type SingleSelectQuestionRuleCategoryAutomation = {
  readonly Category: typeof Schema_String.Type;
  readonly Condition: SingleSelectQuestionRuleCategoryAutomationCondition;
  readonly OptionRefId: typeof Schema_String.Type;
};

export const MultiSelectQuestionRuleCategoryAutomation: Codec<MultiSelectQuestionRuleCategoryAutomation> =
  /* @__PURE__ */ suspend(
    (): Codec<MultiSelectQuestionRuleCategoryAutomation> =>
      Struct({
        Category: Schema_String.check(isMinLength(1), isMaxCodePoints(50)),
        Condition: MultiSelectQuestionRuleCategoryAutomationCondition,
        OptionRefIds: Schema_Array(Schema_String),
      }).annotate({ identifier: "MultiSelectQuestionRuleCategoryAutomation" }),
  );

export type MultiSelectQuestionRuleCategoryAutomation = {
  readonly Category: typeof Schema_String.Type;
  readonly Condition: MultiSelectQuestionRuleCategoryAutomationCondition;
  readonly OptionRefIds: ReadonlyArray<typeof Schema_String.Type>;
};

export const EvaluationTranscriptPointOfInterest: Codec<EvaluationTranscriptPointOfInterest> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationTranscriptPointOfInterest> =>
      Struct({
        MillisecondOffsets: optionalKey(
          optionalRestJsonMember(
            EvaluationSuggestedAnswerTranscriptMillisecondOffsets,
          ),
        ),
        TranscriptSegment: optionalKey(optionalRestJsonMember(Schema_String)),
      }).annotate({ identifier: "EvaluationTranscriptPointOfInterest" }),
  );

export type EvaluationTranscriptPointOfInterest = {
  readonly MillisecondOffsets?: EvaluationSuggestedAnswerTranscriptMillisecondOffsets;
  readonly TranscriptSegment?: typeof Schema_String.Type;
};

export const TemplatedMessageConfig: Codec<TemplatedMessageConfig> =
  /* @__PURE__ */ suspend(
    (): Codec<TemplatedMessageConfig> =>
      Struct({
        KnowledgeBaseId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(500),
        ),
        MessageTemplateId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(500),
        ),
        TemplateAttributes: TemplateAttributes,
      }).annotate({ identifier: "TemplatedMessageConfig" }),
  );

export type TemplatedMessageConfig = {
  readonly KnowledgeBaseId: typeof Schema_String.Type;
  readonly MessageTemplateId: typeof Schema_String.Type;
  readonly TemplateAttributes: TemplateAttributes;
};

export const RoutingProfileQueueConfig: Codec<RoutingProfileQueueConfig> =
  /* @__PURE__ */ suspend(
    (): Codec<RoutingProfileQueueConfig> =>
      Struct({
        QueueReference: RoutingProfileQueueReference,
        Priority: Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(99).annotate({
            expected: "a value less than or equal to 99",
          }),
        ),
        Delay: Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(9999).annotate({
            expected: "a value less than or equal to 9999",
          }),
        ),
      }).annotate({ identifier: "RoutingProfileQueueConfig" }),
  );

export type RoutingProfileQueueConfig = {
  readonly QueueReference: RoutingProfileQueueReference;
  readonly Priority: typeof Schema_Number.Type;
  readonly Delay: typeof Schema_Number.Type;
};

export const RoutingProfileManualAssignmentQueueConfig: Codec<RoutingProfileManualAssignmentQueueConfig> =
  /* @__PURE__ */ suspend(
    (): Codec<RoutingProfileManualAssignmentQueueConfig> =>
      Struct({
        QueueReference: RoutingProfileQueueReference,
      }).annotate({ identifier: "RoutingProfileManualAssignmentQueueConfig" }),
  );

export type RoutingProfileManualAssignmentQueueConfig = {
  readonly QueueReference: RoutingProfileQueueReference;
};

export const ContactFlowAttributeAndCondition: Codec<ContactFlowAttributeAndCondition> =
  /* @__PURE__ */ suspend(
    (): Codec<ContactFlowAttributeAndCondition> =>
      Struct({
        TagConditions: optionalKey(
          optionalRestJsonMember(Schema_Array(TagCondition)),
        ),
        ContactFlowTypeCondition: optionalKey(
          optionalRestJsonMember(ContactFlowTypeCondition),
        ),
      }).annotate({ identifier: "ContactFlowAttributeAndCondition" }),
  );

export type ContactFlowAttributeAndCondition = {
  readonly TagConditions?: ReadonlyArray<TagCondition>;
  readonly ContactFlowTypeCondition?: ContactFlowTypeCondition;
};

export const NextContactMetadata: Codec<NextContactMetadata> =
  /* @__PURE__ */ suspend(
    (): Codec<NextContactMetadata> =>
      Union(
        [
          Struct({
            QuickConnectContactData: QuickConnectContactData,
          }).annotate({ title: "QuickConnectContactData" }),
        ],
        {
          mode: "oneOf",
        },
      ).annotate({ identifier: "NextContactMetadata" }),
  );

export type NextContactMetadata = {
  readonly QuickConnectContactData: QuickConnectContactData;
};

export const HierarchyGroup: Codec<HierarchyGroup> = /* @__PURE__ */ suspend(
  (): Codec<HierarchyGroup> =>
    Struct({
      Id: optionalKey(optionalRestJsonMember(Schema_String)),
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      Name: optionalKey(optionalRestJsonMember(Schema_String)),
      LevelId: optionalKey(optionalRestJsonMember(Schema_String)),
      HierarchyPath: optionalKey(optionalRestJsonMember(HierarchyPath)),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
      LastModifiedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedRegion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
    }).annotate({ identifier: "HierarchyGroup" }),
);

export type HierarchyGroup = {
  readonly Id?: typeof Schema_String.Type;
  readonly Arn?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly LevelId?: typeof Schema_String.Type;
  readonly HierarchyPath?: HierarchyPath;
  readonly Tags?: TagMap;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
  readonly LastModifiedRegion?: typeof Schema_String.Type;
};

export const DataTableAttribute: Codec<DataTableAttribute> =
  /* @__PURE__ */ suspend(
    (): Codec<DataTableAttribute> =>
      Struct({
        AttributeId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
          ),
        ),
        Name: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_13,
        ),
        ValueType: DataTableAttributeValueType,
        Description: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(250),
              schemaPattern_14,
            ),
          ),
        ),
        DataTableId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
          ),
        ),
        DataTableArn: optionalKey(optionalRestJsonMember(Schema_String)),
        Primary: optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        Version: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(128)),
          ),
        ),
        LockVersion: optionalKey(optionalRestJsonMember(DataTableLockVersion)),
        LastModifiedTime: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LastModifiedRegion: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
        ),
        Validation: optionalKey(optionalRestJsonMember(Validation)),
      }).annotate({ identifier: "DataTableAttribute" }),
  );

export type DataTableAttribute = {
  readonly AttributeId?: typeof Schema_String.Type;
  readonly Name: typeof Schema_String.Type;
  readonly ValueType: DataTableAttributeValueType;
  readonly Description?: typeof Schema_String.Type;
  readonly DataTableId?: typeof Schema_String.Type;
  readonly DataTableArn?: typeof Schema_String.Type;
  readonly Primary?: typeof Schema_Boolean.Type;
  readonly Version?: typeof Schema_String.Type;
  readonly LockVersion?: DataTableLockVersion;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
  readonly LastModifiedRegion?: typeof Schema_String.Type;
  readonly Validation?: Validation;
};

export const HoursOfOperation: Codec<HoursOfOperation> =
  /* @__PURE__ */ suspend(
    (): Codec<HoursOfOperation> =>
      Struct({
        HoursOfOperationId: optionalKey(optionalRestJsonMember(Schema_String)),
        HoursOfOperationArn: optionalKey(optionalRestJsonMember(Schema_String)),
        Name: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(127)),
          ),
        ),
        Description: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(250)),
          ),
        ),
        TimeZone: optionalKey(optionalRestJsonMember(Schema_String)),
        Config: optionalKey(
          optionalRestJsonMember(
            Schema_Array(HoursOfOperationConfig).check(
              isMinLength(0),
              isMaxLength(100),
            ),
          ),
        ),
        ParentHoursOfOperations: optionalKey(
          optionalRestJsonMember(Schema_Array(HoursOfOperationsIdentifier)),
        ),
        Tags: optionalKey(optionalRestJsonMember(TagMap)),
        LastModifiedTime: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LastModifiedRegion: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
        ),
      }).annotate({ identifier: "HoursOfOperation" }),
  );

export type HoursOfOperation = {
  readonly HoursOfOperationId?: typeof Schema_String.Type;
  readonly HoursOfOperationArn?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly TimeZone?: typeof Schema_String.Type;
  readonly Config?: ReadonlyArray<HoursOfOperationConfig>;
  readonly ParentHoursOfOperations?: ReadonlyArray<HoursOfOperationsIdentifier>;
  readonly Tags?: TagMap;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
  readonly LastModifiedRegion?: typeof Schema_String.Type;
};

export const EffectiveHoursOfOperations: Codec<EffectiveHoursOfOperations> =
  /* @__PURE__ */ suspend(
    (): Codec<EffectiveHoursOfOperations> =>
      Struct({
        Date: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
        ),
        OperationalHours: optionalKey(
          optionalRestJsonMember(Schema_Array(OperationalHour)),
        ),
      }).annotate({ identifier: "EffectiveHoursOfOperations" }),
  );

export type EffectiveHoursOfOperations = {
  readonly Date?: typeof Schema_String.Type;
  readonly OperationalHours?: ReadonlyArray<OperationalHour>;
};

export const QuickConnect: Codec<QuickConnect> = /* @__PURE__ */ suspend(
  (): Codec<QuickConnect> =>
    Struct({
      QuickConnectARN: optionalKey(optionalRestJsonMember(Schema_String)),
      QuickConnectId: optionalKey(optionalRestJsonMember(Schema_String)),
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(127)),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(250)),
        ),
      ),
      QuickConnectConfig: optionalKey(
        optionalRestJsonMember(QuickConnectConfig),
      ),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
      LastModifiedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedRegion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
    }).annotate({ identifier: "QuickConnect" }),
);

export type QuickConnect = {
  readonly QuickConnectARN?: typeof Schema_String.Type;
  readonly QuickConnectId?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly QuickConnectConfig?: QuickConnectConfig;
  readonly Tags?: TagMap;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
  readonly LastModifiedRegion?: typeof Schema_String.Type;
};

export const RuleSummary: Codec<RuleSummary> = /* @__PURE__ */ suspend(
  (): Codec<RuleSummary> =>
    Struct({
      Name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(200),
        schemaPattern_23,
      ),
      RuleId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      RuleArn: Schema_String,
      EventSourceName: EventSourceName,
      PublishStatus: RulePublishStatus,
      RuleCapabilityTiers: optionalKey(
        optionalRestJsonMember(Schema_Array(RuleCapabilityTier)),
      ),
      ActionSummaries: Schema_Array(ActionSummary),
      CreatedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      LastUpdatedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }).annotate({ identifier: "RuleSummary" }),
);

export type RuleSummary = {
  readonly Name: typeof Schema_String.Type;
  readonly RuleId: typeof Schema_String.Type;
  readonly RuleArn: typeof Schema_String.Type;
  readonly EventSourceName: EventSourceName;
  readonly PublishStatus: RulePublishStatus;
  readonly RuleCapabilityTiers?: ReadonlyArray<RuleCapabilityTier>;
  readonly ActionSummaries: ReadonlyArray<ActionSummary>;
  readonly CreatedTime: typeof Schema_Number.Type;
  readonly LastUpdatedTime: typeof Schema_Number.Type;
};

export const TaskTemplateConstraints: Codec<TaskTemplateConstraints> =
  /* @__PURE__ */ suspend(
    (): Codec<TaskTemplateConstraints> =>
      Struct({
        RequiredFields: optionalKey(
          optionalRestJsonMember(Schema_Array(RequiredFieldInfo)),
        ),
        ReadOnlyFields: optionalKey(
          optionalRestJsonMember(Schema_Array(ReadOnlyFieldInfo)),
        ),
        InvisibleFields: optionalKey(
          optionalRestJsonMember(Schema_Array(InvisibleFieldInfo)),
        ),
      }).annotate({ identifier: "TaskTemplateConstraints" }),
  );

export type TaskTemplateConstraints = {
  readonly RequiredFields?: ReadonlyArray<RequiredFieldInfo>;
  readonly ReadOnlyFields?: ReadonlyArray<ReadOnlyFieldInfo>;
  readonly InvisibleFields?: ReadonlyArray<InvisibleFieldInfo>;
};

export const TaskTemplateDefaults: Codec<TaskTemplateDefaults> =
  /* @__PURE__ */ suspend(
    (): Codec<TaskTemplateDefaults> =>
      Struct({
        DefaultFieldValues: optionalKey(
          optionalRestJsonMember(Schema_Array(TaskTemplateDefaultFieldValue)),
        ),
      }).annotate({ identifier: "TaskTemplateDefaults" }),
  );

export type TaskTemplateDefaults = {
  readonly DefaultFieldValues?: ReadonlyArray<TaskTemplateDefaultFieldValue>;
};

export const User: Codec<User> = /* @__PURE__ */ suspend(
  (): Codec<User> =>
    Struct({
      Id: optionalKey(optionalRestJsonMember(Schema_String)),
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      Username: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
        ),
      ),
      IdentityInfo: optionalKey(optionalRestJsonMember(UserIdentityInfo)),
      PhoneConfig: optionalKey(optionalRestJsonMember(UserPhoneConfig)),
      DirectoryUserId: optionalKey(optionalRestJsonMember(Schema_String)),
      SecurityProfileIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
      RoutingProfileId: optionalKey(optionalRestJsonMember(Schema_String)),
      HierarchyGroupId: optionalKey(optionalRestJsonMember(Schema_String)),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
      AutoAcceptConfigs: optionalKey(
        optionalRestJsonMember(Schema_Array(AutoAcceptConfig)),
      ),
      AfterContactWorkConfigs: optionalKey(
        optionalRestJsonMember(Schema_Array(AfterContactWorkConfigPerChannel)),
      ),
      PhoneNumberConfigs: optionalKey(
        optionalRestJsonMember(Schema_Array(PhoneNumberConfig)),
      ),
      PersistentConnectionConfigs: optionalKey(
        optionalRestJsonMember(Schema_Array(PersistentConnectionConfig)),
      ),
      VoiceEnhancementConfigs: optionalKey(
        optionalRestJsonMember(Schema_Array(VoiceEnhancementConfig)),
      ),
      LastModifiedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedRegion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
    }).annotate({ identifier: "User" }),
);

export type User = {
  readonly Id?: typeof Schema_String.Type;
  readonly Arn?: typeof Schema_String.Type;
  readonly Username?: typeof Schema_String.Type;
  readonly IdentityInfo?: UserIdentityInfo;
  readonly PhoneConfig?: UserPhoneConfig;
  readonly DirectoryUserId?: typeof Schema_String.Type;
  readonly SecurityProfileIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly RoutingProfileId?: typeof Schema_String.Type;
  readonly HierarchyGroupId?: typeof Schema_String.Type;
  readonly Tags?: TagMap;
  readonly AutoAcceptConfigs?: ReadonlyArray<AutoAcceptConfig>;
  readonly AfterContactWorkConfigs?: ReadonlyArray<AfterContactWorkConfigPerChannel>;
  readonly PhoneNumberConfigs?: ReadonlyArray<PhoneNumberConfig>;
  readonly PersistentConnectionConfigs?: ReadonlyArray<PersistentConnectionConfig>;
  readonly VoiceEnhancementConfigs?: ReadonlyArray<VoiceEnhancementConfig>;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
  readonly LastModifiedRegion?: typeof Schema_String.Type;
};

export const UserSearchSummary: Codec<UserSearchSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<UserSearchSummary> =>
      Struct({
        Arn: optionalKey(optionalRestJsonMember(Schema_String)),
        DirectoryUserId: optionalKey(optionalRestJsonMember(Schema_String)),
        HierarchyGroupId: optionalKey(optionalRestJsonMember(Schema_String)),
        Id: optionalKey(optionalRestJsonMember(Schema_String)),
        IdentityInfo: optionalKey(optionalRestJsonMember(UserIdentityInfoLite)),
        PhoneConfig: optionalKey(optionalRestJsonMember(UserPhoneConfig)),
        RoutingProfileId: optionalKey(optionalRestJsonMember(Schema_String)),
        SecurityProfileIds: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(10)),
          ),
        ),
        Tags: optionalKey(optionalRestJsonMember(TagMap)),
        Username: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
          ),
        ),
        AutoAcceptConfigs: optionalKey(
          optionalRestJsonMember(Schema_Array(AutoAcceptConfig)),
        ),
        AfterContactWorkConfigs: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AfterContactWorkConfigPerChannel),
          ),
        ),
        PhoneNumberConfigs: optionalKey(
          optionalRestJsonMember(Schema_Array(PhoneNumberConfig)),
        ),
        PersistentConnectionConfigs: optionalKey(
          optionalRestJsonMember(Schema_Array(PersistentConnectionConfig)),
        ),
        VoiceEnhancementConfigs: optionalKey(
          optionalRestJsonMember(Schema_Array(VoiceEnhancementConfig)),
        ),
      }).annotate({ identifier: "UserSearchSummary" }),
  );

export type UserSearchSummary = {
  readonly Arn?: typeof Schema_String.Type;
  readonly DirectoryUserId?: typeof Schema_String.Type;
  readonly HierarchyGroupId?: typeof Schema_String.Type;
  readonly Id?: typeof Schema_String.Type;
  readonly IdentityInfo?: UserIdentityInfoLite;
  readonly PhoneConfig?: UserPhoneConfig;
  readonly RoutingProfileId?: typeof Schema_String.Type;
  readonly SecurityProfileIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly Tags?: TagMap;
  readonly Username?: typeof Schema_String.Type;
  readonly AutoAcceptConfigs?: ReadonlyArray<AutoAcceptConfig>;
  readonly AfterContactWorkConfigs?: ReadonlyArray<AfterContactWorkConfigPerChannel>;
  readonly PhoneNumberConfigs?: ReadonlyArray<PhoneNumberConfig>;
  readonly PersistentConnectionConfigs?: ReadonlyArray<PersistentConnectionConfig>;
  readonly VoiceEnhancementConfigs?: ReadonlyArray<VoiceEnhancementConfig>;
};

export const CurrentMetricData: Codec<CurrentMetricData> =
  /* @__PURE__ */ suspend(
    (): Codec<CurrentMetricData> =>
      Struct({
        Metric: optionalKey(optionalRestJsonMember(CurrentMetric)),
        Value: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
      }).annotate({ identifier: "CurrentMetricData" }),
  );

export type CurrentMetricData = {
  readonly Metric?: CurrentMetric;
  readonly Value?: typeof Schema_Number.Type;
};

export const MetricDataV2: Codec<MetricDataV2> = /* @__PURE__ */ suspend(
  (): Codec<MetricDataV2> =>
    Struct({
      Metric: optionalKey(optionalRestJsonMember(MetricV2)),
      Value: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "MetricDataV2" }),
);

export type MetricDataV2 = {
  readonly Metric?: MetricV2;
  readonly Value?: typeof Schema_Number.Type;
};

export const AttachedFilesConfiguration: Codec<AttachedFilesConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<AttachedFilesConfiguration> =>
      Struct({
        InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
        AttachmentScope: AttachmentScope,
        MaximumSizeLimitInBytes: optionalKey(
          optionalRestJsonMember(
            Schema_Number.check(
              Schema_isFinite(),
              isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
              isLessThanOrEqualTo(104857600).annotate({
                expected: "a value less than or equal to 104857600",
              }),
            ),
          ),
        ),
        ExtensionConfiguration: optionalKey(
          optionalRestJsonMember(ExtensionConfiguration),
        ),
        LastModifiedTime: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
      }).annotate({ identifier: "AttachedFilesConfiguration" }),
  );

export type AttachedFilesConfiguration = {
  readonly InstanceId: typeof Schema_String.Type;
  readonly AttachmentScope: AttachmentScope;
  readonly MaximumSizeLimitInBytes?: typeof Schema_Number.Type;
  readonly ExtensionConfiguration?: ExtensionConfiguration;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
};

export const AttachedFilesConfigurationSummary: Codec<AttachedFilesConfigurationSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<AttachedFilesConfigurationSummary> =>
      Struct({
        InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
        AttachmentScope: AttachmentScope,
        MaximumSizeLimitInBytes: optionalKey(
          optionalRestJsonMember(
            Schema_Number.check(
              Schema_isFinite(),
              isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
              isLessThanOrEqualTo(104857600).annotate({
                expected: "a value less than or equal to 104857600",
              }),
            ),
          ),
        ),
        ExtensionConfiguration: optionalKey(
          optionalRestJsonMember(ExtensionConfiguration),
        ),
      }).annotate({ identifier: "AttachedFilesConfigurationSummary" }),
  );

export type AttachedFilesConfigurationSummary = {
  readonly InstanceId: typeof Schema_String.Type;
  readonly AttachmentScope: AttachmentScope;
  readonly MaximumSizeLimitInBytes?: typeof Schema_Number.Type;
  readonly ExtensionConfiguration?: ExtensionConfiguration;
};

export const AnalyticsFilterSearchCriteria: Codec<AnalyticsFilterSearchCriteria> =
  /* @__PURE__ */ suspend(
    (): Codec<AnalyticsFilterSearchCriteria> =>
      Struct({
        OrConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend(
                (): Codec<AnalyticsFilterSearchCriteria> =>
                  AnalyticsFilterSearchCriteria,
              ),
            ).check(isMinLength(0), isMaxLength(100)),
          ),
        ),
        AndConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend(
                (): Codec<AnalyticsFilterSearchCriteria> =>
                  AnalyticsFilterSearchCriteria,
              ),
            ).check(isMinLength(0), isMaxLength(100)),
          ),
        ),
        NumberCondition: optionalKey(
          optionalRestJsonMember(AnalyticsNumberFilterCondition),
        ),
        StringCondition: optionalKey(
          optionalRestJsonMember(AnalyticsStringFilterCondition),
        ),
        BooleanCondition: optionalKey(
          optionalRestJsonMember(AnalyticsBooleanFilterCondition),
        ),
        MetricCondition: optionalKey(
          optionalRestJsonMember(AnalyticsMetricFilterCondition),
        ),
        TagCondition: optionalKey(
          optionalRestJsonMember(AnalyticsTagFilterCondition),
        ),
      }).annotate({ identifier: "AnalyticsFilterSearchCriteria" }),
  );

export type AnalyticsFilterSearchCriteria = {
  readonly OrConditions?: ReadonlyArray<AnalyticsFilterSearchCriteria>;
  readonly AndConditions?: ReadonlyArray<AnalyticsFilterSearchCriteria>;
  readonly NumberCondition?: AnalyticsNumberFilterCondition;
  readonly StringCondition?: AnalyticsStringFilterCondition;
  readonly BooleanCondition?: AnalyticsBooleanFilterCondition;
  readonly MetricCondition?: AnalyticsMetricFilterCondition;
  readonly TagCondition?: AnalyticsTagFilterCondition;
};

export const ContactReferences: Codec<ContactReferences> =
  /* @__PURE__ */ suspend(
    (): Codec<ContactReferences> =>
      Schema_Record(Schema_String, Reference).check(
        isPropertyNames(
          Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
        ).annotate({
          identifier: "ContactReferences",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type ContactReferences = Readonly<
  Record<typeof Schema_String.Type, Reference>
>;

export const ReferenceSummary: Codec<ReferenceSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<ReferenceSummary> =>
      Union(
        [
          Struct({
            Url: UrlReference,
          }).annotate({ title: "Url" }),
          Struct({
            Attachment: AttachmentReference,
          }).annotate({ title: "Attachment" }),
          Struct({
            EmailMessage: EmailMessageReference,
          }).annotate({ title: "EmailMessage" }),
          Struct({
            EmailMessageRedacted: EmailMessageReference,
          }).annotate({ title: "EmailMessageRedacted" }),
          Struct({
            EmailMessagePlainText: EmailMessageReference,
          }).annotate({ title: "EmailMessagePlainText" }),
          Struct({
            EmailMessagePlainTextRedacted: EmailMessageReference,
          }).annotate({ title: "EmailMessagePlainTextRedacted" }),
          Struct({
            String: StringReference,
          }).annotate({ title: "String" }),
          Struct({
            Number: NumberReference,
          }).annotate({ title: "Number" }),
          Struct({
            Date: DateReference,
          }).annotate({ title: "Date" }),
          Struct({
            Email: EmailReference,
          }).annotate({ title: "Email" }),
          Struct({
            ContactAnalysis: ContactAnalysisReference,
          }).annotate({ title: "ContactAnalysis" }),
          Struct({
            VoicemailRecording: VoicemailRecordingReference,
          }).annotate({ title: "VoicemailRecording" }),
          Struct({
            VoicemailRecordingRedacted: VoicemailRecordingReference,
          }).annotate({ title: "VoicemailRecordingRedacted" }),
          Struct({
            VoicemailAnalysis: VoicemailAnalysisReference,
          }).annotate({ title: "VoicemailAnalysis" }),
          Struct({
            VoicemailAnalysisRedacted: VoicemailAnalysisReference,
          }).annotate({ title: "VoicemailAnalysisRedacted" }),
        ],
        {
          mode: "oneOf",
        },
      ).annotate({ identifier: "ReferenceSummary" }),
  );

export type ReferenceSummary =
  | {
      readonly Url: UrlReference;
    }
  | {
      readonly Attachment: AttachmentReference;
    }
  | {
      readonly EmailMessage: EmailMessageReference;
    }
  | {
      readonly EmailMessageRedacted: EmailMessageReference;
    }
  | {
      readonly EmailMessagePlainText: EmailMessageReference;
    }
  | {
      readonly EmailMessagePlainTextRedacted: EmailMessageReference;
    }
  | {
      readonly String: StringReference;
    }
  | {
      readonly Number: NumberReference;
    }
  | {
      readonly Date: DateReference;
    }
  | {
      readonly Email: EmailReference;
    }
  | {
      readonly ContactAnalysis: ContactAnalysisReference;
    }
  | {
      readonly VoicemailRecording: VoicemailRecordingReference;
    }
  | {
      readonly VoicemailRecordingRedacted: VoicemailRecordingReference;
    }
  | {
      readonly VoicemailAnalysis: VoicemailAnalysisReference;
    }
  | {
      readonly VoicemailAnalysisRedacted: VoicemailAnalysisReference;
    };

export const SegmentAttributes: Codec<SegmentAttributes> =
  /* @__PURE__ */ suspend(
    (): Codec<SegmentAttributes> =>
      Schema_Record(Schema_String, SegmentAttributeValue).check(
        isPropertyNames(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ).annotate({
          identifier: "SegmentAttributes",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type SegmentAttributes = Readonly<
  Record<typeof Schema_String.Type, SegmentAttributeValue>
>;

export const ContactSearchSummarySegmentAttributes: Codec<ContactSearchSummarySegmentAttributes> =
  /* @__PURE__ */ suspend(
    (): Codec<ContactSearchSummarySegmentAttributes> =>
      Schema_Record(Schema_String, ContactSearchSummarySegmentAttributeValue)
        .annotate({ format: "password" })
        .check(
          isPropertyNames(
            Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
          ).annotate({
            identifier: "ContactSearchSummarySegmentAttributes",
            expected: "an object with property names matching the schema",
          }),
        ),
  );

export type ContactSearchSummarySegmentAttributes = Readonly<
  Record<typeof Schema_String.Type, ContactSearchSummarySegmentAttributeValue>
>;

export const EvaluationFormScoringStrategy: Codec<EvaluationFormScoringStrategy> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationFormScoringStrategy> =>
      Struct({
        Mode: EvaluationFormScoringMode,
        Status: EvaluationFormScoringStatus,
        ScoreThresholds: optionalKey(
          optionalRestJsonMember(Schema_Array(EvaluationFormScoreThreshold)),
        ),
      }).annotate({ identifier: "EvaluationFormScoringStrategy" }),
  );

export type EvaluationFormScoringStrategy = {
  readonly Mode: EvaluationFormScoringMode;
  readonly Status: EvaluationFormScoringStatus;
  readonly ScoreThresholds?: ReadonlyArray<EvaluationFormScoreThreshold>;
};

export const EvaluationFormQuestionScoringConfiguration: Codec<EvaluationFormQuestionScoringConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationFormQuestionScoringConfiguration> =>
      Struct({
        PointsConfiguration: optionalKey(
          optionalRestJsonMember(QuestionPointsConfiguration),
        ),
        IsExcludedFromScoring: optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        ScoreThresholds: optionalKey(
          optionalRestJsonMember(Schema_Array(EvaluationFormScoreThreshold)),
        ),
      }).annotate({ identifier: "EvaluationFormQuestionScoringConfiguration" }),
  );

export type EvaluationFormQuestionScoringConfiguration = {
  readonly PointsConfiguration?: QuestionPointsConfiguration;
  readonly IsExcludedFromScoring?: typeof Schema_Boolean.Type;
  readonly ScoreThresholds?: ReadonlyArray<EvaluationFormScoreThreshold>;
};

export const EvaluationSummary: Codec<EvaluationSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationSummary> =>
      Struct({
        EvaluationId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
        EvaluationArn: Schema_String,
        EvaluationFormTitle: Schema_String,
        EvaluationFormId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(500),
        ),
        CalibrationSessionId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
          ),
        ),
        Status: EvaluationStatus,
        AutoEvaluationEnabled: optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        AutoEvaluationStatus: optionalKey(
          optionalRestJsonMember(AutoEvaluationStatus),
        ),
        EvaluatorArn: Schema_String,
        Score: optionalKey(optionalRestJsonMember(EvaluationScore)),
        Acknowledgement: optionalKey(
          optionalRestJsonMember(EvaluationAcknowledgementSummary),
        ),
        EvaluationType: optionalKey(optionalRestJsonMember(EvaluationType)),
        CreatedTime: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        LastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        ContactParticipant: optionalKey(
          optionalRestJsonMember(EvaluationContactParticipant),
        ),
      }).annotate({ identifier: "EvaluationSummary" }),
  );

export type EvaluationSummary = {
  readonly EvaluationId: typeof Schema_String.Type;
  readonly EvaluationArn: typeof Schema_String.Type;
  readonly EvaluationFormTitle: typeof Schema_String.Type;
  readonly EvaluationFormId: typeof Schema_String.Type;
  readonly CalibrationSessionId?: typeof Schema_String.Type;
  readonly Status: EvaluationStatus;
  readonly AutoEvaluationEnabled?: typeof Schema_Boolean.Type;
  readonly AutoEvaluationStatus?: AutoEvaluationStatus;
  readonly EvaluatorArn: typeof Schema_String.Type;
  readonly Score?: EvaluationScore;
  readonly Acknowledgement?: EvaluationAcknowledgementSummary;
  readonly EvaluationType?: EvaluationType;
  readonly CreatedTime: typeof Schema_Number.Type;
  readonly LastModifiedTime: typeof Schema_Number.Type;
  readonly ContactParticipant?: EvaluationContactParticipant;
};

export const EvaluationScoresMap: Codec<EvaluationScoresMap> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationScoresMap> =>
      Schema_Record(Schema_String, EvaluationScore).check(
        isMinProperties(0).annotate({
          expected: "a value with at least 0 entries",
        }),
        isMaxProperties(100).annotate({
          expected: "a value with at most 100 entries",
        }),
        isPropertyNames(
          Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
        ).annotate({
          identifier: "EvaluationScoresMap",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type EvaluationScoresMap = Readonly<
  Record<typeof Schema_String.Type, EvaluationScore>
>;

export const EvaluationSearchSummary: Codec<EvaluationSearchSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationSearchSummary> =>
      Struct({
        EvaluationId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
        EvaluationArn: Schema_String,
        EvaluationFormId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
          ),
        ),
        EvaluationFormVersion: Schema_Number.check(Schema_isFinite()),
        EvaluationFormTitle: optionalKey(optionalRestJsonMember(Schema_String)),
        Metadata: EvaluationSearchMetadata,
        Status: EvaluationStatus,
        EvaluationType: optionalKey(optionalRestJsonMember(EvaluationType)),
        CreatedTime: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        LastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        Tags: optionalKey(optionalRestJsonMember(TagMap)),
      }).annotate({ identifier: "EvaluationSearchSummary" }),
  );

export type EvaluationSearchSummary = {
  readonly EvaluationId: typeof Schema_String.Type;
  readonly EvaluationArn: typeof Schema_String.Type;
  readonly EvaluationFormId?: typeof Schema_String.Type;
  readonly EvaluationFormVersion: typeof Schema_Number.Type;
  readonly EvaluationFormTitle?: typeof Schema_String.Type;
  readonly Metadata: EvaluationSearchMetadata;
  readonly Status: EvaluationStatus;
  readonly EvaluationType?: EvaluationType;
  readonly CreatedTime: typeof Schema_Number.Type;
  readonly LastModifiedTime: typeof Schema_Number.Type;
  readonly Tags?: TagMap;
};

export const EvaluationReviewConfiguration: Codec<EvaluationReviewConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationReviewConfiguration> =>
      Struct({
        ReviewNotificationRecipients: Schema_Array(
          EvaluationReviewNotificationRecipient,
        ).check(isMinLength(1)),
        EligibilityDays: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
          ),
        ),
      }).annotate({ identifier: "EvaluationReviewConfiguration" }),
  );

export type EvaluationReviewConfiguration = {
  readonly ReviewNotificationRecipients: ReadonlyArray<EvaluationReviewNotificationRecipient>;
  readonly EligibilityDays?: typeof Schema_Number.Type;
};

export const ExtractionConfiguration: Codec<ExtractionConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<ExtractionConfiguration> =>
      Struct({
        PromptHint: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        NotFoundBehavior: optionalKey(
          optionalRestJsonMember(ExtractionDefinitionNotFoundBehavior),
        ),
      }).annotate({ identifier: "ExtractionConfiguration" }),
  );

export type ExtractionConfiguration = {
  readonly PromptHint: typeof Schema_String.Type;
  readonly NotFoundBehavior?: ExtractionDefinitionNotFoundBehavior;
};

export const RecurrenceConfig: Codec<RecurrenceConfig> =
  /* @__PURE__ */ suspend(
    (): Codec<RecurrenceConfig> =>
      Struct({
        RecurrencePattern: RecurrencePattern,
      }).annotate({ identifier: "RecurrenceConfig" }),
  );

export type RecurrenceConfig = {
  readonly RecurrencePattern: RecurrencePattern;
};

export const ParticipantDetailsToAdd: Codec<ParticipantDetailsToAdd> =
  /* @__PURE__ */ suspend(
    (): Codec<ParticipantDetailsToAdd> =>
      Struct({
        ParticipantRole: optionalKey(optionalRestJsonMember(ParticipantRole)),
        DisplayName: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
          ),
        ),
        ParticipantCapabilities: optionalKey(
          optionalRestJsonMember(ParticipantCapabilities),
        ),
      }).annotate({ identifier: "ParticipantDetailsToAdd" }),
  );

export type ParticipantDetailsToAdd = {
  readonly ParticipantRole?: ParticipantRole;
  readonly DisplayName?: typeof Schema_String.Type;
  readonly ParticipantCapabilities?: ParticipantCapabilities;
};

export const AllowedCapabilities: Codec<AllowedCapabilities> =
  /* @__PURE__ */ suspend(
    (): Codec<AllowedCapabilities> =>
      Struct({
        Customer: optionalKey(optionalRestJsonMember(ParticipantCapabilities)),
        Agent: optionalKey(optionalRestJsonMember(ParticipantCapabilities)),
      }).annotate({ identifier: "AllowedCapabilities" }),
  );

export type AllowedCapabilities = {
  readonly Customer?: ParticipantCapabilities;
  readonly Agent?: ParticipantCapabilities;
};

export const Customer: Codec<Customer> = /* @__PURE__ */ suspend(
  (): Codec<Customer> =>
    Struct({
      DeviceInfo: optionalKey(optionalRestJsonMember(DeviceInfo)),
      Capabilities: optionalKey(
        optionalRestJsonMember(ParticipantCapabilities),
      ),
    }).annotate({ identifier: "Customer" }),
);

export type Customer = {
  readonly DeviceInfo?: DeviceInfo;
  readonly Capabilities?: ParticipantCapabilities;
};

export const PreEvaluationFilters: Codec<PreEvaluationFilters> =
  /* @__PURE__ */ suspend(
    (): Codec<PreEvaluationFilters> =>
      Struct({
        AndConditions: optionalKey(
          optionalRestJsonMember(Schema_Array(PreEvaluationFilter)),
        ),
      }).annotate({ identifier: "PreEvaluationFilters" }),
  );

export type PreEvaluationFilters = {
  readonly AndConditions?: ReadonlyArray<PreEvaluationFilter>;
};

export const SyntheticCustomerConfiguration: Codec<SyntheticCustomerConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<SyntheticCustomerConfiguration> =>
      Struct({
        Enabled: Schema_Boolean,
        Persona: optionalKey(optionalRestJsonMember(SyntheticCustomerPersona)),
        Scenario: optionalKey(
          optionalRestJsonMember(SyntheticCustomerScenario),
        ),
      }).annotate({ identifier: "SyntheticCustomerConfiguration" }),
  );

export type SyntheticCustomerConfiguration = {
  readonly Enabled: typeof Schema_Boolean.Type;
  readonly Persona?: SyntheticCustomerPersona;
  readonly Scenario?: SyntheticCustomerScenario;
};

export const ChatMetrics: Codec<ChatMetrics> = /* @__PURE__ */ suspend(
  (): Codec<ChatMetrics> =>
    Struct({
      ChatContactMetrics: optionalKey(
        optionalRestJsonMember(ChatContactMetrics),
      ),
      AgentMetrics: optionalKey(optionalRestJsonMember(ParticipantMetrics)),
      CustomerMetrics: optionalKey(optionalRestJsonMember(ParticipantMetrics)),
    }).annotate({ identifier: "ChatMetrics" }),
);

export type ChatMetrics = {
  readonly ChatContactMetrics?: ChatContactMetrics;
  readonly AgentMetrics?: ParticipantMetrics;
  readonly CustomerMetrics?: ParticipantMetrics;
};

export const ReplicationConfiguration: Codec<ReplicationConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<ReplicationConfiguration> =>
      Struct({
        ReplicationStatusSummaryList: optionalKey(
          optionalRestJsonMember(
            Schema_Array(ReplicationStatusSummary).check(
              isMinLength(0),
              isMaxLength(11),
            ),
          ),
        ),
        SourceRegion: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinCodePoints(8),
              isMaxCodePoints(31),
              schemaPattern_12,
            ),
          ),
        ),
        GlobalSignInEndpoint: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
          ),
        ),
      }).annotate({ identifier: "ReplicationConfiguration" }),
  );

export type ReplicationConfiguration = {
  readonly ReplicationStatusSummaryList?: ReadonlyArray<ReplicationStatusSummary>;
  readonly SourceRegion?: typeof Schema_String.Type;
  readonly GlobalSignInEndpoint?: typeof Schema_String.Type;
};

export const ClaimedPhoneNumberSummary: Codec<ClaimedPhoneNumberSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<ClaimedPhoneNumberSummary> =>
      Struct({
        PhoneNumberId: optionalKey(optionalRestJsonMember(Schema_String)),
        PhoneNumberArn: optionalKey(optionalRestJsonMember(Schema_String)),
        PhoneNumber: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
        ),
        PhoneNumberCountryCode: optionalKey(
          optionalRestJsonMember(PhoneNumberCountryCode),
        ),
        PhoneNumberType: optionalKey(optionalRestJsonMember(PhoneNumberType)),
        PhoneNumberDescription: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(500),
              schemaPattern_3,
            ),
          ),
        ),
        TargetArn: optionalKey(optionalRestJsonMember(Schema_String)),
        InstanceId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
          ),
        ),
        Tags: optionalKey(optionalRestJsonMember(TagMap)),
        PhoneNumberStatus: optionalKey(
          optionalRestJsonMember(PhoneNumberStatus),
        ),
        SourcePhoneNumberArn: optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
      }).annotate({ identifier: "ClaimedPhoneNumberSummary" }),
  );

export type ClaimedPhoneNumberSummary = {
  readonly PhoneNumberId?: typeof Schema_String.Type;
  readonly PhoneNumberArn?: typeof Schema_String.Type;
  readonly PhoneNumber?: typeof Schema_String.Type;
  readonly PhoneNumberCountryCode?: PhoneNumberCountryCode;
  readonly PhoneNumberType?: PhoneNumberType;
  readonly PhoneNumberDescription?: typeof Schema_String.Type;
  readonly TargetArn?: typeof Schema_String.Type;
  readonly InstanceId?: typeof Schema_String.Type;
  readonly Tags?: TagMap;
  readonly PhoneNumberStatus?: PhoneNumberStatus;
  readonly SourcePhoneNumberArn?: typeof Schema_String.Type;
};

export const UserDataFilters: Codec<UserDataFilters> = /* @__PURE__ */ suspend(
  (): Codec<UserDataFilters> =>
    Struct({
      Queues: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(100)),
        ),
      ),
      ContactFilter: optionalKey(optionalRestJsonMember(ContactFilter)),
      RoutingProfiles: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(100)),
        ),
      ),
      Agents: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(100)),
        ),
      ),
      UserHierarchyGroups: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(1)),
        ),
      ),
    }).annotate({ identifier: "UserDataFilters" }),
);

export type UserDataFilters = {
  readonly Queues?: ReadonlyArray<typeof Schema_String.Type>;
  readonly ContactFilter?: ContactFilter;
  readonly RoutingProfiles?: ReadonlyArray<typeof Schema_String.Type>;
  readonly Agents?: ReadonlyArray<typeof Schema_String.Type>;
  readonly UserHierarchyGroups?: ReadonlyArray<typeof Schema_String.Type>;
};

export const UserData: Codec<UserData> = /* @__PURE__ */ suspend(
  (): Codec<UserData> =>
    Struct({
      User: optionalKey(optionalRestJsonMember(UserReference)),
      RoutingProfile: optionalKey(
        optionalRestJsonMember(RoutingProfileReference),
      ),
      HierarchyPath: optionalKey(
        optionalRestJsonMember(HierarchyPathReference),
      ),
      Status: optionalKey(optionalRestJsonMember(AgentStatusReference)),
      AvailableSlotsByChannel: optionalKey(
        optionalRestJsonMember(ChannelToCountMap),
      ),
      MaxSlotsByChannel: optionalKey(optionalRestJsonMember(ChannelToCountMap)),
      ActiveSlotsByChannel: optionalKey(
        optionalRestJsonMember(ChannelToCountMap),
      ),
      Contacts: optionalKey(
        optionalRestJsonMember(Schema_Array(AgentContactReference)),
      ),
      NextStatus: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(127)),
        ),
      ),
    }).annotate({ identifier: "UserData" }),
);

export type UserData = {
  readonly User?: UserReference;
  readonly RoutingProfile?: RoutingProfileReference;
  readonly HierarchyPath?: HierarchyPathReference;
  readonly Status?: AgentStatusReference;
  readonly AvailableSlotsByChannel?: ChannelToCountMap;
  readonly MaxSlotsByChannel?: ChannelToCountMap;
  readonly ActiveSlotsByChannel?: ChannelToCountMap;
  readonly Contacts?: ReadonlyArray<AgentContactReference>;
  readonly NextStatus?: typeof Schema_String.Type;
};

export const EffectiveOverrideHours: Codec<EffectiveOverrideHours> =
  /* @__PURE__ */ suspend(
    (): Codec<EffectiveOverrideHours> =>
      Struct({
        Date: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
        ),
        OverrideHours: optionalKey(
          optionalRestJsonMember(Schema_Array(OverrideHour)),
        ),
      }).annotate({ identifier: "EffectiveOverrideHours" }),
  );

export type EffectiveOverrideHours = {
  readonly Date?: typeof Schema_String.Type;
  readonly OverrideHours?: ReadonlyArray<OverrideHour>;
};

export const HistoricalMetric: Codec<HistoricalMetric> =
  /* @__PURE__ */ suspend(
    (): Codec<HistoricalMetric> =>
      Struct({
        Name: optionalKey(optionalRestJsonMember(HistoricalMetricName)),
        Threshold: optionalKey(optionalRestJsonMember(Threshold)),
        Statistic: optionalKey(optionalRestJsonMember(Statistic)),
        Unit: optionalKey(optionalRestJsonMember(Unit)),
      }).annotate({ identifier: "HistoricalMetric" }),
  );

export type HistoricalMetric = {
  readonly Name?: HistoricalMetricName;
  readonly Threshold?: Threshold;
  readonly Statistic?: Statistic;
  readonly Unit?: Unit;
};

export const FilterV2: Codec<FilterV2> = /* @__PURE__ */ suspend(
  (): Codec<FilterV2> =>
    Struct({
      FilterKey: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(250)),
        ),
      ),
      FilterValues: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(250)),
          ).check(isMinLength(1), isMaxLength(100)),
        ),
      ),
      StringCondition: optionalKey(
        optionalRestJsonMember(FilterV2StringCondition),
      ),
    }).annotate({ identifier: "FilterV2" }),
);

export type FilterV2 = {
  readonly FilterKey?: typeof Schema_String.Type;
  readonly FilterValues?: ReadonlyArray<typeof Schema_String.Type>;
  readonly StringCondition?: FilterV2StringCondition;
};

export const EvaluationFormAIVersionSummary: Codec<EvaluationFormAIVersionSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationFormAIVersionSummary> =>
      Struct({
        AIVersionName: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
        ),
        AIVersionLifecycle: EvaluationFormAIVersionLifecycle,
      }).annotate({ identifier: "EvaluationFormAIVersionSummary" }),
  );

export type EvaluationFormAIVersionSummary = {
  readonly AIVersionName: typeof Schema_String.Type;
  readonly AIVersionLifecycle: EvaluationFormAIVersionLifecycle;
};

export const AnalyticsDashboardSearchFilter: Codec<AnalyticsDashboardSearchFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<AnalyticsDashboardSearchFilter> =>
      Struct({
        TagFilter: optionalKey(optionalRestJsonMember(ControlPlaneTagFilter)),
      }).annotate({ identifier: "AnalyticsDashboardSearchFilter" }),
  );

export type AnalyticsDashboardSearchFilter = {
  readonly TagFilter?: ControlPlaneTagFilter;
};

export const AnalyticsWidgetSearchFilter: Codec<AnalyticsWidgetSearchFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<AnalyticsWidgetSearchFilter> =>
      Struct({
        TagFilter: optionalKey(optionalRestJsonMember(ControlPlaneTagFilter)),
      }).annotate({ identifier: "AnalyticsWidgetSearchFilter" }),
  );

export type AnalyticsWidgetSearchFilter = {
  readonly TagFilter?: ControlPlaneTagFilter;
};

export const ContactFlowModuleSearchFilter: Codec<ContactFlowModuleSearchFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<ContactFlowModuleSearchFilter> =>
      Struct({
        TagFilter: optionalKey(optionalRestJsonMember(ControlPlaneTagFilter)),
      }).annotate({ identifier: "ContactFlowModuleSearchFilter" }),
  );

export type ContactFlowModuleSearchFilter = {
  readonly TagFilter?: ControlPlaneTagFilter;
};

export const EmailAddressSearchFilter: Codec<EmailAddressSearchFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<EmailAddressSearchFilter> =>
      Struct({
        TagFilter: optionalKey(optionalRestJsonMember(ControlPlaneTagFilter)),
      }).annotate({ identifier: "EmailAddressSearchFilter" }),
  );

export type EmailAddressSearchFilter = {
  readonly TagFilter?: ControlPlaneTagFilter;
};

export const HoursOfOperationSearchFilter: Codec<HoursOfOperationSearchFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<HoursOfOperationSearchFilter> =>
      Struct({
        TagFilter: optionalKey(optionalRestJsonMember(ControlPlaneTagFilter)),
      }).annotate({ identifier: "HoursOfOperationSearchFilter" }),
  );

export type HoursOfOperationSearchFilter = {
  readonly TagFilter?: ControlPlaneTagFilter;
};

export const MetricSearchFilter: Codec<MetricSearchFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<MetricSearchFilter> =>
      Struct({
        TagFilter: optionalKey(optionalRestJsonMember(ControlPlaneTagFilter)),
      }).annotate({ identifier: "MetricSearchFilter" }),
  );

export type MetricSearchFilter = {
  readonly TagFilter?: ControlPlaneTagFilter;
};

export const PromptSearchFilter: Codec<PromptSearchFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<PromptSearchFilter> =>
      Struct({
        TagFilter: optionalKey(optionalRestJsonMember(ControlPlaneTagFilter)),
      }).annotate({ identifier: "PromptSearchFilter" }),
  );

export type PromptSearchFilter = {
  readonly TagFilter?: ControlPlaneTagFilter;
};

export const QueueSearchFilter: Codec<QueueSearchFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<QueueSearchFilter> =>
      Struct({
        TagFilter: optionalKey(optionalRestJsonMember(ControlPlaneTagFilter)),
      }).annotate({ identifier: "QueueSearchFilter" }),
  );

export type QueueSearchFilter = {
  readonly TagFilter?: ControlPlaneTagFilter;
};

export const QuickConnectSearchFilter: Codec<QuickConnectSearchFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<QuickConnectSearchFilter> =>
      Struct({
        TagFilter: optionalKey(optionalRestJsonMember(ControlPlaneTagFilter)),
      }).annotate({ identifier: "QuickConnectSearchFilter" }),
  );

export type QuickConnectSearchFilter = {
  readonly TagFilter?: ControlPlaneTagFilter;
};

export const RoutingProfileSearchFilter: Codec<RoutingProfileSearchFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<RoutingProfileSearchFilter> =>
      Struct({
        TagFilter: optionalKey(optionalRestJsonMember(ControlPlaneTagFilter)),
      }).annotate({ identifier: "RoutingProfileSearchFilter" }),
  );

export type RoutingProfileSearchFilter = {
  readonly TagFilter?: ControlPlaneTagFilter;
};

export const SecurityProfilesSearchFilter: Codec<SecurityProfilesSearchFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<SecurityProfilesSearchFilter> =>
      Struct({
        TagFilter: optionalKey(optionalRestJsonMember(ControlPlaneTagFilter)),
      }).annotate({ identifier: "SecurityProfilesSearchFilter" }),
  );

export type SecurityProfilesSearchFilter = {
  readonly TagFilter?: ControlPlaneTagFilter;
};

export const TestCaseSearchFilter: Codec<TestCaseSearchFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<TestCaseSearchFilter> =>
      Struct({
        TagFilter: optionalKey(optionalRestJsonMember(ControlPlaneTagFilter)),
      }).annotate({ identifier: "TestCaseSearchFilter" }),
  );

export type TestCaseSearchFilter = {
  readonly TagFilter?: ControlPlaneTagFilter;
};

export const CategoriesAttributeFilter: Codec<CategoriesAttributeFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<CategoriesAttributeFilter> =>
      Struct({
        OrConditions: optionalKey(
          optionalRestJsonMember(Schema_Array(CategoriesAttributeAndCondition)),
        ),
        AndCondition: optionalKey(
          optionalRestJsonMember(CategoriesAttributeAndCondition),
        ),
        TagCondition: optionalKey(optionalRestJsonMember(TagCondition)),
      }).annotate({ identifier: "CategoriesAttributeFilter" }),
  );

export type CategoriesAttributeFilter = {
  readonly OrConditions?: ReadonlyArray<CategoriesAttributeAndCondition>;
  readonly AndCondition?: CategoriesAttributeAndCondition;
  readonly TagCondition?: TagCondition;
};

export const ControlPlaneAttributeFilter: Codec<ControlPlaneAttributeFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<ControlPlaneAttributeFilter> =>
      Struct({
        OrConditions: optionalKey(
          optionalRestJsonMember(Schema_Array(CommonAttributeAndCondition)),
        ),
        AndCondition: optionalKey(
          optionalRestJsonMember(CommonAttributeAndCondition),
        ),
        TagCondition: optionalKey(optionalRestJsonMember(TagCondition)),
      }).annotate({ identifier: "ControlPlaneAttributeFilter" }),
  );

export type ControlPlaneAttributeFilter = {
  readonly OrConditions?: ReadonlyArray<CommonAttributeAndCondition>;
  readonly AndCondition?: CommonAttributeAndCondition;
  readonly TagCondition?: TagCondition;
};

export const RuleAttributeFilter: Codec<RuleAttributeFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<RuleAttributeFilter> =>
      Struct({
        OrConditions: optionalKey(
          optionalRestJsonMember(Schema_Array(RuleAttributeAndCondition)),
        ),
        AndCondition: optionalKey(
          optionalRestJsonMember(RuleAttributeAndCondition),
        ),
        TagCondition: optionalKey(optionalRestJsonMember(TagCondition)),
      }).annotate({ identifier: "RuleAttributeFilter" }),
  );

export type RuleAttributeFilter = {
  readonly OrConditions?: ReadonlyArray<RuleAttributeAndCondition>;
  readonly AndCondition?: RuleAttributeAndCondition;
  readonly TagCondition?: TagCondition;
};

export const AgentStatusSearchCriteria: Codec<AgentStatusSearchCriteria> =
  /* @__PURE__ */ suspend(
    (): Codec<AgentStatusSearchCriteria> =>
      Struct({
        OrConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend(
                (): Codec<AgentStatusSearchCriteria> =>
                  AgentStatusSearchCriteria,
              ),
            ),
          ),
        ),
        AndConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend(
                (): Codec<AgentStatusSearchCriteria> =>
                  AgentStatusSearchCriteria,
              ),
            ),
          ),
        ),
        StringCondition: optionalKey(optionalRestJsonMember(StringCondition)),
      }).annotate({ identifier: "AgentStatusSearchCriteria" }),
  );

export type AgentStatusSearchCriteria = {
  readonly OrConditions?: ReadonlyArray<AgentStatusSearchCriteria>;
  readonly AndConditions?: ReadonlyArray<AgentStatusSearchCriteria>;
  readonly StringCondition?: StringCondition;
};

export const ContactFlowModuleSearchCriteria: Codec<ContactFlowModuleSearchCriteria> =
  /* @__PURE__ */ suspend(
    (): Codec<ContactFlowModuleSearchCriteria> =>
      Struct({
        OrConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend(
                (): Codec<ContactFlowModuleSearchCriteria> =>
                  ContactFlowModuleSearchCriteria,
              ),
            ),
          ),
        ),
        AndConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend(
                (): Codec<ContactFlowModuleSearchCriteria> =>
                  ContactFlowModuleSearchCriteria,
              ),
            ),
          ),
        ),
        StringCondition: optionalKey(optionalRestJsonMember(StringCondition)),
        StateCondition: optionalKey(
          optionalRestJsonMember(ContactFlowModuleState),
        ),
        StatusCondition: optionalKey(
          optionalRestJsonMember(ContactFlowModuleStatus),
        ),
      }).annotate({ identifier: "ContactFlowModuleSearchCriteria" }),
  );

export type ContactFlowModuleSearchCriteria = {
  readonly OrConditions?: ReadonlyArray<ContactFlowModuleSearchCriteria>;
  readonly AndConditions?: ReadonlyArray<ContactFlowModuleSearchCriteria>;
  readonly StringCondition?: StringCondition;
  readonly StateCondition?: ContactFlowModuleState;
  readonly StatusCondition?: ContactFlowModuleStatus;
};

export const ContactFlowSearchCriteria: Codec<ContactFlowSearchCriteria> =
  /* @__PURE__ */ suspend(
    (): Codec<ContactFlowSearchCriteria> =>
      Struct({
        OrConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend(
                (): Codec<ContactFlowSearchCriteria> =>
                  ContactFlowSearchCriteria,
              ),
            ),
          ),
        ),
        AndConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend(
                (): Codec<ContactFlowSearchCriteria> =>
                  ContactFlowSearchCriteria,
              ),
            ),
          ),
        ),
        StringCondition: optionalKey(optionalRestJsonMember(StringCondition)),
        TypeCondition: optionalKey(optionalRestJsonMember(ContactFlowType)),
        StateCondition: optionalKey(optionalRestJsonMember(ContactFlowState)),
        StatusCondition: optionalKey(optionalRestJsonMember(ContactFlowStatus)),
      }).annotate({ identifier: "ContactFlowSearchCriteria" }),
  );

export type ContactFlowSearchCriteria = {
  readonly OrConditions?: ReadonlyArray<ContactFlowSearchCriteria>;
  readonly AndConditions?: ReadonlyArray<ContactFlowSearchCriteria>;
  readonly StringCondition?: StringCondition;
  readonly TypeCondition?: ContactFlowType;
  readonly StateCondition?: ContactFlowState;
  readonly StatusCondition?: ContactFlowStatus;
};

export const DataTableSearchCriteria: Codec<DataTableSearchCriteria> =
  /* @__PURE__ */ suspend(
    (): Codec<DataTableSearchCriteria> =>
      Struct({
        OrConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend(
                (): Codec<DataTableSearchCriteria> => DataTableSearchCriteria,
              ),
            ),
          ),
        ),
        AndConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend(
                (): Codec<DataTableSearchCriteria> => DataTableSearchCriteria,
              ),
            ),
          ),
        ),
        StringCondition: optionalKey(optionalRestJsonMember(StringCondition)),
      }).annotate({ identifier: "DataTableSearchCriteria" }),
  );

export type DataTableSearchCriteria = {
  readonly OrConditions?: ReadonlyArray<DataTableSearchCriteria>;
  readonly AndConditions?: ReadonlyArray<DataTableSearchCriteria>;
  readonly StringCondition?: StringCondition;
};

export const EmailAddressSearchCriteria: Codec<EmailAddressSearchCriteria> =
  /* @__PURE__ */ suspend(
    (): Codec<EmailAddressSearchCriteria> =>
      Struct({
        OrConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend(
                (): Codec<EmailAddressSearchCriteria> =>
                  EmailAddressSearchCriteria,
              ),
            ),
          ),
        ),
        AndConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend(
                (): Codec<EmailAddressSearchCriteria> =>
                  EmailAddressSearchCriteria,
              ),
            ),
          ),
        ),
        StringCondition: optionalKey(optionalRestJsonMember(StringCondition)),
      }).annotate({ identifier: "EmailAddressSearchCriteria" }),
  );

export type EmailAddressSearchCriteria = {
  readonly OrConditions?: ReadonlyArray<EmailAddressSearchCriteria>;
  readonly AndConditions?: ReadonlyArray<EmailAddressSearchCriteria>;
  readonly StringCondition?: StringCondition;
};

export const HoursOfOperationSearchCriteria: Codec<HoursOfOperationSearchCriteria> =
  /* @__PURE__ */ suspend(
    (): Codec<HoursOfOperationSearchCriteria> =>
      Struct({
        OrConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend(
                (): Codec<HoursOfOperationSearchCriteria> =>
                  HoursOfOperationSearchCriteria,
              ),
            ),
          ),
        ),
        AndConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend(
                (): Codec<HoursOfOperationSearchCriteria> =>
                  HoursOfOperationSearchCriteria,
              ),
            ),
          ),
        ),
        StringCondition: optionalKey(optionalRestJsonMember(StringCondition)),
      }).annotate({ identifier: "HoursOfOperationSearchCriteria" }),
  );

export type HoursOfOperationSearchCriteria = {
  readonly OrConditions?: ReadonlyArray<HoursOfOperationSearchCriteria>;
  readonly AndConditions?: ReadonlyArray<HoursOfOperationSearchCriteria>;
  readonly StringCondition?: StringCondition;
};

export const NotificationSearchCriteria: Codec<NotificationSearchCriteria> =
  /* @__PURE__ */ suspend(
    (): Codec<NotificationSearchCriteria> =>
      Struct({
        OrConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend(
                (): Codec<NotificationSearchCriteria> =>
                  NotificationSearchCriteria,
              ),
            ),
          ),
        ),
        AndConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend(
                (): Codec<NotificationSearchCriteria> =>
                  NotificationSearchCriteria,
              ),
            ),
          ),
        ),
        StringCondition: optionalKey(optionalRestJsonMember(StringCondition)),
      }).annotate({ identifier: "NotificationSearchCriteria" }),
  );

export type NotificationSearchCriteria = {
  readonly OrConditions?: ReadonlyArray<NotificationSearchCriteria>;
  readonly AndConditions?: ReadonlyArray<NotificationSearchCriteria>;
  readonly StringCondition?: StringCondition;
};

export const PredefinedAttributeSearchCriteria: Codec<PredefinedAttributeSearchCriteria> =
  /* @__PURE__ */ suspend(
    (): Codec<PredefinedAttributeSearchCriteria> =>
      Struct({
        OrConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend(
                (): Codec<PredefinedAttributeSearchCriteria> =>
                  PredefinedAttributeSearchCriteria,
              ),
            ),
          ),
        ),
        AndConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend(
                (): Codec<PredefinedAttributeSearchCriteria> =>
                  PredefinedAttributeSearchCriteria,
              ),
            ),
          ),
        ),
        StringCondition: optionalKey(optionalRestJsonMember(StringCondition)),
      }).annotate({ identifier: "PredefinedAttributeSearchCriteria" }),
  );

export type PredefinedAttributeSearchCriteria = {
  readonly OrConditions?: ReadonlyArray<PredefinedAttributeSearchCriteria>;
  readonly AndConditions?: ReadonlyArray<PredefinedAttributeSearchCriteria>;
  readonly StringCondition?: StringCondition;
};

export const PromptSearchCriteria: Codec<PromptSearchCriteria> =
  /* @__PURE__ */ suspend(
    (): Codec<PromptSearchCriteria> =>
      Struct({
        OrConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend((): Codec<PromptSearchCriteria> => PromptSearchCriteria),
            ),
          ),
        ),
        AndConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend((): Codec<PromptSearchCriteria> => PromptSearchCriteria),
            ),
          ),
        ),
        StringCondition: optionalKey(optionalRestJsonMember(StringCondition)),
      }).annotate({ identifier: "PromptSearchCriteria" }),
  );

export type PromptSearchCriteria = {
  readonly OrConditions?: ReadonlyArray<PromptSearchCriteria>;
  readonly AndConditions?: ReadonlyArray<PromptSearchCriteria>;
  readonly StringCondition?: StringCondition;
};

export const QueueSearchCriteria: Codec<QueueSearchCriteria> =
  /* @__PURE__ */ suspend(
    (): Codec<QueueSearchCriteria> =>
      Struct({
        OrConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend((): Codec<QueueSearchCriteria> => QueueSearchCriteria),
            ),
          ),
        ),
        AndConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend((): Codec<QueueSearchCriteria> => QueueSearchCriteria),
            ),
          ),
        ),
        StringCondition: optionalKey(optionalRestJsonMember(StringCondition)),
        QueueTypeCondition: optionalKey(
          optionalRestJsonMember(SearchableQueueType),
        ),
      }).annotate({ identifier: "QueueSearchCriteria" }),
  );

export type QueueSearchCriteria = {
  readonly OrConditions?: ReadonlyArray<QueueSearchCriteria>;
  readonly AndConditions?: ReadonlyArray<QueueSearchCriteria>;
  readonly StringCondition?: StringCondition;
  readonly QueueTypeCondition?: SearchableQueueType;
};

export const QuickConnectSearchCriteria: Codec<QuickConnectSearchCriteria> =
  /* @__PURE__ */ suspend(
    (): Codec<QuickConnectSearchCriteria> =>
      Struct({
        OrConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend(
                (): Codec<QuickConnectSearchCriteria> =>
                  QuickConnectSearchCriteria,
              ),
            ),
          ),
        ),
        AndConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend(
                (): Codec<QuickConnectSearchCriteria> =>
                  QuickConnectSearchCriteria,
              ),
            ),
          ),
        ),
        StringCondition: optionalKey(optionalRestJsonMember(StringCondition)),
      }).annotate({ identifier: "QuickConnectSearchCriteria" }),
  );

export type QuickConnectSearchCriteria = {
  readonly OrConditions?: ReadonlyArray<QuickConnectSearchCriteria>;
  readonly AndConditions?: ReadonlyArray<QuickConnectSearchCriteria>;
  readonly StringCondition?: StringCondition;
};

export const RoutingProfileSearchCriteria: Codec<RoutingProfileSearchCriteria> =
  /* @__PURE__ */ suspend(
    (): Codec<RoutingProfileSearchCriteria> =>
      Struct({
        OrConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend(
                (): Codec<RoutingProfileSearchCriteria> =>
                  RoutingProfileSearchCriteria,
              ),
            ),
          ),
        ),
        AndConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend(
                (): Codec<RoutingProfileSearchCriteria> =>
                  RoutingProfileSearchCriteria,
              ),
            ),
          ),
        ),
        StringCondition: optionalKey(optionalRestJsonMember(StringCondition)),
      }).annotate({ identifier: "RoutingProfileSearchCriteria" }),
  );

export type RoutingProfileSearchCriteria = {
  readonly OrConditions?: ReadonlyArray<RoutingProfileSearchCriteria>;
  readonly AndConditions?: ReadonlyArray<RoutingProfileSearchCriteria>;
  readonly StringCondition?: StringCondition;
};

export const RulesSearchCriteria: Codec<RulesSearchCriteria> =
  /* @__PURE__ */ suspend(
    (): Codec<RulesSearchCriteria> =>
      Struct({
        OrConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend((): Codec<RulesSearchCriteria> => RulesSearchCriteria),
            ),
          ),
        ),
        AndConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend((): Codec<RulesSearchCriteria> => RulesSearchCriteria),
            ),
          ),
        ),
        StringCondition: optionalKey(optionalRestJsonMember(StringCondition)),
      }).annotate({ identifier: "RulesSearchCriteria" }),
  );

export type RulesSearchCriteria = {
  readonly OrConditions?: ReadonlyArray<RulesSearchCriteria>;
  readonly AndConditions?: ReadonlyArray<RulesSearchCriteria>;
  readonly StringCondition?: StringCondition;
};

export const SecurityProfileSearchCriteria: Codec<SecurityProfileSearchCriteria> =
  /* @__PURE__ */ suspend(
    (): Codec<SecurityProfileSearchCriteria> =>
      Struct({
        OrConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend(
                (): Codec<SecurityProfileSearchCriteria> =>
                  SecurityProfileSearchCriteria,
              ),
            ),
          ),
        ),
        AndConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend(
                (): Codec<SecurityProfileSearchCriteria> =>
                  SecurityProfileSearchCriteria,
              ),
            ),
          ),
        ),
        StringCondition: optionalKey(optionalRestJsonMember(StringCondition)),
      }).annotate({ identifier: "SecurityProfileSearchCriteria" }),
  );

export type SecurityProfileSearchCriteria = {
  readonly OrConditions?: ReadonlyArray<SecurityProfileSearchCriteria>;
  readonly AndConditions?: ReadonlyArray<SecurityProfileSearchCriteria>;
  readonly StringCondition?: StringCondition;
};

export const TestCaseSearchCriteria: Codec<TestCaseSearchCriteria> =
  /* @__PURE__ */ suspend(
    (): Codec<TestCaseSearchCriteria> =>
      Struct({
        OrConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend(
                (): Codec<TestCaseSearchCriteria> => TestCaseSearchCriteria,
              ),
            ),
          ),
        ),
        AndConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend(
                (): Codec<TestCaseSearchCriteria> => TestCaseSearchCriteria,
              ),
            ),
          ),
        ),
        StringCondition: optionalKey(optionalRestJsonMember(StringCondition)),
        StatusCondition: optionalKey(optionalRestJsonMember(TestCaseStatus)),
      }).annotate({ identifier: "TestCaseSearchCriteria" }),
  );

export type TestCaseSearchCriteria = {
  readonly OrConditions?: ReadonlyArray<TestCaseSearchCriteria>;
  readonly AndConditions?: ReadonlyArray<TestCaseSearchCriteria>;
  readonly StringCondition?: StringCondition;
  readonly StatusCondition?: TestCaseStatus;
};

export const UserHierarchyGroupSearchCriteria: Codec<UserHierarchyGroupSearchCriteria> =
  /* @__PURE__ */ suspend(
    (): Codec<UserHierarchyGroupSearchCriteria> =>
      Struct({
        OrConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend(
                (): Codec<UserHierarchyGroupSearchCriteria> =>
                  UserHierarchyGroupSearchCriteria,
              ),
            ),
          ),
        ),
        AndConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend(
                (): Codec<UserHierarchyGroupSearchCriteria> =>
                  UserHierarchyGroupSearchCriteria,
              ),
            ),
          ),
        ),
        StringCondition: optionalKey(optionalRestJsonMember(StringCondition)),
      }).annotate({ identifier: "UserHierarchyGroupSearchCriteria" }),
  );

export type UserHierarchyGroupSearchCriteria = {
  readonly OrConditions?: ReadonlyArray<UserHierarchyGroupSearchCriteria>;
  readonly AndConditions?: ReadonlyArray<UserHierarchyGroupSearchCriteria>;
  readonly StringCondition?: StringCondition;
};

export const ViewSearchCriteria: Codec<ViewSearchCriteria> =
  /* @__PURE__ */ suspend(
    (): Codec<ViewSearchCriteria> =>
      Struct({
        OrConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend((): Codec<ViewSearchCriteria> => ViewSearchCriteria),
            ),
          ),
        ),
        AndConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend((): Codec<ViewSearchCriteria> => ViewSearchCriteria),
            ),
          ),
        ),
        StringCondition: optionalKey(optionalRestJsonMember(StringCondition)),
        ViewTypeCondition: optionalKey(optionalRestJsonMember(ViewType)),
        ViewStatusCondition: optionalKey(optionalRestJsonMember(ViewStatus)),
      }).annotate({ identifier: "ViewSearchCriteria" }),
  );

export type ViewSearchCriteria = {
  readonly OrConditions?: ReadonlyArray<ViewSearchCriteria>;
  readonly AndConditions?: ReadonlyArray<ViewSearchCriteria>;
  readonly StringCondition?: StringCondition;
  readonly ViewTypeCondition?: ViewType;
  readonly ViewStatusCondition?: ViewStatus;
};

export const WorkspaceAssociationSearchCriteria: Codec<WorkspaceAssociationSearchCriteria> =
  /* @__PURE__ */ suspend(
    (): Codec<WorkspaceAssociationSearchCriteria> =>
      Struct({
        OrConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend(
                (): Codec<WorkspaceAssociationSearchCriteria> =>
                  WorkspaceAssociationSearchCriteria,
              ),
            ),
          ),
        ),
        AndConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend(
                (): Codec<WorkspaceAssociationSearchCriteria> =>
                  WorkspaceAssociationSearchCriteria,
              ),
            ),
          ),
        ),
        StringCondition: optionalKey(optionalRestJsonMember(StringCondition)),
      }).annotate({ identifier: "WorkspaceAssociationSearchCriteria" }),
  );

export type WorkspaceAssociationSearchCriteria = {
  readonly OrConditions?: ReadonlyArray<WorkspaceAssociationSearchCriteria>;
  readonly AndConditions?: ReadonlyArray<WorkspaceAssociationSearchCriteria>;
  readonly StringCondition?: StringCondition;
};

export const WorkspaceSearchCriteria: Codec<WorkspaceSearchCriteria> =
  /* @__PURE__ */ suspend(
    (): Codec<WorkspaceSearchCriteria> =>
      Struct({
        OrConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend(
                (): Codec<WorkspaceSearchCriteria> => WorkspaceSearchCriteria,
              ),
            ),
          ),
        ),
        AndConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend(
                (): Codec<WorkspaceSearchCriteria> => WorkspaceSearchCriteria,
              ),
            ),
          ),
        ),
        StringCondition: optionalKey(optionalRestJsonMember(StringCondition)),
      }).annotate({ identifier: "WorkspaceSearchCriteria" }),
  );

export type WorkspaceSearchCriteria = {
  readonly OrConditions?: ReadonlyArray<WorkspaceSearchCriteria>;
  readonly AndConditions?: ReadonlyArray<WorkspaceSearchCriteria>;
  readonly StringCondition?: StringCondition;
};

export const ResourceTagsSearchCriteria: Codec<ResourceTagsSearchCriteria> =
  /* @__PURE__ */ suspend(
    (): Codec<ResourceTagsSearchCriteria> =>
      Struct({
        TagSearchCondition: optionalKey(
          optionalRestJsonMember(TagSearchCondition),
        ),
      }).annotate({ identifier: "ResourceTagsSearchCriteria" }),
  );

export type ResourceTagsSearchCriteria = {
  readonly TagSearchCondition?: TagSearchCondition;
};

export const AnalyticsDashboardSearchCriteria: Codec<AnalyticsDashboardSearchCriteria> =
  /* @__PURE__ */ suspend(
    (): Codec<AnalyticsDashboardSearchCriteria> =>
      Struct({
        OrConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend(
                (): Codec<AnalyticsDashboardSearchCriteria> =>
                  AnalyticsDashboardSearchCriteria,
              ),
            ),
          ),
        ),
        AndConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend(
                (): Codec<AnalyticsDashboardSearchCriteria> =>
                  AnalyticsDashboardSearchCriteria,
              ),
            ),
          ),
        ),
        StringCondition: optionalKey(optionalRestJsonMember(StringCondition)),
        DateTimeCondition: optionalKey(
          optionalRestJsonMember(DateTimeCondition),
        ),
      }).annotate({ identifier: "AnalyticsDashboardSearchCriteria" }),
  );

export type AnalyticsDashboardSearchCriteria = {
  readonly OrConditions?: ReadonlyArray<AnalyticsDashboardSearchCriteria>;
  readonly AndConditions?: ReadonlyArray<AnalyticsDashboardSearchCriteria>;
  readonly StringCondition?: StringCondition;
  readonly DateTimeCondition?: DateTimeCondition;
};

export const AnalyticsWidgetSearchCriteria: Codec<AnalyticsWidgetSearchCriteria> =
  /* @__PURE__ */ suspend(
    (): Codec<AnalyticsWidgetSearchCriteria> =>
      Struct({
        OrConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend(
                (): Codec<AnalyticsWidgetSearchCriteria> =>
                  AnalyticsWidgetSearchCriteria,
              ),
            ),
          ),
        ),
        AndConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend(
                (): Codec<AnalyticsWidgetSearchCriteria> =>
                  AnalyticsWidgetSearchCriteria,
              ),
            ),
          ),
        ),
        StringCondition: optionalKey(optionalRestJsonMember(StringCondition)),
        DateTimeCondition: optionalKey(
          optionalRestJsonMember(DateTimeCondition),
        ),
      }).annotate({ identifier: "AnalyticsWidgetSearchCriteria" }),
  );

export type AnalyticsWidgetSearchCriteria = {
  readonly OrConditions?: ReadonlyArray<AnalyticsWidgetSearchCriteria>;
  readonly AndConditions?: ReadonlyArray<AnalyticsWidgetSearchCriteria>;
  readonly StringCondition?: StringCondition;
  readonly DateTimeCondition?: DateTimeCondition;
};

export const Condition: Codec<Condition> = /* @__PURE__ */ suspend(
  (): Codec<Condition> =>
    Struct({
      StringCondition: optionalKey(optionalRestJsonMember(StringCondition)),
      NumberCondition: optionalKey(optionalRestJsonMember(NumberCondition)),
    }).annotate({ identifier: "Condition" }),
);

export type Condition = {
  readonly StringCondition?: StringCondition;
  readonly NumberCondition?: NumberCondition;
};

export const EvaluationFormSearchCriteria: Codec<EvaluationFormSearchCriteria> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationFormSearchCriteria> =>
      Struct({
        OrConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend(
                (): Codec<EvaluationFormSearchCriteria> =>
                  EvaluationFormSearchCriteria,
              ),
            ),
          ),
        ),
        AndConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend(
                (): Codec<EvaluationFormSearchCriteria> =>
                  EvaluationFormSearchCriteria,
              ),
            ),
          ),
        ),
        StringCondition: optionalKey(optionalRestJsonMember(StringCondition)),
        NumberCondition: optionalKey(optionalRestJsonMember(NumberCondition)),
        BooleanCondition: optionalKey(optionalRestJsonMember(BooleanCondition)),
        DateTimeCondition: optionalKey(
          optionalRestJsonMember(DateTimeCondition),
        ),
      }).annotate({ identifier: "EvaluationFormSearchCriteria" }),
  );

export type EvaluationFormSearchCriteria = {
  readonly OrConditions?: ReadonlyArray<EvaluationFormSearchCriteria>;
  readonly AndConditions?: ReadonlyArray<EvaluationFormSearchCriteria>;
  readonly StringCondition?: StringCondition;
  readonly NumberCondition?: NumberCondition;
  readonly BooleanCondition?: BooleanCondition;
  readonly DateTimeCondition?: DateTimeCondition;
};

export const MetricSearchCriteria: Codec<MetricSearchCriteria> =
  /* @__PURE__ */ suspend(
    (): Codec<MetricSearchCriteria> =>
      Struct({
        OrConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend((): Codec<MetricSearchCriteria> => MetricSearchCriteria),
            ),
          ),
        ),
        AndConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend((): Codec<MetricSearchCriteria> => MetricSearchCriteria),
            ),
          ),
        ),
        StringCondition: optionalKey(optionalRestJsonMember(StringCondition)),
        BooleanCondition: optionalKey(optionalRestJsonMember(BooleanCondition)),
      }).annotate({ identifier: "MetricSearchCriteria" }),
  );

export type MetricSearchCriteria = {
  readonly OrConditions?: ReadonlyArray<MetricSearchCriteria>;
  readonly AndConditions?: ReadonlyArray<MetricSearchCriteria>;
  readonly StringCondition?: StringCondition;
  readonly BooleanCondition?: BooleanCondition;
};

export const EvaluationSearchCriteria: Codec<EvaluationSearchCriteria> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationSearchCriteria> =>
      Struct({
        OrConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend(
                (): Codec<EvaluationSearchCriteria> => EvaluationSearchCriteria,
              ),
            ),
          ),
        ),
        AndConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend(
                (): Codec<EvaluationSearchCriteria> => EvaluationSearchCriteria,
              ),
            ),
          ),
        ),
        StringCondition: optionalKey(optionalRestJsonMember(StringCondition)),
        NumberCondition: optionalKey(optionalRestJsonMember(NumberCondition)),
        BooleanCondition: optionalKey(optionalRestJsonMember(BooleanCondition)),
        DateTimeCondition: optionalKey(
          optionalRestJsonMember(DateTimeCondition),
        ),
        DecimalCondition: optionalKey(optionalRestJsonMember(DecimalCondition)),
      }).annotate({ identifier: "EvaluationSearchCriteria" }),
  );

export type EvaluationSearchCriteria = {
  readonly OrConditions?: ReadonlyArray<EvaluationSearchCriteria>;
  readonly AndConditions?: ReadonlyArray<EvaluationSearchCriteria>;
  readonly StringCondition?: StringCondition;
  readonly NumberCondition?: NumberCondition;
  readonly BooleanCondition?: BooleanCondition;
  readonly DateTimeCondition?: DateTimeCondition;
  readonly DecimalCondition?: DecimalCondition;
};

export const Transcript: Codec<Transcript> = /* @__PURE__ */ suspend(
  (): Codec<Transcript> =>
    Struct({
      Criteria: Schema_Array(TranscriptCriteria).check(
        isMinLength(0),
        isMaxLength(6),
      ),
      MatchType: optionalKey(optionalRestJsonMember(SearchContactsMatchType)),
    }).annotate({ identifier: "Transcript" }),
);

export type Transcript = {
  readonly Criteria: ReadonlyArray<TranscriptCriteria>;
  readonly MatchType?: SearchContactsMatchType;
};

export const SearchableRoutingCriteriaStep: Codec<SearchableRoutingCriteriaStep> =
  /* @__PURE__ */ suspend(
    (): Codec<SearchableRoutingCriteriaStep> =>
      Struct({
        AgentCriteria: optionalKey(
          optionalRestJsonMember(SearchableAgentCriteriaStep),
        ),
      }).annotate({ identifier: "SearchableRoutingCriteriaStep" }),
  );

export type SearchableRoutingCriteriaStep = {
  readonly AgentCriteria?: SearchableAgentCriteriaStep;
};

export const WisdomInfo: Codec<WisdomInfo> = /* @__PURE__ */ suspend(
  (): Codec<WisdomInfo> =>
    Struct({
      SessionArn: optionalKey(optionalRestJsonMember(Schema_String)),
      AiAgents: optionalKey(optionalRestJsonMember(Schema_Array(AiAgentInfo))),
    }).annotate({ identifier: "WisdomInfo" }),
);

export type WisdomInfo = {
  readonly SessionArn?: typeof Schema_String.Type;
  readonly AiAgents?: ReadonlyArray<AiAgentInfo>;
};

export const AiAgentsCriteria: Codec<AiAgentsCriteria> =
  /* @__PURE__ */ suspend(
    (): Codec<AiAgentsCriteria> =>
      Struct({
        Criteria: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AiAgentSearchCriteria).check(
              isMinLength(0),
              isMaxLength(1),
            ),
          ),
        ),
      }).annotate({ identifier: "AiAgentsCriteria" }),
  );

export type AiAgentsCriteria = {
  readonly Criteria?: ReadonlyArray<AiAgentSearchCriteria>;
};

export const HoursOfOperationOverrideSearchCriteria: Codec<HoursOfOperationOverrideSearchCriteria> =
  /* @__PURE__ */ suspend(
    (): Codec<HoursOfOperationOverrideSearchCriteria> =>
      Struct({
        OrConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend(
                (): Codec<HoursOfOperationOverrideSearchCriteria> =>
                  HoursOfOperationOverrideSearchCriteria,
              ),
            ),
          ),
        ),
        AndConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend(
                (): Codec<HoursOfOperationOverrideSearchCriteria> =>
                  HoursOfOperationOverrideSearchCriteria,
              ),
            ),
          ),
        ),
        StringCondition: optionalKey(optionalRestJsonMember(StringCondition)),
        DateCondition: optionalKey(optionalRestJsonMember(DateCondition)),
      }).annotate({ identifier: "HoursOfOperationOverrideSearchCriteria" }),
  );

export type HoursOfOperationOverrideSearchCriteria = {
  readonly OrConditions?: ReadonlyArray<HoursOfOperationOverrideSearchCriteria>;
  readonly AndConditions?: ReadonlyArray<HoursOfOperationOverrideSearchCriteria>;
  readonly StringCondition?: StringCondition;
  readonly DateCondition?: DateCondition;
};

export const AttributeAndCondition: Codec<AttributeAndCondition> =
  /* @__PURE__ */ suspend(
    (): Codec<AttributeAndCondition> =>
      Struct({
        TagConditions: optionalKey(
          optionalRestJsonMember(Schema_Array(TagCondition)),
        ),
        HierarchyGroupCondition: optionalKey(
          optionalRestJsonMember(HierarchyGroupCondition),
        ),
      }).annotate({ identifier: "AttributeAndCondition" }),
  );

export type AttributeAndCondition = {
  readonly TagConditions?: ReadonlyArray<TagCondition>;
  readonly HierarchyGroupCondition?: HierarchyGroupCondition;
};

export const AnalyticsConfiguration: Codec<AnalyticsConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<AnalyticsConfiguration> =>
      Struct({
        LanguageConfiguration: LanguageConfiguration,
        RedactionConfiguration: RedactionConfiguration,
        SentimentConfiguration: SentimentConfiguration,
        SummaryConfiguration: SummaryConfiguration,
        RulesConfiguration: RulesConfiguration,
      }).annotate({ identifier: "AnalyticsConfiguration" }),
  );

export type AnalyticsConfiguration = {
  readonly LanguageConfiguration: LanguageConfiguration;
  readonly RedactionConfiguration: RedactionConfiguration;
  readonly SentimentConfiguration: SentimentConfiguration;
  readonly SummaryConfiguration: SummaryConfiguration;
  readonly RulesConfiguration: RulesConfiguration;
};

export const InboundEmailContent: Codec<InboundEmailContent> =
  /* @__PURE__ */ suspend(
    (): Codec<InboundEmailContent> =>
      Struct({
        MessageSourceType: InboundMessageSourceType,
        RawMessage: optionalKey(optionalRestJsonMember(InboundRawMessage)),
      }).annotate({ identifier: "InboundEmailContent" }),
  );

export type InboundEmailContent = {
  readonly MessageSourceType: InboundMessageSourceType;
  readonly RawMessage?: InboundRawMessage;
};

export const EvaluationAnswersInputMap: Codec<EvaluationAnswersInputMap> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationAnswersInputMap> =>
      Schema_Record(Schema_String, EvaluationAnswerInput).check(
        isMinProperties(0).annotate({
          expected: "a value with at least 0 entries",
        }),
        isMaxProperties(100).annotate({
          expected: "a value with at most 100 entries",
        }),
        isPropertyNames(
          Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
        ).annotate({
          identifier: "EvaluationAnswersInputMap",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type EvaluationAnswersInputMap = Readonly<
  Record<typeof Schema_String.Type, EvaluationAnswerInput>
>;

export const S3Config: Codec<S3Config> = /* @__PURE__ */ suspend(
  (): Codec<S3Config> =>
    Struct({
      BucketName: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      BucketPrefix: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      EncryptionConfig: optionalKey(optionalRestJsonMember(EncryptionConfig)),
    }).annotate({ identifier: "S3Config" }),
);

export type S3Config = {
  readonly BucketName: typeof Schema_String.Type;
  readonly BucketPrefix: typeof Schema_String.Type;
  readonly EncryptionConfig?: EncryptionConfig;
};

export const KinesisVideoStreamConfig: Codec<KinesisVideoStreamConfig> =
  /* @__PURE__ */ suspend(
    (): Codec<KinesisVideoStreamConfig> =>
      Struct({
        Prefix: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        RetentionPeriodHours: Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(87600).annotate({
            expected: "a value less than or equal to 87600",
          }),
        ),
        EncryptionConfig: EncryptionConfig,
      }).annotate({ identifier: "KinesisVideoStreamConfig" }),
  );

export type KinesisVideoStreamConfig = {
  readonly Prefix: typeof Schema_String.Type;
  readonly RetentionPeriodHours: typeof Schema_Number.Type;
  readonly EncryptionConfig: EncryptionConfig;
};

export const WorkloadTypeConcurrency: Codec<WorkloadTypeConcurrency> =
  /* @__PURE__ */ suspend(
    (): Codec<WorkloadTypeConcurrency> =>
      Struct({
        WorkloadType: Schema_String,
        Concurrency: Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
        CrossChannelWorkloadBehavior: optionalKey(
          optionalRestJsonMember(CrossChannelWorkloadBehavior),
        ),
      }).annotate({ identifier: "WorkloadTypeConcurrency" }),
  );

export type WorkloadTypeConcurrency = {
  readonly WorkloadType: typeof Schema_String.Type;
  readonly Concurrency: typeof Schema_Number.Type;
  readonly CrossChannelWorkloadBehavior?: CrossChannelWorkloadBehavior;
};

export const SendNotificationActionDefinition: Codec<SendNotificationActionDefinition> =
  /* @__PURE__ */ suspend(
    (): Codec<SendNotificationActionDefinition> =>
      Struct({
        DeliveryMethod: NotificationDeliveryType,
        Subject: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
          ),
        ),
        Content: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ContentType: NotificationContentType,
        Recipient: NotificationRecipientType,
        Exclusion: optionalKey(
          optionalRestJsonMember(NotificationRecipientType),
        ),
      }).annotate({ identifier: "SendNotificationActionDefinition" }),
  );

export type SendNotificationActionDefinition = {
  readonly DeliveryMethod: NotificationDeliveryType;
  readonly Subject?: typeof Schema_String.Type;
  readonly Content: typeof Schema_String.Type;
  readonly ContentType: NotificationContentType;
  readonly Recipient: NotificationRecipientType;
  readonly Exclusion?: NotificationRecipientType;
};

export const SendInAppNotificationActionDefinition: Codec<SendInAppNotificationActionDefinition> =
  /* @__PURE__ */ suspend(
    (): Codec<SendInAppNotificationActionDefinition> =>
      Struct({
        Content: NotificationContent,
        Recipient: NotificationRecipientType,
        Exclusion: optionalKey(
          optionalRestJsonMember(NotificationRecipientType),
        ),
        Priority: optionalKey(
          optionalRestJsonMember(ConfigurableNotificationPriority),
        ),
      }).annotate({ identifier: "SendInAppNotificationActionDefinition" }),
  );

export type SendInAppNotificationActionDefinition = {
  readonly Content: NotificationContent;
  readonly Recipient: NotificationRecipientType;
  readonly Exclusion?: NotificationRecipientType;
  readonly Priority?: ConfigurableNotificationPriority;
};

export const SubmitAutoEvaluationActionDefinition: Codec<SubmitAutoEvaluationActionDefinition> =
  /* @__PURE__ */ suspend(
    (): Codec<SubmitAutoEvaluationActionDefinition> =>
      Struct({
        EvaluationFormId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
        ),
        ParticipantSelection: optionalKey(
          optionalRestJsonMember(AutoEvaluationParticipantSelection),
        ),
      }).annotate({ identifier: "SubmitAutoEvaluationActionDefinition" }),
  );

export type SubmitAutoEvaluationActionDefinition = {
  readonly EvaluationFormId: typeof Schema_String.Type;
  readonly ParticipantSelection?: AutoEvaluationParticipantSelection;
};

export const AgentInfo: Codec<AgentInfo> = /* @__PURE__ */ suspend(
  (): Codec<AgentInfo> =>
    Struct({
      Id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      AcceptedByAgentTimestamp: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      PreviewEndTimestamp: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      ConnectedToAgentTimestamp: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      AgentPauseDurationInSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      HierarchyGroups: optionalKey(optionalRestJsonMember(HierarchyGroups)),
      DeviceInfo: optionalKey(optionalRestJsonMember(DeviceInfo)),
      Capabilities: optionalKey(
        optionalRestJsonMember(ParticipantCapabilities),
      ),
      AfterContactWorkDuration: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      AfterContactWorkStartTimestamp: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      AfterContactWorkEndTimestamp: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      AgentInitiatedHoldDuration: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      StateTransitions: optionalKey(
        optionalRestJsonMember(Schema_Array(StateTransition)),
      ),
      VoiceEnhancementMode: optionalKey(
        optionalRestJsonMember(VoiceEnhancementMode),
      ),
      ActiveRegion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
      ),
    }).annotate({ identifier: "AgentInfo" }),
);

export type AgentInfo = {
  readonly Id?: typeof Schema_String.Type;
  readonly AcceptedByAgentTimestamp?: typeof Schema_Number.Type;
  readonly PreviewEndTimestamp?: typeof Schema_Number.Type;
  readonly ConnectedToAgentTimestamp?: typeof Schema_Number.Type;
  readonly AgentPauseDurationInSeconds?: typeof Schema_Number.Type;
  readonly HierarchyGroups?: HierarchyGroups;
  readonly DeviceInfo?: DeviceInfo;
  readonly Capabilities?: ParticipantCapabilities;
  readonly AfterContactWorkDuration?: typeof Schema_Number.Type;
  readonly AfterContactWorkStartTimestamp?: typeof Schema_Number.Type;
  readonly AfterContactWorkEndTimestamp?: typeof Schema_Number.Type;
  readonly AgentInitiatedHoldDuration?: typeof Schema_Number.Type;
  readonly StateTransitions?: ReadonlyArray<StateTransition>;
  readonly VoiceEnhancementMode?: VoiceEnhancementMode;
  readonly ActiveRegion?: typeof Schema_String.Type;
};

export const QualityMetrics: Codec<QualityMetrics> = /* @__PURE__ */ suspend(
  (): Codec<QualityMetrics> =>
    Struct({
      Agent: optionalKey(optionalRestJsonMember(AgentQualityMetrics)),
      Customer: optionalKey(optionalRestJsonMember(CustomerQualityMetrics)),
    }).annotate({ identifier: "QualityMetrics" }),
);

export type QualityMetrics = {
  readonly Agent?: AgentQualityMetrics;
  readonly Customer?: CustomerQualityMetrics;
};

export const ContactEvaluations: Codec<ContactEvaluations> =
  /* @__PURE__ */ suspend(
    (): Codec<ContactEvaluations> =>
      Schema_Record(Schema_String, ContactEvaluation).check(
        isPropertyNames(Schema_String).annotate({
          identifier: "ContactEvaluations",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type ContactEvaluations = Readonly<
  Record<typeof Schema_String.Type, ContactEvaluation>
>;

export const EvaluationMetadata: Codec<EvaluationMetadata> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationMetadata> =>
      Struct({
        ContactId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        EvaluatorArn: Schema_String,
        ContactAgentId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
          ),
        ),
        CalibrationSessionId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
          ),
        ),
        Score: optionalKey(optionalRestJsonMember(EvaluationScore)),
        AutoEvaluation: optionalKey(
          optionalRestJsonMember(AutoEvaluationDetails),
        ),
        Acknowledgement: optionalKey(
          optionalRestJsonMember(EvaluationAcknowledgement),
        ),
        Review: optionalKey(optionalRestJsonMember(EvaluationReviewMetadata)),
        ContactParticipant: optionalKey(
          optionalRestJsonMember(EvaluationContactParticipant),
        ),
        SamplingJobId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
          ),
        ),
      }).annotate({ identifier: "EvaluationMetadata" }),
  );

export type EvaluationMetadata = {
  readonly ContactId: typeof Schema_String.Type;
  readonly EvaluatorArn: typeof Schema_String.Type;
  readonly ContactAgentId?: typeof Schema_String.Type;
  readonly CalibrationSessionId?: typeof Schema_String.Type;
  readonly Score?: EvaluationScore;
  readonly AutoEvaluation?: AutoEvaluationDetails;
  readonly Acknowledgement?: EvaluationAcknowledgement;
  readonly Review?: EvaluationReviewMetadata;
  readonly ContactParticipant?: EvaluationContactParticipant;
  readonly SamplingJobId?: typeof Schema_String.Type;
};

export const EvaluationResolvedSource: Codec<EvaluationResolvedSource> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationResolvedSource> =>
      Struct({
        Source: EvaluationFormItemEnablementSource,
        Status: EvaluationItemResolutionStatus,
        Values: optionalKey(
          optionalRestJsonMember(
            Schema_Array(EvaluationFormItemEnablementSourceValue).check(
              isMinLength(0),
              isMaxLength(100),
            ),
          ),
        ),
      }).annotate({ identifier: "EvaluationResolvedSource" }),
  );

export type EvaluationResolvedSource = {
  readonly Source: EvaluationFormItemEnablementSource;
  readonly Status: EvaluationItemResolutionStatus;
  readonly Values?: ReadonlyArray<EvaluationFormItemEnablementSourceValue>;
};

export const EvaluationFormItemEnablementExpression: Codec<EvaluationFormItemEnablementExpression> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationFormItemEnablementExpression> =>
      Struct({
        Source: EvaluationFormItemEnablementSource,
        Values: Schema_Array(EvaluationFormItemEnablementSourceValue),
        Comparator: EvaluationFormItemSourceValuesComparator,
      }).annotate({ identifier: "EvaluationFormItemEnablementExpression" }),
  );

export type EvaluationFormItemEnablementExpression = {
  readonly Source: EvaluationFormItemEnablementSource;
  readonly Values: ReadonlyArray<EvaluationFormItemEnablementSourceValue>;
  readonly Comparator: EvaluationFormItemSourceValuesComparator;
};

export const RealTimeContactAnalysisSegmentTranscript: Codec<RealTimeContactAnalysisSegmentTranscript> =
  /* @__PURE__ */ suspend(
    (): Codec<RealTimeContactAnalysisSegmentTranscript> =>
      Struct({
        Id: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ParticipantId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
        ),
        ParticipantRole: ParticipantRole,
        DisplayName: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
          ),
        ),
        Content: Schema_String.check(isMinLength(1), isMaxCodePoints(16384)),
        ContentType: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
          ),
        ),
        Time: RealTimeContactAnalysisTimeData,
        Redaction: optionalKey(
          optionalRestJsonMember(
            RealTimeContactAnalysisTranscriptItemRedaction,
          ),
        ),
        Sentiment: optionalKey(
          optionalRestJsonMember(RealTimeContactAnalysisSentimentLabel),
        ),
      }).annotate({ identifier: "RealTimeContactAnalysisSegmentTranscript" }),
  );

export type RealTimeContactAnalysisSegmentTranscript = {
  readonly Id: typeof Schema_String.Type;
  readonly ParticipantId: typeof Schema_String.Type;
  readonly ParticipantRole: ParticipantRole;
  readonly DisplayName?: typeof Schema_String.Type;
  readonly Content: typeof Schema_String.Type;
  readonly ContentType?: typeof Schema_String.Type;
  readonly Time: RealTimeContactAnalysisTimeData;
  readonly Redaction?: RealTimeContactAnalysisTranscriptItemRedaction;
  readonly Sentiment?: RealTimeContactAnalysisSentimentLabel;
};

export const RealTimeContactAnalysisIssueDetected: Codec<RealTimeContactAnalysisIssueDetected> =
  /* @__PURE__ */ suspend(
    (): Codec<RealTimeContactAnalysisIssueDetected> =>
      Struct({
        TranscriptItems: Schema_Array(
          RealTimeContactAnalysisTranscriptItemWithContent,
        ),
      }).annotate({ identifier: "RealTimeContactAnalysisIssueDetected" }),
  );

export type RealTimeContactAnalysisIssueDetected = {
  readonly TranscriptItems: ReadonlyArray<RealTimeContactAnalysisTranscriptItemWithContent>;
};

export const RealTimeContactAnalysisExtractedInformationValue: Codec<RealTimeContactAnalysisExtractedInformationValue> =
  /* @__PURE__ */ suspend(
    (): Codec<RealTimeContactAnalysisExtractedInformationValue> =>
      Struct({
        Content: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        PointsOfInterest: Schema_Array(
          RealTimeContactAnalysisTranscriptItemWithCharacterOffsets,
        ).check(isMinLength(0), isMaxLength(10)),
      }).annotate({
        identifier: "RealTimeContactAnalysisExtractedInformationValue",
      }),
  );

export type RealTimeContactAnalysisExtractedInformationValue = {
  readonly Content: typeof Schema_String.Type;
  readonly PointsOfInterest: ReadonlyArray<RealTimeContactAnalysisTranscriptItemWithCharacterOffsets>;
};

export const RealTimeContactAnalysisPointOfInterest: Codec<RealTimeContactAnalysisPointOfInterest> =
  /* @__PURE__ */ suspend(
    (): Codec<RealTimeContactAnalysisPointOfInterest> =>
      Struct({
        TranscriptItems: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              RealTimeContactAnalysisTranscriptItemWithCharacterOffsets,
            ).check(isMinLength(0), isMaxLength(10)),
          ),
        ),
      }).annotate({ identifier: "RealTimeContactAnalysisPointOfInterest" }),
  );

export type RealTimeContactAnalysisPointOfInterest = {
  readonly TranscriptItems?: ReadonlyArray<RealTimeContactAnalysisTranscriptItemWithCharacterOffsets>;
};

export const RealTimeContactAnalysisSegmentAttachments: Codec<RealTimeContactAnalysisSegmentAttachments> =
  /* @__PURE__ */ suspend(
    (): Codec<RealTimeContactAnalysisSegmentAttachments> =>
      Struct({
        Id: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ParticipantId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
        ),
        ParticipantRole: ParticipantRole,
        DisplayName: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
          ),
        ),
        Attachments: Schema_Array(RealTimeContactAnalysisAttachment).check(
          isMinLength(0),
          isMaxLength(10),
        ),
        Time: RealTimeContactAnalysisTimeData,
      }).annotate({ identifier: "RealTimeContactAnalysisSegmentAttachments" }),
  );

export type RealTimeContactAnalysisSegmentAttachments = {
  readonly Id: typeof Schema_String.Type;
  readonly ParticipantId: typeof Schema_String.Type;
  readonly ParticipantRole: ParticipantRole;
  readonly DisplayName?: typeof Schema_String.Type;
  readonly Attachments: ReadonlyArray<RealTimeContactAnalysisAttachment>;
  readonly Time: RealTimeContactAnalysisTimeData;
};

export const ContactEvaluationAttributeAndCondition: Codec<ContactEvaluationAttributeAndCondition> =
  /* @__PURE__ */ suspend(
    (): Codec<ContactEvaluationAttributeAndCondition> =>
      Struct({
        TagConditions: optionalKey(
          optionalRestJsonMember(Schema_Array(TagCondition)),
        ),
        AttributeConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(ContactEvaluationAttributeCondition),
          ),
        ),
      }).annotate({ identifier: "ContactEvaluationAttributeAndCondition" }),
  );

export type ContactEvaluationAttributeAndCondition = {
  readonly TagConditions?: ReadonlyArray<TagCondition>;
  readonly AttributeConditions?: ReadonlyArray<ContactEvaluationAttributeCondition>;
};

export const ContentAttributes: Codec<ContentAttributes> =
  /* @__PURE__ */ suspend(
    (): Codec<ContentAttributes> =>
      Struct({
        RecommenderConfig: optionalKey(
          optionalRestJsonMember(RecommenderConfig),
        ),
      }).annotate({ identifier: "ContentAttributes" }),
  );

export type ContentAttributes = {
  readonly RecommenderConfig?: RecommenderConfig;
};

export const AnalyticsMetricExpressionComponent: Codec<AnalyticsMetricExpressionComponent> =
  /* @__PURE__ */ suspend(
    (): Codec<AnalyticsMetricExpressionComponent> =>
      Struct({
        MetricId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(150)),
          ),
        ),
        SegmentId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(128),
              schemaPattern_49,
            ),
          ),
        ),
        Alias: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(128),
              schemaPattern_49,
            ),
          ),
        ),
        Thresholds: optionalKey(
          optionalRestJsonMember(
            Schema_Array(MetricThreshold).check(isMinLength(0), isMaxLength(1)),
          ),
        ),
        MetricFilters: optionalKey(
          optionalRestJsonMember(
            Schema_Array(MetricFilterV2).check(isMinLength(0), isMaxLength(2)),
          ),
        ),
        DropLastGrouping: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      }).annotate({ identifier: "AnalyticsMetricExpressionComponent" }),
  );

export type AnalyticsMetricExpressionComponent = {
  readonly MetricId?: typeof Schema_String.Type;
  readonly SegmentId?: typeof Schema_String.Type;
  readonly Alias?: typeof Schema_String.Type;
  readonly Thresholds?: ReadonlyArray<MetricThreshold>;
  readonly MetricFilters?: ReadonlyArray<MetricFilterV2>;
  readonly DropLastGrouping?: typeof Schema_Boolean.Type;
};

export const MetricFilter: Codec<MetricFilter> = /* @__PURE__ */ suspend(
  (): Codec<MetricFilter> =>
    Struct({
      MetricFilterKey: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(100),
      ),
      Negate: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      NumberCondition: optionalKey(
        optionalRestJsonMember(MetricFilterNumberCondition),
      ),
      StringCondition: optionalKey(
        optionalRestJsonMember(MetricFilterStringCondition),
      ),
      BooleanCondition: optionalKey(
        optionalRestJsonMember(MetricFilterBooleanCondition),
      ),
    }).annotate({ identifier: "MetricFilter" }),
);

export type MetricFilter = {
  readonly MetricFilterKey: typeof Schema_String.Type;
  readonly Negate?: typeof Schema_Boolean.Type;
  readonly NumberCondition?: MetricFilterNumberCondition;
  readonly StringCondition?: MetricFilterStringCondition;
  readonly BooleanCondition?: MetricFilterBooleanCondition;
};

export const FieldValue: Codec<FieldValue> = /* @__PURE__ */ suspend(
  (): Codec<FieldValue> =>
    Struct({
      Id: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      Value: FieldValueUnion,
    }).annotate({ identifier: "FieldValue" }),
);

export type FieldValue = {
  readonly Id: typeof Schema_String.Type;
  readonly Value: FieldValueUnion;
};

export const CaseSlaConfiguration: Codec<CaseSlaConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<CaseSlaConfiguration> =>
      Struct({
        Name: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(500),
          schemaPattern_61,
        ),
        Type: SlaType,
        FieldId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
          ),
        ),
        TargetFieldValues: optionalKey(
          optionalRestJsonMember(
            Schema_Array(FieldValueUnion).check(
              isMinLength(0),
              isMaxLength(50),
            ),
          ),
        ),
        TargetSlaMinutes: Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1051200).annotate({
            expected: "a value less than or equal to 1051200",
          }),
        ),
      }).annotate({ identifier: "CaseSlaConfiguration" }),
  );

export type CaseSlaConfiguration = {
  readonly Name: typeof Schema_String.Type;
  readonly Type: SlaType;
  readonly FieldId?: typeof Schema_String.Type;
  readonly TargetFieldValues?: ReadonlyArray<FieldValueUnion>;
  readonly TargetSlaMinutes: typeof Schema_Number.Type;
};

export const PrimaryAttributeAccessControlConfigurationItem: Codec<PrimaryAttributeAccessControlConfigurationItem> =
  /* @__PURE__ */ suspend(
    (): Codec<PrimaryAttributeAccessControlConfigurationItem> =>
      Struct({
        PrimaryAttributeValues: optionalKey(
          optionalRestJsonMember(
            Schema_Array(PrimaryAttributeValue).check(
              isMinLength(0),
              isMaxLength(5),
            ),
          ),
        ),
      }).annotate({
        identifier: "PrimaryAttributeAccessControlConfigurationItem",
      }),
  );

export type PrimaryAttributeAccessControlConfigurationItem = {
  readonly PrimaryAttributeValues?: ReadonlyArray<PrimaryAttributeValue>;
};

export const WorkspaceThemeTypography: Codec<WorkspaceThemeTypography> =
  /* @__PURE__ */ suspend(
    (): Codec<WorkspaceThemeTypography> =>
      Struct({
        FontFamily: optionalKey(optionalRestJsonMember(FontFamily)),
      }).annotate({ identifier: "WorkspaceThemeTypography" }),
  );

export type WorkspaceThemeTypography = {
  readonly FontFamily?: FontFamily;
};

export const ConversationalAnalytics: Codec<ConversationalAnalytics> =
  /* @__PURE__ */ suspend(
    (): Codec<ConversationalAnalytics> =>
      Struct({
        Configuration: optionalKey(
          optionalRestJsonMember(ConversationalAnalyticsConfiguration),
        ),
        ContactAnalysisReferenceState: optionalKey(
          optionalRestJsonMember(ContactAnalysisReferenceState),
        ),
      }).annotate({ identifier: "ConversationalAnalytics" }),
  );

export type ConversationalAnalytics = {
  readonly Configuration?: ConversationalAnalyticsConfiguration;
  readonly ContactAnalysisReferenceState?: ContactAnalysisReferenceState;
};

export const SearchContactsAdditionalTimeRangeCriteria: Codec<SearchContactsAdditionalTimeRangeCriteria> =
  /* @__PURE__ */ suspend(
    (): Codec<SearchContactsAdditionalTimeRangeCriteria> =>
      Struct({
        TimeRange: optionalKey(optionalRestJsonMember(SearchContactsTimeRange)),
        TimestampCondition: optionalKey(
          optionalRestJsonMember(SearchContactsTimestampCondition),
        ),
      }).annotate({ identifier: "SearchContactsAdditionalTimeRangeCriteria" }),
  );

export type SearchContactsAdditionalTimeRangeCriteria = {
  readonly TimeRange?: SearchContactsTimeRange;
  readonly TimestampCondition?: SearchContactsTimestampCondition;
};

export const AgentFirst: Codec<AgentFirst> = /* @__PURE__ */ suspend(
  (): Codec<AgentFirst> =>
    Struct({
      Preview: optionalKey(optionalRestJsonMember(Preview)),
    }).annotate({ identifier: "AgentFirst" }),
);

export type AgentFirst = {
  readonly Preview?: Preview;
};

export const MeetingFeaturesConfiguration: Codec<MeetingFeaturesConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<MeetingFeaturesConfiguration> =>
      Struct({
        Audio: optionalKey(optionalRestJsonMember(AudioFeatures)),
      }).annotate({ identifier: "MeetingFeaturesConfiguration" }),
  );

export type MeetingFeaturesConfiguration = {
  readonly Audio?: AudioFeatures;
};

export const ParticipantTimerConfiguration: Codec<ParticipantTimerConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<ParticipantTimerConfiguration> =>
      Struct({
        ParticipantRole: TimerEligibleParticipantRoles,
        TimerType: ParticipantTimerType,
        TimerValue: ParticipantTimerValue,
      }).annotate({ identifier: "ParticipantTimerConfiguration" }),
  );

export type ParticipantTimerConfiguration = {
  readonly ParticipantRole: TimerEligibleParticipantRoles;
  readonly TimerType: ParticipantTimerType;
  readonly TimerValue: ParticipantTimerValue;
};

export const AttributeCondition: Codec<AttributeCondition> =
  /* @__PURE__ */ suspend(
    (): Codec<AttributeCondition> =>
      Struct({
        Name: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
          ),
        ),
        Value: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
          ),
        ),
        ProficiencyLevel: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "float" }).check(
              Schema_isFinite(),
              isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
              isLessThanOrEqualTo(5).annotate({
                expected: "a value less than or equal to 5",
              }),
            ),
          ),
        ),
        Range: optionalKey(optionalRestJsonMember(Range)),
        MatchCriteria: optionalKey(optionalRestJsonMember(MatchCriteria)),
        ComparisonOperator: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(127)),
          ),
        ),
      }).annotate({ identifier: "AttributeCondition" }),
  );

export type AttributeCondition = {
  readonly Name?: typeof Schema_String.Type;
  readonly Value?: typeof Schema_String.Type;
  readonly ProficiencyLevel?: typeof Schema_Number.Type;
  readonly Range?: Range;
  readonly MatchCriteria?: MatchCriteria;
  readonly ComparisonOperator?: typeof Schema_String.Type;
};

export const EvaluationFormNumericQuestionAutomation: Codec<EvaluationFormNumericQuestionAutomation> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationFormNumericQuestionAutomation> =>
      Union(
        [
          Struct({
            PropertyValue: NumericQuestionPropertyValueAutomation,
          }).annotate({ title: "PropertyValue" }),
          Struct({
            AnswerSource: EvaluationFormQuestionAutomationAnswerSource,
          }).annotate({ title: "AnswerSource" }),
        ],
        {
          mode: "oneOf",
        },
      ).annotate({ identifier: "EvaluationFormNumericQuestionAutomation" }),
  );

export type EvaluationFormNumericQuestionAutomation =
  | {
      readonly PropertyValue: NumericQuestionPropertyValueAutomation;
    }
  | {
      readonly AnswerSource: EvaluationFormQuestionAutomationAnswerSource;
    };

export const EvaluationFormTextQuestionAutomation: Codec<EvaluationFormTextQuestionAutomation> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationFormTextQuestionAutomation> =>
      Struct({
        AnswerSource: optionalKey(
          optionalRestJsonMember(EvaluationFormQuestionAutomationAnswerSource),
        ),
      }).annotate({ identifier: "EvaluationFormTextQuestionAutomation" }),
  );

export type EvaluationFormTextQuestionAutomation = {
  readonly AnswerSource?: EvaluationFormQuestionAutomationAnswerSource;
};

export const EvaluationFormMultiSelectQuestionAutomationOption: Codec<EvaluationFormMultiSelectQuestionAutomationOption> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationFormMultiSelectQuestionAutomationOption> =>
      Union(
        [
          Struct({
            RuleCategory: MultiSelectQuestionRuleCategoryAutomation,
          }).annotate({ title: "RuleCategory" }),
        ],
        {
          mode: "oneOf",
        },
      ).annotate({
        identifier: "EvaluationFormMultiSelectQuestionAutomationOption",
      }),
  );

export type EvaluationFormMultiSelectQuestionAutomationOption = {
  readonly RuleCategory: MultiSelectQuestionRuleCategoryAutomation;
};

export const EvaluationGenAIAnswerAnalysisDetails: Codec<EvaluationGenAIAnswerAnalysisDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationGenAIAnswerAnalysisDetails> =>
      Struct({
        Justification: optionalKey(
          optionalRestJsonMember(Schema_String.check(isMinLength(1))),
        ),
        PointsOfInterest: optionalKey(
          optionalRestJsonMember(
            Schema_Array(EvaluationTranscriptPointOfInterest).check(
              isMinLength(0),
              isMaxLength(100),
            ),
          ),
        ),
      }).annotate({ identifier: "EvaluationGenAIAnswerAnalysisDetails" }),
  );

export type EvaluationGenAIAnswerAnalysisDetails = {
  readonly Justification?: typeof Schema_String.Type;
  readonly PointsOfInterest?: ReadonlyArray<EvaluationTranscriptPointOfInterest>;
};

export const EvaluationAutomationRuleCategory: Codec<EvaluationAutomationRuleCategory> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationAutomationRuleCategory> =>
      Struct({
        Category: Schema_String,
        Condition: QuestionRuleCategoryAutomationCondition,
        PointsOfInterest: optionalKey(
          optionalRestJsonMember(
            Schema_Array(EvaluationTranscriptPointOfInterest).check(
              isMinLength(0),
              isMaxLength(100),
            ),
          ),
        ),
      }).annotate({ identifier: "EvaluationAutomationRuleCategory" }),
  );

export type EvaluationAutomationRuleCategory = {
  readonly Category: typeof Schema_String.Type;
  readonly Condition: QuestionRuleCategoryAutomationCondition;
  readonly PointsOfInterest?: ReadonlyArray<EvaluationTranscriptPointOfInterest>;
};

export const OutboundEmailContent: Codec<OutboundEmailContent> =
  /* @__PURE__ */ suspend(
    (): Codec<OutboundEmailContent> =>
      Struct({
        MessageSourceType: OutboundMessageSourceType,
        TemplatedMessageConfig: optionalKey(
          optionalRestJsonMember(TemplatedMessageConfig),
        ),
        RawMessage: optionalKey(optionalRestJsonMember(OutboundRawMessage)),
      }).annotate({ identifier: "OutboundEmailContent" }),
  );

export type OutboundEmailContent = {
  readonly MessageSourceType: OutboundMessageSourceType;
  readonly TemplatedMessageConfig?: TemplatedMessageConfig;
  readonly RawMessage?: OutboundRawMessage;
};

export const ContactFlowAttributeFilter: Codec<ContactFlowAttributeFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<ContactFlowAttributeFilter> =>
      Struct({
        OrConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(ContactFlowAttributeAndCondition),
          ),
        ),
        AndCondition: optionalKey(
          optionalRestJsonMember(ContactFlowAttributeAndCondition),
        ),
        TagCondition: optionalKey(optionalRestJsonMember(TagCondition)),
        ContactFlowTypeCondition: optionalKey(
          optionalRestJsonMember(ContactFlowTypeCondition),
        ),
      }).annotate({ identifier: "ContactFlowAttributeFilter" }),
  );

export type ContactFlowAttributeFilter = {
  readonly OrConditions?: ReadonlyArray<ContactFlowAttributeAndCondition>;
  readonly AndCondition?: ContactFlowAttributeAndCondition;
  readonly TagCondition?: TagCondition;
  readonly ContactFlowTypeCondition?: ContactFlowTypeCondition;
};

export const NextContactEntry: Codec<NextContactEntry> =
  /* @__PURE__ */ suspend(
    (): Codec<NextContactEntry> =>
      Struct({
        Type: optionalKey(optionalRestJsonMember(NextContactType)),
        NextContactMetadata: optionalKey(
          optionalRestJsonMember(NextContactMetadata),
        ),
      }).annotate({ identifier: "NextContactEntry" }),
  );

export type NextContactEntry = {
  readonly Type?: NextContactType;
  readonly NextContactMetadata?: NextContactMetadata;
};

export const CurrentMetricResult: Codec<CurrentMetricResult> =
  /* @__PURE__ */ suspend(
    (): Codec<CurrentMetricResult> =>
      Struct({
        Dimensions: optionalKey(optionalRestJsonMember(Dimensions)),
        Collections: optionalKey(
          optionalRestJsonMember(Schema_Array(CurrentMetricData)),
        ),
      }).annotate({ identifier: "CurrentMetricResult" }),
  );

export type CurrentMetricResult = {
  readonly Dimensions?: Dimensions;
  readonly Collections?: ReadonlyArray<CurrentMetricData>;
};

export const MetricResultV2: Codec<MetricResultV2> = /* @__PURE__ */ suspend(
  (): Codec<MetricResultV2> =>
    Struct({
      Dimensions: optionalKey(optionalRestJsonMember(DimensionsV2Map)),
      MetricInterval: optionalKey(optionalRestJsonMember(MetricInterval)),
      Collections: optionalKey(
        optionalRestJsonMember(Schema_Array(MetricDataV2)),
      ),
    }).annotate({ identifier: "MetricResultV2" }),
);

export type MetricResultV2 = {
  readonly Dimensions?: DimensionsV2Map;
  readonly MetricInterval?: MetricInterval;
  readonly Collections?: ReadonlyArray<MetricDataV2>;
};

export const AnalyticsDataSegment: Codec<AnalyticsDataSegment> =
  /* @__PURE__ */ suspend(
    (): Codec<AnalyticsDataSegment> =>
      Struct({
        Id: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(128),
              schemaPattern_49,
            ),
          ),
        ),
        TimeRange: optionalKey(
          optionalRestJsonMember(AnalyticsTimeRangeSegment),
        ),
        Filters: optionalKey(
          optionalRestJsonMember(AnalyticsFilterSearchCriteria),
        ),
      }).annotate({ identifier: "AnalyticsDataSegment" }),
  );

export type AnalyticsDataSegment = {
  readonly Id?: typeof Schema_String.Type;
  readonly TimeRange?: AnalyticsTimeRangeSegment;
  readonly Filters?: AnalyticsFilterSearchCriteria;
};

export const AnalyticsMetricConfigurationOverrides: Codec<AnalyticsMetricConfigurationOverrides> =
  /* @__PURE__ */ suspend(
    (): Codec<AnalyticsMetricConfigurationOverrides> =>
      Struct({
        SortOrder: optionalKey(
          optionalRestJsonMember(AnalyticsWidgetSortOrder),
        ),
        Filters: optionalKey(
          optionalRestJsonMember(AnalyticsFilterSearchCriteria),
        ),
      }).annotate({ identifier: "AnalyticsMetricConfigurationOverrides" }),
  );

export type AnalyticsMetricConfigurationOverrides = {
  readonly SortOrder?: AnalyticsWidgetSortOrder;
  readonly Filters?: AnalyticsFilterSearchCriteria;
};

export const TaskActionDefinition: Codec<TaskActionDefinition> =
  /* @__PURE__ */ suspend(
    (): Codec<TaskActionDefinition> =>
      Struct({
        Name: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        Description: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
          ),
        ),
        ContactFlowId: Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(500),
        ),
        References: optionalKey(optionalRestJsonMember(ContactReferences)),
      }).annotate({ identifier: "TaskActionDefinition" }),
  );

export type TaskActionDefinition = {
  readonly Name: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly ContactFlowId: typeof Schema_String.Type;
  readonly References?: ContactReferences;
};

export const ExtractionDefinition: Codec<ExtractionDefinition> =
  /* @__PURE__ */ suspend(
    (): Codec<ExtractionDefinition> =>
      Struct({
        Name: Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
        ExtractionDefinitionId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
        ),
        ExtractionDefinitionArn: Schema_String,
        ExtractionConfiguration: ExtractionConfiguration,
        Display: optionalKey(
          optionalRestJsonMember(ExtractionDefinitionDisplay),
        ),
        CreatedTime: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        LastUpdatedTime: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        LastUpdatedBy: Schema_String,
        Tags: optionalKey(optionalRestJsonMember(TagMap)),
      }).annotate({ identifier: "ExtractionDefinition" }),
  );

export type ExtractionDefinition = {
  readonly Name: typeof Schema_String.Type;
  readonly ExtractionDefinitionId: typeof Schema_String.Type;
  readonly ExtractionDefinitionArn: typeof Schema_String.Type;
  readonly ExtractionConfiguration: ExtractionConfiguration;
  readonly Display?: ExtractionDefinitionDisplay;
  readonly CreatedTime: typeof Schema_Number.Type;
  readonly LastUpdatedTime: typeof Schema_Number.Type;
  readonly LastUpdatedBy: typeof Schema_String.Type;
  readonly Tags?: TagMap;
};

export const HoursOfOperationOverride: Codec<HoursOfOperationOverride> =
  /* @__PURE__ */ suspend(
    (): Codec<HoursOfOperationOverride> =>
      Struct({
        HoursOfOperationOverrideId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(36)),
          ),
        ),
        HoursOfOperationId: optionalKey(optionalRestJsonMember(Schema_String)),
        HoursOfOperationArn: optionalKey(optionalRestJsonMember(Schema_String)),
        Name: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_16)),
        ),
        Description: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_17)),
        ),
        Config: optionalKey(
          optionalRestJsonMember(
            Schema_Array(HoursOfOperationOverrideConfig).check(
              isMinLength(0),
              isMaxLength(100),
            ),
          ),
        ),
        EffectiveFrom: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
        ),
        EffectiveTill: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
        ),
        RecurrenceConfig: optionalKey(optionalRestJsonMember(RecurrenceConfig)),
        OverrideType: optionalKey(optionalRestJsonMember(OverrideType)),
      }).annotate({ identifier: "HoursOfOperationOverride" }),
  );

export type HoursOfOperationOverride = {
  readonly HoursOfOperationOverrideId?: typeof Schema_String.Type;
  readonly HoursOfOperationId?: typeof Schema_String.Type;
  readonly HoursOfOperationArn?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly Config?: ReadonlyArray<HoursOfOperationOverrideConfig>;
  readonly EffectiveFrom?: typeof Schema_String.Type;
  readonly EffectiveTill?: typeof Schema_String.Type;
  readonly RecurrenceConfig?: RecurrenceConfig;
  readonly OverrideType?: OverrideType;
};

export const RuleSearchSummary: Codec<RuleSearchSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<RuleSearchSummary> =>
      Struct({
        Name: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(200),
          schemaPattern_23,
        ),
        RuleId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        RuleArn: Schema_String,
        TriggerEventSource: RuleTriggerEventSource,
        ActionSummaries: Schema_Array(ActionSummary),
        RuleCapabilityTiers: optionalKey(
          optionalRestJsonMember(Schema_Array(RuleCapabilityTier)),
        ),
        PublishStatus: RulePublishStatus,
        PreEvaluationFilters: optionalKey(
          optionalRestJsonMember(PreEvaluationFilters),
        ),
        CreatedTime: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        LastUpdatedTime: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        LastUpdatedBy: Schema_String,
        Tags: optionalKey(optionalRestJsonMember(TagMap)),
      }).annotate({ identifier: "RuleSearchSummary" }),
  );

export type RuleSearchSummary = {
  readonly Name: typeof Schema_String.Type;
  readonly RuleId: typeof Schema_String.Type;
  readonly RuleArn: typeof Schema_String.Type;
  readonly TriggerEventSource: RuleTriggerEventSource;
  readonly ActionSummaries: ReadonlyArray<ActionSummary>;
  readonly RuleCapabilityTiers?: ReadonlyArray<RuleCapabilityTier>;
  readonly PublishStatus: RulePublishStatus;
  readonly PreEvaluationFilters?: PreEvaluationFilters;
  readonly CreatedTime: typeof Schema_Number.Type;
  readonly LastUpdatedTime: typeof Schema_Number.Type;
  readonly LastUpdatedBy: typeof Schema_String.Type;
  readonly Tags?: TagMap;
};

export const TestCase: Codec<TestCase> = /* @__PURE__ */ suspend(
  (): Codec<TestCase> =>
    Struct({
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      Id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
      Name: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMinLength(1))),
      ),
      Content: optionalKey(optionalRestJsonMember(Schema_String)),
      EntryPoint: optionalKey(optionalRestJsonMember(TestCaseEntryPoint)),
      InitializationData: optionalKey(optionalRestJsonMember(Schema_String)),
      SyntheticCustomerConfiguration: optionalKey(
        optionalRestJsonMember(SyntheticCustomerConfiguration),
      ),
      Description: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(optionalRestJsonMember(TestCaseStatus)),
      LastModifiedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedRegion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
      TestCaseSha256: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_8,
          ),
        ),
      ),
    }).annotate({ identifier: "TestCase" }),
);

export type TestCase = {
  readonly Arn?: typeof Schema_String.Type;
  readonly Id?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Content?: typeof Schema_String.Type;
  readonly EntryPoint?: TestCaseEntryPoint;
  readonly InitializationData?: typeof Schema_String.Type;
  readonly SyntheticCustomerConfiguration?: SyntheticCustomerConfiguration;
  readonly Description?: typeof Schema_String.Type;
  readonly Status?: TestCaseStatus;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
  readonly LastModifiedRegion?: typeof Schema_String.Type;
  readonly Tags?: TagMap;
  readonly TestCaseSha256?: typeof Schema_String.Type;
};

export const HistoricalMetricData: Codec<HistoricalMetricData> =
  /* @__PURE__ */ suspend(
    (): Codec<HistoricalMetricData> =>
      Struct({
        Metric: optionalKey(optionalRestJsonMember(HistoricalMetric)),
        Value: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
      }).annotate({ identifier: "HistoricalMetricData" }),
  );

export type HistoricalMetricData = {
  readonly Metric?: HistoricalMetric;
  readonly Value?: typeof Schema_Number.Type;
};

export const RealTimeContactAnalysisSegmentsFilter: Codec<RealTimeContactAnalysisSegmentsFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<RealTimeContactAnalysisSegmentsFilter> =>
      Struct({
        CategoriesAttributeFilter: optionalKey(
          optionalRestJsonMember(CategoriesAttributeFilter),
        ),
      }).annotate({ identifier: "RealTimeContactAnalysisSegmentsFilter" }),
  );

export type RealTimeContactAnalysisSegmentsFilter = {
  readonly CategoriesAttributeFilter?: CategoriesAttributeFilter;
};

export const AgentStatusSearchFilter: Codec<AgentStatusSearchFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<AgentStatusSearchFilter> =>
      Struct({
        AttributeFilter: optionalKey(
          optionalRestJsonMember(ControlPlaneAttributeFilter),
        ),
      }).annotate({ identifier: "AgentStatusSearchFilter" }),
  );

export type AgentStatusSearchFilter = {
  readonly AttributeFilter?: ControlPlaneAttributeFilter;
};

export const DataTableSearchFilter: Codec<DataTableSearchFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<DataTableSearchFilter> =>
      Struct({
        AttributeFilter: optionalKey(
          optionalRestJsonMember(ControlPlaneAttributeFilter),
        ),
      }).annotate({ identifier: "DataTableSearchFilter" }),
  );

export type DataTableSearchFilter = {
  readonly AttributeFilter?: ControlPlaneAttributeFilter;
};

export const EvaluationFormSearchFilter: Codec<EvaluationFormSearchFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationFormSearchFilter> =>
      Struct({
        AttributeFilter: optionalKey(
          optionalRestJsonMember(ControlPlaneAttributeFilter),
        ),
      }).annotate({ identifier: "EvaluationFormSearchFilter" }),
  );

export type EvaluationFormSearchFilter = {
  readonly AttributeFilter?: ControlPlaneAttributeFilter;
};

export const NotificationSearchFilter: Codec<NotificationSearchFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<NotificationSearchFilter> =>
      Struct({
        AttributeFilter: optionalKey(
          optionalRestJsonMember(ControlPlaneAttributeFilter),
        ),
      }).annotate({ identifier: "NotificationSearchFilter" }),
  );

export type NotificationSearchFilter = {
  readonly AttributeFilter?: ControlPlaneAttributeFilter;
};

export const UserHierarchyGroupSearchFilter: Codec<UserHierarchyGroupSearchFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<UserHierarchyGroupSearchFilter> =>
      Struct({
        AttributeFilter: optionalKey(
          optionalRestJsonMember(ControlPlaneAttributeFilter),
        ),
      }).annotate({ identifier: "UserHierarchyGroupSearchFilter" }),
  );

export type UserHierarchyGroupSearchFilter = {
  readonly AttributeFilter?: ControlPlaneAttributeFilter;
};

export const ViewSearchFilter: Codec<ViewSearchFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<ViewSearchFilter> =>
      Struct({
        AttributeFilter: optionalKey(
          optionalRestJsonMember(ControlPlaneAttributeFilter),
        ),
      }).annotate({ identifier: "ViewSearchFilter" }),
  );

export type ViewSearchFilter = {
  readonly AttributeFilter?: ControlPlaneAttributeFilter;
};

export const WorkspaceAssociationSearchFilter: Codec<WorkspaceAssociationSearchFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<WorkspaceAssociationSearchFilter> =>
      Struct({
        AttributeFilter: optionalKey(
          optionalRestJsonMember(ControlPlaneAttributeFilter),
        ),
      }).annotate({ identifier: "WorkspaceAssociationSearchFilter" }),
  );

export type WorkspaceAssociationSearchFilter = {
  readonly AttributeFilter?: ControlPlaneAttributeFilter;
};

export const WorkspaceSearchFilter: Codec<WorkspaceSearchFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<WorkspaceSearchFilter> =>
      Struct({
        AttributeFilter: optionalKey(
          optionalRestJsonMember(ControlPlaneAttributeFilter),
        ),
      }).annotate({ identifier: "WorkspaceSearchFilter" }),
  );

export type WorkspaceSearchFilter = {
  readonly AttributeFilter?: ControlPlaneAttributeFilter;
};

export const RulesSearchFilter: Codec<RulesSearchFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<RulesSearchFilter> =>
      Struct({
        AttributeFilter: optionalKey(
          optionalRestJsonMember(RuleAttributeFilter),
        ),
      }).annotate({ identifier: "RulesSearchFilter" }),
  );

export type RulesSearchFilter = {
  readonly AttributeFilter?: RuleAttributeFilter;
};

export const ListCondition: Codec<ListCondition> = /* @__PURE__ */ suspend(
  (): Codec<ListCondition> =>
    Struct({
      TargetListType: optionalKey(optionalRestJsonMember(TargetListType)),
      Conditions: optionalKey(optionalRestJsonMember(Schema_Array(Condition))),
    }).annotate({ identifier: "ListCondition" }),
);

export type ListCondition = {
  readonly TargetListType?: TargetListType;
  readonly Conditions?: ReadonlyArray<Condition>;
};

export const ContactAnalysis: Codec<ContactAnalysis> = /* @__PURE__ */ suspend(
  (): Codec<ContactAnalysis> =>
    Struct({
      Transcript: optionalKey(optionalRestJsonMember(Transcript)),
    }).annotate({ identifier: "ContactAnalysis" }),
);

export type ContactAnalysis = {
  readonly Transcript?: Transcript;
};

export const SearchableRoutingCriteria: Codec<SearchableRoutingCriteria> =
  /* @__PURE__ */ suspend(
    (): Codec<SearchableRoutingCriteria> =>
      Struct({
        Steps: optionalKey(
          optionalRestJsonMember(Schema_Array(SearchableRoutingCriteriaStep)),
        ),
      }).annotate({ identifier: "SearchableRoutingCriteria" }),
  );

export type SearchableRoutingCriteria = {
  readonly Steps?: ReadonlyArray<SearchableRoutingCriteriaStep>;
};

export const ControlPlaneUserAttributeFilter: Codec<ControlPlaneUserAttributeFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<ControlPlaneUserAttributeFilter> =>
      Struct({
        OrConditions: optionalKey(
          optionalRestJsonMember(Schema_Array(AttributeAndCondition)),
        ),
        AndCondition: optionalKey(
          optionalRestJsonMember(AttributeAndCondition),
        ),
        TagCondition: optionalKey(optionalRestJsonMember(TagCondition)),
        HierarchyGroupCondition: optionalKey(
          optionalRestJsonMember(HierarchyGroupCondition),
        ),
      }).annotate({ identifier: "ControlPlaneUserAttributeFilter" }),
  );

export type ControlPlaneUserAttributeFilter = {
  readonly OrConditions?: ReadonlyArray<AttributeAndCondition>;
  readonly AndCondition?: AttributeAndCondition;
  readonly TagCondition?: TagCondition;
  readonly HierarchyGroupCondition?: HierarchyGroupCondition;
};

export const InstanceStorageConfig: Codec<InstanceStorageConfig> =
  /* @__PURE__ */ suspend(
    (): Codec<InstanceStorageConfig> =>
      Struct({
        AssociationId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
          ),
        ),
        StorageType: StorageType,
        S3Config: optionalKey(optionalRestJsonMember(S3Config)),
        KinesisVideoStreamConfig: optionalKey(
          optionalRestJsonMember(KinesisVideoStreamConfig),
        ),
        KinesisStreamConfig: optionalKey(
          optionalRestJsonMember(KinesisStreamConfig),
        ),
        KinesisFirehoseConfig: optionalKey(
          optionalRestJsonMember(KinesisFirehoseConfig),
        ),
      }).annotate({ identifier: "InstanceStorageConfig" }),
  );

export type InstanceStorageConfig = {
  readonly AssociationId?: typeof Schema_String.Type;
  readonly StorageType: StorageType;
  readonly S3Config?: S3Config;
  readonly KinesisVideoStreamConfig?: KinesisVideoStreamConfig;
  readonly KinesisStreamConfig?: KinesisStreamConfig;
  readonly KinesisFirehoseConfig?: KinesisFirehoseConfig;
};

export const MediaConcurrency: Codec<MediaConcurrency> =
  /* @__PURE__ */ suspend(
    (): Codec<MediaConcurrency> =>
      Struct({
        Channel: Channel,
        Concurrency: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ default: 0 }).check(
              Schema_isFinite(),
              isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
              isLessThanOrEqualTo(10).annotate({
                expected: "a value less than or equal to 10",
              }),
            ),
          ),
        ),
        CrossChannelBehavior: optionalKey(
          optionalRestJsonMember(CrossChannelBehavior),
        ),
        WorkloadTypeConcurrencies: optionalKey(
          optionalRestJsonMember(
            Schema_Array(WorkloadTypeConcurrency).check(
              isMinLength(1),
              isMaxLength(5),
            ),
          ),
        ),
      }).annotate({ identifier: "MediaConcurrency" }),
  );

export type MediaConcurrency = {
  readonly Channel: Channel;
  readonly Concurrency?: typeof Schema_Number.Type;
  readonly CrossChannelBehavior?: CrossChannelBehavior;
  readonly WorkloadTypeConcurrencies?: ReadonlyArray<WorkloadTypeConcurrency>;
};

export const EvaluationFormItemEnablementConditionOperand: Codec<EvaluationFormItemEnablementConditionOperand> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationFormItemEnablementConditionOperand> =>
      Union(
        [
          Struct({
            Expression: EvaluationFormItemEnablementExpression,
          }).annotate({ title: "Expression" }),
          Struct({
            Condition: suspend(
              (): Codec<EvaluationFormItemEnablementCondition> =>
                EvaluationFormItemEnablementCondition,
            ),
          }).annotate({ title: "Condition" }),
        ],
        {
          mode: "oneOf",
        },
      ).annotate({
        identifier: "EvaluationFormItemEnablementConditionOperand",
      }),
  );

export type EvaluationFormItemEnablementConditionOperand =
  | {
      readonly Expression: EvaluationFormItemEnablementExpression;
    }
  | {
      readonly Condition: EvaluationFormItemEnablementCondition;
    };

export const RealTimeContactAnalysisSegmentIssues: Codec<RealTimeContactAnalysisSegmentIssues> =
  /* @__PURE__ */ suspend(
    (): Codec<RealTimeContactAnalysisSegmentIssues> =>
      Struct({
        IssuesDetected: Schema_Array(RealTimeContactAnalysisIssueDetected),
      }).annotate({ identifier: "RealTimeContactAnalysisSegmentIssues" }),
  );

export type RealTimeContactAnalysisSegmentIssues = {
  readonly IssuesDetected: ReadonlyArray<RealTimeContactAnalysisIssueDetected>;
};

export const RealTimeContactAnalysisSegmentExtractedInformation: Codec<RealTimeContactAnalysisSegmentExtractedInformation> =
  /* @__PURE__ */ suspend(
    (): Codec<RealTimeContactAnalysisSegmentExtractedInformation> =>
      Struct({
        ExtractionDefinitionId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
        ),
        ExtractionDefinitionName: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(200),
        ),
        ExtractionDefinitionDisplayLabel: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(25)),
          ),
        ),
        ExtractedValues: optionalKey(
          optionalRestJsonMember(
            Schema_Array(RealTimeContactAnalysisExtractedInformationValue),
          ),
        ),
        FailureCode: optionalKey(
          optionalRestJsonMember(
            RealTimeContactAnalysisExtractedInformationFailureCode,
          ),
        ),
      }).annotate({
        identifier: "RealTimeContactAnalysisSegmentExtractedInformation",
      }),
  );

export type RealTimeContactAnalysisSegmentExtractedInformation = {
  readonly ExtractionDefinitionId: typeof Schema_String.Type;
  readonly ExtractionDefinitionName: typeof Schema_String.Type;
  readonly ExtractionDefinitionDisplayLabel?: typeof Schema_String.Type;
  readonly ExtractedValues?: ReadonlyArray<RealTimeContactAnalysisExtractedInformationValue>;
  readonly FailureCode?: RealTimeContactAnalysisExtractedInformationFailureCode;
};

export const RealTimeContactAnalysisCategoryDetails: Codec<RealTimeContactAnalysisCategoryDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<RealTimeContactAnalysisCategoryDetails> =>
      Struct({
        RuleId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
          ),
        ),
        PointsOfInterest: Schema_Array(
          RealTimeContactAnalysisPointOfInterest,
        ).check(isMinLength(0), isMaxLength(5)),
      }).annotate({ identifier: "RealTimeContactAnalysisCategoryDetails" }),
  );

export type RealTimeContactAnalysisCategoryDetails = {
  readonly RuleId?: typeof Schema_String.Type;
  readonly PointsOfInterest: ReadonlyArray<RealTimeContactAnalysisPointOfInterest>;
};

export const ContactEvaluationAttributeFilter: Codec<ContactEvaluationAttributeFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<ContactEvaluationAttributeFilter> =>
      Struct({
        OrConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(ContactEvaluationAttributeAndCondition),
          ),
        ),
        AndCondition: optionalKey(
          optionalRestJsonMember(ContactEvaluationAttributeAndCondition),
        ),
        TagCondition: optionalKey(optionalRestJsonMember(TagCondition)),
        ContactEvaluationAttributeCondition: optionalKey(
          optionalRestJsonMember(ContactEvaluationAttributeCondition),
        ),
      }).annotate({ identifier: "ContactEvaluationAttributeFilter" }),
  );

export type ContactEvaluationAttributeFilter = {
  readonly OrConditions?: ReadonlyArray<ContactEvaluationAttributeAndCondition>;
  readonly AndCondition?: ContactEvaluationAttributeAndCondition;
  readonly TagCondition?: TagCondition;
  readonly ContactEvaluationAttributeCondition?: ContactEvaluationAttributeCondition;
};

export const WebNotificationContent: Codec<WebNotificationContent> =
  /* @__PURE__ */ suspend(
    (): Codec<WebNotificationContent> =>
      Struct({
        Type: NotificationType,
        ViewArn: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
          ),
        ),
        Attributes: optionalKey(optionalRestJsonMember(ContentAttributes)),
      }).annotate({ identifier: "WebNotificationContent" }),
  );

export type WebNotificationContent = {
  readonly Type: NotificationType;
  readonly ViewArn?: typeof Schema_String.Type;
  readonly Attributes?: ContentAttributes;
};

export const AnalyticsMetricDefinition: Codec<AnalyticsMetricDefinition> =
  /* @__PURE__ */ suspend(
    (): Codec<AnalyticsMetricDefinition> =>
      Struct({
        MetricId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(150)),
          ),
        ),
        MetricExpression: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
          ),
        ),
        MetricExpressionComponents: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AnalyticsMetricExpressionComponent).check(
              isMinLength(0),
              isMaxLength(5),
            ),
          ),
        ),
        SegmentId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(128),
              schemaPattern_49,
            ),
          ),
        ),
        Alias: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(128),
              schemaPattern_49,
            ),
          ),
        ),
        MetricFilters: optionalKey(
          optionalRestJsonMember(
            Schema_Array(MetricFilterV2).check(isMinLength(0), isMaxLength(2)),
          ),
        ),
        Thresholds: optionalKey(
          optionalRestJsonMember(
            Schema_Array(MetricThreshold).check(isMinLength(0), isMaxLength(1)),
          ),
        ),
      }).annotate({ identifier: "AnalyticsMetricDefinition" }),
  );

export type AnalyticsMetricDefinition = {
  readonly MetricId?: typeof Schema_String.Type;
  readonly MetricExpression?: typeof Schema_String.Type;
  readonly MetricExpressionComponents?: ReadonlyArray<AnalyticsMetricExpressionComponent>;
  readonly SegmentId?: typeof Schema_String.Type;
  readonly Alias?: typeof Schema_String.Type;
  readonly MetricFilters?: ReadonlyArray<MetricFilterV2>;
  readonly Thresholds?: ReadonlyArray<MetricThreshold>;
};

export const CalculationComponent: Codec<CalculationComponent> =
  /* @__PURE__ */ suspend(
    (): Codec<CalculationComponent> =>
      Struct({
        Alias: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        MetricName: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
          ),
        ),
        MetricId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(150)),
          ),
        ),
        MetricFilters: optionalKey(
          optionalRestJsonMember(
            Schema_Array(MetricFilter).check(isMinLength(0), isMaxLength(5)),
          ),
        ),
      }).annotate({ identifier: "CalculationComponent" }),
  );

export type CalculationComponent = {
  readonly Alias: typeof Schema_String.Type;
  readonly MetricName?: typeof Schema_String.Type;
  readonly MetricId?: typeof Schema_String.Type;
  readonly MetricFilters?: ReadonlyArray<MetricFilter>;
};

export const CreateCaseActionDefinition: Codec<CreateCaseActionDefinition> =
  /* @__PURE__ */ suspend(
    (): Codec<CreateCaseActionDefinition> =>
      Struct({
        Fields: Schema_Array(FieldValue),
        TemplateId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      }).annotate({ identifier: "CreateCaseActionDefinition" }),
  );

export type CreateCaseActionDefinition = {
  readonly Fields: ReadonlyArray<FieldValue>;
  readonly TemplateId: typeof Schema_String.Type;
};

export const UpdateCaseActionDefinition: Codec<UpdateCaseActionDefinition> =
  /* @__PURE__ */ suspend(
    (): Codec<UpdateCaseActionDefinition> =>
      Struct({
        Fields: Schema_Array(FieldValue),
      }).annotate({ identifier: "UpdateCaseActionDefinition" }),
  );

export type UpdateCaseActionDefinition = {
  readonly Fields: ReadonlyArray<FieldValue>;
};

export const AssignSlaActionDefinition: Codec<AssignSlaActionDefinition> =
  /* @__PURE__ */ suspend(
    (): Codec<AssignSlaActionDefinition> =>
      Struct({
        SlaAssignmentType: SlaAssignmentType,
        CaseSlaConfiguration: optionalKey(
          optionalRestJsonMember(CaseSlaConfiguration),
        ),
      }).annotate({ identifier: "AssignSlaActionDefinition" }),
  );

export type AssignSlaActionDefinition = {
  readonly SlaAssignmentType: SlaAssignmentType;
  readonly CaseSlaConfiguration?: CaseSlaConfiguration;
};

export const DataTableAccessControlConfiguration: Codec<DataTableAccessControlConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<DataTableAccessControlConfiguration> =>
      Struct({
        PrimaryAttributeAccessControlConfiguration: optionalKey(
          optionalRestJsonMember(
            PrimaryAttributeAccessControlConfigurationItem,
          ),
        ),
      }).annotate({ identifier: "DataTableAccessControlConfiguration" }),
  );

export type DataTableAccessControlConfiguration = {
  readonly PrimaryAttributeAccessControlConfiguration?: PrimaryAttributeAccessControlConfigurationItem;
};

export const WorkspaceThemeConfig: Codec<WorkspaceThemeConfig> =
  /* @__PURE__ */ suspend(
    (): Codec<WorkspaceThemeConfig> =>
      Struct({
        Palette: optionalKey(optionalRestJsonMember(WorkspaceThemePalette)),
        Images: optionalKey(optionalRestJsonMember(WorkspaceThemeImages)),
        Typography: optionalKey(
          optionalRestJsonMember(WorkspaceThemeTypography),
        ),
      }).annotate({ identifier: "WorkspaceThemeConfig" }),
  );

export type WorkspaceThemeConfig = {
  readonly Palette?: WorkspaceThemePalette;
  readonly Images?: WorkspaceThemeImages;
  readonly Typography?: WorkspaceThemeTypography;
};

export const ContactLens: Codec<ContactLens> = /* @__PURE__ */ suspend(
  (): Codec<ContactLens> =>
    Struct({
      ConversationalAnalytics: optionalKey(
        optionalRestJsonMember(ConversationalAnalytics),
      ),
    }).annotate({ identifier: "ContactLens" }),
);

export type ContactLens = {
  readonly ConversationalAnalytics?: ConversationalAnalytics;
};

export const SearchContactsAdditionalTimeRange: Codec<SearchContactsAdditionalTimeRange> =
  /* @__PURE__ */ suspend(
    (): Codec<SearchContactsAdditionalTimeRange> =>
      Struct({
        Criteria: Schema_Array(SearchContactsAdditionalTimeRangeCriteria),
        MatchType: SearchContactsMatchType,
      }).annotate({ identifier: "SearchContactsAdditionalTimeRange" }),
  );

export type SearchContactsAdditionalTimeRange = {
  readonly Criteria: ReadonlyArray<SearchContactsAdditionalTimeRangeCriteria>;
  readonly MatchType: SearchContactsMatchType;
};

export const OutboundStrategyConfig: Codec<OutboundStrategyConfig> =
  /* @__PURE__ */ suspend(
    (): Codec<OutboundStrategyConfig> =>
      Struct({
        AgentFirst: optionalKey(optionalRestJsonMember(AgentFirst)),
      }).annotate({ identifier: "OutboundStrategyConfig" }),
  );

export type OutboundStrategyConfig = {
  readonly AgentFirst?: AgentFirst;
};

export const Meeting: Codec<Meeting> = /* @__PURE__ */ suspend(
  (): Codec<Meeting> =>
    Struct({
      MediaRegion: optionalKey(optionalRestJsonMember(Schema_String)),
      MediaPlacement: optionalKey(optionalRestJsonMember(MediaPlacement)),
      MeetingFeatures: optionalKey(
        optionalRestJsonMember(MeetingFeaturesConfiguration),
      ),
      MeetingId: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "Meeting" }),
);

export type Meeting = {
  readonly MediaRegion?: typeof Schema_String.Type;
  readonly MediaPlacement?: MediaPlacement;
  readonly MeetingFeatures?: MeetingFeaturesConfiguration;
  readonly MeetingId?: typeof Schema_String.Type;
};

export const ChatParticipantRoleConfig: Codec<ChatParticipantRoleConfig> =
  /* @__PURE__ */ suspend(
    (): Codec<ChatParticipantRoleConfig> =>
      Struct({
        ParticipantTimerConfigList: Schema_Array(
          ParticipantTimerConfiguration,
        ).check(isMinLength(1), isMaxLength(6)),
      }).annotate({ identifier: "ChatParticipantRoleConfig" }),
  );

export type ChatParticipantRoleConfig = {
  readonly ParticipantTimerConfigList: ReadonlyArray<ParticipantTimerConfiguration>;
};

export const Expression: Codec<Expression> = /* @__PURE__ */ suspend(
  (): Codec<Expression> =>
    Struct({
      AttributeCondition: optionalKey(
        optionalRestJsonMember(AttributeCondition),
      ),
      AndExpression: optionalKey(
        optionalRestJsonMember(
          Schema_Array(suspend((): Codec<Expression> => Expression)),
        ),
      ),
      OrExpression: optionalKey(
        optionalRestJsonMember(
          Schema_Array(suspend((): Codec<Expression> => Expression)),
        ),
      ),
      NotAttributeCondition: optionalKey(
        optionalRestJsonMember(AttributeCondition),
      ),
    }).annotate({ identifier: "Expression" }),
);

export type Expression = {
  readonly AttributeCondition?: AttributeCondition;
  readonly AndExpression?: ReadonlyArray<Expression>;
  readonly OrExpression?: ReadonlyArray<Expression>;
  readonly NotAttributeCondition?: AttributeCondition;
};

export const EvaluationFormNumericQuestionProperties: Codec<EvaluationFormNumericQuestionProperties> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationFormNumericQuestionProperties> =>
      Struct({
        MinValue: Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
        ),
        MaxValue: Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
        ),
        Options: optionalKey(
          optionalRestJsonMember(
            Schema_Array(EvaluationFormNumericQuestionOption),
          ),
        ),
        Automation: optionalKey(
          optionalRestJsonMember(EvaluationFormNumericQuestionAutomation),
        ),
      }).annotate({ identifier: "EvaluationFormNumericQuestionProperties" }),
  );

export type EvaluationFormNumericQuestionProperties = {
  readonly MinValue: typeof Schema_Number.Type;
  readonly MaxValue: typeof Schema_Number.Type;
  readonly Options?: ReadonlyArray<EvaluationFormNumericQuestionOption>;
  readonly Automation?: EvaluationFormNumericQuestionAutomation;
};

export const EvaluationFormTextQuestionProperties: Codec<EvaluationFormTextQuestionProperties> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationFormTextQuestionProperties> =>
      Struct({
        Automation: optionalKey(
          optionalRestJsonMember(EvaluationFormTextQuestionAutomation),
        ),
      }).annotate({ identifier: "EvaluationFormTextQuestionProperties" }),
  );

export type EvaluationFormTextQuestionProperties = {
  readonly Automation?: EvaluationFormTextQuestionAutomation;
};

export const EvaluationFormMultiSelectQuestionAutomation: Codec<EvaluationFormMultiSelectQuestionAutomation> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationFormMultiSelectQuestionAutomation> =>
      Struct({
        Options: optionalKey(
          optionalRestJsonMember(
            Schema_Array(EvaluationFormMultiSelectQuestionAutomationOption),
          ),
        ),
        DefaultOptionRefIds: optionalKey(
          optionalRestJsonMember(Schema_Array(Schema_String)),
        ),
        AnswerSource: optionalKey(
          optionalRestJsonMember(EvaluationFormQuestionAutomationAnswerSource),
        ),
      }).annotate({
        identifier: "EvaluationFormMultiSelectQuestionAutomation",
      }),
  );

export type EvaluationFormMultiSelectQuestionAutomation = {
  readonly Options?: ReadonlyArray<EvaluationFormMultiSelectQuestionAutomationOption>;
  readonly DefaultOptionRefIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly AnswerSource?: EvaluationFormQuestionAutomationAnswerSource;
};

export const EvaluationContactLensAnswerAnalysisDetails: Codec<EvaluationContactLensAnswerAnalysisDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationContactLensAnswerAnalysisDetails> =>
      Struct({
        MatchedRuleCategories: optionalKey(
          optionalRestJsonMember(
            Schema_Array(EvaluationAutomationRuleCategory),
          ),
        ),
      }).annotate({ identifier: "EvaluationContactLensAnswerAnalysisDetails" }),
  );

export type EvaluationContactLensAnswerAnalysisDetails = {
  readonly MatchedRuleCategories?: ReadonlyArray<EvaluationAutomationRuleCategory>;
};

export const ContactFlowSearchFilter: Codec<ContactFlowSearchFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<ContactFlowSearchFilter> =>
      Struct({
        TagFilter: optionalKey(optionalRestJsonMember(ControlPlaneTagFilter)),
        FlowAttributeFilter: optionalKey(
          optionalRestJsonMember(ContactFlowAttributeFilter),
        ),
      }).annotate({ identifier: "ContactFlowSearchFilter" }),
  );

export type ContactFlowSearchFilter = {
  readonly TagFilter?: ControlPlaneTagFilter;
  readonly FlowAttributeFilter?: ContactFlowAttributeFilter;
};

export const HistoricalMetricResult: Codec<HistoricalMetricResult> =
  /* @__PURE__ */ suspend(
    (): Codec<HistoricalMetricResult> =>
      Struct({
        Dimensions: optionalKey(optionalRestJsonMember(Dimensions)),
        Collections: optionalKey(
          optionalRestJsonMember(Schema_Array(HistoricalMetricData)),
        ),
      }).annotate({ identifier: "HistoricalMetricResult" }),
  );

export type HistoricalMetricResult = {
  readonly Dimensions?: Dimensions;
  readonly Collections?: ReadonlyArray<HistoricalMetricData>;
};

export const UserSearchCriteria: Codec<UserSearchCriteria> =
  /* @__PURE__ */ suspend(
    (): Codec<UserSearchCriteria> =>
      Struct({
        OrConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend((): Codec<UserSearchCriteria> => UserSearchCriteria),
            ),
          ),
        ),
        AndConditions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend((): Codec<UserSearchCriteria> => UserSearchCriteria),
            ),
          ),
        ),
        StringCondition: optionalKey(optionalRestJsonMember(StringCondition)),
        ListCondition: optionalKey(optionalRestJsonMember(ListCondition)),
        HierarchyGroupCondition: optionalKey(
          optionalRestJsonMember(HierarchyGroupCondition),
        ),
      }).annotate({ identifier: "UserSearchCriteria" }),
  );

export type UserSearchCriteria = {
  readonly OrConditions?: ReadonlyArray<UserSearchCriteria>;
  readonly AndConditions?: ReadonlyArray<UserSearchCriteria>;
  readonly StringCondition?: StringCondition;
  readonly ListCondition?: ListCondition;
  readonly HierarchyGroupCondition?: HierarchyGroupCondition;
};

export const UserSearchFilter: Codec<UserSearchFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<UserSearchFilter> =>
      Struct({
        TagFilter: optionalKey(optionalRestJsonMember(ControlPlaneTagFilter)),
        UserAttributeFilter: optionalKey(
          optionalRestJsonMember(ControlPlaneUserAttributeFilter),
        ),
      }).annotate({ identifier: "UserSearchFilter" }),
  );

export type UserSearchFilter = {
  readonly TagFilter?: ControlPlaneTagFilter;
  readonly UserAttributeFilter?: ControlPlaneUserAttributeFilter;
};

export const RoutingProfile: Codec<RoutingProfile> = /* @__PURE__ */ suspend(
  (): Codec<RoutingProfile> =>
    Struct({
      InstanceId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
        ),
      ),
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(127)),
        ),
      ),
      RoutingProfileArn: optionalKey(optionalRestJsonMember(Schema_String)),
      RoutingProfileId: optionalKey(optionalRestJsonMember(Schema_String)),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(250)),
        ),
      ),
      MediaConcurrencies: optionalKey(
        optionalRestJsonMember(Schema_Array(MediaConcurrency)),
      ),
      DefaultOutboundQueueId: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
      NumberOfAssociatedQueues: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      NumberOfAssociatedManualAssignmentQueues: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      NumberOfAssociatedUsers: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      AgentAvailabilityTimer: optionalKey(
        optionalRestJsonMember(AgentAvailabilityTimer),
      ),
      LastModifiedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedRegion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
      IsDefault: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      AssociatedQueueIds: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      AssociatedManualAssignmentQueueIds: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }).annotate({ identifier: "RoutingProfile" }),
);

export type RoutingProfile = {
  readonly InstanceId?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly RoutingProfileArn?: typeof Schema_String.Type;
  readonly RoutingProfileId?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly MediaConcurrencies?: ReadonlyArray<MediaConcurrency>;
  readonly DefaultOutboundQueueId?: typeof Schema_String.Type;
  readonly Tags?: TagMap;
  readonly NumberOfAssociatedQueues?: typeof Schema_Number.Type;
  readonly NumberOfAssociatedManualAssignmentQueues?: typeof Schema_Number.Type;
  readonly NumberOfAssociatedUsers?: typeof Schema_Number.Type;
  readonly AgentAvailabilityTimer?: AgentAvailabilityTimer;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
  readonly LastModifiedRegion?: typeof Schema_String.Type;
  readonly IsDefault?: typeof Schema_Boolean.Type;
  readonly AssociatedQueueIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly AssociatedManualAssignmentQueueIds?: ReadonlyArray<
    typeof Schema_String.Type
  >;
};

export const EvaluationFormItemEnablementCondition: Codec<EvaluationFormItemEnablementCondition> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationFormItemEnablementCondition> =>
      Struct({
        Operands: Schema_Array(EvaluationFormItemEnablementConditionOperand),
        Operator: optionalKey(
          optionalRestJsonMember(EvaluationFormItemEnablementOperator),
        ),
      }).annotate({ identifier: "EvaluationFormItemEnablementCondition" }),
  );

export type EvaluationFormItemEnablementCondition = {
  readonly Operands: ReadonlyArray<EvaluationFormItemEnablementConditionOperand>;
  readonly Operator?: EvaluationFormItemEnablementOperator;
};

export const RealTimeContactAnalysisMatchedDetails: Codec<RealTimeContactAnalysisMatchedDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<RealTimeContactAnalysisMatchedDetails> =>
      Schema_Record(
        Schema_String,
        RealTimeContactAnalysisCategoryDetails,
      ).check(
        isMinProperties(0).annotate({
          expected: "a value with at least 0 entries",
        }),
        isMaxProperties(150).annotate({
          expected: "a value with at most 150 entries",
        }),
        isPropertyNames(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ).annotate({
          identifier: "RealTimeContactAnalysisMatchedDetails",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type RealTimeContactAnalysisMatchedDetails = Readonly<
  Record<typeof Schema_String.Type, RealTimeContactAnalysisCategoryDetails>
>;

export const EvaluationSearchFilter: Codec<EvaluationSearchFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationSearchFilter> =>
      Struct({
        AttributeFilter: optionalKey(
          optionalRestJsonMember(ControlPlaneAttributeFilter),
        ),
        ContactEvaluationAttributeFilter: optionalKey(
          optionalRestJsonMember(ContactEvaluationAttributeFilter),
        ),
      }).annotate({ identifier: "EvaluationSearchFilter" }),
  );

export type EvaluationSearchFilter = {
  readonly AttributeFilter?: ControlPlaneAttributeFilter;
  readonly ContactEvaluationAttributeFilter?: ContactEvaluationAttributeFilter;
};

export const AnalyticsWidgetMetric: Codec<AnalyticsWidgetMetric> =
  /* @__PURE__ */ suspend(
    (): Codec<AnalyticsWidgetMetric> =>
      Struct({
        MetricDefinition: AnalyticsMetricDefinition,
        DisplayProperties: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(10000)),
          ),
        ),
        Overrides: optionalKey(
          optionalRestJsonMember(AnalyticsWidgetMetricOverrides),
        ),
        Visibility: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(25),
              schemaPattern_6,
            ),
          ),
        ),
      }).annotate({ identifier: "AnalyticsWidgetMetric" }),
  );

export type AnalyticsWidgetMetric = {
  readonly MetricDefinition: AnalyticsMetricDefinition;
  readonly DisplayProperties?: typeof Schema_String.Type;
  readonly Overrides?: AnalyticsWidgetMetricOverrides;
  readonly Visibility?: typeof Schema_String.Type;
};

export const MetricCalculation: Codec<MetricCalculation> =
  /* @__PURE__ */ suspend(
    (): Codec<MetricCalculation> =>
      Struct({
        CalculationComponents: Schema_Array(CalculationComponent).check(
          isMinLength(1),
          isMaxLength(5),
        ),
        Calculation: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      }).annotate({ identifier: "MetricCalculation" }),
  );

export type MetricCalculation = {
  readonly CalculationComponents: ReadonlyArray<CalculationComponent>;
  readonly Calculation: typeof Schema_String.Type;
};

export const RuleAction: Codec<RuleAction> = /* @__PURE__ */ suspend(
  (): Codec<RuleAction> =>
    Struct({
      ActionType: ActionType,
      TaskAction: optionalKey(optionalRestJsonMember(TaskActionDefinition)),
      EventBridgeAction: optionalKey(
        optionalRestJsonMember(EventBridgeActionDefinition),
      ),
      AssignContactCategoryAction: optionalKey(
        optionalRestJsonMember(AssignContactCategoryActionDefinition),
      ),
      SendNotificationAction: optionalKey(
        optionalRestJsonMember(SendNotificationActionDefinition),
      ),
      CreateCaseAction: optionalKey(
        optionalRestJsonMember(CreateCaseActionDefinition),
      ),
      UpdateCaseAction: optionalKey(
        optionalRestJsonMember(UpdateCaseActionDefinition),
      ),
      AssignSlaAction: optionalKey(
        optionalRestJsonMember(AssignSlaActionDefinition),
      ),
      EndAssociatedTasksAction: optionalKey(
        optionalRestJsonMember(EndAssociatedTasksActionDefinition),
      ),
      EndAssociatedEmailsAction: optionalKey(
        optionalRestJsonMember(EndAssociatedEmailsActionDefinition),
      ),
      SubmitAutoEvaluationAction: optionalKey(
        optionalRestJsonMember(SubmitAutoEvaluationActionDefinition),
      ),
      ExtractInformationAction: optionalKey(
        optionalRestJsonMember(ExtractInformationActionDefinition),
      ),
      SendInAppNotificationAction: optionalKey(
        optionalRestJsonMember(SendInAppNotificationActionDefinition),
      ),
    }).annotate({ identifier: "RuleAction" }),
);

export type RuleAction = {
  readonly ActionType: ActionType;
  readonly TaskAction?: TaskActionDefinition;
  readonly EventBridgeAction?: EventBridgeActionDefinition;
  readonly AssignContactCategoryAction?: AssignContactCategoryActionDefinition;
  readonly SendNotificationAction?: SendNotificationActionDefinition;
  readonly CreateCaseAction?: CreateCaseActionDefinition;
  readonly UpdateCaseAction?: UpdateCaseActionDefinition;
  readonly AssignSlaAction?: AssignSlaActionDefinition;
  readonly EndAssociatedTasksAction?: EndAssociatedTasksActionDefinition;
  readonly EndAssociatedEmailsAction?: EndAssociatedEmailsActionDefinition;
  readonly SubmitAutoEvaluationAction?: SubmitAutoEvaluationActionDefinition;
  readonly ExtractInformationAction?: ExtractInformationActionDefinition;
  readonly SendInAppNotificationAction?: SendInAppNotificationActionDefinition;
};

export const GranularAccessControlConfiguration: Codec<GranularAccessControlConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<GranularAccessControlConfiguration> =>
      Struct({
        DataTableAccessControlConfiguration: optionalKey(
          optionalRestJsonMember(DataTableAccessControlConfiguration),
        ),
      }).annotate({ identifier: "GranularAccessControlConfiguration" }),
  );

export type GranularAccessControlConfiguration = {
  readonly DataTableAccessControlConfiguration?: DataTableAccessControlConfiguration;
};

export const WorkspaceTheme: Codec<WorkspaceTheme> = /* @__PURE__ */ suspend(
  (): Codec<WorkspaceTheme> =>
    Struct({
      Light: optionalKey(optionalRestJsonMember(WorkspaceThemeConfig)),
      Dark: optionalKey(optionalRestJsonMember(WorkspaceThemeConfig)),
    }).annotate({ identifier: "WorkspaceTheme" }),
);

export type WorkspaceTheme = {
  readonly Light?: WorkspaceThemeConfig;
  readonly Dark?: WorkspaceThemeConfig;
};

export const SearchCriteria: Codec<SearchCriteria> = /* @__PURE__ */ suspend(
  (): Codec<SearchCriteria> =>
    Struct({
      Name: optionalKey(optionalRestJsonMember(NameCriteria)),
      AgentIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
          ).check(isMinLength(0), isMaxLength(100)),
        ),
      ),
      AgentHierarchyGroups: optionalKey(
        optionalRestJsonMember(AgentHierarchyGroups),
      ),
      Channels: optionalKey(optionalRestJsonMember(Schema_Array(Channel))),
      ContactAnalysis: optionalKey(optionalRestJsonMember(ContactAnalysis)),
      InitiationMethods: optionalKey(
        optionalRestJsonMember(Schema_Array(ContactInitiationMethod)),
      ),
      QueueIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(100)),
        ),
      ),
      RoutingCriteria: optionalKey(
        optionalRestJsonMember(SearchableRoutingCriteria),
      ),
      AdditionalTimeRange: optionalKey(
        optionalRestJsonMember(SearchContactsAdditionalTimeRange),
      ),
      SearchableContactAttributes: optionalKey(
        optionalRestJsonMember(SearchableContactAttributes),
      ),
      SearchableSegmentAttributes: optionalKey(
        optionalRestJsonMember(SearchableSegmentAttributes),
      ),
      ActiveRegions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_12)),
        ),
      ),
      ContactTags: optionalKey(optionalRestJsonMember(ControlPlaneTagFilter)),
      AiAgents: optionalKey(optionalRestJsonMember(AiAgentsCriteria)),
    }).annotate({ identifier: "SearchCriteria" }),
);

export type SearchCriteria = {
  readonly Name?: NameCriteria;
  readonly AgentIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly AgentHierarchyGroups?: AgentHierarchyGroups;
  readonly Channels?: ReadonlyArray<Channel>;
  readonly ContactAnalysis?: ContactAnalysis;
  readonly InitiationMethods?: ReadonlyArray<ContactInitiationMethod>;
  readonly QueueIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly RoutingCriteria?: SearchableRoutingCriteria;
  readonly AdditionalTimeRange?: SearchContactsAdditionalTimeRange;
  readonly SearchableContactAttributes?: SearchableContactAttributes;
  readonly SearchableSegmentAttributes?: SearchableSegmentAttributes;
  readonly ActiveRegions?: ReadonlyArray<typeof Schema_String.Type>;
  readonly ContactTags?: ControlPlaneTagFilter;
  readonly AiAgents?: AiAgentsCriteria;
};

export const OutboundStrategy: Codec<OutboundStrategy> =
  /* @__PURE__ */ suspend(
    (): Codec<OutboundStrategy> =>
      Struct({
        Type: OutboundStrategyType,
        Config: optionalKey(optionalRestJsonMember(OutboundStrategyConfig)),
      }).annotate({ identifier: "OutboundStrategy" }),
  );

export type OutboundStrategy = {
  readonly Type: OutboundStrategyType;
  readonly Config?: OutboundStrategyConfig;
};

export const ConnectionData: Codec<ConnectionData> = /* @__PURE__ */ suspend(
  (): Codec<ConnectionData> =>
    Struct({
      Attendee: optionalKey(optionalRestJsonMember(Attendee)),
      Meeting: optionalKey(optionalRestJsonMember(Meeting)),
    }).annotate({ identifier: "ConnectionData" }),
);

export type ConnectionData = {
  readonly Attendee?: Attendee;
  readonly Meeting?: Meeting;
};

export const UpdateParticipantRoleConfigChannelInfo: Codec<UpdateParticipantRoleConfigChannelInfo> =
  /* @__PURE__ */ suspend(
    (): Codec<UpdateParticipantRoleConfigChannelInfo> =>
      Union(
        [
          Struct({
            Chat: ChatParticipantRoleConfig,
          }).annotate({ title: "Chat" }),
        ],
        {
          mode: "oneOf",
        },
      ).annotate({ identifier: "UpdateParticipantRoleConfigChannelInfo" }),
  );

export type UpdateParticipantRoleConfigChannelInfo = {
  readonly Chat: ChatParticipantRoleConfig;
};

export const RoutingCriteriaInputStep: Codec<RoutingCriteriaInputStep> =
  /* @__PURE__ */ suspend(
    (): Codec<RoutingCriteriaInputStep> =>
      Struct({
        Expiry: optionalKey(
          optionalRestJsonMember(RoutingCriteriaInputStepExpiry),
        ),
        Expression: optionalKey(optionalRestJsonMember(Expression)),
      }).annotate({ identifier: "RoutingCriteriaInputStep" }),
  );

export type RoutingCriteriaInputStep = {
  readonly Expiry?: RoutingCriteriaInputStepExpiry;
  readonly Expression?: Expression;
};

export const Step: Codec<Step> = /* @__PURE__ */ suspend(
  (): Codec<Step> =>
    Struct({
      Expiry: optionalKey(optionalRestJsonMember(Expiry)),
      Expression: optionalKey(optionalRestJsonMember(Expression)),
      Status: optionalKey(optionalRestJsonMember(RoutingCriteriaStepStatus)),
    }).annotate({ identifier: "Step" }),
);

export type Step = {
  readonly Expiry?: Expiry;
  readonly Expression?: Expression;
  readonly Status?: RoutingCriteriaStepStatus;
};

export const EvaluationFormMultiSelectQuestionProperties: Codec<EvaluationFormMultiSelectQuestionProperties> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationFormMultiSelectQuestionProperties> =>
      Struct({
        Options: Schema_Array(EvaluationFormMultiSelectQuestionOption),
        DisplayAs: optionalKey(
          optionalRestJsonMember(EvaluationFormMultiSelectQuestionDisplayMode),
        ),
        Automation: optionalKey(
          optionalRestJsonMember(EvaluationFormMultiSelectQuestionAutomation),
        ),
      }).annotate({
        identifier: "EvaluationFormMultiSelectQuestionProperties",
      }),
  );

export type EvaluationFormMultiSelectQuestionProperties = {
  readonly Options: ReadonlyArray<EvaluationFormMultiSelectQuestionOption>;
  readonly DisplayAs?: EvaluationFormMultiSelectQuestionDisplayMode;
  readonly Automation?: EvaluationFormMultiSelectQuestionAutomation;
};

export const EvaluationQuestionAnswerAnalysisDetails: Codec<EvaluationQuestionAnswerAnalysisDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationQuestionAnswerAnalysisDetails> =>
      Union(
        [
          Struct({
            GenAI: EvaluationGenAIAnswerAnalysisDetails,
          }).annotate({ title: "GenAI" }),
          Struct({
            ContactLens: EvaluationContactLensAnswerAnalysisDetails,
          }).annotate({ title: "ContactLens" }),
        ],
        {
          mode: "oneOf",
        },
      ).annotate({ identifier: "EvaluationQuestionAnswerAnalysisDetails" }),
  );

export type EvaluationQuestionAnswerAnalysisDetails =
  | {
      readonly GenAI: EvaluationGenAIAnswerAnalysisDetails;
    }
  | {
      readonly ContactLens: EvaluationContactLensAnswerAnalysisDetails;
    };

export const EvaluationFormItemEnablementConfiguration: Codec<EvaluationFormItemEnablementConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationFormItemEnablementConfiguration> =>
      Struct({
        Condition: EvaluationFormItemEnablementCondition,
        Action: EvaluationFormItemEnablementAction,
        DefaultAction: optionalKey(
          optionalRestJsonMember(EvaluationFormItemEnablementAction),
        ),
      }).annotate({ identifier: "EvaluationFormItemEnablementConfiguration" }),
  );

export type EvaluationFormItemEnablementConfiguration = {
  readonly Condition: EvaluationFormItemEnablementCondition;
  readonly Action: EvaluationFormItemEnablementAction;
  readonly DefaultAction?: EvaluationFormItemEnablementAction;
};

export const SingleSelectQuestionAutomationRule: Codec<SingleSelectQuestionAutomationRule> =
  /* @__PURE__ */ suspend(
    (): Codec<SingleSelectQuestionAutomationRule> =>
      Struct({
        Condition: EvaluationFormItemEnablementCondition,
        OptionRefId: Schema_String,
      }).annotate({ identifier: "SingleSelectQuestionAutomationRule" }),
  );

export type SingleSelectQuestionAutomationRule = {
  readonly Condition: EvaluationFormItemEnablementCondition;
  readonly OptionRefId: typeof Schema_String.Type;
};

export const RealTimeContactAnalysisSegmentCategories: Codec<RealTimeContactAnalysisSegmentCategories> =
  /* @__PURE__ */ suspend(
    (): Codec<RealTimeContactAnalysisSegmentCategories> =>
      Struct({
        MatchedDetails: RealTimeContactAnalysisMatchedDetails,
      }).annotate({ identifier: "RealTimeContactAnalysisSegmentCategories" }),
  );

export type RealTimeContactAnalysisSegmentCategories = {
  readonly MatchedDetails: RealTimeContactAnalysisMatchedDetails;
};

export const AnalyticsWidgetMetricConfiguration: Codec<AnalyticsWidgetMetricConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<AnalyticsWidgetMetricConfiguration> =>
      Struct({
        Metrics: Schema_Array(AnalyticsWidgetMetric).check(
          isMinLength(1),
          isMaxLength(40),
        ),
        DataSegments: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AnalyticsDataSegment).check(
              isMinLength(0),
              isMaxLength(2),
            ),
          ),
        ),
        Groupings: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AnalyticsWidgetGrouping).check(
              isMinLength(0),
              isMaxLength(5),
            ),
          ),
        ),
        SortOrder: optionalKey(
          optionalRestJsonMember(AnalyticsWidgetSortOrder),
        ),
        Filters: optionalKey(
          optionalRestJsonMember(AnalyticsFilterSearchCriteria),
        ),
        DefaultResourceType: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(25),
              schemaPattern_6,
            ),
          ),
        ),
      }).annotate({ identifier: "AnalyticsWidgetMetricConfiguration" }),
  );

export type AnalyticsWidgetMetricConfiguration = {
  readonly Metrics: ReadonlyArray<AnalyticsWidgetMetric>;
  readonly DataSegments?: ReadonlyArray<AnalyticsDataSegment>;
  readonly Groupings?: ReadonlyArray<AnalyticsWidgetGrouping>;
  readonly SortOrder?: AnalyticsWidgetSortOrder;
  readonly Filters?: AnalyticsFilterSearchCriteria;
  readonly DefaultResourceType?: typeof Schema_String.Type;
};

export const AnalyticsDashboardMetricConfiguration: Codec<AnalyticsDashboardMetricConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<AnalyticsDashboardMetricConfiguration> =>
      Struct({
        DataSegments: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AnalyticsDataSegment).check(
              isMinLength(0),
              isMaxLength(2),
            ),
          ),
        ),
        Groupings: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AnalyticsWidgetGrouping).check(
              isMinLength(0),
              isMaxLength(5),
            ),
          ),
        ),
        Metrics: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AnalyticsWidgetMetric).check(
              isMinLength(1),
              isMaxLength(40),
            ),
          ),
        ),
        SortOrder: optionalKey(
          optionalRestJsonMember(AnalyticsWidgetSortOrder),
        ),
        Filters: optionalKey(
          optionalRestJsonMember(AnalyticsFilterSearchCriteria),
        ),
        DefaultResourceType: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(25),
              schemaPattern_6,
            ),
          ),
        ),
        Overrides: optionalKey(
          optionalRestJsonMember(AnalyticsMetricConfigurationOverrides),
        ),
      }).annotate({ identifier: "AnalyticsDashboardMetricConfiguration" }),
  );

export type AnalyticsDashboardMetricConfiguration = {
  readonly DataSegments?: ReadonlyArray<AnalyticsDataSegment>;
  readonly Groupings?: ReadonlyArray<AnalyticsWidgetGrouping>;
  readonly Metrics?: ReadonlyArray<AnalyticsWidgetMetric>;
  readonly SortOrder?: AnalyticsWidgetSortOrder;
  readonly Filters?: AnalyticsFilterSearchCriteria;
  readonly DefaultResourceType?: typeof Schema_String.Type;
  readonly Overrides?: AnalyticsMetricConfigurationOverrides;
};

export const MetricDefinition: Codec<MetricDefinition> =
  /* @__PURE__ */ suspend(
    (): Codec<MetricDefinition> =>
      Struct({
        Arn: Schema_String,
        Id: Schema_String.check(isMinLength(1), isMaxCodePoints(150)),
        Name: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        Description: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
          ),
        ),
        MetricCalculation: optionalKey(
          optionalRestJsonMember(MetricCalculation),
        ),
        CreationMethod: optionalKey(
          optionalRestJsonMember(MetricCreationMethod),
        ),
        Status: optionalKey(optionalRestJsonMember(MetricStatus)),
        Type: MetricType,
        Unit: MetricUnit,
        PositiveTrendIndicator: optionalKey(
          optionalRestJsonMember(TrendIndicator),
        ),
        Groupings: Schema_Array(Schema_String),
        Filters: Schema_Array(AvailableFilter),
        EffectiveTime: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        RefreshRate: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
          ),
        ),
        Category: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
        SupportedStats: optionalKey(
          optionalRestJsonMember(Schema_Array(Schema_String)),
        ),
        DefaultStat: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(50)),
          ),
        ),
        SupportsPreaggregateCalculation: Schema_Boolean.annotate({
          default: false,
        }),
        SupportsCustomCalculation: Schema_Boolean.annotate({ default: false }),
        PrimaryEventSource: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
          ),
        ),
        PrimaryEventSourceEffectiveTimestampType: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
          ),
        ),
        CreatedTime: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        CreatedUser: optionalKey(optionalRestJsonMember(CreatedByInfo)),
        LastModifiedRegion: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
        ),
        LastModifiedTime: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LastModifiedUser: optionalKey(optionalRestJsonMember(CreatedByInfo)),
        Tags: optionalKey(optionalRestJsonMember(TagMap)),
      }).annotate({ identifier: "MetricDefinition" }),
  );

export type MetricDefinition = {
  readonly Arn: typeof Schema_String.Type;
  readonly Id: typeof Schema_String.Type;
  readonly Name: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly MetricCalculation?: MetricCalculation;
  readonly CreationMethod?: MetricCreationMethod;
  readonly Status?: MetricStatus;
  readonly Type: MetricType;
  readonly Unit: MetricUnit;
  readonly PositiveTrendIndicator?: TrendIndicator;
  readonly Groupings: ReadonlyArray<typeof Schema_String.Type>;
  readonly Filters: ReadonlyArray<AvailableFilter>;
  readonly EffectiveTime?: typeof Schema_Number.Type;
  readonly RefreshRate?: typeof Schema_Number.Type;
  readonly Category: typeof Schema_String.Type;
  readonly SupportedStats?: ReadonlyArray<typeof Schema_String.Type>;
  readonly DefaultStat?: typeof Schema_String.Type;
  readonly SupportsPreaggregateCalculation: typeof Schema_Boolean.Type;
  readonly SupportsCustomCalculation: typeof Schema_Boolean.Type;
  readonly PrimaryEventSource?: typeof Schema_String.Type;
  readonly PrimaryEventSourceEffectiveTimestampType?: typeof Schema_String.Type;
  readonly CreatedTime?: typeof Schema_Number.Type;
  readonly CreatedUser?: CreatedByInfo;
  readonly LastModifiedRegion?: typeof Schema_String.Type;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
  readonly LastModifiedUser?: CreatedByInfo;
  readonly Tags?: TagMap;
};

export const Rule: Codec<Rule> = /* @__PURE__ */ suspend(
  (): Codec<Rule> =>
    Struct({
      Name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(200),
        schemaPattern_23,
      ),
      RuleId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      RuleArn: Schema_String,
      TriggerEventSource: RuleTriggerEventSource,
      RuleCapabilityTiers: optionalKey(
        optionalRestJsonMember(Schema_Array(RuleCapabilityTier)),
      ),
      Function: Schema_String,
      Actions: Schema_Array(RuleAction),
      PublishStatus: RulePublishStatus,
      PreEvaluationFilters: optionalKey(
        optionalRestJsonMember(PreEvaluationFilters),
      ),
      CreatedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      LastUpdatedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      LastUpdatedBy: Schema_String,
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }).annotate({ identifier: "Rule" }),
);

export type Rule = {
  readonly Name: typeof Schema_String.Type;
  readonly RuleId: typeof Schema_String.Type;
  readonly RuleArn: typeof Schema_String.Type;
  readonly TriggerEventSource: RuleTriggerEventSource;
  readonly RuleCapabilityTiers?: ReadonlyArray<RuleCapabilityTier>;
  readonly Function: typeof Schema_String.Type;
  readonly Actions: ReadonlyArray<RuleAction>;
  readonly PublishStatus: RulePublishStatus;
  readonly PreEvaluationFilters?: PreEvaluationFilters;
  readonly CreatedTime: typeof Schema_Number.Type;
  readonly LastUpdatedTime: typeof Schema_Number.Type;
  readonly LastUpdatedBy: typeof Schema_String.Type;
  readonly Tags?: TagMap;
};

export const SecurityProfile: Codec<SecurityProfile> = /* @__PURE__ */ suspend(
  (): Codec<SecurityProfile> =>
    Struct({
      Id: optionalKey(optionalRestJsonMember(Schema_String)),
      OrganizationResourceId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
        ),
      ),
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      SecurityProfileName: optionalKey(optionalRestJsonMember(Schema_String)),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(250)),
        ),
      ),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
      AllowedAccessControlTags: optionalKey(
        optionalRestJsonMember(AllowedAccessControlTags),
      ),
      TagRestrictedResources: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
          ).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
      LastModifiedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedRegion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
      HierarchyRestrictedResources: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
          ),
        ),
      ),
      AllowedAccessControlHierarchyGroupId: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      GranularAccessControlConfiguration: optionalKey(
        optionalRestJsonMember(GranularAccessControlConfiguration),
      ),
      Type: optionalKey(optionalRestJsonMember(SecurityProfileType)),
    }).annotate({ identifier: "SecurityProfile" }),
);

export type SecurityProfile = {
  readonly Id?: typeof Schema_String.Type;
  readonly OrganizationResourceId?: typeof Schema_String.Type;
  readonly Arn?: typeof Schema_String.Type;
  readonly SecurityProfileName?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly Tags?: TagMap;
  readonly AllowedAccessControlTags?: AllowedAccessControlTags;
  readonly TagRestrictedResources?: ReadonlyArray<typeof Schema_String.Type>;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
  readonly LastModifiedRegion?: typeof Schema_String.Type;
  readonly HierarchyRestrictedResources?: ReadonlyArray<
    typeof Schema_String.Type
  >;
  readonly AllowedAccessControlHierarchyGroupId?: typeof Schema_String.Type;
  readonly GranularAccessControlConfiguration?: GranularAccessControlConfiguration;
  readonly Type?: SecurityProfileType;
};

export const Workspace: Codec<Workspace> = /* @__PURE__ */ suspend(
  (): Codec<Workspace> =>
    Struct({
      Visibility: optionalKey(optionalRestJsonMember(Visibility)),
      Id: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      Name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(127),
        schemaPattern_36,
      ),
      Arn: Schema_String,
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(500),
            schemaPattern_37,
          ),
        ),
      ),
      Theme: optionalKey(optionalRestJsonMember(WorkspaceTheme)),
      Title: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(127),
            schemaPattern_38,
          ),
        ),
      ),
      LastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      LastModifiedRegion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }).annotate({ identifier: "Workspace" }),
);

export type Workspace = {
  readonly Visibility?: Visibility;
  readonly Id: typeof Schema_String.Type;
  readonly Name: typeof Schema_String.Type;
  readonly Arn: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly Theme?: WorkspaceTheme;
  readonly Title?: typeof Schema_String.Type;
  readonly LastModifiedTime: typeof Schema_Number.Type;
  readonly LastModifiedRegion?: typeof Schema_String.Type;
  readonly Tags?: TagMap;
};

export const ContactDataRequest: Codec<ContactDataRequest> =
  /* @__PURE__ */ suspend(
    (): Codec<ContactDataRequest> =>
      Struct({
        SystemEndpoint: optionalKey(optionalRestJsonMember(Endpoint)),
        CustomerEndpoint: optionalKey(optionalRestJsonMember(Endpoint)),
        RequestIdentifier: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(80)),
          ),
        ),
        QueueId: optionalKey(optionalRestJsonMember(Schema_String)),
        Attributes: optionalKey(optionalRestJsonMember(Attributes)),
        Campaign: optionalKey(optionalRestJsonMember(Campaign)),
        OutboundStrategy: optionalKey(optionalRestJsonMember(OutboundStrategy)),
      }).annotate({ identifier: "ContactDataRequest" }),
  );

export type ContactDataRequest = {
  readonly SystemEndpoint?: Endpoint;
  readonly CustomerEndpoint?: Endpoint;
  readonly RequestIdentifier?: typeof Schema_String.Type;
  readonly QueueId?: typeof Schema_String.Type;
  readonly Attributes?: Attributes;
  readonly Campaign?: Campaign;
  readonly OutboundStrategy?: OutboundStrategy;
};

export const RoutingCriteriaInput: Codec<RoutingCriteriaInput> =
  /* @__PURE__ */ suspend(
    (): Codec<RoutingCriteriaInput> =>
      Struct({
        Steps: optionalKey(
          optionalRestJsonMember(Schema_Array(RoutingCriteriaInputStep)),
        ),
      }).annotate({ identifier: "RoutingCriteriaInput" }),
  );

export type RoutingCriteriaInput = {
  readonly Steps?: ReadonlyArray<RoutingCriteriaInputStep>;
};

export const RoutingCriteria: Codec<RoutingCriteria> = /* @__PURE__ */ suspend(
  (): Codec<RoutingCriteria> =>
    Struct({
      Steps: optionalKey(optionalRestJsonMember(Schema_Array(Step))),
      ActivationTimestamp: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Index: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "RoutingCriteria" }),
);

export type RoutingCriteria = {
  readonly Steps?: ReadonlyArray<Step>;
  readonly ActivationTimestamp?: typeof Schema_Number.Type;
  readonly Index?: typeof Schema_Number.Type;
};

export const EvaluationSuggestedAnswer: Codec<EvaluationSuggestedAnswer> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationSuggestedAnswer> =>
      Struct({
        Value: optionalKey(optionalRestJsonMember(EvaluationAnswerData)),
        Status: EvaluationSuggestedAnswerStatus,
        Input: optionalKey(
          optionalRestJsonMember(EvaluationQuestionInputDetails),
        ),
        AnalysisType: EvaluationQuestionAnswerAnalysisType,
        AnalysisDetails: optionalKey(
          optionalRestJsonMember(EvaluationQuestionAnswerAnalysisDetails),
        ),
      }).annotate({ identifier: "EvaluationSuggestedAnswer" }),
  );

export type EvaluationSuggestedAnswer = {
  readonly Value?: EvaluationAnswerData;
  readonly Status: EvaluationSuggestedAnswerStatus;
  readonly Input?: EvaluationQuestionInputDetails;
  readonly AnalysisType: EvaluationQuestionAnswerAnalysisType;
  readonly AnalysisDetails?: EvaluationQuestionAnswerAnalysisDetails;
};

export const EvaluationFormSection: Codec<EvaluationFormSection> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationFormSection> =>
      Struct({
        Title: Schema_String,
        RefId: Schema_String,
        Instructions: optionalKey(optionalRestJsonMember(Schema_String)),
        Items: Schema_Array(
          suspend((): Codec<EvaluationFormItem> => EvaluationFormItem),
        ),
        Weight: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double", default: 0 }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        IsExcludedFromScoring: optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        ScoreThresholds: optionalKey(
          optionalRestJsonMember(Schema_Array(EvaluationFormScoreThreshold)),
        ),
        Enablement: optionalKey(
          optionalRestJsonMember(EvaluationFormItemEnablementConfiguration),
        ),
      }).annotate({ identifier: "EvaluationFormSection" }),
  );

export type EvaluationFormSection = {
  readonly Title: typeof Schema_String.Type;
  readonly RefId: typeof Schema_String.Type;
  readonly Instructions?: typeof Schema_String.Type;
  readonly Items: ReadonlyArray<EvaluationFormItem>;
  readonly Weight?: typeof Schema_Number.Type;
  readonly IsExcludedFromScoring?: typeof Schema_Boolean.Type;
  readonly ScoreThresholds?: ReadonlyArray<EvaluationFormScoreThreshold>;
  readonly Enablement?: EvaluationFormItemEnablementConfiguration;
};

export const EvaluationFormSingleSelectQuestionAutomationOption: Codec<EvaluationFormSingleSelectQuestionAutomationOption> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationFormSingleSelectQuestionAutomationOption> =>
      Union(
        [
          Struct({
            RuleCategory: SingleSelectQuestionRuleCategoryAutomation,
          }).annotate({ title: "RuleCategory" }),
          Struct({
            AutomationRule: SingleSelectQuestionAutomationRule,
          }).annotate({ title: "AutomationRule" }),
        ],
        {
          mode: "oneOf",
        },
      ).annotate({
        identifier: "EvaluationFormSingleSelectQuestionAutomationOption",
      }),
  );

export type EvaluationFormSingleSelectQuestionAutomationOption =
  | {
      readonly RuleCategory: SingleSelectQuestionRuleCategoryAutomation;
    }
  | {
      readonly AutomationRule: SingleSelectQuestionAutomationRule;
    };

export const RealtimeContactAnalysisSegment: Codec<RealtimeContactAnalysisSegment> =
  /* @__PURE__ */ suspend(
    (): Codec<RealtimeContactAnalysisSegment> =>
      Union(
        [
          Struct({
            Transcript: RealTimeContactAnalysisSegmentTranscript,
          }).annotate({ title: "Transcript" }),
          Struct({
            Categories: RealTimeContactAnalysisSegmentCategories,
          }).annotate({ title: "Categories" }),
          Struct({
            Issues: RealTimeContactAnalysisSegmentIssues,
          }).annotate({ title: "Issues" }),
          Struct({
            Event: RealTimeContactAnalysisSegmentEvent,
          }).annotate({ title: "Event" }),
          Struct({
            Attachments: RealTimeContactAnalysisSegmentAttachments,
          }).annotate({ title: "Attachments" }),
          Struct({
            PostContactSummary:
              RealTimeContactAnalysisSegmentPostContactSummary,
          }).annotate({ title: "PostContactSummary" }),
          Struct({
            ExtractedInformation:
              RealTimeContactAnalysisSegmentExtractedInformation,
          }).annotate({ title: "ExtractedInformation" }),
        ],
        {
          mode: "oneOf",
        },
      ).annotate({ identifier: "RealtimeContactAnalysisSegment" }),
  );

export type RealtimeContactAnalysisSegment =
  | {
      readonly Transcript: RealTimeContactAnalysisSegmentTranscript;
    }
  | {
      readonly Categories: RealTimeContactAnalysisSegmentCategories;
    }
  | {
      readonly Issues: RealTimeContactAnalysisSegmentIssues;
    }
  | {
      readonly Event: RealTimeContactAnalysisSegmentEvent;
    }
  | {
      readonly Attachments: RealTimeContactAnalysisSegmentAttachments;
    }
  | {
      readonly PostContactSummary: RealTimeContactAnalysisSegmentPostContactSummary;
    }
  | {
      readonly ExtractedInformation: RealTimeContactAnalysisSegmentExtractedInformation;
    };

export const AnalyticsWidgetDefinition: Codec<AnalyticsWidgetDefinition> =
  /* @__PURE__ */ suspend(
    (): Codec<AnalyticsWidgetDefinition> =>
      Struct({
        Arn: Schema_String,
        Id: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(150),
          schemaPattern_6,
        ),
        Name: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        Description: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
          ),
        ),
        Status: AnalyticsWidgetStatus,
        Type: AnalyticsWidgetType,
        Category: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(25),
              schemaPattern_6,
            ),
          ),
        ),
        Presentation: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(10000),
        ),
        MetricConfiguration: AnalyticsWidgetMetricConfiguration,
        CreatedTime: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        CreatedUser: optionalKey(optionalRestJsonMember(CreatedByInfo)),
        LastModifiedRegion: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
        ),
        LastModifiedTime: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LastModifiedUser: optionalKey(optionalRestJsonMember(CreatedByInfo)),
        TemplateType: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(50),
              schemaPattern_5,
            ),
          ),
        ),
        TemplateVersion: optionalKey(
          optionalRestJsonMember(
            Schema_Number.check(
              Schema_isFinite(),
              isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
            ),
          ),
        ),
        Tags: optionalKey(optionalRestJsonMember(TagMap)),
      }).annotate({ identifier: "AnalyticsWidgetDefinition" }),
  );

export type AnalyticsWidgetDefinition = {
  readonly Arn: typeof Schema_String.Type;
  readonly Id: typeof Schema_String.Type;
  readonly Name: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly Status: AnalyticsWidgetStatus;
  readonly Type: AnalyticsWidgetType;
  readonly Category?: typeof Schema_String.Type;
  readonly Presentation: typeof Schema_String.Type;
  readonly MetricConfiguration: AnalyticsWidgetMetricConfiguration;
  readonly CreatedTime?: typeof Schema_Number.Type;
  readonly CreatedUser?: CreatedByInfo;
  readonly LastModifiedRegion?: typeof Schema_String.Type;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
  readonly LastModifiedUser?: CreatedByInfo;
  readonly TemplateType?: typeof Schema_String.Type;
  readonly TemplateVersion?: typeof Schema_Number.Type;
  readonly Tags?: TagMap;
};

export const AnalyticsDashboardWidget: Codec<AnalyticsDashboardWidget> =
  /* @__PURE__ */ suspend(
    (): Codec<AnalyticsDashboardWidget> =>
      Struct({
        Id: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(150),
              schemaPattern_6,
            ),
          ),
        ),
        Name: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
          ),
        ),
        Description: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
          ),
        ),
        Presentation: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(10000)),
          ),
        ),
        FilterOptions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AnalyticsFilterOption).check(
              isMinLength(0),
              isMaxLength(100),
            ),
          ),
        ),
        MetricConfiguration: optionalKey(
          optionalRestJsonMember(AnalyticsDashboardMetricConfiguration),
        ),
        TemplateType: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(50),
              schemaPattern_5,
            ),
          ),
        ),
        TemplateVersion: optionalKey(
          optionalRestJsonMember(
            Schema_Number.check(
              Schema_isFinite(),
              isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
            ),
          ),
        ),
        RefId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(150),
              schemaPattern_50,
            ),
          ),
        ),
        Overrides: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(10000)),
          ),
        ),
      }).annotate({ identifier: "AnalyticsDashboardWidget" }),
  );

export type AnalyticsDashboardWidget = {
  readonly Id?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly Presentation?: typeof Schema_String.Type;
  readonly FilterOptions?: ReadonlyArray<AnalyticsFilterOption>;
  readonly MetricConfiguration?: AnalyticsDashboardMetricConfiguration;
  readonly TemplateType?: typeof Schema_String.Type;
  readonly TemplateVersion?: typeof Schema_Number.Type;
  readonly RefId?: typeof Schema_String.Type;
  readonly Overrides?: typeof Schema_String.Type;
};

export const Contact: Codec<Contact> = /* @__PURE__ */ suspend(
  (): Codec<Contact> =>
    Struct({
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      Id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      InitialContactId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      PreviousContactId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      ContactAssociationId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      InitiationMethod: optionalKey(
        optionalRestJsonMember(ContactInitiationMethod),
      ),
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(0),
            isMaxCodePoints(1024),
          ),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(0),
            isMaxCodePoints(4096),
          ),
        ),
      ),
      Channel: optionalKey(optionalRestJsonMember(Channel)),
      QueueInfo: optionalKey(optionalRestJsonMember(QueueInfo)),
      AgentInfo: optionalKey(optionalRestJsonMember(AgentInfo)),
      InitiationTimestamp: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      DisconnectTimestamp: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastUpdateTimestamp: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastPausedTimestamp: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastResumedTimestamp: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      RingStartTimestamp: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      TotalPauseCount: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(10).annotate({
              expected: "a value less than or equal to 10",
            }),
          ),
        ),
      ),
      TotalPauseDurationInSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      ScheduledTimestamp: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      RelatedContactId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      WisdomInfo: optionalKey(optionalRestJsonMember(WisdomInfo)),
      CustomerId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(128)),
        ),
      ),
      CustomerEndpoint: optionalKey(optionalRestJsonMember(EndpointInfo)),
      SystemEndpoint: optionalKey(optionalRestJsonMember(EndpointInfo)),
      QueueTimeAdjustmentSeconds: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      QueuePriority: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(9223372036854776000).annotate({
              expected: "a value less than or equal to 9223372036854776000",
            }),
          ),
        ),
      ),
      Tags: optionalKey(optionalRestJsonMember(ContactTagMap)),
      ConnectedToSystemTimestamp: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      RoutingCriteria: optionalKey(optionalRestJsonMember(RoutingCriteria)),
      Customer: optionalKey(optionalRestJsonMember(Customer)),
      Campaign: optionalKey(optionalRestJsonMember(Campaign)),
      AnsweringMachineDetectionStatus: optionalKey(
        optionalRestJsonMember(AnsweringMachineDetectionStatus),
      ),
      CustomerVoiceActivity: optionalKey(
        optionalRestJsonMember(CustomerVoiceActivity),
      ),
      QualityMetrics: optionalKey(optionalRestJsonMember(QualityMetrics)),
      ChatMetrics: optionalKey(optionalRestJsonMember(ChatMetrics)),
      DisconnectDetails: optionalKey(optionalRestJsonMember(DisconnectDetails)),
      AdditionalEmailRecipients: optionalKey(
        optionalRestJsonMember(AdditionalEmailRecipients),
      ),
      SegmentAttributes: optionalKey(optionalRestJsonMember(SegmentAttributes)),
      Recordings: optionalKey(
        optionalRestJsonMember(Schema_Array(RecordingInfo)),
      ),
      DisconnectReason: optionalKey(optionalRestJsonMember(Schema_String)),
      ContactEvaluations: optionalKey(
        optionalRestJsonMember(ContactEvaluations),
      ),
      TaskTemplateInfo: optionalKey(optionalRestJsonMember(TaskTemplateInfoV2)),
      Cases: optionalKey(optionalRestJsonMember(Schema_Array(CaseEntry))),
      ContactDetails: optionalKey(optionalRestJsonMember(ContactDetails)),
      OutboundStrategy: optionalKey(optionalRestJsonMember(OutboundStrategy)),
      Attributes: optionalKey(optionalRestJsonMember(Attributes)),
      NextContacts: optionalKey(
        optionalRestJsonMember(
          Schema_Array(NextContactEntry).check(isMinLength(0), isMaxLength(24)),
        ),
      ),
      GlobalResiliencyMetadata: optionalKey(
        optionalRestJsonMember(GlobalResiliencyMetadata),
      ),
      ContactLens: optionalKey(optionalRestJsonMember(ContactLens)),
      VoicemailInfo: optionalKey(optionalRestJsonMember(VoicemailInfo)),
    }).annotate({ identifier: "Contact" }),
);

export type Contact = {
  readonly Arn?: typeof Schema_String.Type;
  readonly Id?: typeof Schema_String.Type;
  readonly InitialContactId?: typeof Schema_String.Type;
  readonly PreviousContactId?: typeof Schema_String.Type;
  readonly ContactAssociationId?: typeof Schema_String.Type;
  readonly InitiationMethod?: ContactInitiationMethod;
  readonly Name?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly Channel?: Channel;
  readonly QueueInfo?: QueueInfo;
  readonly AgentInfo?: AgentInfo;
  readonly InitiationTimestamp?: typeof Schema_Number.Type;
  readonly DisconnectTimestamp?: typeof Schema_Number.Type;
  readonly LastUpdateTimestamp?: typeof Schema_Number.Type;
  readonly LastPausedTimestamp?: typeof Schema_Number.Type;
  readonly LastResumedTimestamp?: typeof Schema_Number.Type;
  readonly RingStartTimestamp?: typeof Schema_Number.Type;
  readonly TotalPauseCount?: typeof Schema_Number.Type;
  readonly TotalPauseDurationInSeconds?: typeof Schema_Number.Type;
  readonly ScheduledTimestamp?: typeof Schema_Number.Type;
  readonly RelatedContactId?: typeof Schema_String.Type;
  readonly WisdomInfo?: WisdomInfo;
  readonly CustomerId?: typeof Schema_String.Type;
  readonly CustomerEndpoint?: EndpointInfo;
  readonly SystemEndpoint?: EndpointInfo;
  readonly QueueTimeAdjustmentSeconds?: typeof Schema_Number.Type;
  readonly QueuePriority?: typeof Schema_Number.Type;
  readonly Tags?: ContactTagMap;
  readonly ConnectedToSystemTimestamp?: typeof Schema_Number.Type;
  readonly RoutingCriteria?: RoutingCriteria;
  readonly Customer?: Customer;
  readonly Campaign?: Campaign;
  readonly AnsweringMachineDetectionStatus?: AnsweringMachineDetectionStatus;
  readonly CustomerVoiceActivity?: CustomerVoiceActivity;
  readonly QualityMetrics?: QualityMetrics;
  readonly ChatMetrics?: ChatMetrics;
  readonly DisconnectDetails?: DisconnectDetails;
  readonly AdditionalEmailRecipients?: AdditionalEmailRecipients;
  readonly SegmentAttributes?: SegmentAttributes;
  readonly Recordings?: ReadonlyArray<RecordingInfo>;
  readonly DisconnectReason?: typeof Schema_String.Type;
  readonly ContactEvaluations?: ContactEvaluations;
  readonly TaskTemplateInfo?: TaskTemplateInfoV2;
  readonly Cases?: ReadonlyArray<CaseEntry>;
  readonly ContactDetails?: ContactDetails;
  readonly OutboundStrategy?: OutboundStrategy;
  readonly Attributes?: Attributes;
  readonly NextContacts?: ReadonlyArray<NextContactEntry>;
  readonly GlobalResiliencyMetadata?: GlobalResiliencyMetadata;
  readonly ContactLens?: ContactLens;
  readonly VoicemailInfo?: VoicemailInfo;
};

export const ContactSearchSummary: Codec<ContactSearchSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<ContactSearchSummary> =>
      Struct({
        Arn: optionalKey(optionalRestJsonMember(Schema_String)),
        Id: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
          ),
        ),
        InitialContactId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
          ),
        ),
        PreviousContactId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
          ),
        ),
        InitiationMethod: optionalKey(
          optionalRestJsonMember(ContactInitiationMethod),
        ),
        Channel: optionalKey(optionalRestJsonMember(Channel)),
        QueueInfo: optionalKey(
          optionalRestJsonMember(ContactSearchSummaryQueueInfo),
        ),
        AgentInfo: optionalKey(
          optionalRestJsonMember(ContactSearchSummaryAgentInfo),
        ),
        InitiationTimestamp: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        DisconnectTimestamp: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        ScheduledTimestamp: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        SegmentAttributes: optionalKey(
          optionalRestJsonMember(ContactSearchSummarySegmentAttributes),
        ),
        Name: optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }).check(
              isMinCodePoints(0),
              isMaxCodePoints(1024),
            ),
          ),
        ),
        RoutingCriteria: optionalKey(optionalRestJsonMember(RoutingCriteria)),
        Tags: optionalKey(optionalRestJsonMember(ContactTagMap)),
        GlobalResiliencyMetadata: optionalKey(
          optionalRestJsonMember(GlobalResiliencyMetadata),
        ),
        AiAgentInfo: optionalKey(
          optionalRestJsonMember(Schema_Array(ContactSearchSummaryAiAgentInfo)),
        ),
      }).annotate({ identifier: "ContactSearchSummary" }),
  );

export type ContactSearchSummary = {
  readonly Arn?: typeof Schema_String.Type;
  readonly Id?: typeof Schema_String.Type;
  readonly InitialContactId?: typeof Schema_String.Type;
  readonly PreviousContactId?: typeof Schema_String.Type;
  readonly InitiationMethod?: ContactInitiationMethod;
  readonly Channel?: Channel;
  readonly QueueInfo?: ContactSearchSummaryQueueInfo;
  readonly AgentInfo?: ContactSearchSummaryAgentInfo;
  readonly InitiationTimestamp?: typeof Schema_Number.Type;
  readonly DisconnectTimestamp?: typeof Schema_Number.Type;
  readonly ScheduledTimestamp?: typeof Schema_Number.Type;
  readonly SegmentAttributes?: ContactSearchSummarySegmentAttributes;
  readonly Name?: typeof Schema_String.Type;
  readonly RoutingCriteria?: RoutingCriteria;
  readonly Tags?: ContactTagMap;
  readonly GlobalResiliencyMetadata?: GlobalResiliencyMetadata;
  readonly AiAgentInfo?: ReadonlyArray<ContactSearchSummaryAiAgentInfo>;
};

export const EvaluationAnswerOutput: Codec<EvaluationAnswerOutput> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationAnswerOutput> =>
      Struct({
        Value: optionalKey(optionalRestJsonMember(EvaluationAnswerData)),
        SystemSuggestedValue: optionalKey(
          optionalRestJsonMember(EvaluationAnswerData),
        ),
        SuggestedAnswers: optionalKey(
          optionalRestJsonMember(Schema_Array(EvaluationSuggestedAnswer)),
        ),
      }).annotate({ identifier: "EvaluationAnswerOutput" }),
  );

export type EvaluationAnswerOutput = {
  readonly Value?: EvaluationAnswerData;
  readonly SystemSuggestedValue?: EvaluationAnswerData;
  readonly SuggestedAnswers?: ReadonlyArray<EvaluationSuggestedAnswer>;
};

export const EvaluationFormSingleSelectQuestionAutomation: Codec<EvaluationFormSingleSelectQuestionAutomation> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationFormSingleSelectQuestionAutomation> =>
      Struct({
        Options: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              EvaluationFormSingleSelectQuestionAutomationOption,
            ).annotate({ default: [] }),
          ),
        ),
        DefaultOptionRefId: optionalKey(optionalRestJsonMember(Schema_String)),
        AnswerSource: optionalKey(
          optionalRestJsonMember(EvaluationFormQuestionAutomationAnswerSource),
        ),
      }).annotate({
        identifier: "EvaluationFormSingleSelectQuestionAutomation",
      }),
  );

export type EvaluationFormSingleSelectQuestionAutomation = {
  readonly Options?: ReadonlyArray<EvaluationFormSingleSelectQuestionAutomationOption>;
  readonly DefaultOptionRefId?: typeof Schema_String.Type;
  readonly AnswerSource?: EvaluationFormQuestionAutomationAnswerSource;
};

export const AnalyticsDashboardDefinition: Codec<AnalyticsDashboardDefinition> =
  /* @__PURE__ */ suspend(
    (): Codec<AnalyticsDashboardDefinition> =>
      Struct({
        Arn: Schema_String,
        Id: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(150),
          schemaPattern_6,
        ),
        Name: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        Description: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
          ),
        ),
        Status: AnalyticsDashboardStatus,
        OwnerId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(150),
              schemaPattern_4,
            ),
          ),
        ),
        Type: AnalyticsDashboardType,
        TemplateType: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(50),
              schemaPattern_5,
            ),
          ),
        ),
        TemplateVersion: optionalKey(
          optionalRestJsonMember(
            Schema_Number.check(
              Schema_isFinite(),
              isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
            ),
          ),
        ),
        DataSegments: Schema_Array(AnalyticsDataSegment).check(
          isMinLength(0),
          isMaxLength(2),
        ),
        FilterOptions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AnalyticsFilterOption).check(
              isMinLength(0),
              isMaxLength(100),
            ),
          ),
        ),
        Filters: optionalKey(
          optionalRestJsonMember(AnalyticsFilterSearchCriteria),
        ),
        Widgets: Schema_Array(AnalyticsDashboardWidget).check(
          isMinLength(1),
          isMaxLength(11),
        ),
        CreatedTime: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        CreatedUser: optionalKey(optionalRestJsonMember(CreatedByInfo)),
        LastModifiedRegion: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
        ),
        LastModifiedTime: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LastModifiedUser: optionalKey(optionalRestJsonMember(CreatedByInfo)),
        Tags: optionalKey(optionalRestJsonMember(TagMap)),
      }).annotate({ identifier: "AnalyticsDashboardDefinition" }),
  );

export type AnalyticsDashboardDefinition = {
  readonly Arn: typeof Schema_String.Type;
  readonly Id: typeof Schema_String.Type;
  readonly Name: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly Status: AnalyticsDashboardStatus;
  readonly OwnerId?: typeof Schema_String.Type;
  readonly Type: AnalyticsDashboardType;
  readonly TemplateType?: typeof Schema_String.Type;
  readonly TemplateVersion?: typeof Schema_Number.Type;
  readonly DataSegments: ReadonlyArray<AnalyticsDataSegment>;
  readonly FilterOptions?: ReadonlyArray<AnalyticsFilterOption>;
  readonly Filters?: AnalyticsFilterSearchCriteria;
  readonly Widgets: ReadonlyArray<AnalyticsDashboardWidget>;
  readonly CreatedTime?: typeof Schema_Number.Type;
  readonly CreatedUser?: CreatedByInfo;
  readonly LastModifiedRegion?: typeof Schema_String.Type;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
  readonly LastModifiedUser?: CreatedByInfo;
  readonly Tags?: TagMap;
};

export const EvaluationAnswersOutputMap: Codec<EvaluationAnswersOutputMap> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationAnswersOutputMap> =>
      Schema_Record(Schema_String, EvaluationAnswerOutput).check(
        isMinProperties(0).annotate({
          expected: "a value with at least 0 entries",
        }),
        isMaxProperties(100).annotate({
          expected: "a value with at most 100 entries",
        }),
        isPropertyNames(
          Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
        ).annotate({
          identifier: "EvaluationAnswersOutputMap",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type EvaluationAnswersOutputMap = Readonly<
  Record<typeof Schema_String.Type, EvaluationAnswerOutput>
>;

export const EvaluationFormSingleSelectQuestionProperties: Codec<EvaluationFormSingleSelectQuestionProperties> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationFormSingleSelectQuestionProperties> =>
      Struct({
        Options: Schema_Array(EvaluationFormSingleSelectQuestionOption),
        DisplayAs: optionalKey(
          optionalRestJsonMember(EvaluationFormSingleSelectQuestionDisplayMode),
        ),
        Automation: optionalKey(
          optionalRestJsonMember(EvaluationFormSingleSelectQuestionAutomation),
        ),
      }).annotate({
        identifier: "EvaluationFormSingleSelectQuestionProperties",
      }),
  );

export type EvaluationFormSingleSelectQuestionProperties = {
  readonly Options: ReadonlyArray<EvaluationFormSingleSelectQuestionOption>;
  readonly DisplayAs?: EvaluationFormSingleSelectQuestionDisplayMode;
  readonly Automation?: EvaluationFormSingleSelectQuestionAutomation;
};

export const Evaluation: Codec<Evaluation> = /* @__PURE__ */ suspend(
  (): Codec<Evaluation> =>
    Struct({
      EvaluationId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      EvaluationArn: Schema_String,
      Metadata: EvaluationMetadata,
      Answers: EvaluationAnswersOutputMap,
      Notes: EvaluationNotesMap,
      Status: EvaluationStatus,
      Scores: optionalKey(optionalRestJsonMember(EvaluationScoresMap)),
      CreatedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      LastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      EvaluationType: optionalKey(optionalRestJsonMember(EvaluationType)),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
      ItemEnablementStatus: optionalKey(
        optionalRestJsonMember(EvaluationEnablementStatusMap),
      ),
      SourceResolutionStatus: optionalKey(
        optionalRestJsonMember(EvaluationItemResolutionStatus),
      ),
      SourceValues: optionalKey(
        optionalRestJsonMember(
          Schema_Array(EvaluationResolvedSource).check(
            isMinLength(0),
            isMaxLength(100),
          ),
        ),
      ),
    }).annotate({ identifier: "Evaluation" }),
);

export type Evaluation = {
  readonly EvaluationId: typeof Schema_String.Type;
  readonly EvaluationArn: typeof Schema_String.Type;
  readonly Metadata: EvaluationMetadata;
  readonly Answers: EvaluationAnswersOutputMap;
  readonly Notes: EvaluationNotesMap;
  readonly Status: EvaluationStatus;
  readonly Scores?: EvaluationScoresMap;
  readonly CreatedTime: typeof Schema_Number.Type;
  readonly LastModifiedTime: typeof Schema_Number.Type;
  readonly EvaluationType?: EvaluationType;
  readonly Tags?: TagMap;
  readonly ItemEnablementStatus?: EvaluationEnablementStatusMap;
  readonly SourceResolutionStatus?: EvaluationItemResolutionStatus;
  readonly SourceValues?: ReadonlyArray<EvaluationResolvedSource>;
};

export const EvaluationFormQuestionTypeProperties: Codec<EvaluationFormQuestionTypeProperties> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationFormQuestionTypeProperties> =>
      Union(
        [
          Struct({
            Numeric: EvaluationFormNumericQuestionProperties,
          }).annotate({ title: "Numeric" }),
          Struct({
            SingleSelect: EvaluationFormSingleSelectQuestionProperties,
          }).annotate({ title: "SingleSelect" }),
          Struct({
            Text: EvaluationFormTextQuestionProperties,
          }).annotate({ title: "Text" }),
          Struct({
            MultiSelect: EvaluationFormMultiSelectQuestionProperties,
          }).annotate({ title: "MultiSelect" }),
        ],
        {
          mode: "oneOf",
        },
      ).annotate({ identifier: "EvaluationFormQuestionTypeProperties" }),
  );

export type EvaluationFormQuestionTypeProperties =
  | {
      readonly Numeric: EvaluationFormNumericQuestionProperties;
    }
  | {
      readonly SingleSelect: EvaluationFormSingleSelectQuestionProperties;
    }
  | {
      readonly Text: EvaluationFormTextQuestionProperties;
    }
  | {
      readonly MultiSelect: EvaluationFormMultiSelectQuestionProperties;
    };

export const EvaluationFormQuestion: Codec<EvaluationFormQuestion> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationFormQuestion> =>
      Struct({
        Title: Schema_String,
        Instructions: optionalKey(optionalRestJsonMember(Schema_String)),
        RefId: Schema_String,
        NotApplicableEnabled: optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        QuestionType: EvaluationFormQuestionType,
        QuestionTypeProperties: optionalKey(
          optionalRestJsonMember(EvaluationFormQuestionTypeProperties),
        ),
        Enablement: optionalKey(
          optionalRestJsonMember(EvaluationFormItemEnablementConfiguration),
        ),
        Weight: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double", default: 0 }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        ScoringConfiguration: optionalKey(
          optionalRestJsonMember(EvaluationFormQuestionScoringConfiguration),
        ),
        MetricConfiguration: optionalKey(
          optionalRestJsonMember(EvaluationFormMetricConfiguration),
        ),
      }).annotate({ identifier: "EvaluationFormQuestion" }),
  );

export type EvaluationFormQuestion = {
  readonly Title: typeof Schema_String.Type;
  readonly Instructions?: typeof Schema_String.Type;
  readonly RefId: typeof Schema_String.Type;
  readonly NotApplicableEnabled?: typeof Schema_Boolean.Type;
  readonly QuestionType: EvaluationFormQuestionType;
  readonly QuestionTypeProperties?: EvaluationFormQuestionTypeProperties;
  readonly Enablement?: EvaluationFormItemEnablementConfiguration;
  readonly Weight?: typeof Schema_Number.Type;
  readonly ScoringConfiguration?: EvaluationFormQuestionScoringConfiguration;
  readonly MetricConfiguration?: EvaluationFormMetricConfiguration;
};

export const EvaluationFormItem: Codec<EvaluationFormItem> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationFormItem> =>
      Union(
        [
          Struct({
            Section: EvaluationFormSection,
          }).annotate({ title: "Section" }),
          Struct({
            Question: EvaluationFormQuestion,
          }).annotate({ title: "Question" }),
        ],
        {
          mode: "oneOf",
        },
      ).annotate({ identifier: "EvaluationFormItem" }),
  );

export type EvaluationFormItem =
  | {
      readonly Section: EvaluationFormSection;
    }
  | {
      readonly Question: EvaluationFormQuestion;
    };

export const EvaluationFormContent: Codec<EvaluationFormContent> =
  /* @__PURE__ */ suspend(
    (): Codec<EvaluationFormContent> =>
      Struct({
        EvaluationFormVersion: Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
        ),
        EvaluationFormId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(500),
        ),
        EvaluationFormArn: Schema_String,
        Title: Schema_String,
        Description: optionalKey(optionalRestJsonMember(Schema_String)),
        Items: Schema_Array(EvaluationFormItem),
        ScoringStrategy: optionalKey(
          optionalRestJsonMember(EvaluationFormScoringStrategy),
        ),
        AutoEvaluationConfiguration: optionalKey(
          optionalRestJsonMember(EvaluationFormAutoEvaluationConfiguration),
        ),
        TargetConfiguration: optionalKey(
          optionalRestJsonMember(EvaluationFormTargetConfiguration),
        ),
        LanguageConfiguration: optionalKey(
          optionalRestJsonMember(EvaluationFormLanguageConfiguration),
        ),
        ReviewConfiguration: optionalKey(
          optionalRestJsonMember(EvaluationReviewConfiguration),
        ),
        AIVersion: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
          ),
        ),
      }).annotate({ identifier: "EvaluationFormContent" }),
  );

export type EvaluationFormContent = {
  readonly EvaluationFormVersion: typeof Schema_Number.Type;
  readonly EvaluationFormId: typeof Schema_String.Type;
  readonly EvaluationFormArn: typeof Schema_String.Type;
  readonly Title: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly Items: ReadonlyArray<EvaluationFormItem>;
  readonly ScoringStrategy?: EvaluationFormScoringStrategy;
  readonly AutoEvaluationConfiguration?: EvaluationFormAutoEvaluationConfiguration;
  readonly TargetConfiguration?: EvaluationFormTargetConfiguration;
  readonly LanguageConfiguration?: EvaluationFormLanguageConfiguration;
  readonly ReviewConfiguration?: EvaluationReviewConfiguration;
  readonly AIVersion?: typeof Schema_String.Type;
};

export const EvaluationForm: Codec<EvaluationForm> = /* @__PURE__ */ suspend(
  (): Codec<EvaluationForm> =>
    Struct({
      EvaluationFormId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(500),
      ),
      EvaluationFormVersion: Schema_Number.annotate({ default: 0 }).check(
        Schema_isFinite(),
      ),
      Locked: Schema_Boolean.annotate({ default: false }),
      EvaluationFormArn: Schema_String,
      Title: Schema_String,
      Description: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: EvaluationFormVersionStatus,
      Items: Schema_Array(EvaluationFormItem),
      ScoringStrategy: optionalKey(
        optionalRestJsonMember(EvaluationFormScoringStrategy),
      ),
      CreatedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      CreatedBy: Schema_String,
      LastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      LastModifiedBy: Schema_String,
      AutoEvaluationConfiguration: optionalKey(
        optionalRestJsonMember(EvaluationFormAutoEvaluationConfiguration),
      ),
      ReviewConfiguration: optionalKey(
        optionalRestJsonMember(EvaluationReviewConfiguration),
      ),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
      TargetConfiguration: optionalKey(
        optionalRestJsonMember(EvaluationFormTargetConfiguration),
      ),
      LanguageConfiguration: optionalKey(
        optionalRestJsonMember(EvaluationFormLanguageConfiguration),
      ),
      LatestValidationStatus: optionalKey(
        optionalRestJsonMember(EvaluationFormValidationStatus),
      ),
      LastValidationTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      AIVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
    }).annotate({ identifier: "EvaluationForm" }),
);

export type EvaluationForm = {
  readonly EvaluationFormId: typeof Schema_String.Type;
  readonly EvaluationFormVersion: typeof Schema_Number.Type;
  readonly Locked: typeof Schema_Boolean.Type;
  readonly EvaluationFormArn: typeof Schema_String.Type;
  readonly Title: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly Status: EvaluationFormVersionStatus;
  readonly Items: ReadonlyArray<EvaluationFormItem>;
  readonly ScoringStrategy?: EvaluationFormScoringStrategy;
  readonly CreatedTime: typeof Schema_Number.Type;
  readonly CreatedBy: typeof Schema_String.Type;
  readonly LastModifiedTime: typeof Schema_Number.Type;
  readonly LastModifiedBy: typeof Schema_String.Type;
  readonly AutoEvaluationConfiguration?: EvaluationFormAutoEvaluationConfiguration;
  readonly ReviewConfiguration?: EvaluationReviewConfiguration;
  readonly Tags?: TagMap;
  readonly TargetConfiguration?: EvaluationFormTargetConfiguration;
  readonly LanguageConfiguration?: EvaluationFormLanguageConfiguration;
  readonly LatestValidationStatus?: EvaluationFormValidationStatus;
  readonly LastValidationTime?: typeof Schema_Number.Type;
  readonly AIVersion?: typeof Schema_String.Type;
};
