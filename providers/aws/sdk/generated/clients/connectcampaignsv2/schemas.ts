// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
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
  isPattern,
  isPropertyNames,
  isUnique,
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

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[-_.a-zA-Z0-9]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-zA-Z0-9-]+:[a-zA-Z0-9-]+:[a-z]{2}-[a-z]+-\\d{1,2}:[a-zA-Z0-9-]+:[^:]+(?:\\/[^:]+)*(?:\\/[^:]+)?(?::[^:]+)?$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[-:/a-zA-Z0-9]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^P(?:([-+]?[0-9]+)D)?(T(?:([-+]?[0-9]+)H)?(?:([-+]?[0-9]+)M)?(?:([-+]?[0-9]+)(?:[.,]([0-9]{0,9}))?S)?)?$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-.]*$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-f0-9]{32}$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-/]*$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:lambda:[a-z]{2}(-gov)?-[a-z]+-\\d:\\d{12}:function:([a-zA-Z0-9-_]+)(:([a-zA-Z0-9-_]+))?$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("[^\\s@]+@[^\\s@]+\\.[^\\s@]+", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\d\\-+]*$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\d{4}-\\d{2}-\\d{2}$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.*$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\-_]+$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^T\\d{2}:\\d{2}$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^PT([1-9]|1[0-9]|2[0-4])H$", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    xAmzErrorType: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = {
  readonly message: typeof Schema_String.Type;
  readonly xAmzErrorType?: typeof Schema_String.Type;
};

export const ConflictException = AccessDeniedException;

export type ConflictException = {
  readonly message: typeof Schema_String.Type;
  readonly xAmzErrorType?: typeof Schema_String.Type;
};

export const InternalServerException = AccessDeniedException;

export type InternalServerException = {
  readonly message: typeof Schema_String.Type;
  readonly xAmzErrorType?: typeof Schema_String.Type;
};

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = {
  readonly message: typeof Schema_String.Type;
  readonly xAmzErrorType?: typeof Schema_String.Type;
};

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException = {
  readonly message: typeof Schema_String.Type;
  readonly xAmzErrorType?: typeof Schema_String.Type;
};

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = {
  readonly message: typeof Schema_String.Type;
  readonly xAmzErrorType?: typeof Schema_String.Type;
};

export const ValidationException = AccessDeniedException;

export type ValidationException = {
  readonly message: typeof Schema_String.Type;
  readonly xAmzErrorType?: typeof Schema_String.Type;
};

export const DeleteCampaignRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_3,
    ),
  }),
);

export type DeleteCampaignRequest = {
  readonly id: typeof Schema_String.Type;
};

export const DeleteCampaignEntryLimitsRequest = DeleteCampaignRequest;

export type DeleteCampaignEntryLimitsRequest = {
  readonly id: typeof Schema_String.Type;
};

export const InvalidStateException = AccessDeniedException;

export type InvalidStateException = {
  readonly message: typeof Schema_String.Type;
  readonly xAmzErrorType?: typeof Schema_String.Type;
};

export const DeleteInstanceOnboardingJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      connectInstanceId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
    }),
  );

export type DeleteInstanceOnboardingJobRequest = {
  readonly connectInstanceId: typeof Schema_String.Type;
};

export const DescribeCampaignRequest = DeleteCampaignRequest;

export type DescribeCampaignRequest = {
  readonly id: typeof Schema_String.Type;
};

export const GetCampaignStateRequest = DeleteCampaignRequest;

export type GetCampaignStateRequest = {
  readonly id: typeof Schema_String.Type;
};

export const GetCampaignStateBatchRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      campaignIds: Schema_Array(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ).check(isMinLength(1), isMaxLength(25)),
    }),
);

export type GetCampaignStateBatchRequest = {
  readonly campaignIds: ReadonlyArray<typeof Schema_String.Type>;
};

export const GetConnectInstanceConfigRequest =
  DeleteInstanceOnboardingJobRequest;

export type GetConnectInstanceConfigRequest = {
  readonly connectInstanceId: typeof Schema_String.Type;
};

export const GetInstanceCommunicationLimitsRequest =
  DeleteInstanceOnboardingJobRequest;

export type GetInstanceCommunicationLimitsRequest = {
  readonly connectInstanceId: typeof Schema_String.Type;
};

export const GetInstanceOnboardingJobStatusRequest =
  DeleteInstanceOnboardingJobRequest;

export type GetInstanceOnboardingJobStatusRequest = {
  readonly connectInstanceId: typeof Schema_String.Type;
};

export const ListConnectInstanceIntegrationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      connectInstanceId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
      maxResults: optionalKey(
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
      nextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(1000))),
      ),
    }),
  );

export type ListConnectInstanceIntegrationsRequest = {
  readonly connectInstanceId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(500),
      schemaPattern_2,
    ),
  }),
);

export type ListTagsForResourceRequest = {
  readonly arn: typeof Schema_String.Type;
};

export const PauseCampaignRequest = DeleteCampaignRequest;

export type PauseCampaignRequest = {
  readonly id: typeof Schema_String.Type;
};

export const ResumeCampaignRequest = DeleteCampaignRequest;

export type ResumeCampaignRequest = {
  readonly id: typeof Schema_String.Type;
};

export const StartCampaignRequest = DeleteCampaignRequest;

export type StartCampaignRequest = {
  readonly id: typeof Schema_String.Type;
};

export const StopCampaignRequest = DeleteCampaignRequest;

export type StopCampaignRequest = {
  readonly id: typeof Schema_String.Type;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(500),
      schemaPattern_2,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_4,
      ),
    ).check(isMinLength(0), isMaxLength(50)),
  }),
);

export type UntagResourceRequest = {
  readonly arn: typeof Schema_String.Type;
  readonly tagKeys: ReadonlyArray<typeof Schema_String.Type>;
};

export const UpdateCampaignFlowAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_3,
      ),
      connectCampaignFlowArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(500),
        schemaPattern_2,
      ),
    }),
  );

export type UpdateCampaignFlowAssociationRequest = {
  readonly id: typeof Schema_String.Type;
  readonly connectCampaignFlowArn: typeof Schema_String.Type;
};

export const UpdateCampaignNameRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_3,
    ),
    name: Schema_String.check(isMinLength(1), isMaxCodePoints(127)),
  }),
);

export type UpdateCampaignNameRequest = {
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
};

export const ExternalCampaignType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExternalCampaignType" }),
);

export type ExternalCampaignType = typeof Schema_String.Type;

export const Schedule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    startTime: Schema_String.annotate({ format: "date-time" }),
    endTime: Schema_String.annotate({ format: "date-time" }),
    refreshFrequency: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_5,
        ),
      ),
    ),
  }).annotate({ identifier: "Schedule" }),
);

export type Schedule = {
  readonly startTime: typeof Schema_String.Type;
  readonly endTime: typeof Schema_String.Type;
  readonly refreshFrequency?: typeof Schema_String.Type;
};

export const EntryLimitsConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxEntryCount: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    minEntryInterval: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(50),
      schemaPattern_5,
    ),
  }).annotate({ identifier: "EntryLimitsConfig" }),
);

export type EntryLimitsConfig = {
  readonly maxEntryCount: typeof Schema_Number.Type;
  readonly minEntryInterval: typeof Schema_String.Type;
};

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
  ).check(
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_4,
      ),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const ChannelSubtype = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChannelSubtype" }),
);

export type ChannelSubtype = typeof Schema_String.Type;

export const CommunicationLimitsConfigType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "CommunicationLimitsConfigType" }),
);

export type CommunicationLimitsConfigType = typeof Schema_String.Type;

export const CampaignState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CampaignState" }),
);

export type CampaignState = typeof Schema_String.Type;

export const CommunicationTimeConfigType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "CommunicationTimeConfigType" }),
);

export type CommunicationTimeConfigType = typeof Schema_String.Type;

export const CampaignDeletionPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CampaignDeletionPolicy" }),
);

export type CampaignDeletionPolicy = typeof Schema_String.Type;

export const SuccessfulRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(200),
          schemaPattern_6,
        ),
      ),
    ),
    id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "SuccessfulRequest" }),
);

export type SuccessfulRequest = {
  readonly clientToken?: typeof Schema_String.Type;
  readonly id?: typeof Schema_String.Type;
};

export const SuccessfulProfileOutboundRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(200),
            schemaPattern_6,
          ),
        ),
      ),
      id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_6,
          ),
        ),
      ),
    }).annotate({ identifier: "SuccessfulProfileOutboundRequest" }),
  );

export type SuccessfulProfileOutboundRequest = {
  readonly clientToken?: typeof Schema_String.Type;
  readonly id?: typeof Schema_String.Type;
};

export const EventTrigger = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    customerProfilesDomainArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(500),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "EventTrigger" }),
);

export type EventTrigger = {
  readonly customerProfilesDomainArn?: typeof Schema_String.Type;
};

export const InstanceLimitsHandling = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InstanceLimitsHandling" }),
);

export type InstanceLimitsHandling = typeof Schema_String.Type;

export const CustomerProfilesIntegrationIdentifier =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      domainArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(500),
        schemaPattern_2,
      ),
    }).annotate({ identifier: "CustomerProfilesIntegrationIdentifier" }),
  );

export type CustomerProfilesIntegrationIdentifier = {
  readonly domainArn: typeof Schema_String.Type;
};

export const QConnectIntegrationIdentifier = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      knowledgeBaseArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(500),
        schemaPattern_2,
      ),
    }).annotate({ identifier: "QConnectIntegrationIdentifier" }),
);

export type QConnectIntegrationIdentifier = {
  readonly knowledgeBaseArn: typeof Schema_String.Type;
};

export const LambdaIntegrationIdentifier = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      functionArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(140),
        schemaPattern_9,
      ),
    }).annotate({ identifier: "LambdaIntegrationIdentifier" }),
);

export type LambdaIntegrationIdentifier = {
  readonly functionArn: typeof Schema_String.Type;
};

export const GetCampaignStateBatchFailureCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "GetCampaignStateBatchFailureCode" }),
  );

export type GetCampaignStateBatchFailureCode = typeof Schema_String.Type;

export const InstanceOnboardingJobStatusCode = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "InstanceOnboardingJobStatusCode" }),
);

export type InstanceOnboardingJobStatusCode = typeof Schema_String.Type;

export const InstanceOnboardingJobFailureCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "InstanceOnboardingJobFailureCode" }),
  );

export type InstanceOnboardingJobFailureCode = typeof Schema_String.Type;

export const QConnectIntegrationSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    knowledgeBaseArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(500),
      schemaPattern_2,
    ),
  }).annotate({ identifier: "QConnectIntegrationSummary" }),
);

export type QConnectIntegrationSummary = {
  readonly knowledgeBaseArn: typeof Schema_String.Type;
};

export const LambdaIntegrationSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    functionArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(140),
      schemaPattern_9,
    ),
  }).annotate({ identifier: "LambdaIntegrationSummary" }),
);

export type LambdaIntegrationSummary = {
  readonly functionArn: typeof Schema_String.Type;
};

export const QConnectIntegrationConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    knowledgeBaseArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(500),
      schemaPattern_2,
    ),
  }).annotate({ identifier: "QConnectIntegrationConfig" }),
);

export type QConnectIntegrationConfig = {
  readonly knowledgeBaseArn: typeof Schema_String.Type;
};

export const LambdaIntegrationConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    functionArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(140),
      schemaPattern_9,
    ),
  }).annotate({ identifier: "LambdaIntegrationConfig" }),
);

export type LambdaIntegrationConfig = {
  readonly functionArn: typeof Schema_String.Type;
};

export const FailureCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FailureCode" }),
);

export type FailureCode = typeof Schema_String.Type;

export const ProfileOutboundRequestFailureCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "ProfileOutboundRequestFailureCode" }),
  );

export type ProfileOutboundRequestFailureCode = typeof Schema_String.Type;

export const EncryptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EncryptionType" }),
);

export type EncryptionType = typeof Schema_String.Type;

export const SmsOutboundConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    connectSourcePhoneNumberArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(500),
      schemaPattern_2,
    ),
    wisdomTemplateArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(500),
      schemaPattern_2,
    ),
  }).annotate({ identifier: "SmsOutboundConfig" }),
);

export type SmsOutboundConfig = {
  readonly connectSourcePhoneNumberArn: typeof Schema_String.Type;
  readonly wisdomTemplateArn: typeof Schema_String.Type;
};

export const EmailOutboundConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    connectSourceEmailAddress: Schema_String.annotate({
      format: "password",
    }).check(isMinLength(1), isMaxCodePoints(255), schemaPattern_10),
    sourceEmailAddressDisplayName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
        ),
      ),
    ),
    wisdomTemplateArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(500),
      schemaPattern_2,
    ),
  }).annotate({ identifier: "EmailOutboundConfig" }),
);

export type EmailOutboundConfig = {
  readonly connectSourceEmailAddress: typeof Schema_String.Type;
  readonly sourceEmailAddressDisplayName?: typeof Schema_String.Type;
  readonly wisdomTemplateArn: typeof Schema_String.Type;
};

export const WhatsAppOutboundConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    connectSourcePhoneNumberArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(500),
      schemaPattern_2,
    ),
    wisdomTemplateArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(500),
      schemaPattern_2,
    ),
  }).annotate({ identifier: "WhatsAppOutboundConfig" }),
);

export type WhatsAppOutboundConfig = {
  readonly connectSourcePhoneNumberArn: typeof Schema_String.Type;
  readonly wisdomTemplateArn: typeof Schema_String.Type;
};

export const TaskOutboundConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    contactFlowId: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(500))),
    ),
    taskTemplateId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      ),
    ),
  }).annotate({ identifier: "TaskOutboundConfig" }),
);

export type TaskOutboundConfig = {
  readonly contactFlowId?: typeof Schema_String.Type;
  readonly taskTemplateId?: typeof Schema_String.Type;
};

export const LocalTimeZoneDetectionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LocalTimeZoneDetectionType" }),
);

export type LocalTimeZoneDetectionType = typeof Schema_String.Type;

export const LocalTimeZoneDetectionScope = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "LocalTimeZoneDetectionScope" }),
);

export type LocalTimeZoneDetectionScope = typeof Schema_String.Type;

export const InstanceIdFilterOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InstanceIdFilterOperator" }),
);

export type InstanceIdFilterOperator = typeof Schema_String.Type;

export const ObjectTypeNamesMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
  ).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "ObjectTypeNamesMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ObjectTypeNamesMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const ProgressiveConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bandwidthAllocation: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(2).annotate({
        expected: "a value less than or equal to 2",
      }),
    ),
  }).annotate({ identifier: "ProgressiveConfig" }),
);

export type ProgressiveConfig = {
  readonly bandwidthAllocation: typeof Schema_Number.Type;
};

export const AgentlessConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "AgentlessConfig" }),
);

export type AgentlessConfig = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const AnswerMachineDetectionConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      enableAnswerMachineDetection: Schema_Boolean,
      awaitAnswerMachinePrompt: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }).annotate({ identifier: "AnswerMachineDetectionConfig" }),
);

export type AnswerMachineDetectionConfig = {
  readonly enableAnswerMachineDetection: typeof Schema_Boolean.Type;
  readonly awaitAnswerMachinePrompt?: typeof Schema_Boolean.Type;
};

export const RestrictedPeriod = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(127)),
      ),
    ),
    startDate: Schema_String.check(schemaPattern_12),
    endDate: Schema_String.check(schemaPattern_12),
  }).annotate({ identifier: "RestrictedPeriod" }),
);

export type RestrictedPeriod = {
  readonly name?: typeof Schema_String.Type;
  readonly startDate: typeof Schema_String.Type;
  readonly endDate: typeof Schema_String.Type;
};

export const CommunicationLimitTimeUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CommunicationLimitTimeUnit" }),
);

export type CommunicationLimitTimeUnit = typeof Schema_String.Type;

export const Attributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(32767),
      schemaPattern_13,
    ),
  )
    .annotate({ format: "password" })
    .check(
      isPropertyNames(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(32767),
          schemaPattern_14,
        ),
      ).annotate({
        identifier: "Attributes",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type Attributes = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const WebNotificationContext = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sessionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(36)),
      ),
    ),
    browserId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(36)),
      ),
    ),
  }).annotate({ identifier: "WebNotificationContext" }),
);

export type WebNotificationContext = {
  readonly sessionId?: typeof Schema_String.Type;
  readonly browserId?: typeof Schema_String.Type;
};

export const TimeoutConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    durationInSeconds: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(300).annotate({
        expected: "a value less than or equal to 300",
      }),
    ),
  }).annotate({ identifier: "TimeoutConfig" }),
);

export type TimeoutConfig = {
  readonly durationInSeconds: typeof Schema_Number.Type;
};

export const AgentAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AgentAction" }),
);

export type AgentAction = typeof Schema_String.Type;

export const TimeRange = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    startTime: Schema_String.check(schemaPattern_15),
    endTime: Schema_String.check(schemaPattern_15),
  }).annotate({ identifier: "TimeRange" }),
);

export type TimeRange = {
  readonly startTime: typeof Schema_String.Type;
  readonly endTime: typeof Schema_String.Type;
};

export const SegmentAttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    valueString: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(4096))),
    ),
    valueInteger: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    valueMap: optionalKey(
      optionalRestJsonMember(
        suspend((): Codec<SegmentAttributes> => SegmentAttributes),
      ),
    ),
  }).annotate({ identifier: "SegmentAttributeValue" }),
);

export type SegmentAttributeValue = {
  readonly valueString?: typeof Schema_String.Type;
  readonly valueInteger?: typeof Schema_Number.Type;
  readonly valueMap?: SegmentAttributes;
};

export const ReferenceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReferenceType" }),
);

export type ReferenceType = typeof Schema_String.Type;

export const ConnectionStartPoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConnectionStartPoint" }),
);

export type ConnectionStartPoint = typeof Schema_String.Type;

export const UpdateCampaignScheduleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_3,
      ),
      schedule: Schedule,
    }),
);

export type UpdateCampaignScheduleRequest = {
  readonly id: typeof Schema_String.Type;
  readonly schedule: Schedule;
};

export const UpdateCampaignEntryLimitsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_3,
      ),
      entryLimitsConfig: EntryLimitsConfig,
    }),
  );

export type UpdateCampaignEntryLimitsRequest = {
  readonly id: typeof Schema_String.Type;
  readonly entryLimitsConfig: EntryLimitsConfig;
};

export const CreateCampaignResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(20), isMaxCodePoints(500)),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateCampaignResponseContent = {
  readonly id?: typeof Schema_String.Type;
  readonly arn?: typeof Schema_String.Type;
  readonly tags?: TagMap;
};

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent = {
  readonly tags?: TagMap;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(500),
      schemaPattern_2,
    ),
    tags: TagMap,
  }),
);

export type TagResourceRequest = {
  readonly arn: typeof Schema_String.Type;
  readonly tags: TagMap;
};

export const DeleteCampaignChannelSubtypeConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_3,
      ),
      channelSubtype: ChannelSubtype,
    }),
  );

export type DeleteCampaignChannelSubtypeConfigRequest = {
  readonly id: typeof Schema_String.Type;
  readonly channelSubtype: ChannelSubtype;
};

export const CampaignSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_3,
    ),
    arn: Schema_String.check(isMinCodePoints(20), isMaxCodePoints(500)),
    name: Schema_String.check(isMinLength(1), isMaxCodePoints(127)),
    connectInstanceId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern,
    ),
    channelSubtypes: Schema_Array(ChannelSubtype).check(
      isUnique().annotate({ expected: "an array with unique items" }),
    ),
    type: optionalKey(optionalRestJsonMember(ExternalCampaignType)),
    schedule: optionalKey(optionalRestJsonMember(Schedule)),
    entryLimitsConfig: optionalKey(optionalRestJsonMember(EntryLimitsConfig)),
    connectCampaignFlowArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(500),
          schemaPattern_2,
        ),
      ),
    ),
    lastModifiedTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "CampaignSummary" }),
);

export type CampaignSummary = {
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly connectInstanceId: typeof Schema_String.Type;
  readonly channelSubtypes: ReadonlyArray<ChannelSubtype>;
  readonly type?: ExternalCampaignType;
  readonly schedule?: Schedule;
  readonly entryLimitsConfig?: EntryLimitsConfig;
  readonly connectCampaignFlowArn?: typeof Schema_String.Type;
  readonly lastModifiedTime?: typeof Schema_String.Type;
};

export const DeleteCampaignCommunicationLimitsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_3,
      ),
      config: CommunicationLimitsConfigType,
    }),
  );

export type DeleteCampaignCommunicationLimitsRequest = {
  readonly id: typeof Schema_String.Type;
  readonly config: CommunicationLimitsConfigType;
};

export const InvalidCampaignStateException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      state: CampaignState,
      message: Schema_String,
      xAmzErrorType: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type InvalidCampaignStateException = {
  readonly state: CampaignState;
  readonly message: typeof Schema_String.Type;
  readonly xAmzErrorType?: typeof Schema_String.Type;
};

export const GetCampaignStateResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      state: optionalKey(optionalRestJsonMember(CampaignState)),
    }),
);

export type GetCampaignStateResponseContent = {
  readonly state?: CampaignState;
};

export const SuccessfulCampaignStateResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      campaignId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
      state: optionalKey(optionalRestJsonMember(CampaignState)),
    }).annotate({ identifier: "SuccessfulCampaignStateResponse" }),
);

export type SuccessfulCampaignStateResponse = {
  readonly campaignId?: typeof Schema_String.Type;
  readonly state?: CampaignState;
};

export const DeleteCampaignCommunicationTimeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_3,
      ),
      config: CommunicationTimeConfigType,
    }),
  );

export type DeleteCampaignCommunicationTimeRequest = {
  readonly id: typeof Schema_String.Type;
  readonly config: CommunicationTimeConfigType;
};

export const DeleteConnectInstanceConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      connectInstanceId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
      campaignDeletionPolicy: optionalKey(
        optionalRestJsonMember(CampaignDeletionPolicy),
      ),
    }),
  );

export type DeleteConnectInstanceConfigRequest = {
  readonly connectInstanceId: typeof Schema_String.Type;
  readonly campaignDeletionPolicy?: CampaignDeletionPolicy;
};

export const Source = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        customerProfilesSegmentArn: Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(500),
          schemaPattern_2,
        ),
      }).annotate({ title: "customerProfilesSegmentArn" }),
      Struct({
        eventTrigger: EventTrigger,
      }).annotate({ title: "eventTrigger" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Source" }),
);

export type Source =
  | {
      readonly customerProfilesSegmentArn: typeof Schema_String.Type;
    }
  | {
      readonly eventTrigger: EventTrigger;
    };

export const IntegrationIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        customerProfiles: CustomerProfilesIntegrationIdentifier,
      }).annotate({ title: "customerProfiles" }),
      Struct({
        qConnect: QConnectIntegrationIdentifier,
      }).annotate({ title: "qConnect" }),
      Struct({
        lambda: LambdaIntegrationIdentifier,
      }).annotate({ title: "lambda" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "IntegrationIdentifier" }),
);

export type IntegrationIdentifier =
  | {
      readonly customerProfiles: CustomerProfilesIntegrationIdentifier;
    }
  | {
      readonly qConnect: QConnectIntegrationIdentifier;
    }
  | {
      readonly lambda: LambdaIntegrationIdentifier;
    };

export const FailedCampaignStateResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      campaignId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
      failureCode: optionalKey(
        optionalRestJsonMember(GetCampaignStateBatchFailureCode),
      ),
    }).annotate({ identifier: "FailedCampaignStateResponse" }),
);

export type FailedCampaignStateResponse = {
  readonly campaignId?: typeof Schema_String.Type;
  readonly failureCode?: GetCampaignStateBatchFailureCode;
};

export const InstanceOnboardingJobStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      connectInstanceId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
      status: InstanceOnboardingJobStatusCode,
      failureCode: optionalKey(
        optionalRestJsonMember(InstanceOnboardingJobFailureCode),
      ),
    }).annotate({ identifier: "InstanceOnboardingJobStatus" }),
);

export type InstanceOnboardingJobStatus = {
  readonly connectInstanceId: typeof Schema_String.Type;
  readonly status: InstanceOnboardingJobStatusCode;
  readonly failureCode?: InstanceOnboardingJobFailureCode;
};

export const FailedRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(200),
          schemaPattern_6,
        ),
      ),
    ),
    id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    failureCode: optionalKey(optionalRestJsonMember(FailureCode)),
  }).annotate({ identifier: "FailedRequest" }),
);

export type FailedRequest = {
  readonly clientToken?: typeof Schema_String.Type;
  readonly id?: typeof Schema_String.Type;
  readonly failureCode?: FailureCode;
};

export const FailedProfileOutboundRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(200),
            schemaPattern_6,
          ),
        ),
      ),
      id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_6,
          ),
        ),
      ),
      failureCode: optionalKey(
        optionalRestJsonMember(ProfileOutboundRequestFailureCode),
      ),
    }).annotate({ identifier: "FailedProfileOutboundRequest" }),
);

export type FailedProfileOutboundRequest = {
  readonly clientToken?: typeof Schema_String.Type;
  readonly id?: typeof Schema_String.Type;
  readonly failureCode?: ProfileOutboundRequestFailureCode;
};

export const EncryptionConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    enabled: Schema_Boolean.annotate({ default: false }),
    encryptionType: optionalKey(optionalRestJsonMember(EncryptionType)),
    keyArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(500))),
    ),
  }).annotate({ identifier: "EncryptionConfig" }),
);

export type EncryptionConfig = {
  readonly enabled: typeof Schema_Boolean.Type;
  readonly encryptionType?: EncryptionType;
  readonly keyArn?: typeof Schema_String.Type;
};

export const LocalTimeZoneConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    defaultTimeZone: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_8,
        ),
      ),
    ),
    localTimeZoneDetection: optionalKey(
      optionalRestJsonMember(
        Schema_Array(LocalTimeZoneDetectionType).check(
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    localTimeZoneDetectionScope: optionalKey(
      optionalRestJsonMember(LocalTimeZoneDetectionScope),
    ),
  }).annotate({ identifier: "LocalTimeZoneConfig" }),
);

export type LocalTimeZoneConfig = {
  readonly defaultTimeZone?: typeof Schema_String.Type;
  readonly localTimeZoneDetection?: ReadonlyArray<LocalTimeZoneDetectionType>;
  readonly localTimeZoneDetectionScope?: LocalTimeZoneDetectionScope;
};

export const InstanceIdFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    value: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern,
    ),
    operator: InstanceIdFilterOperator,
  }).annotate({ identifier: "InstanceIdFilter" }),
);

export type InstanceIdFilter = {
  readonly value: typeof Schema_String.Type;
  readonly operator: InstanceIdFilterOperator;
};

export const CustomerProfilesIntegrationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      domainArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(500),
        schemaPattern_2,
      ),
      objectTypeNames: ObjectTypeNamesMap,
    }).annotate({ identifier: "CustomerProfilesIntegrationSummary" }),
  );

export type CustomerProfilesIntegrationSummary = {
  readonly domainArn: typeof Schema_String.Type;
  readonly objectTypeNames: ObjectTypeNamesMap;
};

export const CustomerProfilesIntegrationConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      domainArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(500),
        schemaPattern_2,
      ),
      objectTypeNames: ObjectTypeNamesMap,
    }).annotate({ identifier: "CustomerProfilesIntegrationConfig" }),
  );

export type CustomerProfilesIntegrationConfig = {
  readonly domainArn: typeof Schema_String.Type;
  readonly objectTypeNames: ObjectTypeNamesMap;
};

export const SmsOutboundMode = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        agentless: AgentlessConfig,
      }).annotate({ title: "agentless" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SmsOutboundMode" }),
);

export type SmsOutboundMode = {
  readonly agentless: AgentlessConfig;
};

export const EmailOutboundMode = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        agentless: AgentlessConfig,
      }).annotate({ title: "agentless" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "EmailOutboundMode" }),
);

export type EmailOutboundMode = {
  readonly agentless: AgentlessConfig;
};

export const WhatsAppOutboundMode = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        agentless: AgentlessConfig,
      }).annotate({ title: "agentless" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "WhatsAppOutboundMode" }),
);

export type WhatsAppOutboundMode = {
  readonly agentless: AgentlessConfig;
};

export const TaskOutboundMode = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        agentless: AgentlessConfig,
      }).annotate({ title: "agentless" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "TaskOutboundMode" }),
);

export type TaskOutboundMode = {
  readonly agentless: AgentlessConfig;
};

export const TelephonyOutboundConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    connectContactFlowId: Schema_String.check(isMaxCodePoints(500)),
    connectSourcePhoneNumber: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(100))),
    ),
    answerMachineDetectionConfig: optionalKey(
      optionalRestJsonMember(AnswerMachineDetectionConfig),
    ),
    ringTimeout: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(15).annotate({
            expected: "a value greater than or equal to 15",
          }),
          isLessThanOrEqualTo(60).annotate({
            expected: "a value less than or equal to 60",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "TelephonyOutboundConfig" }),
);

export type TelephonyOutboundConfig = {
  readonly connectContactFlowId: typeof Schema_String.Type;
  readonly connectSourcePhoneNumber?: typeof Schema_String.Type;
  readonly answerMachineDetectionConfig?: AnswerMachineDetectionConfig;
  readonly ringTimeout?: typeof Schema_Number.Type;
};

export const RestrictedPeriods = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        restrictedPeriodList: Schema_Array(RestrictedPeriod),
      }).annotate({ title: "restrictedPeriodList" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RestrictedPeriods" }),
);

export type RestrictedPeriods = {
  readonly restrictedPeriodList: ReadonlyArray<RestrictedPeriod>;
};

export const CommunicationLimit = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxCountPerRecipient: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    frequency: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(30).annotate({
        expected: "a value less than or equal to 30",
      }),
    ),
    unit: CommunicationLimitTimeUnit,
  }).annotate({ identifier: "CommunicationLimit" }),
);

export type CommunicationLimit = {
  readonly maxCountPerRecipient: typeof Schema_Number.Type;
  readonly frequency: typeof Schema_Number.Type;
  readonly unit: CommunicationLimitTimeUnit;
};

export const TelephonyChannelSubtypeParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      destinationPhoneNumber: Schema_String.annotate({
        format: "password",
      }).check(isMinCodePoints(0), isMaxCodePoints(20), schemaPattern_11),
      attributes: Attributes,
      connectSourcePhoneNumber: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(100))),
      ),
      answerMachineDetectionConfig: optionalKey(
        optionalRestJsonMember(AnswerMachineDetectionConfig),
      ),
      ringTimeout: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(15).annotate({
              expected: "a value greater than or equal to 15",
            }),
            isLessThanOrEqualTo(60).annotate({
              expected: "a value less than or equal to 60",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "TelephonyChannelSubtypeParameters" }),
  );

export type TelephonyChannelSubtypeParameters = {
  readonly destinationPhoneNumber: typeof Schema_String.Type;
  readonly attributes: Attributes;
  readonly connectSourcePhoneNumber?: typeof Schema_String.Type;
  readonly answerMachineDetectionConfig?: AnswerMachineDetectionConfig;
  readonly ringTimeout?: typeof Schema_Number.Type;
};

export const SmsChannelSubtypeParameters = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      destinationPhoneNumber: Schema_String.annotate({
        format: "password",
      }).check(isMinCodePoints(0), isMaxCodePoints(20), schemaPattern_11),
      connectSourcePhoneNumberArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(500),
            schemaPattern_2,
          ),
        ),
      ),
      templateArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(500),
            schemaPattern_2,
          ),
        ),
      ),
      templateParameters: Attributes,
    }).annotate({ identifier: "SmsChannelSubtypeParameters" }),
);

export type SmsChannelSubtypeParameters = {
  readonly destinationPhoneNumber: typeof Schema_String.Type;
  readonly connectSourcePhoneNumberArn?: typeof Schema_String.Type;
  readonly templateArn?: typeof Schema_String.Type;
  readonly templateParameters: Attributes;
};

export const EmailChannelSubtypeParameters = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      destinationEmailAddress: Schema_String.annotate({
        format: "password",
      }).check(isMinLength(1), isMaxCodePoints(255), schemaPattern_10),
      connectSourceEmailAddress: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_10,
          ),
        ),
      ),
      templateArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(500),
            schemaPattern_2,
          ),
        ),
      ),
      templateParameters: Attributes,
    }).annotate({ identifier: "EmailChannelSubtypeParameters" }),
);

export type EmailChannelSubtypeParameters = {
  readonly destinationEmailAddress: typeof Schema_String.Type;
  readonly connectSourceEmailAddress?: typeof Schema_String.Type;
  readonly templateArn?: typeof Schema_String.Type;
  readonly templateParameters: Attributes;
};

export const WhatsAppChannelSubtypeParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      destinationPhoneNumber: Schema_String.annotate({
        format: "password",
      }).check(isMinCodePoints(0), isMaxCodePoints(20), schemaPattern_11),
      connectSourcePhoneNumberArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(500),
            schemaPattern_2,
          ),
        ),
      ),
      templateArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(500),
            schemaPattern_2,
          ),
        ),
      ),
      templateParameters: Attributes,
    }).annotate({ identifier: "WhatsAppChannelSubtypeParameters" }),
  );

export type WhatsAppChannelSubtypeParameters = {
  readonly destinationPhoneNumber: typeof Schema_String.Type;
  readonly connectSourcePhoneNumberArn?: typeof Schema_String.Type;
  readonly templateArn?: typeof Schema_String.Type;
  readonly templateParameters: Attributes;
};

export const ChannelContext = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    webNotificationContext: optionalKey(
      optionalRestJsonMember(WebNotificationContext),
    ),
  }).annotate({ identifier: "ChannelContext" }),
);

export type ChannelContext = {
  readonly webNotificationContext?: WebNotificationContext;
};

export const PreviewConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bandwidthAllocation: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(2).annotate({
        expected: "a value less than or equal to 2",
      }),
    ),
    timeoutConfig: TimeoutConfig,
    agentActions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(AgentAction).check(
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
  }).annotate({ identifier: "PreviewConfig" }),
);

export type PreviewConfig = {
  readonly bandwidthAllocation: typeof Schema_Number.Type;
  readonly timeoutConfig: TimeoutConfig;
  readonly agentActions?: ReadonlyArray<AgentAction>;
};

export const DailyHours = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Array(TimeRange)).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "DailyHours",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type DailyHours = Readonly<
  Record<typeof Schema_String.Type, ReadonlyArray<TimeRange>>
>;

export const SegmentAttributes: Codec<SegmentAttributes> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, SegmentAttributeValue).check(
      isMinProperties(0).annotate({
        expected: "a value with at least 0 entries",
      }),
      isMaxProperties(50).annotate({
        expected: "a value with at most 50 entries",
      }),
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

export const TaskReference = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    value: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
    type: ReferenceType,
  }).annotate({ identifier: "TaskReference" }),
);

export type TaskReference = {
  readonly value: typeof Schema_String.Type;
  readonly type: ReferenceType;
};

export const AbandonmentRatePacingConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      targetRate: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(1).annotate({
          expected: "a value less than or equal to 1",
        }),
      ),
      connectionStartPoint: ConnectionStartPoint,
      connectionThresholdSeconds: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
      evaluationWindow: Schema_String.check(
        isMaxCodePoints(5),
        schemaPattern_16,
      ),
    }).annotate({ identifier: "AbandonmentRatePacingConfig" }),
);

export type AbandonmentRatePacingConfig = {
  readonly targetRate: typeof Schema_Number.Type;
  readonly connectionStartPoint: ConnectionStartPoint;
  readonly connectionThresholdSeconds: typeof Schema_Number.Type;
  readonly evaluationWindow: typeof Schema_String.Type;
};

export const ListCampaignsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(1000))),
      ),
      campaignSummaryList: optionalKey(
        optionalRestJsonMember(Schema_Array(CampaignSummary)),
      ),
    }),
);

export type ListCampaignsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly campaignSummaryList?: ReadonlyArray<CampaignSummary>;
};

export const UpdateCampaignSourceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_3,
      ),
      source: Source,
    }),
);

export type UpdateCampaignSourceRequest = {
  readonly id: typeof Schema_String.Type;
  readonly source: Source;
};

export const DeleteConnectInstanceIntegrationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      connectInstanceId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
      integrationIdentifier: IntegrationIdentifier,
    }),
  );

export type DeleteConnectInstanceIntegrationRequest = {
  readonly connectInstanceId: typeof Schema_String.Type;
  readonly integrationIdentifier: IntegrationIdentifier;
};

export const GetCampaignStateBatchResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      successfulRequests: optionalKey(
        optionalRestJsonMember(
          Schema_Array(SuccessfulCampaignStateResponse).check(
            isMinLength(0),
            isMaxLength(25),
          ),
        ),
      ),
      failedRequests: optionalKey(
        optionalRestJsonMember(
          Schema_Array(FailedCampaignStateResponse).check(
            isMinLength(0),
            isMaxLength(25),
          ),
        ),
      ),
    }),
  );

export type GetCampaignStateBatchResponseContent = {
  readonly successfulRequests?: ReadonlyArray<SuccessfulCampaignStateResponse>;
  readonly failedRequests?: ReadonlyArray<FailedCampaignStateResponse>;
};

export const GetInstanceOnboardingJobStatusResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      connectInstanceOnboardingJobStatus: optionalKey(
        optionalRestJsonMember(InstanceOnboardingJobStatus),
      ),
    }),
  );

export type GetInstanceOnboardingJobStatusResponseContent = {
  readonly connectInstanceOnboardingJobStatus?: InstanceOnboardingJobStatus;
};

export const StartInstanceOnboardingJobResponseContent =
  GetInstanceOnboardingJobStatusResponseContent;

export type StartInstanceOnboardingJobResponseContent = {
  readonly connectInstanceOnboardingJobStatus?: InstanceOnboardingJobStatus;
};

export const PutOutboundRequestBatchResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      successfulRequests: optionalKey(
        optionalRestJsonMember(
          Schema_Array(SuccessfulRequest).check(
            isMinLength(0),
            isMaxLength(25),
          ),
        ),
      ),
      failedRequests: optionalKey(
        optionalRestJsonMember(
          Schema_Array(FailedRequest).check(isMinLength(0), isMaxLength(25)),
        ),
      ),
    }),
  );

export type PutOutboundRequestBatchResponseContent = {
  readonly successfulRequests?: ReadonlyArray<SuccessfulRequest>;
  readonly failedRequests?: ReadonlyArray<FailedRequest>;
};

export const PutProfileOutboundRequestBatchResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      successfulRequests: optionalKey(
        optionalRestJsonMember(
          Schema_Array(SuccessfulProfileOutboundRequest).check(
            isMinLength(0),
            isMaxLength(20),
          ),
        ),
      ),
      failedRequests: optionalKey(
        optionalRestJsonMember(
          Schema_Array(FailedProfileOutboundRequest).check(
            isMinLength(0),
            isMaxLength(20),
          ),
        ),
      ),
    }),
  );

export type PutProfileOutboundRequestBatchResponseContent = {
  readonly successfulRequests?: ReadonlyArray<SuccessfulProfileOutboundRequest>;
  readonly failedRequests?: ReadonlyArray<FailedProfileOutboundRequest>;
};

export const StartInstanceOnboardingJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      connectInstanceId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
      encryptionConfig: EncryptionConfig,
    }),
  );

export type StartInstanceOnboardingJobRequest = {
  readonly connectInstanceId: typeof Schema_String.Type;
  readonly encryptionConfig: EncryptionConfig;
};

export const InstanceConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    connectInstanceId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern,
    ),
    serviceLinkedRoleArn: Schema_String.check(isMaxCodePoints(256)),
    encryptionConfig: EncryptionConfig,
  }).annotate({ identifier: "InstanceConfig" }),
);

export type InstanceConfig = {
  readonly connectInstanceId: typeof Schema_String.Type;
  readonly serviceLinkedRoleArn: typeof Schema_String.Type;
  readonly encryptionConfig: EncryptionConfig;
};

export const CampaignFilters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    instanceIdFilter: optionalKey(optionalRestJsonMember(InstanceIdFilter)),
  }).annotate({ identifier: "CampaignFilters" }),
);

export type CampaignFilters = {
  readonly instanceIdFilter?: InstanceIdFilter;
};

export const IntegrationSummary = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        customerProfiles: CustomerProfilesIntegrationSummary,
      }).annotate({ title: "customerProfiles" }),
      Struct({
        qConnect: QConnectIntegrationSummary,
      }).annotate({ title: "qConnect" }),
      Struct({
        lambda: LambdaIntegrationSummary,
      }).annotate({ title: "lambda" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "IntegrationSummary" }),
);

export type IntegrationSummary =
  | {
      readonly customerProfiles: CustomerProfilesIntegrationSummary;
    }
  | {
      readonly qConnect: QConnectIntegrationSummary;
    }
  | {
      readonly lambda: LambdaIntegrationSummary;
    };

export const IntegrationConfig = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        customerProfiles: CustomerProfilesIntegrationConfig,
      }).annotate({ title: "customerProfiles" }),
      Struct({
        qConnect: QConnectIntegrationConfig,
      }).annotate({ title: "qConnect" }),
      Struct({
        lambda: LambdaIntegrationConfig,
      }).annotate({ title: "lambda" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "IntegrationConfig" }),
);

export type IntegrationConfig =
  | {
      readonly customerProfiles: CustomerProfilesIntegrationConfig;
    }
  | {
      readonly qConnect: QConnectIntegrationConfig;
    }
  | {
      readonly lambda: LambdaIntegrationConfig;
    };

export const SmsChannelSubtypeConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    capacity: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0.01).annotate({
            expected: "a value greater than or equal to 0.01",
          }),
          isLessThanOrEqualTo(1).annotate({
            expected: "a value less than or equal to 1",
          }),
        ),
      ),
    ),
    outboundMode: SmsOutboundMode,
    defaultOutboundConfig: SmsOutboundConfig,
  }).annotate({ identifier: "SmsChannelSubtypeConfig" }),
);

export type SmsChannelSubtypeConfig = {
  readonly capacity?: typeof Schema_Number.Type;
  readonly outboundMode: SmsOutboundMode;
  readonly defaultOutboundConfig: SmsOutboundConfig;
};

export const EmailChannelSubtypeConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    capacity: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0.01).annotate({
            expected: "a value greater than or equal to 0.01",
          }),
          isLessThanOrEqualTo(1).annotate({
            expected: "a value less than or equal to 1",
          }),
        ),
      ),
    ),
    outboundMode: EmailOutboundMode,
    defaultOutboundConfig: EmailOutboundConfig,
  }).annotate({ identifier: "EmailChannelSubtypeConfig" }),
);

export type EmailChannelSubtypeConfig = {
  readonly capacity?: typeof Schema_Number.Type;
  readonly outboundMode: EmailOutboundMode;
  readonly defaultOutboundConfig: EmailOutboundConfig;
};

export const WhatsAppChannelSubtypeConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      capacity: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0.01).annotate({
              expected: "a value greater than or equal to 0.01",
            }),
            isLessThanOrEqualTo(1).annotate({
              expected: "a value less than or equal to 1",
            }),
          ),
        ),
      ),
      outboundMode: WhatsAppOutboundMode,
      defaultOutboundConfig: WhatsAppOutboundConfig,
    }).annotate({ identifier: "WhatsAppChannelSubtypeConfig" }),
);

export type WhatsAppChannelSubtypeConfig = {
  readonly capacity?: typeof Schema_Number.Type;
  readonly outboundMode: WhatsAppOutboundMode;
  readonly defaultOutboundConfig: WhatsAppOutboundConfig;
};

export const TaskChannelSubtypeConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    capacity: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0.01).annotate({
            expected: "a value greater than or equal to 0.01",
          }),
          isLessThanOrEqualTo(1).annotate({
            expected: "a value less than or equal to 1",
          }),
        ),
      ),
    ),
    connectQueueId: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(500))),
    ),
    outboundMode: TaskOutboundMode,
    defaultOutboundConfig: TaskOutboundConfig,
  }).annotate({ identifier: "TaskChannelSubtypeConfig" }),
);

export type TaskChannelSubtypeConfig = {
  readonly capacity?: typeof Schema_Number.Type;
  readonly connectQueueId?: typeof Schema_String.Type;
  readonly outboundMode: TaskOutboundMode;
  readonly defaultOutboundConfig: TaskOutboundConfig;
};

export const CommunicationLimits = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        communicationLimitsList: Schema_Array(CommunicationLimit).check(
          isMaxLength(2),
        ),
      }).annotate({ title: "communicationLimitsList" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "CommunicationLimits" }),
);

export type CommunicationLimits = {
  readonly communicationLimitsList: ReadonlyArray<CommunicationLimit>;
};

export const EventTriggerContext = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sourceEvent: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    channelContext: optionalKey(optionalRestJsonMember(ChannelContext)),
  }).annotate({ identifier: "EventTriggerContext" }),
);

export type EventTriggerContext = {
  readonly sourceEvent?: typeof Schema_String.Type;
  readonly channelContext?: ChannelContext;
};

export const OpenHours = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        dailyHours: DailyHours,
      }).annotate({ title: "dailyHours" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "OpenHours" }),
);

export type OpenHours = {
  readonly dailyHours: DailyHours;
};

export const TaskReferences = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, TaskReference).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(100).annotate({
      expected: "a value with at most 100 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
    ).annotate({
      identifier: "TaskReferences",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TaskReferences = Readonly<
  Record<typeof Schema_String.Type, TaskReference>
>;

export const PacingStrategy = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        abandonmentRate: AbandonmentRatePacingConfig,
      }).annotate({ title: "abandonmentRate" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "PacingStrategy" }),
);

export type PacingStrategy = {
  readonly abandonmentRate: AbandonmentRatePacingConfig;
};

export const GetConnectInstanceConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      connectInstanceConfig: optionalKey(
        optionalRestJsonMember(InstanceConfig),
      ),
    }),
  );

export type GetConnectInstanceConfigResponseContent = {
  readonly connectInstanceConfig?: InstanceConfig;
};

export const ListCampaignsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxResults: optionalKey(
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
    nextToken: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(1000))),
    ),
    filters: optionalKey(optionalRestJsonMember(CampaignFilters)),
  }),
);

export type ListCampaignsRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly filters?: CampaignFilters;
};

export const ListConnectInstanceIntegrationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(1000))),
      ),
      integrationSummaryList: optionalKey(
        optionalRestJsonMember(Schema_Array(IntegrationSummary)),
      ),
    }),
  );

export type ListConnectInstanceIntegrationsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly integrationSummaryList?: ReadonlyArray<IntegrationSummary>;
};

export const PutConnectInstanceIntegrationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      connectInstanceId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
      integrationConfig: IntegrationConfig,
    }),
  );

export type PutConnectInstanceIntegrationRequest = {
  readonly connectInstanceId: typeof Schema_String.Type;
  readonly integrationConfig: IntegrationConfig;
};

export const CommunicationLimitsConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    allChannelSubtypes: optionalKey(
      optionalRestJsonMember(CommunicationLimits),
    ),
    instanceLimitsHandling: optionalKey(
      optionalRestJsonMember(InstanceLimitsHandling),
    ),
  }).annotate({ identifier: "CommunicationLimitsConfig" }),
);

export type CommunicationLimitsConfig = {
  readonly allChannelSubtypes?: CommunicationLimits;
  readonly instanceLimitsHandling?: InstanceLimitsHandling;
};

export const InstanceCommunicationLimitsConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      allChannelSubtypes: optionalKey(
        optionalRestJsonMember(CommunicationLimits),
      ),
    }).annotate({ identifier: "InstanceCommunicationLimitsConfig" }),
  );

export type InstanceCommunicationLimitsConfig = {
  readonly allChannelSubtypes?: CommunicationLimits;
};

export const ProfileOutboundRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clientToken: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(200),
      schemaPattern_6,
    ),
    profileId: Schema_String.check(schemaPattern_7),
    expirationTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    eventTriggerContext: optionalKey(
      optionalRestJsonMember(EventTriggerContext),
    ),
  }).annotate({ identifier: "ProfileOutboundRequest" }),
);

export type ProfileOutboundRequest = {
  readonly clientToken: typeof Schema_String.Type;
  readonly profileId: typeof Schema_String.Type;
  readonly expirationTime?: typeof Schema_String.Type;
  readonly eventTriggerContext?: EventTriggerContext;
};

export const TimeWindow = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    openHours: OpenHours,
    restrictedPeriods: optionalKey(optionalRestJsonMember(RestrictedPeriods)),
  }).annotate({ identifier: "TimeWindow" }),
);

export type TimeWindow = {
  readonly openHours: OpenHours;
  readonly restrictedPeriods?: RestrictedPeriods;
};

export const TaskChannelSubtypeParameters = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      taskName: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      taskDescription: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
        ),
      ),
      contactFlowId: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(500))),
      ),
      quickConnectId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      taskTemplateId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
        ),
      ),
      attributes: optionalKey(optionalRestJsonMember(Attributes)),
      references: optionalKey(optionalRestJsonMember(TaskReferences)),
      scheduledTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      previousContactId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      relatedContactId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      segmentAttributes: optionalKey(optionalRestJsonMember(SegmentAttributes)),
    }).annotate({ identifier: "TaskChannelSubtypeParameters" }),
);

export type TaskChannelSubtypeParameters = {
  readonly taskName: typeof Schema_String.Type;
  readonly taskDescription?: typeof Schema_String.Type;
  readonly contactFlowId?: typeof Schema_String.Type;
  readonly quickConnectId?: typeof Schema_String.Type;
  readonly taskTemplateId?: typeof Schema_String.Type;
  readonly attributes?: Attributes;
  readonly references?: TaskReferences;
  readonly scheduledTime?: typeof Schema_String.Type;
  readonly previousContactId?: typeof Schema_String.Type;
  readonly relatedContactId?: typeof Schema_String.Type;
  readonly segmentAttributes?: SegmentAttributes;
};

export const PredictiveConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bandwidthAllocation: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(2).annotate({
        expected: "a value less than or equal to 2",
      }),
    ),
    pacingStrategies: optionalKey(
      optionalRestJsonMember(
        Schema_Array(PacingStrategy).check(isMinLength(1), isMaxLength(1)),
      ),
    ),
  }).annotate({ identifier: "PredictiveConfig" }),
);

export type PredictiveConfig = {
  readonly bandwidthAllocation: typeof Schema_Number.Type;
  readonly pacingStrategies?: ReadonlyArray<PacingStrategy>;
};

export const UpdateCampaignCommunicationLimitsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_3,
      ),
      communicationLimitsOverride: CommunicationLimitsConfig,
    }),
  );

export type UpdateCampaignCommunicationLimitsRequest = {
  readonly id: typeof Schema_String.Type;
  readonly communicationLimitsOverride: CommunicationLimitsConfig;
};

export const GetInstanceCommunicationLimitsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      communicationLimitsConfig: optionalKey(
        optionalRestJsonMember(InstanceCommunicationLimitsConfig),
      ),
    }),
  );

export type GetInstanceCommunicationLimitsResponseContent = {
  readonly communicationLimitsConfig?: InstanceCommunicationLimitsConfig;
};

export const PutInstanceCommunicationLimitsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      connectInstanceId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
      communicationLimitsConfig: InstanceCommunicationLimitsConfig,
    }),
  );

export type PutInstanceCommunicationLimitsRequest = {
  readonly connectInstanceId: typeof Schema_String.Type;
  readonly communicationLimitsConfig: InstanceCommunicationLimitsConfig;
};

export const PutProfileOutboundRequestBatchRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_3,
      ),
      profileOutboundRequests: Schema_Array(ProfileOutboundRequest).check(
        isMinLength(1),
        isMaxLength(20),
      ),
    }),
  );

export type PutProfileOutboundRequestBatchRequest = {
  readonly id: typeof Schema_String.Type;
  readonly profileOutboundRequests: ReadonlyArray<ProfileOutboundRequest>;
};

export const CommunicationTimeConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    localTimeZoneConfig: LocalTimeZoneConfig,
    telephony: optionalKey(optionalRestJsonMember(TimeWindow)),
    sms: optionalKey(optionalRestJsonMember(TimeWindow)),
    email: optionalKey(optionalRestJsonMember(TimeWindow)),
    whatsApp: optionalKey(optionalRestJsonMember(TimeWindow)),
  }).annotate({ identifier: "CommunicationTimeConfig" }),
);

export type CommunicationTimeConfig = {
  readonly localTimeZoneConfig: LocalTimeZoneConfig;
  readonly telephony?: TimeWindow;
  readonly sms?: TimeWindow;
  readonly email?: TimeWindow;
  readonly whatsApp?: TimeWindow;
};

export const ChannelSubtypeParameters = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        telephony: TelephonyChannelSubtypeParameters,
      }).annotate({ title: "telephony" }),
      Struct({
        sms: SmsChannelSubtypeParameters,
      }).annotate({ title: "sms" }),
      Struct({
        email: EmailChannelSubtypeParameters,
      }).annotate({ title: "email" }),
      Struct({
        whatsApp: WhatsAppChannelSubtypeParameters,
      }).annotate({ title: "whatsApp" }),
      Struct({
        task: TaskChannelSubtypeParameters,
      }).annotate({ title: "task" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ChannelSubtypeParameters" }),
);

export type ChannelSubtypeParameters =
  | {
      readonly telephony: TelephonyChannelSubtypeParameters;
    }
  | {
      readonly sms: SmsChannelSubtypeParameters;
    }
  | {
      readonly email: EmailChannelSubtypeParameters;
    }
  | {
      readonly whatsApp: WhatsAppChannelSubtypeParameters;
    }
  | {
      readonly task: TaskChannelSubtypeParameters;
    };

export const TelephonyOutboundMode = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        progressive: ProgressiveConfig,
      }).annotate({ title: "progressive" }),
      Struct({
        predictive: PredictiveConfig,
      }).annotate({ title: "predictive" }),
      Struct({
        agentless: AgentlessConfig,
      }).annotate({ title: "agentless" }),
      Struct({
        preview: PreviewConfig,
      }).annotate({ title: "preview" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "TelephonyOutboundMode" }),
);

export type TelephonyOutboundMode =
  | {
      readonly progressive: ProgressiveConfig;
    }
  | {
      readonly predictive: PredictiveConfig;
    }
  | {
      readonly agentless: AgentlessConfig;
    }
  | {
      readonly preview: PreviewConfig;
    };

export const UpdateCampaignCommunicationTimeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_3,
      ),
      communicationTimeConfig: CommunicationTimeConfig,
    }),
  );

export type UpdateCampaignCommunicationTimeRequest = {
  readonly id: typeof Schema_String.Type;
  readonly communicationTimeConfig: CommunicationTimeConfig;
};

export const OutboundRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clientToken: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(200),
      schemaPattern_6,
    ),
    expirationTime: Schema_String.annotate({ format: "date-time" }),
    channelSubtypeParameters: ChannelSubtypeParameters,
  }).annotate({ identifier: "OutboundRequest" }),
);

export type OutboundRequest = {
  readonly clientToken: typeof Schema_String.Type;
  readonly expirationTime: typeof Schema_String.Type;
  readonly channelSubtypeParameters: ChannelSubtypeParameters;
};

export const TelephonyChannelSubtypeConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      capacity: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0.01).annotate({
              expected: "a value greater than or equal to 0.01",
            }),
            isLessThanOrEqualTo(1).annotate({
              expected: "a value less than or equal to 1",
            }),
          ),
        ),
      ),
      connectQueueId: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(500))),
      ),
      outboundMode: TelephonyOutboundMode,
      defaultOutboundConfig: TelephonyOutboundConfig,
    }).annotate({ identifier: "TelephonyChannelSubtypeConfig" }),
);

export type TelephonyChannelSubtypeConfig = {
  readonly capacity?: typeof Schema_Number.Type;
  readonly connectQueueId?: typeof Schema_String.Type;
  readonly outboundMode: TelephonyOutboundMode;
  readonly defaultOutboundConfig: TelephonyOutboundConfig;
};

export const PutOutboundRequestBatchRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_3,
      ),
      outboundRequests: Schema_Array(OutboundRequest).check(
        isMinLength(1),
        isMaxLength(25),
      ),
    }),
);

export type PutOutboundRequestBatchRequest = {
  readonly id: typeof Schema_String.Type;
  readonly outboundRequests: ReadonlyArray<OutboundRequest>;
};

export const ChannelSubtypeConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    telephony: optionalKey(
      optionalRestJsonMember(TelephonyChannelSubtypeConfig),
    ),
    sms: optionalKey(optionalRestJsonMember(SmsChannelSubtypeConfig)),
    email: optionalKey(optionalRestJsonMember(EmailChannelSubtypeConfig)),
    whatsApp: optionalKey(optionalRestJsonMember(WhatsAppChannelSubtypeConfig)),
    task: optionalKey(optionalRestJsonMember(TaskChannelSubtypeConfig)),
  }).annotate({ identifier: "ChannelSubtypeConfig" }),
);

export type ChannelSubtypeConfig = {
  readonly telephony?: TelephonyChannelSubtypeConfig;
  readonly sms?: SmsChannelSubtypeConfig;
  readonly email?: EmailChannelSubtypeConfig;
  readonly whatsApp?: WhatsAppChannelSubtypeConfig;
  readonly task?: TaskChannelSubtypeConfig;
};

export const CreateCampaignRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(isMinLength(1), isMaxCodePoints(127)),
    connectInstanceId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern,
    ),
    channelSubtypeConfig: optionalKey(
      optionalRestJsonMember(ChannelSubtypeConfig),
    ),
    type: optionalKey(optionalRestJsonMember(ExternalCampaignType)),
    source: optionalKey(optionalRestJsonMember(Source)),
    connectCampaignFlowArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(500),
          schemaPattern_2,
        ),
      ),
    ),
    schedule: optionalKey(optionalRestJsonMember(Schedule)),
    entryLimitsConfig: optionalKey(optionalRestJsonMember(EntryLimitsConfig)),
    communicationTimeConfig: optionalKey(
      optionalRestJsonMember(CommunicationTimeConfig),
    ),
    communicationLimitsOverride: optionalKey(
      optionalRestJsonMember(CommunicationLimitsConfig),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateCampaignRequest = {
  readonly name: typeof Schema_String.Type;
  readonly connectInstanceId: typeof Schema_String.Type;
  readonly channelSubtypeConfig?: ChannelSubtypeConfig;
  readonly type?: ExternalCampaignType;
  readonly source?: Source;
  readonly connectCampaignFlowArn?: typeof Schema_String.Type;
  readonly schedule?: Schedule;
  readonly entryLimitsConfig?: EntryLimitsConfig;
  readonly communicationTimeConfig?: CommunicationTimeConfig;
  readonly communicationLimitsOverride?: CommunicationLimitsConfig;
  readonly tags?: TagMap;
};

export const UpdateCampaignChannelSubtypeConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_3,
      ),
      channelSubtypeConfig: ChannelSubtypeConfig,
    }),
  );

export type UpdateCampaignChannelSubtypeConfigRequest = {
  readonly id: typeof Schema_String.Type;
  readonly channelSubtypeConfig: ChannelSubtypeConfig;
};

export const Campaign = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_3,
    ),
    arn: Schema_String.check(isMinCodePoints(20), isMaxCodePoints(500)),
    name: Schema_String.check(isMinLength(1), isMaxCodePoints(127)),
    connectInstanceId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern,
    ),
    channelSubtypeConfig: optionalKey(
      optionalRestJsonMember(ChannelSubtypeConfig),
    ),
    type: optionalKey(optionalRestJsonMember(ExternalCampaignType)),
    source: optionalKey(optionalRestJsonMember(Source)),
    connectCampaignFlowArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(500),
          schemaPattern_2,
        ),
      ),
    ),
    schedule: optionalKey(optionalRestJsonMember(Schedule)),
    entryLimitsConfig: optionalKey(optionalRestJsonMember(EntryLimitsConfig)),
    communicationTimeConfig: optionalKey(
      optionalRestJsonMember(CommunicationTimeConfig),
    ),
    communicationLimitsOverride: optionalKey(
      optionalRestJsonMember(CommunicationLimitsConfig),
    ),
    lastModifiedTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "Campaign" }),
);

export type Campaign = {
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly connectInstanceId: typeof Schema_String.Type;
  readonly channelSubtypeConfig?: ChannelSubtypeConfig;
  readonly type?: ExternalCampaignType;
  readonly source?: Source;
  readonly connectCampaignFlowArn?: typeof Schema_String.Type;
  readonly schedule?: Schedule;
  readonly entryLimitsConfig?: EntryLimitsConfig;
  readonly communicationTimeConfig?: CommunicationTimeConfig;
  readonly communicationLimitsOverride?: CommunicationLimitsConfig;
  readonly lastModifiedTime?: typeof Schema_String.Type;
  readonly tags?: TagMap;
};

export const DescribeCampaignResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      campaign: optionalKey(optionalRestJsonMember(Campaign)),
    }),
);

export type DescribeCampaignResponseContent = {
  readonly campaign?: Campaign;
};
