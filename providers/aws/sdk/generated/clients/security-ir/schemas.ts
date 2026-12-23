// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMaxProperties,
  isMinCodePoints,
  isMinLength,
  isPattern,
  isPropertyNames,
  isUnique,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^m-[a-z0-9]{10,32}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\d{10,32}", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9 -.():]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\d{6}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws:security-ir:\\w+?-\\w+?-\\d+:[0-9]{12}:case\\/[0-9]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[0-9a-fA-F]{8}\\b-[0-9a-fA-F]{4}\\b-[0-9a-fA-F]{4}\\b-[0-9a-fA-F]{4}\\b-[0-9a-fA-F]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^https?:\\/\\/(?:www.)?[a-zA-Z0-9@:._+~#=-]{2,256}\\.[a-z]{2,6}\\b(?:[-a-zA-Z0-9@:%_+.~#?&/=]{0,2048})$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9._-]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws:security-ir:\\w+?-\\w+?-\\d+:[0-9]{12}:membership\\/m-[a-z0-9]{10,32}$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws:security-ir:\\w+?-\\w+?-\\d+:[0-9]{12}:(membership\\/m-[a-z0-9]{10,32}|case\\/[0-9]{10})$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^inv-[a-z0-9]{10,32}$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\\.[a-zA-Z0-9-]+)*$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(?:(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?))|(?:(?:[A-F0-9]{1,4}:){7}[A-F0-9]{1,4})|(?:(?:[A-F0-9]{1,4}:){6}(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?))$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "((^AWS Responder)|(^\\d{12}$)|(^arn:([^:]*aws[^:]*):(?:(?:iam)::\\d{12}:(?:user|role|group|root)(?:(?:\\/[^/]+)+)?|(?:sts)::\\d{12}:assumed-role\\/[^/]+\\/[^/]+)$)|(^security-ir.amazonaws.com))",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$", "u")),
);

export const BatchGetMemberAccountDetailsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      membershipId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(34),
        schemaPattern,
      ),
      accountIds: Schema_Array(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ).check(isMinLength(1), isMaxLength(100)),
    }),
  );

export type BatchGetMemberAccountDetailsRequest =
  typeof BatchGetMemberAccountDetailsRequest.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    resourceId: Schema_String,
    resourceType: Schema_String,
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    retryAfterSeconds: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const InvalidTokenException = AccessDeniedException;

export type InvalidTokenException = typeof InvalidTokenException.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const SecurityIncidentResponseNotActiveException = AccessDeniedException;

export type SecurityIncidentResponseNotActiveException =
  typeof SecurityIncidentResponseNotActiveException.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      message: Schema_String,
      resourceId: Schema_String,
      resourceType: Schema_String,
      serviceCode: Schema_String,
      quotaCode: Schema_String,
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    serviceCode: optionalKey(optionalRestJsonMember(Schema_String)),
    quotaCode: optionalKey(optionalRestJsonMember(Schema_String)),
    retryAfterSeconds: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const CancelMembershipRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    membershipId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(34),
      schemaPattern,
    ),
  }),
);

export type CancelMembershipRequest = typeof CancelMembershipRequest.Type;

export const CancelMembershipResponseContent = CancelMembershipRequest;

export type CancelMembershipResponseContent =
  typeof CancelMembershipResponseContent.Type;

export const CloseCaseRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    caseId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(32),
      schemaPattern_3,
    ),
  }),
);

export type CloseCaseRequest = typeof CloseCaseRequest.Type;

export const CreateCaseResponseContent = CloseCaseRequest;

export type CreateCaseResponseContent = typeof CreateCaseResponseContent.Type;

export const CreateCaseCommentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    caseId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(32),
      schemaPattern_3,
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    body: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(12000),
    ),
  }),
);

export type CreateCaseCommentRequest = typeof CreateCaseCommentRequest.Type;

export const CreateCaseCommentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      commentId: Schema_String.check(
        isMinCodePoints(6),
        isMaxCodePoints(6),
        schemaPattern_5,
      ),
    }),
  );

export type CreateCaseCommentResponseContent =
  typeof CreateCaseCommentResponseContent.Type;

export const CreateMembershipResponseContent = CancelMembershipRequest;

export type CreateMembershipResponseContent =
  typeof CreateMembershipResponseContent.Type;

export const GetCaseRequest = CloseCaseRequest;

export type GetCaseRequest = typeof GetCaseRequest.Type;

export const GetCaseAttachmentDownloadUrlRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      caseId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(32),
        schemaPattern_3,
      ),
      attachmentId: Schema_String.check(schemaPattern_7),
    }),
  );

export type GetCaseAttachmentDownloadUrlRequest =
  typeof GetCaseAttachmentDownloadUrlRequest.Type;

export const GetCaseAttachmentDownloadUrlResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      attachmentPresignedUrl: Schema_String.annotate({
        format: "password",
      }).check(schemaPattern_8),
    }),
  );

export type GetCaseAttachmentDownloadUrlResponseContent =
  typeof GetCaseAttachmentDownloadUrlResponseContent.Type;

export const GetCaseAttachmentUploadUrlRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      caseId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(32),
        schemaPattern_3,
      ),
      fileName: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_9,
      ),
      contentLength: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(104857600).annotate({
          expected: "a value less than or equal to 104857600",
        }),
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
    }),
  );

export type GetCaseAttachmentUploadUrlRequest =
  typeof GetCaseAttachmentUploadUrlRequest.Type;

export const GetCaseAttachmentUploadUrlResponseContent =
  GetCaseAttachmentDownloadUrlResponseContent;

export type GetCaseAttachmentUploadUrlResponseContent =
  typeof GetCaseAttachmentUploadUrlResponseContent.Type;

export const GetFindingMetricsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    membershipId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(34),
      schemaPattern,
    ),
    startDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    endDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }),
);

export type GetFindingMetricsRequest = typeof GetFindingMetricsRequest.Type;

export const GetFindingMetricsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      findingsIngestedSecurityHub: Schema_Number.check(Schema_isFinite()),
      findingsIngestedGuardDuty: Schema_Number.check(Schema_isFinite()),
      findingsTriaged: Schema_Number.check(Schema_isFinite()),
      findingsTriagedFalsePositive: Schema_Number.check(Schema_isFinite()),
      totalFindingsInvestigated: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      findingsInvestigated: Schema_Number.check(Schema_isFinite()),
      findingsInvestigatedFalsePositive: Schema_Number.check(Schema_isFinite()),
      findingsEscalated: Schema_Number.check(Schema_isFinite()),
      findingsEscalatedFalsePositive: Schema_Number.check(Schema_isFinite()),
      findingsTruePositive: Schema_Number.check(Schema_isFinite()),
      findingsTriagedInProgress: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      findingsInvestigatedInProgress: Schema_Number.check(Schema_isFinite()),
      findingsEscalatedInProgress: Schema_Number.check(Schema_isFinite()),
      postureFindings: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type GetFindingMetricsResponseContent =
  typeof GetFindingMetricsResponseContent.Type;

export const GetMembershipRequest = CancelMembershipRequest;

export type GetMembershipRequest = typeof GetMembershipRequest.Type;

export const ListCaseEditsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(2000))),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 25 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
    ),
    caseId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(32),
      schemaPattern_3,
    ),
  }),
);

export type ListCaseEditsRequest = typeof ListCaseEditsRequest.Type;

export const ListCasesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(2000))),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 25 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
    ),
  }),
);

export type ListCasesRequest = typeof ListCasesRequest.Type;

export const ListCommentsRequest = ListCaseEditsRequest;

export type ListCommentsRequest = typeof ListCommentsRequest.Type;

export const ListInvestigationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(2000))),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 20 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
    ),
    caseId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(32),
      schemaPattern_3,
    ),
  }),
);

export type ListInvestigationsRequest = typeof ListInvestigationsRequest.Type;

export const ListMembershipsRequest = ListCasesRequest;

export type ListMembershipsRequest = typeof ListMembershipsRequest.Type;

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(1010),
      schemaPattern_11,
    ),
  }),
);

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(1010),
      schemaPattern_11,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const UpdateCaseCommentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    caseId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(32),
      schemaPattern_3,
    ),
    commentId: Schema_String.check(
      isMinCodePoints(6),
      isMaxCodePoints(6),
      schemaPattern_5,
    ),
    body: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(12000),
    ),
  }),
);

export type UpdateCaseCommentRequest = typeof UpdateCaseCommentRequest.Type;

export const UpdateCaseCommentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      commentId: Schema_String.check(
        isMinCodePoints(6),
        isMaxCodePoints(6),
        schemaPattern_5,
      ),
      body: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(12000),
          ),
        ),
      ),
    }),
  );

export type UpdateCaseCommentResponseContent =
  typeof UpdateCaseCommentResponseContent.Type;

export const GetMembershipAccountDetailError = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      accountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern_2,
      ),
      error: Schema_String,
      message: Schema_String,
    }).annotate({ identifier: "GetMembershipAccountDetailError" }),
);

export type GetMembershipAccountDetailError =
  typeof GetMembershipAccountDetailError.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const CaseStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CaseStatus" }),
);

export type CaseStatus = typeof CaseStatus.Type;

export const ResolverType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResolverType" }),
);

export type ResolverType = typeof ResolverType.Type;

export const EngagementType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EngagementType" }),
);

export type EngagementType = typeof EngagementType.Type;

export const Watcher = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    email: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(6),
      isMaxCodePoints(254),
      schemaPattern_13,
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(50),
        ),
      ),
    ),
    jobTitle: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(50),
        ),
      ),
    ),
  }).annotate({ identifier: "Watcher" }),
);

export type Watcher = typeof Watcher.Type;

export const ThreatActorIp = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ipAddress: Schema_String.annotate({ format: "password" }).check(
      schemaPattern_14,
    ),
    userAgent: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      ),
    ),
  }).annotate({ identifier: "ThreatActorIp" }),
);

export type ThreatActorIp = typeof ThreatActorIp.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
  ).check(
    isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const PendingAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PendingAction" }),
);

export type PendingAction = typeof PendingAction.Type;

export const ClosureCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ClosureCode" }),
);

export type ClosureCode = typeof ClosureCode.Type;

export const CaseMetadataEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    value: Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
  }).annotate({ identifier: "CaseMetadataEntry" }),
);

export type CaseMetadataEntry = typeof CaseMetadataEntry.Type;

export const AwsRegion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AwsRegion" }),
);

export type AwsRegion = typeof AwsRegion.Type;

export const MembershipStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MembershipStatus" }),
);

export type MembershipStatus = typeof MembershipStatus.Type;

export const CustomerType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CustomerType" }),
);

export type CustomerType = typeof CustomerType.Type;

export const MembershipAccountsConfigurations =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      coverEntireOrganization: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      organizationalUnits: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_16)).check(
            isUnique().annotate({ expected: "an array with unique items" }),
          ),
        ),
      ),
    }).annotate({ identifier: "MembershipAccountsConfigurations" }),
  );

export type MembershipAccountsConfigurations =
  typeof MembershipAccountsConfigurations.Type;

export const CaseEditItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    eventTimestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    principal: optionalKey(optionalRestJsonMember(Schema_String)),
    action: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ),
    ),
    message: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(10), isMaxCodePoints(4096)),
      ),
    ),
  }).annotate({ identifier: "CaseEditItem" }),
);

export type CaseEditItem = typeof CaseEditItem.Type;

export const ListCommentsItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    commentId: Schema_String.check(
      isMinCodePoints(6),
      isMaxCodePoints(6),
      schemaPattern_5,
    ),
    createdDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastUpdatedDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    creator: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_15)),
    ),
    lastUpdatedBy: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_15)),
    ),
    body: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(12000),
        ),
      ),
    ),
  }).annotate({ identifier: "ListCommentsItem" }),
);

export type ListCommentsItem = typeof ListCommentsItem.Type;

export const UsefulnessRating = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UsefulnessRating" }),
);

export type UsefulnessRating = typeof UsefulnessRating.Type;

export const SelfManagedCaseStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SelfManagedCaseStatus" }),
);

export type SelfManagedCaseStatus = typeof SelfManagedCaseStatus.Type;

export const MembershipAccountsConfigurationsUpdate =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      coverEntireOrganization: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      organizationalUnitsToAdd: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_16)).check(
            isMinLength(1),
            isMaxLength(5),
            isUnique().annotate({ expected: "an array with unique items" }),
          ),
        ),
      ),
      organizationalUnitsToRemove: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_16)).check(
            isMinLength(1),
            isMaxLength(5),
            isUnique().annotate({ expected: "an array with unique items" }),
          ),
        ),
      ),
    }).annotate({ identifier: "MembershipAccountsConfigurationsUpdate" }),
  );

export type MembershipAccountsConfigurationsUpdate =
  typeof MembershipAccountsConfigurationsUpdate.Type;

export const MembershipAccountRelationshipStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "MembershipAccountRelationshipStatus",
    }),
  );

export type MembershipAccountRelationshipStatus =
  typeof MembershipAccountRelationshipStatus.Type;

export const MembershipAccountRelationshipType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "MembershipAccountRelationshipType" }),
  );

export type MembershipAccountRelationshipType =
  typeof MembershipAccountRelationshipType.Type;

export const CommunicationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CommunicationType" }),
);

export type CommunicationType = typeof CommunicationType.Type;

export const OptInFeatureName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OptInFeatureName" }),
);

export type OptInFeatureName = typeof OptInFeatureName.Type;

export const CaseAttachmentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CaseAttachmentStatus" }),
);

export type CaseAttachmentStatus = typeof CaseAttachmentStatus.Type;

export const ActionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ActionType" }),
);

export type ActionType = typeof ActionType.Type;

export const ExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExecutionStatus" }),
);

export type ExecutionStatus = typeof ExecutionStatus.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    reason: ValidationExceptionReason,
    fieldList: optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const CloseCaseResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    caseStatus: optionalKey(optionalRestJsonMember(CaseStatus)),
    closedDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type CloseCaseResponseContent = typeof CloseCaseResponseContent.Type;

export const UpdateResolverTypeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    caseId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(32),
      schemaPattern_3,
    ),
    resolverType: ResolverType,
  }),
);

export type UpdateResolverTypeRequest = typeof UpdateResolverTypeRequest.Type;

export const UpdateResolverTypeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      caseId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(32),
        schemaPattern_3,
      ),
      caseStatus: optionalKey(optionalRestJsonMember(CaseStatus)),
      resolverType: optionalKey(optionalRestJsonMember(ResolverType)),
    }),
  );

export type UpdateResolverTypeResponseContent =
  typeof UpdateResolverTypeResponseContent.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tags: TagMap,
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(1010),
      schemaPattern_11,
    ),
    tags: TagMap,
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const ListCasesItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    caseId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(32),
      schemaPattern_3,
    ),
    lastUpdatedDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    title: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(300),
        ),
      ),
    ),
    caseArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(80),
          schemaPattern_6,
        ),
      ),
    ),
    engagementType: optionalKey(optionalRestJsonMember(EngagementType)),
    caseStatus: optionalKey(optionalRestJsonMember(CaseStatus)),
    createdDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    closedDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    resolverType: optionalKey(optionalRestJsonMember(ResolverType)),
    pendingAction: optionalKey(optionalRestJsonMember(PendingAction)),
  }).annotate({ identifier: "ListCasesItem" }),
);

export type ListCasesItem = typeof ListCasesItem.Type;

export const ImpactedAwsRegion = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    region: AwsRegion,
  }).annotate({ identifier: "ImpactedAwsRegion" }),
);

export type ImpactedAwsRegion = typeof ImpactedAwsRegion.Type;

export const ListMembershipItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    membershipId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(34),
      schemaPattern,
    ),
    accountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    region: optionalKey(optionalRestJsonMember(AwsRegion)),
    membershipArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(80),
          schemaPattern_10,
        ),
      ),
    ),
    membershipStatus: optionalKey(optionalRestJsonMember(MembershipStatus)),
  }).annotate({ identifier: "ListMembershipItem" }),
);

export type ListMembershipItem = typeof ListMembershipItem.Type;

export const ListCaseEditsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      items: optionalKey(optionalRestJsonMember(Schema_Array(CaseEditItem))),
      total: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type ListCaseEditsResponseContent =
  typeof ListCaseEditsResponseContent.Type;

export const ListCommentsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      items: optionalKey(
        optionalRestJsonMember(Schema_Array(ListCommentsItem)),
      ),
      total: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type ListCommentsResponseContent =
  typeof ListCommentsResponseContent.Type;

export const SendFeedbackRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    caseId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(32),
      schemaPattern_3,
    ),
    resultId: Schema_String.check(schemaPattern_12),
    usefulness: UsefulnessRating,
    comment: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
      ),
    ),
  }),
);

export type SendFeedbackRequest = typeof SendFeedbackRequest.Type;

export const InvestigationFeedback = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    usefulness: optionalKey(optionalRestJsonMember(UsefulnessRating)),
    comment: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
      ),
    ),
    submittedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "InvestigationFeedback" }),
);

export type InvestigationFeedback = typeof InvestigationFeedback.Type;

export const UpdateCaseStatusRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    caseId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(32),
      schemaPattern_3,
    ),
    caseStatus: SelfManagedCaseStatus,
  }),
);

export type UpdateCaseStatusRequest = typeof UpdateCaseStatusRequest.Type;

export const UpdateCaseStatusResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      caseStatus: optionalKey(optionalRestJsonMember(SelfManagedCaseStatus)),
    }),
);

export type UpdateCaseStatusResponseContent =
  typeof UpdateCaseStatusResponseContent.Type;

export const GetMembershipAccountDetailItem = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      accountId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
      relationshipStatus: optionalKey(
        optionalRestJsonMember(MembershipAccountRelationshipStatus),
      ),
      relationshipType: optionalKey(
        optionalRestJsonMember(MembershipAccountRelationshipType),
      ),
    }).annotate({ identifier: "GetMembershipAccountDetailItem" }),
);

export type GetMembershipAccountDetailItem =
  typeof GetMembershipAccountDetailItem.Type;

export const IncidentResponder = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(3),
      isMaxCodePoints(50),
    ),
    jobTitle: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(50),
    ),
    email: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(6),
      isMaxCodePoints(254),
      schemaPattern_13,
    ),
    communicationPreferences: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CommunicationType).check(
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
  }).annotate({ identifier: "IncidentResponder" }),
);

export type IncidentResponder = typeof IncidentResponder.Type;

export const OptInFeature = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    featureName: OptInFeatureName,
    isEnabled: Schema_Boolean,
  }).annotate({ identifier: "OptInFeature" }),
);

export type OptInFeature = typeof OptInFeature.Type;

export const CaseAttachmentAttributes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    attachmentId: Schema_String.check(schemaPattern_7),
    fileName: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_9,
    ),
    attachmentStatus: CaseAttachmentStatus,
    creator: Schema_String.check(schemaPattern_15),
    createdDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "CaseAttachmentAttributes" }),
);

export type CaseAttachmentAttributes = typeof CaseAttachmentAttributes.Type;

export const ListCasesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    items: optionalKey(optionalRestJsonMember(Schema_Array(ListCasesItem))),
    total: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ListCasesResponseContent = typeof ListCasesResponseContent.Type;

export const CreateCaseRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    resolverType: ResolverType,
    title: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(300),
    ),
    description: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(8000),
    ),
    engagementType: EngagementType,
    reportedIncidentStartDate: Schema_Number.annotate({
      format: "double",
    }).check(Schema_isFinite()),
    impactedAccounts: Schema_Array(
      Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern_2,
      ),
    ).check(
      isMinLength(0),
      isMaxLength(200),
      isUnique().annotate({ expected: "an array with unique items" }),
    ),
    watchers: Schema_Array(Watcher).check(
      isMinLength(0),
      isMaxLength(30),
      isUnique().annotate({ expected: "an array with unique items" }),
    ),
    threatActorIpAddresses: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ThreatActorIp)
          .annotate({ default: [] })
          .check(isMinLength(0), isMaxLength(200)),
      ),
    ),
    impactedServices: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(2),
            isMaxCodePoints(50),
            schemaPattern_4,
          ),
        )
          .annotate({ default: [] })
          .check(
            isMinLength(0),
            isMaxLength(600),
            isUnique().annotate({ expected: "an array with unique items" }),
          ),
      ),
    ),
    impactedAwsRegions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ImpactedAwsRegion)
          .annotate({ default: [] })
          .check(
            isMinLength(0),
            isMaxLength(50),
            isUnique().annotate({ expected: "an array with unique items" }),
          ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateCaseRequest = typeof CreateCaseRequest.Type;

export const UpdateCaseRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    caseId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(32),
      schemaPattern_3,
    ),
    title: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(300),
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(8000),
        ),
      ),
    ),
    reportedIncidentStartDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    actualIncidentStartDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    engagementType: optionalKey(optionalRestJsonMember(EngagementType)),
    watchersToAdd: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Watcher).check(
          isMinLength(0),
          isMaxLength(30),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    watchersToDelete: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Watcher).check(
          isMinLength(0),
          isMaxLength(30),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    threatActorIpAddressesToAdd: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ThreatActorIp).check(isMinLength(0), isMaxLength(200)),
      ),
    ),
    threatActorIpAddressesToDelete: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ThreatActorIp).check(isMinLength(0), isMaxLength(200)),
      ),
    ),
    impactedServicesToAdd: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(2),
            isMaxCodePoints(50),
            schemaPattern_4,
          ),
        ).check(
          isMinLength(0),
          isMaxLength(600),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    impactedServicesToDelete: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(2),
            isMaxCodePoints(50),
            schemaPattern_4,
          ),
        ).check(
          isMinLength(0),
          isMaxLength(600),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    impactedAwsRegionsToAdd: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ImpactedAwsRegion).check(
          isMinLength(0),
          isMaxLength(50),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    impactedAwsRegionsToDelete: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ImpactedAwsRegion).check(
          isMinLength(0),
          isMaxLength(50),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    impactedAccountsToAdd: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ).check(
          isMinLength(0),
          isMaxLength(200),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    impactedAccountsToDelete: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ).check(
          isMinLength(0),
          isMaxLength(200),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    caseMetadata: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CaseMetadataEntry).check(
          isMinLength(1),
          isMaxLength(30),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
  }),
);

export type UpdateCaseRequest = typeof UpdateCaseRequest.Type;

export const ListMembershipsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      items: optionalKey(
        optionalRestJsonMember(Schema_Array(ListMembershipItem)),
      ),
    }),
);

export type ListMembershipsResponseContent =
  typeof ListMembershipsResponseContent.Type;

export const InvestigationAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    investigationId: Schema_String.check(schemaPattern_12),
    actionType: ActionType,
    title: Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
    content: Schema_String.check(isMinLength(1), isMaxCodePoints(5000)),
    status: ExecutionStatus,
    lastUpdated: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    feedback: optionalKey(optionalRestJsonMember(InvestigationFeedback)),
  }).annotate({ identifier: "InvestigationAction" }),
);

export type InvestigationAction = typeof InvestigationAction.Type;

export const BatchGetMemberAccountDetailsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: optionalKey(
        optionalRestJsonMember(
          Schema_Array(GetMembershipAccountDetailItem).check(
            isMinLength(0),
            isMaxLength(100),
          ),
        ),
      ),
      errors: optionalKey(
        optionalRestJsonMember(
          Schema_Array(GetMembershipAccountDetailError).check(
            isMinLength(0),
            isMaxLength(100),
          ),
        ),
      ),
    }),
  );

export type BatchGetMemberAccountDetailsResponseContent =
  typeof BatchGetMemberAccountDetailsResponseContent.Type;

export const CreateMembershipRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    membershipName: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(3),
      isMaxCodePoints(50),
    ),
    incidentResponseTeam: Schema_Array(IncidentResponder).check(
      isMinLength(2),
      isMaxLength(10),
      isUnique().annotate({ expected: "an array with unique items" }),
    ),
    optInFeatures: optionalKey(
      optionalRestJsonMember(
        Schema_Array(OptInFeature).check(
          isMinLength(1),
          isMaxLength(2),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    coverEntireOrganization: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: true })),
    ),
  }),
);

export type CreateMembershipRequest = typeof CreateMembershipRequest.Type;

export const GetMembershipResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      membershipId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(34),
        schemaPattern,
      ),
      accountId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
      region: optionalKey(optionalRestJsonMember(AwsRegion)),
      membershipName: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(3),
            isMaxCodePoints(50),
          ),
        ),
      ),
      membershipArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(80),
            schemaPattern_10,
          ),
        ),
      ),
      membershipStatus: optionalKey(optionalRestJsonMember(MembershipStatus)),
      membershipActivationTimestamp: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      membershipDeactivationTimestamp: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      customerType: optionalKey(optionalRestJsonMember(CustomerType)),
      numberOfAccountsCovered: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      incidentResponseTeam: optionalKey(
        optionalRestJsonMember(
          Schema_Array(IncidentResponder).check(
            isMinLength(2),
            isMaxLength(10),
            isUnique().annotate({ expected: "an array with unique items" }),
          ),
        ),
      ),
      optInFeatures: optionalKey(
        optionalRestJsonMember(
          Schema_Array(OptInFeature).check(
            isMinLength(1),
            isMaxLength(2),
            isUnique().annotate({ expected: "an array with unique items" }),
          ),
        ),
      ),
      membershipAccountsConfigurations: optionalKey(
        optionalRestJsonMember(MembershipAccountsConfigurations),
      ),
    }),
);

export type GetMembershipResponseContent =
  typeof GetMembershipResponseContent.Type;

export const UpdateMembershipRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    membershipId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(34),
      schemaPattern,
    ),
    membershipName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(3),
          isMaxCodePoints(50),
        ),
      ),
    ),
    incidentResponseTeam: optionalKey(
      optionalRestJsonMember(
        Schema_Array(IncidentResponder).check(
          isMinLength(2),
          isMaxLength(10),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    optInFeatures: optionalKey(
      optionalRestJsonMember(
        Schema_Array(OptInFeature).check(
          isMinLength(1),
          isMaxLength(2),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    membershipAccountsConfigurationsUpdate: optionalKey(
      optionalRestJsonMember(MembershipAccountsConfigurationsUpdate),
    ),
    undoMembershipCancellation: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }),
);

export type UpdateMembershipRequest = typeof UpdateMembershipRequest.Type;

export const GetCaseResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    title: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(300),
        ),
      ),
    ),
    caseArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(80),
          schemaPattern_6,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(8000),
        ),
      ),
    ),
    caseStatus: optionalKey(optionalRestJsonMember(CaseStatus)),
    engagementType: optionalKey(optionalRestJsonMember(EngagementType)),
    reportedIncidentStartDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    actualIncidentStartDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    impactedAwsRegions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ImpactedAwsRegion).check(
          isMinLength(0),
          isMaxLength(50),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    threatActorIpAddresses: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ThreatActorIp).check(isMinLength(0), isMaxLength(200)),
      ),
    ),
    pendingAction: optionalKey(optionalRestJsonMember(PendingAction)),
    impactedAccounts: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ).check(
          isMinLength(0),
          isMaxLength(200),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    watchers: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Watcher).check(
          isMinLength(0),
          isMaxLength(30),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    createdDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastUpdatedDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    closureCode: optionalKey(optionalRestJsonMember(ClosureCode)),
    resolverType: optionalKey(optionalRestJsonMember(ResolverType)),
    impactedServices: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(2),
            isMaxCodePoints(50),
            schemaPattern_4,
          ),
        ).check(
          isMinLength(0),
          isMaxLength(600),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    caseAttachments: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CaseAttachmentAttributes).check(
          isMinLength(0),
          isMaxLength(50),
        ),
      ),
    ),
    closedDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    caseMetadata: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CaseMetadataEntry).check(
          isMinLength(1),
          isMaxLength(30),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
  }),
);

export type GetCaseResponseContent = typeof GetCaseResponseContent.Type;

export const ListInvestigationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      investigationActions: Schema_Array(InvestigationAction),
    }),
  );

export type ListInvestigationsResponseContent =
  typeof ListInvestigationsResponseContent.Type;
