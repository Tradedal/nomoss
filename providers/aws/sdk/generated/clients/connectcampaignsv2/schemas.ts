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
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  isUnique as Schema_isUnique,
  Json as Schema_Json,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[-_.a-zA-Z0-9]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-zA-Z0-9-]+:[a-zA-Z0-9-]+:[a-z]{2}-[a-z]+-\\d{1,2}:[a-zA-Z0-9-]+:[^:]+(?:\\/[^:]+)*(?:\\/[^:]+)?(?::[^:]+)?$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[-:/a-zA-Z0-9]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^P(?:([-+]?[0-9]+)D)?(T(?:([-+]?[0-9]+)H)?(?:([-+]?[0-9]+)M)?(?:([-+]?[0-9]+)(?:[.,]([0-9]{0,9}))?S)?)?$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-.]*$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-f0-9]{32}$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-/]*$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:lambda:[a-z]{2}(-gov)?-[a-z]+-\\d:\\d{12}:function:([a-zA-Z0-9-_]+)(:([a-zA-Z0-9-_]+))?$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("[^\\s@]+@[^\\s@]+\\.[^\\s@]+", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\d\\-+]*$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d{4}-\\d{2}-\\d{2}$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.*$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\-_]+$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^T\\d{2}:\\d{2}$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^PT([1-9]|1[0-9]|2[0-4])H$", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    xAmzErrorType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const DeleteCampaignRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
  }),
);

export type DeleteCampaignRequest = typeof DeleteCampaignRequest.Type;

export const DeleteCampaignEntryLimitsRequest = DeleteCampaignRequest;

export type DeleteCampaignEntryLimitsRequest =
  typeof DeleteCampaignEntryLimitsRequest.Type;

export const InvalidStateException = AccessDeniedException;

export type InvalidStateException = typeof InvalidStateException.Type;

export const DeleteInstanceOnboardingJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      connectInstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern,
      ),
    }),
  );

export type DeleteInstanceOnboardingJobRequest =
  typeof DeleteInstanceOnboardingJobRequest.Type;

export const DescribeCampaignRequest = DeleteCampaignRequest;

export type DescribeCampaignRequest = typeof DescribeCampaignRequest.Type;

export const GetCampaignStateRequest = DeleteCampaignRequest;

export type GetCampaignStateRequest = typeof GetCampaignStateRequest.Type;

export const GetCampaignStateBatchRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      campaignIds: Schema_Array(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(25)),
    }),
);

export type GetCampaignStateBatchRequest =
  typeof GetCampaignStateBatchRequest.Type;

export const GetConnectInstanceConfigRequest =
  DeleteInstanceOnboardingJobRequest;

export type GetConnectInstanceConfigRequest =
  typeof GetConnectInstanceConfigRequest.Type;

export const GetInstanceCommunicationLimitsRequest =
  DeleteInstanceOnboardingJobRequest;

export type GetInstanceCommunicationLimitsRequest =
  typeof GetInstanceCommunicationLimitsRequest.Type;

export const GetInstanceOnboardingJobStatusRequest =
  DeleteInstanceOnboardingJobRequest;

export type GetInstanceOnboardingJobStatusRequest =
  typeof GetInstanceOnboardingJobStatusRequest.Type;

export const ListConnectInstanceIntegrationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      connectInstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern,
      ),
      maxResults: Schema_optionalKey(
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
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(1000)),
        ),
      ),
    }),
  );

export type ListConnectInstanceIntegrationsRequest =
  typeof ListConnectInstanceIntegrationsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(500),
      schemaPattern_2,
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const PauseCampaignRequest = DeleteCampaignRequest;

export type PauseCampaignRequest = typeof PauseCampaignRequest.Type;

export const ResumeCampaignRequest = DeleteCampaignRequest;

export type ResumeCampaignRequest = typeof ResumeCampaignRequest.Type;

export const StartCampaignRequest = DeleteCampaignRequest;

export type StartCampaignRequest = typeof StartCampaignRequest.Type;

export const StopCampaignRequest = DeleteCampaignRequest;

export type StopCampaignRequest = typeof StopCampaignRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(500),
      schemaPattern_2,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_4,
      ),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateCampaignFlowAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      connectCampaignFlowArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(500),
        schemaPattern_2,
      ),
    }),
  );

export type UpdateCampaignFlowAssociationRequest =
  typeof UpdateCampaignFlowAssociationRequest.Type;

export const UpdateCampaignNameRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(127),
    ),
  }),
);

export type UpdateCampaignNameRequest = typeof UpdateCampaignNameRequest.Type;

export const ExternalCampaignType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExternalCampaignType" }),
);

export type ExternalCampaignType = typeof ExternalCampaignType.Type;

export const Schedule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    startTime: Schema_String.annotate({ format: "date-time" }),
    endTime: Schema_String.annotate({ format: "date-time" }),
    refreshFrequency: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_5,
        ),
      ),
    ),
  }).annotate({ identifier: "Schedule" }),
);

export type Schedule = typeof Schedule.Type;

export const EntryLimitsConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxEntryCount: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    minEntryInterval: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(50),
      schemaPattern_5,
    ),
  }).annotate({ identifier: "EntryLimitsConfig" }),
);

export type EntryLimitsConfig = typeof EntryLimitsConfig.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_4,
      ),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const ChannelSubtype = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChannelSubtype" }),
);

export type ChannelSubtype = typeof ChannelSubtype.Type;

export const CommunicationLimitsConfigType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "CommunicationLimitsConfigType" }),
);

export type CommunicationLimitsConfigType =
  typeof CommunicationLimitsConfigType.Type;

export const CampaignState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CampaignState" }),
);

export type CampaignState = typeof CampaignState.Type;

export const CommunicationTimeConfigType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "CommunicationTimeConfigType" }),
);

export type CommunicationTimeConfigType =
  typeof CommunicationTimeConfigType.Type;

export const CampaignDeletionPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CampaignDeletionPolicy" }),
);

export type CampaignDeletionPolicy = typeof CampaignDeletionPolicy.Type;

export const SuccessfulRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(200),
          schemaPattern_6,
        ),
      ),
    ),
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "SuccessfulRequest" }),
);

export type SuccessfulRequest = typeof SuccessfulRequest.Type;

export const SuccessfulProfileOutboundRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(200),
            schemaPattern_6,
          ),
        ),
      ),
      id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_6,
          ),
        ),
      ),
    }).annotate({ identifier: "SuccessfulProfileOutboundRequest" }),
  );

export type SuccessfulProfileOutboundRequest =
  typeof SuccessfulProfileOutboundRequest.Type;

export const EventTrigger = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    customerProfilesDomainArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(500),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "EventTrigger" }),
);

export type EventTrigger = typeof EventTrigger.Type;

export const InstanceLimitsHandling = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InstanceLimitsHandling" }),
);

export type InstanceLimitsHandling = typeof InstanceLimitsHandling.Type;

export const CustomerProfilesIntegrationIdentifier =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      domainArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(500),
        schemaPattern_2,
      ),
    }).annotate({ identifier: "CustomerProfilesIntegrationIdentifier" }),
  );

export type CustomerProfilesIntegrationIdentifier =
  typeof CustomerProfilesIntegrationIdentifier.Type;

export const QConnectIntegrationIdentifier = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      knowledgeBaseArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(500),
        schemaPattern_2,
      ),
    }).annotate({ identifier: "QConnectIntegrationIdentifier" }),
);

export type QConnectIntegrationIdentifier =
  typeof QConnectIntegrationIdentifier.Type;

export const LambdaIntegrationIdentifier = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      functionArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(140),
        schemaPattern_9,
      ),
    }).annotate({ identifier: "LambdaIntegrationIdentifier" }),
);

export type LambdaIntegrationIdentifier =
  typeof LambdaIntegrationIdentifier.Type;

export const GetCampaignStateBatchFailureCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "GetCampaignStateBatchFailureCode" }),
  );

export type GetCampaignStateBatchFailureCode =
  typeof GetCampaignStateBatchFailureCode.Type;

export const InstanceOnboardingJobStatusCode = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "InstanceOnboardingJobStatusCode" }),
);

export type InstanceOnboardingJobStatusCode =
  typeof InstanceOnboardingJobStatusCode.Type;

export const InstanceOnboardingJobFailureCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "InstanceOnboardingJobFailureCode" }),
  );

export type InstanceOnboardingJobFailureCode =
  typeof InstanceOnboardingJobFailureCode.Type;

export const QConnectIntegrationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    knowledgeBaseArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(500),
      schemaPattern_2,
    ),
  }).annotate({ identifier: "QConnectIntegrationSummary" }),
);

export type QConnectIntegrationSummary = typeof QConnectIntegrationSummary.Type;

export const LambdaIntegrationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    functionArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(140),
      schemaPattern_9,
    ),
  }).annotate({ identifier: "LambdaIntegrationSummary" }),
);

export type LambdaIntegrationSummary = typeof LambdaIntegrationSummary.Type;

export const QConnectIntegrationConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    knowledgeBaseArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(500),
      schemaPattern_2,
    ),
  }).annotate({ identifier: "QConnectIntegrationConfig" }),
);

export type QConnectIntegrationConfig = typeof QConnectIntegrationConfig.Type;

export const LambdaIntegrationConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    functionArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(140),
      schemaPattern_9,
    ),
  }).annotate({ identifier: "LambdaIntegrationConfig" }),
);

export type LambdaIntegrationConfig = typeof LambdaIntegrationConfig.Type;

export const FailureCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FailureCode" }),
);

export type FailureCode = typeof FailureCode.Type;

export const ProfileOutboundRequestFailureCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "ProfileOutboundRequestFailureCode" }),
  );

export type ProfileOutboundRequestFailureCode =
  typeof ProfileOutboundRequestFailureCode.Type;

export const EncryptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EncryptionType" }),
);

export type EncryptionType = typeof EncryptionType.Type;

export const SmsOutboundConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    connectSourcePhoneNumberArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(500),
      schemaPattern_2,
    ),
    wisdomTemplateArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(500),
      schemaPattern_2,
    ),
  }).annotate({ identifier: "SmsOutboundConfig" }),
);

export type SmsOutboundConfig = typeof SmsOutboundConfig.Type;

export const EmailOutboundConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    connectSourceEmailAddress: Schema_String.annotate({
      format: "password",
    }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_10,
    ),
    sourceEmailAddressDisplayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    wisdomTemplateArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(500),
      schemaPattern_2,
    ),
  }).annotate({ identifier: "EmailOutboundConfig" }),
);

export type EmailOutboundConfig = typeof EmailOutboundConfig.Type;

export const WhatsAppOutboundConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    connectSourcePhoneNumberArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(500),
      schemaPattern_2,
    ),
    wisdomTemplateArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(500),
      schemaPattern_2,
    ),
  }).annotate({ identifier: "WhatsAppOutboundConfig" }),
);

export type WhatsAppOutboundConfig = typeof WhatsAppOutboundConfig.Type;

export const LocalTimeZoneDetectionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LocalTimeZoneDetectionType" }),
);

export type LocalTimeZoneDetectionType = typeof LocalTimeZoneDetectionType.Type;

export const LocalTimeZoneDetectionScope = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "LocalTimeZoneDetectionScope" }),
);

export type LocalTimeZoneDetectionScope =
  typeof LocalTimeZoneDetectionScope.Type;

export const InstanceIdFilterOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InstanceIdFilterOperator" }),
);

export type InstanceIdFilterOperator = typeof InstanceIdFilterOperator.Type;

export const ObjectTypeNamesMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
  ).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "ObjectTypeNamesMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ObjectTypeNamesMap = typeof ObjectTypeNamesMap.Type;

export const ProgressiveConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bandwidthAllocation: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(2).annotate({
        expected: "a value less than or equal to 2",
      }),
    ),
  }).annotate({ identifier: "ProgressiveConfig" }),
);

export type ProgressiveConfig = typeof ProgressiveConfig.Type;

export const AgentlessConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "AgentlessConfig" }),
);

export type AgentlessConfig = typeof AgentlessConfig.Type;

export const AnswerMachineDetectionConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      enableAnswerMachineDetection: Schema_Boolean,
      awaitAnswerMachinePrompt: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }).annotate({ identifier: "AnswerMachineDetectionConfig" }),
);

export type AnswerMachineDetectionConfig =
  typeof AnswerMachineDetectionConfig.Type;

export const RestrictedPeriod = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(127)),
      ),
    ),
    startDate: Schema_String.check(schemaPattern_12),
    endDate: Schema_String.check(schemaPattern_12),
  }).annotate({ identifier: "RestrictedPeriod" }),
);

export type RestrictedPeriod = typeof RestrictedPeriod.Type;

export const CommunicationLimitTimeUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CommunicationLimitTimeUnit" }),
);

export type CommunicationLimitTimeUnit = typeof CommunicationLimitTimeUnit.Type;

export const Attributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(32767),
      schemaPattern_13,
    ),
  )
    .annotate({ format: "password" })
    .check(
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(32767),
          schemaPattern_14,
        ),
      ).annotate({
        identifier: "Attributes",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type Attributes = typeof Attributes.Type;

export const WebNotificationContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sessionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(36)),
      ),
    ),
    browserId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(36)),
      ),
    ),
  }).annotate({ identifier: "WebNotificationContext" }),
);

export type WebNotificationContext = typeof WebNotificationContext.Type;

export const TimeoutConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    durationInSeconds: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(300).annotate({
        expected: "a value less than or equal to 300",
      }),
    ),
  }).annotate({ identifier: "TimeoutConfig" }),
);

export type TimeoutConfig = typeof TimeoutConfig.Type;

export const AgentAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AgentAction" }),
);

export type AgentAction = typeof AgentAction.Type;

export const TimeRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    startTime: Schema_String.check(schemaPattern_15),
    endTime: Schema_String.check(schemaPattern_15),
  }).annotate({ identifier: "TimeRange" }),
);

export type TimeRange = typeof TimeRange.Type;

export const ConnectionStartPoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConnectionStartPoint" }),
);

export type ConnectionStartPoint = typeof ConnectionStartPoint.Type;

export const UpdateCampaignScheduleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      schedule: Schedule,
    }),
);

export type UpdateCampaignScheduleRequest =
  typeof UpdateCampaignScheduleRequest.Type;

export const UpdateCampaignEntryLimitsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      entryLimitsConfig: EntryLimitsConfig,
    }),
  );

export type UpdateCampaignEntryLimitsRequest =
  typeof UpdateCampaignEntryLimitsRequest.Type;

export const CreateCampaignResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
      arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateCampaignResponseContent =
  typeof CreateCampaignResponseContent.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(500),
      schemaPattern_2,
    ),
    tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const DeleteCampaignChannelSubtypeConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      channelSubtype: ChannelSubtype,
    }),
  );

export type DeleteCampaignChannelSubtypeConfigRequest =
  typeof DeleteCampaignChannelSubtypeConfigRequest.Type;

export const CampaignSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
    arn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(500),
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(127),
    ),
    connectInstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern,
    ),
    channelSubtypes: Schema_Array(ChannelSubtype).check(
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
    type: Schema_optionalKey(optionalRestJsonMember(ExternalCampaignType)),
    schedule: Schema_optionalKey(optionalRestJsonMember(Schedule)),
    entryLimitsConfig: Schema_optionalKey(
      optionalRestJsonMember(EntryLimitsConfig),
    ),
    connectCampaignFlowArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(500),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "CampaignSummary" }),
);

export type CampaignSummary = typeof CampaignSummary.Type;

export const DeleteCampaignCommunicationLimitsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      config: CommunicationLimitsConfigType,
    }),
  );

export type DeleteCampaignCommunicationLimitsRequest =
  typeof DeleteCampaignCommunicationLimitsRequest.Type;

export const InvalidCampaignStateException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      state: CampaignState,
      message: Schema_String,
      xAmzErrorType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type InvalidCampaignStateException =
  typeof InvalidCampaignStateException.Type;

export const GetCampaignStateResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      state: Schema_optionalKey(optionalRestJsonMember(CampaignState)),
    }),
);

export type GetCampaignStateResponseContent =
  typeof GetCampaignStateResponseContent.Type;

export const SuccessfulCampaignStateResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      campaignId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
      state: Schema_optionalKey(optionalRestJsonMember(CampaignState)),
    }).annotate({ identifier: "SuccessfulCampaignStateResponse" }),
);

export type SuccessfulCampaignStateResponse =
  typeof SuccessfulCampaignStateResponse.Type;

export const DeleteCampaignCommunicationTimeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      config: CommunicationTimeConfigType,
    }),
  );

export type DeleteCampaignCommunicationTimeRequest =
  typeof DeleteCampaignCommunicationTimeRequest.Type;

export const DeleteConnectInstanceConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      connectInstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern,
      ),
      campaignDeletionPolicy: Schema_optionalKey(
        optionalRestJsonMember(CampaignDeletionPolicy),
      ),
    }),
  );

export type DeleteConnectInstanceConfigRequest =
  typeof DeleteConnectInstanceConfigRequest.Type;

export const Source = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        customerProfilesSegmentArn: Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(500),
          schemaPattern_2,
        ),
      }).annotate({ title: "customerProfilesSegmentArn" }),
      Schema_Struct({
        eventTrigger: EventTrigger,
      }).annotate({ title: "eventTrigger" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Source" }),
);

export type Source = typeof Source.Type;

export const IntegrationIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        customerProfiles: CustomerProfilesIntegrationIdentifier,
      }).annotate({ title: "customerProfiles" }),
      Schema_Struct({
        qConnect: QConnectIntegrationIdentifier,
      }).annotate({ title: "qConnect" }),
      Schema_Struct({
        lambda: LambdaIntegrationIdentifier,
      }).annotate({ title: "lambda" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "IntegrationIdentifier" }),
);

export type IntegrationIdentifier = typeof IntegrationIdentifier.Type;

export const FailedCampaignStateResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      campaignId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
      failureCode: Schema_optionalKey(
        optionalRestJsonMember(GetCampaignStateBatchFailureCode),
      ),
    }).annotate({ identifier: "FailedCampaignStateResponse" }),
);

export type FailedCampaignStateResponse =
  typeof FailedCampaignStateResponse.Type;

export const InstanceOnboardingJobStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      connectInstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern,
      ),
      status: InstanceOnboardingJobStatusCode,
      failureCode: Schema_optionalKey(
        optionalRestJsonMember(InstanceOnboardingJobFailureCode),
      ),
    }).annotate({ identifier: "InstanceOnboardingJobStatus" }),
);

export type InstanceOnboardingJobStatus =
  typeof InstanceOnboardingJobStatus.Type;

export const FailedRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(200),
          schemaPattern_6,
        ),
      ),
    ),
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    failureCode: Schema_optionalKey(optionalRestJsonMember(FailureCode)),
  }).annotate({ identifier: "FailedRequest" }),
);

export type FailedRequest = typeof FailedRequest.Type;

export const FailedProfileOutboundRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(200),
            schemaPattern_6,
          ),
        ),
      ),
      id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_6,
          ),
        ),
      ),
      failureCode: Schema_optionalKey(
        optionalRestJsonMember(ProfileOutboundRequestFailureCode),
      ),
    }).annotate({ identifier: "FailedProfileOutboundRequest" }),
);

export type FailedProfileOutboundRequest =
  typeof FailedProfileOutboundRequest.Type;

export const EncryptionConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    enabled: Schema_Boolean.annotate({ default: false }),
    encryptionType: Schema_optionalKey(optionalRestJsonMember(EncryptionType)),
    keyArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(500))),
    ),
  }).annotate({ identifier: "EncryptionConfig" }),
);

export type EncryptionConfig = typeof EncryptionConfig.Type;

export const LocalTimeZoneConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    defaultTimeZone: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_8,
        ),
      ),
    ),
    localTimeZoneDetection: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(LocalTimeZoneDetectionType).check(
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    localTimeZoneDetectionScope: Schema_optionalKey(
      optionalRestJsonMember(LocalTimeZoneDetectionScope),
    ),
  }).annotate({ identifier: "LocalTimeZoneConfig" }),
);

export type LocalTimeZoneConfig = typeof LocalTimeZoneConfig.Type;

export const InstanceIdFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    value: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern,
    ),
    operator: InstanceIdFilterOperator,
  }).annotate({ identifier: "InstanceIdFilter" }),
);

export type InstanceIdFilter = typeof InstanceIdFilter.Type;

export const CustomerProfilesIntegrationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      domainArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(500),
        schemaPattern_2,
      ),
      objectTypeNames: ObjectTypeNamesMap,
    }).annotate({ identifier: "CustomerProfilesIntegrationSummary" }),
  );

export type CustomerProfilesIntegrationSummary =
  typeof CustomerProfilesIntegrationSummary.Type;

export const CustomerProfilesIntegrationConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      domainArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(500),
        schemaPattern_2,
      ),
      objectTypeNames: ObjectTypeNamesMap,
    }).annotate({ identifier: "CustomerProfilesIntegrationConfig" }),
  );

export type CustomerProfilesIntegrationConfig =
  typeof CustomerProfilesIntegrationConfig.Type;

export const SmsOutboundMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        agentless: AgentlessConfig,
      }).annotate({ title: "agentless" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SmsOutboundMode" }),
);

export type SmsOutboundMode = typeof SmsOutboundMode.Type;

export const EmailOutboundMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        agentless: AgentlessConfig,
      }).annotate({ title: "agentless" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "EmailOutboundMode" }),
);

export type EmailOutboundMode = typeof EmailOutboundMode.Type;

export const WhatsAppOutboundMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        agentless: AgentlessConfig,
      }).annotate({ title: "agentless" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "WhatsAppOutboundMode" }),
);

export type WhatsAppOutboundMode = typeof WhatsAppOutboundMode.Type;

export const TelephonyOutboundConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    connectContactFlowId: Schema_String.check(Schema_isMaxCodePoints(500)),
    connectSourcePhoneNumber: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(100))),
    ),
    answerMachineDetectionConfig: Schema_optionalKey(
      optionalRestJsonMember(AnswerMachineDetectionConfig),
    ),
    ringTimeout: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(15).annotate({
            expected: "a value greater than or equal to 15",
          }),
          Schema_isLessThanOrEqualTo(60).annotate({
            expected: "a value less than or equal to 60",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "TelephonyOutboundConfig" }),
);

export type TelephonyOutboundConfig = typeof TelephonyOutboundConfig.Type;

export const RestrictedPeriods = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        restrictedPeriodList: Schema_Array(RestrictedPeriod),
      }).annotate({ title: "restrictedPeriodList" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RestrictedPeriods" }),
);

export type RestrictedPeriods = typeof RestrictedPeriods.Type;

export const CommunicationLimit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxCountPerRecipient: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    frequency: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(30).annotate({
        expected: "a value less than or equal to 30",
      }),
    ),
    unit: CommunicationLimitTimeUnit,
  }).annotate({ identifier: "CommunicationLimit" }),
);

export type CommunicationLimit = typeof CommunicationLimit.Type;

export const TelephonyChannelSubtypeParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      destinationPhoneNumber: Schema_String.annotate({
        format: "password",
      }).check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(20),
        schemaPattern_11,
      ),
      attributes: Attributes,
      connectSourcePhoneNumber: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(100)),
        ),
      ),
      answerMachineDetectionConfig: Schema_optionalKey(
        optionalRestJsonMember(AnswerMachineDetectionConfig),
      ),
      ringTimeout: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(15).annotate({
              expected: "a value greater than or equal to 15",
            }),
            Schema_isLessThanOrEqualTo(60).annotate({
              expected: "a value less than or equal to 60",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "TelephonyChannelSubtypeParameters" }),
  );

export type TelephonyChannelSubtypeParameters =
  typeof TelephonyChannelSubtypeParameters.Type;

export const SmsChannelSubtypeParameters = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      destinationPhoneNumber: Schema_String.annotate({
        format: "password",
      }).check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(20),
        schemaPattern_11,
      ),
      connectSourcePhoneNumberArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(500),
            schemaPattern_2,
          ),
        ),
      ),
      templateArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(500),
            schemaPattern_2,
          ),
        ),
      ),
      templateParameters: Attributes,
    }).annotate({ identifier: "SmsChannelSubtypeParameters" }),
);

export type SmsChannelSubtypeParameters =
  typeof SmsChannelSubtypeParameters.Type;

export const EmailChannelSubtypeParameters = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      destinationEmailAddress: Schema_String.annotate({
        format: "password",
      }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_10,
      ),
      connectSourceEmailAddress: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_10,
          ),
        ),
      ),
      templateArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(500),
            schemaPattern_2,
          ),
        ),
      ),
      templateParameters: Attributes,
    }).annotate({ identifier: "EmailChannelSubtypeParameters" }),
);

export type EmailChannelSubtypeParameters =
  typeof EmailChannelSubtypeParameters.Type;

export const WhatsAppChannelSubtypeParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      destinationPhoneNumber: Schema_String.annotate({
        format: "password",
      }).check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(20),
        schemaPattern_11,
      ),
      connectSourcePhoneNumberArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(500),
            schemaPattern_2,
          ),
        ),
      ),
      templateArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(500),
            schemaPattern_2,
          ),
        ),
      ),
      templateParameters: Attributes,
    }).annotate({ identifier: "WhatsAppChannelSubtypeParameters" }),
  );

export type WhatsAppChannelSubtypeParameters =
  typeof WhatsAppChannelSubtypeParameters.Type;

export const ChannelContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    webNotificationContext: Schema_optionalKey(
      optionalRestJsonMember(WebNotificationContext),
    ),
  }).annotate({ identifier: "ChannelContext" }),
);

export type ChannelContext = typeof ChannelContext.Type;

export const PreviewConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bandwidthAllocation: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(2).annotate({
        expected: "a value less than or equal to 2",
      }),
    ),
    timeoutConfig: TimeoutConfig,
    agentActions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AgentAction).check(
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "PreviewConfig" }),
);

export type PreviewConfig = typeof PreviewConfig.Type;

export const DailyHours = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Array(TimeRange)).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "DailyHours",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type DailyHours = typeof DailyHours.Type;

export const AbandonmentRatePacingConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      targetRate: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1).annotate({
          expected: "a value less than or equal to 1",
        }),
      ),
      connectionStartPoint: ConnectionStartPoint,
      connectionThresholdSeconds: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
      evaluationWindow: Schema_String.check(
        Schema_isMaxCodePoints(5),
        schemaPattern_16,
      ),
    }).annotate({ identifier: "AbandonmentRatePacingConfig" }),
);

export type AbandonmentRatePacingConfig =
  typeof AbandonmentRatePacingConfig.Type;

export const ListCampaignsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(1000)),
        ),
      ),
      campaignSummaryList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(CampaignSummary)),
      ),
    }),
);

export type ListCampaignsResponseContent =
  typeof ListCampaignsResponseContent.Type;

export const UpdateCampaignSourceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      source: Source,
    }),
);

export type UpdateCampaignSourceRequest =
  typeof UpdateCampaignSourceRequest.Type;

export const DeleteConnectInstanceIntegrationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      connectInstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern,
      ),
      integrationIdentifier: IntegrationIdentifier,
    }),
  );

export type DeleteConnectInstanceIntegrationRequest =
  typeof DeleteConnectInstanceIntegrationRequest.Type;

export const GetCampaignStateBatchResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      successfulRequests: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(SuccessfulCampaignStateResponse).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(25),
          ),
        ),
      ),
      failedRequests: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(FailedCampaignStateResponse).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(25),
          ),
        ),
      ),
    }),
  );

export type GetCampaignStateBatchResponseContent =
  typeof GetCampaignStateBatchResponseContent.Type;

export const GetInstanceOnboardingJobStatusResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      connectInstanceOnboardingJobStatus: Schema_optionalKey(
        optionalRestJsonMember(InstanceOnboardingJobStatus),
      ),
    }),
  );

export type GetInstanceOnboardingJobStatusResponseContent =
  typeof GetInstanceOnboardingJobStatusResponseContent.Type;

export const StartInstanceOnboardingJobResponseContent =
  GetInstanceOnboardingJobStatusResponseContent;

export type StartInstanceOnboardingJobResponseContent =
  typeof StartInstanceOnboardingJobResponseContent.Type;

export const PutOutboundRequestBatchResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      successfulRequests: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(SuccessfulRequest).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(25),
          ),
        ),
      ),
      failedRequests: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(FailedRequest).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(25),
          ),
        ),
      ),
    }),
  );

export type PutOutboundRequestBatchResponseContent =
  typeof PutOutboundRequestBatchResponseContent.Type;

export const PutProfileOutboundRequestBatchResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      successfulRequests: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(SuccessfulProfileOutboundRequest).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(20),
          ),
        ),
      ),
      failedRequests: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(FailedProfileOutboundRequest).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(20),
          ),
        ),
      ),
    }),
  );

export type PutProfileOutboundRequestBatchResponseContent =
  typeof PutProfileOutboundRequestBatchResponseContent.Type;

export const StartInstanceOnboardingJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      connectInstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern,
      ),
      encryptionConfig: EncryptionConfig,
    }),
  );

export type StartInstanceOnboardingJobRequest =
  typeof StartInstanceOnboardingJobRequest.Type;

export const InstanceConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    connectInstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern,
    ),
    serviceLinkedRoleArn: Schema_String.check(Schema_isMaxCodePoints(256)),
    encryptionConfig: EncryptionConfig,
  }).annotate({ identifier: "InstanceConfig" }),
);

export type InstanceConfig = typeof InstanceConfig.Type;

export const CampaignFilters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instanceIdFilter: Schema_optionalKey(
      optionalRestJsonMember(InstanceIdFilter),
    ),
  }).annotate({ identifier: "CampaignFilters" }),
);

export type CampaignFilters = typeof CampaignFilters.Type;

export const IntegrationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        customerProfiles: CustomerProfilesIntegrationSummary,
      }).annotate({ title: "customerProfiles" }),
      Schema_Struct({
        qConnect: QConnectIntegrationSummary,
      }).annotate({ title: "qConnect" }),
      Schema_Struct({
        lambda: LambdaIntegrationSummary,
      }).annotate({ title: "lambda" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "IntegrationSummary" }),
);

export type IntegrationSummary = typeof IntegrationSummary.Type;

export const IntegrationConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        customerProfiles: CustomerProfilesIntegrationConfig,
      }).annotate({ title: "customerProfiles" }),
      Schema_Struct({
        qConnect: QConnectIntegrationConfig,
      }).annotate({ title: "qConnect" }),
      Schema_Struct({
        lambda: LambdaIntegrationConfig,
      }).annotate({ title: "lambda" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "IntegrationConfig" }),
);

export type IntegrationConfig = typeof IntegrationConfig.Type;

export const SmsChannelSubtypeConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    capacity: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0.01).annotate({
            expected: "a value greater than or equal to 0.01",
          }),
          Schema_isLessThanOrEqualTo(1).annotate({
            expected: "a value less than or equal to 1",
          }),
        ),
      ),
    ),
    outboundMode: SmsOutboundMode,
    defaultOutboundConfig: SmsOutboundConfig,
  }).annotate({ identifier: "SmsChannelSubtypeConfig" }),
);

export type SmsChannelSubtypeConfig = typeof SmsChannelSubtypeConfig.Type;

export const EmailChannelSubtypeConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    capacity: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0.01).annotate({
            expected: "a value greater than or equal to 0.01",
          }),
          Schema_isLessThanOrEqualTo(1).annotate({
            expected: "a value less than or equal to 1",
          }),
        ),
      ),
    ),
    outboundMode: EmailOutboundMode,
    defaultOutboundConfig: EmailOutboundConfig,
  }).annotate({ identifier: "EmailChannelSubtypeConfig" }),
);

export type EmailChannelSubtypeConfig = typeof EmailChannelSubtypeConfig.Type;

export const WhatsAppChannelSubtypeConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      capacity: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0.01).annotate({
              expected: "a value greater than or equal to 0.01",
            }),
            Schema_isLessThanOrEqualTo(1).annotate({
              expected: "a value less than or equal to 1",
            }),
          ),
        ),
      ),
      outboundMode: WhatsAppOutboundMode,
      defaultOutboundConfig: WhatsAppOutboundConfig,
    }).annotate({ identifier: "WhatsAppChannelSubtypeConfig" }),
);

export type WhatsAppChannelSubtypeConfig =
  typeof WhatsAppChannelSubtypeConfig.Type;

export const CommunicationLimits = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        communicationLimitsList: Schema_Array(CommunicationLimit).check(
          Schema_isMaxLength(2),
        ),
      }).annotate({ title: "communicationLimitsList" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "CommunicationLimits" }),
);

export type CommunicationLimits = typeof CommunicationLimits.Type;

export const ChannelSubtypeParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        telephony: TelephonyChannelSubtypeParameters,
      }).annotate({ title: "telephony" }),
      Schema_Struct({
        sms: SmsChannelSubtypeParameters,
      }).annotate({ title: "sms" }),
      Schema_Struct({
        email: EmailChannelSubtypeParameters,
      }).annotate({ title: "email" }),
      Schema_Struct({
        whatsApp: WhatsAppChannelSubtypeParameters,
      }).annotate({ title: "whatsApp" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ChannelSubtypeParameters" }),
);

export type ChannelSubtypeParameters = typeof ChannelSubtypeParameters.Type;

export const EventTriggerContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceEvent: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    channelContext: Schema_optionalKey(optionalRestJsonMember(ChannelContext)),
  }).annotate({ identifier: "EventTriggerContext" }),
);

export type EventTriggerContext = typeof EventTriggerContext.Type;

export const OpenHours = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        dailyHours: DailyHours,
      }).annotate({ title: "dailyHours" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "OpenHours" }),
);

export type OpenHours = typeof OpenHours.Type;

export const PacingStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        abandonmentRate: AbandonmentRatePacingConfig,
      }).annotate({ title: "abandonmentRate" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "PacingStrategy" }),
);

export type PacingStrategy = typeof PacingStrategy.Type;

export const GetConnectInstanceConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      connectInstanceConfig: Schema_optionalKey(
        optionalRestJsonMember(InstanceConfig),
      ),
    }),
  );

export type GetConnectInstanceConfigResponseContent =
  typeof GetConnectInstanceConfigResponseContent.Type;

export const ListCampaignsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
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
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(1000))),
    ),
    filters: Schema_optionalKey(optionalRestJsonMember(CampaignFilters)),
  }),
);

export type ListCampaignsRequest = typeof ListCampaignsRequest.Type;

export const ListConnectInstanceIntegrationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(1000)),
        ),
      ),
      integrationSummaryList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(IntegrationSummary)),
      ),
    }),
  );

export type ListConnectInstanceIntegrationsResponseContent =
  typeof ListConnectInstanceIntegrationsResponseContent.Type;

export const PutConnectInstanceIntegrationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      connectInstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern,
      ),
      integrationConfig: IntegrationConfig,
    }),
  );

export type PutConnectInstanceIntegrationRequest =
  typeof PutConnectInstanceIntegrationRequest.Type;

export const CommunicationLimitsConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    allChannelSubtypes: Schema_optionalKey(
      optionalRestJsonMember(CommunicationLimits),
    ),
    instanceLimitsHandling: Schema_optionalKey(
      optionalRestJsonMember(InstanceLimitsHandling),
    ),
  }).annotate({ identifier: "CommunicationLimitsConfig" }),
);

export type CommunicationLimitsConfig = typeof CommunicationLimitsConfig.Type;

export const InstanceCommunicationLimitsConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      allChannelSubtypes: Schema_optionalKey(
        optionalRestJsonMember(CommunicationLimits),
      ),
    }).annotate({ identifier: "InstanceCommunicationLimitsConfig" }),
  );

export type InstanceCommunicationLimitsConfig =
  typeof InstanceCommunicationLimitsConfig.Type;

export const OutboundRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientToken: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(200),
      schemaPattern_6,
    ),
    expirationTime: Schema_String.annotate({ format: "date-time" }),
    channelSubtypeParameters: ChannelSubtypeParameters,
  }).annotate({ identifier: "OutboundRequest" }),
);

export type OutboundRequest = typeof OutboundRequest.Type;

export const ProfileOutboundRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientToken: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(200),
      schemaPattern_6,
    ),
    profileId: Schema_String.check(schemaPattern_7),
    expirationTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    eventTriggerContext: Schema_optionalKey(
      optionalRestJsonMember(EventTriggerContext),
    ),
  }).annotate({ identifier: "ProfileOutboundRequest" }),
);

export type ProfileOutboundRequest = typeof ProfileOutboundRequest.Type;

export const TimeWindow = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    openHours: OpenHours,
    restrictedPeriods: Schema_optionalKey(
      optionalRestJsonMember(RestrictedPeriods),
    ),
  }).annotate({ identifier: "TimeWindow" }),
);

export type TimeWindow = typeof TimeWindow.Type;

export const PredictiveConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bandwidthAllocation: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(2).annotate({
        expected: "a value less than or equal to 2",
      }),
    ),
    pacingStrategies: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(PacingStrategy).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
  }).annotate({ identifier: "PredictiveConfig" }),
);

export type PredictiveConfig = typeof PredictiveConfig.Type;

export const UpdateCampaignCommunicationLimitsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      communicationLimitsOverride: CommunicationLimitsConfig,
    }),
  );

export type UpdateCampaignCommunicationLimitsRequest =
  typeof UpdateCampaignCommunicationLimitsRequest.Type;

export const GetInstanceCommunicationLimitsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      communicationLimitsConfig: Schema_optionalKey(
        optionalRestJsonMember(InstanceCommunicationLimitsConfig),
      ),
    }),
  );

export type GetInstanceCommunicationLimitsResponseContent =
  typeof GetInstanceCommunicationLimitsResponseContent.Type;

export const PutInstanceCommunicationLimitsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      connectInstanceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern,
      ),
      communicationLimitsConfig: InstanceCommunicationLimitsConfig,
    }),
  );

export type PutInstanceCommunicationLimitsRequest =
  typeof PutInstanceCommunicationLimitsRequest.Type;

export const PutOutboundRequestBatchRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      outboundRequests: Schema_Array(OutboundRequest).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(25),
      ),
    }),
);

export type PutOutboundRequestBatchRequest =
  typeof PutOutboundRequestBatchRequest.Type;

export const PutProfileOutboundRequestBatchRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      profileOutboundRequests: Schema_Array(ProfileOutboundRequest).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(20),
      ),
    }),
  );

export type PutProfileOutboundRequestBatchRequest =
  typeof PutProfileOutboundRequestBatchRequest.Type;

export const CommunicationTimeConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    localTimeZoneConfig: LocalTimeZoneConfig,
    telephony: Schema_optionalKey(optionalRestJsonMember(TimeWindow)),
    sms: Schema_optionalKey(optionalRestJsonMember(TimeWindow)),
    email: Schema_optionalKey(optionalRestJsonMember(TimeWindow)),
    whatsApp: Schema_optionalKey(optionalRestJsonMember(TimeWindow)),
  }).annotate({ identifier: "CommunicationTimeConfig" }),
);

export type CommunicationTimeConfig = typeof CommunicationTimeConfig.Type;

export const TelephonyOutboundMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        progressive: ProgressiveConfig,
      }).annotate({ title: "progressive" }),
      Schema_Struct({
        predictive: PredictiveConfig,
      }).annotate({ title: "predictive" }),
      Schema_Struct({
        agentless: AgentlessConfig,
      }).annotate({ title: "agentless" }),
      Schema_Struct({
        preview: PreviewConfig,
      }).annotate({ title: "preview" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "TelephonyOutboundMode" }),
);

export type TelephonyOutboundMode = typeof TelephonyOutboundMode.Type;

export const UpdateCampaignCommunicationTimeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      communicationTimeConfig: CommunicationTimeConfig,
    }),
  );

export type UpdateCampaignCommunicationTimeRequest =
  typeof UpdateCampaignCommunicationTimeRequest.Type;

export const TelephonyChannelSubtypeConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      capacity: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0.01).annotate({
              expected: "a value greater than or equal to 0.01",
            }),
            Schema_isLessThanOrEqualTo(1).annotate({
              expected: "a value less than or equal to 1",
            }),
          ),
        ),
      ),
      connectQueueId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(500)),
        ),
      ),
      outboundMode: TelephonyOutboundMode,
      defaultOutboundConfig: TelephonyOutboundConfig,
    }).annotate({ identifier: "TelephonyChannelSubtypeConfig" }),
);

export type TelephonyChannelSubtypeConfig =
  typeof TelephonyChannelSubtypeConfig.Type;

export const ChannelSubtypeConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    telephony: Schema_optionalKey(
      optionalRestJsonMember(TelephonyChannelSubtypeConfig),
    ),
    sms: Schema_optionalKey(optionalRestJsonMember(SmsChannelSubtypeConfig)),
    email: Schema_optionalKey(
      optionalRestJsonMember(EmailChannelSubtypeConfig),
    ),
    whatsApp: Schema_optionalKey(
      optionalRestJsonMember(WhatsAppChannelSubtypeConfig),
    ),
  }).annotate({ identifier: "ChannelSubtypeConfig" }),
);

export type ChannelSubtypeConfig = typeof ChannelSubtypeConfig.Type;

export const CreateCampaignRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(127),
    ),
    connectInstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern,
    ),
    channelSubtypeConfig: Schema_optionalKey(
      optionalRestJsonMember(ChannelSubtypeConfig),
    ),
    type: Schema_optionalKey(optionalRestJsonMember(ExternalCampaignType)),
    source: Schema_optionalKey(optionalRestJsonMember(Source)),
    connectCampaignFlowArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(500),
          schemaPattern_2,
        ),
      ),
    ),
    schedule: Schema_optionalKey(optionalRestJsonMember(Schedule)),
    entryLimitsConfig: Schema_optionalKey(
      optionalRestJsonMember(EntryLimitsConfig),
    ),
    communicationTimeConfig: Schema_optionalKey(
      optionalRestJsonMember(CommunicationTimeConfig),
    ),
    communicationLimitsOverride: Schema_optionalKey(
      optionalRestJsonMember(CommunicationLimitsConfig),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateCampaignRequest = typeof CreateCampaignRequest.Type;

export const UpdateCampaignChannelSubtypeConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      channelSubtypeConfig: ChannelSubtypeConfig,
    }),
  );

export type UpdateCampaignChannelSubtypeConfigRequest =
  typeof UpdateCampaignChannelSubtypeConfigRequest.Type;

export const Campaign = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
    arn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(500),
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(127),
    ),
    connectInstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern,
    ),
    channelSubtypeConfig: Schema_optionalKey(
      optionalRestJsonMember(ChannelSubtypeConfig),
    ),
    type: Schema_optionalKey(optionalRestJsonMember(ExternalCampaignType)),
    source: Schema_optionalKey(optionalRestJsonMember(Source)),
    connectCampaignFlowArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(500),
          schemaPattern_2,
        ),
      ),
    ),
    schedule: Schema_optionalKey(optionalRestJsonMember(Schedule)),
    entryLimitsConfig: Schema_optionalKey(
      optionalRestJsonMember(EntryLimitsConfig),
    ),
    communicationTimeConfig: Schema_optionalKey(
      optionalRestJsonMember(CommunicationTimeConfig),
    ),
    communicationLimitsOverride: Schema_optionalKey(
      optionalRestJsonMember(CommunicationLimitsConfig),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "Campaign" }),
);

export type Campaign = typeof Campaign.Type;

export const DescribeCampaignResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      campaign: Schema_optionalKey(optionalRestJsonMember(Campaign)),
    }),
);

export type DescribeCampaignResponseContent =
  typeof DescribeCampaignResponseContent.Type;
