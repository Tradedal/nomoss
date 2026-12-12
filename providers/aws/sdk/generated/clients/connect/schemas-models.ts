// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { Function as Fn } from "effect";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  type Codec as Schema_Codec,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMaxProperties as Schema_isMaxProperties,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isMinProperties as Schema_isMinProperties,
  isPropertyNames as Schema_isPropertyNames,
  Json as Schema_Json,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  suspend as Schema_suspend,
  Union as Schema_Union,
} from "effect/Schema";
import {
  schemaPattern_2,
  schemaPattern_3,
  schemaPattern_4,
  schemaPattern_5,
  schemaPattern_7,
  schemaPattern_8,
  schemaPattern_9,
  schemaPattern_10,
  schemaPattern_11,
  schemaPattern_12,
  schemaPattern_13,
  schemaPattern_14,
  schemaPattern_15,
  schemaPattern_16,
  schemaPattern_18,
  schemaPattern_20,
  schemaPattern_22,
  schemaPattern_24,
  schemaPattern_25,
  schemaPattern_29,
  schemaPattern_30,
  schemaPattern_31,
  schemaPattern_32,
  schemaPattern_33,
  schemaPattern_34,
  schemaPattern_35,
  schemaPattern_36,
  schemaPattern_37,
  schemaPattern_38,
  schemaPattern_41,
  schemaPattern_42,
  schemaPattern_43,
  schemaPattern_45,
  schemaPattern_46,
  schemaPattern_47,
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
} from "./schemaPatterns.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);

export const LexBot = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(50),
    ),
    LexRegion: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(60),
    ),
  }).annotate({ identifier: "LexBot" }),
);

export type LexBot = typeof LexBot.Type;

export const LexV2Bot = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AliasArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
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
  Schema_Struct({
    EmailAddressId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(500),
    ),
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
    Schema_Struct({
      HoursOfOperationId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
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
  Schema_Struct({
    EmailAddressId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(500),
    ),
  }).annotate({ identifier: "EmailAddressConfig" }),
);

export type EmailAddressConfig = typeof EmailAddressConfig.Type;

export const SecurityProfileItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SecurityProfileItem" }),
);

export type SecurityProfileItem = typeof SecurityProfileItem.Type;

export const EntityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EntityType" }),
);

export type EntityType = typeof EntityType.Type;

export const UserProficiency = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AttributeName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    AttributeValue: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    Level: Schema_Number.annotate({ format: "float", default: 1 }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(5).annotate({
        expected: "a value less than or equal to 5",
      }),
    ),
  }).annotate({ identifier: "UserProficiency" }),
);

export type UserProficiency = typeof UserProficiency.Type;

export const SuccessfulBatchAssociationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ResourceArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "SuccessfulBatchAssociationSummary" }),
  );

export type SuccessfulBatchAssociationSummary =
  typeof SuccessfulBatchAssociationSummary.Type;

export const FailedBatchAssociationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ErrorCode: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_45)),
      ),
      ErrorMessage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
    }).annotate({ identifier: "FailedBatchAssociationSummary" }),
);

export type FailedBatchAssociationSummary =
  typeof FailedBatchAssociationSummary.Type;

export const AnalyticsDataAssociationResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DataSetId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
      TargetAccountId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      ResourceShareId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      ResourceShareArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      ResourceShareStatus: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }).annotate({ identifier: "AnalyticsDataAssociationResult" }),
);

export type AnalyticsDataAssociationResult =
  typeof AnalyticsDataAssociationResult.Type;

export const ErrorResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ErrorCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ErrorMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ErrorResult" }),
);

export type ErrorResult = typeof ErrorResult.Type;

export const AttachedFileError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ErrorCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ErrorMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    FileId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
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
  Schema_Struct({
    RequestIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(80),
        ),
      ),
    ),
    ContactId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
  }).annotate({ identifier: "SuccessfulRequest" }),
);

export type SuccessfulRequest = typeof SuccessfulRequest.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_42,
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
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(32767),
    ),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(32767)),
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
  Schema_Struct({
    UserId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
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
  Schema_Struct({
    message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
  }).annotate({ identifier: "ProblemDetail" }),
);

export type ProblemDetail = typeof ProblemDetail.Type;

export const ExternalInvocationConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Enabled: Schema_optionalKey(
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
  Schema_Struct({
    DataTable: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Attribute: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    PrimaryValues: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Value: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
    Schema_Struct({
      Enabled: Schema_Boolean.annotate({ default: false }),
    }).annotate({ identifier: "EvaluationFormAutoEvaluationConfiguration" }),
  );

export type EvaluationFormAutoEvaluationConfiguration =
  typeof EvaluationFormAutoEvaluationConfiguration.Type;

export const ExtractionDefinitionDisplay = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Label: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(25),
          ),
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
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(3000),
    ),
  ).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "NotificationContent",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type NotificationContent = typeof NotificationContent.Type;

export const ParticipantTokenCredentials = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ParticipantToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
          ),
        ),
      ),
      Expiry: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "ParticipantTokenCredentials" }),
);

export type ParticipantTokenCredentials =
  typeof ParticipantTokenCredentials.Type;

export const RehydrationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RehydrationType" }),
);

export type RehydrationType = typeof RehydrationType.Type;

export const PredefinedAttributeValues = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        StringList: Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(500)),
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
    Schema_Struct({
      EnableValueValidationOnAssociation: Schema_optionalKey(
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
  Schema_Struct({
    OutboundCallerIdName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    OutboundCallerIdNumberId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    OutboundFlowId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
  }).annotate({ identifier: "OutboundCallerConfig" }),
);

export type OutboundCallerConfig = typeof OutboundCallerConfig.Type;

export const OutboundEmailConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OutboundEmailAddressId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(500)),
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
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(4).annotate({
      expected: "a value with at most 4 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).annotate({
      identifier: "AllowedAccessControlTags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AllowedAccessControlTags = typeof AllowedAccessControlTags.Type;

export const TaskTemplateContactHooks = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WrapUpFlowId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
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
  Schema_Struct({
    FirstName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(255),
        ),
      ),
    ),
    LastName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(300),
        ),
      ),
    ),
    Email: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    SecondaryEmail: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    Mobile: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
  }).annotate({ identifier: "UserIdentityInfo" }),
);

export type UserIdentityInfo = typeof UserIdentityInfo.Type;

export const UserPhoneConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PhoneType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_suspend((): Schema_Codec<PhoneType> => PhoneType).annotate({
          default: "SOFT_PHONE",
        }),
      ),
    ),
    AutoAccept: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    AfterContactWorkTimeLimit: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    DeskPhoneNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_46),
      ),
    ),
    PersistentConnection: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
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
  Schema_Struct({
    Template: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Actions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_30,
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
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(250)),
      ),
    ),
    AllowedIps: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(50),
            schemaPattern_43,
          ),
        ),
      ),
    ),
    BlockedIps: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(50),
            schemaPattern_43,
          ),
        ),
      ),
    ),
    IsDefault: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    CreatedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastModifiedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastModifiedRegion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
    PeriodicSessionDuration: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(10).annotate({
            expected: "a value greater than or equal to 10",
          }),
          Schema_isLessThanOrEqualTo(60).annotate({
            expected: "a value less than or equal to 60",
          }),
        ),
      ),
    ),
    MaxSessionDuration: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(360).annotate({
            expected: "a value greater than or equal to 360",
          }),
          Schema_isLessThanOrEqualTo(720).annotate({
            expected: "a value less than or equal to 720",
          }),
        ),
      ),
    ),
    SessionInactivityDuration: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(15).annotate({
            expected: "a value greater than or equal to 15",
          }),
          Schema_isLessThanOrEqualTo(720).annotate({
            expected: "a value less than or equal to 720",
          }),
        ),
      ),
    ),
    SessionInactivityHandlingEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "AuthenticationProfile" }),
);

export type AuthenticationProfile = typeof AuthenticationProfile.Type;

export const ContactFlowAliasInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContactFlowId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(500)),
      ),
    ),
    ContactFlowArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    AliasId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(500)),
      ),
    ),
    Version: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LastModifiedRegion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
    LastModifiedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ContactFlowAliasInfo" }),
);

export type ContactFlowAliasInfo = typeof ContactFlowAliasInfo.Type;

export const ContactFlowModuleAliasInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContactFlowModuleId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(500)),
      ),
    ),
    ContactFlowModuleArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    AliasId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_8,
        ),
      ),
    ),
    Version: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_8,
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
          schemaPattern_7,
        ),
      ),
    ),
    LastModifiedRegion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
    LastModifiedTime: Schema_optionalKey(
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
    Schema_Struct({
      AttributeName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      AttributeValue: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
    }).annotate({ identifier: "UserProficiencyDisassociate" }),
);

export type UserProficiencyDisassociate =
  typeof UserProficiencyDisassociate.Type;

export const ContentDisposition = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContentDisposition" }),
);

export type ContentDisposition = typeof ContentDisposition.Type;

export const CreatedByInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        ConnectUserArn: Schema_String,
      }).annotate({ title: "ConnectUserArn" }),
      Schema_Struct({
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
  Schema_Struct({
    Url: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
    UrlExpiry: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
  Schema_Struct({
    AccessToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    AccessTokenExpiration: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    RefreshToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    RefreshTokenExpiration: Schema_optionalKey(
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
  Schema_Struct({
    TotalObservations: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ObservationsPassed: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ObservationsFailed: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ObservationSummary" }),
);

export type ObservationSummary = typeof ObservationSummary.Type;

export const AgentStatusType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AgentStatusType" }),
);

export type AgentStatusType = typeof AgentStatusType.Type;

export const AnalyticsDataSetsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataSetId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    DataSetName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AnalyticsDataSetsResult" }),
);

export type AnalyticsDataSetsResult = typeof AnalyticsDataSetsResult.Type;

export const AuthenticationProfileSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
          ),
        ),
      ),
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      IsDefault: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      LastModifiedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedRegion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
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
    Schema_Struct({
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(127),
      ),
      Id: Schema_String,
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "HoursOfOperationsIdentifier" }),
);

export type HoursOfOperationsIdentifier =
  typeof HoursOfOperationsIdentifier.Type;

export const ContactFlowAliasSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    AliasId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(500)),
      ),
    ),
    Version: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    AliasName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    AliasDescription: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LastModifiedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastModifiedRegion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
  }).annotate({ identifier: "ContactFlowAliasSummary" }),
);

export type ContactFlowAliasSummary = typeof ContactFlowAliasSummary.Type;

export const ContactFlowModuleAliasSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      AliasId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
      Version: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      AliasName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(127),
            schemaPattern_7,
          ),
        ),
      ),
      AliasDescription: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
            schemaPattern_7,
          ),
        ),
      ),
      LastModifiedTime: Schema_optionalKey(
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
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      VersionDescription: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
            schemaPattern_7,
          ),
        ),
      ),
      Version: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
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
  Schema_Struct({
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    VersionDescription: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    Version: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    LastModifiedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastModifiedRegion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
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
    Schema_Struct({
      AttributeName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(127),
        schemaPattern_10,
      ),
      Values: Schema_Array(Schema_String),
    }).annotate({ identifier: "PrimaryAttributeValueFilter" }),
);

export type PrimaryAttributeValueFilter =
  typeof PrimaryAttributeValueFilter.Type;

export const DataTableSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_10,
        ),
      ),
    ),
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LastModifiedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastModifiedRegion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
  }).annotate({ identifier: "DataTableSummary" }),
);

export type DataTableSummary = typeof DataTableSummary.Type;

export const ContactInteractionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContactInteractionType" }),
);

export type ContactInteractionType = typeof ContactInteractionType.Type;

export const EvaluationFormSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EvaluationFormId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(500),
    ),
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
    LastActivatedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastActivatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LatestVersion: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
    ),
    ActiveVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "EvaluationFormSummary" }),
);

export type EvaluationFormSummary = typeof EvaluationFormSummary.Type;

export const ExtractionDefinitionSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(200),
      ),
      ExtractionDefinitionId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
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
  Schema_Struct({
    Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LastModifiedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastModifiedRegion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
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
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
    LastModifiedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastModifiedRegion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
  }).annotate({ identifier: "PredefinedAttributeSummary" }),
);

export type PredefinedAttributeSummary = typeof PredefinedAttributeSummary.Type;

export const PromptSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    LastModifiedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastModifiedRegion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
  }).annotate({ identifier: "PromptSummary" }),
);

export type PromptSummary = typeof PromptSummary.Type;

export const EmailAddressSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(500)),
      ),
    ),
    Arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(500)),
      ),
    ),
    IsDefaultOutboundEmail: Schema_optionalKey(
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
  Schema_Struct({
    Arn: Schema_String,
    Id: Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(500)),
    Region: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(8),
          Schema_isMaxCodePoints(31),
          schemaPattern_9,
        ),
      ),
    ),
    ResourceType: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
    Operation: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    ReferenceCode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    Message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
  }).annotate({ identifier: "ReplicationFinding" }),
);

export type ReplicationFinding = typeof ReplicationFinding.Type;

export const ApproximateDriftedResourceCount = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Region: Schema_String.check(
        Schema_isMinCodePoints(8),
        Schema_isMaxCodePoints(31),
        schemaPattern_9,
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
  Schema_Struct({
    Region: Schema_String.check(
      Schema_isMinCodePoints(8),
      Schema_isMaxCodePoints(31),
      schemaPattern_9,
    ),
    Status: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
  }).annotate({ identifier: "ResourceReplicationStatus" }),
);

export type ResourceReplicationStatus = typeof ResourceReplicationStatus.Type;

export const RoutingProfileSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(127)),
      ),
    ),
    LastModifiedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastModifiedRegion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
  }).annotate({ identifier: "RoutingProfileSummary" }),
);

export type RoutingProfileSummary = typeof RoutingProfileSummary.Type;

export const EventSourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EventSourceName" }),
);

export type EventSourceName = typeof EventSourceName.Type;

export const SecurityKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AssociationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
    Key: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    CreationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "SecurityKey" }),
);

export type SecurityKey = typeof SecurityKey.Type;

export const TrafficDistributionGroupUserSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      UserId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "TrafficDistributionGroupUserSummary" }),
  );

export type TrafficDistributionGroupUserSummary =
  typeof TrafficDistributionGroupUserSummary.Type;

export const HierarchyGroupSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LastModifiedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastModifiedRegion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
  }).annotate({ identifier: "HierarchyGroupSummary" }),
);

export type HierarchyGroupSummary = typeof HierarchyGroupSummary.Type;

export const UserSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Username: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
    LastModifiedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastModifiedRegion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
  }).annotate({ identifier: "UserSummary" }),
);

export type UserSummary = typeof UserSummary.Type;

export const ViewType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ViewType" }),
);

export type ViewType = typeof ViewType.Type;

export const WorkspacePage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Page: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(25),
          schemaPattern_36,
        ),
      ),
    ),
    Slug: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(63),
          schemaPattern_37,
        ),
      ),
    ),
    InputData: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
  }).annotate({ identifier: "WorkspacePage" }),
);

export type WorkspacePage = typeof WorkspacePage.Type;

export const WorkspaceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_33,
        ),
      ),
    ),
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LastModifiedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastModifiedRegion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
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
  Schema_Struct({
    key: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_42,
        ),
      ),
    ),
    value: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
  }).annotate({ identifier: "TagSet" }),
);

export type TagSet = typeof TagSet.Type;

export const WorkspaceAssociationSearchSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      WorkspaceId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      WorkspaceArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ResourceId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      ResourceArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ResourceType: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      ResourceName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(127),
            schemaPattern_33,
          ),
        ),
      ),
    }).annotate({ identifier: "WorkspaceAssociationSearchSummary" }),
  );

export type WorkspaceAssociationSearchSummary =
  typeof WorkspaceAssociationSearchSummary.Type;

export const EmailAddressInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EmailAddress: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_12,
    ),
    DisplayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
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
  Schema_Struct({
    CampaignId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
    OutboundRequestId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
        ),
      ),
    ),
  }).annotate({ identifier: "SourceCampaign" }),
);

export type SourceCampaign = typeof SourceCampaign.Type;

export const WidgetDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WidgetId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(36),
    ),
    ProfileId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(32),
    ),
  }).annotate({ identifier: "WidgetDestination" }),
);

export type WidgetDestination = typeof WidgetDestination.Type;

export const AiAgentInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AiAgentId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(128),
      schemaPattern_49,
    ),
  }).annotate({ identifier: "AiAgentInput" }),
);

export type AiAgentInput = typeof AiAgentInput.Type;

export const ParticipantDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DisplayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
  }).annotate({ identifier: "ParticipantDetails" }),
);

export type ParticipantDetails = typeof ParticipantDetails.Type;

export const ChatMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContentType: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    Content: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(16384),
    ),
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
  Schema_Struct({
    StreamingEndpointArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(350),
    ),
  }).annotate({ identifier: "ChatStreamingConfiguration" }),
);

export type ChatStreamingConfiguration = typeof ChatStreamingConfiguration.Type;

export const ConnectionCredentials = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConnectionToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1000),
        ),
      ),
    ),
    Expiry: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ConnectionCredentials" }),
);

export type ConnectionCredentials = typeof ConnectionCredentials.Type;

export const Websocket = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Url: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
    ConnectionExpiry: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Websocket" }),
);

export type Websocket = typeof Websocket.Type;

export const AnalyticsMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AnalyticsMode" }),
);

export type AnalyticsMode = typeof AnalyticsMode.Type;

export const AutoEvaluationConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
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
  Schema_Struct({
    FileName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_38,
    ),
    S3Url: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2000),
    ),
  }).annotate({ identifier: "EmailAttachment" }),
);

export type EmailAttachment = typeof EmailAttachment.Type;

export const AnswerMachineDetectionConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EnableAnswerMachineDetection: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      AwaitAnswerMachinePrompt: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }).annotate({ identifier: "AnswerMachineDetectionConfig" }),
);

export type AnswerMachineDetectionConfig =
  typeof AnswerMachineDetectionConfig.Type;

export const TaskAttachment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FileName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_38,
    ),
    S3Url: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2000),
    ),
  }).annotate({ identifier: "TaskAttachment" }),
);

export type TaskAttachment = typeof TaskAttachment.Type;

export const DisconnectReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Code: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DisconnectReason" }),
);

export type DisconnectReason = typeof DisconnectReason.Type;

export const EvaluatorUserUnion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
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
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(6).annotate({
      expected: "a value with at most 6 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_41,
      ),
    ).annotate({
      identifier: "ContactTagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ContactTagMap = typeof ContactTagMap.Type;

export const QueueInfoInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "QueueInfoInput" }),
);

export type QueueInfoInput = typeof QueueInfoInput.Type;

export const ContactFlowState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContactFlowState" }),
);

export type ContactFlowState = typeof ContactFlowState.Type;

export const PrimaryValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AttributeName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(127),
      schemaPattern_10,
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
  Schema_Struct({
    StreamArn: Schema_String,
  }).annotate({ identifier: "KinesisStreamConfig" }),
);

export type KinesisStreamConfig = typeof KinesisStreamConfig.Type;

export const KinesisFirehoseConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FirehoseArn: Schema_String,
  }).annotate({ identifier: "KinesisFirehoseConfig" }),
);

export type KinesisFirehoseConfig = typeof KinesisFirehoseConfig.Type;

export const PrimaryValueResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AttributeName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_10,
        ),
      ),
    ),
    AttributeId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    Value: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "PrimaryValueResponse" }),
);

export type PrimaryValueResponse = typeof PrimaryValueResponse.Type;

export const Campaign = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CampaignId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
  }).annotate({ identifier: "Campaign" }),
);

export type Campaign = typeof Campaign.Type;

export const FailureReasonCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FailureReasonCode" }),
);

export type FailureReasonCode = typeof FailureReasonCode.Type;

export const ValidationEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Strict: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    Values: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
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

export const EvaluationFormLanguageCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EvaluationFormLanguageCode" }),
);

export type EvaluationFormLanguageCode = typeof EvaluationFormLanguageCode.Type;

export const HoursOfOperationDays = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HoursOfOperationDays" }),
);

export type HoursOfOperationDays = typeof HoursOfOperationDays.Type;

export const HoursOfOperationTimeSlice = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Hours: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(23).annotate({
        expected: "a value less than or equal to 23",
      }),
    ),
    Minutes: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(59).annotate({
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
  Schema_Struct({
    Hours: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(23).annotate({
        expected: "a value less than or equal to 23",
      }),
    ),
    Minutes: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(59).annotate({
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
  Schema_Struct({
    UserId: Schema_String,
    ContactFlowId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(500),
    ),
  }).annotate({ identifier: "UserQuickConnectConfig" }),
);

export type UserQuickConnectConfig = typeof UserQuickConnectConfig.Type;

export const QueueQuickConnectConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QueueId: Schema_String,
    ContactFlowId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(500),
    ),
  }).annotate({ identifier: "QueueQuickConnectConfig" }),
);

export type QueueQuickConnectConfig = typeof QueueQuickConnectConfig.Type;

export const PhoneNumberQuickConnectConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PhoneNumber: Schema_String.check(schemaPattern_2),
    }).annotate({ identifier: "PhoneNumberQuickConnectConfig" }),
);

export type PhoneNumberQuickConnectConfig =
  typeof PhoneNumberQuickConnectConfig.Type;

export const FlowQuickConnectConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContactFlowId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(500),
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
    Schema_Struct({
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
    }).annotate({ identifier: "EventBridgeActionDefinition" }),
);

export type EventBridgeActionDefinition =
  typeof EventBridgeActionDefinition.Type;

export const AssignContactCategoryActionDefinition =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Schema_Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "AssignContactCategoryActionDefinition" }),
  );

export type AssignContactCategoryActionDefinition =
  typeof AssignContactCategoryActionDefinition.Type;

export const EndAssociatedTasksActionDefinition =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Schema_Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "EndAssociatedTasksActionDefinition" }),
  );

export type EndAssociatedTasksActionDefinition =
  typeof EndAssociatedTasksActionDefinition.Type;

export const SubmitAutoEvaluationActionDefinition =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EvaluationFormId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
    }).annotate({ identifier: "SubmitAutoEvaluationActionDefinition" }),
  );

export type SubmitAutoEvaluationActionDefinition =
  typeof SubmitAutoEvaluationActionDefinition.Type;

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
    Schema_Struct({
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
          ),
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
    Schema_Struct({
      SourcePhoneNumber: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      DestinationPhoneNumber: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      FlowId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
    }).annotate({ identifier: "VoiceCallEntryPointParameters" }),
);

export type VoiceCallEntryPointParameters =
  typeof VoiceCallEntryPointParameters.Type;

export const ChatEntryPointParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FlowId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
  }).annotate({ identifier: "ChatEntryPointParameters" }),
);

export type ChatEntryPointParameters = typeof ChatEntryPointParameters.Type;

export const PhoneType: Schema_Codec<PhoneType> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "PhoneType" }),
  );

export type PhoneType = typeof Schema_String.Type;

export const AfterContactWorkConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AfterContactWorkTimeLimit: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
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
  Schema_Struct({
    InputSchema: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    Template: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Actions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_30,
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "ViewContent" }),
);

export type ViewContent = typeof ViewContent.Type;

export const QueueInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    EnqueueTimestamp: Schema_optionalKey(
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
  Schema_Struct({
    GreetingStartTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    GreetingEndTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "CustomerVoiceActivity" }),
);

export type CustomerVoiceActivity = typeof CustomerVoiceActivity.Type;

export const DisconnectDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PotentialDisconnectIssue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
        ),
      ),
    ),
  }).annotate({ identifier: "DisconnectDetails" }),
);

export type DisconnectDetails = typeof DisconnectDetails.Type;

export const TaskTemplateInfoV2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
  }).annotate({ identifier: "TaskTemplateInfoV2" }),
);

export type TaskTemplateInfoV2 = typeof TaskTemplateInfoV2.Type;

export const ContactDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }).annotate({ identifier: "ContactDetails" }),
);

export type ContactDetails = typeof ContactDetails.Type;

export const GlobalResiliencyMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ActiveRegion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    OriginRegion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    TrafficDistributionGroupId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_51)),
    ),
  }).annotate({ identifier: "GlobalResiliencyMetadata" }),
);

export type GlobalResiliencyMetadata = typeof GlobalResiliencyMetadata.Type;

export const EvaluationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EvaluationStatus" }),
);

export type EvaluationStatus = typeof EvaluationStatus.Type;

export const EvaluationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EvaluationType" }),
);

export type EvaluationType = typeof EvaluationType.Type;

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
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
    Schema_Struct({
      EnableValueValidationOnAssociation: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      IsReadOnly: Schema_optionalKey(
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
  Schema_Struct({
    Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LastModifiedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastModifiedRegion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
  }).annotate({ identifier: "HierarchyLevel" }),
);

export type HierarchyLevel = typeof HierarchyLevel.Type;

export const ContactMetricName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContactMetricName" }),
);

export type ContactMetricName = typeof ContactMetricName.Type;

export const ContactMetricValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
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
  Schema_Struct({
    Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "UserReference" }),
);

export type UserReference = typeof UserReference.Type;

export const RoutingProfileReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "RoutingProfileReference" }),
);

export type RoutingProfileReference = typeof RoutingProfileReference.Type;

export const AgentStatusReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StatusStartTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    StatusArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    StatusName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(127)),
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
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  ).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "ChannelToCountMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ChannelToCountMap = typeof ChannelToCountMap.Type;

export const EvaluationFormValidationFindingItem =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RefId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Property: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
  Schema_Struct({
    Comparison: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(250)),
      ),
    ),
    ThresholdValue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ThresholdV2" }),
);

export type ThresholdV2 = typeof ThresholdV2.Type;

export const MetricFilterV2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MetricFilterKey: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MetricFilterValues: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    Negate: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "MetricFilterV2" }),
);

export type MetricFilterV2 = typeof MetricFilterV2.Type;

export const DimensionsV2Map = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "DimensionsV2Map",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type DimensionsV2Map = typeof DimensionsV2Map.Type;

export const Distribution = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Region: Schema_String.check(
      Schema_isMinCodePoints(8),
      Schema_isMaxCodePoints(31),
      schemaPattern_9,
    ),
    Percentage: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
  }).annotate({ identifier: "Distribution" }),
);

export type Distribution = typeof Distribution.Type;

export const SignInDistribution = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Region: Schema_String.check(
      Schema_isMinCodePoints(8),
      Schema_isMaxCodePoints(31),
      schemaPattern_9,
    ),
    Enabled: Schema_Boolean.annotate({ default: false }),
  }).annotate({ identifier: "SignInDistribution" }),
);

export type SignInDistribution = typeof SignInDistribution.Type;

export const AutoEvaluationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AutoEvaluationStatus" }),
);

export type AutoEvaluationStatus = typeof AutoEvaluationStatus.Type;

export const EvaluationAcknowledgementSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AcknowledgedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      AcknowledgedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      AcknowledgerComment: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(3072),
          ),
        ),
      ),
    }).annotate({ identifier: "EvaluationAcknowledgementSummary" }),
  );

export type EvaluationAcknowledgementSummary =
  typeof EvaluationAcknowledgementSummary.Type;

export const UrlReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    Value: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
  }).annotate({ identifier: "UrlReference" }),
);

export type UrlReference = typeof UrlReference.Type;

export const EmailMessageReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    Arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(256),
          schemaPattern_50,
        ),
      ),
    ),
  }).annotate({ identifier: "EmailMessageReference" }),
);

export type EmailMessageReference = typeof EmailMessageReference.Type;

export const StringReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    Value: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
  }).annotate({ identifier: "StringReference" }),
);

export type StringReference = typeof StringReference.Type;

export const NumberReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    Value: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
  }).annotate({ identifier: "NumberReference" }),
);

export type NumberReference = typeof NumberReference.Type;

export const DateReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    Value: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
  }).annotate({ identifier: "DateReference" }),
);

export type DateReference = typeof DateReference.Type;

export const EmailReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    Value: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
  }).annotate({ identifier: "EmailReference" }),
);

export type EmailReference = typeof EmailReference.Type;

export const ExecutionRecordStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExecutionRecordStatus" }),
);

export type ExecutionRecordStatus = typeof ExecutionRecordStatus.Type;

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
  Schema_Struct({
    L1Ids: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    L2Ids: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    L3Ids: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    L4Ids: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    L5Ids: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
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
    Schema_Struct({
      Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      EnqueueTimestamp: Schema_optionalKey(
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
    Schema_Struct({
      Id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      ConnectedToAgentTimestamp: Schema_optionalKey(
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
  Schema_Struct({
    FirstName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(255),
        ),
      ),
    ),
    LastName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(300),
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
  Schema_Struct({
    Subject: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(998),
    ),
    Body: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(5242880),
    ),
    ContentType: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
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
    Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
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
  Schema_Struct({
    LanguageLocale: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "LanguageConfiguration" }),
);

export type LanguageConfiguration = typeof LanguageConfiguration.Type;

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
  Schema_Struct({
    AttendeeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    JoinToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "Attendee" }),
);

export type Attendee = typeof Attendee.Type;

export const EvaluationNote = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Value: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(3072),
        ),
      ),
    ),
  }).annotate({ identifier: "EvaluationNote" }),
);

export type EvaluationNote = typeof EvaluationNote.Type;

export const AllowedExtension = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Extension: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(10),
      schemaPattern_53,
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
  Schema_Struct({
    Body: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(5242880),
    ),
    ContentType: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
  }).annotate({ identifier: "UpdateOutboundRawMessage" }),
);

export type UpdateOutboundRawMessage = typeof UpdateOutboundRawMessage.Type;

export const HierarchyLevelUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String,
  }).annotate({ identifier: "HierarchyLevelUpdate" }),
);

export type HierarchyLevelUpdate = typeof HierarchyLevelUpdate.Type;

export const ReferenceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReferenceStatus" }),
);

export type ReferenceStatus = typeof ReferenceStatus.Type;

export const SegmentAttributeValueMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_suspend(
      (): Schema_Codec<SegmentAttributeValue> => SegmentAttributeValue,
    ),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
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
    Schema_Struct({
      UserId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(500),
          ),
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
    Schema_Struct({
      Identifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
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

export const DeviceInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PlatformName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
        ),
      ),
    ),
    PlatformVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
        ),
      ),
    ),
    OperatingSystem: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
        ),
      ),
    ),
  }).annotate({ identifier: "DeviceInfo" }),
);

export type DeviceInfo = typeof DeviceInfo.Type;

export const ChatContactMetrics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MultiParty: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    TotalMessages: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    TotalBotMessages: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    TotalBotMessageLengthInChars: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ConversationCloseTimeInMillis: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    ConversationTurnCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    AgentFirstResponseTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    AgentFirstResponseTimeInMillis: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "ChatContactMetrics" }),
);

export type ChatContactMetrics = typeof ChatContactMetrics.Type;

export const EmailRecipient = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Address: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    DisplayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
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
  Schema_Struct({
    AcknowledgedTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    AcknowledgedBy: Schema_String,
    AcknowledgerComment: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(3072),
        ),
      ),
    ),
  }).annotate({ identifier: "EvaluationAcknowledgement" }),
);

export type EvaluationAcknowledgement = typeof EvaluationAcknowledgement.Type;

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
  Schema_Struct({
    Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "QueueReference" }),
);

export type QueueReference = typeof QueueReference.Type;

export const AgentStatusIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AgentStatusIdentifier" }),
);

export type AgentStatusIdentifier = typeof AgentStatusIdentifier.Type;

export const ContactState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContactState" }),
);

export type ContactState = typeof ContactState.Type;

export const HierarchyGroupSummaryReference = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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

export const ContactParticipantRole = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContactParticipantRole" }),
);

export type ContactParticipantRole = typeof ContactParticipantRole.Type;

export const EvaluationFormAIVersionStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "EvaluationFormAIVersionStatus" }),
);

export type EvaluationFormAIVersionStatus =
  typeof EvaluationFormAIVersionStatus.Type;

export const TagCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TagKey: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    TagValue: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "TagCondition" }),
);

export type TagCondition = typeof TagCondition.Type;

export const RealTimeContactAnalysisTimeData = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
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

export const NumberComparisonType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NumberComparisonType" }),
);

export type NumberComparisonType = typeof NumberComparisonType.Type;

export const BooleanComparisonType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BooleanComparisonType" }),
);

export type BooleanComparisonType = typeof BooleanComparisonType.Type;

export const DateTimeComparisonType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DateTimeComparisonType" }),
);

export type DateTimeComparisonType = typeof DateTimeComparisonType.Type;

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
    Schema_Struct({
      Key: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      Values: Schema_Array(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(100),
        ),
      ).check(Schema_isMinLength(0), Schema_isMaxLength(20)),
    }).annotate({ identifier: "SearchableContactAttributesCriteria" }),
  );

export type SearchableContactAttributesCriteria =
  typeof SearchableContactAttributesCriteria.Type;

export const SearchableSegmentAttributesCriteria =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Key: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
      ),
      Values: Schema_Array(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
        ),
      )
        .annotate({ format: "password" })
        .check(Schema_isMinLength(1), Schema_isMaxLength(20)),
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
    Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(20000)),
  ).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "EmailHeaders",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EmailHeaders = typeof EmailHeaders.Type;

export const MediaPlacement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AudioHostUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
    AudioFallbackUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
    SignalingUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
    TurnControlUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
    EventIngestionUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
  }).annotate({ identifier: "MediaPlacement" }),
);

export type MediaPlacement = typeof MediaPlacement.Type;

export const EvaluationAnswerData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        StringValue: Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(300),
        ),
      }).annotate({ title: "StringValue" }),
      Schema_Struct({
        NumericValue: Schema_Number.annotate({
          format: "double",
          default: 0,
        }).check(Schema_isFinite()),
      }).annotate({ title: "NumericValue" }),
      Schema_Struct({
        StringValues: Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(300),
          ),
        ),
      }).annotate({ title: "StringValues" }),
      Schema_Struct({
        DateTimeValue: Schema_String,
      }).annotate({ title: "DateTimeValue" }),
      Schema_Struct({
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
    Schema_Struct({
      DurationInSeconds: Schema_optionalKey(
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
    Schema_Struct({
      MaxPointValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      MinPointValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      IsBonus: Schema_optionalKey(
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
    Schema_isPropertyNames(Schema_String).annotate({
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

export const PaletteHeader = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Background: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_33,
        ),
      ),
    ),
    Text: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_33,
        ),
      ),
    ),
    TextHover: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_33,
        ),
      ),
    ),
    InvertActionsColors: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "PaletteHeader" }),
);

export type PaletteHeader = typeof PaletteHeader.Type;

export const PaletteNavigation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Background: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_33,
        ),
      ),
    ),
    TextBackgroundHover: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_33,
        ),
      ),
    ),
    TextBackgroundActive: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_33,
        ),
      ),
    ),
    Text: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_33,
        ),
      ),
    ),
    TextHover: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_33,
        ),
      ),
    ),
    TextActive: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_33,
        ),
      ),
    ),
    InvertActionsColors: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "PaletteNavigation" }),
);

export type PaletteNavigation = typeof PaletteNavigation.Type;

export const PaletteCanvas = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContainerBackground: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_33,
        ),
      ),
    ),
    PageBackground: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_33,
        ),
      ),
    ),
    ActiveBackground: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_33,
        ),
      ),
    ),
  }).annotate({ identifier: "PaletteCanvas" }),
);

export type PaletteCanvas = typeof PaletteCanvas.Type;

export const PalettePrimary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Default: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_33,
        ),
      ),
    ),
    Active: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_33,
        ),
      ),
    ),
    ContrastText: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_33,
        ),
      ),
    ),
  }).annotate({ identifier: "PalettePrimary" }),
);

export type PalettePrimary = typeof PalettePrimary.Type;

export const ImagesLogo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Default: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(254),
          schemaPattern_33,
        ),
      ),
    ),
    Favicon: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(254),
          schemaPattern_33,
        ),
      ),
    ),
  }).annotate({ identifier: "ImagesLogo" }),
);

export type ImagesLogo = typeof ImagesLogo.Type;

export const AgentHierarchyGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AgentHierarchyGroup" }),
);

export type AgentHierarchyGroup = typeof AgentHierarchyGroup.Type;

export const ParticipantState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ParticipantState" }),
);

export type ParticipantState = typeof ParticipantState.Type;

export const Expiry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DurationInSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ExpiryTimestamp: Schema_optionalKey(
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
  Schema_Struct({
    QualityScore: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
    PotentialQualityIssues: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(3)),
      ),
    ),
  }).annotate({ identifier: "AudioQualityMetricsInfo" }),
);

export type AudioQualityMetricsInfo = typeof AudioQualityMetricsInfo.Type;

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Status" }),
);

export type Status = typeof Status.Type;

export const EvaluationReviewRequestComment = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Comment: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
      CreatedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      CreatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "EvaluationReviewRequestComment" }),
);

export type EvaluationReviewRequestComment =
  typeof EvaluationReviewRequestComment.Type;

export const RealTimeContactAnalysisCharacterInterval =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      BeginOffsetChar: Schema_Number.annotate({ default: 0 }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      EndOffsetChar: Schema_Number.annotate({ default: 0 }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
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
    Schema_Struct({
      StringValue: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
    Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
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

export const EvaluationFormItemEnablementOperator =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "EvaluationFormItemEnablementOperator",
    }),
  );

export type EvaluationFormItemEnablementOperator =
  typeof EvaluationFormItemEnablementOperator.Type;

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
    Schema_Json.annotate({ expected: "JSON value" }),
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
  Schema_Struct({
    DurationInSeconds: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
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
  Schema_Struct({
    MinProficiencyLevel: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(5).annotate({
            expected: "a value less than or equal to 5",
          }),
        ),
      ),
    ),
    MaxProficiencyLevel: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(5).annotate({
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
  Schema_Struct({
    TargetSection: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AutomaticFailConfiguration" }),
);

export type AutomaticFailConfiguration = typeof AutomaticFailConfiguration.Type;

export const QuestionOptionPointsConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PointValue: Schema_Number.annotate({ default: 0 }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
      IsBonus: Schema_optionalKey(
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
  Schema_Struct({
    AgentIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "AgentsCriteria" }),
);

export type AgentsCriteria = typeof AgentsCriteria.Type;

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

export const EvaluationFormItemSourceValuesComparator =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "EvaluationFormItemSourceValuesComparator",
    }),
  );

export type EvaluationFormItemSourceValuesComparator =
  typeof EvaluationFormItemSourceValuesComparator.Type;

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

export const EvaluationFormItemEnablementSourceType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "EvaluationFormItemEnablementSourceType",
    }),
  );

export type EvaluationFormItemEnablementSourceType =
  typeof EvaluationFormItemEnablementSourceType.Type;

export const EvaluationFormItemEnablementSourceValueType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "EvaluationFormItemEnablementSourceValueType",
    }),
  );

export type EvaluationFormItemEnablementSourceValueType =
  typeof EvaluationFormItemEnablementSourceValueType.Type;

export const EvaluationSuggestedAnswerTranscriptMillisecondOffsets =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      BeginOffsetMillis: Schema_Number.annotate({ default: 0 }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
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

export const LexBotConfig: Schema_Codec<LexBotConfig> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<LexBotConfig> =>
      Schema_Struct({
        LexBot: Schema_optionalKey(optionalRestJsonMember(LexBot)),
        LexV2Bot: Schema_optionalKey(optionalRestJsonMember(LexV2Bot)),
      }).annotate({ identifier: "LexBotConfig" }),
  );

export type LexBotConfig = {
  readonly LexBot?: LexBot;
  readonly LexV2Bot?: LexV2Bot;
};

export const DefaultVocabulary: Schema_Codec<DefaultVocabulary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DefaultVocabulary> =>
      Schema_Struct({
        InstanceId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
        ),
        LanguageCode: VocabularyLanguageCode,
        VocabularyId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(500),
        ),
        VocabularyName: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(140),
          schemaPattern_20,
        ),
      }).annotate({ identifier: "DefaultVocabulary" }),
  );

export type DefaultVocabulary = {
  readonly InstanceId: typeof Schema_String.Type;
  readonly LanguageCode: VocabularyLanguageCode;
  readonly VocabularyId: typeof Schema_String.Type;
  readonly VocabularyName: typeof Schema_String.Type;
};

export const EmailAddressMetadata: Schema_Codec<EmailAddressMetadata> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EmailAddressMetadata> =>
      Schema_Struct({
        EmailAddressId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(500),
            ),
          ),
        ),
        EmailAddressArn: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(500),
            ),
          ),
        ),
        EmailAddress: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }).check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(255),
              schemaPattern_12,
            ),
          ),
        ),
        Description: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }).check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(4096),
            ),
          ),
        ),
        DisplayName: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }).check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        AliasConfigurations: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AliasConfiguration).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(1),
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

export const FlowAssociationSummary: Schema_Codec<FlowAssociationSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FlowAssociationSummary> =>
      Schema_Struct({
        ResourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        FlowId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        ResourceType: Schema_optionalKey(
          optionalRestJsonMember(ListFlowAssociationResourceType),
        ),
      }).annotate({ identifier: "FlowAssociationSummary" }),
  );

export type FlowAssociationSummary = {
  readonly ResourceId?: typeof Schema_String.Type;
  readonly FlowId?: typeof Schema_String.Type;
  readonly ResourceType?: ListFlowAssociationResourceType;
};

export const Prompt: Schema_Codec<Prompt> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Prompt> =>
    Schema_Struct({
      PromptARN: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      PromptId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(127),
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(250),
          ),
        ),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      LastModifiedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedRegion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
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

export const AuthScope: Schema_Codec<AuthScope> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AuthScope> =>
      Schema_Struct({
        SecurityProfileIds: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(10),
            ),
          ),
        ),
        EntityType: AuthCodeEntityType,
        EntityId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(256),
              schemaPattern_4,
            ),
          ),
        ),
        DomainName: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(64),
              schemaPattern_24,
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

export const TemplateAttributes: Schema_Codec<TemplateAttributes> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TemplateAttributes> =>
      Schema_Struct({
        CustomAttributes: Schema_optionalKey(
          optionalRestJsonMember(Attributes),
        ),
        CustomerProfileAttributes: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
      }).annotate({ identifier: "TemplateAttributes" }),
  );

export type TemplateAttributes = {
  readonly CustomAttributes?: Attributes;
  readonly CustomerProfileAttributes?: typeof Schema_String.Type;
};

export const AutoAcceptConfig: Schema_Codec<AutoAcceptConfig> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AutoAcceptConfig> =>
      Schema_Struct({
        Channel: Channel,
        AutoAccept: Schema_Boolean.annotate({ default: false }),
        AgentFirstCallbackAutoAccept: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
      }).annotate({ identifier: "AutoAcceptConfig" }),
  );

export type AutoAcceptConfig = {
  readonly Channel: Channel;
  readonly AutoAccept: typeof Schema_Boolean.Type;
  readonly AgentFirstCallbackAutoAccept?: typeof Schema_Boolean.Type;
};

export const PersistentConnectionConfig: Schema_Codec<PersistentConnectionConfig> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PersistentConnectionConfig> =>
      Schema_Struct({
        Channel: Channel,
        PersistentConnection: Schema_Boolean,
      }).annotate({ identifier: "PersistentConnectionConfig" }),
  );

export type PersistentConnectionConfig = {
  readonly Channel: Channel;
  readonly PersistentConnection: typeof Schema_Boolean.Type;
};

export const RoutingProfileQueueReference: Schema_Codec<RoutingProfileQueueReference> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RoutingProfileQueueReference> =>
      Schema_Struct({
        QueueId: Schema_String,
        Channel: Channel,
      }).annotate({ identifier: "RoutingProfileQueueReference" }),
  );

export type RoutingProfileQueueReference = {
  readonly QueueId: typeof Schema_String.Type;
  readonly Channel: Channel;
};

export const Filters: Schema_Codec<Filters> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Filters> =>
    Schema_Struct({
      Queues: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      Channels: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Channel).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(4),
          ),
        ),
      ),
      RoutingProfiles: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      RoutingStepExpressions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(3000),
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
        ),
      ),
      AgentStatuses: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      Subtypes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(100),
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(10)),
        ),
      ),
      ValidationTestTypes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(10),
          ),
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

export const RoutingProfileManualAssignmentQueueConfigSummary: Schema_Codec<RoutingProfileManualAssignmentQueueConfigSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RoutingProfileManualAssignmentQueueConfigSummary> =>
      Schema_Struct({
        QueueId: Schema_String,
        QueueArn: Schema_String,
        QueueName: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
        ),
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

export const RoutingProfileQueueConfigSummary: Schema_Codec<RoutingProfileQueueConfigSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RoutingProfileQueueConfigSummary> =>
      Schema_Struct({
        QueueId: Schema_String,
        QueueArn: Schema_String,
        QueueName: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
        ),
        Priority: Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(99).annotate({
            expected: "a value less than or equal to 99",
          }),
        ),
        Delay: Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(9999).annotate({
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

export const AssociatedContactSummary: Schema_Codec<AssociatedContactSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AssociatedContactSummary> =>
      Schema_Struct({
        ContactId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        ContactArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        InitiationTimestamp: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        DisconnectTimestamp: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        InitialContactId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        PreviousContactId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        RelatedContactId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        InitiationMethod: Schema_optionalKey(
          optionalRestJsonMember(ContactInitiationMethod),
        ),
        Channel: Schema_optionalKey(optionalRestJsonMember(Channel)),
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

export const ContactFlowTypeCondition: Schema_Codec<ContactFlowTypeCondition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ContactFlowTypeCondition> =>
      Schema_Struct({
        ContactFlowType: Schema_optionalKey(
          optionalRestJsonMember(ContactFlowType),
        ),
      }).annotate({ identifier: "ContactFlowTypeCondition" }),
  );

export type ContactFlowTypeCondition = {
  readonly ContactFlowType?: ContactFlowType;
};

export const DataTable: Schema_Codec<DataTable> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataTable> =>
      Schema_Struct({
        Name: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_10,
        ),
        Id: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
        ),
        Arn: Schema_String,
        TimeZone: Schema_String,
        Description: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(250),
              schemaPattern_11,
            ),
          ),
        ),
        ValueLockLevel: Schema_optionalKey(
          optionalRestJsonMember(DataTableLockLevel),
        ),
        LockVersion: Schema_optionalKey(
          optionalRestJsonMember(DataTableLockVersion),
        ),
        Version: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(128),
            ),
          ),
        ),
        VersionDescription: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(250),
              schemaPattern_11,
            ),
          ),
        ),
        Status: Schema_optionalKey(optionalRestJsonMember(DataTableStatus)),
        CreatedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        LastModifiedRegion: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
        ),
        Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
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

export const IntegrationAssociationSummary: Schema_Codec<IntegrationAssociationSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<IntegrationAssociationSummary> =>
      Schema_Struct({
        IntegrationAssociationId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(200),
            ),
          ),
        ),
        IntegrationAssociationArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        InstanceId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(100),
            ),
          ),
        ),
        IntegrationType: Schema_optionalKey(
          optionalRestJsonMember(IntegrationType),
        ),
        IntegrationArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        SourceApplicationUrl: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(2000),
            ),
          ),
        ),
        SourceApplicationName: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(100),
              schemaPattern_18,
            ),
          ),
        ),
        SourceType: Schema_optionalKey(optionalRestJsonMember(SourceType)),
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
};

export const PersistentChat: Schema_Codec<PersistentChat> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PersistentChat> =>
      Schema_Struct({
        RehydrationType: Schema_optionalKey(
          optionalRestJsonMember(RehydrationType),
        ),
        SourceContactId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
      }).annotate({ identifier: "PersistentChat" }),
  );

export type PersistentChat = {
  readonly RehydrationType?: RehydrationType;
  readonly SourceContactId?: typeof Schema_String.Type;
};

export const TaskTemplateMetadata: Schema_Codec<TaskTemplateMetadata> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TaskTemplateMetadata> =>
      Schema_Struct({
        Id: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(500),
            ),
          ),
        ),
        Arn: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(500),
            ),
          ),
        ),
        Name: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(100),
            ),
          ),
        ),
        Description: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(255),
            ),
          ),
        ),
        Status: Schema_optionalKey(optionalRestJsonMember(TaskTemplateStatus)),
        LastModifiedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        CreatedTime: Schema_optionalKey(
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

export const TestCaseSummary: Schema_Codec<TestCaseSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TestCaseSummary> =>
      Schema_Struct({
        Id: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(500),
            ),
          ),
        ),
        Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Name: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
        ),
        Status: Schema_optionalKey(optionalRestJsonMember(TestCaseStatus)),
        LastModifiedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LastModifiedRegion: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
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

export const UseCase: Schema_Codec<UseCase> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<UseCase> =>
    Schema_Struct({
      UseCaseId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
          ),
        ),
      ),
      UseCaseArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      UseCaseType: Schema_optionalKey(optionalRestJsonMember(UseCaseType)),
    }).annotate({ identifier: "UseCase" }),
);

export type UseCase = {
  readonly UseCaseId?: typeof Schema_String.Type;
  readonly UseCaseArn?: typeof Schema_String.Type;
  readonly UseCaseType?: UseCaseType;
};

export const Vocabulary: Schema_Codec<Vocabulary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<Vocabulary> =>
      Schema_Struct({
        Name: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(140),
          schemaPattern_20,
        ),
        Id: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(500),
        ),
        Arn: Schema_String,
        LanguageCode: VocabularyLanguageCode,
        State: VocabularyState,
        LastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        FailureReason: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        Content: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(60000),
            ),
          ),
        ),
        Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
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

export const VocabularySummary: Schema_Codec<VocabularySummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<VocabularySummary> =>
      Schema_Struct({
        Name: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(140),
          schemaPattern_20,
        ),
        Id: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(500),
        ),
        Arn: Schema_String,
        LanguageCode: VocabularyLanguageCode,
        State: VocabularyState,
        LastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        FailureReason: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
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

export const MediaItem: Schema_Codec<MediaItem> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<MediaItem> =>
      Schema_Struct({
        Type: Schema_optionalKey(optionalRestJsonMember(MediaType)),
        Source: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(533333),
              schemaPattern_33,
            ),
          ),
        ),
      }).annotate({ identifier: "MediaItem" }),
  );

export type MediaItem = {
  readonly Type?: MediaType;
  readonly Source?: typeof Schema_String.Type;
};

export const Attribute: Schema_Codec<Attribute> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<Attribute> =>
      Schema_Struct({
        AttributeType: Schema_optionalKey(
          optionalRestJsonMember(InstanceAttributeType),
        ),
        Value: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(100),
            ),
          ),
        ),
      }).annotate({ identifier: "Attribute" }),
  );

export type Attribute = {
  readonly AttributeType?: InstanceAttributeType;
  readonly Value?: typeof Schema_String.Type;
};

export const AttachedFile: Schema_Codec<AttachedFile> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AttachedFile> =>
      Schema_Struct({
        CreationTime: Schema_String,
        FileArn: Schema_String,
        FileId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
        ),
        FileName: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_38,
        ),
        FileSizeInBytes: Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
        FileStatus: FileStatusType,
        CreatedBy: Schema_optionalKey(optionalRestJsonMember(CreatedByInfo)),
        FileUseCaseType: Schema_optionalKey(
          optionalRestJsonMember(FileUseCaseType),
        ),
        AssociatedResourceArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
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

export const TestCaseExecution: Schema_Codec<TestCaseExecution> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TestCaseExecution> =>
      Schema_Struct({
        StartTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        EndTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        TestCaseExecutionId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(500),
            ),
          ),
        ),
        TestCaseId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(500),
            ),
          ),
        ),
        TestCaseExecutionStatus: Schema_optionalKey(
          optionalRestJsonMember(TestCaseExecutionStatus),
        ),
        Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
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

export const AgentStatus: Schema_Codec<AgentStatus> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AgentStatus> =>
      Schema_Struct({
        AgentStatusARN: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        AgentStatusId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        Name: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(127),
            ),
          ),
        ),
        Description: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(250),
            ),
          ),
        ),
        Type: Schema_optionalKey(optionalRestJsonMember(AgentStatusType)),
        DisplayOrder: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.check(
              Schema_isFinite(),
              Schema_isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
              Schema_isLessThanOrEqualTo(50).annotate({
                expected: "a value less than or equal to 50",
              }),
            ),
          ),
        ),
        State: Schema_optionalKey(optionalRestJsonMember(AgentStatusState)),
        Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
        LastModifiedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LastModifiedRegion: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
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

export const AgentStatusSummary: Schema_Codec<AgentStatusSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AgentStatusSummary> =>
      Schema_Struct({
        Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Name: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(127),
            ),
          ),
        ),
        Type: Schema_optionalKey(optionalRestJsonMember(AgentStatusType)),
        LastModifiedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LastModifiedRegion: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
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

export const ContactFlowModuleSummary: Schema_Codec<ContactFlowModuleSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ContactFlowModuleSummary> =>
      Schema_Struct({
        Id: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Name: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(127),
              schemaPattern_7,
            ),
          ),
        ),
        State: Schema_optionalKey(
          optionalRestJsonMember(ContactFlowModuleState),
        ),
      }).annotate({ identifier: "ContactFlowModuleSummary" }),
  );

export type ContactFlowModuleSummary = {
  readonly Id?: typeof Schema_String.Type;
  readonly Arn?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly State?: ContactFlowModuleState;
};

export const EvaluationFormTargetConfiguration: Schema_Codec<EvaluationFormTargetConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationFormTargetConfiguration> =>
      Schema_Struct({
        ContactInteractionType: ContactInteractionType,
      }).annotate({ identifier: "EvaluationFormTargetConfiguration" }),
  );

export type EvaluationFormTargetConfiguration = {
  readonly ContactInteractionType: ContactInteractionType;
};

export const MetricSummary: Schema_Codec<MetricSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<MetricSummary> =>
      Schema_Struct({
        Arn: Schema_String,
        Id: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(150),
        ),
        Name: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
        ),
        Status: MetricStatus,
        Type: MetricType,
        LastModifiedRegion: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
        ),
        LastModifiedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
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

export const PhoneNumberSummary: Schema_Codec<PhoneNumberSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PhoneNumberSummary> =>
      Schema_Struct({
        Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        PhoneNumber: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
        ),
        PhoneNumberType: Schema_optionalKey(
          optionalRestJsonMember(PhoneNumberType),
        ),
        PhoneNumberCountryCode: Schema_optionalKey(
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

export const ListPhoneNumbersSummary: Schema_Codec<ListPhoneNumbersSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ListPhoneNumbersSummary> =>
      Schema_Struct({
        PhoneNumberId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        PhoneNumberArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        PhoneNumber: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
        ),
        PhoneNumberCountryCode: Schema_optionalKey(
          optionalRestJsonMember(PhoneNumberCountryCode),
        ),
        PhoneNumberType: Schema_optionalKey(
          optionalRestJsonMember(PhoneNumberType),
        ),
        TargetArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        InstanceId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(100),
            ),
          ),
        ),
        PhoneNumberDescription: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(500),
              schemaPattern_3,
            ),
          ),
        ),
        SourcePhoneNumberArn: Schema_optionalKey(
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

export const AvailableNumberSummary: Schema_Codec<AvailableNumberSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AvailableNumberSummary> =>
      Schema_Struct({
        PhoneNumber: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
        ),
        PhoneNumberCountryCode: Schema_optionalKey(
          optionalRestJsonMember(PhoneNumberCountryCode),
        ),
        PhoneNumberType: Schema_optionalKey(
          optionalRestJsonMember(PhoneNumberType),
        ),
      }).annotate({ identifier: "AvailableNumberSummary" }),
  );

export type AvailableNumberSummary = {
  readonly PhoneNumber?: typeof Schema_String.Type;
  readonly PhoneNumberCountryCode?: PhoneNumberCountryCode;
  readonly PhoneNumberType?: PhoneNumberType;
};

export const QueueSummary: Schema_Codec<QueueSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<QueueSummary> =>
      Schema_Struct({
        Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Name: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        QueueType: Schema_optionalKey(optionalRestJsonMember(QueueType)),
        LastModifiedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LastModifiedRegion: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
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

export const QuickConnectSummary: Schema_Codec<QuickConnectSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<QuickConnectSummary> =>
      Schema_Struct({
        Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Name: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(127),
            ),
          ),
        ),
        QuickConnectType: Schema_optionalKey(
          optionalRestJsonMember(QuickConnectType),
        ),
        LastModifiedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LastModifiedRegion: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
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

export const QuickConnectContactData: Schema_Codec<QuickConnectContactData> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<QuickConnectContactData> =>
      Schema_Struct({
        ContactId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        InitiationTimestamp: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        QuickConnectId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        QuickConnectName: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(127),
            ),
          ),
        ),
        QuickConnectType: Schema_optionalKey(
          optionalRestJsonMember(QuickConnectType),
        ),
      }).annotate({ identifier: "QuickConnectContactData" }),
  );

export type QuickConnectContactData = {
  readonly ContactId?: typeof Schema_String.Type;
  readonly InitiationTimestamp?: typeof Schema_Number.Type;
  readonly QuickConnectId?: typeof Schema_String.Type;
  readonly QuickConnectName?: typeof Schema_String.Type;
  readonly QuickConnectType?: QuickConnectType;
};

export const RuleTriggerEventSource: Schema_Codec<RuleTriggerEventSource> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RuleTriggerEventSource> =>
      Schema_Struct({
        EventSourceName: EventSourceName,
        IntegrationAssociationId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(200),
            ),
          ),
        ),
      }).annotate({ identifier: "RuleTriggerEventSource" }),
  );

export type RuleTriggerEventSource = {
  readonly EventSourceName: EventSourceName;
  readonly IntegrationAssociationId?: typeof Schema_String.Type;
};

export const HierarchyPath: Schema_Codec<HierarchyPath> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<HierarchyPath> =>
      Schema_Struct({
        LevelOne: Schema_optionalKey(
          optionalRestJsonMember(HierarchyGroupSummary),
        ),
        LevelTwo: Schema_optionalKey(
          optionalRestJsonMember(HierarchyGroupSummary),
        ),
        LevelThree: Schema_optionalKey(
          optionalRestJsonMember(HierarchyGroupSummary),
        ),
        LevelFour: Schema_optionalKey(
          optionalRestJsonMember(HierarchyGroupSummary),
        ),
        LevelFive: Schema_optionalKey(
          optionalRestJsonMember(HierarchyGroupSummary),
        ),
      }).annotate({ identifier: "HierarchyPath" }),
  );

export type HierarchyPath = {
  readonly LevelOne?: HierarchyGroupSummary;
  readonly LevelTwo?: HierarchyGroupSummary;
  readonly LevelThree?: HierarchyGroupSummary;
  readonly LevelFour?: HierarchyGroupSummary;
  readonly LevelFive?: HierarchyGroupSummary;
};

export const ViewVersionSummary: Schema_Codec<ViewVersionSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ViewVersionSummary> =>
      Schema_Struct({
        Id: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(500),
              schemaPattern_31,
            ),
          ),
        ),
        Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Description: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(4096),
              schemaPattern_29,
            ),
          ),
        ),
        Name: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }).check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(255),
              schemaPattern_30,
            ),
          ),
        ),
        Type: Schema_optionalKey(optionalRestJsonMember(ViewType)),
        Version: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
          ),
        ),
        VersionDescription: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(4096),
              schemaPattern_29,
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

export const ViewSummary: Schema_Codec<ViewSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ViewSummary> =>
      Schema_Struct({
        Id: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(500),
              schemaPattern_31,
            ),
          ),
        ),
        Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Name: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }).check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(255),
              schemaPattern_30,
            ),
          ),
        ),
        Type: Schema_optionalKey(optionalRestJsonMember(ViewType)),
        Status: Schema_optionalKey(optionalRestJsonMember(ViewStatus)),
        Description: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(4096),
              schemaPattern_29,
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

export const OutboundAdditionalRecipients: Schema_Codec<OutboundAdditionalRecipients> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<OutboundAdditionalRecipients> =>
      Schema_Struct({
        CcEmailAddresses: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(EmailAddressInfo).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(50),
            ),
          ),
        ),
      }).annotate({ identifier: "OutboundAdditionalRecipients" }),
  );

export type OutboundAdditionalRecipients = {
  readonly CcEmailAddresses?: ReadonlyArray<EmailAddressInfo>;
};

export const InboundAdditionalRecipients: Schema_Codec<InboundAdditionalRecipients> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<InboundAdditionalRecipients> =>
      Schema_Struct({
        ToAddresses: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(EmailAddressInfo).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(50),
            ),
          ),
        ),
        CcAddresses: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(EmailAddressInfo).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(50),
            ),
          ),
        ),
      }).annotate({ identifier: "InboundAdditionalRecipients" }),
  );

export type InboundAdditionalRecipients = {
  readonly ToAddresses?: ReadonlyArray<EmailAddressInfo>;
  readonly CcAddresses?: ReadonlyArray<EmailAddressInfo>;
};

export const NullableAdditionalRecipients: Schema_Codec<NullableAdditionalRecipients> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<NullableAdditionalRecipients> =>
      Schema_Struct({
        CcEmailAddresses: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(EmailAddressInfo).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(50),
            ),
          ),
        ),
      }).annotate({ identifier: "NullableAdditionalRecipients" }),
  );

export type NullableAdditionalRecipients = {
  readonly CcEmailAddresses?: ReadonlyArray<EmailAddressInfo>;
};

export const WebNotificationSource: Schema_Codec<WebNotificationSource> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<WebNotificationSource> =>
      Schema_Struct({
        SourceCampaign: SourceCampaign,
      }).annotate({ identifier: "WebNotificationSource" }),
  );

export type WebNotificationSource = {
  readonly SourceCampaign: SourceCampaign;
};

export const NewSessionDetails: Schema_Codec<NewSessionDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<NewSessionDetails> =>
      Schema_Struct({
        SupportedMessagingContentTypes: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_String.check(
                Schema_isMinLength(1),
                Schema_isMaxCodePoints(100),
              ),
            ),
          ),
        ),
        ParticipantDetails: Schema_optionalKey(
          optionalRestJsonMember(ParticipantDetails),
        ),
        Attributes: Schema_optionalKey(optionalRestJsonMember(Attributes)),
        StreamingConfiguration: Schema_optionalKey(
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

export const ContactFlow: Schema_Codec<ContactFlow> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ContactFlow> =>
      Schema_Struct({
        Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Id: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(500),
            ),
          ),
        ),
        Name: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
        ),
        Type: Schema_optionalKey(optionalRestJsonMember(ContactFlowType)),
        State: Schema_optionalKey(optionalRestJsonMember(ContactFlowState)),
        Status: Schema_optionalKey(optionalRestJsonMember(ContactFlowStatus)),
        Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Content: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
        FlowContentSha256: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(64),
              schemaPattern_5,
            ),
          ),
        ),
        Version: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.check(
              Schema_isFinite(),
              Schema_isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
            ),
          ),
        ),
        VersionDescription: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        LastModifiedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LastModifiedRegion: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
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

export const ContactFlowSummary: Schema_Codec<ContactFlowSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ContactFlowSummary> =>
      Schema_Struct({
        Id: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(500),
            ),
          ),
        ),
        Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Name: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
        ),
        ContactFlowType: Schema_optionalKey(
          optionalRestJsonMember(ContactFlowType),
        ),
        ContactFlowState: Schema_optionalKey(
          optionalRestJsonMember(ContactFlowState),
        ),
        ContactFlowStatus: Schema_optionalKey(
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

export const DataTableValue: Schema_Codec<DataTableValue> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataTableValue> =>
      Schema_Struct({
        PrimaryValues: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(PrimaryValue)),
        ),
        AttributeName: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_10,
        ),
        Value: Schema_String,
        LockVersion: Schema_optionalKey(
          optionalRestJsonMember(DataTableLockVersion),
        ),
        LastModifiedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LastModifiedRegion: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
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

export const BatchCreateDataTableValueSuccessResult: Schema_Codec<BatchCreateDataTableValueSuccessResult> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<BatchCreateDataTableValueSuccessResult> =>
      Schema_Struct({
        PrimaryValues: Schema_Array(PrimaryValue),
        AttributeName: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_10,
        ),
        RecordId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
        ),
        LockVersion: DataTableLockVersion,
      }).annotate({ identifier: "BatchCreateDataTableValueSuccessResult" }),
  );

export type BatchCreateDataTableValueSuccessResult = {
  readonly PrimaryValues: ReadonlyArray<PrimaryValue>;
  readonly AttributeName: typeof Schema_String.Type;
  readonly RecordId: typeof Schema_String.Type;
  readonly LockVersion: DataTableLockVersion;
};

export const BatchCreateDataTableValueFailureResult: Schema_Codec<BatchCreateDataTableValueFailureResult> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<BatchCreateDataTableValueFailureResult> =>
      Schema_Struct({
        PrimaryValues: Schema_Array(PrimaryValue),
        AttributeName: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_10,
        ),
        Message: Schema_String,
      }).annotate({ identifier: "BatchCreateDataTableValueFailureResult" }),
  );

export type BatchCreateDataTableValueFailureResult = {
  readonly PrimaryValues: ReadonlyArray<PrimaryValue>;
  readonly AttributeName: typeof Schema_String.Type;
  readonly Message: typeof Schema_String.Type;
};

export const DataTableDeleteValueIdentifier: Schema_Codec<DataTableDeleteValueIdentifier> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataTableDeleteValueIdentifier> =>
      Schema_Struct({
        PrimaryValues: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(PrimaryValue)),
        ),
        AttributeName: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_10,
        ),
        LockVersion: DataTableLockVersion,
      }).annotate({ identifier: "DataTableDeleteValueIdentifier" }),
  );

export type DataTableDeleteValueIdentifier = {
  readonly PrimaryValues?: ReadonlyArray<PrimaryValue>;
  readonly AttributeName: typeof Schema_String.Type;
  readonly LockVersion: DataTableLockVersion;
};

export const BatchDeleteDataTableValueSuccessResult: Schema_Codec<BatchDeleteDataTableValueSuccessResult> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<BatchDeleteDataTableValueSuccessResult> =>
      Schema_Struct({
        PrimaryValues: Schema_Array(PrimaryValue),
        AttributeName: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_10,
        ),
        LockVersion: DataTableLockVersion,
      }).annotate({ identifier: "BatchDeleteDataTableValueSuccessResult" }),
  );

export type BatchDeleteDataTableValueSuccessResult = {
  readonly PrimaryValues: ReadonlyArray<PrimaryValue>;
  readonly AttributeName: typeof Schema_String.Type;
  readonly LockVersion: DataTableLockVersion;
};

export const BatchDeleteDataTableValueFailureResult: Schema_Codec<BatchDeleteDataTableValueFailureResult> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<BatchDeleteDataTableValueFailureResult> =>
      Schema_Struct({
        PrimaryValues: Schema_Array(PrimaryValue),
        AttributeName: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_10,
        ),
        Message: Schema_String,
      }).annotate({ identifier: "BatchDeleteDataTableValueFailureResult" }),
  );

export type BatchDeleteDataTableValueFailureResult = {
  readonly PrimaryValues: ReadonlyArray<PrimaryValue>;
  readonly AttributeName: typeof Schema_String.Type;
  readonly Message: typeof Schema_String.Type;
};

export const DataTableValueIdentifier: Schema_Codec<DataTableValueIdentifier> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataTableValueIdentifier> =>
      Schema_Struct({
        PrimaryValues: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(PrimaryValue)),
        ),
        AttributeName: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_10,
        ),
      }).annotate({ identifier: "DataTableValueIdentifier" }),
  );

export type DataTableValueIdentifier = {
  readonly PrimaryValues?: ReadonlyArray<PrimaryValue>;
  readonly AttributeName: typeof Schema_String.Type;
};

export const BatchDescribeDataTableValueFailureResult: Schema_Codec<BatchDescribeDataTableValueFailureResult> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<BatchDescribeDataTableValueFailureResult> =>
      Schema_Struct({
        PrimaryValues: Schema_Array(PrimaryValue),
        AttributeName: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_10,
        ),
        Message: Schema_String,
      }).annotate({ identifier: "BatchDescribeDataTableValueFailureResult" }),
  );

export type BatchDescribeDataTableValueFailureResult = {
  readonly PrimaryValues: ReadonlyArray<PrimaryValue>;
  readonly AttributeName: typeof Schema_String.Type;
  readonly Message: typeof Schema_String.Type;
};

export const BatchUpdateDataTableValueSuccessResult: Schema_Codec<BatchUpdateDataTableValueSuccessResult> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<BatchUpdateDataTableValueSuccessResult> =>
      Schema_Struct({
        PrimaryValues: Schema_Array(PrimaryValue),
        AttributeName: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_10,
        ),
        LockVersion: DataTableLockVersion,
      }).annotate({ identifier: "BatchUpdateDataTableValueSuccessResult" }),
  );

export type BatchUpdateDataTableValueSuccessResult = {
  readonly PrimaryValues: ReadonlyArray<PrimaryValue>;
  readonly AttributeName: typeof Schema_String.Type;
  readonly LockVersion: DataTableLockVersion;
};

export const BatchUpdateDataTableValueFailureResult: Schema_Codec<BatchUpdateDataTableValueFailureResult> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<BatchUpdateDataTableValueFailureResult> =>
      Schema_Struct({
        PrimaryValues: Schema_Array(PrimaryValue),
        AttributeName: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_10,
        ),
        Message: Schema_String,
      }).annotate({ identifier: "BatchUpdateDataTableValueFailureResult" }),
  );

export type BatchUpdateDataTableValueFailureResult = {
  readonly PrimaryValues: ReadonlyArray<PrimaryValue>;
  readonly AttributeName: typeof Schema_String.Type;
  readonly Message: typeof Schema_String.Type;
};

export const DataTableValueEvaluationSet: Schema_Codec<DataTableValueEvaluationSet> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataTableValueEvaluationSet> =>
      Schema_Struct({
        PrimaryValues: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(PrimaryValue)),
        ),
        AttributeNames: Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(127),
            schemaPattern_10,
          ),
        ),
      }).annotate({ identifier: "DataTableValueEvaluationSet" }),
  );

export type DataTableValueEvaluationSet = {
  readonly PrimaryValues?: ReadonlyArray<PrimaryValue>;
  readonly AttributeNames: ReadonlyArray<typeof Schema_String.Type>;
};

export const DataTableEvaluatedValue: Schema_Codec<DataTableEvaluatedValue> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataTableEvaluatedValue> =>
      Schema_Struct({
        RecordId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
        ),
        PrimaryValues: Schema_Array(PrimaryValue),
        AttributeName: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_10,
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

export const Queue: Schema_Codec<Queue> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Queue> =>
    Schema_Struct({
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(127),
          ),
        ),
      ),
      QueueArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      QueueId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(250),
          ),
        ),
      ),
      OutboundCallerConfig: Schema_optionalKey(
        optionalRestJsonMember(OutboundCallerConfig),
      ),
      OutboundEmailConfig: Schema_optionalKey(
        optionalRestJsonMember(OutboundEmailConfig),
      ),
      HoursOfOperationId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      MaxContacts: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      Status: Schema_optionalKey(optionalRestJsonMember(QueueStatus)),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      LastModifiedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedRegion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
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

export const WorkspaceSearchSummary: Schema_Codec<WorkspaceSearchSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<WorkspaceSearchSummary> =>
      Schema_Struct({
        Id: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        Name: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(127),
              schemaPattern_33,
            ),
          ),
        ),
        Visibility: Schema_optionalKey(optionalRestJsonMember(Visibility)),
        Description: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(500),
              schemaPattern_34,
            ),
          ),
        ),
        Title: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(127),
              schemaPattern_35,
            ),
          ),
        ),
        Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        CreatedAt: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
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

export const InvalidRequestExceptionReason: Schema_Codec<InvalidRequestExceptionReason> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<InvalidRequestExceptionReason> =>
      Schema_Union(
        [
          Schema_Struct({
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

export const ServiceQuotaExceededExceptionReason: Schema_Codec<ServiceQuotaExceededExceptionReason> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ServiceQuotaExceededExceptionReason> =>
      Schema_Union(
        [
          Schema_Struct({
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

export const BatchDescribeDataTableValueSuccessResult: Schema_Codec<BatchDescribeDataTableValueSuccessResult> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<BatchDescribeDataTableValueSuccessResult> =>
      Schema_Struct({
        RecordId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
        ),
        AttributeId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
        ),
        PrimaryValues: Schema_Array(PrimaryValueResponse),
        AttributeName: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_10,
        ),
        Value: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        LockVersion: DataTableLockVersion,
        LastModifiedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LastModifiedRegion: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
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

export const RecordPrimaryValue: Schema_Codec<RecordPrimaryValue> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RecordPrimaryValue> =>
      Schema_Struct({
        RecordId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        PrimaryValues: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(PrimaryValueResponse)),
        ),
        LastModifiedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LastModifiedRegion: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
        ),
      }).annotate({ identifier: "RecordPrimaryValue" }),
  );

export type RecordPrimaryValue = {
  readonly RecordId?: typeof Schema_String.Type;
  readonly PrimaryValues?: ReadonlyArray<PrimaryValueResponse>;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
  readonly LastModifiedRegion?: typeof Schema_String.Type;
};

export const DataTableValueSummary: Schema_Codec<DataTableValueSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataTableValueSummary> =>
      Schema_Struct({
        RecordId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        AttributeId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        PrimaryValues: Schema_Array(PrimaryValueResponse),
        AttributeName: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_10,
        ),
        ValueType: DataTableAttributeValueType,
        Value: Schema_String,
        LockVersion: Schema_optionalKey(
          optionalRestJsonMember(DataTableLockVersion),
        ),
        LastModifiedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LastModifiedRegion: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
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

export const FailedRequest: Schema_Codec<FailedRequest> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FailedRequest> =>
      Schema_Struct({
        RequestIdentifier: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(80),
            ),
          ),
        ),
        FailureReasonCode: Schema_optionalKey(
          optionalRestJsonMember(FailureReasonCode),
        ),
        FailureReasonMessage: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
      }).annotate({ identifier: "FailedRequest" }),
  );

export type FailedRequest = {
  readonly RequestIdentifier?: typeof Schema_String.Type;
  readonly FailureReasonCode?: FailureReasonCode;
  readonly FailureReasonMessage?: typeof Schema_String.Type;
};

export const Validation: Schema_Codec<Validation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<Validation> =>
      Schema_Struct({
        MinLength: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ default: 0 }).check(
              Schema_isFinite(),
              Schema_isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
              Schema_isLessThanOrEqualTo(1000).annotate({
                expected: "a value less than or equal to 1000",
              }),
            ),
          ),
        ),
        MaxLength: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ default: 0 }).check(
              Schema_isFinite(),
              Schema_isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
              Schema_isLessThanOrEqualTo(1000).annotate({
                expected: "a value less than or equal to 1000",
              }),
            ),
          ),
        ),
        MinValues: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ default: 0 }).check(
              Schema_isFinite(),
              Schema_isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
              Schema_isLessThanOrEqualTo(100).annotate({
                expected: "a value less than or equal to 100",
              }),
            ),
          ),
        ),
        MaxValues: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ default: 0 }).check(
              Schema_isFinite(),
              Schema_isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
              Schema_isLessThanOrEqualTo(100).annotate({
                expected: "a value less than or equal to 100",
              }),
            ),
          ),
        ),
        IgnoreCase: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        Minimum: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double", default: 0 }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        Maximum: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double", default: 0 }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        ExclusiveMinimum: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double", default: 0 }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        ExclusiveMaximum: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double", default: 0 }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        MultipleOf: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double", default: 0 }).check(
              Schema_isFinite(),
              Schema_isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
            ),
          ),
        ),
        Enum: Schema_optionalKey(optionalRestJsonMember(ValidationEnum)),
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

export const EvaluationFormLanguageConfiguration: Schema_Codec<EvaluationFormLanguageConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationFormLanguageConfiguration> =>
      Schema_Struct({
        FormLanguage: Schema_optionalKey(
          optionalRestJsonMember(EvaluationFormLanguageCode),
        ),
      }).annotate({ identifier: "EvaluationFormLanguageConfiguration" }),
  );

export type EvaluationFormLanguageConfiguration = {
  readonly FormLanguage?: EvaluationFormLanguageCode;
};

export const HoursOfOperationConfig: Schema_Codec<HoursOfOperationConfig> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<HoursOfOperationConfig> =>
      Schema_Struct({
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

export const HoursOfOperationOverrideConfig: Schema_Codec<HoursOfOperationOverrideConfig> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<HoursOfOperationOverrideConfig> =>
      Schema_Struct({
        Day: Schema_optionalKey(optionalRestJsonMember(OverrideDays)),
        StartTime: Schema_optionalKey(
          optionalRestJsonMember(OverrideTimeSlice),
        ),
        EndTime: Schema_optionalKey(optionalRestJsonMember(OverrideTimeSlice)),
      }).annotate({ identifier: "HoursOfOperationOverrideConfig" }),
  );

export type HoursOfOperationOverrideConfig = {
  readonly Day?: OverrideDays;
  readonly StartTime?: OverrideTimeSlice;
  readonly EndTime?: OverrideTimeSlice;
};

export const OperationalHour: Schema_Codec<OperationalHour> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<OperationalHour> =>
      Schema_Struct({
        Start: Schema_optionalKey(optionalRestJsonMember(OverrideTimeSlice)),
        End: Schema_optionalKey(optionalRestJsonMember(OverrideTimeSlice)),
      }).annotate({ identifier: "OperationalHour" }),
  );

export type OperationalHour = {
  readonly Start?: OverrideTimeSlice;
  readonly End?: OverrideTimeSlice;
};

export const ContactConfiguration: Schema_Codec<ContactConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ContactConfiguration> =>
      Schema_Struct({
        ContactId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
        ),
        ParticipantRole: Schema_optionalKey(
          optionalRestJsonMember(ParticipantRole),
        ),
        IncludeRawMessage: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
      }).annotate({ identifier: "ContactConfiguration" }),
  );

export type ContactConfiguration = {
  readonly ContactId: typeof Schema_String.Type;
  readonly ParticipantRole?: ParticipantRole;
  readonly IncludeRawMessage?: typeof Schema_Boolean.Type;
};

export const QuickConnectConfig: Schema_Codec<QuickConnectConfig> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<QuickConnectConfig> =>
      Schema_Struct({
        QuickConnectType: QuickConnectType,
        UserConfig: Schema_optionalKey(
          optionalRestJsonMember(UserQuickConnectConfig),
        ),
        QueueConfig: Schema_optionalKey(
          optionalRestJsonMember(QueueQuickConnectConfig),
        ),
        PhoneConfig: Schema_optionalKey(
          optionalRestJsonMember(PhoneNumberQuickConnectConfig),
        ),
        FlowConfig: Schema_optionalKey(
          optionalRestJsonMember(FlowQuickConnectConfig),
        ),
      }).annotate({ identifier: "QuickConnectConfig" }),
  );

export type QuickConnectConfig = {
  readonly QuickConnectType: QuickConnectType;
  readonly UserConfig?: UserQuickConnectConfig;
  readonly QueueConfig?: QueueQuickConnectConfig;
  readonly PhoneConfig?: PhoneNumberQuickConnectConfig;
  readonly FlowConfig?: FlowQuickConnectConfig;
};

export const ActionSummary: Schema_Codec<ActionSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ActionSummary> =>
      Schema_Struct({
        ActionType: ActionType,
      }).annotate({ identifier: "ActionSummary" }),
  );

export type ActionSummary = {
  readonly ActionType: ActionType;
};

export const Application: Schema_Codec<Application> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<Application> =>
      Schema_Struct({
        Namespace: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
            ),
          ),
        ),
        ApplicationPermissions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_String.check(
                Schema_isMinLength(1),
                Schema_isMaxCodePoints(128),
              ),
            ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
          ),
        ),
        Type: Schema_optionalKey(optionalRestJsonMember(ApplicationType)),
      }).annotate({ identifier: "Application" }),
  );

export type Application = {
  readonly Namespace?: typeof Schema_String.Type;
  readonly ApplicationPermissions?: ReadonlyArray<typeof Schema_String.Type>;
  readonly Type?: ApplicationType;
};

export const FlowModule: Schema_Codec<FlowModule> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FlowModule> =>
      Schema_Struct({
        Type: Schema_optionalKey(optionalRestJsonMember(FlowModuleType)),
        FlowModuleId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
            ),
          ),
        ),
      }).annotate({ identifier: "FlowModule" }),
  );

export type FlowModule = {
  readonly Type?: FlowModuleType;
  readonly FlowModuleId?: typeof Schema_String.Type;
};

export const AIAgent: Schema_Codec<AIAgent> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<AIAgent> =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Type: Schema_optionalKey(optionalRestJsonMember(AIAgentType)),
    }).annotate({ identifier: "AIAgent" }),
);

export type AIAgent = {
  readonly Arn?: typeof Schema_String.Type;
  readonly Type?: AIAgentType;
};

export const RequiredFieldInfo: Schema_Codec<RequiredFieldInfo> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RequiredFieldInfo> =>
      Schema_Struct({
        Id: Schema_optionalKey(
          optionalRestJsonMember(TaskTemplateFieldIdentifier),
        ),
      }).annotate({ identifier: "RequiredFieldInfo" }),
  );

export type RequiredFieldInfo = {
  readonly Id?: TaskTemplateFieldIdentifier;
};

export const ReadOnlyFieldInfo: Schema_Codec<ReadOnlyFieldInfo> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ReadOnlyFieldInfo> =>
      Schema_Struct({
        Id: Schema_optionalKey(
          optionalRestJsonMember(TaskTemplateFieldIdentifier),
        ),
      }).annotate({ identifier: "ReadOnlyFieldInfo" }),
  );

export type ReadOnlyFieldInfo = {
  readonly Id?: TaskTemplateFieldIdentifier;
};

export const InvisibleFieldInfo: Schema_Codec<InvisibleFieldInfo> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<InvisibleFieldInfo> =>
      Schema_Struct({
        Id: Schema_optionalKey(
          optionalRestJsonMember(TaskTemplateFieldIdentifier),
        ),
      }).annotate({ identifier: "InvisibleFieldInfo" }),
  );

export type InvisibleFieldInfo = {
  readonly Id?: TaskTemplateFieldIdentifier;
};

export const TaskTemplateDefaultFieldValue: Schema_Codec<TaskTemplateDefaultFieldValue> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TaskTemplateDefaultFieldValue> =>
      Schema_Struct({
        Id: Schema_optionalKey(
          optionalRestJsonMember(TaskTemplateFieldIdentifier),
        ),
        DefaultValue: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(4096),
            ),
          ),
        ),
      }).annotate({ identifier: "TaskTemplateDefaultFieldValue" }),
  );

export type TaskTemplateDefaultFieldValue = {
  readonly Id?: TaskTemplateFieldIdentifier;
  readonly DefaultValue?: typeof Schema_String.Type;
};

export const TaskTemplateField: Schema_Codec<TaskTemplateField> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TaskTemplateField> =>
      Schema_Struct({
        Id: TaskTemplateFieldIdentifier,
        Description: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(255),
            ),
          ),
        ),
        Type: Schema_optionalKey(optionalRestJsonMember(TaskTemplateFieldType)),
        SingleSelectOptions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_String.check(
                Schema_isMinLength(1),
                Schema_isMaxCodePoints(100),
              ),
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

export const PropertyValidationExceptionProperty: Schema_Codec<PropertyValidationExceptionProperty> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PropertyValidationExceptionProperty> =>
      Schema_Struct({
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

export const TestCaseEntryPoint: Schema_Codec<TestCaseEntryPoint> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TestCaseEntryPoint> =>
      Schema_Struct({
        Type: Schema_optionalKey(
          optionalRestJsonMember(TestCaseEntryPointType),
        ),
        VoiceCallEntryPointParameters: Schema_optionalKey(
          optionalRestJsonMember(VoiceCallEntryPointParameters),
        ),
        ChatEntryPointParameters: Schema_optionalKey(
          optionalRestJsonMember(ChatEntryPointParameters),
        ),
      }).annotate({ identifier: "TestCaseEntryPoint" }),
  );

export type TestCaseEntryPoint = {
  readonly Type?: TestCaseEntryPointType;
  readonly VoiceCallEntryPointParameters?: VoiceCallEntryPointParameters;
  readonly ChatEntryPointParameters?: ChatEntryPointParameters;
};

export const PhoneNumberConfig: Schema_Codec<PhoneNumberConfig> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PhoneNumberConfig> =>
      Schema_Struct({
        Channel: Channel,
        PhoneType: PhoneType,
        PhoneNumber: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }).check(
              schemaPattern_46,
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

export const AfterContactWorkConfigPerChannel: Schema_Codec<AfterContactWorkConfigPerChannel> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AfterContactWorkConfigPerChannel> =>
      Schema_Struct({
        Channel: Channel,
        AfterContactWorkConfig: AfterContactWorkConfig,
        AgentFirstCallbackAfterContactWorkConfig: Schema_optionalKey(
          optionalRestJsonMember(AfterContactWorkConfig),
        ),
      }).annotate({ identifier: "AfterContactWorkConfigPerChannel" }),
  );

export type AfterContactWorkConfigPerChannel = {
  readonly Channel: Channel;
  readonly AfterContactWorkConfig: AfterContactWorkConfig;
  readonly AgentFirstCallbackAfterContactWorkConfig?: AfterContactWorkConfig;
};

export const VoiceEnhancementConfig: Schema_Codec<VoiceEnhancementConfig> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<VoiceEnhancementConfig> =>
      Schema_Struct({
        Channel: Channel,
        VoiceEnhancementMode: VoiceEnhancementMode,
      }).annotate({ identifier: "VoiceEnhancementConfig" }),
  );

export type VoiceEnhancementConfig = {
  readonly Channel: Channel;
  readonly VoiceEnhancementMode: VoiceEnhancementMode;
};

export const View: Schema_Codec<View> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<View> =>
    Schema_Struct({
      Id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(500),
            schemaPattern_31,
          ),
        ),
      ),
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_30,
          ),
        ),
      ),
      Status: Schema_optionalKey(optionalRestJsonMember(ViewStatus)),
      Type: Schema_optionalKey(optionalRestJsonMember(ViewType)),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_29,
          ),
        ),
      ),
      Version: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      VersionDescription: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_29,
          ),
        ),
      ),
      Content: Schema_optionalKey(optionalRestJsonMember(ViewContent)),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      CreatedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      ViewContentSha256: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_32,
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

export const ContactFlowModule: Schema_Codec<ContactFlowModule> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ContactFlowModule> =>
      Schema_Struct({
        Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Id: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        Name: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(127),
              schemaPattern_7,
            ),
          ),
        ),
        Content: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(256000),
            ),
          ),
        ),
        Description: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(500),
              schemaPattern_7,
            ),
          ),
        ),
        State: Schema_optionalKey(
          optionalRestJsonMember(ContactFlowModuleState),
        ),
        Status: Schema_optionalKey(
          optionalRestJsonMember(ContactFlowModuleStatus),
        ),
        Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
        FlowModuleContentSha256: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(64),
              schemaPattern_5,
            ),
          ),
        ),
        Version: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.check(
              Schema_isFinite(),
              Schema_isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
            ),
          ),
        ),
        VersionDescription: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(500),
              schemaPattern_7,
            ),
          ),
        ),
        Settings: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        ExternalInvocationConfiguration: Schema_optionalKey(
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

export const EvaluationFormVersionSummary: Schema_Codec<EvaluationFormVersionSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationFormVersionSummary> =>
      Schema_Struct({
        EvaluationFormArn: Schema_String,
        EvaluationFormId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(500),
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

export const EvaluationFormSearchSummary: Schema_Codec<EvaluationFormSearchSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationFormSearchSummary> =>
      Schema_Struct({
        EvaluationFormId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(500),
        ),
        EvaluationFormArn: Schema_String,
        Title: Schema_String,
        Status: EvaluationFormVersionStatus,
        Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        CreatedTime: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        CreatedBy: Schema_String,
        LastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        LastModifiedBy: Schema_String,
        LastActivatedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LastActivatedBy: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        LatestVersion: Schema_Number.check(Schema_isFinite()),
        ActiveVersion: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        AutoEvaluationEnabled: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        EvaluationFormLanguage: Schema_optionalKey(
          optionalRestJsonMember(EvaluationFormLanguageCode),
        ),
        ContactInteractionType: Schema_optionalKey(
          optionalRestJsonMember(ContactInteractionType),
        ),
        Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
        AIVersion: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(256),
            ),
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
  readonly Tags?: TagMap;
  readonly AIVersion?: typeof Schema_String.Type;
};

export const InstanceSummary: Schema_Codec<InstanceSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<InstanceSummary> =>
      Schema_Struct({
        Id: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(100),
            ),
          ),
        ),
        Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        IdentityManagementType: Schema_optionalKey(
          optionalRestJsonMember(DirectoryType),
        ),
        InstanceAlias: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }).check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(45),
              schemaPattern_16,
            ),
          ),
        ),
        CreatedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        ServiceRole: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        InstanceStatus: Schema_optionalKey(
          optionalRestJsonMember(InstanceStatus),
        ),
        InboundCallsEnabled: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        OutboundCallsEnabled: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        InstanceAccessUrl: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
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

export const Instance: Schema_Codec<Instance> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Instance> =>
    Schema_Struct({
      Id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
          ),
        ),
      ),
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      IdentityManagementType: Schema_optionalKey(
        optionalRestJsonMember(DirectoryType),
      ),
      InstanceAlias: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(45),
            schemaPattern_16,
          ),
        ),
      ),
      CreatedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      ServiceRole: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      InstanceStatus: Schema_optionalKey(
        optionalRestJsonMember(InstanceStatus),
      ),
      StatusReason: Schema_optionalKey(
        optionalRestJsonMember(InstanceStatusReason),
      ),
      InboundCallsEnabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      OutboundCallsEnabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      InstanceAccessUrl: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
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

export const Notification: Schema_Codec<Notification> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<Notification> =>
      Schema_Struct({
        Content: Schema_optionalKey(
          optionalRestJsonMember(NotificationContent),
        ),
        Id: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
        ),
        Arn: Schema_String,
        Priority: Schema_optionalKey(
          optionalRestJsonMember(NotificationPriority),
        ),
        Recipients: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(200),
            ),
          ),
        ),
        LastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        CreatedAt: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        ExpiresAt: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LastModifiedRegion: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
        ),
        Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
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

export const NotificationSearchSummary: Schema_Codec<NotificationSearchSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<NotificationSearchSummary> =>
      Schema_Struct({
        Id: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        InstanceId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(100),
            ),
          ),
        ),
        Content: Schema_optionalKey(
          optionalRestJsonMember(NotificationContent),
        ),
        Priority: Schema_optionalKey(
          optionalRestJsonMember(NotificationPriority),
        ),
        Recipients: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(200),
            ),
          ),
        ),
        CreatedAt: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        ExpiresAt: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LastModifiedRegion: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
        ),
        LastModifiedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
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

export const PredefinedAttribute: Schema_Codec<PredefinedAttribute> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PredefinedAttribute> =>
      Schema_Struct({
        Name: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(100),
            ),
          ),
        ),
        Values: Schema_optionalKey(
          optionalRestJsonMember(PredefinedAttributeValues),
        ),
        Purposes: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_String.check(
                Schema_isMinLength(1),
                Schema_isMaxCodePoints(100),
              ),
            ).check(Schema_isMinLength(0), Schema_isMaxLength(10)),
          ),
        ),
        AttributeConfiguration: Schema_optionalKey(
          optionalRestJsonMember(PredefinedAttributeConfiguration),
        ),
        LastModifiedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LastModifiedRegion: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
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

export const SecurityProfileSummary: Schema_Codec<SecurityProfileSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SecurityProfileSummary> =>
      Schema_Struct({
        Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        LastModifiedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LastModifiedRegion: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
        ),
        Type: Schema_optionalKey(optionalRestJsonMember(SecurityProfileType)),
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

export const SecurityProfileSearchSummary: Schema_Codec<SecurityProfileSearchSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SecurityProfileSearchSummary> =>
      Schema_Struct({
        Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        OrganizationResourceId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(100),
            ),
          ),
        ),
        Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        SecurityProfileName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        Description: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(250),
            ),
          ),
        ),
        Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
        Type: Schema_optionalKey(optionalRestJsonMember(SecurityProfileType)),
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

export const TrafficDistributionGroup: Schema_Codec<TrafficDistributionGroup> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TrafficDistributionGroup> =>
      Schema_Struct({
        Id: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_24)),
        ),
        Arn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_25)),
        ),
        Name: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
              schemaPattern_22,
            ),
          ),
        ),
        Description: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(250),
              schemaPattern_22,
            ),
          ),
        ),
        InstanceArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_47)),
        ),
        Status: Schema_optionalKey(
          optionalRestJsonMember(TrafficDistributionGroupStatus),
        ),
        Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
        IsDefault: Schema_optionalKey(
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

export const TrafficDistributionGroupSummary: Schema_Codec<TrafficDistributionGroupSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TrafficDistributionGroupSummary> =>
      Schema_Struct({
        Id: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_24)),
        ),
        Arn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_25)),
        ),
        Name: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
              schemaPattern_22,
            ),
          ),
        ),
        InstanceArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_47)),
        ),
        Status: Schema_optionalKey(
          optionalRestJsonMember(TrafficDistributionGroupStatus),
        ),
        IsDefault: Schema_optionalKey(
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

export const HierarchyStructure: Schema_Codec<HierarchyStructure> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<HierarchyStructure> =>
      Schema_Struct({
        LevelOne: Schema_optionalKey(optionalRestJsonMember(HierarchyLevel)),
        LevelTwo: Schema_optionalKey(optionalRestJsonMember(HierarchyLevel)),
        LevelThree: Schema_optionalKey(optionalRestJsonMember(HierarchyLevel)),
        LevelFour: Schema_optionalKey(optionalRestJsonMember(HierarchyLevel)),
        LevelFive: Schema_optionalKey(optionalRestJsonMember(HierarchyLevel)),
      }).annotate({ identifier: "HierarchyStructure" }),
  );

export type HierarchyStructure = {
  readonly LevelOne?: HierarchyLevel;
  readonly LevelTwo?: HierarchyLevel;
  readonly LevelThree?: HierarchyLevel;
  readonly LevelFour?: HierarchyLevel;
  readonly LevelFive?: HierarchyLevel;
};

export const ContactMetricInfo: Schema_Codec<ContactMetricInfo> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ContactMetricInfo> =>
      Schema_Struct({
        Name: ContactMetricName,
      }).annotate({ identifier: "ContactMetricInfo" }),
  );

export type ContactMetricInfo = {
  readonly Name: ContactMetricName;
};

export const ContactMetricResult: Schema_Codec<ContactMetricResult> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ContactMetricResult> =>
      Schema_Struct({
        Name: ContactMetricName,
        Value: ContactMetricValue,
      }).annotate({ identifier: "ContactMetricResult" }),
  );

export type ContactMetricResult = {
  readonly Name: ContactMetricName;
  readonly Value: ContactMetricValue;
};

export const CurrentMetric: Schema_Codec<CurrentMetric> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CurrentMetric> =>
      Schema_Struct({
        Name: Schema_optionalKey(optionalRestJsonMember(CurrentMetricName)),
        MetricId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_48)),
        ),
        Unit: Schema_optionalKey(optionalRestJsonMember(Unit)),
      }).annotate({ identifier: "CurrentMetric" }),
  );

export type CurrentMetric = {
  readonly Name?: CurrentMetricName;
  readonly MetricId?: typeof Schema_String.Type;
  readonly Unit?: Unit;
};

export const CurrentMetricSortCriteria: Schema_Codec<CurrentMetricSortCriteria> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CurrentMetricSortCriteria> =>
      Schema_Struct({
        SortByMetric: Schema_optionalKey(
          optionalRestJsonMember(CurrentMetricName),
        ),
        SortOrder: Schema_optionalKey(optionalRestJsonMember(SortOrder)),
      }).annotate({ identifier: "CurrentMetricSortCriteria" }),
  );

export type CurrentMetricSortCriteria = {
  readonly SortByMetric?: CurrentMetricName;
  readonly SortOrder?: SortOrder;
};

export const EvaluationFormValidationFinding: Schema_Codec<EvaluationFormValidationFinding> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationFormValidationFinding> =>
      Schema_Struct({
        IssueCode: Schema_String,
        Items: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(EvaluationFormValidationFindingItem),
          ),
        ),
        Description: Schema_String,
        Suggestion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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

export const IntervalDetails: Schema_Codec<IntervalDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<IntervalDetails> =>
      Schema_Struct({
        TimeZone: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        IntervalPeriod: Schema_optionalKey(
          optionalRestJsonMember(IntervalPeriod),
        ),
      }).annotate({ identifier: "IntervalDetails" }),
  );

export type IntervalDetails = {
  readonly TimeZone?: typeof Schema_String.Type;
  readonly IntervalPeriod?: IntervalPeriod;
};

export const MetricInterval: Schema_Codec<MetricInterval> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<MetricInterval> =>
      Schema_Struct({
        Interval: Schema_optionalKey(optionalRestJsonMember(IntervalPeriod)),
        StartTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        EndTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
      }).annotate({ identifier: "MetricInterval" }),
  );

export type MetricInterval = {
  readonly Interval?: IntervalPeriod;
  readonly StartTime?: typeof Schema_Number.Type;
  readonly EndTime?: typeof Schema_Number.Type;
};

export const MetricV2: Schema_Codec<MetricV2> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<MetricV2> =>
    Schema_Struct({
      Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Threshold: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ThresholdV2).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(1),
          ),
        ),
      ),
      MetricId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(150),
          ),
        ),
      ),
      MetricFilters: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(MetricFilterV2).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(2),
          ),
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

export const TelephonyConfig: Schema_Codec<TelephonyConfig> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TelephonyConfig> =>
      Schema_Struct({
        Distributions: Schema_Array(Distribution),
      }).annotate({ identifier: "TelephonyConfig" }),
  );

export type TelephonyConfig = {
  readonly Distributions: ReadonlyArray<Distribution>;
};

export const AgentConfig: Schema_Codec<AgentConfig> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AgentConfig> =>
      Schema_Struct({
        Distributions: Schema_Array(Distribution),
      }).annotate({ identifier: "AgentConfig" }),
  );

export type AgentConfig = {
  readonly Distributions: ReadonlyArray<Distribution>;
};

export const SignInConfig: Schema_Codec<SignInConfig> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SignInConfig> =>
      Schema_Struct({
        Distributions: Schema_Array(SignInDistribution),
      }).annotate({ identifier: "SignInConfig" }),
  );

export type SignInConfig = {
  readonly Distributions: ReadonlyArray<SignInDistribution>;
};

export const AutoEvaluationDetails: Schema_Codec<AutoEvaluationDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AutoEvaluationDetails> =>
      Schema_Struct({
        AutoEvaluationEnabled: Schema_Boolean.annotate({ default: false }),
        AutoEvaluationStatus: Schema_optionalKey(
          optionalRestJsonMember(AutoEvaluationStatus),
        ),
      }).annotate({ identifier: "AutoEvaluationDetails" }),
  );

export type AutoEvaluationDetails = {
  readonly AutoEvaluationEnabled: typeof Schema_Boolean.Type;
  readonly AutoEvaluationStatus?: AutoEvaluationStatus;
};

export const ExecutionRecord: Schema_Codec<ExecutionRecord> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ExecutionRecord> =>
      Schema_Struct({
        ObservationId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        Status: Schema_optionalKey(
          optionalRestJsonMember(ExecutionRecordStatus),
        ),
        Timestamp: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        Record: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      }).annotate({ identifier: "ExecutionRecord" }),
  );

export type ExecutionRecord = {
  readonly ObservationId?: typeof Schema_String.Type;
  readonly Status?: ExecutionRecordStatus;
  readonly Timestamp?: typeof Schema_Number.Type;
  readonly Record?: typeof Schema_String.Type;
};

export const UserNotificationSummary: Schema_Codec<UserNotificationSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<UserNotificationSummary> =>
      Schema_Struct({
        NotificationId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        NotificationStatus: Schema_optionalKey(
          optionalRestJsonMember(NotificationStatus),
        ),
        InstanceId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(100),
            ),
          ),
        ),
        RecipientId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        Content: Schema_optionalKey(
          optionalRestJsonMember(NotificationContent),
        ),
        Priority: Schema_optionalKey(
          optionalRestJsonMember(NotificationPriority),
        ),
        Source: Schema_optionalKey(optionalRestJsonMember(NotificationSource)),
        CreatedAt: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        ExpiresAt: Schema_optionalKey(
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

export const SearchContactsTimeRange: Schema_Codec<SearchContactsTimeRange> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SearchContactsTimeRange> =>
      Schema_Struct({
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

export const Sort: Schema_Codec<Sort> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Sort> =>
    Schema_Struct({
      FieldName: SortableFieldName,
      Order: SortOrder,
    }).annotate({ identifier: "Sort" }),
);

export type Sort = {
  readonly FieldName: SortableFieldName;
  readonly Order: SortOrder;
};

export const ChatEvent: Schema_Codec<ChatEvent> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ChatEvent> =>
      Schema_Struct({
        Type: ChatEventType,
        ContentType: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(100),
            ),
          ),
        ),
        Content: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(16384),
            ),
          ),
        ),
      }).annotate({ identifier: "ChatEvent" }),
  );

export type ChatEvent = {
  readonly Type: ChatEventType;
  readonly ContentType?: typeof Schema_String.Type;
  readonly Content?: typeof Schema_String.Type;
};

export const UploadUrlMetadata: Schema_Codec<UploadUrlMetadata> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<UploadUrlMetadata> =>
      Schema_Struct({
        Url: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(2000),
            ),
          ),
        ),
        UrlExpiry: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        HeadersToInclude: Schema_optionalKey(
          optionalRestJsonMember(UrlMetadataSignedHeaders),
        ),
      }).annotate({ identifier: "UploadUrlMetadata" }),
  );

export type UploadUrlMetadata = {
  readonly Url?: typeof Schema_String.Type;
  readonly UrlExpiry?: typeof Schema_String.Type;
  readonly HeadersToInclude?: UrlMetadataSignedHeaders;
};

export const ParticipantConfiguration: Schema_Codec<ParticipantConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ParticipantConfiguration> =>
      Schema_Struct({
        ResponseMode: Schema_optionalKey(optionalRestJsonMember(ResponseMode)),
      }).annotate({ identifier: "ParticipantConfiguration" }),
  );

export type ParticipantConfiguration = {
  readonly ResponseMode?: ResponseMode;
};

export const VoiceRecordingConfiguration: Schema_Codec<VoiceRecordingConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<VoiceRecordingConfiguration> =>
      Schema_Struct({
        VoiceRecordingTrack: Schema_optionalKey(
          optionalRestJsonMember(VoiceRecordingTrack),
        ),
        IvrRecordingTrack: Schema_optionalKey(
          optionalRestJsonMember(IvrRecordingTrack),
        ),
      }).annotate({ identifier: "VoiceRecordingConfiguration" }),
  );

export type VoiceRecordingConfiguration = {
  readonly VoiceRecordingTrack?: VoiceRecordingTrack;
  readonly IvrRecordingTrack?: IvrRecordingTrack;
};

export const Endpoint: Schema_Codec<Endpoint> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Endpoint> =>
    Schema_Struct({
      Type: Schema_optionalKey(optionalRestJsonMember(EndpointType)),
      Address: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
    }).annotate({ identifier: "Endpoint" }),
);

export type Endpoint = {
  readonly Type?: EndpointType;
  readonly Address?: typeof Schema_String.Type;
};

export const EndpointInfo: Schema_Codec<EndpointInfo> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EndpointInfo> =>
      Schema_Struct({
        Type: Schema_optionalKey(optionalRestJsonMember(EndpointType)),
        Address: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        DisplayName: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
      }).annotate({ identifier: "EndpointInfo" }),
  );

export type EndpointInfo = {
  readonly Type?: EndpointType;
  readonly Address?: typeof Schema_String.Type;
  readonly DisplayName?: typeof Schema_String.Type;
};

export const EvaluationNotesMap: Schema_Codec<EvaluationNotesMap> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationNotesMap> =>
      Schema_Record(Schema_String, EvaluationNote).check(
        Schema_isMinProperties(0).annotate({
          expected: "a value with at least 0 entries",
        }),
        Schema_isMaxProperties(100).annotate({
          expected: "a value with at most 100 entries",
        }),
        Schema_isPropertyNames(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(500),
          ),
        ).annotate({
          identifier: "EvaluationNotesMap",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type EvaluationNotesMap = Readonly<
  Record<typeof Schema_String.Type, EvaluationNote>
>;

export const ExtensionConfiguration: Schema_Codec<ExtensionConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ExtensionConfiguration> =>
      Schema_Struct({
        AllowedExtensions: Schema_Array(AllowedExtension),
      }).annotate({ identifier: "ExtensionConfiguration" }),
  );

export type ExtensionConfiguration = {
  readonly AllowedExtensions: ReadonlyArray<AllowedExtension>;
};

export const UpdateOutboundEmailContent: Schema_Codec<UpdateOutboundEmailContent> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<UpdateOutboundEmailContent> =>
      Schema_Struct({
        MessageSourceType: UpdateOutboundEmailMessageSourceType,
        RawMessage: UpdateOutboundRawMessage,
      }).annotate({ identifier: "UpdateOutboundEmailContent" }),
  );

export type UpdateOutboundEmailContent = {
  readonly MessageSourceType: UpdateOutboundEmailMessageSourceType;
  readonly RawMessage: UpdateOutboundRawMessage;
};

export const HierarchyStructureUpdate: Schema_Codec<HierarchyStructureUpdate> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<HierarchyStructureUpdate> =>
      Schema_Struct({
        LevelOne: Schema_optionalKey(
          optionalRestJsonMember(HierarchyLevelUpdate),
        ),
        LevelTwo: Schema_optionalKey(
          optionalRestJsonMember(HierarchyLevelUpdate),
        ),
        LevelThree: Schema_optionalKey(
          optionalRestJsonMember(HierarchyLevelUpdate),
        ),
        LevelFour: Schema_optionalKey(
          optionalRestJsonMember(HierarchyLevelUpdate),
        ),
        LevelFive: Schema_optionalKey(
          optionalRestJsonMember(HierarchyLevelUpdate),
        ),
      }).annotate({ identifier: "HierarchyStructureUpdate" }),
  );

export type HierarchyStructureUpdate = {
  readonly LevelOne?: HierarchyLevelUpdate;
  readonly LevelTwo?: HierarchyLevelUpdate;
  readonly LevelThree?: HierarchyLevelUpdate;
  readonly LevelFour?: HierarchyLevelUpdate;
  readonly LevelFive?: HierarchyLevelUpdate;
};

export const Reference: Schema_Codec<Reference> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<Reference> =>
      Schema_Struct({
        Value: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ default: "" }).check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(4096),
            ),
          ),
        ),
        Type: ReferenceType,
        Status: Schema_optionalKey(optionalRestJsonMember(ReferenceStatus)),
        Arn: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(20),
              Schema_isMaxCodePoints(256),
              schemaPattern_50,
            ),
          ),
        ),
        StatusReason: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(100),
            ),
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

export const AttachmentReference: Schema_Codec<AttachmentReference> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AttachmentReference> =>
      Schema_Struct({
        Name: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(4096),
            ),
          ),
        ),
        Value: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(4096),
            ),
          ),
        ),
        Status: Schema_optionalKey(optionalRestJsonMember(ReferenceStatus)),
        Arn: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(20),
              Schema_isMaxCodePoints(256),
              schemaPattern_50,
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

export const ContactAnalysisReference: Schema_Codec<ContactAnalysisReference> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ContactAnalysisReference> =>
      Schema_Struct({
        Name: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(4096),
            ),
          ),
        ),
        Value: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(4096),
            ),
          ),
        ),
        Status: Schema_optionalKey(optionalRestJsonMember(ReferenceStatus)),
        Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        AnalyticsMode: Schema_optionalKey(
          optionalRestJsonMember(AnalyticsMode),
        ),
        IsRedacted: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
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

export const SegmentAttributeValue: Schema_Codec<SegmentAttributeValue> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SegmentAttributeValue> =>
      Schema_Struct({
        ValueString: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(1024),
            ),
          ),
        ),
        ValueMap: Schema_optionalKey(
          optionalRestJsonMember(SegmentAttributeValueMap),
        ),
        ValueInteger: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        ValueList: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend(
                (): Schema_Codec<SegmentAttributeValue> =>
                  SegmentAttributeValue,
              ),
            ),
          ),
        ),
        ValueArn: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(1024),
            ),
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

export const ContactSearchSummarySegmentAttributeValue: Schema_Codec<ContactSearchSummarySegmentAttributeValue> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ContactSearchSummarySegmentAttributeValue> =>
      Schema_Struct({
        ValueString: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(1024),
            ),
          ),
        ),
        ValueMap: Schema_optionalKey(
          optionalRestJsonMember(SegmentAttributeValueMap),
        ),
      }).annotate({ identifier: "ContactSearchSummarySegmentAttributeValue" }),
  );

export type ContactSearchSummarySegmentAttributeValue = {
  readonly ValueString?: typeof Schema_String.Type;
  readonly ValueMap?: SegmentAttributeValueMap;
};

export const EvaluationFormScoreThreshold: Schema_Codec<EvaluationFormScoreThreshold> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationFormScoreThreshold> =>
      Schema_Struct({
        PerformanceCategory: PerformanceCategoryName,
        MinScorePercentage: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double", default: 0 }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        MaxScorePercentage: Schema_optionalKey(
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

export const EvaluationScore: Schema_Codec<EvaluationScore> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationScore> =>
      Schema_Struct({
        Percentage: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double", default: 0 }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        NotApplicable: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        AutomaticFail: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        AppliedWeight: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        EarnedPoints: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
          ),
        ),
        MaxBasePoint: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
          ),
        ),
        PerformanceCategory: Schema_optionalKey(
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

export const EvaluationReviewNotificationRecipient: Schema_Codec<EvaluationReviewNotificationRecipient> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationReviewNotificationRecipient> =>
      Schema_Struct({
        Type: EvaluationReviewNotificationRecipientType,
        Value: EvaluationReviewNotificationRecipientValue,
      }).annotate({ identifier: "EvaluationReviewNotificationRecipient" }),
  );

export type EvaluationReviewNotificationRecipient = {
  readonly Type: EvaluationReviewNotificationRecipientType;
  readonly Value: EvaluationReviewNotificationRecipientValue;
};

export const ExtractionDefinitionNotFoundBehavior: Schema_Codec<ExtractionDefinitionNotFoundBehavior> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ExtractionDefinitionNotFoundBehavior> =>
      Schema_Struct({
        Behavior: NotFoundBehaviorType,
        DefaultValue: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(1024),
            ),
          ),
        ),
      }).annotate({ identifier: "ExtractionDefinitionNotFoundBehavior" }),
  );

export type ExtractionDefinitionNotFoundBehavior = {
  readonly Behavior: NotFoundBehaviorType;
  readonly DefaultValue?: typeof Schema_String.Type;
};

export const RecurrencePattern: Schema_Codec<RecurrencePattern> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RecurrencePattern> =>
      Schema_Struct({
        Frequency: RecurrenceFrequency,
        Interval: Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(6).annotate({
            expected: "a value less than or equal to 6",
          }),
        ),
        ByMonth: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_Number.check(
                Schema_isFinite(),
                Schema_isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
                Schema_isLessThanOrEqualTo(12).annotate({
                  expected: "a value less than or equal to 12",
                }),
              ),
            ),
          ),
        ),
        ByMonthDay: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_Number.check(
                Schema_isFinite(),
                Schema_isGreaterThanOrEqualTo(-1).annotate({
                  expected: "a value greater than or equal to -1",
                }),
                Schema_isLessThanOrEqualTo(31).annotate({
                  expected: "a value less than or equal to 31",
                }),
              ),
            ),
          ),
        ),
        ByWeekdayOccurrence: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_Number.check(
                Schema_isFinite(),
                Schema_isGreaterThanOrEqualTo(-1).annotate({
                  expected: "a value greater than or equal to -1",
                }),
                Schema_isLessThanOrEqualTo(4).annotate({
                  expected: "a value less than or equal to 4",
                }),
              ),
            ).check(Schema_isMinLength(0), Schema_isMaxLength(1)),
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

export const ParticipantCapabilities: Schema_Codec<ParticipantCapabilities> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ParticipantCapabilities> =>
      Schema_Struct({
        Video: Schema_optionalKey(optionalRestJsonMember(VideoCapability)),
        ScreenShare: Schema_optionalKey(
          optionalRestJsonMember(ScreenShareCapability),
        ),
      }).annotate({ identifier: "ParticipantCapabilities" }),
  );

export type ParticipantCapabilities = {
  readonly Video?: VideoCapability;
  readonly ScreenShare?: ScreenShareCapability;
};

export const CrossChannelBehavior: Schema_Codec<CrossChannelBehavior> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CrossChannelBehavior> =>
      Schema_Struct({
        BehaviorType: BehaviorType,
      }).annotate({ identifier: "CrossChannelBehavior" }),
  );

export type CrossChannelBehavior = {
  readonly BehaviorType: BehaviorType;
};

export const ExtractInformationActionDefinition: Schema_Codec<ExtractInformationActionDefinition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ExtractInformationActionDefinition> =>
      Schema_Struct({
        RulesExtractionDefinitions: Schema_Array(
          RulesExtractionDefinitionIdentifier,
        ),
      }).annotate({ identifier: "ExtractInformationActionDefinition" }),
  );

export type ExtractInformationActionDefinition = {
  readonly RulesExtractionDefinitions: ReadonlyArray<RulesExtractionDefinitionIdentifier>;
};

export const PreEvaluationFilter: Schema_Codec<PreEvaluationFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PreEvaluationFilter> =>
      Schema_Struct({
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

export const AdditionalEmailRecipients: Schema_Codec<AdditionalEmailRecipients> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AdditionalEmailRecipients> =>
      Schema_Struct({
        ToList: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(EmailRecipient)),
        ),
        CcList: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(EmailRecipient)),
        ),
      }).annotate({ identifier: "AdditionalEmailRecipients" }),
  );

export type AdditionalEmailRecipients = {
  readonly ToList?: ReadonlyArray<EmailRecipient>;
  readonly CcList?: ReadonlyArray<EmailRecipient>;
};

export const ParticipantMetrics: Schema_Codec<ParticipantMetrics> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ParticipantMetrics> =>
      Schema_Struct({
        ParticipantId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        ParticipantType: Schema_optionalKey(
          optionalRestJsonMember(ParticipantType),
        ),
        ConversationAbandon: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        MessagesSent: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        NumResponses: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        MessageLengthInChars: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        TotalResponseTimeInMillis: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.check(
              Schema_isFinite(),
              Schema_isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
            ),
          ),
        ),
        MaxResponseTimeInMillis: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.check(
              Schema_isFinite(),
              Schema_isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
            ),
          ),
        ),
        LastMessageTimestamp: Schema_optionalKey(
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

export const RecordingInfo: Schema_Codec<RecordingInfo> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RecordingInfo> =>
      Schema_Struct({
        StorageType: Schema_optionalKey(optionalRestJsonMember(StorageType)),
        Location: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(1024),
            ),
          ),
        ),
        MediaStreamType: Schema_optionalKey(
          optionalRestJsonMember(MediaStreamType),
        ),
        ParticipantType: Schema_optionalKey(
          optionalRestJsonMember(ParticipantType),
        ),
        FragmentStartNumber: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(128),
            ),
          ),
        ),
        FragmentStopNumber: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(128),
            ),
          ),
        ),
        StartTimestamp: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        StopTimestamp: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        Status: Schema_optionalKey(optionalRestJsonMember(RecordingStatus)),
        DeletionReason: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        UnprocessedTranscriptLocation: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(1024),
            ),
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

export const ReplicationStatusSummary: Schema_Codec<ReplicationStatusSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ReplicationStatusSummary> =>
      Schema_Struct({
        Region: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(8),
              Schema_isMaxCodePoints(31),
              schemaPattern_9,
            ),
          ),
        ),
        ReplicationStatus: Schema_optionalKey(
          optionalRestJsonMember(InstanceReplicationStatus),
        ),
        ReplicationStatusReason: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(1024),
            ),
          ),
        ),
      }).annotate({ identifier: "ReplicationStatusSummary" }),
  );

export type ReplicationStatusSummary = {
  readonly Region?: typeof Schema_String.Type;
  readonly ReplicationStatus?: InstanceReplicationStatus;
  readonly ReplicationStatusReason?: typeof Schema_String.Type;
};

export const AvailableFilter: Schema_Codec<AvailableFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AvailableFilter> =>
      Schema_Struct({
        Id: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(100),
            ),
          ),
        ),
        Type: Schema_optionalKey(optionalRestJsonMember(AvailableFilterType)),
      }).annotate({ identifier: "AvailableFilter" }),
  );

export type AvailableFilter = {
  readonly Id?: typeof Schema_String.Type;
  readonly Type?: AvailableFilterType;
};

export const PhoneNumberStatus: Schema_Codec<PhoneNumberStatus> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PhoneNumberStatus> =>
      Schema_Struct({
        Status: Schema_optionalKey(
          optionalRestJsonMember(PhoneNumberWorkflowStatus),
        ),
        Message: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(255),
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

export const Dimensions: Schema_Codec<Dimensions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<Dimensions> =>
      Schema_Struct({
        Queue: Schema_optionalKey(optionalRestJsonMember(QueueReference)),
        Channel: Schema_optionalKey(optionalRestJsonMember(Channel)),
        RoutingProfile: Schema_optionalKey(
          optionalRestJsonMember(RoutingProfileReference),
        ),
        RoutingStepExpression: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(3000),
            ),
          ),
        ),
        AgentStatus: Schema_optionalKey(
          optionalRestJsonMember(AgentStatusIdentifier),
        ),
        Subtype: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(100),
            ),
          ),
        ),
        ValidationTestType: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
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

export const ContactFilter: Schema_Codec<ContactFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ContactFilter> =>
      Schema_Struct({
        ContactStates: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(ContactState).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(9),
            ),
          ),
        ),
      }).annotate({ identifier: "ContactFilter" }),
  );

export type ContactFilter = {
  readonly ContactStates?: ReadonlyArray<ContactState>;
};

export const AgentContactReference: Schema_Codec<AgentContactReference> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AgentContactReference> =>
      Schema_Struct({
        ContactId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        Channel: Schema_optionalKey(optionalRestJsonMember(Channel)),
        InitiationMethod: Schema_optionalKey(
          optionalRestJsonMember(ContactInitiationMethod),
        ),
        AgentContactState: Schema_optionalKey(
          optionalRestJsonMember(ContactState),
        ),
        StateStartTimestamp: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        ConnectedToAgentTimestamp: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        Queue: Schema_optionalKey(optionalRestJsonMember(QueueReference)),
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

export const HierarchyPathReference: Schema_Codec<HierarchyPathReference> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<HierarchyPathReference> =>
      Schema_Struct({
        LevelOne: Schema_optionalKey(
          optionalRestJsonMember(HierarchyGroupSummaryReference),
        ),
        LevelTwo: Schema_optionalKey(
          optionalRestJsonMember(HierarchyGroupSummaryReference),
        ),
        LevelThree: Schema_optionalKey(
          optionalRestJsonMember(HierarchyGroupSummaryReference),
        ),
        LevelFour: Schema_optionalKey(
          optionalRestJsonMember(HierarchyGroupSummaryReference),
        ),
        LevelFive: Schema_optionalKey(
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

export const OverrideHour: Schema_Codec<OverrideHour> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<OverrideHour> =>
      Schema_Struct({
        Start: Schema_optionalKey(optionalRestJsonMember(OverrideTimeSlice)),
        End: Schema_optionalKey(optionalRestJsonMember(OverrideTimeSlice)),
        OverrideName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_13)),
        ),
        OperationalStatus: Schema_optionalKey(
          optionalRestJsonMember(OperationalStatus),
        ),
      }).annotate({ identifier: "OverrideHour" }),
  );

export type OverrideHour = {
  readonly Start?: OverrideTimeSlice;
  readonly End?: OverrideTimeSlice;
  readonly OverrideName?: typeof Schema_String.Type;
  readonly OperationalStatus?: OperationalStatus;
};

export const Threshold: Schema_Codec<Threshold> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<Threshold> =>
      Schema_Struct({
        Comparison: Schema_optionalKey(optionalRestJsonMember(Comparison)),
        ThresholdValue: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
      }).annotate({ identifier: "Threshold" }),
  );

export type Threshold = {
  readonly Comparison?: Comparison;
  readonly ThresholdValue?: typeof Schema_Number.Type;
};

export const FilterV2StringCondition: Schema_Codec<FilterV2StringCondition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FilterV2StringCondition> =>
      Schema_Struct({
        Comparison: Schema_optionalKey(
          optionalRestJsonMember(FilterV2StringConditionComparisonOperator),
        ),
      }).annotate({ identifier: "FilterV2StringCondition" }),
  );

export type FilterV2StringCondition = {
  readonly Comparison?: FilterV2StringConditionComparisonOperator;
};

export const EvaluationContactParticipant: Schema_Codec<EvaluationContactParticipant> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationContactParticipant> =>
      Schema_Struct({
        ContactParticipantRole: Schema_optionalKey(
          optionalRestJsonMember(ContactParticipantRole),
        ),
        ContactParticipantId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(500),
            ),
          ),
        ),
      }).annotate({ identifier: "EvaluationContactParticipant" }),
  );

export type EvaluationContactParticipant = {
  readonly ContactParticipantRole?: ContactParticipantRole;
  readonly ContactParticipantId?: typeof Schema_String.Type;
};

export const EvaluationSearchMetadata: Schema_Codec<EvaluationSearchMetadata> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationSearchMetadata> =>
      Schema_Struct({
        ContactId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
        ),
        EvaluatorArn: Schema_String,
        ContactAgentId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(500),
            ),
          ),
        ),
        CalibrationSessionId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(500),
            ),
          ),
        ),
        ScorePercentage: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double", default: 0 }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        ScoreAutomaticFail: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        ScoreNotApplicable: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        AutoEvaluationEnabled: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        AutoEvaluationStatus: Schema_optionalKey(
          optionalRestJsonMember(AutoEvaluationStatus),
        ),
        AcknowledgedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        AcknowledgedBy: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        AcknowledgerComment: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(3072),
            ),
          ),
        ),
        SamplingJobId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(500),
            ),
          ),
        ),
        ReviewId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(500),
            ),
          ),
        ),
        ContactParticipantRole: Schema_optionalKey(
          optionalRestJsonMember(ContactParticipantRole),
        ),
        ContactParticipantId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(500),
            ),
          ),
        ),
        EarnedPoints: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        MaxBasePoint: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        PerformanceCategory: Schema_optionalKey(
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

export const EvaluationFormAIVersionLifecycle: Schema_Codec<EvaluationFormAIVersionLifecycle> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationFormAIVersionLifecycle> =>
      Schema_Struct({
        Status: EvaluationFormAIVersionStatus,
        StartOfLifeTime: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        EndOfLifeTime: Schema_optionalKey(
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

export const ControlPlaneTagFilter: Schema_Codec<ControlPlaneTagFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ControlPlaneTagFilter> =>
      Schema_Struct({
        OrConditions: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(Schema_Array(TagCondition))),
        ),
        AndConditions: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(TagCondition)),
        ),
        TagCondition: Schema_optionalKey(optionalRestJsonMember(TagCondition)),
      }).annotate({ identifier: "ControlPlaneTagFilter" }),
  );

export type ControlPlaneTagFilter = {
  readonly OrConditions?: ReadonlyArray<ReadonlyArray<TagCondition>>;
  readonly AndConditions?: ReadonlyArray<TagCondition>;
  readonly TagCondition?: TagCondition;
};

export const CategoriesAttributeAndCondition: Schema_Codec<CategoriesAttributeAndCondition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CategoriesAttributeAndCondition> =>
      Schema_Struct({
        TagConditions: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(TagCondition)),
        ),
      }).annotate({ identifier: "CategoriesAttributeAndCondition" }),
  );

export type CategoriesAttributeAndCondition = {
  readonly TagConditions?: ReadonlyArray<TagCondition>;
};

export const CommonAttributeAndCondition: Schema_Codec<CommonAttributeAndCondition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CommonAttributeAndCondition> =>
      Schema_Struct({
        TagConditions: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(TagCondition)),
        ),
      }).annotate({ identifier: "CommonAttributeAndCondition" }),
  );

export type CommonAttributeAndCondition = {
  readonly TagConditions?: ReadonlyArray<TagCondition>;
};

export const RuleAttributeAndCondition: Schema_Codec<RuleAttributeAndCondition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RuleAttributeAndCondition> =>
      Schema_Struct({
        TagConditions: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(TagCondition)),
        ),
      }).annotate({ identifier: "RuleAttributeAndCondition" }),
  );

export type RuleAttributeAndCondition = {
  readonly TagConditions?: ReadonlyArray<TagCondition>;
};

export const RealTimeContactAnalysisSegmentEvent: Schema_Codec<RealTimeContactAnalysisSegmentEvent> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RealTimeContactAnalysisSegmentEvent> =>
      Schema_Struct({
        Id: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
        ),
        ParticipantId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        ParticipantRole: Schema_optionalKey(
          optionalRestJsonMember(ParticipantRole),
        ),
        DisplayName: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        EventType: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
        ),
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

export const RealTimeContactAnalysisSegmentPostContactSummary: Schema_Codec<RealTimeContactAnalysisSegmentPostContactSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RealTimeContactAnalysisSegmentPostContactSummary> =>
      Schema_Struct({
        Content: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(1270),
            ),
          ),
        ),
        Status: RealTimeContactAnalysisPostContactSummaryStatus,
        FailureCode: Schema_optionalKey(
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

export const StringCondition: Schema_Codec<StringCondition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<StringCondition> =>
      Schema_Struct({
        FieldName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Value: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        ComparisonType: Schema_optionalKey(
          optionalRestJsonMember(StringComparisonType),
        ),
      }).annotate({ identifier: "StringCondition" }),
  );

export type StringCondition = {
  readonly FieldName?: typeof Schema_String.Type;
  readonly Value?: typeof Schema_String.Type;
  readonly ComparisonType?: StringComparisonType;
};

export const TagSearchCondition: Schema_Codec<TagSearchCondition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TagSearchCondition> =>
      Schema_Struct({
        tagKey: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(128),
            ),
          ),
        ),
        tagValue: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        tagKeyComparisonType: Schema_optionalKey(
          optionalRestJsonMember(StringComparisonType),
        ),
        tagValueComparisonType: Schema_optionalKey(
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

export const NumberCondition: Schema_Codec<NumberCondition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<NumberCondition> =>
      Schema_Struct({
        FieldName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        MinValue: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        MaxValue: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        ComparisonType: Schema_optionalKey(
          optionalRestJsonMember(NumberComparisonType),
        ),
      }).annotate({ identifier: "NumberCondition" }),
  );

export type NumberCondition = {
  readonly FieldName?: typeof Schema_String.Type;
  readonly MinValue?: typeof Schema_Number.Type;
  readonly MaxValue?: typeof Schema_Number.Type;
  readonly ComparisonType?: NumberComparisonType;
};

export const BooleanCondition: Schema_Codec<BooleanCondition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<BooleanCondition> =>
      Schema_Struct({
        FieldName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        ComparisonType: Schema_optionalKey(
          optionalRestJsonMember(BooleanComparisonType),
        ),
      }).annotate({ identifier: "BooleanCondition" }),
  );

export type BooleanCondition = {
  readonly FieldName?: typeof Schema_String.Type;
  readonly ComparisonType?: BooleanComparisonType;
};

export const DateTimeCondition: Schema_Codec<DateTimeCondition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DateTimeCondition> =>
      Schema_Struct({
        FieldName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        MinValue: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_52)),
        ),
        MaxValue: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_52)),
        ),
        ComparisonType: Schema_optionalKey(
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

export const DecimalCondition: Schema_Codec<DecimalCondition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DecimalCondition> =>
      Schema_Struct({
        FieldName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        MinValue: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        MaxValue: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        ComparisonType: Schema_optionalKey(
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

export const NameCriteria: Schema_Codec<NameCriteria> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<NameCriteria> =>
      Schema_Struct({
        SearchText: Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(100)),
        MatchType: SearchContactsMatchType,
      }).annotate({ identifier: "NameCriteria" }),
  );

export type NameCriteria = {
  readonly SearchText: ReadonlyArray<typeof Schema_String.Type>;
  readonly MatchType: SearchContactsMatchType;
};

export const TranscriptCriteria: Schema_Codec<TranscriptCriteria> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TranscriptCriteria> =>
      Schema_Struct({
        ParticipantRole: ParticipantRole,
        SearchText: Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(100)),
        MatchType: SearchContactsMatchType,
      }).annotate({ identifier: "TranscriptCriteria" }),
  );

export type TranscriptCriteria = {
  readonly ParticipantRole: ParticipantRole;
  readonly SearchText: ReadonlyArray<typeof Schema_String.Type>;
  readonly MatchType: SearchContactsMatchType;
};

export const SearchableAgentCriteriaStep: Schema_Codec<SearchableAgentCriteriaStep> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SearchableAgentCriteriaStep> =>
      Schema_Struct({
        AgentIds: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_String.check(
                Schema_isMinLength(1),
                Schema_isMaxCodePoints(256),
              ),
            ).check(Schema_isMinLength(0), Schema_isMaxLength(100)),
          ),
        ),
        MatchType: Schema_optionalKey(
          optionalRestJsonMember(SearchContactsMatchType),
        ),
      }).annotate({ identifier: "SearchableAgentCriteriaStep" }),
  );

export type SearchableAgentCriteriaStep = {
  readonly AgentIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly MatchType?: SearchContactsMatchType;
};

export const SearchableContactAttributes: Schema_Codec<SearchableContactAttributes> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SearchableContactAttributes> =>
      Schema_Struct({
        Criteria: Schema_Array(SearchableContactAttributesCriteria).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(15),
        ),
        MatchType: Schema_optionalKey(
          optionalRestJsonMember(SearchContactsMatchType),
        ),
      }).annotate({ identifier: "SearchableContactAttributes" }),
  );

export type SearchableContactAttributes = {
  readonly Criteria: ReadonlyArray<SearchableContactAttributesCriteria>;
  readonly MatchType?: SearchContactsMatchType;
};

export const SearchableSegmentAttributes: Schema_Codec<SearchableSegmentAttributes> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SearchableSegmentAttributes> =>
      Schema_Struct({
        Criteria: Schema_Array(SearchableSegmentAttributesCriteria).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(15),
        ),
        MatchType: Schema_optionalKey(
          optionalRestJsonMember(SearchContactsMatchType),
        ),
      }).annotate({ identifier: "SearchableSegmentAttributes" }),
  );

export type SearchableSegmentAttributes = {
  readonly Criteria: ReadonlyArray<SearchableSegmentAttributesCriteria>;
  readonly MatchType?: SearchContactsMatchType;
};

export const ContactSearchSummaryAiAgentInfo: Schema_Codec<ContactSearchSummaryAiAgentInfo> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ContactSearchSummaryAiAgentInfo> =>
      Schema_Struct({
        AiAgentVersionId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(128),
            ),
          ),
        ),
        AiAgentEscalated: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        AiUseCase: Schema_optionalKey(optionalRestJsonMember(AiUseCase)),
      }).annotate({ identifier: "ContactSearchSummaryAiAgentInfo" }),
  );

export type ContactSearchSummaryAiAgentInfo = {
  readonly AiAgentVersionId?: typeof Schema_String.Type;
  readonly AiAgentEscalated?: typeof Schema_Boolean.Type;
  readonly AiUseCase?: AiUseCase;
};

export const AiAgentInfo: Schema_Codec<AiAgentInfo> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AiAgentInfo> =>
      Schema_Struct({
        AiUseCase: Schema_optionalKey(optionalRestJsonMember(AiUseCase)),
        AiAgentVersionId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(128),
            ),
          ),
        ),
        AiAgentEscalated: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
      }).annotate({ identifier: "AiAgentInfo" }),
  );

export type AiAgentInfo = {
  readonly AiUseCase?: AiUseCase;
  readonly AiAgentVersionId?: typeof Schema_String.Type;
  readonly AiAgentEscalated?: typeof Schema_Boolean.Type;
};

export const AiAgentSearchCriteria: Schema_Codec<AiAgentSearchCriteria> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AiAgentSearchCriteria> =>
      Schema_Struct({
        Id: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(128),
              schemaPattern_49,
            ),
          ),
        ),
        VersionNumber: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        AiAgentEscalated: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        AiUseCase: Schema_optionalKey(optionalRestJsonMember(AiUseCase)),
      }).annotate({ identifier: "AiAgentSearchCriteria" }),
  );

export type AiAgentSearchCriteria = {
  readonly Id?: typeof Schema_String.Type;
  readonly VersionNumber?: typeof Schema_Number.Type;
  readonly AiAgentEscalated?: typeof Schema_Boolean.Type;
  readonly AiUseCase?: AiUseCase;
};

export const DateCondition: Schema_Codec<DateCondition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DateCondition> =>
      Schema_Struct({
        FieldName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Value: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_15)),
        ),
        ComparisonType: Schema_optionalKey(
          optionalRestJsonMember(DateComparisonType),
        ),
      }).annotate({ identifier: "DateCondition" }),
  );

export type DateCondition = {
  readonly FieldName?: typeof Schema_String.Type;
  readonly Value?: typeof Schema_String.Type;
  readonly ComparisonType?: DateComparisonType;
};

export const HierarchyGroupCondition: Schema_Codec<HierarchyGroupCondition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<HierarchyGroupCondition> =>
      Schema_Struct({
        Value: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        HierarchyGroupMatchType: Schema_optionalKey(
          optionalRestJsonMember(HierarchyGroupMatchType),
        ),
      }).annotate({ identifier: "HierarchyGroupCondition" }),
  );

export type HierarchyGroupCondition = {
  readonly Value?: typeof Schema_String.Type;
  readonly HierarchyGroupMatchType?: HierarchyGroupMatchType;
};

export const SentimentConfiguration: Schema_Codec<SentimentConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SentimentConfiguration> =>
      Schema_Struct({
        Behavior: Behavior,
      }).annotate({ identifier: "SentimentConfiguration" }),
  );

export type SentimentConfiguration = {
  readonly Behavior: Behavior;
};

export const RulesConfiguration: Schema_Codec<RulesConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RulesConfiguration> =>
      Schema_Struct({
        Behavior: Schema_optionalKey(optionalRestJsonMember(Behavior)),
      }).annotate({ identifier: "RulesConfiguration" }),
  );

export type RulesConfiguration = {
  readonly Behavior?: Behavior;
};

export const RedactionConfiguration: Schema_Codec<RedactionConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RedactionConfiguration> =>
      Schema_Struct({
        Behavior: Behavior,
        Policy: Policy,
        Entities: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(Schema_isMinLength(1))),
          ),
        ),
        MaskMode: Schema_optionalKey(optionalRestJsonMember(MaskMode)),
      }).annotate({ identifier: "RedactionConfiguration" }),
  );

export type RedactionConfiguration = {
  readonly Behavior: Behavior;
  readonly Policy: Policy;
  readonly Entities?: ReadonlyArray<typeof Schema_String.Type>;
  readonly MaskMode?: MaskMode;
};

export const SummaryConfiguration: Schema_Codec<SummaryConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SummaryConfiguration> =>
      Schema_Struct({
        SummaryModes: Schema_Array(SummaryMode).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(2),
        ),
      }).annotate({ identifier: "SummaryConfiguration" }),
  );

export type SummaryConfiguration = {
  readonly SummaryModes: ReadonlyArray<SummaryMode>;
};

export const InboundRawMessage: Schema_Codec<InboundRawMessage> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<InboundRawMessage> =>
      Schema_Struct({
        Subject: Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(998),
        ),
        Body: Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(5242880),
        ),
        ContentType: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
        ),
        Headers: Schema_optionalKey(optionalRestJsonMember(EmailHeaders)),
      }).annotate({ identifier: "InboundRawMessage" }),
  );

export type InboundRawMessage = {
  readonly Subject: typeof Schema_String.Type;
  readonly Body: typeof Schema_String.Type;
  readonly ContentType: typeof Schema_String.Type;
  readonly Headers?: EmailHeaders;
};

export const EvaluationAnswerInput: Schema_Codec<EvaluationAnswerInput> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationAnswerInput> =>
      Schema_Struct({
        Value: Schema_optionalKey(optionalRestJsonMember(EvaluationAnswerData)),
      }).annotate({ identifier: "EvaluationAnswerInput" }),
  );

export type EvaluationAnswerInput = {
  readonly Value?: EvaluationAnswerData;
};

export const EncryptionConfig: Schema_Codec<EncryptionConfig> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EncryptionConfig> =>
      Schema_Struct({
        EncryptionType: EncryptionType,
        KeyId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
        ),
      }).annotate({ identifier: "EncryptionConfig" }),
  );

export type EncryptionConfig = {
  readonly EncryptionType: EncryptionType;
  readonly KeyId: typeof Schema_String.Type;
};

export const EvaluationFormMetricConfiguration: Schema_Codec<EvaluationFormMetricConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationFormMetricConfiguration> =>
      Schema_Struct({
        MetricType: EvaluationFormMetricType,
        MetricName: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_54,
        ),
      }).annotate({ identifier: "EvaluationFormMetricConfiguration" }),
  );

export type EvaluationFormMetricConfiguration = {
  readonly MetricType: EvaluationFormMetricType;
  readonly MetricName: typeof Schema_String.Type;
};

export const CrossChannelWorkloadBehavior: Schema_Codec<CrossChannelWorkloadBehavior> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CrossChannelWorkloadBehavior> =>
      Schema_Struct({
        ChannelWorkloadBehaviorType: Schema_optionalKey(
          optionalRestJsonMember(ChannelWorkloadBehaviorType),
        ),
      }).annotate({ identifier: "CrossChannelWorkloadBehavior" }),
  );

export type CrossChannelWorkloadBehavior = {
  readonly ChannelWorkloadBehaviorType?: ChannelWorkloadBehaviorType;
};

export const NotificationRecipientType: Schema_Codec<NotificationRecipientType> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<NotificationRecipientType> =>
      Schema_Struct({
        UserTags: Schema_optionalKey(optionalRestJsonMember(UserTagMap)),
        UserIds: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(Schema_String)),
        ),
      }).annotate({ identifier: "NotificationRecipientType" }),
  );

export type NotificationRecipientType = {
  readonly UserTags?: UserTagMap;
  readonly UserIds?: ReadonlyArray<typeof Schema_String.Type>;
};

export const WorkspaceThemePalette: Schema_Codec<WorkspaceThemePalette> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<WorkspaceThemePalette> =>
      Schema_Struct({
        Header: Schema_optionalKey(optionalRestJsonMember(PaletteHeader)),
        Navigation: Schema_optionalKey(
          optionalRestJsonMember(PaletteNavigation),
        ),
        Canvas: Schema_optionalKey(optionalRestJsonMember(PaletteCanvas)),
        Primary: Schema_optionalKey(optionalRestJsonMember(PalettePrimary)),
      }).annotate({ identifier: "WorkspaceThemePalette" }),
  );

export type WorkspaceThemePalette = {
  readonly Header?: PaletteHeader;
  readonly Navigation?: PaletteNavigation;
  readonly Canvas?: PaletteCanvas;
  readonly Primary?: PalettePrimary;
};

export const WorkspaceThemeImages: Schema_Codec<WorkspaceThemeImages> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<WorkspaceThemeImages> =>
      Schema_Struct({
        Logo: Schema_optionalKey(optionalRestJsonMember(ImagesLogo)),
      }).annotate({ identifier: "WorkspaceThemeImages" }),
  );

export type WorkspaceThemeImages = {
  readonly Logo?: ImagesLogo;
};

export const HierarchyGroups: Schema_Codec<HierarchyGroups> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<HierarchyGroups> =>
      Schema_Struct({
        Level1: Schema_optionalKey(optionalRestJsonMember(AgentHierarchyGroup)),
        Level2: Schema_optionalKey(optionalRestJsonMember(AgentHierarchyGroup)),
        Level3: Schema_optionalKey(optionalRestJsonMember(AgentHierarchyGroup)),
        Level4: Schema_optionalKey(optionalRestJsonMember(AgentHierarchyGroup)),
        Level5: Schema_optionalKey(optionalRestJsonMember(AgentHierarchyGroup)),
      }).annotate({ identifier: "HierarchyGroups" }),
  );

export type HierarchyGroups = {
  readonly Level1?: AgentHierarchyGroup;
  readonly Level2?: AgentHierarchyGroup;
  readonly Level3?: AgentHierarchyGroup;
  readonly Level4?: AgentHierarchyGroup;
  readonly Level5?: AgentHierarchyGroup;
};

export const StateTransition: Schema_Codec<StateTransition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<StateTransition> =>
      Schema_Struct({
        State: Schema_optionalKey(optionalRestJsonMember(ParticipantState)),
        StateStartTimestamp: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        StateEndTimestamp: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
      }).annotate({ identifier: "StateTransition" }),
  );

export type StateTransition = {
  readonly State?: ParticipantState;
  readonly StateStartTimestamp?: typeof Schema_Number.Type;
  readonly StateEndTimestamp?: typeof Schema_Number.Type;
};

export const AgentQualityMetrics: Schema_Codec<AgentQualityMetrics> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AgentQualityMetrics> =>
      Schema_Struct({
        Audio: Schema_optionalKey(
          optionalRestJsonMember(AudioQualityMetricsInfo),
        ),
      }).annotate({ identifier: "AgentQualityMetrics" }),
  );

export type AgentQualityMetrics = {
  readonly Audio?: AudioQualityMetricsInfo;
};

export const CustomerQualityMetrics: Schema_Codec<CustomerQualityMetrics> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CustomerQualityMetrics> =>
      Schema_Struct({
        Audio: Schema_optionalKey(
          optionalRestJsonMember(AudioQualityMetricsInfo),
        ),
      }).annotate({ identifier: "CustomerQualityMetrics" }),
  );

export type CustomerQualityMetrics = {
  readonly Audio?: AudioQualityMetricsInfo;
};

export const ContactEvaluation: Schema_Codec<ContactEvaluation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ContactEvaluation> =>
      Schema_Struct({
        FormId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        EvaluationArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        Status: Schema_optionalKey(optionalRestJsonMember(Status)),
        StartTimestamp: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        EndTimestamp: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        DeleteTimestamp: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        ExportLocation: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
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

export const EvaluationReviewMetadata: Schema_Codec<EvaluationReviewMetadata> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationReviewMetadata> =>
      Schema_Struct({
        ReviewId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(500),
            ),
          ),
        ),
        RequestedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        RequestedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        CreatedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double", default: 0 }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        CreatedBy: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.annotate({ default: "n/a" })),
        ),
        ReviewRequestComments: Schema_Array(
          EvaluationReviewRequestComment,
        ).check(Schema_isMinLength(0), Schema_isMaxLength(1)),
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

export const RealTimeContactAnalysisTranscriptItemRedaction: Schema_Codec<RealTimeContactAnalysisTranscriptItemRedaction> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RealTimeContactAnalysisTranscriptItemRedaction> =>
      Schema_Struct({
        CharacterOffsets: Schema_optionalKey(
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

export const RealTimeContactAnalysisTranscriptItemWithContent: Schema_Codec<RealTimeContactAnalysisTranscriptItemWithContent> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RealTimeContactAnalysisTranscriptItemWithContent> =>
      Schema_Struct({
        Content: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(16384),
            ),
          ),
        ),
        Id: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
        ),
        CharacterOffsets: Schema_optionalKey(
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

export const RealTimeContactAnalysisTranscriptItemWithCharacterOffsets: Schema_Codec<RealTimeContactAnalysisTranscriptItemWithCharacterOffsets> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RealTimeContactAnalysisTranscriptItemWithCharacterOffsets> =>
      Schema_Struct({
        Id: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
        ),
        CharacterOffsets: Schema_optionalKey(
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

export const RealTimeContactAnalysisAttachment: Schema_Codec<RealTimeContactAnalysisAttachment> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RealTimeContactAnalysisAttachment> =>
      Schema_Struct({
        AttachmentName: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
        ),
        ContentType: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(255),
            ),
          ),
        ),
        AttachmentId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
        ),
        Status: Schema_optionalKey(optionalRestJsonMember(ArtifactStatus)),
      }).annotate({ identifier: "RealTimeContactAnalysisAttachment" }),
  );

export type RealTimeContactAnalysisAttachment = {
  readonly AttachmentName: typeof Schema_String.Type;
  readonly ContentType?: typeof Schema_String.Type;
  readonly AttachmentId: typeof Schema_String.Type;
  readonly Status?: ArtifactStatus;
};

export const ContactEvaluationAttributeCondition: Schema_Codec<ContactEvaluationAttributeCondition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ContactEvaluationAttributeCondition> =>
      Schema_Struct({
        AttributeKey: Schema_optionalKey(
          optionalRestJsonMember(ContactEvaluationAttributeKey),
        ),
        AttributeValue: Schema_optionalKey(
          optionalRestJsonMember(ContactEvaluationAttributeValue),
        ),
        ComparisonType: Schema_optionalKey(
          optionalRestJsonMember(ContactEvaluationAttributeComparisonType),
        ),
      }).annotate({ identifier: "ContactEvaluationAttributeCondition" }),
  );

export type ContactEvaluationAttributeCondition = {
  readonly AttributeKey?: ContactEvaluationAttributeKey;
  readonly AttributeValue?: ContactEvaluationAttributeValue;
  readonly ComparisonType?: ContactEvaluationAttributeComparisonType;
};

export const RecommenderConfig: Schema_Codec<RecommenderConfig> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RecommenderConfig> =>
      Schema_Struct({
        DomainName: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
        ),
        RecommenderName: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
        ),
        Context: Schema_optionalKey(optionalRestJsonMember(RecommenderContext)),
      }).annotate({ identifier: "RecommenderConfig" }),
  );

export type RecommenderConfig = {
  readonly DomainName: typeof Schema_String.Type;
  readonly RecommenderName: typeof Schema_String.Type;
  readonly Context?: RecommenderContext;
};

export const MetricFilterNumberCondition: Schema_Codec<MetricFilterNumberCondition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<MetricFilterNumberCondition> =>
      Schema_Struct({
        Comparison: MetricFilterNumberConditionComparison,
        Values: Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      }).annotate({ identifier: "MetricFilterNumberCondition" }),
  );

export type MetricFilterNumberCondition = {
  readonly Comparison: MetricFilterNumberConditionComparison;
  readonly Values: ReadonlyArray<typeof Schema_Number.Type>;
};

export const MetricFilterStringCondition: Schema_Codec<MetricFilterStringCondition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<MetricFilterStringCondition> =>
      Schema_Struct({
        Comparison: MetricFilterStringConditionComparison,
        Values: Schema_Array(Schema_String).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      }).annotate({ identifier: "MetricFilterStringCondition" }),
  );

export type MetricFilterStringCondition = {
  readonly Comparison: MetricFilterStringConditionComparison;
  readonly Values: ReadonlyArray<typeof Schema_String.Type>;
};

export const MetricFilterBooleanCondition: Schema_Codec<MetricFilterBooleanCondition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<MetricFilterBooleanCondition> =>
      Schema_Struct({
        Comparison: MetricFilterBooleanConditionComparison,
      }).annotate({ identifier: "MetricFilterBooleanCondition" }),
  );

export type MetricFilterBooleanCondition = {
  readonly Comparison: MetricFilterBooleanConditionComparison;
};

export const FieldValueUnion: Schema_Codec<FieldValueUnion> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FieldValueUnion> =>
      Schema_Struct({
        BooleanValue: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        DoubleValue: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        EmptyValue: Schema_optionalKey(optionalRestJsonMember(EmptyFieldValue)),
        StringValue: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(500),
            ),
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

export const PrimaryAttributeValue: Schema_Codec<PrimaryAttributeValue> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PrimaryAttributeValue> =>
      Schema_Struct({
        AccessType: Schema_optionalKey(optionalRestJsonMember(AccessType)),
        AttributeName: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(127),
              schemaPattern_56,
            ),
          ),
        ),
        Values: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern_57)).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(2),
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

export const FontFamily: Schema_Codec<FontFamily> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FontFamily> =>
      Schema_Struct({
        Default: Schema_optionalKey(
          optionalRestJsonMember(WorkspaceFontFamily),
        ),
      }).annotate({ identifier: "FontFamily" }),
  );

export type FontFamily = {
  readonly Default?: WorkspaceFontFamily;
};

export const SearchContactsTimestampCondition: Schema_Codec<SearchContactsTimestampCondition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SearchContactsTimestampCondition> =>
      Schema_Struct({
        Type: SearchContactsTimeRangeType,
        ConditionType: SearchContactsTimeRangeConditionType,
      }).annotate({ identifier: "SearchContactsTimestampCondition" }),
  );

export type SearchContactsTimestampCondition = {
  readonly Type: SearchContactsTimeRangeType;
  readonly ConditionType: SearchContactsTimeRangeConditionType;
};

export const Preview: Schema_Codec<Preview> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Preview> =>
    Schema_Struct({
      PostAcceptTimeoutConfig: PostAcceptTimeoutConfig,
      AllowedUserActions: Schema_Array(AllowedUserAction),
    }).annotate({ identifier: "Preview" }),
);

export type Preview = {
  readonly PostAcceptTimeoutConfig: PostAcceptTimeoutConfig;
  readonly AllowedUserActions: ReadonlyArray<AllowedUserAction>;
};

export const AudioFeatures: Schema_Codec<AudioFeatures> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AudioFeatures> =>
      Schema_Struct({
        EchoReduction: Schema_optionalKey(
          optionalRestJsonMember(MeetingFeatureStatus),
        ),
      }).annotate({ identifier: "AudioFeatures" }),
  );

export type AudioFeatures = {
  readonly EchoReduction?: MeetingFeatureStatus;
};

export const ParticipantTimerValue: Schema_Codec<ParticipantTimerValue> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ParticipantTimerValue> =>
      Schema_Union(
        [
          Schema_Struct({
            ParticipantTimerAction: ParticipantTimerAction,
          }).annotate({ title: "ParticipantTimerAction" }),
          Schema_Struct({
            ParticipantTimerDurationInMinutes: Schema_Number.check(
              Schema_isFinite(),
              Schema_isGreaterThanOrEqualTo(2).annotate({
                expected: "a value greater than or equal to 2",
              }),
              Schema_isLessThanOrEqualTo(480).annotate({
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

export const EvaluationFormNumericQuestionOption: Schema_Codec<EvaluationFormNumericQuestionOption> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationFormNumericQuestionOption> =>
      Schema_Struct({
        MinValue: Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
        ),
        MaxValue: Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
        ),
        Score: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
          ),
        ),
        AutomaticFail: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        AutomaticFailConfiguration: Schema_optionalKey(
          optionalRestJsonMember(AutomaticFailConfiguration),
        ),
        PointsConfiguration: Schema_optionalKey(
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

export const EvaluationFormSingleSelectQuestionOption: Schema_Codec<EvaluationFormSingleSelectQuestionOption> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationFormSingleSelectQuestionOption> =>
      Schema_Struct({
        RefId: Schema_String,
        Text: Schema_String,
        Score: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
          ),
        ),
        AutomaticFail: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        AutomaticFailConfiguration: Schema_optionalKey(
          optionalRestJsonMember(AutomaticFailConfiguration),
        ),
        PointsConfiguration: Schema_optionalKey(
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

export const EvaluationFormMultiSelectQuestionOption: Schema_Codec<EvaluationFormMultiSelectQuestionOption> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationFormMultiSelectQuestionOption> =>
      Schema_Struct({
        RefId: Schema_String,
        Text: Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
        ),
        Score: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
          ),
        ),
        AutomaticFail: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        AutomaticFailConfiguration: Schema_optionalKey(
          optionalRestJsonMember(AutomaticFailConfiguration),
        ),
        PointsConfiguration: Schema_optionalKey(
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

export const EvaluationQuestionInputDetails: Schema_Codec<EvaluationQuestionInputDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationQuestionInputDetails> =>
      Schema_Struct({
        TranscriptType: Schema_optionalKey(
          optionalRestJsonMember(EvaluationTranscriptType),
        ),
      }).annotate({ identifier: "EvaluationQuestionInputDetails" }),
  );

export type EvaluationQuestionInputDetails = {
  readonly TranscriptType?: EvaluationTranscriptType;
};

export const MatchCriteria: Schema_Codec<MatchCriteria> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<MatchCriteria> =>
      Schema_Struct({
        AgentsCriteria: Schema_optionalKey(
          optionalRestJsonMember(AgentsCriteria),
        ),
      }).annotate({ identifier: "MatchCriteria" }),
  );

export type MatchCriteria = {
  readonly AgentsCriteria?: AgentsCriteria;
};

export const NumericQuestionPropertyValueAutomation: Schema_Codec<NumericQuestionPropertyValueAutomation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<NumericQuestionPropertyValueAutomation> =>
      Schema_Struct({
        Label: NumericQuestionPropertyAutomationLabel,
      }).annotate({ identifier: "NumericQuestionPropertyValueAutomation" }),
  );

export type NumericQuestionPropertyValueAutomation = {
  readonly Label: NumericQuestionPropertyAutomationLabel;
};

export const EvaluationFormQuestionAutomationAnswerSource: Schema_Codec<EvaluationFormQuestionAutomationAnswerSource> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationFormQuestionAutomationAnswerSource> =>
      Schema_Struct({
        SourceType: EvaluationFormQuestionAutomationAnswerSourceType,
      }).annotate({
        identifier: "EvaluationFormQuestionAutomationAnswerSource",
      }),
  );

export type EvaluationFormQuestionAutomationAnswerSource = {
  readonly SourceType: EvaluationFormQuestionAutomationAnswerSourceType;
};

export const SingleSelectQuestionRuleCategoryAutomation: Schema_Codec<SingleSelectQuestionRuleCategoryAutomation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SingleSelectQuestionRuleCategoryAutomation> =>
      Schema_Struct({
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

export const MultiSelectQuestionRuleCategoryAutomation: Schema_Codec<MultiSelectQuestionRuleCategoryAutomation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<MultiSelectQuestionRuleCategoryAutomation> =>
      Schema_Struct({
        Category: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(50),
        ),
        Condition: MultiSelectQuestionRuleCategoryAutomationCondition,
        OptionRefIds: Schema_Array(Schema_String),
      }).annotate({ identifier: "MultiSelectQuestionRuleCategoryAutomation" }),
  );

export type MultiSelectQuestionRuleCategoryAutomation = {
  readonly Category: typeof Schema_String.Type;
  readonly Condition: MultiSelectQuestionRuleCategoryAutomationCondition;
  readonly OptionRefIds: ReadonlyArray<typeof Schema_String.Type>;
};

export const EvaluationFormItemEnablementSource: Schema_Codec<EvaluationFormItemEnablementSource> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationFormItemEnablementSource> =>
      Schema_Struct({
        Type: EvaluationFormItemEnablementSourceType,
        RefId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      }).annotate({ identifier: "EvaluationFormItemEnablementSource" }),
  );

export type EvaluationFormItemEnablementSource = {
  readonly Type: EvaluationFormItemEnablementSourceType;
  readonly RefId?: typeof Schema_String.Type;
};

export const EvaluationFormItemEnablementSourceValue: Schema_Codec<EvaluationFormItemEnablementSourceValue> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationFormItemEnablementSourceValue> =>
      Schema_Struct({
        Type: EvaluationFormItemEnablementSourceValueType,
        RefId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      }).annotate({ identifier: "EvaluationFormItemEnablementSourceValue" }),
  );

export type EvaluationFormItemEnablementSourceValue = {
  readonly Type: EvaluationFormItemEnablementSourceValueType;
  readonly RefId?: typeof Schema_String.Type;
};

export const EvaluationTranscriptPointOfInterest: Schema_Codec<EvaluationTranscriptPointOfInterest> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationTranscriptPointOfInterest> =>
      Schema_Struct({
        MillisecondOffsets: Schema_optionalKey(
          optionalRestJsonMember(
            EvaluationSuggestedAnswerTranscriptMillisecondOffsets,
          ),
        ),
        TranscriptSegment: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
      }).annotate({ identifier: "EvaluationTranscriptPointOfInterest" }),
  );

export type EvaluationTranscriptPointOfInterest = {
  readonly MillisecondOffsets?: EvaluationSuggestedAnswerTranscriptMillisecondOffsets;
  readonly TranscriptSegment?: typeof Schema_String.Type;
};

export const TemplatedMessageConfig: Schema_Codec<TemplatedMessageConfig> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TemplatedMessageConfig> =>
      Schema_Struct({
        KnowledgeBaseId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(500),
        ),
        MessageTemplateId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(500),
        ),
        TemplateAttributes: TemplateAttributes,
      }).annotate({ identifier: "TemplatedMessageConfig" }),
  );

export type TemplatedMessageConfig = {
  readonly KnowledgeBaseId: typeof Schema_String.Type;
  readonly MessageTemplateId: typeof Schema_String.Type;
  readonly TemplateAttributes: TemplateAttributes;
};

export const RoutingProfileQueueConfig: Schema_Codec<RoutingProfileQueueConfig> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RoutingProfileQueueConfig> =>
      Schema_Struct({
        QueueReference: RoutingProfileQueueReference,
        Priority: Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(99).annotate({
            expected: "a value less than or equal to 99",
          }),
        ),
        Delay: Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(9999).annotate({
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

export const RoutingProfileManualAssignmentQueueConfig: Schema_Codec<RoutingProfileManualAssignmentQueueConfig> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RoutingProfileManualAssignmentQueueConfig> =>
      Schema_Struct({
        QueueReference: RoutingProfileQueueReference,
      }).annotate({ identifier: "RoutingProfileManualAssignmentQueueConfig" }),
  );

export type RoutingProfileManualAssignmentQueueConfig = {
  readonly QueueReference: RoutingProfileQueueReference;
};

export const ContactFlowAttributeAndCondition: Schema_Codec<ContactFlowAttributeAndCondition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ContactFlowAttributeAndCondition> =>
      Schema_Struct({
        TagConditions: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(TagCondition)),
        ),
        ContactFlowTypeCondition: Schema_optionalKey(
          optionalRestJsonMember(ContactFlowTypeCondition),
        ),
      }).annotate({ identifier: "ContactFlowAttributeAndCondition" }),
  );

export type ContactFlowAttributeAndCondition = {
  readonly TagConditions?: ReadonlyArray<TagCondition>;
  readonly ContactFlowTypeCondition?: ContactFlowTypeCondition;
};

export const NextContactMetadata: Schema_Codec<NextContactMetadata> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<NextContactMetadata> =>
      Schema_Union(
        [
          Schema_Struct({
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

export const HierarchyGroup: Schema_Codec<HierarchyGroup> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<HierarchyGroup> =>
      Schema_Struct({
        Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        LevelId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        HierarchyPath: Schema_optionalKey(
          optionalRestJsonMember(HierarchyPath),
        ),
        Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
        LastModifiedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LastModifiedRegion: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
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

export const DataTableAttribute: Schema_Codec<DataTableAttribute> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataTableAttribute> =>
      Schema_Struct({
        AttributeId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        Name: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_10,
        ),
        ValueType: DataTableAttributeValueType,
        Description: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(250),
              schemaPattern_11,
            ),
          ),
        ),
        DataTableId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        DataTableArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Primary: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        Version: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(128),
            ),
          ),
        ),
        LockVersion: Schema_optionalKey(
          optionalRestJsonMember(DataTableLockVersion),
        ),
        LastModifiedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LastModifiedRegion: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
        ),
        Validation: Schema_optionalKey(optionalRestJsonMember(Validation)),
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

export const HoursOfOperation: Schema_Codec<HoursOfOperation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<HoursOfOperation> =>
      Schema_Struct({
        HoursOfOperationId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        HoursOfOperationArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        Name: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(127),
            ),
          ),
        ),
        Description: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(250),
            ),
          ),
        ),
        TimeZone: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Config: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(HoursOfOperationConfig).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(100),
            ),
          ),
        ),
        ParentHoursOfOperations: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(HoursOfOperationsIdentifier)),
        ),
        Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
        LastModifiedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LastModifiedRegion: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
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

export const EffectiveHoursOfOperations: Schema_Codec<EffectiveHoursOfOperations> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EffectiveHoursOfOperations> =>
      Schema_Struct({
        Date: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_15)),
        ),
        OperationalHours: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(OperationalHour)),
        ),
      }).annotate({ identifier: "EffectiveHoursOfOperations" }),
  );

export type EffectiveHoursOfOperations = {
  readonly Date?: typeof Schema_String.Type;
  readonly OperationalHours?: ReadonlyArray<OperationalHour>;
};

export const QuickConnect: Schema_Codec<QuickConnect> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<QuickConnect> =>
      Schema_Struct({
        QuickConnectARN: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        QuickConnectId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        Name: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(127),
            ),
          ),
        ),
        Description: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(250),
            ),
          ),
        ),
        QuickConnectConfig: Schema_optionalKey(
          optionalRestJsonMember(QuickConnectConfig),
        ),
        Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
        LastModifiedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LastModifiedRegion: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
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

export const RuleSummary: Schema_Codec<RuleSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RuleSummary> =>
      Schema_Struct({
        Name: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(200),
          schemaPattern_20,
        ),
        RuleId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
        ),
        RuleArn: Schema_String,
        EventSourceName: EventSourceName,
        PublishStatus: RulePublishStatus,
        RuleCapabilityTiers: Schema_optionalKey(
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

export const TaskTemplateConstraints: Schema_Codec<TaskTemplateConstraints> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TaskTemplateConstraints> =>
      Schema_Struct({
        RequiredFields: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(RequiredFieldInfo)),
        ),
        ReadOnlyFields: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(ReadOnlyFieldInfo)),
        ),
        InvisibleFields: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(InvisibleFieldInfo)),
        ),
      }).annotate({ identifier: "TaskTemplateConstraints" }),
  );

export type TaskTemplateConstraints = {
  readonly RequiredFields?: ReadonlyArray<RequiredFieldInfo>;
  readonly ReadOnlyFields?: ReadonlyArray<ReadOnlyFieldInfo>;
  readonly InvisibleFields?: ReadonlyArray<InvisibleFieldInfo>;
};

export const TaskTemplateDefaults: Schema_Codec<TaskTemplateDefaults> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TaskTemplateDefaults> =>
      Schema_Struct({
        DefaultFieldValues: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(TaskTemplateDefaultFieldValue)),
        ),
      }).annotate({ identifier: "TaskTemplateDefaults" }),
  );

export type TaskTemplateDefaults = {
  readonly DefaultFieldValues?: ReadonlyArray<TaskTemplateDefaultFieldValue>;
};

export const TestCase: Schema_Codec<TestCase> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<TestCase> =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
      ),
      Content: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      EntryPoint: Schema_optionalKey(
        optionalRestJsonMember(TestCaseEntryPoint),
      ),
      InitializationData: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Status: Schema_optionalKey(optionalRestJsonMember(TestCaseStatus)),
      LastModifiedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedRegion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      TestCaseSha256: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_5,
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
  readonly Description?: typeof Schema_String.Type;
  readonly Status?: TestCaseStatus;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
  readonly LastModifiedRegion?: typeof Schema_String.Type;
  readonly Tags?: TagMap;
  readonly TestCaseSha256?: typeof Schema_String.Type;
};

export const User: Schema_Codec<User> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<User> =>
    Schema_Struct({
      Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Username: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
          ),
        ),
      ),
      IdentityInfo: Schema_optionalKey(
        optionalRestJsonMember(UserIdentityInfo),
      ),
      PhoneConfig: Schema_optionalKey(optionalRestJsonMember(UserPhoneConfig)),
      DirectoryUserId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      SecurityProfileIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      RoutingProfileId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      HierarchyGroupId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      AutoAcceptConfigs: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AutoAcceptConfig)),
      ),
      AfterContactWorkConfigs: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AfterContactWorkConfigPerChannel)),
      ),
      PhoneNumberConfigs: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PhoneNumberConfig)),
      ),
      PersistentConnectionConfigs: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PersistentConnectionConfig)),
      ),
      VoiceEnhancementConfigs: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(VoiceEnhancementConfig)),
      ),
      LastModifiedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedRegion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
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

export const UserSearchSummary: Schema_Codec<UserSearchSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<UserSearchSummary> =>
      Schema_Struct({
        Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        DirectoryUserId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        HierarchyGroupId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        IdentityInfo: Schema_optionalKey(
          optionalRestJsonMember(UserIdentityInfoLite),
        ),
        PhoneConfig: Schema_optionalKey(
          optionalRestJsonMember(UserPhoneConfig),
        ),
        RoutingProfileId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        SecurityProfileIds: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(10),
            ),
          ),
        ),
        Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
        Username: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(100),
            ),
          ),
        ),
        AutoAcceptConfigs: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AutoAcceptConfig)),
        ),
        AfterContactWorkConfigs: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AfterContactWorkConfigPerChannel),
          ),
        ),
        PhoneNumberConfigs: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(PhoneNumberConfig)),
        ),
        PersistentConnectionConfigs: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(PersistentConnectionConfig)),
        ),
        VoiceEnhancementConfigs: Schema_optionalKey(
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

export const CurrentMetricData: Schema_Codec<CurrentMetricData> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CurrentMetricData> =>
      Schema_Struct({
        Metric: Schema_optionalKey(optionalRestJsonMember(CurrentMetric)),
        Value: Schema_optionalKey(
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

export const MetricDataV2: Schema_Codec<MetricDataV2> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<MetricDataV2> =>
      Schema_Struct({
        Metric: Schema_optionalKey(optionalRestJsonMember(MetricV2)),
        Value: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
      }).annotate({ identifier: "MetricDataV2" }),
  );

export type MetricDataV2 = {
  readonly Metric?: MetricV2;
  readonly Value?: typeof Schema_Number.Type;
};

export const AttachedFilesConfiguration: Schema_Codec<AttachedFilesConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AttachedFilesConfiguration> =>
      Schema_Struct({
        InstanceId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
        ),
        AttachmentScope: AttachmentScope,
        MaximumSizeLimitInBytes: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.check(
              Schema_isFinite(),
              Schema_isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
              Schema_isLessThanOrEqualTo(104857600).annotate({
                expected: "a value less than or equal to 104857600",
              }),
            ),
          ),
        ),
        ExtensionConfiguration: Schema_optionalKey(
          optionalRestJsonMember(ExtensionConfiguration),
        ),
        LastModifiedTime: Schema_optionalKey(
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

export const AttachedFilesConfigurationSummary: Schema_Codec<AttachedFilesConfigurationSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AttachedFilesConfigurationSummary> =>
      Schema_Struct({
        InstanceId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
        ),
        AttachmentScope: AttachmentScope,
        MaximumSizeLimitInBytes: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.check(
              Schema_isFinite(),
              Schema_isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
              Schema_isLessThanOrEqualTo(104857600).annotate({
                expected: "a value less than or equal to 104857600",
              }),
            ),
          ),
        ),
        ExtensionConfiguration: Schema_optionalKey(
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

export const ContactReferences: Schema_Codec<ContactReferences> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ContactReferences> =>
      Schema_Record(Schema_String, Reference).check(
        Schema_isPropertyNames(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
          ),
        ).annotate({
          identifier: "ContactReferences",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type ContactReferences = Readonly<
  Record<typeof Schema_String.Type, Reference>
>;

export const ReferenceSummary: Schema_Codec<ReferenceSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ReferenceSummary> =>
      Schema_Union(
        [
          Schema_Struct({
            Url: UrlReference,
          }).annotate({ title: "Url" }),
          Schema_Struct({
            Attachment: AttachmentReference,
          }).annotate({ title: "Attachment" }),
          Schema_Struct({
            EmailMessage: EmailMessageReference,
          }).annotate({ title: "EmailMessage" }),
          Schema_Struct({
            EmailMessageRedacted: EmailMessageReference,
          }).annotate({ title: "EmailMessageRedacted" }),
          Schema_Struct({
            EmailMessagePlainText: EmailMessageReference,
          }).annotate({ title: "EmailMessagePlainText" }),
          Schema_Struct({
            EmailMessagePlainTextRedacted: EmailMessageReference,
          }).annotate({ title: "EmailMessagePlainTextRedacted" }),
          Schema_Struct({
            String: StringReference,
          }).annotate({ title: "String" }),
          Schema_Struct({
            Number: NumberReference,
          }).annotate({ title: "Number" }),
          Schema_Struct({
            Date: DateReference,
          }).annotate({ title: "Date" }),
          Schema_Struct({
            Email: EmailReference,
          }).annotate({ title: "Email" }),
          Schema_Struct({
            ContactAnalysis: ContactAnalysisReference,
          }).annotate({ title: "ContactAnalysis" }),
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
    };

export const SegmentAttributes: Schema_Codec<SegmentAttributes> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SegmentAttributes> =>
      Schema_Record(Schema_String, SegmentAttributeValue).check(
        Schema_isPropertyNames(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ).annotate({
          identifier: "SegmentAttributes",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type SegmentAttributes = Readonly<
  Record<typeof Schema_String.Type, SegmentAttributeValue>
>;

export const ContactSearchSummarySegmentAttributes: Schema_Codec<ContactSearchSummarySegmentAttributes> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ContactSearchSummarySegmentAttributes> =>
      Schema_Record(Schema_String, ContactSearchSummarySegmentAttributeValue)
        .annotate({ format: "password" })
        .check(
          Schema_isPropertyNames(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
            ),
          ).annotate({
            identifier: "ContactSearchSummarySegmentAttributes",
            expected: "an object with property names matching the schema",
          }),
        ),
  );

export type ContactSearchSummarySegmentAttributes = Readonly<
  Record<typeof Schema_String.Type, ContactSearchSummarySegmentAttributeValue>
>;

export const EvaluationFormScoringStrategy: Schema_Codec<EvaluationFormScoringStrategy> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationFormScoringStrategy> =>
      Schema_Struct({
        Mode: EvaluationFormScoringMode,
        Status: EvaluationFormScoringStatus,
        ScoreThresholds: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(EvaluationFormScoreThreshold)),
        ),
      }).annotate({ identifier: "EvaluationFormScoringStrategy" }),
  );

export type EvaluationFormScoringStrategy = {
  readonly Mode: EvaluationFormScoringMode;
  readonly Status: EvaluationFormScoringStatus;
  readonly ScoreThresholds?: ReadonlyArray<EvaluationFormScoreThreshold>;
};

export const EvaluationFormSection: Schema_Codec<EvaluationFormSection> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationFormSection> =>
      Schema_Struct({
        Title: Schema_String,
        RefId: Schema_String,
        Instructions: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Items: Schema_Array(
          Schema_suspend(
            (): Schema_Codec<EvaluationFormItem> => EvaluationFormItem,
          ),
        ),
        Weight: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double", default: 0 }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        IsExcludedFromScoring: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        ScoreThresholds: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(EvaluationFormScoreThreshold)),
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
};

export const EvaluationFormQuestionScoringConfiguration: Schema_Codec<EvaluationFormQuestionScoringConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationFormQuestionScoringConfiguration> =>
      Schema_Struct({
        PointsConfiguration: Schema_optionalKey(
          optionalRestJsonMember(QuestionPointsConfiguration),
        ),
        IsExcludedFromScoring: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        ScoreThresholds: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(EvaluationFormScoreThreshold)),
        ),
      }).annotate({ identifier: "EvaluationFormQuestionScoringConfiguration" }),
  );

export type EvaluationFormQuestionScoringConfiguration = {
  readonly PointsConfiguration?: QuestionPointsConfiguration;
  readonly IsExcludedFromScoring?: typeof Schema_Boolean.Type;
  readonly ScoreThresholds?: ReadonlyArray<EvaluationFormScoreThreshold>;
};

export const EvaluationScoresMap: Schema_Codec<EvaluationScoresMap> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationScoresMap> =>
      Schema_Record(Schema_String, EvaluationScore).check(
        Schema_isMinProperties(0).annotate({
          expected: "a value with at least 0 entries",
        }),
        Schema_isMaxProperties(100).annotate({
          expected: "a value with at most 100 entries",
        }),
        Schema_isPropertyNames(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(500),
          ),
        ).annotate({
          identifier: "EvaluationScoresMap",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type EvaluationScoresMap = Readonly<
  Record<typeof Schema_String.Type, EvaluationScore>
>;

export const EvaluationReviewConfiguration: Schema_Codec<EvaluationReviewConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationReviewConfiguration> =>
      Schema_Struct({
        ReviewNotificationRecipients: Schema_Array(
          EvaluationReviewNotificationRecipient,
        ).check(Schema_isMinLength(1)),
        EligibilityDays: Schema_optionalKey(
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

export const ExtractionConfiguration: Schema_Codec<ExtractionConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ExtractionConfiguration> =>
      Schema_Struct({
        PromptHint: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
        NotFoundBehavior: Schema_optionalKey(
          optionalRestJsonMember(ExtractionDefinitionNotFoundBehavior),
        ),
      }).annotate({ identifier: "ExtractionConfiguration" }),
  );

export type ExtractionConfiguration = {
  readonly PromptHint: typeof Schema_String.Type;
  readonly NotFoundBehavior?: ExtractionDefinitionNotFoundBehavior;
};

export const RecurrenceConfig: Schema_Codec<RecurrenceConfig> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RecurrenceConfig> =>
      Schema_Struct({
        RecurrencePattern: RecurrencePattern,
      }).annotate({ identifier: "RecurrenceConfig" }),
  );

export type RecurrenceConfig = {
  readonly RecurrencePattern: RecurrencePattern;
};

export const ParticipantDetailsToAdd: Schema_Codec<ParticipantDetailsToAdd> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ParticipantDetailsToAdd> =>
      Schema_Struct({
        ParticipantRole: Schema_optionalKey(
          optionalRestJsonMember(ParticipantRole),
        ),
        DisplayName: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        ParticipantCapabilities: Schema_optionalKey(
          optionalRestJsonMember(ParticipantCapabilities),
        ),
      }).annotate({ identifier: "ParticipantDetailsToAdd" }),
  );

export type ParticipantDetailsToAdd = {
  readonly ParticipantRole?: ParticipantRole;
  readonly DisplayName?: typeof Schema_String.Type;
  readonly ParticipantCapabilities?: ParticipantCapabilities;
};

export const AllowedCapabilities: Schema_Codec<AllowedCapabilities> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AllowedCapabilities> =>
      Schema_Struct({
        Customer: Schema_optionalKey(
          optionalRestJsonMember(ParticipantCapabilities),
        ),
        Agent: Schema_optionalKey(
          optionalRestJsonMember(ParticipantCapabilities),
        ),
      }).annotate({ identifier: "AllowedCapabilities" }),
  );

export type AllowedCapabilities = {
  readonly Customer?: ParticipantCapabilities;
  readonly Agent?: ParticipantCapabilities;
};

export const Customer: Schema_Codec<Customer> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Customer> =>
    Schema_Struct({
      DeviceInfo: Schema_optionalKey(optionalRestJsonMember(DeviceInfo)),
      Capabilities: Schema_optionalKey(
        optionalRestJsonMember(ParticipantCapabilities),
      ),
    }).annotate({ identifier: "Customer" }),
);

export type Customer = {
  readonly DeviceInfo?: DeviceInfo;
  readonly Capabilities?: ParticipantCapabilities;
};

export const PreEvaluationFilters: Schema_Codec<PreEvaluationFilters> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PreEvaluationFilters> =>
      Schema_Struct({
        AndConditions: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(PreEvaluationFilter)),
        ),
      }).annotate({ identifier: "PreEvaluationFilters" }),
  );

export type PreEvaluationFilters = {
  readonly AndConditions?: ReadonlyArray<PreEvaluationFilter>;
};

export const ChatMetrics: Schema_Codec<ChatMetrics> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ChatMetrics> =>
      Schema_Struct({
        ChatContactMetrics: Schema_optionalKey(
          optionalRestJsonMember(ChatContactMetrics),
        ),
        AgentMetrics: Schema_optionalKey(
          optionalRestJsonMember(ParticipantMetrics),
        ),
        CustomerMetrics: Schema_optionalKey(
          optionalRestJsonMember(ParticipantMetrics),
        ),
      }).annotate({ identifier: "ChatMetrics" }),
  );

export type ChatMetrics = {
  readonly ChatContactMetrics?: ChatContactMetrics;
  readonly AgentMetrics?: ParticipantMetrics;
  readonly CustomerMetrics?: ParticipantMetrics;
};

export const ReplicationConfiguration: Schema_Codec<ReplicationConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ReplicationConfiguration> =>
      Schema_Struct({
        ReplicationStatusSummaryList: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(ReplicationStatusSummary).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(11),
            ),
          ),
        ),
        SourceRegion: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(8),
              Schema_isMaxCodePoints(31),
              schemaPattern_9,
            ),
          ),
        ),
        GlobalSignInEndpoint: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
            ),
          ),
        ),
      }).annotate({ identifier: "ReplicationConfiguration" }),
  );

export type ReplicationConfiguration = {
  readonly ReplicationStatusSummaryList?: ReadonlyArray<ReplicationStatusSummary>;
  readonly SourceRegion?: typeof Schema_String.Type;
  readonly GlobalSignInEndpoint?: typeof Schema_String.Type;
};

export const ClaimedPhoneNumberSummary: Schema_Codec<ClaimedPhoneNumberSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ClaimedPhoneNumberSummary> =>
      Schema_Struct({
        PhoneNumberId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        PhoneNumberArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        PhoneNumber: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
        ),
        PhoneNumberCountryCode: Schema_optionalKey(
          optionalRestJsonMember(PhoneNumberCountryCode),
        ),
        PhoneNumberType: Schema_optionalKey(
          optionalRestJsonMember(PhoneNumberType),
        ),
        PhoneNumberDescription: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(500),
              schemaPattern_3,
            ),
          ),
        ),
        TargetArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        InstanceId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(100),
            ),
          ),
        ),
        Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
        PhoneNumberStatus: Schema_optionalKey(
          optionalRestJsonMember(PhoneNumberStatus),
        ),
        SourcePhoneNumberArn: Schema_optionalKey(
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

export const UserDataFilters: Schema_Codec<UserDataFilters> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<UserDataFilters> =>
      Schema_Struct({
        Queues: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(100),
            ),
          ),
        ),
        ContactFilter: Schema_optionalKey(
          optionalRestJsonMember(ContactFilter),
        ),
        RoutingProfiles: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(100),
            ),
          ),
        ),
        Agents: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(100),
            ),
          ),
        ),
        UserHierarchyGroups: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(1),
            ),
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

export const UserData: Schema_Codec<UserData> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<UserData> =>
    Schema_Struct({
      User: Schema_optionalKey(optionalRestJsonMember(UserReference)),
      RoutingProfile: Schema_optionalKey(
        optionalRestJsonMember(RoutingProfileReference),
      ),
      HierarchyPath: Schema_optionalKey(
        optionalRestJsonMember(HierarchyPathReference),
      ),
      Status: Schema_optionalKey(optionalRestJsonMember(AgentStatusReference)),
      AvailableSlotsByChannel: Schema_optionalKey(
        optionalRestJsonMember(ChannelToCountMap),
      ),
      MaxSlotsByChannel: Schema_optionalKey(
        optionalRestJsonMember(ChannelToCountMap),
      ),
      ActiveSlotsByChannel: Schema_optionalKey(
        optionalRestJsonMember(ChannelToCountMap),
      ),
      Contacts: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AgentContactReference)),
      ),
      NextStatus: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(127),
          ),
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

export const EffectiveOverrideHours: Schema_Codec<EffectiveOverrideHours> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EffectiveOverrideHours> =>
      Schema_Struct({
        Date: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_15)),
        ),
        OverrideHours: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(OverrideHour)),
        ),
      }).annotate({ identifier: "EffectiveOverrideHours" }),
  );

export type EffectiveOverrideHours = {
  readonly Date?: typeof Schema_String.Type;
  readonly OverrideHours?: ReadonlyArray<OverrideHour>;
};

export const HistoricalMetric: Schema_Codec<HistoricalMetric> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<HistoricalMetric> =>
      Schema_Struct({
        Name: Schema_optionalKey(optionalRestJsonMember(HistoricalMetricName)),
        Threshold: Schema_optionalKey(optionalRestJsonMember(Threshold)),
        Statistic: Schema_optionalKey(optionalRestJsonMember(Statistic)),
        Unit: Schema_optionalKey(optionalRestJsonMember(Unit)),
      }).annotate({ identifier: "HistoricalMetric" }),
  );

export type HistoricalMetric = {
  readonly Name?: HistoricalMetricName;
  readonly Threshold?: Threshold;
  readonly Statistic?: Statistic;
  readonly Unit?: Unit;
};

export const FilterV2: Schema_Codec<FilterV2> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<FilterV2> =>
    Schema_Struct({
      FilterKey: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(250),
          ),
        ),
      ),
      FilterValues: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(250),
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(100)),
        ),
      ),
      StringCondition: Schema_optionalKey(
        optionalRestJsonMember(FilterV2StringCondition),
      ),
    }).annotate({ identifier: "FilterV2" }),
);

export type FilterV2 = {
  readonly FilterKey?: typeof Schema_String.Type;
  readonly FilterValues?: ReadonlyArray<typeof Schema_String.Type>;
  readonly StringCondition?: FilterV2StringCondition;
};

export const EvaluationSummary: Schema_Codec<EvaluationSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationSummary> =>
      Schema_Struct({
        EvaluationId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(500),
        ),
        EvaluationArn: Schema_String,
        EvaluationFormTitle: Schema_String,
        EvaluationFormId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(500),
        ),
        CalibrationSessionId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(500),
            ),
          ),
        ),
        Status: EvaluationStatus,
        AutoEvaluationEnabled: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        AutoEvaluationStatus: Schema_optionalKey(
          optionalRestJsonMember(AutoEvaluationStatus),
        ),
        EvaluatorArn: Schema_String,
        Score: Schema_optionalKey(optionalRestJsonMember(EvaluationScore)),
        Acknowledgement: Schema_optionalKey(
          optionalRestJsonMember(EvaluationAcknowledgementSummary),
        ),
        EvaluationType: Schema_optionalKey(
          optionalRestJsonMember(EvaluationType),
        ),
        CreatedTime: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        LastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        ContactParticipant: Schema_optionalKey(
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

export const EvaluationSearchSummary: Schema_Codec<EvaluationSearchSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationSearchSummary> =>
      Schema_Struct({
        EvaluationId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(500),
        ),
        EvaluationArn: Schema_String,
        EvaluationFormId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(500),
            ),
          ),
        ),
        EvaluationFormVersion: Schema_Number.check(Schema_isFinite()),
        EvaluationFormTitle: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        Metadata: EvaluationSearchMetadata,
        Status: EvaluationStatus,
        EvaluationType: Schema_optionalKey(
          optionalRestJsonMember(EvaluationType),
        ),
        CreatedTime: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        LastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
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

export const EvaluationFormAIVersionSummary: Schema_Codec<EvaluationFormAIVersionSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationFormAIVersionSummary> =>
      Schema_Struct({
        AIVersionName: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
        ),
        AIVersionLifecycle: EvaluationFormAIVersionLifecycle,
      }).annotate({ identifier: "EvaluationFormAIVersionSummary" }),
  );

export type EvaluationFormAIVersionSummary = {
  readonly AIVersionName: typeof Schema_String.Type;
  readonly AIVersionLifecycle: EvaluationFormAIVersionLifecycle;
};

export const ContactFlowModuleSearchFilter: Schema_Codec<ContactFlowModuleSearchFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ContactFlowModuleSearchFilter> =>
      Schema_Struct({
        TagFilter: Schema_optionalKey(
          optionalRestJsonMember(ControlPlaneTagFilter),
        ),
      }).annotate({ identifier: "ContactFlowModuleSearchFilter" }),
  );

export type ContactFlowModuleSearchFilter = {
  readonly TagFilter?: ControlPlaneTagFilter;
};

export const EmailAddressSearchFilter: Schema_Codec<EmailAddressSearchFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EmailAddressSearchFilter> =>
      Schema_Struct({
        TagFilter: Schema_optionalKey(
          optionalRestJsonMember(ControlPlaneTagFilter),
        ),
      }).annotate({ identifier: "EmailAddressSearchFilter" }),
  );

export type EmailAddressSearchFilter = {
  readonly TagFilter?: ControlPlaneTagFilter;
};

export const HoursOfOperationSearchFilter: Schema_Codec<HoursOfOperationSearchFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<HoursOfOperationSearchFilter> =>
      Schema_Struct({
        TagFilter: Schema_optionalKey(
          optionalRestJsonMember(ControlPlaneTagFilter),
        ),
      }).annotate({ identifier: "HoursOfOperationSearchFilter" }),
  );

export type HoursOfOperationSearchFilter = {
  readonly TagFilter?: ControlPlaneTagFilter;
};

export const MetricSearchFilter: Schema_Codec<MetricSearchFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<MetricSearchFilter> =>
      Schema_Struct({
        TagFilter: Schema_optionalKey(
          optionalRestJsonMember(ControlPlaneTagFilter),
        ),
      }).annotate({ identifier: "MetricSearchFilter" }),
  );

export type MetricSearchFilter = {
  readonly TagFilter?: ControlPlaneTagFilter;
};

export const PromptSearchFilter: Schema_Codec<PromptSearchFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PromptSearchFilter> =>
      Schema_Struct({
        TagFilter: Schema_optionalKey(
          optionalRestJsonMember(ControlPlaneTagFilter),
        ),
      }).annotate({ identifier: "PromptSearchFilter" }),
  );

export type PromptSearchFilter = {
  readonly TagFilter?: ControlPlaneTagFilter;
};

export const QueueSearchFilter: Schema_Codec<QueueSearchFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<QueueSearchFilter> =>
      Schema_Struct({
        TagFilter: Schema_optionalKey(
          optionalRestJsonMember(ControlPlaneTagFilter),
        ),
      }).annotate({ identifier: "QueueSearchFilter" }),
  );

export type QueueSearchFilter = {
  readonly TagFilter?: ControlPlaneTagFilter;
};

export const QuickConnectSearchFilter: Schema_Codec<QuickConnectSearchFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<QuickConnectSearchFilter> =>
      Schema_Struct({
        TagFilter: Schema_optionalKey(
          optionalRestJsonMember(ControlPlaneTagFilter),
        ),
      }).annotate({ identifier: "QuickConnectSearchFilter" }),
  );

export type QuickConnectSearchFilter = {
  readonly TagFilter?: ControlPlaneTagFilter;
};

export const RoutingProfileSearchFilter: Schema_Codec<RoutingProfileSearchFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RoutingProfileSearchFilter> =>
      Schema_Struct({
        TagFilter: Schema_optionalKey(
          optionalRestJsonMember(ControlPlaneTagFilter),
        ),
      }).annotate({ identifier: "RoutingProfileSearchFilter" }),
  );

export type RoutingProfileSearchFilter = {
  readonly TagFilter?: ControlPlaneTagFilter;
};

export const SecurityProfilesSearchFilter: Schema_Codec<SecurityProfilesSearchFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SecurityProfilesSearchFilter> =>
      Schema_Struct({
        TagFilter: Schema_optionalKey(
          optionalRestJsonMember(ControlPlaneTagFilter),
        ),
      }).annotate({ identifier: "SecurityProfilesSearchFilter" }),
  );

export type SecurityProfilesSearchFilter = {
  readonly TagFilter?: ControlPlaneTagFilter;
};

export const TestCaseSearchFilter: Schema_Codec<TestCaseSearchFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TestCaseSearchFilter> =>
      Schema_Struct({
        TagFilter: Schema_optionalKey(
          optionalRestJsonMember(ControlPlaneTagFilter),
        ),
      }).annotate({ identifier: "TestCaseSearchFilter" }),
  );

export type TestCaseSearchFilter = {
  readonly TagFilter?: ControlPlaneTagFilter;
};

export const CategoriesAttributeFilter: Schema_Codec<CategoriesAttributeFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CategoriesAttributeFilter> =>
      Schema_Struct({
        OrConditions: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(CategoriesAttributeAndCondition)),
        ),
        AndCondition: Schema_optionalKey(
          optionalRestJsonMember(CategoriesAttributeAndCondition),
        ),
        TagCondition: Schema_optionalKey(optionalRestJsonMember(TagCondition)),
      }).annotate({ identifier: "CategoriesAttributeFilter" }),
  );

export type CategoriesAttributeFilter = {
  readonly OrConditions?: ReadonlyArray<CategoriesAttributeAndCondition>;
  readonly AndCondition?: CategoriesAttributeAndCondition;
  readonly TagCondition?: TagCondition;
};

export const ControlPlaneAttributeFilter: Schema_Codec<ControlPlaneAttributeFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ControlPlaneAttributeFilter> =>
      Schema_Struct({
        OrConditions: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(CommonAttributeAndCondition)),
        ),
        AndCondition: Schema_optionalKey(
          optionalRestJsonMember(CommonAttributeAndCondition),
        ),
        TagCondition: Schema_optionalKey(optionalRestJsonMember(TagCondition)),
      }).annotate({ identifier: "ControlPlaneAttributeFilter" }),
  );

export type ControlPlaneAttributeFilter = {
  readonly OrConditions?: ReadonlyArray<CommonAttributeAndCondition>;
  readonly AndCondition?: CommonAttributeAndCondition;
  readonly TagCondition?: TagCondition;
};

export const RuleAttributeFilter: Schema_Codec<RuleAttributeFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RuleAttributeFilter> =>
      Schema_Struct({
        OrConditions: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(RuleAttributeAndCondition)),
        ),
        AndCondition: Schema_optionalKey(
          optionalRestJsonMember(RuleAttributeAndCondition),
        ),
        TagCondition: Schema_optionalKey(optionalRestJsonMember(TagCondition)),
      }).annotate({ identifier: "RuleAttributeFilter" }),
  );

export type RuleAttributeFilter = {
  readonly OrConditions?: ReadonlyArray<RuleAttributeAndCondition>;
  readonly AndCondition?: RuleAttributeAndCondition;
  readonly TagCondition?: TagCondition;
};

export const AgentStatusSearchCriteria: Schema_Codec<AgentStatusSearchCriteria> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AgentStatusSearchCriteria> =>
      Schema_Struct({
        OrConditions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend(
                (): Schema_Codec<AgentStatusSearchCriteria> =>
                  AgentStatusSearchCriteria,
              ),
            ),
          ),
        ),
        AndConditions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend(
                (): Schema_Codec<AgentStatusSearchCriteria> =>
                  AgentStatusSearchCriteria,
              ),
            ),
          ),
        ),
        StringCondition: Schema_optionalKey(
          optionalRestJsonMember(StringCondition),
        ),
      }).annotate({ identifier: "AgentStatusSearchCriteria" }),
  );

export type AgentStatusSearchCriteria = {
  readonly OrConditions?: ReadonlyArray<AgentStatusSearchCriteria>;
  readonly AndConditions?: ReadonlyArray<AgentStatusSearchCriteria>;
  readonly StringCondition?: StringCondition;
};

export const ContactFlowModuleSearchCriteria: Schema_Codec<ContactFlowModuleSearchCriteria> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ContactFlowModuleSearchCriteria> =>
      Schema_Struct({
        OrConditions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend(
                (): Schema_Codec<ContactFlowModuleSearchCriteria> =>
                  ContactFlowModuleSearchCriteria,
              ),
            ),
          ),
        ),
        AndConditions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend(
                (): Schema_Codec<ContactFlowModuleSearchCriteria> =>
                  ContactFlowModuleSearchCriteria,
              ),
            ),
          ),
        ),
        StringCondition: Schema_optionalKey(
          optionalRestJsonMember(StringCondition),
        ),
        StateCondition: Schema_optionalKey(
          optionalRestJsonMember(ContactFlowModuleState),
        ),
        StatusCondition: Schema_optionalKey(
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

export const ContactFlowSearchCriteria: Schema_Codec<ContactFlowSearchCriteria> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ContactFlowSearchCriteria> =>
      Schema_Struct({
        OrConditions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend(
                (): Schema_Codec<ContactFlowSearchCriteria> =>
                  ContactFlowSearchCriteria,
              ),
            ),
          ),
        ),
        AndConditions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend(
                (): Schema_Codec<ContactFlowSearchCriteria> =>
                  ContactFlowSearchCriteria,
              ),
            ),
          ),
        ),
        StringCondition: Schema_optionalKey(
          optionalRestJsonMember(StringCondition),
        ),
        TypeCondition: Schema_optionalKey(
          optionalRestJsonMember(ContactFlowType),
        ),
        StateCondition: Schema_optionalKey(
          optionalRestJsonMember(ContactFlowState),
        ),
        StatusCondition: Schema_optionalKey(
          optionalRestJsonMember(ContactFlowStatus),
        ),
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

export const DataTableSearchCriteria: Schema_Codec<DataTableSearchCriteria> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataTableSearchCriteria> =>
      Schema_Struct({
        OrConditions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend(
                (): Schema_Codec<DataTableSearchCriteria> =>
                  DataTableSearchCriteria,
              ),
            ),
          ),
        ),
        AndConditions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend(
                (): Schema_Codec<DataTableSearchCriteria> =>
                  DataTableSearchCriteria,
              ),
            ),
          ),
        ),
        StringCondition: Schema_optionalKey(
          optionalRestJsonMember(StringCondition),
        ),
      }).annotate({ identifier: "DataTableSearchCriteria" }),
  );

export type DataTableSearchCriteria = {
  readonly OrConditions?: ReadonlyArray<DataTableSearchCriteria>;
  readonly AndConditions?: ReadonlyArray<DataTableSearchCriteria>;
  readonly StringCondition?: StringCondition;
};

export const EmailAddressSearchCriteria: Schema_Codec<EmailAddressSearchCriteria> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EmailAddressSearchCriteria> =>
      Schema_Struct({
        OrConditions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend(
                (): Schema_Codec<EmailAddressSearchCriteria> =>
                  EmailAddressSearchCriteria,
              ),
            ),
          ),
        ),
        AndConditions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend(
                (): Schema_Codec<EmailAddressSearchCriteria> =>
                  EmailAddressSearchCriteria,
              ),
            ),
          ),
        ),
        StringCondition: Schema_optionalKey(
          optionalRestJsonMember(StringCondition),
        ),
      }).annotate({ identifier: "EmailAddressSearchCriteria" }),
  );

export type EmailAddressSearchCriteria = {
  readonly OrConditions?: ReadonlyArray<EmailAddressSearchCriteria>;
  readonly AndConditions?: ReadonlyArray<EmailAddressSearchCriteria>;
  readonly StringCondition?: StringCondition;
};

export const HoursOfOperationSearchCriteria: Schema_Codec<HoursOfOperationSearchCriteria> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<HoursOfOperationSearchCriteria> =>
      Schema_Struct({
        OrConditions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend(
                (): Schema_Codec<HoursOfOperationSearchCriteria> =>
                  HoursOfOperationSearchCriteria,
              ),
            ),
          ),
        ),
        AndConditions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend(
                (): Schema_Codec<HoursOfOperationSearchCriteria> =>
                  HoursOfOperationSearchCriteria,
              ),
            ),
          ),
        ),
        StringCondition: Schema_optionalKey(
          optionalRestJsonMember(StringCondition),
        ),
      }).annotate({ identifier: "HoursOfOperationSearchCriteria" }),
  );

export type HoursOfOperationSearchCriteria = {
  readonly OrConditions?: ReadonlyArray<HoursOfOperationSearchCriteria>;
  readonly AndConditions?: ReadonlyArray<HoursOfOperationSearchCriteria>;
  readonly StringCondition?: StringCondition;
};

export const NotificationSearchCriteria: Schema_Codec<NotificationSearchCriteria> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<NotificationSearchCriteria> =>
      Schema_Struct({
        OrConditions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend(
                (): Schema_Codec<NotificationSearchCriteria> =>
                  NotificationSearchCriteria,
              ),
            ),
          ),
        ),
        AndConditions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend(
                (): Schema_Codec<NotificationSearchCriteria> =>
                  NotificationSearchCriteria,
              ),
            ),
          ),
        ),
        StringCondition: Schema_optionalKey(
          optionalRestJsonMember(StringCondition),
        ),
      }).annotate({ identifier: "NotificationSearchCriteria" }),
  );

export type NotificationSearchCriteria = {
  readonly OrConditions?: ReadonlyArray<NotificationSearchCriteria>;
  readonly AndConditions?: ReadonlyArray<NotificationSearchCriteria>;
  readonly StringCondition?: StringCondition;
};

export const PredefinedAttributeSearchCriteria: Schema_Codec<PredefinedAttributeSearchCriteria> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PredefinedAttributeSearchCriteria> =>
      Schema_Struct({
        OrConditions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend(
                (): Schema_Codec<PredefinedAttributeSearchCriteria> =>
                  PredefinedAttributeSearchCriteria,
              ),
            ),
          ),
        ),
        AndConditions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend(
                (): Schema_Codec<PredefinedAttributeSearchCriteria> =>
                  PredefinedAttributeSearchCriteria,
              ),
            ),
          ),
        ),
        StringCondition: Schema_optionalKey(
          optionalRestJsonMember(StringCondition),
        ),
      }).annotate({ identifier: "PredefinedAttributeSearchCriteria" }),
  );

export type PredefinedAttributeSearchCriteria = {
  readonly OrConditions?: ReadonlyArray<PredefinedAttributeSearchCriteria>;
  readonly AndConditions?: ReadonlyArray<PredefinedAttributeSearchCriteria>;
  readonly StringCondition?: StringCondition;
};

export const PromptSearchCriteria: Schema_Codec<PromptSearchCriteria> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PromptSearchCriteria> =>
      Schema_Struct({
        OrConditions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend(
                (): Schema_Codec<PromptSearchCriteria> => PromptSearchCriteria,
              ),
            ),
          ),
        ),
        AndConditions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend(
                (): Schema_Codec<PromptSearchCriteria> => PromptSearchCriteria,
              ),
            ),
          ),
        ),
        StringCondition: Schema_optionalKey(
          optionalRestJsonMember(StringCondition),
        ),
      }).annotate({ identifier: "PromptSearchCriteria" }),
  );

export type PromptSearchCriteria = {
  readonly OrConditions?: ReadonlyArray<PromptSearchCriteria>;
  readonly AndConditions?: ReadonlyArray<PromptSearchCriteria>;
  readonly StringCondition?: StringCondition;
};

export const QueueSearchCriteria: Schema_Codec<QueueSearchCriteria> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<QueueSearchCriteria> =>
      Schema_Struct({
        OrConditions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend(
                (): Schema_Codec<QueueSearchCriteria> => QueueSearchCriteria,
              ),
            ),
          ),
        ),
        AndConditions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend(
                (): Schema_Codec<QueueSearchCriteria> => QueueSearchCriteria,
              ),
            ),
          ),
        ),
        StringCondition: Schema_optionalKey(
          optionalRestJsonMember(StringCondition),
        ),
        QueueTypeCondition: Schema_optionalKey(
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

export const QuickConnectSearchCriteria: Schema_Codec<QuickConnectSearchCriteria> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<QuickConnectSearchCriteria> =>
      Schema_Struct({
        OrConditions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend(
                (): Schema_Codec<QuickConnectSearchCriteria> =>
                  QuickConnectSearchCriteria,
              ),
            ),
          ),
        ),
        AndConditions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend(
                (): Schema_Codec<QuickConnectSearchCriteria> =>
                  QuickConnectSearchCriteria,
              ),
            ),
          ),
        ),
        StringCondition: Schema_optionalKey(
          optionalRestJsonMember(StringCondition),
        ),
      }).annotate({ identifier: "QuickConnectSearchCriteria" }),
  );

export type QuickConnectSearchCriteria = {
  readonly OrConditions?: ReadonlyArray<QuickConnectSearchCriteria>;
  readonly AndConditions?: ReadonlyArray<QuickConnectSearchCriteria>;
  readonly StringCondition?: StringCondition;
};

export const RoutingProfileSearchCriteria: Schema_Codec<RoutingProfileSearchCriteria> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RoutingProfileSearchCriteria> =>
      Schema_Struct({
        OrConditions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend(
                (): Schema_Codec<RoutingProfileSearchCriteria> =>
                  RoutingProfileSearchCriteria,
              ),
            ),
          ),
        ),
        AndConditions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend(
                (): Schema_Codec<RoutingProfileSearchCriteria> =>
                  RoutingProfileSearchCriteria,
              ),
            ),
          ),
        ),
        StringCondition: Schema_optionalKey(
          optionalRestJsonMember(StringCondition),
        ),
      }).annotate({ identifier: "RoutingProfileSearchCriteria" }),
  );

export type RoutingProfileSearchCriteria = {
  readonly OrConditions?: ReadonlyArray<RoutingProfileSearchCriteria>;
  readonly AndConditions?: ReadonlyArray<RoutingProfileSearchCriteria>;
  readonly StringCondition?: StringCondition;
};

export const RulesSearchCriteria: Schema_Codec<RulesSearchCriteria> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RulesSearchCriteria> =>
      Schema_Struct({
        OrConditions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend(
                (): Schema_Codec<RulesSearchCriteria> => RulesSearchCriteria,
              ),
            ),
          ),
        ),
        AndConditions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend(
                (): Schema_Codec<RulesSearchCriteria> => RulesSearchCriteria,
              ),
            ),
          ),
        ),
        StringCondition: Schema_optionalKey(
          optionalRestJsonMember(StringCondition),
        ),
      }).annotate({ identifier: "RulesSearchCriteria" }),
  );

export type RulesSearchCriteria = {
  readonly OrConditions?: ReadonlyArray<RulesSearchCriteria>;
  readonly AndConditions?: ReadonlyArray<RulesSearchCriteria>;
  readonly StringCondition?: StringCondition;
};

export const SecurityProfileSearchCriteria: Schema_Codec<SecurityProfileSearchCriteria> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SecurityProfileSearchCriteria> =>
      Schema_Struct({
        OrConditions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend(
                (): Schema_Codec<SecurityProfileSearchCriteria> =>
                  SecurityProfileSearchCriteria,
              ),
            ),
          ),
        ),
        AndConditions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend(
                (): Schema_Codec<SecurityProfileSearchCriteria> =>
                  SecurityProfileSearchCriteria,
              ),
            ),
          ),
        ),
        StringCondition: Schema_optionalKey(
          optionalRestJsonMember(StringCondition),
        ),
      }).annotate({ identifier: "SecurityProfileSearchCriteria" }),
  );

export type SecurityProfileSearchCriteria = {
  readonly OrConditions?: ReadonlyArray<SecurityProfileSearchCriteria>;
  readonly AndConditions?: ReadonlyArray<SecurityProfileSearchCriteria>;
  readonly StringCondition?: StringCondition;
};

export const TestCaseSearchCriteria: Schema_Codec<TestCaseSearchCriteria> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TestCaseSearchCriteria> =>
      Schema_Struct({
        OrConditions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend(
                (): Schema_Codec<TestCaseSearchCriteria> =>
                  TestCaseSearchCriteria,
              ),
            ),
          ),
        ),
        AndConditions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend(
                (): Schema_Codec<TestCaseSearchCriteria> =>
                  TestCaseSearchCriteria,
              ),
            ),
          ),
        ),
        StringCondition: Schema_optionalKey(
          optionalRestJsonMember(StringCondition),
        ),
        StatusCondition: Schema_optionalKey(
          optionalRestJsonMember(TestCaseStatus),
        ),
      }).annotate({ identifier: "TestCaseSearchCriteria" }),
  );

export type TestCaseSearchCriteria = {
  readonly OrConditions?: ReadonlyArray<TestCaseSearchCriteria>;
  readonly AndConditions?: ReadonlyArray<TestCaseSearchCriteria>;
  readonly StringCondition?: StringCondition;
  readonly StatusCondition?: TestCaseStatus;
};

export const UserHierarchyGroupSearchCriteria: Schema_Codec<UserHierarchyGroupSearchCriteria> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<UserHierarchyGroupSearchCriteria> =>
      Schema_Struct({
        OrConditions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend(
                (): Schema_Codec<UserHierarchyGroupSearchCriteria> =>
                  UserHierarchyGroupSearchCriteria,
              ),
            ),
          ),
        ),
        AndConditions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend(
                (): Schema_Codec<UserHierarchyGroupSearchCriteria> =>
                  UserHierarchyGroupSearchCriteria,
              ),
            ),
          ),
        ),
        StringCondition: Schema_optionalKey(
          optionalRestJsonMember(StringCondition),
        ),
      }).annotate({ identifier: "UserHierarchyGroupSearchCriteria" }),
  );

export type UserHierarchyGroupSearchCriteria = {
  readonly OrConditions?: ReadonlyArray<UserHierarchyGroupSearchCriteria>;
  readonly AndConditions?: ReadonlyArray<UserHierarchyGroupSearchCriteria>;
  readonly StringCondition?: StringCondition;
};

export const ViewSearchCriteria: Schema_Codec<ViewSearchCriteria> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ViewSearchCriteria> =>
      Schema_Struct({
        OrConditions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend(
                (): Schema_Codec<ViewSearchCriteria> => ViewSearchCriteria,
              ),
            ),
          ),
        ),
        AndConditions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend(
                (): Schema_Codec<ViewSearchCriteria> => ViewSearchCriteria,
              ),
            ),
          ),
        ),
        StringCondition: Schema_optionalKey(
          optionalRestJsonMember(StringCondition),
        ),
        ViewTypeCondition: Schema_optionalKey(optionalRestJsonMember(ViewType)),
        ViewStatusCondition: Schema_optionalKey(
          optionalRestJsonMember(ViewStatus),
        ),
      }).annotate({ identifier: "ViewSearchCriteria" }),
  );

export type ViewSearchCriteria = {
  readonly OrConditions?: ReadonlyArray<ViewSearchCriteria>;
  readonly AndConditions?: ReadonlyArray<ViewSearchCriteria>;
  readonly StringCondition?: StringCondition;
  readonly ViewTypeCondition?: ViewType;
  readonly ViewStatusCondition?: ViewStatus;
};

export const WorkspaceAssociationSearchCriteria: Schema_Codec<WorkspaceAssociationSearchCriteria> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<WorkspaceAssociationSearchCriteria> =>
      Schema_Struct({
        OrConditions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend(
                (): Schema_Codec<WorkspaceAssociationSearchCriteria> =>
                  WorkspaceAssociationSearchCriteria,
              ),
            ),
          ),
        ),
        AndConditions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend(
                (): Schema_Codec<WorkspaceAssociationSearchCriteria> =>
                  WorkspaceAssociationSearchCriteria,
              ),
            ),
          ),
        ),
        StringCondition: Schema_optionalKey(
          optionalRestJsonMember(StringCondition),
        ),
      }).annotate({ identifier: "WorkspaceAssociationSearchCriteria" }),
  );

export type WorkspaceAssociationSearchCriteria = {
  readonly OrConditions?: ReadonlyArray<WorkspaceAssociationSearchCriteria>;
  readonly AndConditions?: ReadonlyArray<WorkspaceAssociationSearchCriteria>;
  readonly StringCondition?: StringCondition;
};

export const WorkspaceSearchCriteria: Schema_Codec<WorkspaceSearchCriteria> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<WorkspaceSearchCriteria> =>
      Schema_Struct({
        OrConditions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend(
                (): Schema_Codec<WorkspaceSearchCriteria> =>
                  WorkspaceSearchCriteria,
              ),
            ),
          ),
        ),
        AndConditions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend(
                (): Schema_Codec<WorkspaceSearchCriteria> =>
                  WorkspaceSearchCriteria,
              ),
            ),
          ),
        ),
        StringCondition: Schema_optionalKey(
          optionalRestJsonMember(StringCondition),
        ),
      }).annotate({ identifier: "WorkspaceSearchCriteria" }),
  );

export type WorkspaceSearchCriteria = {
  readonly OrConditions?: ReadonlyArray<WorkspaceSearchCriteria>;
  readonly AndConditions?: ReadonlyArray<WorkspaceSearchCriteria>;
  readonly StringCondition?: StringCondition;
};

export const ResourceTagsSearchCriteria: Schema_Codec<ResourceTagsSearchCriteria> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ResourceTagsSearchCriteria> =>
      Schema_Struct({
        TagSearchCondition: Schema_optionalKey(
          optionalRestJsonMember(TagSearchCondition),
        ),
      }).annotate({ identifier: "ResourceTagsSearchCriteria" }),
  );

export type ResourceTagsSearchCriteria = {
  readonly TagSearchCondition?: TagSearchCondition;
};

export const Condition: Schema_Codec<Condition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<Condition> =>
      Schema_Struct({
        StringCondition: Schema_optionalKey(
          optionalRestJsonMember(StringCondition),
        ),
        NumberCondition: Schema_optionalKey(
          optionalRestJsonMember(NumberCondition),
        ),
      }).annotate({ identifier: "Condition" }),
  );

export type Condition = {
  readonly StringCondition?: StringCondition;
  readonly NumberCondition?: NumberCondition;
};

export const MetricSearchCriteria: Schema_Codec<MetricSearchCriteria> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<MetricSearchCriteria> =>
      Schema_Struct({
        OrConditions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend(
                (): Schema_Codec<MetricSearchCriteria> => MetricSearchCriteria,
              ),
            ),
          ),
        ),
        AndConditions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend(
                (): Schema_Codec<MetricSearchCriteria> => MetricSearchCriteria,
              ),
            ),
          ),
        ),
        StringCondition: Schema_optionalKey(
          optionalRestJsonMember(StringCondition),
        ),
        BooleanCondition: Schema_optionalKey(
          optionalRestJsonMember(BooleanCondition),
        ),
      }).annotate({ identifier: "MetricSearchCriteria" }),
  );

export type MetricSearchCriteria = {
  readonly OrConditions?: ReadonlyArray<MetricSearchCriteria>;
  readonly AndConditions?: ReadonlyArray<MetricSearchCriteria>;
  readonly StringCondition?: StringCondition;
  readonly BooleanCondition?: BooleanCondition;
};

export const EvaluationFormSearchCriteria: Schema_Codec<EvaluationFormSearchCriteria> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationFormSearchCriteria> =>
      Schema_Struct({
        OrConditions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend(
                (): Schema_Codec<EvaluationFormSearchCriteria> =>
                  EvaluationFormSearchCriteria,
              ),
            ),
          ),
        ),
        AndConditions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend(
                (): Schema_Codec<EvaluationFormSearchCriteria> =>
                  EvaluationFormSearchCriteria,
              ),
            ),
          ),
        ),
        StringCondition: Schema_optionalKey(
          optionalRestJsonMember(StringCondition),
        ),
        NumberCondition: Schema_optionalKey(
          optionalRestJsonMember(NumberCondition),
        ),
        BooleanCondition: Schema_optionalKey(
          optionalRestJsonMember(BooleanCondition),
        ),
        DateTimeCondition: Schema_optionalKey(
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

export const EvaluationSearchCriteria: Schema_Codec<EvaluationSearchCriteria> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationSearchCriteria> =>
      Schema_Struct({
        OrConditions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend(
                (): Schema_Codec<EvaluationSearchCriteria> =>
                  EvaluationSearchCriteria,
              ),
            ),
          ),
        ),
        AndConditions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend(
                (): Schema_Codec<EvaluationSearchCriteria> =>
                  EvaluationSearchCriteria,
              ),
            ),
          ),
        ),
        StringCondition: Schema_optionalKey(
          optionalRestJsonMember(StringCondition),
        ),
        NumberCondition: Schema_optionalKey(
          optionalRestJsonMember(NumberCondition),
        ),
        BooleanCondition: Schema_optionalKey(
          optionalRestJsonMember(BooleanCondition),
        ),
        DateTimeCondition: Schema_optionalKey(
          optionalRestJsonMember(DateTimeCondition),
        ),
        DecimalCondition: Schema_optionalKey(
          optionalRestJsonMember(DecimalCondition),
        ),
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

export const Transcript: Schema_Codec<Transcript> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<Transcript> =>
      Schema_Struct({
        Criteria: Schema_Array(TranscriptCriteria).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(6),
        ),
        MatchType: Schema_optionalKey(
          optionalRestJsonMember(SearchContactsMatchType),
        ),
      }).annotate({ identifier: "Transcript" }),
  );

export type Transcript = {
  readonly Criteria: ReadonlyArray<TranscriptCriteria>;
  readonly MatchType?: SearchContactsMatchType;
};

export const SearchableRoutingCriteriaStep: Schema_Codec<SearchableRoutingCriteriaStep> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SearchableRoutingCriteriaStep> =>
      Schema_Struct({
        AgentCriteria: Schema_optionalKey(
          optionalRestJsonMember(SearchableAgentCriteriaStep),
        ),
      }).annotate({ identifier: "SearchableRoutingCriteriaStep" }),
  );

export type SearchableRoutingCriteriaStep = {
  readonly AgentCriteria?: SearchableAgentCriteriaStep;
};

export const WisdomInfo: Schema_Codec<WisdomInfo> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<WisdomInfo> =>
      Schema_Struct({
        SessionArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        AiAgents: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AiAgentInfo)),
        ),
      }).annotate({ identifier: "WisdomInfo" }),
  );

export type WisdomInfo = {
  readonly SessionArn?: typeof Schema_String.Type;
  readonly AiAgents?: ReadonlyArray<AiAgentInfo>;
};

export const AiAgentsCriteria: Schema_Codec<AiAgentsCriteria> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AiAgentsCriteria> =>
      Schema_Struct({
        Criteria: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AiAgentSearchCriteria).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(1),
            ),
          ),
        ),
      }).annotate({ identifier: "AiAgentsCriteria" }),
  );

export type AiAgentsCriteria = {
  readonly Criteria?: ReadonlyArray<AiAgentSearchCriteria>;
};

export const HoursOfOperationOverrideSearchCriteria: Schema_Codec<HoursOfOperationOverrideSearchCriteria> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<HoursOfOperationOverrideSearchCriteria> =>
      Schema_Struct({
        OrConditions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend(
                (): Schema_Codec<HoursOfOperationOverrideSearchCriteria> =>
                  HoursOfOperationOverrideSearchCriteria,
              ),
            ),
          ),
        ),
        AndConditions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend(
                (): Schema_Codec<HoursOfOperationOverrideSearchCriteria> =>
                  HoursOfOperationOverrideSearchCriteria,
              ),
            ),
          ),
        ),
        StringCondition: Schema_optionalKey(
          optionalRestJsonMember(StringCondition),
        ),
        DateCondition: Schema_optionalKey(
          optionalRestJsonMember(DateCondition),
        ),
      }).annotate({ identifier: "HoursOfOperationOverrideSearchCriteria" }),
  );

export type HoursOfOperationOverrideSearchCriteria = {
  readonly OrConditions?: ReadonlyArray<HoursOfOperationOverrideSearchCriteria>;
  readonly AndConditions?: ReadonlyArray<HoursOfOperationOverrideSearchCriteria>;
  readonly StringCondition?: StringCondition;
  readonly DateCondition?: DateCondition;
};

export const AttributeAndCondition: Schema_Codec<AttributeAndCondition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AttributeAndCondition> =>
      Schema_Struct({
        TagConditions: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(TagCondition)),
        ),
        HierarchyGroupCondition: Schema_optionalKey(
          optionalRestJsonMember(HierarchyGroupCondition),
        ),
      }).annotate({ identifier: "AttributeAndCondition" }),
  );

export type AttributeAndCondition = {
  readonly TagConditions?: ReadonlyArray<TagCondition>;
  readonly HierarchyGroupCondition?: HierarchyGroupCondition;
};

export const AnalyticsConfiguration: Schema_Codec<AnalyticsConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AnalyticsConfiguration> =>
      Schema_Struct({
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

export const InboundEmailContent: Schema_Codec<InboundEmailContent> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<InboundEmailContent> =>
      Schema_Struct({
        MessageSourceType: InboundMessageSourceType,
        RawMessage: Schema_optionalKey(
          optionalRestJsonMember(InboundRawMessage),
        ),
      }).annotate({ identifier: "InboundEmailContent" }),
  );

export type InboundEmailContent = {
  readonly MessageSourceType: InboundMessageSourceType;
  readonly RawMessage?: InboundRawMessage;
};

export const EvaluationAnswersInputMap: Schema_Codec<EvaluationAnswersInputMap> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationAnswersInputMap> =>
      Schema_Record(Schema_String, EvaluationAnswerInput).check(
        Schema_isMinProperties(0).annotate({
          expected: "a value with at least 0 entries",
        }),
        Schema_isMaxProperties(100).annotate({
          expected: "a value with at most 100 entries",
        }),
        Schema_isPropertyNames(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(500),
          ),
        ).annotate({
          identifier: "EvaluationAnswersInputMap",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type EvaluationAnswersInputMap = Readonly<
  Record<typeof Schema_String.Type, EvaluationAnswerInput>
>;

export const S3Config: Schema_Codec<S3Config> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<S3Config> =>
    Schema_Struct({
      BucketName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
      ),
      BucketPrefix: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
      ),
      EncryptionConfig: Schema_optionalKey(
        optionalRestJsonMember(EncryptionConfig),
      ),
    }).annotate({ identifier: "S3Config" }),
);

export type S3Config = {
  readonly BucketName: typeof Schema_String.Type;
  readonly BucketPrefix: typeof Schema_String.Type;
  readonly EncryptionConfig?: EncryptionConfig;
};

export const KinesisVideoStreamConfig: Schema_Codec<KinesisVideoStreamConfig> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<KinesisVideoStreamConfig> =>
      Schema_Struct({
        Prefix: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
        ),
        RetentionPeriodHours: Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(87600).annotate({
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

export const WorkloadTypeConcurrency: Schema_Codec<WorkloadTypeConcurrency> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<WorkloadTypeConcurrency> =>
      Schema_Struct({
        WorkloadType: Schema_String,
        Concurrency: Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
        CrossChannelWorkloadBehavior: Schema_optionalKey(
          optionalRestJsonMember(CrossChannelWorkloadBehavior),
        ),
      }).annotate({ identifier: "WorkloadTypeConcurrency" }),
  );

export type WorkloadTypeConcurrency = {
  readonly WorkloadType: typeof Schema_String.Type;
  readonly Concurrency: typeof Schema_Number.Type;
  readonly CrossChannelWorkloadBehavior?: CrossChannelWorkloadBehavior;
};

export const SendNotificationActionDefinition: Schema_Codec<SendNotificationActionDefinition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SendNotificationActionDefinition> =>
      Schema_Struct({
        DeliveryMethod: NotificationDeliveryType,
        Subject: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(200),
            ),
          ),
        ),
        Content: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
        ContentType: NotificationContentType,
        Recipient: NotificationRecipientType,
        Exclusion: Schema_optionalKey(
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

export const SendInAppNotificationActionDefinition: Schema_Codec<SendInAppNotificationActionDefinition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SendInAppNotificationActionDefinition> =>
      Schema_Struct({
        Content: NotificationContent,
        Recipient: NotificationRecipientType,
        Exclusion: Schema_optionalKey(
          optionalRestJsonMember(NotificationRecipientType),
        ),
        Priority: Schema_optionalKey(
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

export const AgentInfo: Schema_Codec<AgentInfo> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AgentInfo> =>
      Schema_Struct({
        Id: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        AcceptedByAgentTimestamp: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        PreviewEndTimestamp: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        ConnectedToAgentTimestamp: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        AgentPauseDurationInSeconds: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.check(
              Schema_isFinite(),
              Schema_isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
            ),
          ),
        ),
        HierarchyGroups: Schema_optionalKey(
          optionalRestJsonMember(HierarchyGroups),
        ),
        DeviceInfo: Schema_optionalKey(optionalRestJsonMember(DeviceInfo)),
        Capabilities: Schema_optionalKey(
          optionalRestJsonMember(ParticipantCapabilities),
        ),
        AfterContactWorkDuration: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.check(
              Schema_isFinite(),
              Schema_isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
            ),
          ),
        ),
        AfterContactWorkStartTimestamp: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        AfterContactWorkEndTimestamp: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        AgentInitiatedHoldDuration: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.check(
              Schema_isFinite(),
              Schema_isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
            ),
          ),
        ),
        StateTransitions: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StateTransition)),
        ),
        VoiceEnhancementMode: Schema_optionalKey(
          optionalRestJsonMember(VoiceEnhancementMode),
        ),
        ActiveRegion: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(1024),
            ),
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

export const QualityMetrics: Schema_Codec<QualityMetrics> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<QualityMetrics> =>
      Schema_Struct({
        Agent: Schema_optionalKey(optionalRestJsonMember(AgentQualityMetrics)),
        Customer: Schema_optionalKey(
          optionalRestJsonMember(CustomerQualityMetrics),
        ),
      }).annotate({ identifier: "QualityMetrics" }),
  );

export type QualityMetrics = {
  readonly Agent?: AgentQualityMetrics;
  readonly Customer?: CustomerQualityMetrics;
};

export const ContactEvaluations: Schema_Codec<ContactEvaluations> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ContactEvaluations> =>
      Schema_Record(Schema_String, ContactEvaluation).check(
        Schema_isPropertyNames(Schema_String).annotate({
          identifier: "ContactEvaluations",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type ContactEvaluations = Readonly<
  Record<typeof Schema_String.Type, ContactEvaluation>
>;

export const EvaluationMetadata: Schema_Codec<EvaluationMetadata> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationMetadata> =>
      Schema_Struct({
        ContactId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
        ),
        EvaluatorArn: Schema_String,
        ContactAgentId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(500),
            ),
          ),
        ),
        CalibrationSessionId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(500),
            ),
          ),
        ),
        Score: Schema_optionalKey(optionalRestJsonMember(EvaluationScore)),
        AutoEvaluation: Schema_optionalKey(
          optionalRestJsonMember(AutoEvaluationDetails),
        ),
        Acknowledgement: Schema_optionalKey(
          optionalRestJsonMember(EvaluationAcknowledgement),
        ),
        Review: Schema_optionalKey(
          optionalRestJsonMember(EvaluationReviewMetadata),
        ),
        ContactParticipant: Schema_optionalKey(
          optionalRestJsonMember(EvaluationContactParticipant),
        ),
        SamplingJobId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(500),
            ),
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

export const RealTimeContactAnalysisSegmentTranscript: Schema_Codec<RealTimeContactAnalysisSegmentTranscript> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RealTimeContactAnalysisSegmentTranscript> =>
      Schema_Struct({
        Id: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
        ),
        ParticipantId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
        ),
        ParticipantRole: ParticipantRole,
        DisplayName: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        Content: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(16384),
        ),
        ContentType: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        Time: RealTimeContactAnalysisTimeData,
        Redaction: Schema_optionalKey(
          optionalRestJsonMember(
            RealTimeContactAnalysisTranscriptItemRedaction,
          ),
        ),
        Sentiment: Schema_optionalKey(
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

export const RealTimeContactAnalysisIssueDetected: Schema_Codec<RealTimeContactAnalysisIssueDetected> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RealTimeContactAnalysisIssueDetected> =>
      Schema_Struct({
        TranscriptItems: Schema_Array(
          RealTimeContactAnalysisTranscriptItemWithContent,
        ),
      }).annotate({ identifier: "RealTimeContactAnalysisIssueDetected" }),
  );

export type RealTimeContactAnalysisIssueDetected = {
  readonly TranscriptItems: ReadonlyArray<RealTimeContactAnalysisTranscriptItemWithContent>;
};

export const RealTimeContactAnalysisExtractedInformationValue: Schema_Codec<RealTimeContactAnalysisExtractedInformationValue> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RealTimeContactAnalysisExtractedInformationValue> =>
      Schema_Struct({
        Content: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
        PointsOfInterest: Schema_Array(
          RealTimeContactAnalysisTranscriptItemWithCharacterOffsets,
        ).check(Schema_isMinLength(0), Schema_isMaxLength(10)),
      }).annotate({
        identifier: "RealTimeContactAnalysisExtractedInformationValue",
      }),
  );

export type RealTimeContactAnalysisExtractedInformationValue = {
  readonly Content: typeof Schema_String.Type;
  readonly PointsOfInterest: ReadonlyArray<RealTimeContactAnalysisTranscriptItemWithCharacterOffsets>;
};

export const RealTimeContactAnalysisPointOfInterest: Schema_Codec<RealTimeContactAnalysisPointOfInterest> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RealTimeContactAnalysisPointOfInterest> =>
      Schema_Struct({
        TranscriptItems: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              RealTimeContactAnalysisTranscriptItemWithCharacterOffsets,
            ).check(Schema_isMinLength(0), Schema_isMaxLength(10)),
          ),
        ),
      }).annotate({ identifier: "RealTimeContactAnalysisPointOfInterest" }),
  );

export type RealTimeContactAnalysisPointOfInterest = {
  readonly TranscriptItems?: ReadonlyArray<RealTimeContactAnalysisTranscriptItemWithCharacterOffsets>;
};

export const RealTimeContactAnalysisSegmentAttachments: Schema_Codec<RealTimeContactAnalysisSegmentAttachments> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RealTimeContactAnalysisSegmentAttachments> =>
      Schema_Struct({
        Id: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
        ),
        ParticipantId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
        ),
        ParticipantRole: ParticipantRole,
        DisplayName: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        Attachments: Schema_Array(RealTimeContactAnalysisAttachment).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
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

export const ContactEvaluationAttributeAndCondition: Schema_Codec<ContactEvaluationAttributeAndCondition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ContactEvaluationAttributeAndCondition> =>
      Schema_Struct({
        TagConditions: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(TagCondition)),
        ),
        AttributeConditions: Schema_optionalKey(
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

export const ContentAttributes: Schema_Codec<ContentAttributes> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ContentAttributes> =>
      Schema_Struct({
        RecommenderConfig: Schema_optionalKey(
          optionalRestJsonMember(RecommenderConfig),
        ),
      }).annotate({ identifier: "ContentAttributes" }),
  );

export type ContentAttributes = {
  readonly RecommenderConfig?: RecommenderConfig;
};

export const MetricFilter: Schema_Codec<MetricFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<MetricFilter> =>
      Schema_Struct({
        MetricFilterKey: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
        ),
        Negate: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        NumberCondition: Schema_optionalKey(
          optionalRestJsonMember(MetricFilterNumberCondition),
        ),
        StringCondition: Schema_optionalKey(
          optionalRestJsonMember(MetricFilterStringCondition),
        ),
        BooleanCondition: Schema_optionalKey(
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

export const FieldValue: Schema_Codec<FieldValue> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FieldValue> =>
      Schema_Struct({
        Id: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(500),
        ),
        Value: FieldValueUnion,
      }).annotate({ identifier: "FieldValue" }),
  );

export type FieldValue = {
  readonly Id: typeof Schema_String.Type;
  readonly Value: FieldValueUnion;
};

export const CaseSlaConfiguration: Schema_Codec<CaseSlaConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CaseSlaConfiguration> =>
      Schema_Struct({
        Name: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(500),
          schemaPattern_55,
        ),
        Type: SlaType,
        FieldId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(500),
            ),
          ),
        ),
        TargetFieldValues: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(FieldValueUnion).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(1),
            ),
          ),
        ),
        TargetSlaMinutes: Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1051200).annotate({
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

export const PrimaryAttributeAccessControlConfigurationItem: Schema_Codec<PrimaryAttributeAccessControlConfigurationItem> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PrimaryAttributeAccessControlConfigurationItem> =>
      Schema_Struct({
        PrimaryAttributeValues: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(PrimaryAttributeValue).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(5),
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

export const WorkspaceThemeTypography: Schema_Codec<WorkspaceThemeTypography> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<WorkspaceThemeTypography> =>
      Schema_Struct({
        FontFamily: Schema_optionalKey(optionalRestJsonMember(FontFamily)),
      }).annotate({ identifier: "WorkspaceThemeTypography" }),
  );

export type WorkspaceThemeTypography = {
  readonly FontFamily?: FontFamily;
};

export const SearchContactsAdditionalTimeRangeCriteria: Schema_Codec<SearchContactsAdditionalTimeRangeCriteria> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SearchContactsAdditionalTimeRangeCriteria> =>
      Schema_Struct({
        TimeRange: Schema_optionalKey(
          optionalRestJsonMember(SearchContactsTimeRange),
        ),
        TimestampCondition: Schema_optionalKey(
          optionalRestJsonMember(SearchContactsTimestampCondition),
        ),
      }).annotate({ identifier: "SearchContactsAdditionalTimeRangeCriteria" }),
  );

export type SearchContactsAdditionalTimeRangeCriteria = {
  readonly TimeRange?: SearchContactsTimeRange;
  readonly TimestampCondition?: SearchContactsTimestampCondition;
};

export const AgentFirst: Schema_Codec<AgentFirst> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AgentFirst> =>
      Schema_Struct({
        Preview: Schema_optionalKey(optionalRestJsonMember(Preview)),
      }).annotate({ identifier: "AgentFirst" }),
  );

export type AgentFirst = {
  readonly Preview?: Preview;
};

export const MeetingFeaturesConfiguration: Schema_Codec<MeetingFeaturesConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<MeetingFeaturesConfiguration> =>
      Schema_Struct({
        Audio: Schema_optionalKey(optionalRestJsonMember(AudioFeatures)),
      }).annotate({ identifier: "MeetingFeaturesConfiguration" }),
  );

export type MeetingFeaturesConfiguration = {
  readonly Audio?: AudioFeatures;
};

export const ParticipantTimerConfiguration: Schema_Codec<ParticipantTimerConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ParticipantTimerConfiguration> =>
      Schema_Struct({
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

export const AttributeCondition: Schema_Codec<AttributeCondition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AttributeCondition> =>
      Schema_Struct({
        Name: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(100),
            ),
          ),
        ),
        Value: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
            ),
          ),
        ),
        ProficiencyLevel: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "float" }).check(
              Schema_isFinite(),
              Schema_isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
              Schema_isLessThanOrEqualTo(5).annotate({
                expected: "a value less than or equal to 5",
              }),
            ),
          ),
        ),
        Range: Schema_optionalKey(optionalRestJsonMember(Range)),
        MatchCriteria: Schema_optionalKey(
          optionalRestJsonMember(MatchCriteria),
        ),
        ComparisonOperator: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(127),
            ),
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

export const EvaluationFormNumericQuestionAutomation: Schema_Codec<EvaluationFormNumericQuestionAutomation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationFormNumericQuestionAutomation> =>
      Schema_Union(
        [
          Schema_Struct({
            PropertyValue: NumericQuestionPropertyValueAutomation,
          }).annotate({ title: "PropertyValue" }),
          Schema_Struct({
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

export const EvaluationFormTextQuestionAutomation: Schema_Codec<EvaluationFormTextQuestionAutomation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationFormTextQuestionAutomation> =>
      Schema_Struct({
        AnswerSource: Schema_optionalKey(
          optionalRestJsonMember(EvaluationFormQuestionAutomationAnswerSource),
        ),
      }).annotate({ identifier: "EvaluationFormTextQuestionAutomation" }),
  );

export type EvaluationFormTextQuestionAutomation = {
  readonly AnswerSource?: EvaluationFormQuestionAutomationAnswerSource;
};

export const EvaluationFormSingleSelectQuestionAutomationOption: Schema_Codec<EvaluationFormSingleSelectQuestionAutomationOption> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationFormSingleSelectQuestionAutomationOption> =>
      Schema_Union(
        [
          Schema_Struct({
            RuleCategory: SingleSelectQuestionRuleCategoryAutomation,
          }).annotate({ title: "RuleCategory" }),
        ],
        {
          mode: "oneOf",
        },
      ).annotate({
        identifier: "EvaluationFormSingleSelectQuestionAutomationOption",
      }),
  );

export type EvaluationFormSingleSelectQuestionAutomationOption = {
  readonly RuleCategory: SingleSelectQuestionRuleCategoryAutomation;
};

export const EvaluationFormMultiSelectQuestionAutomationOption: Schema_Codec<EvaluationFormMultiSelectQuestionAutomationOption> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationFormMultiSelectQuestionAutomationOption> =>
      Schema_Union(
        [
          Schema_Struct({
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

export const EvaluationFormItemEnablementExpression: Schema_Codec<EvaluationFormItemEnablementExpression> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationFormItemEnablementExpression> =>
      Schema_Struct({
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

export const EvaluationGenAIAnswerAnalysisDetails: Schema_Codec<EvaluationGenAIAnswerAnalysisDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationGenAIAnswerAnalysisDetails> =>
      Schema_Struct({
        Justification: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
        ),
        PointsOfInterest: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(EvaluationTranscriptPointOfInterest).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(100),
            ),
          ),
        ),
      }).annotate({ identifier: "EvaluationGenAIAnswerAnalysisDetails" }),
  );

export type EvaluationGenAIAnswerAnalysisDetails = {
  readonly Justification?: typeof Schema_String.Type;
  readonly PointsOfInterest?: ReadonlyArray<EvaluationTranscriptPointOfInterest>;
};

export const EvaluationAutomationRuleCategory: Schema_Codec<EvaluationAutomationRuleCategory> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationAutomationRuleCategory> =>
      Schema_Struct({
        Category: Schema_String,
        Condition: QuestionRuleCategoryAutomationCondition,
        PointsOfInterest: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(EvaluationTranscriptPointOfInterest).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(100),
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

export const OutboundEmailContent: Schema_Codec<OutboundEmailContent> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<OutboundEmailContent> =>
      Schema_Struct({
        MessageSourceType: OutboundMessageSourceType,
        TemplatedMessageConfig: Schema_optionalKey(
          optionalRestJsonMember(TemplatedMessageConfig),
        ),
        RawMessage: Schema_optionalKey(
          optionalRestJsonMember(OutboundRawMessage),
        ),
      }).annotate({ identifier: "OutboundEmailContent" }),
  );

export type OutboundEmailContent = {
  readonly MessageSourceType: OutboundMessageSourceType;
  readonly TemplatedMessageConfig?: TemplatedMessageConfig;
  readonly RawMessage?: OutboundRawMessage;
};

export const ContactFlowAttributeFilter: Schema_Codec<ContactFlowAttributeFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ContactFlowAttributeFilter> =>
      Schema_Struct({
        OrConditions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(ContactFlowAttributeAndCondition),
          ),
        ),
        AndCondition: Schema_optionalKey(
          optionalRestJsonMember(ContactFlowAttributeAndCondition),
        ),
        TagCondition: Schema_optionalKey(optionalRestJsonMember(TagCondition)),
        ContactFlowTypeCondition: Schema_optionalKey(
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

export const NextContactEntry: Schema_Codec<NextContactEntry> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<NextContactEntry> =>
      Schema_Struct({
        Type: Schema_optionalKey(optionalRestJsonMember(NextContactType)),
        NextContactMetadata: Schema_optionalKey(
          optionalRestJsonMember(NextContactMetadata),
        ),
      }).annotate({ identifier: "NextContactEntry" }),
  );

export type NextContactEntry = {
  readonly Type?: NextContactType;
  readonly NextContactMetadata?: NextContactMetadata;
};

export const CurrentMetricResult: Schema_Codec<CurrentMetricResult> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CurrentMetricResult> =>
      Schema_Struct({
        Dimensions: Schema_optionalKey(optionalRestJsonMember(Dimensions)),
        Collections: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(CurrentMetricData)),
        ),
      }).annotate({ identifier: "CurrentMetricResult" }),
  );

export type CurrentMetricResult = {
  readonly Dimensions?: Dimensions;
  readonly Collections?: ReadonlyArray<CurrentMetricData>;
};

export const MetricResultV2: Schema_Codec<MetricResultV2> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<MetricResultV2> =>
      Schema_Struct({
        Dimensions: Schema_optionalKey(optionalRestJsonMember(DimensionsV2Map)),
        MetricInterval: Schema_optionalKey(
          optionalRestJsonMember(MetricInterval),
        ),
        Collections: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(MetricDataV2)),
        ),
      }).annotate({ identifier: "MetricResultV2" }),
  );

export type MetricResultV2 = {
  readonly Dimensions?: DimensionsV2Map;
  readonly MetricInterval?: MetricInterval;
  readonly Collections?: ReadonlyArray<MetricDataV2>;
};

export const TaskActionDefinition: Schema_Codec<TaskActionDefinition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TaskActionDefinition> =>
      Schema_Struct({
        Name: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
        ),
        Description: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(4096),
            ),
          ),
        ),
        ContactFlowId: Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
        References: Schema_optionalKey(
          optionalRestJsonMember(ContactReferences),
        ),
      }).annotate({ identifier: "TaskActionDefinition" }),
  );

export type TaskActionDefinition = {
  readonly Name: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly ContactFlowId: typeof Schema_String.Type;
  readonly References?: ContactReferences;
};

export const ExtractionDefinition: Schema_Codec<ExtractionDefinition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ExtractionDefinition> =>
      Schema_Struct({
        Name: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(200),
        ),
        ExtractionDefinitionId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
        ),
        ExtractionDefinitionArn: Schema_String,
        ExtractionConfiguration: ExtractionConfiguration,
        Display: Schema_optionalKey(
          optionalRestJsonMember(ExtractionDefinitionDisplay),
        ),
        CreatedTime: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        LastUpdatedTime: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        LastUpdatedBy: Schema_String,
        Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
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

export const HoursOfOperationOverride: Schema_Codec<HoursOfOperationOverride> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<HoursOfOperationOverride> =>
      Schema_Struct({
        HoursOfOperationOverrideId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(36),
            ),
          ),
        ),
        HoursOfOperationId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        HoursOfOperationArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        Name: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_13)),
        ),
        Description: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_14)),
        ),
        Config: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(HoursOfOperationOverrideConfig).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(100),
            ),
          ),
        ),
        EffectiveFrom: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_15)),
        ),
        EffectiveTill: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_15)),
        ),
        RecurrenceConfig: Schema_optionalKey(
          optionalRestJsonMember(RecurrenceConfig),
        ),
        OverrideType: Schema_optionalKey(optionalRestJsonMember(OverrideType)),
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

export const RuleSearchSummary: Schema_Codec<RuleSearchSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RuleSearchSummary> =>
      Schema_Struct({
        Name: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(200),
          schemaPattern_20,
        ),
        RuleId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
        ),
        RuleArn: Schema_String,
        TriggerEventSource: RuleTriggerEventSource,
        ActionSummaries: Schema_Array(ActionSummary),
        RuleCapabilityTiers: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(RuleCapabilityTier)),
        ),
        PublishStatus: RulePublishStatus,
        PreEvaluationFilters: Schema_optionalKey(
          optionalRestJsonMember(PreEvaluationFilters),
        ),
        CreatedTime: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        LastUpdatedTime: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        LastUpdatedBy: Schema_String,
        Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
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

export const HistoricalMetricData: Schema_Codec<HistoricalMetricData> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<HistoricalMetricData> =>
      Schema_Struct({
        Metric: Schema_optionalKey(optionalRestJsonMember(HistoricalMetric)),
        Value: Schema_optionalKey(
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

export const RealTimeContactAnalysisSegmentsFilter: Schema_Codec<RealTimeContactAnalysisSegmentsFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RealTimeContactAnalysisSegmentsFilter> =>
      Schema_Struct({
        CategoriesAttributeFilter: Schema_optionalKey(
          optionalRestJsonMember(CategoriesAttributeFilter),
        ),
      }).annotate({ identifier: "RealTimeContactAnalysisSegmentsFilter" }),
  );

export type RealTimeContactAnalysisSegmentsFilter = {
  readonly CategoriesAttributeFilter?: CategoriesAttributeFilter;
};

export const AgentStatusSearchFilter: Schema_Codec<AgentStatusSearchFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AgentStatusSearchFilter> =>
      Schema_Struct({
        AttributeFilter: Schema_optionalKey(
          optionalRestJsonMember(ControlPlaneAttributeFilter),
        ),
      }).annotate({ identifier: "AgentStatusSearchFilter" }),
  );

export type AgentStatusSearchFilter = {
  readonly AttributeFilter?: ControlPlaneAttributeFilter;
};

export const DataTableSearchFilter: Schema_Codec<DataTableSearchFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataTableSearchFilter> =>
      Schema_Struct({
        AttributeFilter: Schema_optionalKey(
          optionalRestJsonMember(ControlPlaneAttributeFilter),
        ),
      }).annotate({ identifier: "DataTableSearchFilter" }),
  );

export type DataTableSearchFilter = {
  readonly AttributeFilter?: ControlPlaneAttributeFilter;
};

export const EvaluationFormSearchFilter: Schema_Codec<EvaluationFormSearchFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationFormSearchFilter> =>
      Schema_Struct({
        AttributeFilter: Schema_optionalKey(
          optionalRestJsonMember(ControlPlaneAttributeFilter),
        ),
      }).annotate({ identifier: "EvaluationFormSearchFilter" }),
  );

export type EvaluationFormSearchFilter = {
  readonly AttributeFilter?: ControlPlaneAttributeFilter;
};

export const NotificationSearchFilter: Schema_Codec<NotificationSearchFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<NotificationSearchFilter> =>
      Schema_Struct({
        AttributeFilter: Schema_optionalKey(
          optionalRestJsonMember(ControlPlaneAttributeFilter),
        ),
      }).annotate({ identifier: "NotificationSearchFilter" }),
  );

export type NotificationSearchFilter = {
  readonly AttributeFilter?: ControlPlaneAttributeFilter;
};

export const UserHierarchyGroupSearchFilter: Schema_Codec<UserHierarchyGroupSearchFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<UserHierarchyGroupSearchFilter> =>
      Schema_Struct({
        AttributeFilter: Schema_optionalKey(
          optionalRestJsonMember(ControlPlaneAttributeFilter),
        ),
      }).annotate({ identifier: "UserHierarchyGroupSearchFilter" }),
  );

export type UserHierarchyGroupSearchFilter = {
  readonly AttributeFilter?: ControlPlaneAttributeFilter;
};

export const ViewSearchFilter: Schema_Codec<ViewSearchFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ViewSearchFilter> =>
      Schema_Struct({
        AttributeFilter: Schema_optionalKey(
          optionalRestJsonMember(ControlPlaneAttributeFilter),
        ),
      }).annotate({ identifier: "ViewSearchFilter" }),
  );

export type ViewSearchFilter = {
  readonly AttributeFilter?: ControlPlaneAttributeFilter;
};

export const WorkspaceAssociationSearchFilter: Schema_Codec<WorkspaceAssociationSearchFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<WorkspaceAssociationSearchFilter> =>
      Schema_Struct({
        AttributeFilter: Schema_optionalKey(
          optionalRestJsonMember(ControlPlaneAttributeFilter),
        ),
      }).annotate({ identifier: "WorkspaceAssociationSearchFilter" }),
  );

export type WorkspaceAssociationSearchFilter = {
  readonly AttributeFilter?: ControlPlaneAttributeFilter;
};

export const WorkspaceSearchFilter: Schema_Codec<WorkspaceSearchFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<WorkspaceSearchFilter> =>
      Schema_Struct({
        AttributeFilter: Schema_optionalKey(
          optionalRestJsonMember(ControlPlaneAttributeFilter),
        ),
      }).annotate({ identifier: "WorkspaceSearchFilter" }),
  );

export type WorkspaceSearchFilter = {
  readonly AttributeFilter?: ControlPlaneAttributeFilter;
};

export const RulesSearchFilter: Schema_Codec<RulesSearchFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RulesSearchFilter> =>
      Schema_Struct({
        AttributeFilter: Schema_optionalKey(
          optionalRestJsonMember(RuleAttributeFilter),
        ),
      }).annotate({ identifier: "RulesSearchFilter" }),
  );

export type RulesSearchFilter = {
  readonly AttributeFilter?: RuleAttributeFilter;
};

export const ListCondition: Schema_Codec<ListCondition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ListCondition> =>
      Schema_Struct({
        TargetListType: Schema_optionalKey(
          optionalRestJsonMember(TargetListType),
        ),
        Conditions: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(Condition)),
        ),
      }).annotate({ identifier: "ListCondition" }),
  );

export type ListCondition = {
  readonly TargetListType?: TargetListType;
  readonly Conditions?: ReadonlyArray<Condition>;
};

export const ContactAnalysis: Schema_Codec<ContactAnalysis> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ContactAnalysis> =>
      Schema_Struct({
        Transcript: Schema_optionalKey(optionalRestJsonMember(Transcript)),
      }).annotate({ identifier: "ContactAnalysis" }),
  );

export type ContactAnalysis = {
  readonly Transcript?: Transcript;
};

export const SearchableRoutingCriteria: Schema_Codec<SearchableRoutingCriteria> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SearchableRoutingCriteria> =>
      Schema_Struct({
        Steps: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(SearchableRoutingCriteriaStep)),
        ),
      }).annotate({ identifier: "SearchableRoutingCriteria" }),
  );

export type SearchableRoutingCriteria = {
  readonly Steps?: ReadonlyArray<SearchableRoutingCriteriaStep>;
};

export const ControlPlaneUserAttributeFilter: Schema_Codec<ControlPlaneUserAttributeFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ControlPlaneUserAttributeFilter> =>
      Schema_Struct({
        OrConditions: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AttributeAndCondition)),
        ),
        AndCondition: Schema_optionalKey(
          optionalRestJsonMember(AttributeAndCondition),
        ),
        TagCondition: Schema_optionalKey(optionalRestJsonMember(TagCondition)),
        HierarchyGroupCondition: Schema_optionalKey(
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

export const InstanceStorageConfig: Schema_Codec<InstanceStorageConfig> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<InstanceStorageConfig> =>
      Schema_Struct({
        AssociationId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(100),
            ),
          ),
        ),
        StorageType: StorageType,
        S3Config: Schema_optionalKey(optionalRestJsonMember(S3Config)),
        KinesisVideoStreamConfig: Schema_optionalKey(
          optionalRestJsonMember(KinesisVideoStreamConfig),
        ),
        KinesisStreamConfig: Schema_optionalKey(
          optionalRestJsonMember(KinesisStreamConfig),
        ),
        KinesisFirehoseConfig: Schema_optionalKey(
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

export const MediaConcurrency: Schema_Codec<MediaConcurrency> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<MediaConcurrency> =>
      Schema_Struct({
        Channel: Channel,
        Concurrency: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ default: 0 }).check(
              Schema_isFinite(),
              Schema_isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
              Schema_isLessThanOrEqualTo(10).annotate({
                expected: "a value less than or equal to 10",
              }),
            ),
          ),
        ),
        CrossChannelBehavior: Schema_optionalKey(
          optionalRestJsonMember(CrossChannelBehavior),
        ),
        WorkloadTypeConcurrencies: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(WorkloadTypeConcurrency).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(5),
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

export const RealTimeContactAnalysisSegmentIssues: Schema_Codec<RealTimeContactAnalysisSegmentIssues> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RealTimeContactAnalysisSegmentIssues> =>
      Schema_Struct({
        IssuesDetected: Schema_Array(RealTimeContactAnalysisIssueDetected),
      }).annotate({ identifier: "RealTimeContactAnalysisSegmentIssues" }),
  );

export type RealTimeContactAnalysisSegmentIssues = {
  readonly IssuesDetected: ReadonlyArray<RealTimeContactAnalysisIssueDetected>;
};

export const RealTimeContactAnalysisSegmentExtractedInformation: Schema_Codec<RealTimeContactAnalysisSegmentExtractedInformation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RealTimeContactAnalysisSegmentExtractedInformation> =>
      Schema_Struct({
        ExtractionDefinitionId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
        ),
        ExtractionDefinitionName: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(200),
        ),
        ExtractionDefinitionDisplayLabel: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(25),
            ),
          ),
        ),
        ExtractedValues: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(RealTimeContactAnalysisExtractedInformationValue),
          ),
        ),
        FailureCode: Schema_optionalKey(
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

export const RealTimeContactAnalysisCategoryDetails: Schema_Codec<RealTimeContactAnalysisCategoryDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RealTimeContactAnalysisCategoryDetails> =>
      Schema_Struct({
        RuleId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        PointsOfInterest: Schema_Array(
          RealTimeContactAnalysisPointOfInterest,
        ).check(Schema_isMinLength(0), Schema_isMaxLength(5)),
      }).annotate({ identifier: "RealTimeContactAnalysisCategoryDetails" }),
  );

export type RealTimeContactAnalysisCategoryDetails = {
  readonly RuleId?: typeof Schema_String.Type;
  readonly PointsOfInterest: ReadonlyArray<RealTimeContactAnalysisPointOfInterest>;
};

export const ContactEvaluationAttributeFilter: Schema_Codec<ContactEvaluationAttributeFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ContactEvaluationAttributeFilter> =>
      Schema_Struct({
        OrConditions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(ContactEvaluationAttributeAndCondition),
          ),
        ),
        AndCondition: Schema_optionalKey(
          optionalRestJsonMember(ContactEvaluationAttributeAndCondition),
        ),
        TagCondition: Schema_optionalKey(optionalRestJsonMember(TagCondition)),
        ContactEvaluationAttributeCondition: Schema_optionalKey(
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

export const WebNotificationContent: Schema_Codec<WebNotificationContent> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<WebNotificationContent> =>
      Schema_Struct({
        Type: NotificationType,
        ViewArn: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(500),
            ),
          ),
        ),
        Attributes: Schema_optionalKey(
          optionalRestJsonMember(ContentAttributes),
        ),
      }).annotate({ identifier: "WebNotificationContent" }),
  );

export type WebNotificationContent = {
  readonly Type: NotificationType;
  readonly ViewArn?: typeof Schema_String.Type;
  readonly Attributes?: ContentAttributes;
};

export const CalculationComponent: Schema_Codec<CalculationComponent> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CalculationComponent> =>
      Schema_Struct({
        Alias: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
        ),
        MetricName: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
            ),
          ),
        ),
        MetricId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(150),
            ),
          ),
        ),
        MetricFilters: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(MetricFilter).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(5),
            ),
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

export const CreateCaseActionDefinition: Schema_Codec<CreateCaseActionDefinition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CreateCaseActionDefinition> =>
      Schema_Struct({
        Fields: Schema_Array(FieldValue),
        TemplateId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(500),
        ),
      }).annotate({ identifier: "CreateCaseActionDefinition" }),
  );

export type CreateCaseActionDefinition = {
  readonly Fields: ReadonlyArray<FieldValue>;
  readonly TemplateId: typeof Schema_String.Type;
};

export const UpdateCaseActionDefinition: Schema_Codec<UpdateCaseActionDefinition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<UpdateCaseActionDefinition> =>
      Schema_Struct({
        Fields: Schema_Array(FieldValue),
      }).annotate({ identifier: "UpdateCaseActionDefinition" }),
  );

export type UpdateCaseActionDefinition = {
  readonly Fields: ReadonlyArray<FieldValue>;
};

export const AssignSlaActionDefinition: Schema_Codec<AssignSlaActionDefinition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AssignSlaActionDefinition> =>
      Schema_Struct({
        SlaAssignmentType: SlaAssignmentType,
        CaseSlaConfiguration: Schema_optionalKey(
          optionalRestJsonMember(CaseSlaConfiguration),
        ),
      }).annotate({ identifier: "AssignSlaActionDefinition" }),
  );

export type AssignSlaActionDefinition = {
  readonly SlaAssignmentType: SlaAssignmentType;
  readonly CaseSlaConfiguration?: CaseSlaConfiguration;
};

export const DataTableAccessControlConfiguration: Schema_Codec<DataTableAccessControlConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataTableAccessControlConfiguration> =>
      Schema_Struct({
        PrimaryAttributeAccessControlConfiguration: Schema_optionalKey(
          optionalRestJsonMember(
            PrimaryAttributeAccessControlConfigurationItem,
          ),
        ),
      }).annotate({ identifier: "DataTableAccessControlConfiguration" }),
  );

export type DataTableAccessControlConfiguration = {
  readonly PrimaryAttributeAccessControlConfiguration?: PrimaryAttributeAccessControlConfigurationItem;
};

export const WorkspaceThemeConfig: Schema_Codec<WorkspaceThemeConfig> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<WorkspaceThemeConfig> =>
      Schema_Struct({
        Palette: Schema_optionalKey(
          optionalRestJsonMember(WorkspaceThemePalette),
        ),
        Images: Schema_optionalKey(
          optionalRestJsonMember(WorkspaceThemeImages),
        ),
        Typography: Schema_optionalKey(
          optionalRestJsonMember(WorkspaceThemeTypography),
        ),
      }).annotate({ identifier: "WorkspaceThemeConfig" }),
  );

export type WorkspaceThemeConfig = {
  readonly Palette?: WorkspaceThemePalette;
  readonly Images?: WorkspaceThemeImages;
  readonly Typography?: WorkspaceThemeTypography;
};

export const SearchContactsAdditionalTimeRange: Schema_Codec<SearchContactsAdditionalTimeRange> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SearchContactsAdditionalTimeRange> =>
      Schema_Struct({
        Criteria: Schema_Array(SearchContactsAdditionalTimeRangeCriteria),
        MatchType: SearchContactsMatchType,
      }).annotate({ identifier: "SearchContactsAdditionalTimeRange" }),
  );

export type SearchContactsAdditionalTimeRange = {
  readonly Criteria: ReadonlyArray<SearchContactsAdditionalTimeRangeCriteria>;
  readonly MatchType: SearchContactsMatchType;
};

export const OutboundStrategyConfig: Schema_Codec<OutboundStrategyConfig> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<OutboundStrategyConfig> =>
      Schema_Struct({
        AgentFirst: Schema_optionalKey(optionalRestJsonMember(AgentFirst)),
      }).annotate({ identifier: "OutboundStrategyConfig" }),
  );

export type OutboundStrategyConfig = {
  readonly AgentFirst?: AgentFirst;
};

export const Meeting: Schema_Codec<Meeting> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Meeting> =>
    Schema_Struct({
      MediaRegion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      MediaPlacement: Schema_optionalKey(
        optionalRestJsonMember(MediaPlacement),
      ),
      MeetingFeatures: Schema_optionalKey(
        optionalRestJsonMember(MeetingFeaturesConfiguration),
      ),
      MeetingId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "Meeting" }),
);

export type Meeting = {
  readonly MediaRegion?: typeof Schema_String.Type;
  readonly MediaPlacement?: MediaPlacement;
  readonly MeetingFeatures?: MeetingFeaturesConfiguration;
  readonly MeetingId?: typeof Schema_String.Type;
};

export const ChatParticipantRoleConfig: Schema_Codec<ChatParticipantRoleConfig> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ChatParticipantRoleConfig> =>
      Schema_Struct({
        ParticipantTimerConfigList: Schema_Array(
          ParticipantTimerConfiguration,
        ).check(Schema_isMinLength(1), Schema_isMaxLength(6)),
      }).annotate({ identifier: "ChatParticipantRoleConfig" }),
  );

export type ChatParticipantRoleConfig = {
  readonly ParticipantTimerConfigList: ReadonlyArray<ParticipantTimerConfiguration>;
};

export const Expression: Schema_Codec<Expression> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<Expression> =>
      Schema_Struct({
        AttributeCondition: Schema_optionalKey(
          optionalRestJsonMember(AttributeCondition),
        ),
        AndExpression: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend((): Schema_Codec<Expression> => Expression),
            ),
          ),
        ),
        OrExpression: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend((): Schema_Codec<Expression> => Expression),
            ),
          ),
        ),
        NotAttributeCondition: Schema_optionalKey(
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

export const EvaluationFormNumericQuestionProperties: Schema_Codec<EvaluationFormNumericQuestionProperties> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationFormNumericQuestionProperties> =>
      Schema_Struct({
        MinValue: Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
        ),
        MaxValue: Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
        ),
        Options: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(EvaluationFormNumericQuestionOption),
          ),
        ),
        Automation: Schema_optionalKey(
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

export const EvaluationFormTextQuestionProperties: Schema_Codec<EvaluationFormTextQuestionProperties> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationFormTextQuestionProperties> =>
      Schema_Struct({
        Automation: Schema_optionalKey(
          optionalRestJsonMember(EvaluationFormTextQuestionAutomation),
        ),
      }).annotate({ identifier: "EvaluationFormTextQuestionProperties" }),
  );

export type EvaluationFormTextQuestionProperties = {
  readonly Automation?: EvaluationFormTextQuestionAutomation;
};

export const EvaluationFormSingleSelectQuestionAutomation: Schema_Codec<EvaluationFormSingleSelectQuestionAutomation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationFormSingleSelectQuestionAutomation> =>
      Schema_Struct({
        Options: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              EvaluationFormSingleSelectQuestionAutomationOption,
            ).annotate({ default: [] }),
          ),
        ),
        DefaultOptionRefId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        AnswerSource: Schema_optionalKey(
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

export const EvaluationFormMultiSelectQuestionAutomation: Schema_Codec<EvaluationFormMultiSelectQuestionAutomation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationFormMultiSelectQuestionAutomation> =>
      Schema_Struct({
        Options: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(EvaluationFormMultiSelectQuestionAutomationOption),
          ),
        ),
        DefaultOptionRefIds: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(Schema_String)),
        ),
        AnswerSource: Schema_optionalKey(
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

export const EvaluationFormItemEnablementConditionOperand: Schema_Codec<EvaluationFormItemEnablementConditionOperand> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationFormItemEnablementConditionOperand> =>
      Schema_Union(
        [
          Schema_Struct({
            Expression: EvaluationFormItemEnablementExpression,
          }).annotate({ title: "Expression" }),
          Schema_Struct({
            Condition: Schema_suspend(
              (): Schema_Codec<EvaluationFormItemEnablementCondition> =>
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

export const EvaluationContactLensAnswerAnalysisDetails: Schema_Codec<EvaluationContactLensAnswerAnalysisDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationContactLensAnswerAnalysisDetails> =>
      Schema_Struct({
        MatchedRuleCategories: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(EvaluationAutomationRuleCategory),
          ),
        ),
      }).annotate({ identifier: "EvaluationContactLensAnswerAnalysisDetails" }),
  );

export type EvaluationContactLensAnswerAnalysisDetails = {
  readonly MatchedRuleCategories?: ReadonlyArray<EvaluationAutomationRuleCategory>;
};

export const ContactFlowSearchFilter: Schema_Codec<ContactFlowSearchFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ContactFlowSearchFilter> =>
      Schema_Struct({
        TagFilter: Schema_optionalKey(
          optionalRestJsonMember(ControlPlaneTagFilter),
        ),
        FlowAttributeFilter: Schema_optionalKey(
          optionalRestJsonMember(ContactFlowAttributeFilter),
        ),
      }).annotate({ identifier: "ContactFlowSearchFilter" }),
  );

export type ContactFlowSearchFilter = {
  readonly TagFilter?: ControlPlaneTagFilter;
  readonly FlowAttributeFilter?: ContactFlowAttributeFilter;
};

export const HistoricalMetricResult: Schema_Codec<HistoricalMetricResult> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<HistoricalMetricResult> =>
      Schema_Struct({
        Dimensions: Schema_optionalKey(optionalRestJsonMember(Dimensions)),
        Collections: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(HistoricalMetricData)),
        ),
      }).annotate({ identifier: "HistoricalMetricResult" }),
  );

export type HistoricalMetricResult = {
  readonly Dimensions?: Dimensions;
  readonly Collections?: ReadonlyArray<HistoricalMetricData>;
};

export const UserSearchCriteria: Schema_Codec<UserSearchCriteria> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<UserSearchCriteria> =>
      Schema_Struct({
        OrConditions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend(
                (): Schema_Codec<UserSearchCriteria> => UserSearchCriteria,
              ),
            ),
          ),
        ),
        AndConditions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend(
                (): Schema_Codec<UserSearchCriteria> => UserSearchCriteria,
              ),
            ),
          ),
        ),
        StringCondition: Schema_optionalKey(
          optionalRestJsonMember(StringCondition),
        ),
        ListCondition: Schema_optionalKey(
          optionalRestJsonMember(ListCondition),
        ),
        HierarchyGroupCondition: Schema_optionalKey(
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

export const UserSearchFilter: Schema_Codec<UserSearchFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<UserSearchFilter> =>
      Schema_Struct({
        TagFilter: Schema_optionalKey(
          optionalRestJsonMember(ControlPlaneTagFilter),
        ),
        UserAttributeFilter: Schema_optionalKey(
          optionalRestJsonMember(ControlPlaneUserAttributeFilter),
        ),
      }).annotate({ identifier: "UserSearchFilter" }),
  );

export type UserSearchFilter = {
  readonly TagFilter?: ControlPlaneTagFilter;
  readonly UserAttributeFilter?: ControlPlaneUserAttributeFilter;
};

export const RoutingProfile: Schema_Codec<RoutingProfile> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RoutingProfile> =>
      Schema_Struct({
        InstanceId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(100),
            ),
          ),
        ),
        Name: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(127),
            ),
          ),
        ),
        RoutingProfileArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        RoutingProfileId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        Description: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(250),
            ),
          ),
        ),
        MediaConcurrencies: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(MediaConcurrency)),
        ),
        DefaultOutboundQueueId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
        NumberOfAssociatedQueues: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        NumberOfAssociatedManualAssignmentQueues: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        NumberOfAssociatedUsers: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        AgentAvailabilityTimer: Schema_optionalKey(
          optionalRestJsonMember(AgentAvailabilityTimer),
        ),
        LastModifiedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LastModifiedRegion: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
        ),
        IsDefault: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        AssociatedQueueIds: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(Schema_String)),
        ),
        AssociatedManualAssignmentQueueIds: Schema_optionalKey(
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

export const RealTimeContactAnalysisMatchedDetails: Schema_Codec<RealTimeContactAnalysisMatchedDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RealTimeContactAnalysisMatchedDetails> =>
      Schema_Record(
        Schema_String,
        RealTimeContactAnalysisCategoryDetails,
      ).check(
        Schema_isMinProperties(0).annotate({
          expected: "a value with at least 0 entries",
        }),
        Schema_isMaxProperties(150).annotate({
          expected: "a value with at most 150 entries",
        }),
        Schema_isPropertyNames(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ).annotate({
          identifier: "RealTimeContactAnalysisMatchedDetails",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type RealTimeContactAnalysisMatchedDetails = Readonly<
  Record<typeof Schema_String.Type, RealTimeContactAnalysisCategoryDetails>
>;

export const EvaluationSearchFilter: Schema_Codec<EvaluationSearchFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationSearchFilter> =>
      Schema_Struct({
        AttributeFilter: Schema_optionalKey(
          optionalRestJsonMember(ControlPlaneAttributeFilter),
        ),
        ContactEvaluationAttributeFilter: Schema_optionalKey(
          optionalRestJsonMember(ContactEvaluationAttributeFilter),
        ),
      }).annotate({ identifier: "EvaluationSearchFilter" }),
  );

export type EvaluationSearchFilter = {
  readonly AttributeFilter?: ControlPlaneAttributeFilter;
  readonly ContactEvaluationAttributeFilter?: ContactEvaluationAttributeFilter;
};

export const MetricCalculation: Schema_Codec<MetricCalculation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<MetricCalculation> =>
      Schema_Struct({
        CalculationComponents: Schema_Array(CalculationComponent).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(5),
        ),
        Calculation: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      }).annotate({ identifier: "MetricCalculation" }),
  );

export type MetricCalculation = {
  readonly CalculationComponents: ReadonlyArray<CalculationComponent>;
  readonly Calculation: typeof Schema_String.Type;
};

export const RuleAction: Schema_Codec<RuleAction> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RuleAction> =>
      Schema_Struct({
        ActionType: ActionType,
        TaskAction: Schema_optionalKey(
          optionalRestJsonMember(TaskActionDefinition),
        ),
        EventBridgeAction: Schema_optionalKey(
          optionalRestJsonMember(EventBridgeActionDefinition),
        ),
        AssignContactCategoryAction: Schema_optionalKey(
          optionalRestJsonMember(AssignContactCategoryActionDefinition),
        ),
        SendNotificationAction: Schema_optionalKey(
          optionalRestJsonMember(SendNotificationActionDefinition),
        ),
        CreateCaseAction: Schema_optionalKey(
          optionalRestJsonMember(CreateCaseActionDefinition),
        ),
        UpdateCaseAction: Schema_optionalKey(
          optionalRestJsonMember(UpdateCaseActionDefinition),
        ),
        AssignSlaAction: Schema_optionalKey(
          optionalRestJsonMember(AssignSlaActionDefinition),
        ),
        EndAssociatedTasksAction: Schema_optionalKey(
          optionalRestJsonMember(EndAssociatedTasksActionDefinition),
        ),
        SubmitAutoEvaluationAction: Schema_optionalKey(
          optionalRestJsonMember(SubmitAutoEvaluationActionDefinition),
        ),
        ExtractInformationAction: Schema_optionalKey(
          optionalRestJsonMember(ExtractInformationActionDefinition),
        ),
        SendInAppNotificationAction: Schema_optionalKey(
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
  readonly SubmitAutoEvaluationAction?: SubmitAutoEvaluationActionDefinition;
  readonly ExtractInformationAction?: ExtractInformationActionDefinition;
  readonly SendInAppNotificationAction?: SendInAppNotificationActionDefinition;
};

export const GranularAccessControlConfiguration: Schema_Codec<GranularAccessControlConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GranularAccessControlConfiguration> =>
      Schema_Struct({
        DataTableAccessControlConfiguration: Schema_optionalKey(
          optionalRestJsonMember(DataTableAccessControlConfiguration),
        ),
      }).annotate({ identifier: "GranularAccessControlConfiguration" }),
  );

export type GranularAccessControlConfiguration = {
  readonly DataTableAccessControlConfiguration?: DataTableAccessControlConfiguration;
};

export const WorkspaceTheme: Schema_Codec<WorkspaceTheme> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<WorkspaceTheme> =>
      Schema_Struct({
        Light: Schema_optionalKey(optionalRestJsonMember(WorkspaceThemeConfig)),
        Dark: Schema_optionalKey(optionalRestJsonMember(WorkspaceThemeConfig)),
      }).annotate({ identifier: "WorkspaceTheme" }),
  );

export type WorkspaceTheme = {
  readonly Light?: WorkspaceThemeConfig;
  readonly Dark?: WorkspaceThemeConfig;
};

export const SearchCriteria: Schema_Codec<SearchCriteria> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SearchCriteria> =>
      Schema_Struct({
        Name: Schema_optionalKey(optionalRestJsonMember(NameCriteria)),
        AgentIds: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_String.check(
                Schema_isMinLength(1),
                Schema_isMaxCodePoints(256),
              ),
            ).check(Schema_isMinLength(0), Schema_isMaxLength(100)),
          ),
        ),
        AgentHierarchyGroups: Schema_optionalKey(
          optionalRestJsonMember(AgentHierarchyGroups),
        ),
        Channels: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(Channel)),
        ),
        ContactAnalysis: Schema_optionalKey(
          optionalRestJsonMember(ContactAnalysis),
        ),
        InitiationMethods: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(ContactInitiationMethod)),
        ),
        QueueIds: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(100),
            ),
          ),
        ),
        RoutingCriteria: Schema_optionalKey(
          optionalRestJsonMember(SearchableRoutingCriteria),
        ),
        AdditionalTimeRange: Schema_optionalKey(
          optionalRestJsonMember(SearchContactsAdditionalTimeRange),
        ),
        SearchableContactAttributes: Schema_optionalKey(
          optionalRestJsonMember(SearchableContactAttributes),
        ),
        SearchableSegmentAttributes: Schema_optionalKey(
          optionalRestJsonMember(SearchableSegmentAttributes),
        ),
        ActiveRegions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern_9)),
          ),
        ),
        ContactTags: Schema_optionalKey(
          optionalRestJsonMember(ControlPlaneTagFilter),
        ),
        AiAgents: Schema_optionalKey(optionalRestJsonMember(AiAgentsCriteria)),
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

export const OutboundStrategy: Schema_Codec<OutboundStrategy> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<OutboundStrategy> =>
      Schema_Struct({
        Type: OutboundStrategyType,
        Config: Schema_optionalKey(
          optionalRestJsonMember(OutboundStrategyConfig),
        ),
      }).annotate({ identifier: "OutboundStrategy" }),
  );

export type OutboundStrategy = {
  readonly Type: OutboundStrategyType;
  readonly Config?: OutboundStrategyConfig;
};

export const ConnectionData: Schema_Codec<ConnectionData> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ConnectionData> =>
      Schema_Struct({
        Attendee: Schema_optionalKey(optionalRestJsonMember(Attendee)),
        Meeting: Schema_optionalKey(optionalRestJsonMember(Meeting)),
      }).annotate({ identifier: "ConnectionData" }),
  );

export type ConnectionData = {
  readonly Attendee?: Attendee;
  readonly Meeting?: Meeting;
};

export const UpdateParticipantRoleConfigChannelInfo: Schema_Codec<UpdateParticipantRoleConfigChannelInfo> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<UpdateParticipantRoleConfigChannelInfo> =>
      Schema_Union(
        [
          Schema_Struct({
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

export const RoutingCriteriaInputStep: Schema_Codec<RoutingCriteriaInputStep> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RoutingCriteriaInputStep> =>
      Schema_Struct({
        Expiry: Schema_optionalKey(
          optionalRestJsonMember(RoutingCriteriaInputStepExpiry),
        ),
        Expression: Schema_optionalKey(optionalRestJsonMember(Expression)),
      }).annotate({ identifier: "RoutingCriteriaInputStep" }),
  );

export type RoutingCriteriaInputStep = {
  readonly Expiry?: RoutingCriteriaInputStepExpiry;
  readonly Expression?: Expression;
};

export const Step: Schema_Codec<Step> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Step> =>
    Schema_Struct({
      Expiry: Schema_optionalKey(optionalRestJsonMember(Expiry)),
      Expression: Schema_optionalKey(optionalRestJsonMember(Expression)),
      Status: Schema_optionalKey(
        optionalRestJsonMember(RoutingCriteriaStepStatus),
      ),
    }).annotate({ identifier: "Step" }),
);

export type Step = {
  readonly Expiry?: Expiry;
  readonly Expression?: Expression;
  readonly Status?: RoutingCriteriaStepStatus;
};

export const EvaluationFormSingleSelectQuestionProperties: Schema_Codec<EvaluationFormSingleSelectQuestionProperties> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationFormSingleSelectQuestionProperties> =>
      Schema_Struct({
        Options: Schema_Array(EvaluationFormSingleSelectQuestionOption),
        DisplayAs: Schema_optionalKey(
          optionalRestJsonMember(EvaluationFormSingleSelectQuestionDisplayMode),
        ),
        Automation: Schema_optionalKey(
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

export const EvaluationFormMultiSelectQuestionProperties: Schema_Codec<EvaluationFormMultiSelectQuestionProperties> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationFormMultiSelectQuestionProperties> =>
      Schema_Struct({
        Options: Schema_Array(EvaluationFormMultiSelectQuestionOption),
        DisplayAs: Schema_optionalKey(
          optionalRestJsonMember(EvaluationFormMultiSelectQuestionDisplayMode),
        ),
        Automation: Schema_optionalKey(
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

export const EvaluationFormItemEnablementCondition: Schema_Codec<EvaluationFormItemEnablementCondition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationFormItemEnablementCondition> =>
      Schema_Struct({
        Operands: Schema_Array(EvaluationFormItemEnablementConditionOperand),
        Operator: Schema_optionalKey(
          optionalRestJsonMember(EvaluationFormItemEnablementOperator),
        ),
      }).annotate({ identifier: "EvaluationFormItemEnablementCondition" }),
  );

export type EvaluationFormItemEnablementCondition = {
  readonly Operands: ReadonlyArray<EvaluationFormItemEnablementConditionOperand>;
  readonly Operator?: EvaluationFormItemEnablementOperator;
};

export const EvaluationQuestionAnswerAnalysisDetails: Schema_Codec<EvaluationQuestionAnswerAnalysisDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationQuestionAnswerAnalysisDetails> =>
      Schema_Union(
        [
          Schema_Struct({
            GenAI: EvaluationGenAIAnswerAnalysisDetails,
          }).annotate({ title: "GenAI" }),
          Schema_Struct({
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

export const RealTimeContactAnalysisSegmentCategories: Schema_Codec<RealTimeContactAnalysisSegmentCategories> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RealTimeContactAnalysisSegmentCategories> =>
      Schema_Struct({
        MatchedDetails: RealTimeContactAnalysisMatchedDetails,
      }).annotate({ identifier: "RealTimeContactAnalysisSegmentCategories" }),
  );

export type RealTimeContactAnalysisSegmentCategories = {
  readonly MatchedDetails: RealTimeContactAnalysisMatchedDetails;
};

export const MetricDefinition: Schema_Codec<MetricDefinition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<MetricDefinition> =>
      Schema_Struct({
        Arn: Schema_String,
        Id: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(150),
        ),
        Name: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
        ),
        Description: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(500),
            ),
          ),
        ),
        MetricCalculation: Schema_optionalKey(
          optionalRestJsonMember(MetricCalculation),
        ),
        CreationMethod: Schema_optionalKey(
          optionalRestJsonMember(MetricCreationMethod),
        ),
        Status: Schema_optionalKey(optionalRestJsonMember(MetricStatus)),
        Type: MetricType,
        Unit: MetricUnit,
        PositiveTrendIndicator: Schema_optionalKey(
          optionalRestJsonMember(TrendIndicator),
        ),
        Groupings: Schema_Array(Schema_String),
        Filters: Schema_Array(AvailableFilter),
        EffectiveTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        RefreshRate: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
          ),
        ),
        Category: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
        ),
        SupportedStats: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(Schema_String)),
        ),
        DefaultStat: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(50),
            ),
          ),
        ),
        SupportsPreaggregateCalculation: Schema_Boolean.annotate({
          default: false,
        }),
        SupportsCustomCalculation: Schema_Boolean.annotate({ default: false }),
        PrimaryEventSource: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(100),
            ),
          ),
        ),
        PrimaryEventSourceEffectiveTimestampType: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(100),
            ),
          ),
        ),
        CreatedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        CreatedUser: Schema_optionalKey(optionalRestJsonMember(CreatedByInfo)),
        LastModifiedRegion: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
        ),
        LastModifiedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LastModifiedUser: Schema_optionalKey(
          optionalRestJsonMember(CreatedByInfo),
        ),
        Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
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

export const Rule: Schema_Codec<Rule> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Rule> =>
    Schema_Struct({
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(200),
        schemaPattern_20,
      ),
      RuleId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      RuleArn: Schema_String,
      TriggerEventSource: RuleTriggerEventSource,
      RuleCapabilityTiers: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(RuleCapabilityTier)),
      ),
      Function: Schema_String,
      Actions: Schema_Array(RuleAction),
      PublishStatus: RulePublishStatus,
      PreEvaluationFilters: Schema_optionalKey(
        optionalRestJsonMember(PreEvaluationFilters),
      ),
      CreatedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      LastUpdatedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      LastUpdatedBy: Schema_String,
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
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

export const SecurityProfile: Schema_Codec<SecurityProfile> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SecurityProfile> =>
      Schema_Struct({
        Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        OrganizationResourceId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(100),
            ),
          ),
        ),
        Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        SecurityProfileName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        Description: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(250),
            ),
          ),
        ),
        Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
        AllowedAccessControlTags: Schema_optionalKey(
          optionalRestJsonMember(AllowedAccessControlTags),
        ),
        TagRestrictedResources: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_String.check(
                Schema_isMinLength(1),
                Schema_isMaxCodePoints(128),
              ),
            ).check(Schema_isMinLength(0), Schema_isMaxLength(10)),
          ),
        ),
        LastModifiedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LastModifiedRegion: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
        ),
        HierarchyRestrictedResources: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_String.check(
                Schema_isMinLength(1),
                Schema_isMaxCodePoints(128),
              ),
            ),
          ),
        ),
        AllowedAccessControlHierarchyGroupId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        GranularAccessControlConfiguration: Schema_optionalKey(
          optionalRestJsonMember(GranularAccessControlConfiguration),
        ),
        Type: Schema_optionalKey(optionalRestJsonMember(SecurityProfileType)),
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

export const Workspace: Schema_Codec<Workspace> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<Workspace> =>
      Schema_Struct({
        Visibility: Schema_optionalKey(optionalRestJsonMember(Visibility)),
        Id: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
        ),
        Name: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_33,
        ),
        Arn: Schema_String,
        Description: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(500),
              schemaPattern_34,
            ),
          ),
        ),
        Theme: Schema_optionalKey(optionalRestJsonMember(WorkspaceTheme)),
        Title: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(127),
              schemaPattern_35,
            ),
          ),
        ),
        LastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        LastModifiedRegion: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
        ),
        Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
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

export const ContactDataRequest: Schema_Codec<ContactDataRequest> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ContactDataRequest> =>
      Schema_Struct({
        SystemEndpoint: Schema_optionalKey(optionalRestJsonMember(Endpoint)),
        CustomerEndpoint: Schema_optionalKey(optionalRestJsonMember(Endpoint)),
        RequestIdentifier: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(80),
            ),
          ),
        ),
        QueueId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Attributes: Schema_optionalKey(optionalRestJsonMember(Attributes)),
        Campaign: Schema_optionalKey(optionalRestJsonMember(Campaign)),
        OutboundStrategy: Schema_optionalKey(
          optionalRestJsonMember(OutboundStrategy),
        ),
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

export const RoutingCriteriaInput: Schema_Codec<RoutingCriteriaInput> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RoutingCriteriaInput> =>
      Schema_Struct({
        Steps: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(RoutingCriteriaInputStep)),
        ),
      }).annotate({ identifier: "RoutingCriteriaInput" }),
  );

export type RoutingCriteriaInput = {
  readonly Steps?: ReadonlyArray<RoutingCriteriaInputStep>;
};

export const RoutingCriteria: Schema_Codec<RoutingCriteria> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RoutingCriteria> =>
      Schema_Struct({
        Steps: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Step))),
        ActivationTimestamp: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        Index: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
      }).annotate({ identifier: "RoutingCriteria" }),
  );

export type RoutingCriteria = {
  readonly Steps?: ReadonlyArray<Step>;
  readonly ActivationTimestamp?: typeof Schema_Number.Type;
  readonly Index?: typeof Schema_Number.Type;
};

export const EvaluationFormQuestionTypeProperties: Schema_Codec<EvaluationFormQuestionTypeProperties> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationFormQuestionTypeProperties> =>
      Schema_Union(
        [
          Schema_Struct({
            Numeric: EvaluationFormNumericQuestionProperties,
          }).annotate({ title: "Numeric" }),
          Schema_Struct({
            SingleSelect: EvaluationFormSingleSelectQuestionProperties,
          }).annotate({ title: "SingleSelect" }),
          Schema_Struct({
            Text: EvaluationFormTextQuestionProperties,
          }).annotate({ title: "Text" }),
          Schema_Struct({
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

export const EvaluationFormItemEnablementConfiguration: Schema_Codec<EvaluationFormItemEnablementConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationFormItemEnablementConfiguration> =>
      Schema_Struct({
        Condition: EvaluationFormItemEnablementCondition,
        Action: EvaluationFormItemEnablementAction,
        DefaultAction: Schema_optionalKey(
          optionalRestJsonMember(EvaluationFormItemEnablementAction),
        ),
      }).annotate({ identifier: "EvaluationFormItemEnablementConfiguration" }),
  );

export type EvaluationFormItemEnablementConfiguration = {
  readonly Condition: EvaluationFormItemEnablementCondition;
  readonly Action: EvaluationFormItemEnablementAction;
  readonly DefaultAction?: EvaluationFormItemEnablementAction;
};

export const EvaluationSuggestedAnswer: Schema_Codec<EvaluationSuggestedAnswer> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationSuggestedAnswer> =>
      Schema_Struct({
        Value: Schema_optionalKey(optionalRestJsonMember(EvaluationAnswerData)),
        Status: EvaluationSuggestedAnswerStatus,
        Input: Schema_optionalKey(
          optionalRestJsonMember(EvaluationQuestionInputDetails),
        ),
        AnalysisType: EvaluationQuestionAnswerAnalysisType,
        AnalysisDetails: Schema_optionalKey(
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

export const RealtimeContactAnalysisSegment: Schema_Codec<RealtimeContactAnalysisSegment> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RealtimeContactAnalysisSegment> =>
      Schema_Union(
        [
          Schema_Struct({
            Transcript: RealTimeContactAnalysisSegmentTranscript,
          }).annotate({ title: "Transcript" }),
          Schema_Struct({
            Categories: RealTimeContactAnalysisSegmentCategories,
          }).annotate({ title: "Categories" }),
          Schema_Struct({
            Issues: RealTimeContactAnalysisSegmentIssues,
          }).annotate({ title: "Issues" }),
          Schema_Struct({
            Event: RealTimeContactAnalysisSegmentEvent,
          }).annotate({ title: "Event" }),
          Schema_Struct({
            Attachments: RealTimeContactAnalysisSegmentAttachments,
          }).annotate({ title: "Attachments" }),
          Schema_Struct({
            PostContactSummary:
              RealTimeContactAnalysisSegmentPostContactSummary,
          }).annotate({ title: "PostContactSummary" }),
          Schema_Struct({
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

export const Contact: Schema_Codec<Contact> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Contact> =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      InitialContactId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      PreviousContactId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      ContactAssociationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      InitiationMethod: Schema_optionalKey(
        optionalRestJsonMember(ContactInitiationMethod),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      Channel: Schema_optionalKey(optionalRestJsonMember(Channel)),
      QueueInfo: Schema_optionalKey(optionalRestJsonMember(QueueInfo)),
      AgentInfo: Schema_optionalKey(optionalRestJsonMember(AgentInfo)),
      InitiationTimestamp: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      DisconnectTimestamp: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastUpdateTimestamp: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastPausedTimestamp: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastResumedTimestamp: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      RingStartTimestamp: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      TotalPauseCount: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(10).annotate({
              expected: "a value less than or equal to 10",
            }),
          ),
        ),
      ),
      TotalPauseDurationInSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      ScheduledTimestamp: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      RelatedContactId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      WisdomInfo: Schema_optionalKey(optionalRestJsonMember(WisdomInfo)),
      CustomerId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      CustomerEndpoint: Schema_optionalKey(
        optionalRestJsonMember(EndpointInfo),
      ),
      SystemEndpoint: Schema_optionalKey(optionalRestJsonMember(EndpointInfo)),
      QueueTimeAdjustmentSeconds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      QueuePriority: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(9223372036854776000).annotate({
              expected: "a value less than or equal to 9223372036854776000",
            }),
          ),
        ),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(ContactTagMap)),
      ConnectedToSystemTimestamp: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      RoutingCriteria: Schema_optionalKey(
        optionalRestJsonMember(RoutingCriteria),
      ),
      Customer: Schema_optionalKey(optionalRestJsonMember(Customer)),
      Campaign: Schema_optionalKey(optionalRestJsonMember(Campaign)),
      AnsweringMachineDetectionStatus: Schema_optionalKey(
        optionalRestJsonMember(AnsweringMachineDetectionStatus),
      ),
      CustomerVoiceActivity: Schema_optionalKey(
        optionalRestJsonMember(CustomerVoiceActivity),
      ),
      QualityMetrics: Schema_optionalKey(
        optionalRestJsonMember(QualityMetrics),
      ),
      ChatMetrics: Schema_optionalKey(optionalRestJsonMember(ChatMetrics)),
      DisconnectDetails: Schema_optionalKey(
        optionalRestJsonMember(DisconnectDetails),
      ),
      AdditionalEmailRecipients: Schema_optionalKey(
        optionalRestJsonMember(AdditionalEmailRecipients),
      ),
      SegmentAttributes: Schema_optionalKey(
        optionalRestJsonMember(SegmentAttributes),
      ),
      Recordings: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(RecordingInfo)),
      ),
      DisconnectReason: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      ContactEvaluations: Schema_optionalKey(
        optionalRestJsonMember(ContactEvaluations),
      ),
      TaskTemplateInfo: Schema_optionalKey(
        optionalRestJsonMember(TaskTemplateInfoV2),
      ),
      ContactDetails: Schema_optionalKey(
        optionalRestJsonMember(ContactDetails),
      ),
      OutboundStrategy: Schema_optionalKey(
        optionalRestJsonMember(OutboundStrategy),
      ),
      Attributes: Schema_optionalKey(optionalRestJsonMember(Attributes)),
      NextContacts: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(NextContactEntry).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(24),
          ),
        ),
      ),
      GlobalResiliencyMetadata: Schema_optionalKey(
        optionalRestJsonMember(GlobalResiliencyMetadata),
      ),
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
  readonly ContactDetails?: ContactDetails;
  readonly OutboundStrategy?: OutboundStrategy;
  readonly Attributes?: Attributes;
  readonly NextContacts?: ReadonlyArray<NextContactEntry>;
  readonly GlobalResiliencyMetadata?: GlobalResiliencyMetadata;
};

export const ContactSearchSummary: Schema_Codec<ContactSearchSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ContactSearchSummary> =>
      Schema_Struct({
        Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Id: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        InitialContactId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        PreviousContactId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        InitiationMethod: Schema_optionalKey(
          optionalRestJsonMember(ContactInitiationMethod),
        ),
        Channel: Schema_optionalKey(optionalRestJsonMember(Channel)),
        QueueInfo: Schema_optionalKey(
          optionalRestJsonMember(ContactSearchSummaryQueueInfo),
        ),
        AgentInfo: Schema_optionalKey(
          optionalRestJsonMember(ContactSearchSummaryAgentInfo),
        ),
        InitiationTimestamp: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        DisconnectTimestamp: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        ScheduledTimestamp: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        SegmentAttributes: Schema_optionalKey(
          optionalRestJsonMember(ContactSearchSummarySegmentAttributes),
        ),
        Name: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }).check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(1024),
            ),
          ),
        ),
        RoutingCriteria: Schema_optionalKey(
          optionalRestJsonMember(RoutingCriteria),
        ),
        Tags: Schema_optionalKey(optionalRestJsonMember(ContactTagMap)),
        GlobalResiliencyMetadata: Schema_optionalKey(
          optionalRestJsonMember(GlobalResiliencyMetadata),
        ),
        AiAgentInfo: Schema_optionalKey(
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

export const EvaluationFormQuestion: Schema_Codec<EvaluationFormQuestion> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationFormQuestion> =>
      Schema_Struct({
        Title: Schema_String,
        Instructions: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        RefId: Schema_String,
        NotApplicableEnabled: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        QuestionType: EvaluationFormQuestionType,
        QuestionTypeProperties: Schema_optionalKey(
          optionalRestJsonMember(EvaluationFormQuestionTypeProperties),
        ),
        Enablement: Schema_optionalKey(
          optionalRestJsonMember(EvaluationFormItemEnablementConfiguration),
        ),
        Weight: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double", default: 0 }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        ScoringConfiguration: Schema_optionalKey(
          optionalRestJsonMember(EvaluationFormQuestionScoringConfiguration),
        ),
        MetricConfiguration: Schema_optionalKey(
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

export const EvaluationAnswerOutput: Schema_Codec<EvaluationAnswerOutput> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationAnswerOutput> =>
      Schema_Struct({
        Value: Schema_optionalKey(optionalRestJsonMember(EvaluationAnswerData)),
        SystemSuggestedValue: Schema_optionalKey(
          optionalRestJsonMember(EvaluationAnswerData),
        ),
        SuggestedAnswers: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(EvaluationSuggestedAnswer)),
        ),
      }).annotate({ identifier: "EvaluationAnswerOutput" }),
  );

export type EvaluationAnswerOutput = {
  readonly Value?: EvaluationAnswerData;
  readonly SystemSuggestedValue?: EvaluationAnswerData;
  readonly SuggestedAnswers?: ReadonlyArray<EvaluationSuggestedAnswer>;
};

export const EvaluationFormItem: Schema_Codec<EvaluationFormItem> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationFormItem> =>
      Schema_Union(
        [
          Schema_Struct({
            Section: EvaluationFormSection,
          }).annotate({ title: "Section" }),
          Schema_Struct({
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

export const EvaluationAnswersOutputMap: Schema_Codec<EvaluationAnswersOutputMap> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationAnswersOutputMap> =>
      Schema_Record(Schema_String, EvaluationAnswerOutput).check(
        Schema_isMinProperties(0).annotate({
          expected: "a value with at least 0 entries",
        }),
        Schema_isMaxProperties(100).annotate({
          expected: "a value with at most 100 entries",
        }),
        Schema_isPropertyNames(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(500),
          ),
        ).annotate({
          identifier: "EvaluationAnswersOutputMap",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type EvaluationAnswersOutputMap = Readonly<
  Record<typeof Schema_String.Type, EvaluationAnswerOutput>
>;

export const EvaluationFormContent: Schema_Codec<EvaluationFormContent> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationFormContent> =>
      Schema_Struct({
        EvaluationFormVersion: Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
        ),
        EvaluationFormId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(500),
        ),
        EvaluationFormArn: Schema_String,
        Title: Schema_String,
        Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Items: Schema_Array(EvaluationFormItem),
        ScoringStrategy: Schema_optionalKey(
          optionalRestJsonMember(EvaluationFormScoringStrategy),
        ),
        AutoEvaluationConfiguration: Schema_optionalKey(
          optionalRestJsonMember(EvaluationFormAutoEvaluationConfiguration),
        ),
        TargetConfiguration: Schema_optionalKey(
          optionalRestJsonMember(EvaluationFormTargetConfiguration),
        ),
        LanguageConfiguration: Schema_optionalKey(
          optionalRestJsonMember(EvaluationFormLanguageConfiguration),
        ),
        ReviewConfiguration: Schema_optionalKey(
          optionalRestJsonMember(EvaluationReviewConfiguration),
        ),
        AIVersion: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(256),
            ),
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

export const EvaluationForm: Schema_Codec<EvaluationForm> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EvaluationForm> =>
      Schema_Struct({
        EvaluationFormId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(500),
        ),
        EvaluationFormVersion: Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
        ),
        Locked: Schema_Boolean.annotate({ default: false }),
        EvaluationFormArn: Schema_String,
        Title: Schema_String,
        Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Status: EvaluationFormVersionStatus,
        Items: Schema_Array(EvaluationFormItem),
        ScoringStrategy: Schema_optionalKey(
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
        AutoEvaluationConfiguration: Schema_optionalKey(
          optionalRestJsonMember(EvaluationFormAutoEvaluationConfiguration),
        ),
        ReviewConfiguration: Schema_optionalKey(
          optionalRestJsonMember(EvaluationReviewConfiguration),
        ),
        Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
        TargetConfiguration: Schema_optionalKey(
          optionalRestJsonMember(EvaluationFormTargetConfiguration),
        ),
        LanguageConfiguration: Schema_optionalKey(
          optionalRestJsonMember(EvaluationFormLanguageConfiguration),
        ),
        LatestValidationStatus: Schema_optionalKey(
          optionalRestJsonMember(EvaluationFormValidationStatus),
        ),
        LastValidationTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        AIVersion: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(256),
            ),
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

export const Evaluation: Schema_Codec<Evaluation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<Evaluation> =>
      Schema_Struct({
        EvaluationId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(500),
        ),
        EvaluationArn: Schema_String,
        Metadata: EvaluationMetadata,
        Answers: EvaluationAnswersOutputMap,
        Notes: EvaluationNotesMap,
        Status: EvaluationStatus,
        Scores: Schema_optionalKey(optionalRestJsonMember(EvaluationScoresMap)),
        CreatedTime: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        LastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        EvaluationType: Schema_optionalKey(
          optionalRestJsonMember(EvaluationType),
        ),
        Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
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
};
