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
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-.]*$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\S]*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:.*$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\d\\-+]*$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.*$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\-_]+$", "u")),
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
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_2,
    ),
  }),
);

export type DeleteCampaignRequest = typeof DeleteCampaignRequest.Type;

export const DeleteConnectInstanceConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      connectInstanceId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern,
      ),
    }),
  );

export type DeleteConnectInstanceConfigRequest =
  typeof DeleteConnectInstanceConfigRequest.Type;

export const InvalidStateException = AccessDeniedException;

export type InvalidStateException = typeof InvalidStateException.Type;

export const DeleteInstanceOnboardingJobRequest =
  DeleteConnectInstanceConfigRequest;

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
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(25)),
    }),
);

export type GetCampaignStateBatchRequest =
  typeof GetCampaignStateBatchRequest.Type;

export const GetConnectInstanceConfigRequest =
  DeleteConnectInstanceConfigRequest;

export type GetConnectInstanceConfigRequest =
  typeof GetConnectInstanceConfigRequest.Type;

export const GetInstanceOnboardingJobStatusRequest =
  DeleteConnectInstanceConfigRequest;

export type GetInstanceOnboardingJobStatusRequest =
  typeof GetInstanceOnboardingJobStatusRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(500),
      schemaPattern_3,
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
      schemaPattern_3,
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

export const UpdateCampaignNameRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_2,
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(127),
    ),
  }),
);

export type UpdateCampaignNameRequest = typeof UpdateCampaignNameRequest.Type;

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

export const CampaignState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CampaignState" }),
);

export type CampaignState = typeof CampaignState.Type;

export const CampaignSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_2,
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
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern,
    ),
  }).annotate({ identifier: "CampaignSummary" }),
);

export type CampaignSummary = typeof CampaignSummary.Type;

export const SuccessfulRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(200),
          schemaPattern,
        ),
      ),
    ),
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "SuccessfulRequest" }),
);

export type SuccessfulRequest = typeof SuccessfulRequest.Type;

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

export const ProgressiveDialerConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bandwidthAllocation: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(1).annotate({
        expected: "a value less than or equal to 1",
      }),
    ),
    dialingCapacity: Schema_optionalKey(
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
  }).annotate({ identifier: "ProgressiveDialerConfig" }),
);

export type ProgressiveDialerConfig = typeof ProgressiveDialerConfig.Type;

export const PredictiveDialerConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bandwidthAllocation: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(1).annotate({
        expected: "a value less than or equal to 1",
      }),
    ),
    dialingCapacity: Schema_optionalKey(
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
  }).annotate({ identifier: "PredictiveDialerConfig" }),
);

export type PredictiveDialerConfig = typeof PredictiveDialerConfig.Type;

export const AgentlessDialerConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dialingCapacity: Schema_optionalKey(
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
  }).annotate({ identifier: "AgentlessDialerConfig" }),
);

export type AgentlessDialerConfig = typeof AgentlessDialerConfig.Type;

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

export const Attributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(32767),
      schemaPattern_6,
    ),
  )
    .annotate({ format: "password" })
    .check(
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(32767),
          schemaPattern_7,
        ),
      ).annotate({
        identifier: "Attributes",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type Attributes = typeof Attributes.Type;

export const FailureCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FailureCode" }),
);

export type FailureCode = typeof FailureCode.Type;

export const EncryptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EncryptionType" }),
);

export type EncryptionType = typeof EncryptionType.Type;

export const InstanceIdFilterOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InstanceIdFilterOperator" }),
);

export type InstanceIdFilterOperator = typeof InstanceIdFilterOperator.Type;

export const CreateCampaignResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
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
      schemaPattern_3,
    ),
    tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const GetCampaignStateResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      state: Schema_optionalKey(optionalRestJsonMember(CampaignState)),
    }),
);

export type GetCampaignStateResponseContent =
  typeof GetCampaignStateResponseContent.Type;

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

export const SuccessfulCampaignStateResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      campaignId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      state: Schema_optionalKey(optionalRestJsonMember(CampaignState)),
    }).annotate({ identifier: "SuccessfulCampaignStateResponse" }),
);

export type SuccessfulCampaignStateResponse =
  typeof SuccessfulCampaignStateResponse.Type;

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

export const UpdateCampaignOutboundCallConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern_2,
      ),
      connectContactFlowId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(500)),
        ),
      ),
      connectSourcePhoneNumber: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(100)),
        ),
      ),
      answerMachineDetectionConfig: Schema_optionalKey(
        optionalRestJsonMember(AnswerMachineDetectionConfig),
      ),
    }),
  );

export type UpdateCampaignOutboundCallConfigRequest =
  typeof UpdateCampaignOutboundCallConfigRequest.Type;

export const OutboundCallConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    connectContactFlowId: Schema_String.check(Schema_isMaxCodePoints(500)),
    connectSourcePhoneNumber: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(100))),
    ),
    connectQueueId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(500))),
    ),
    answerMachineDetectionConfig: Schema_optionalKey(
      optionalRestJsonMember(AnswerMachineDetectionConfig),
    ),
  }).annotate({ identifier: "OutboundCallConfig" }),
);

export type OutboundCallConfig = typeof OutboundCallConfig.Type;

export const DialerConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        progressiveDialerConfig: ProgressiveDialerConfig,
      }).annotate({ title: "progressiveDialerConfig" }),
      Schema_Struct({
        predictiveDialerConfig: PredictiveDialerConfig,
      }).annotate({ title: "predictiveDialerConfig" }),
      Schema_Struct({
        agentlessDialerConfig: AgentlessDialerConfig,
      }).annotate({ title: "agentlessDialerConfig" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "DialerConfig" }),
);

export type DialerConfig = typeof DialerConfig.Type;

export const FailedCampaignStateResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      campaignId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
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
        Schema_isMinCodePoints(0),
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

export const DialRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientToken: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(200),
      schemaPattern,
    ),
    phoneNumber: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(20),
      schemaPattern_5,
    ),
    expirationTime: Schema_String.annotate({ format: "date-time" }),
    attributes: Attributes,
  }).annotate({ identifier: "DialRequest" }),
);

export type DialRequest = typeof DialRequest.Type;

export const FailedRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(200),
          schemaPattern,
        ),
      ),
    ),
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    failureCode: Schema_optionalKey(optionalRestJsonMember(FailureCode)),
  }).annotate({ identifier: "FailedRequest" }),
);

export type FailedRequest = typeof FailedRequest.Type;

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

export const InstanceIdFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    value: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern,
    ),
    operator: InstanceIdFilterOperator,
  }).annotate({ identifier: "InstanceIdFilter" }),
);

export type InstanceIdFilter = typeof InstanceIdFilter.Type;

export const CreateCampaignRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(127),
    ),
    connectInstanceId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern,
    ),
    dialerConfig: DialerConfig,
    outboundCallConfig: OutboundCallConfig,
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateCampaignRequest = typeof CreateCampaignRequest.Type;

export const UpdateCampaignDialerConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern_2,
      ),
      dialerConfig: DialerConfig,
    }),
  );

export type UpdateCampaignDialerConfigRequest =
  typeof UpdateCampaignDialerConfigRequest.Type;

export const Campaign = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_2,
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
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern,
    ),
    dialerConfig: DialerConfig,
    outboundCallConfig: OutboundCallConfig,
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "Campaign" }),
);

export type Campaign = typeof Campaign.Type;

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

export const PutDialRequestBatchRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_2,
    ),
    dialRequests: Schema_Array(DialRequest).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(25),
    ),
  }),
);

export type PutDialRequestBatchRequest = typeof PutDialRequestBatchRequest.Type;

export const PutDialRequestBatchResponseContent =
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

export type PutDialRequestBatchResponseContent =
  typeof PutDialRequestBatchResponseContent.Type;

export const StartInstanceOnboardingJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      connectInstanceId: Schema_String.check(
        Schema_isMinCodePoints(0),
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
      Schema_isMinCodePoints(0),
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

export const DescribeCampaignResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      campaign: Schema_optionalKey(optionalRestJsonMember(Campaign)),
    }),
);

export type DescribeCampaignResponseContent =
  typeof DescribeCampaignResponseContent.Type;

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
