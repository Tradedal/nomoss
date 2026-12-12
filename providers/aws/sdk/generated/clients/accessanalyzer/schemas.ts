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
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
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
  Schema_isPattern(
    new globalThis.RegExp(
      "^[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\\/.{1,255}$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z][A-Za-z0-9_.-]*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z_][A-Za-z0-9_.-]*$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:[^:]*:[^:]*:[^:]*:[^:]*:.*$", "u"),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:[^:]*:iam::[^:]*:(role|user)\\/.{1,576}$", "u"),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:[^:]*:iam::[^:]*:role\\/.{1,576}$", "u"),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[^:]*:cloudtrail:[^:]*:[^:]*:trail\\/.{1,576}$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:[^:]*:s3:[^:]*:[^:]*:accesspoint\\/.*$", "u"),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[^:]*:s3express:[^:]*:[^:]*:accesspoint\\/.*$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^vpc-([0-9a-f]){8}(([0-9a-f]){9})?$", "u"),
  ),
);

export const ApplyArchiveRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    analyzerArn: Schema_String.check(schemaPattern),
    ruleName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_2,
    ),
    clientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ApplyArchiveRuleRequest = typeof ApplyArchiveRuleRequest.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    retryAfterSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    resourceId: Schema_String,
    resourceType: Schema_String,
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ThrottlingException = InternalServerException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const CancelPolicyGenerationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      jobId: Schema_String,
    }),
);

export type CancelPolicyGenerationRequest =
  typeof CancelPolicyGenerationRequest.Type;

export const InvalidParameterException = AccessDeniedException;

export type InvalidParameterException = typeof InvalidParameterException.Type;

export const UnprocessableEntityException = AccessDeniedException;

export type UnprocessableEntityException =
  typeof UnprocessableEntityException.Type;

export const CreateAccessPreviewResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String.check(schemaPattern_3),
    }),
  );

export type CreateAccessPreviewResponseContent =
  typeof CreateAccessPreviewResponseContent.Type;

export const ConflictException = ResourceNotFoundException;

export type ConflictException = typeof ConflictException.Type;

export const ServiceQuotaExceededException = ResourceNotFoundException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const CreateAnalyzerResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      arn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }),
);

export type CreateAnalyzerResponseContent =
  typeof CreateAnalyzerResponseContent.Type;

export const CreateServiceLinkedAnalyzerResponseContent =
  CreateAnalyzerResponseContent;

export type CreateServiceLinkedAnalyzerResponseContent =
  typeof CreateServiceLinkedAnalyzerResponseContent.Type;

export const DeleteAnalyzerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    analyzerName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_4,
    ),
    clientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type DeleteAnalyzerRequest = typeof DeleteAnalyzerRequest.Type;

export const DeleteArchiveRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    analyzerName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_4,
    ),
    ruleName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_2,
    ),
    clientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type DeleteArchiveRuleRequest = typeof DeleteArchiveRuleRequest.Type;

export const DeleteServiceLinkedAnalyzerRequest = DeleteAnalyzerRequest;

export type DeleteServiceLinkedAnalyzerRequest =
  typeof DeleteServiceLinkedAnalyzerRequest.Type;

export const GenerateFindingRecommendationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      analyzerArn: Schema_String.check(schemaPattern),
      id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
      ),
    }),
  );

export type GenerateFindingRecommendationRequest =
  typeof GenerateFindingRecommendationRequest.Type;

export const GetAccessPreviewRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accessPreviewId: Schema_String.check(schemaPattern_3),
    analyzerArn: Schema_String.check(schemaPattern),
  }),
);

export type GetAccessPreviewRequest = typeof GetAccessPreviewRequest.Type;

export const GetAnalyzedResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    analyzerArn: Schema_String.check(schemaPattern),
    resourceArn: Schema_String.check(schemaPattern_5),
  }),
);

export type GetAnalyzedResourceRequest = typeof GetAnalyzedResourceRequest.Type;

export const GetAnalyzerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    analyzerName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_4,
    ),
  }),
);

export type GetAnalyzerRequest = typeof GetAnalyzerRequest.Type;

export const GetArchiveRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    analyzerName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_4,
    ),
    ruleName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_2,
    ),
  }),
);

export type GetArchiveRuleRequest = typeof GetArchiveRuleRequest.Type;

export const GetFindingRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    analyzerArn: Schema_String.check(schemaPattern),
    id: Schema_String,
  }),
);

export type GetFindingRequest = typeof GetFindingRequest.Type;

export const GetFindingRecommendationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      analyzerArn: Schema_String.check(schemaPattern),
      id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetFindingRecommendationRequest =
  typeof GetFindingRecommendationRequest.Type;

export const GetFindingV2Request = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    analyzerArn: Schema_String.check(schemaPattern),
    id: Schema_String,
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetFindingV2Request = typeof GetFindingV2Request.Type;

export const GetFindingsStatisticsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      analyzerArn: Schema_String.check(schemaPattern),
    }),
);

export type GetFindingsStatisticsRequest =
  typeof GetFindingsStatisticsRequest.Type;

export const GetGeneratedPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobId: Schema_String,
    includeResourcePlaceholders: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    includeServiceLevelTemplate: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }),
);

export type GetGeneratedPolicyRequest = typeof GetGeneratedPolicyRequest.Type;

export const ListAccessPreviewsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    analyzerArn: Schema_String.check(schemaPattern),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ListAccessPreviewsRequest = typeof ListAccessPreviewsRequest.Type;

export const ListArchiveRulesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    analyzerName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_4,
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ListArchiveRulesRequest = typeof ListArchiveRulesRequest.Type;

export const ListPolicyGenerationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      principalArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListPolicyGenerationsRequest =
  typeof ListPolicyGenerationsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const StartPolicyGenerationResponseContent =
  CancelPolicyGenerationRequest;

export type StartPolicyGenerationResponseContent =
  typeof StartPolicyGenerationResponseContent.Type;

export const StartResourceScanRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    analyzerArn: Schema_String.check(schemaPattern),
    resourceArn: Schema_String.check(schemaPattern_5),
    resourceOwnerAccount: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }),
);

export type StartResourceScanRequest = typeof StartResourceScanRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
    tagKeys: Schema_Array(Schema_String),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const Access = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    actions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String)
          .annotate({ default: [] })
          .check(Schema_isMaxLength(100)),
      ),
    ),
    resources: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(Schema_isMaxCodePoints(2048)))
          .annotate({ default: [] })
          .check(Schema_isMaxLength(100)),
      ),
    ),
  }).annotate({ identifier: "Access" }),
);

export type Access = typeof Access.Type;

export const AccessCheckPolicyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AccessCheckPolicyType" }),
);

export type AccessCheckPolicyType = typeof AccessCheckPolicyType.Type;

export const CheckAccessNotGrantedResult = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "CheckAccessNotGrantedResult" }),
);

export type CheckAccessNotGrantedResult =
  typeof CheckAccessNotGrantedResult.Type;

export const ReasonSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    statementIndex: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    statementId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ReasonSummary" }),
);

export type ReasonSummary = typeof ReasonSummary.Type;

export const CheckNoNewAccessResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CheckNoNewAccessResult" }),
);

export type CheckNoNewAccessResult = typeof CheckNoNewAccessResult.Type;

export const AccessCheckResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AccessCheckResourceType" }),
);

export type AccessCheckResourceType = typeof AccessCheckResourceType.Type;

export const CheckNoPublicAccessResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CheckNoPublicAccessResult" }),
);

export type CheckNoPublicAccessResult = typeof CheckNoPublicAccessResult.Type;

export const Type = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Type" }),
);

export type Type = typeof Type.Type;

export const TagsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "TagsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagsMap = typeof TagsMap.Type;

export const RecommendationError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    code: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "RecommendationError" }),
);

export type RecommendationError = typeof RecommendationError.Type;

export const RecommendationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecommendationType" }),
);

export type RecommendationType = typeof RecommendationType.Type;

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Status" }),
);

export type Status = typeof Status.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const FindingStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FindingStatus" }),
);

export type FindingStatus = typeof FindingStatus.Type;

export const FindingType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FindingType" }),
);

export type FindingType = typeof FindingType.Type;

export const PolicyGenerationDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    principalArn: Schema_String.check(schemaPattern_6),
  }).annotate({ identifier: "PolicyGenerationDetails" }),
);

export type PolicyGenerationDetails = typeof PolicyGenerationDetails.Type;

export const FindingStatusUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FindingStatusUpdate" }),
);

export type FindingStatusUpdate = typeof FindingStatusUpdate.Type;

export const Locale = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Locale" }),
);

export type Locale = typeof Locale.Type;

export const PolicyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PolicyType" }),
);

export type PolicyType = typeof PolicyType.Type;

export const ValidatePolicyResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidatePolicyResourceType" }),
);

export type ValidatePolicyResourceType = typeof ValidatePolicyResourceType.Type;

export const Criterion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eq: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(20),
        ),
      ),
    ),
    neq: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(20),
        ),
      ),
    ),
    contains: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(20),
        ),
      ),
    ),
    exists: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "Criterion" }),
);

export type Criterion = typeof Criterion.Type;

export const AccessPreviewStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AccessPreviewStatus" }),
);

export type AccessPreviewStatus = typeof AccessPreviewStatus.Type;

export const AnalyzerStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AnalyzerStatus" }),
);

export type AnalyzerStatus = typeof AnalyzerStatus.Type;

export const PrincipalMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "PrincipalMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type PrincipalMap = typeof PrincipalMap.Type;

export const ConditionKeyMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "ConditionKeyMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ConditionKeyMap = typeof ConditionKeyMap.Type;

export const ResourceControlPolicyRestriction =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "ResourceControlPolicyRestriction" }),
  );

export type ResourceControlPolicyRestriction =
  typeof ResourceControlPolicyRestriction.Type;

export const UnusedIamUserAccessKeyDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      accessKeyId: Schema_String,
      lastAccessed: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }).annotate({ identifier: "UnusedIamUserAccessKeyDetails" }),
);

export type UnusedIamUserAccessKeyDetails =
  typeof UnusedIamUserAccessKeyDetails.Type;

export const UnusedIamRoleDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    lastAccessed: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "UnusedIamRoleDetails" }),
);

export type UnusedIamRoleDetails = typeof UnusedIamRoleDetails.Type;

export const UnusedIamUserPasswordDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      lastAccessed: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }).annotate({ identifier: "UnusedIamUserPasswordDetails" }),
);

export type UnusedIamUserPasswordDetails =
  typeof UnusedIamUserPasswordDetails.Type;

export const JobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobStatus" }),
);

export type JobStatus = typeof JobStatus.Type;

export const GeneratedPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policy: Schema_String,
  }).annotate({ identifier: "GeneratedPolicy" }),
);

export type GeneratedPolicy = typeof GeneratedPolicy.Type;

export const FindingChangeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FindingChangeType" }),
);

export type FindingChangeType = typeof FindingChangeType.Type;

export const OrderBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OrderBy" }),
);

export type OrderBy = typeof OrderBy.Type;

export const Trail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cloudTrailArn: Schema_String.check(schemaPattern_8),
    regions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    allRegions: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "Trail" }),
);

export type Trail = typeof Trail.Type;

export const ValidatePolicyFindingType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidatePolicyFindingType" }),
);

export type ValidatePolicyFindingType = typeof ValidatePolicyFindingType.Type;

export const EbsSnapshotConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    userIds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    groups: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    kmsKeyId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "EbsSnapshotConfiguration" }),
);

export type EbsSnapshotConfiguration = typeof EbsSnapshotConfiguration.Type;

export const EcrRepositoryConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    repositoryPolicy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "EcrRepositoryConfiguration" }),
);

export type EcrRepositoryConfiguration = typeof EcrRepositoryConfiguration.Type;

export const IamRoleConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    trustPolicy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "IamRoleConfiguration" }),
);

export type IamRoleConfiguration = typeof IamRoleConfiguration.Type;

export const EfsFileSystemConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fileSystemPolicy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "EfsFileSystemConfiguration" }),
);

export type EfsFileSystemConfiguration = typeof EfsFileSystemConfiguration.Type;

export const SecretsManagerSecretConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      kmsKeyId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      secretPolicy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "SecretsManagerSecretConfiguration" }),
  );

export type SecretsManagerSecretConfiguration =
  typeof SecretsManagerSecretConfiguration.Type;

export const SnsTopicConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    topicPolicy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(30720)),
      ),
    ),
  }).annotate({ identifier: "SnsTopicConfiguration" }),
);

export type SnsTopicConfiguration = typeof SnsTopicConfiguration.Type;

export const SqsQueueConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    queuePolicy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SqsQueueConfiguration" }),
);

export type SqsQueueConfiguration = typeof SqsQueueConfiguration.Type;

export const DynamodbStreamConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      streamPolicy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "DynamodbStreamConfiguration" }),
);

export type DynamodbStreamConfiguration =
  typeof DynamodbStreamConfiguration.Type;

export const DynamodbTableConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    tablePolicy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DynamodbTableConfiguration" }),
);

export type DynamodbTableConfiguration = typeof DynamodbTableConfiguration.Type;

export const AccessPreviewStatusReasonCode = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "AccessPreviewStatusReasonCode" }),
);

export type AccessPreviewStatusReasonCode =
  typeof AccessPreviewStatusReasonCode.Type;

export const ReasonCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReasonCode" }),
);

export type ReasonCode = typeof ReasonCode.Type;

export const FindingSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FindingSourceType" }),
);

export type FindingSourceType = typeof FindingSourceType.Type;

export const FindingSourceDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accessPointArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    accessPointAccount: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "FindingSourceDetail" }),
);

export type FindingSourceDetail = typeof FindingSourceDetail.Type;

export const RecommendedRemediationAction = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "RecommendedRemediationAction" }),
);

export type RecommendedRemediationAction =
  typeof RecommendedRemediationAction.Type;

export const InternalAccessType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InternalAccessType" }),
);

export type InternalAccessType = typeof InternalAccessType.Type;

export const PrincipalType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PrincipalType" }),
);

export type PrincipalType = typeof PrincipalType.Type;

export const ServiceControlPolicyRestriction = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "ServiceControlPolicyRestriction" }),
);

export type ServiceControlPolicyRestriction =
  typeof ServiceControlPolicyRestriction.Type;

export const UnusedAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    action: Schema_String,
    lastAccessed: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "UnusedAction" }),
);

export type UnusedAction = typeof UnusedAction.Type;

export const UnusedAccessTypeStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    unusedAccessType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    total: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "UnusedAccessTypeStatistics" }),
);

export type UnusedAccessTypeStatistics = typeof UnusedAccessTypeStatistics.Type;

export const JobErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobErrorCode" }),
);

export type JobErrorCode = typeof JobErrorCode.Type;

export const KmsKeyPoliciesMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "KmsKeyPoliciesMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type KmsKeyPoliciesMap = typeof KmsKeyPoliciesMap.Type;

export const S3PublicAccessBlockConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ignorePublicAcls: Schema_Boolean,
      restrictPublicBuckets: Schema_Boolean,
    }).annotate({ identifier: "S3PublicAccessBlockConfiguration" }),
  );

export type S3PublicAccessBlockConfiguration =
  typeof S3PublicAccessBlockConfiguration.Type;

export const ResourceTypeDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    totalActivePublic: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    totalActiveCrossAccount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    totalActiveErrors: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ResourceTypeDetails" }),
);

export type ResourceTypeDetails = typeof ResourceTypeDetails.Type;

export const InternalAccessResourceTypeDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      totalActiveFindings: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      totalResolvedFindings: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      totalArchivedFindings: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "InternalAccessResourceTypeDetails" }),
  );

export type InternalAccessResourceTypeDetails =
  typeof InternalAccessResourceTypeDetails.Type;

export const FindingAggregationAccountDetailsMap =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, Schema_Number.check(Schema_isFinite())).check(
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "FindingAggregationAccountDetailsMap",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type FindingAggregationAccountDetailsMap =
  typeof FindingAggregationAccountDetailsMap.Type;

export const TrailProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cloudTrailArn: Schema_String.check(schemaPattern_8),
    regions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    allRegions: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "TrailProperties" }),
);

export type TrailProperties = typeof TrailProperties.Type;

export const Substring = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    start: Schema_Number.check(Schema_isFinite()),
    length: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "Substring" }),
);

export type Substring = typeof Substring.Type;

export const Position = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    line: Schema_Number.check(Schema_isFinite()),
    column: Schema_Number.check(Schema_isFinite()),
    offset: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "Position" }),
);

export type Position = typeof Position.Type;

export const KmsGrantOperation = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "KmsGrantOperation" }),
);

export type KmsGrantOperation = typeof KmsGrantOperation.Type;

export const RdsDbClusterSnapshotAttributeValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          accountIds: Schema_Array(Schema_String),
        }).annotate({ title: "accountIds" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "RdsDbClusterSnapshotAttributeValue" }),
  );

export type RdsDbClusterSnapshotAttributeValue =
  typeof RdsDbClusterSnapshotAttributeValue.Type;

export const RdsDbSnapshotAttributeValue = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          accountIds: Schema_Array(Schema_String),
        }).annotate({ title: "accountIds" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "RdsDbSnapshotAttributeValue" }),
);

export type RdsDbSnapshotAttributeValue =
  typeof RdsDbSnapshotAttributeValue.Type;

export const AclPermission = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AclPermission" }),
);

export type AclPermission = typeof AclPermission.Type;

export const AclGrantee = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        id: Schema_String,
      }).annotate({ title: "id" }),
      Schema_Struct({
        uri: Schema_String,
      }).annotate({ title: "uri" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AclGrantee" }),
);

export type AclGrantee = typeof AclGrantee.Type;

export const KmsConstraintsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "KmsConstraintsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type KmsConstraintsMap = typeof KmsConstraintsMap.Type;

export const VpcConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vpcId: Schema_String.check(schemaPattern_11),
  }).annotate({ identifier: "VpcConfiguration" }),
);

export type VpcConfiguration = typeof VpcConfiguration.Type;

export const InternetConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "InternetConfiguration" }),
);

export type InternetConfiguration = typeof InternetConfiguration.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    reason: ValidationExceptionReason,
    fieldList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const CheckAccessNotGrantedRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      policyDocument: Schema_String.annotate({ format: "password" }),
      access: Schema_Array(Access).check(Schema_isMaxLength(1)),
      policyType: AccessCheckPolicyType,
    }),
);

export type CheckAccessNotGrantedRequest =
  typeof CheckAccessNotGrantedRequest.Type;

export const CheckNoNewAccessRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    newPolicyDocument: Schema_String.annotate({ format: "password" }),
    existingPolicyDocument: Schema_String.annotate({ format: "password" }),
    policyType: AccessCheckPolicyType,
  }),
);

export type CheckNoNewAccessRequest = typeof CheckNoNewAccessRequest.Type;

export const CheckAccessNotGrantedResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      result: Schema_optionalKey(
        optionalRestJsonMember(CheckAccessNotGrantedResult),
      ),
      message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      reasons: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ReasonSummary)),
      ),
    }),
  );

export type CheckAccessNotGrantedResponseContent =
  typeof CheckAccessNotGrantedResponseContent.Type;

export const CheckNoNewAccessResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      result: Schema_optionalKey(
        optionalRestJsonMember(CheckNoNewAccessResult),
      ),
      message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      reasons: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ReasonSummary)),
      ),
    }),
);

export type CheckNoNewAccessResponseContent =
  typeof CheckNoNewAccessResponseContent.Type;

export const CheckNoPublicAccessRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyDocument: Schema_String.annotate({ format: "password" }),
    resourceType: AccessCheckResourceType,
  }),
);

export type CheckNoPublicAccessRequest = typeof CheckNoPublicAccessRequest.Type;

export const CheckNoPublicAccessResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      result: Schema_optionalKey(
        optionalRestJsonMember(CheckNoPublicAccessResult),
      ),
      message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      reasons: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ReasonSummary)),
      ),
    }),
  );

export type CheckNoPublicAccessResponseContent =
  typeof CheckNoPublicAccessResponseContent.Type;

export const ListAnalyzersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    type: Schema_optionalKey(optionalRestJsonMember(Type)),
  }),
);

export type ListAnalyzersRequest = typeof ListAnalyzersRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
    tags: TagsMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const AnalysisRuleCriteria = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountIds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    resourceTags: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(TagsMap)),
    ),
  }).annotate({ identifier: "AnalysisRuleCriteria" }),
);

export type AnalysisRuleCriteria = typeof AnalysisRuleCriteria.Type;

export const ListAnalyzedResourcesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      analyzerArn: Schema_String.check(schemaPattern),
      resourceType: Schema_optionalKey(optionalRestJsonMember(ResourceType)),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type ListAnalyzedResourcesRequest =
  typeof ListAnalyzedResourcesRequest.Type;

export const AnalyzedResourceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(schemaPattern_5),
    resourceOwnerAccount: Schema_String,
    resourceType: ResourceType,
  }).annotate({ identifier: "AnalyzedResourceSummary" }),
);

export type AnalyzedResourceSummary = typeof AnalyzedResourceSummary.Type;

export const InternalAccessAnalysisRuleCriteria =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accountIds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      resourceTypes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ResourceType)),
      ),
      resourceArns: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }).annotate({ identifier: "InternalAccessAnalysisRuleCriteria" }),
  );

export type InternalAccessAnalysisRuleCriteria =
  typeof InternalAccessAnalysisRuleCriteria.Type;

export const AnalyzedResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(schemaPattern_5),
    resourceType: ResourceType,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    analyzedAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    isPublic: Schema_Boolean,
    actions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    sharedVia: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(FindingStatus)),
    resourceOwnerAccount: Schema_String,
    error: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AnalyzedResource" }),
);

export type AnalyzedResource = typeof AnalyzedResource.Type;

export const FindingSummaryV2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    analyzedAt: Schema_String.annotate({ format: "date-time" }),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    error: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    id: Schema_String,
    resource: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    resourceType: ResourceType,
    resourceOwnerAccount: Schema_String,
    status: FindingStatus,
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    findingType: Schema_optionalKey(optionalRestJsonMember(FindingType)),
  }).annotate({ identifier: "FindingSummaryV2" }),
);

export type FindingSummaryV2 = typeof FindingSummaryV2.Type;

export const UpdateFindingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    analyzerArn: Schema_String.check(schemaPattern),
    status: FindingStatusUpdate,
    ids: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    resourceArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    clientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type UpdateFindingsRequest = typeof UpdateFindingsRequest.Type;

export const ValidatePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    locale: Schema_optionalKey(optionalRestJsonMember(Locale)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    policyDocument: Schema_String,
    policyType: PolicyType,
    validatePolicyResourceType: Schema_optionalKey(
      optionalRestJsonMember(ValidatePolicyResourceType),
    ),
  }),
);

export type ValidatePolicyRequest = typeof ValidatePolicyRequest.Type;

export const FilterCriteriaMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Criterion).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "FilterCriteriaMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type FilterCriteriaMap = typeof FilterCriteriaMap.Type;

export const PolicyGeneration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobId: Schema_String,
    principalArn: Schema_String.check(schemaPattern_6),
    status: JobStatus,
    startedOn: Schema_String.annotate({ format: "date-time" }),
    completedOn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "PolicyGeneration" }),
);

export type PolicyGeneration = typeof PolicyGeneration.Type;

export const SortCriteria = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    attributeName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    orderBy: Schema_optionalKey(optionalRestJsonMember(OrderBy)),
  }).annotate({ identifier: "SortCriteria" }),
);

export type SortCriteria = typeof SortCriteria.Type;

export const CloudTrailDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    trails: Schema_Array(Trail),
    accessRole: Schema_String.check(schemaPattern_7),
    startTime: Schema_String.annotate({ format: "date-time" }),
    endTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "CloudTrailDetails" }),
);

export type CloudTrailDetails = typeof CloudTrailDetails.Type;

export const AccessPreviewStatusReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    code: AccessPreviewStatusReasonCode,
  }).annotate({ identifier: "AccessPreviewStatusReason" }),
);

export type AccessPreviewStatusReason = typeof AccessPreviewStatusReason.Type;

export const StatusReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    code: ReasonCode,
  }).annotate({ identifier: "StatusReason" }),
);

export type StatusReason = typeof StatusReason.Type;

export const FindingSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: FindingSourceType,
    detail: Schema_optionalKey(optionalRestJsonMember(FindingSourceDetail)),
  }).annotate({ identifier: "FindingSource" }),
);

export type FindingSource = typeof FindingSource.Type;

export const UnusedPermissionsRecommendedStep =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      policyUpdatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      recommendedAction: RecommendedRemediationAction,
      recommendedPolicy: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      existingPolicyId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }).annotate({ identifier: "UnusedPermissionsRecommendedStep" }),
  );

export type UnusedPermissionsRecommendedStep =
  typeof UnusedPermissionsRecommendedStep.Type;

export const UnusedPermissionDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    actions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(UnusedAction)),
    ),
    serviceNamespace: Schema_String,
    lastAccessed: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "UnusedPermissionDetails" }),
);

export type UnusedPermissionDetails = typeof UnusedPermissionDetails.Type;

export const JobError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    code: JobErrorCode,
    message: Schema_String,
  }).annotate({ identifier: "JobError" }),
);

export type JobError = typeof JobError.Type;

export const ResourceTypeStatisticsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ResourceTypeDetails).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "ResourceTypeStatisticsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ResourceTypeStatisticsMap = typeof ResourceTypeStatisticsMap.Type;

export const InternalAccessResourceTypeStatisticsMap =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, InternalAccessResourceTypeDetails).check(
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "InternalAccessResourceTypeStatisticsMap",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type InternalAccessResourceTypeStatisticsMap =
  typeof InternalAccessResourceTypeStatisticsMap.Type;

export const FindingAggregationAccountDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      account: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      numberOfActiveFindings: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      details: Schema_optionalKey(
        optionalRestJsonMember(FindingAggregationAccountDetailsMap),
      ),
    }).annotate({ identifier: "FindingAggregationAccountDetails" }),
  );

export type FindingAggregationAccountDetails =
  typeof FindingAggregationAccountDetails.Type;

export const CloudTrailProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    trailProperties: Schema_Array(TrailProperties),
    startTime: Schema_String.annotate({ format: "date-time" }),
    endTime: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "CloudTrailProperties" }),
);

export type CloudTrailProperties = typeof CloudTrailProperties.Type;

export const PathElement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        index: Schema_Number.check(Schema_isFinite()),
      }).annotate({ title: "index" }),
      Schema_Struct({
        key: Schema_String,
      }).annotate({ title: "key" }),
      Schema_Struct({
        substring: Substring,
      }).annotate({ title: "substring" }),
      Schema_Struct({
        value: Schema_String,
      }).annotate({ title: "value" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "PathElement" }),
);

export type PathElement = typeof PathElement.Type;

export const Span = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    start: Position,
    end: Position,
  }).annotate({ identifier: "Span" }),
);

export type Span = typeof Span.Type;

export const RdsDbClusterSnapshotAttributesMap =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, RdsDbClusterSnapshotAttributeValue).check(
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "RdsDbClusterSnapshotAttributesMap",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type RdsDbClusterSnapshotAttributesMap =
  typeof RdsDbClusterSnapshotAttributesMap.Type;

export const RdsDbSnapshotAttributesMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, RdsDbSnapshotAttributeValue).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "RdsDbSnapshotAttributesMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RdsDbSnapshotAttributesMap = typeof RdsDbSnapshotAttributesMap.Type;

export const S3BucketAclGrantConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      permission: AclPermission,
      grantee: AclGrantee,
    }).annotate({ identifier: "S3BucketAclGrantConfiguration" }),
);

export type S3BucketAclGrantConfiguration =
  typeof S3BucketAclGrantConfiguration.Type;

export const KmsGrantConstraints = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    encryptionContextEquals: Schema_optionalKey(
      optionalRestJsonMember(KmsConstraintsMap),
    ),
    encryptionContextSubset: Schema_optionalKey(
      optionalRestJsonMember(KmsConstraintsMap),
    ),
  }).annotate({ identifier: "KmsGrantConstraints" }),
);

export type KmsGrantConstraints = typeof KmsGrantConstraints.Type;

export const NetworkOriginConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        vpcConfiguration: VpcConfiguration,
      }).annotate({ title: "vpcConfiguration" }),
      Schema_Struct({
        internetConfiguration: InternetConfiguration,
      }).annotate({ title: "internetConfiguration" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "NetworkOriginConfiguration" }),
);

export type NetworkOriginConfiguration = typeof NetworkOriginConfiguration.Type;

export const AnalysisRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    exclusions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AnalysisRuleCriteria)),
    ),
  }).annotate({ identifier: "AnalysisRule" }),
);

export type AnalysisRule = typeof AnalysisRule.Type;

export const ListAnalyzedResourcesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      analyzedResources: Schema_Array(AnalyzedResourceSummary),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListAnalyzedResourcesResponseContent =
  typeof ListAnalyzedResourcesResponseContent.Type;

export const InternalAccessAnalysisRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    inclusions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(InternalAccessAnalysisRuleCriteria)),
    ),
  }).annotate({ identifier: "InternalAccessAnalysisRule" }),
);

export type InternalAccessAnalysisRule = typeof InternalAccessAnalysisRule.Type;

export const GetAnalyzedResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      resource: Schema_optionalKey(optionalRestJsonMember(AnalyzedResource)),
    }),
  );

export type GetAnalyzedResourceResponseContent =
  typeof GetAnalyzedResourceResponseContent.Type;

export const ListFindingsV2ResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      findings: Schema_Array(FindingSummaryV2),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListFindingsV2ResponseContent =
  typeof ListFindingsV2ResponseContent.Type;

export const CreateArchiveRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    analyzerName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_4,
    ),
    ruleName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_2,
    ),
    filter: FilterCriteriaMap,
    clientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CreateArchiveRuleRequest = typeof CreateArchiveRuleRequest.Type;

export const ListAccessPreviewFindingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accessPreviewId: Schema_String.check(schemaPattern_3),
      analyzerArn: Schema_String.check(schemaPattern),
      filter: Schema_optionalKey(optionalRestJsonMember(FilterCriteriaMap)),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type ListAccessPreviewFindingsRequest =
  typeof ListAccessPreviewFindingsRequest.Type;

export const UpdateArchiveRuleRequest = CreateArchiveRuleRequest;

export type UpdateArchiveRuleRequest = typeof UpdateArchiveRuleRequest.Type;

export const InlineArchiveRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ruleName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_2,
    ),
    filter: FilterCriteriaMap,
  }).annotate({ identifier: "InlineArchiveRule" }),
);

export type InlineArchiveRule = typeof InlineArchiveRule.Type;

export const ArchiveRuleSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ruleName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_2,
    ),
    filter: FilterCriteriaMap,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "ArchiveRuleSummary" }),
);

export type ArchiveRuleSummary = typeof ArchiveRuleSummary.Type;

export const ListPolicyGenerationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      policyGenerations: Schema_Array(PolicyGeneration),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListPolicyGenerationsResponseContent =
  typeof ListPolicyGenerationsResponseContent.Type;

export const ListFindingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    analyzerArn: Schema_String.check(schemaPattern),
    filter: Schema_optionalKey(optionalRestJsonMember(FilterCriteriaMap)),
    sort: Schema_optionalKey(optionalRestJsonMember(SortCriteria)),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ListFindingsRequest = typeof ListFindingsRequest.Type;

export const ListFindingsV2Request = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    analyzerArn: Schema_String.check(schemaPattern),
    filter: Schema_optionalKey(optionalRestJsonMember(FilterCriteriaMap)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    sort: Schema_optionalKey(optionalRestJsonMember(SortCriteria)),
  }),
);

export type ListFindingsV2Request = typeof ListFindingsV2Request.Type;

export const StartPolicyGenerationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      policyGenerationDetails: PolicyGenerationDetails,
      cloudTrailDetails: Schema_optionalKey(
        optionalRestJsonMember(CloudTrailDetails),
      ),
      clientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type StartPolicyGenerationRequest =
  typeof StartPolicyGenerationRequest.Type;

export const AccessPreviewSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(schemaPattern_3),
    analyzerArn: Schema_String.check(schemaPattern),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    status: AccessPreviewStatus,
    statusReason: Schema_optionalKey(
      optionalRestJsonMember(AccessPreviewStatusReason),
    ),
  }).annotate({ identifier: "AccessPreviewSummary" }),
);

export type AccessPreviewSummary = typeof AccessPreviewSummary.Type;

export const Finding = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String,
    principal: Schema_optionalKey(optionalRestJsonMember(PrincipalMap)),
    action: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    resource: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    isPublic: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    resourceType: ResourceType,
    condition: ConditionKeyMap,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    analyzedAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    status: FindingStatus,
    resourceOwnerAccount: Schema_String,
    error: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    sources: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(FindingSource)),
    ),
    resourceControlPolicyRestriction: Schema_optionalKey(
      optionalRestJsonMember(ResourceControlPolicyRestriction),
    ),
  }).annotate({ identifier: "Finding" }),
);

export type Finding = typeof Finding.Type;

export const AccessPreviewFinding = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String,
    existingFindingId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    existingFindingStatus: Schema_optionalKey(
      optionalRestJsonMember(FindingStatus),
    ),
    principal: Schema_optionalKey(optionalRestJsonMember(PrincipalMap)),
    action: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    condition: Schema_optionalKey(optionalRestJsonMember(ConditionKeyMap)),
    resource: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    isPublic: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    resourceType: ResourceType,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    changeType: FindingChangeType,
    status: FindingStatus,
    resourceOwnerAccount: Schema_String,
    error: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    sources: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(FindingSource)),
    ),
    resourceControlPolicyRestriction: Schema_optionalKey(
      optionalRestJsonMember(ResourceControlPolicyRestriction),
    ),
  }).annotate({ identifier: "AccessPreviewFinding" }),
);

export type AccessPreviewFinding = typeof AccessPreviewFinding.Type;

export const FindingSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String,
    principal: Schema_optionalKey(optionalRestJsonMember(PrincipalMap)),
    action: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    resource: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    isPublic: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    resourceType: ResourceType,
    condition: ConditionKeyMap,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    analyzedAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    status: FindingStatus,
    resourceOwnerAccount: Schema_String,
    error: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    sources: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(FindingSource)),
    ),
    resourceControlPolicyRestriction: Schema_optionalKey(
      optionalRestJsonMember(ResourceControlPolicyRestriction),
    ),
  }).annotate({ identifier: "FindingSummary" }),
);

export type FindingSummary = typeof FindingSummary.Type;

export const InternalAccessDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    action: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    condition: Schema_optionalKey(optionalRestJsonMember(ConditionKeyMap)),
    principal: Schema_optionalKey(optionalRestJsonMember(PrincipalMap)),
    principalOwnerAccount: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    accessType: Schema_optionalKey(optionalRestJsonMember(InternalAccessType)),
    principalType: Schema_optionalKey(optionalRestJsonMember(PrincipalType)),
    sources: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(FindingSource)),
    ),
    resourceControlPolicyRestriction: Schema_optionalKey(
      optionalRestJsonMember(ResourceControlPolicyRestriction),
    ),
    serviceControlPolicyRestriction: Schema_optionalKey(
      optionalRestJsonMember(ServiceControlPolicyRestriction),
    ),
  }).annotate({ identifier: "InternalAccessDetails" }),
);

export type InternalAccessDetails = typeof InternalAccessDetails.Type;

export const ExternalAccessDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    action: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    condition: ConditionKeyMap,
    isPublic: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    principal: Schema_optionalKey(optionalRestJsonMember(PrincipalMap)),
    sources: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(FindingSource)),
    ),
    resourceControlPolicyRestriction: Schema_optionalKey(
      optionalRestJsonMember(ResourceControlPolicyRestriction),
    ),
  }).annotate({ identifier: "ExternalAccessDetails" }),
);

export type ExternalAccessDetails = typeof ExternalAccessDetails.Type;

export const RecommendedStep = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        unusedPermissionsRecommendedStep: UnusedPermissionsRecommendedStep,
      }).annotate({ title: "unusedPermissionsRecommendedStep" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RecommendedStep" }),
);

export type RecommendedStep = typeof RecommendedStep.Type;

export const JobDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobId: Schema_String,
    status: JobStatus,
    startedOn: Schema_String.annotate({ format: "date-time" }),
    completedOn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    jobError: Schema_optionalKey(optionalRestJsonMember(JobError)),
  }).annotate({ identifier: "JobDetails" }),
);

export type JobDetails = typeof JobDetails.Type;

export const ExternalAccessFindingsStatistics =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      resourceTypeStatistics: Schema_optionalKey(
        optionalRestJsonMember(ResourceTypeStatisticsMap),
      ),
      totalActiveFindings: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      totalArchivedFindings: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      totalResolvedFindings: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "ExternalAccessFindingsStatistics" }),
  );

export type ExternalAccessFindingsStatistics =
  typeof ExternalAccessFindingsStatistics.Type;

export const InternalAccessFindingsStatistics =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      resourceTypeStatistics: Schema_optionalKey(
        optionalRestJsonMember(InternalAccessResourceTypeStatisticsMap),
      ),
      totalActiveFindings: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      totalArchivedFindings: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      totalResolvedFindings: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "InternalAccessFindingsStatistics" }),
  );

export type InternalAccessFindingsStatistics =
  typeof InternalAccessFindingsStatistics.Type;

export const UnusedAccessFindingsStatistics = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      unusedAccessTypeStatistics: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(UnusedAccessTypeStatistics)),
      ),
      topAccounts: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(FindingAggregationAccountDetails).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      totalActiveFindings: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      totalArchivedFindings: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      totalResolvedFindings: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "UnusedAccessFindingsStatistics" }),
);

export type UnusedAccessFindingsStatistics =
  typeof UnusedAccessFindingsStatistics.Type;

export const GeneratedPolicyProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    isComplete: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    principalArn: Schema_String.check(schemaPattern_6),
    cloudTrailProperties: Schema_optionalKey(
      optionalRestJsonMember(CloudTrailProperties),
    ),
  }).annotate({ identifier: "GeneratedPolicyProperties" }),
);

export type GeneratedPolicyProperties = typeof GeneratedPolicyProperties.Type;

export const Location = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    path: Schema_Array(PathElement),
    span: Span,
  }).annotate({ identifier: "Location" }),
);

export type Location = typeof Location.Type;

export const RdsDbClusterSnapshotConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      attributes: Schema_optionalKey(
        optionalRestJsonMember(RdsDbClusterSnapshotAttributesMap),
      ),
      kmsKeyId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "RdsDbClusterSnapshotConfiguration" }),
  );

export type RdsDbClusterSnapshotConfiguration =
  typeof RdsDbClusterSnapshotConfiguration.Type;

export const RdsDbSnapshotConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    attributes: Schema_optionalKey(
      optionalRestJsonMember(RdsDbSnapshotAttributesMap),
    ),
    kmsKeyId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "RdsDbSnapshotConfiguration" }),
);

export type RdsDbSnapshotConfiguration = typeof RdsDbSnapshotConfiguration.Type;

export const KmsGrantConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    operations: Schema_Array(KmsGrantOperation),
    granteePrincipal: Schema_String,
    retiringPrincipal: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    constraints: Schema_optionalKey(
      optionalRestJsonMember(KmsGrantConstraints),
    ),
    issuingAccount: Schema_String,
  }).annotate({ identifier: "KmsGrantConfiguration" }),
);

export type KmsGrantConfiguration = typeof KmsGrantConfiguration.Type;

export const S3AccessPointConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accessPointPolicy: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    publicAccessBlock: Schema_optionalKey(
      optionalRestJsonMember(S3PublicAccessBlockConfiguration),
    ),
    networkOrigin: Schema_optionalKey(
      optionalRestJsonMember(NetworkOriginConfiguration),
    ),
  }).annotate({ identifier: "S3AccessPointConfiguration" }),
);

export type S3AccessPointConfiguration = typeof S3AccessPointConfiguration.Type;

export const S3ExpressDirectoryAccessPointConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accessPointPolicy: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      networkOrigin: Schema_optionalKey(
        optionalRestJsonMember(NetworkOriginConfiguration),
      ),
    }).annotate({ identifier: "S3ExpressDirectoryAccessPointConfiguration" }),
  );

export type S3ExpressDirectoryAccessPointConfiguration =
  typeof S3ExpressDirectoryAccessPointConfiguration.Type;

export const UnusedAccessConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    unusedAccessAge: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    analysisRule: Schema_optionalKey(optionalRestJsonMember(AnalysisRule)),
  }).annotate({ identifier: "UnusedAccessConfiguration" }),
);

export type UnusedAccessConfiguration = typeof UnusedAccessConfiguration.Type;

export const InternalAccessConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      analysisRule: Schema_optionalKey(
        optionalRestJsonMember(InternalAccessAnalysisRule),
      ),
    }).annotate({ identifier: "InternalAccessConfiguration" }),
);

export type InternalAccessConfiguration =
  typeof InternalAccessConfiguration.Type;

export const GetArchiveRuleResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      archiveRule: ArchiveRuleSummary,
    }),
);

export type GetArchiveRuleResponseContent =
  typeof GetArchiveRuleResponseContent.Type;

export const ListArchiveRulesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      archiveRules: Schema_Array(ArchiveRuleSummary),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListArchiveRulesResponseContent =
  typeof ListArchiveRulesResponseContent.Type;

export const ListAccessPreviewsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accessPreviews: Schema_Array(AccessPreviewSummary),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListAccessPreviewsResponseContent =
  typeof ListAccessPreviewsResponseContent.Type;

export const GetFindingResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    finding: Schema_optionalKey(optionalRestJsonMember(Finding)),
  }),
);

export type GetFindingResponseContent = typeof GetFindingResponseContent.Type;

export const ListAccessPreviewFindingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      findings: Schema_Array(AccessPreviewFinding),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListAccessPreviewFindingsResponseContent =
  typeof ListAccessPreviewFindingsResponseContent.Type;

export const ListFindingsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      findings: Schema_Array(FindingSummary),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListFindingsResponseContent =
  typeof ListFindingsResponseContent.Type;

export const FindingDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        internalAccessDetails: InternalAccessDetails,
      }).annotate({ title: "internalAccessDetails" }),
      Schema_Struct({
        externalAccessDetails: ExternalAccessDetails,
      }).annotate({ title: "externalAccessDetails" }),
      Schema_Struct({
        unusedPermissionDetails: UnusedPermissionDetails,
      }).annotate({ title: "unusedPermissionDetails" }),
      Schema_Struct({
        unusedIamUserAccessKeyDetails: UnusedIamUserAccessKeyDetails,
      }).annotate({ title: "unusedIamUserAccessKeyDetails" }),
      Schema_Struct({
        unusedIamRoleDetails: UnusedIamRoleDetails,
      }).annotate({ title: "unusedIamRoleDetails" }),
      Schema_Struct({
        unusedIamUserPasswordDetails: UnusedIamUserPasswordDetails,
      }).annotate({ title: "unusedIamUserPasswordDetails" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "FindingDetails" }),
);

export type FindingDetails = typeof FindingDetails.Type;

export const GetFindingRecommendationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      startedAt: Schema_String.annotate({ format: "date-time" }),
      completedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      error: Schema_optionalKey(optionalRestJsonMember(RecommendationError)),
      resourceArn: Schema_String.check(schemaPattern_5),
      recommendedSteps: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(RecommendedStep)),
      ),
      recommendationType: RecommendationType,
      status: Status,
    }),
  );

export type GetFindingRecommendationResponseContent =
  typeof GetFindingRecommendationResponseContent.Type;

export const FindingsStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        externalAccessFindingsStatistics: ExternalAccessFindingsStatistics,
      }).annotate({ title: "externalAccessFindingsStatistics" }),
      Schema_Struct({
        internalAccessFindingsStatistics: InternalAccessFindingsStatistics,
      }).annotate({ title: "internalAccessFindingsStatistics" }),
      Schema_Struct({
        unusedAccessFindingsStatistics: UnusedAccessFindingsStatistics,
      }).annotate({ title: "unusedAccessFindingsStatistics" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "FindingsStatistics" }),
);

export type FindingsStatistics = typeof FindingsStatistics.Type;

export const GeneratedPolicyResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    properties: GeneratedPolicyProperties,
    generatedPolicies: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(GeneratedPolicy)),
    ),
  }).annotate({ identifier: "GeneratedPolicyResult" }),
);

export type GeneratedPolicyResult = typeof GeneratedPolicyResult.Type;

export const ValidatePolicyFinding = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    findingDetails: Schema_String,
    findingType: ValidatePolicyFindingType,
    issueCode: Schema_String,
    learnMoreLink: Schema_String,
    locations: Schema_Array(Location),
  }).annotate({ identifier: "ValidatePolicyFinding" }),
);

export type ValidatePolicyFinding = typeof ValidatePolicyFinding.Type;

export const KmsKeyConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    keyPolicies: Schema_optionalKey(optionalRestJsonMember(KmsKeyPoliciesMap)),
    grants: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(KmsGrantConfiguration)),
    ),
  }).annotate({ identifier: "KmsKeyConfiguration" }),
);

export type KmsKeyConfiguration = typeof KmsKeyConfiguration.Type;

export const S3AccessPointConfigurationsMap = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, S3AccessPointConfiguration).check(
      Schema_isPropertyNames(Schema_String.check(schemaPattern_9)).annotate({
        identifier: "S3AccessPointConfigurationsMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type S3AccessPointConfigurationsMap =
  typeof S3AccessPointConfigurationsMap.Type;

export const S3ExpressDirectoryAccessPointConfigurationsMap =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      S3ExpressDirectoryAccessPointConfiguration,
    ).check(
      Schema_isPropertyNames(Schema_String.check(schemaPattern_10)).annotate({
        identifier: "S3ExpressDirectoryAccessPointConfigurationsMap",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type S3ExpressDirectoryAccessPointConfigurationsMap =
  typeof S3ExpressDirectoryAccessPointConfigurationsMap.Type;

export const AnalyzerConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        unusedAccess: UnusedAccessConfiguration,
      }).annotate({ title: "unusedAccess" }),
      Schema_Struct({
        internalAccess: InternalAccessConfiguration,
      }).annotate({ title: "internalAccess" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AnalyzerConfiguration" }),
);

export type AnalyzerConfiguration = typeof AnalyzerConfiguration.Type;

export const GetFindingV2ResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      analyzedAt: Schema_String.annotate({ format: "date-time" }),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      error: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      id: Schema_String,
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      resource: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      resourceType: ResourceType,
      resourceOwnerAccount: Schema_String,
      status: FindingStatus,
      updatedAt: Schema_String.annotate({ format: "date-time" }),
      findingDetails: Schema_Array(FindingDetails),
      findingType: Schema_optionalKey(optionalRestJsonMember(FindingType)),
    }),
);

export type GetFindingV2ResponseContent =
  typeof GetFindingV2ResponseContent.Type;

export const GetFindingsStatisticsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      findingsStatistics: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(FindingsStatistics)),
      ),
      lastUpdatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
  );

export type GetFindingsStatisticsResponseContent =
  typeof GetFindingsStatisticsResponseContent.Type;

export const GetGeneratedPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      jobDetails: JobDetails,
      generatedPolicyResult: GeneratedPolicyResult,
    }),
  );

export type GetGeneratedPolicyResponseContent =
  typeof GetGeneratedPolicyResponseContent.Type;

export const ValidatePolicyResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      findings: Schema_Array(ValidatePolicyFinding),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ValidatePolicyResponseContent =
  typeof ValidatePolicyResponseContent.Type;

export const S3BucketConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucketPolicy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    bucketAclGrants: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(S3BucketAclGrantConfiguration)),
    ),
    bucketPublicAccessBlock: Schema_optionalKey(
      optionalRestJsonMember(S3PublicAccessBlockConfiguration),
    ),
    accessPoints: Schema_optionalKey(
      optionalRestJsonMember(S3AccessPointConfigurationsMap),
    ),
  }).annotate({ identifier: "S3BucketConfiguration" }),
);

export type S3BucketConfiguration = typeof S3BucketConfiguration.Type;

export const S3ExpressDirectoryBucketConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      bucketPolicy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      accessPoints: Schema_optionalKey(
        optionalRestJsonMember(S3ExpressDirectoryAccessPointConfigurationsMap),
      ),
    }).annotate({ identifier: "S3ExpressDirectoryBucketConfiguration" }),
  );

export type S3ExpressDirectoryBucketConfiguration =
  typeof S3ExpressDirectoryBucketConfiguration.Type;

export const CreateAnalyzerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    analyzerName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_4,
    ),
    type: Type,
    archiveRules: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(InlineArchiveRule)),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    clientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    configuration: Schema_optionalKey(
      optionalRestJsonMember(AnalyzerConfiguration),
    ),
  }),
);

export type CreateAnalyzerRequest = typeof CreateAnalyzerRequest.Type;

export const CreateServiceLinkedAnalyzerRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      type: Type,
      archiveRules: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(InlineArchiveRule)),
      ),
      clientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      configuration: Schema_optionalKey(
        optionalRestJsonMember(AnalyzerConfiguration),
      ),
    }),
  );

export type CreateServiceLinkedAnalyzerRequest =
  typeof CreateServiceLinkedAnalyzerRequest.Type;

export const UpdateAnalyzerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    analyzerName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_4,
    ),
    configuration: Schema_optionalKey(
      optionalRestJsonMember(AnalyzerConfiguration),
    ),
  }),
);

export type UpdateAnalyzerRequest = typeof UpdateAnalyzerRequest.Type;

export const UpdateAnalyzerResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      configuration: Schema_optionalKey(
        optionalRestJsonMember(AnalyzerConfiguration),
      ),
    }),
);

export type UpdateAnalyzerResponseContent =
  typeof UpdateAnalyzerResponseContent.Type;

export const AnalyzerSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(schemaPattern),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_4,
    ),
    type: Type,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    lastResourceAnalyzed: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    lastResourceAnalyzedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    status: AnalyzerStatus,
    statusReason: Schema_optionalKey(optionalRestJsonMember(StatusReason)),
    configuration: Schema_optionalKey(
      optionalRestJsonMember(AnalyzerConfiguration),
    ),
    managedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AnalyzerSummary" }),
);

export type AnalyzerSummary = typeof AnalyzerSummary.Type;

export const Configuration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        ebsSnapshot: EbsSnapshotConfiguration,
      }).annotate({ title: "ebsSnapshot" }),
      Schema_Struct({
        ecrRepository: EcrRepositoryConfiguration,
      }).annotate({ title: "ecrRepository" }),
      Schema_Struct({
        iamRole: IamRoleConfiguration,
      }).annotate({ title: "iamRole" }),
      Schema_Struct({
        efsFileSystem: EfsFileSystemConfiguration,
      }).annotate({ title: "efsFileSystem" }),
      Schema_Struct({
        kmsKey: KmsKeyConfiguration,
      }).annotate({ title: "kmsKey" }),
      Schema_Struct({
        rdsDbClusterSnapshot: RdsDbClusterSnapshotConfiguration,
      }).annotate({ title: "rdsDbClusterSnapshot" }),
      Schema_Struct({
        rdsDbSnapshot: RdsDbSnapshotConfiguration,
      }).annotate({ title: "rdsDbSnapshot" }),
      Schema_Struct({
        secretsManagerSecret: SecretsManagerSecretConfiguration,
      }).annotate({ title: "secretsManagerSecret" }),
      Schema_Struct({
        s3Bucket: S3BucketConfiguration,
      }).annotate({ title: "s3Bucket" }),
      Schema_Struct({
        snsTopic: SnsTopicConfiguration,
      }).annotate({ title: "snsTopic" }),
      Schema_Struct({
        sqsQueue: SqsQueueConfiguration,
      }).annotate({ title: "sqsQueue" }),
      Schema_Struct({
        s3ExpressDirectoryBucket: S3ExpressDirectoryBucketConfiguration,
      }).annotate({ title: "s3ExpressDirectoryBucket" }),
      Schema_Struct({
        dynamodbStream: DynamodbStreamConfiguration,
      }).annotate({ title: "dynamodbStream" }),
      Schema_Struct({
        dynamodbTable: DynamodbTableConfiguration,
      }).annotate({ title: "dynamodbTable" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Configuration" }),
);

export type Configuration = typeof Configuration.Type;

export const GetAnalyzerResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    analyzer: AnalyzerSummary,
  }),
);

export type GetAnalyzerResponseContent = typeof GetAnalyzerResponseContent.Type;

export const ListAnalyzersResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      analyzers: Schema_Array(AnalyzerSummary),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListAnalyzersResponseContent =
  typeof ListAnalyzersResponseContent.Type;

export const ConfigurationsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Configuration).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "ConfigurationsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ConfigurationsMap = typeof ConfigurationsMap.Type;

export const CreateAccessPreviewRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    analyzerArn: Schema_String.check(schemaPattern),
    configurations: ConfigurationsMap,
    clientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CreateAccessPreviewRequest = typeof CreateAccessPreviewRequest.Type;

export const AccessPreview = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(schemaPattern_3),
    analyzerArn: Schema_String.check(schemaPattern),
    configurations: ConfigurationsMap,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    status: AccessPreviewStatus,
    statusReason: Schema_optionalKey(
      optionalRestJsonMember(AccessPreviewStatusReason),
    ),
  }).annotate({ identifier: "AccessPreview" }),
);

export type AccessPreview = typeof AccessPreview.Type;

export const GetAccessPreviewResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      accessPreview: AccessPreview,
    }),
);

export type GetAccessPreviewResponseContent =
  typeof GetAccessPreviewResponseContent.Type;
