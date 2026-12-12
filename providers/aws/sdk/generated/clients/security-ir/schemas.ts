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
  isMaxProperties as Schema_isMaxProperties,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  isUnique as Schema_isUnique,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^m-[a-z0-9]{10,32}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d{10,32}", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9 -.():]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d{6}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:security-ir:\\w+?-\\w+?-\\d+:[0-9]{12}:case\\/[0-9]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[0-9a-fA-F]{8}\\b-[0-9a-fA-F]{4}\\b-[0-9a-fA-F]{4}\\b-[0-9a-fA-F]{4}\\b-[0-9a-fA-F]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^https?:\\/\\/(?:www.)?[a-zA-Z0-9@:._+~#=-]{2,256}\\.[a-z]{2,6}\\b(?:[-a-zA-Z0-9@:%_+.~#?&/=]{0,2048})$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9._-]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:security-ir:\\w+?-\\w+?-\\d+:[0-9]{12}:membership\\/m-[a-z0-9]{10,32}$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:security-ir:\\w+?-\\w+?-\\d+:[0-9]{12}:(membership\\/m-[a-z0-9]{10,32}|case\\/[0-9]{10})$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^inv-[a-z0-9]{10,32}$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\\.[a-zA-Z0-9-]+)*$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(?:(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?))|(?:(?:[A-F0-9]{1,4}:){7}[A-F0-9]{1,4})|(?:(?:[A-F0-9]{1,4}:){6}(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?))$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "((^AWS Responder)|(^\\d{12}$)|(^arn:([^:]*aws[^:]*):(?:(?:iam)::\\d{12}:(?:user|role|group|root)(?:(?:\\/[^/]+)+)?|(?:sts)::\\d{12}:assumed-role\\/[^/]+\\/[^/]+)$)|(^security-ir.amazonaws.com))",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$", "u"),
  ),
);

export const BatchGetMemberAccountDetailsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      membershipId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(34),
        schemaPattern,
      ),
      accountIds: Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(100)),
    }),
  );

export type BatchGetMemberAccountDetailsRequest =
  typeof BatchGetMemberAccountDetailsRequest.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    resourceId: Schema_String,
    resourceType: Schema_String,
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    retryAfterSeconds: Schema_optionalKey(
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
    Schema_Struct({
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
  Schema_Struct({
    message: Schema_String,
    serviceCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    quotaCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    retryAfterSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const CancelMembershipRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    membershipId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(34),
      schemaPattern,
    ),
  }),
);

export type CancelMembershipRequest = typeof CancelMembershipRequest.Type;

export const CancelMembershipResponseContent = CancelMembershipRequest;

export type CancelMembershipResponseContent =
  typeof CancelMembershipResponseContent.Type;

export const CloseCaseRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    caseId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(32),
      schemaPattern_3,
    ),
  }),
);

export type CloseCaseRequest = typeof CloseCaseRequest.Type;

export const CreateCaseResponseContent = CloseCaseRequest;

export type CreateCaseResponseContent = typeof CreateCaseResponseContent.Type;

export const CreateCaseCommentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    caseId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(32),
      schemaPattern_3,
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    body: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(12000),
    ),
  }),
);

export type CreateCaseCommentRequest = typeof CreateCaseCommentRequest.Type;

export const CreateCaseCommentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      commentId: Schema_String.check(
        Schema_isMinCodePoints(6),
        Schema_isMaxCodePoints(6),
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
    Schema_Struct({
      caseId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(32),
        schemaPattern_3,
      ),
      attachmentId: Schema_String.check(schemaPattern_7),
    }),
  );

export type GetCaseAttachmentDownloadUrlRequest =
  typeof GetCaseAttachmentDownloadUrlRequest.Type;

export const GetCaseAttachmentDownloadUrlResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      attachmentPresignedUrl: Schema_String.annotate({
        format: "password",
      }).check(schemaPattern_8),
    }),
  );

export type GetCaseAttachmentDownloadUrlResponseContent =
  typeof GetCaseAttachmentDownloadUrlResponseContent.Type;

export const GetCaseAttachmentUploadUrlRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      caseId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(32),
        schemaPattern_3,
      ),
      fileName: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_9,
      ),
      contentLength: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(104857600).annotate({
          expected: "a value less than or equal to 104857600",
        }),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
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
  Schema_Struct({
    membershipId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(34),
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
    Schema_Struct({
      findingsIngestedSecurityHub: Schema_Number.check(Schema_isFinite()),
      findingsIngestedGuardDuty: Schema_Number.check(Schema_isFinite()),
      findingsTriaged: Schema_Number.check(Schema_isFinite()),
      findingsTriagedFalsePositive: Schema_Number.check(Schema_isFinite()),
      findingsInvestigated: Schema_Number.check(Schema_isFinite()),
      findingsInvestigatedFalsePositive: Schema_Number.check(Schema_isFinite()),
      findingsEscalated: Schema_Number.check(Schema_isFinite()),
      findingsEscalatedFalsePositive: Schema_Number.check(Schema_isFinite()),
      findingsTruePositive: Schema_Number.check(Schema_isFinite()),
      findingsInvestigatedInProgress: Schema_Number.check(Schema_isFinite()),
      findingsEscalatedInProgress: Schema_Number.check(Schema_isFinite()),
    }),
  );

export type GetFindingMetricsResponseContent =
  typeof GetFindingMetricsResponseContent.Type;

export const GetMembershipRequest = CancelMembershipRequest;

export type GetMembershipRequest = typeof GetMembershipRequest.Type;

export const ListCaseEditsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(2000))),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 25 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
    ),
    caseId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(32),
      schemaPattern_3,
    ),
  }),
);

export type ListCaseEditsRequest = typeof ListCaseEditsRequest.Type;

export const ListCasesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(2000))),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 25 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(25).annotate({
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
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(2000))),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 20 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
    ),
    caseId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(32),
      schemaPattern_3,
    ),
  }),
);

export type ListInvestigationsRequest = typeof ListInvestigationsRequest.Type;

export const ListMembershipsRequest = ListCasesRequest;

export type ListMembershipsRequest = typeof ListMembershipsRequest.Type;

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(1010),
      schemaPattern_11,
    ),
  }),
);

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(1010),
      schemaPattern_11,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const UpdateCaseCommentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    caseId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(32),
      schemaPattern_3,
    ),
    commentId: Schema_String.check(
      Schema_isMinCodePoints(6),
      Schema_isMaxCodePoints(6),
      schemaPattern_5,
    ),
    body: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(12000),
    ),
  }),
);

export type UpdateCaseCommentRequest = typeof UpdateCaseCommentRequest.Type;

export const UpdateCaseCommentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      commentId: Schema_String.check(
        Schema_isMinCodePoints(6),
        Schema_isMaxCodePoints(6),
        schemaPattern_5,
      ),
      body: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(12000),
          ),
        ),
      ),
    }),
  );

export type UpdateCaseCommentResponseContent =
  typeof UpdateCaseCommentResponseContent.Type;

export const GetMembershipAccountDetailError = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      accountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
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
  Schema_Struct({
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
  Schema_Struct({
    email: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(6),
      Schema_isMaxCodePoints(254),
      schemaPattern_13,
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(50),
        ),
      ),
    ),
    jobTitle: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(50),
        ),
      ),
    ),
  }).annotate({ identifier: "Watcher" }),
);

export type Watcher = typeof Watcher.Type;

export const ThreatActorIp = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ipAddress: Schema_String.annotate({ format: "password" }).check(
      schemaPattern_14,
    ),
    userAgent: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(500)),
      ),
    ),
  }).annotate({ identifier: "ThreatActorIp" }),
);

export type ThreatActorIp = typeof ThreatActorIp.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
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
  Schema_Struct({
    key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(500),
    ),
    value: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2000),
    ),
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
    Schema_Struct({
      coverEntireOrganization: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      organizationalUnits: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_16)).check(
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "MembershipAccountsConfigurations" }),
  );

export type MembershipAccountsConfigurations =
  typeof MembershipAccountsConfigurations.Type;

export const CaseEditItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eventTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    principal: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    action: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
    message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
  }).annotate({ identifier: "CaseEditItem" }),
);

export type CaseEditItem = typeof CaseEditItem.Type;

export const ListCommentsItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    commentId: Schema_String.check(
      Schema_isMinCodePoints(6),
      Schema_isMaxCodePoints(6),
      schemaPattern_5,
    ),
    createdDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastUpdatedDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    creator: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_15)),
    ),
    lastUpdatedBy: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_15)),
    ),
    body: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(12000),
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
    Schema_Struct({
      coverEntireOrganization: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      organizationalUnitsToAdd: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_16)).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(5),
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
        ),
      ),
      organizationalUnitsToRemove: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_16)).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(5),
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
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
  Schema_Struct({
    message: Schema_String,
    reason: ValidationExceptionReason,
    fieldList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const CloseCaseResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    caseStatus: Schema_optionalKey(optionalRestJsonMember(CaseStatus)),
    closedDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type CloseCaseResponseContent = typeof CloseCaseResponseContent.Type;

export const UpdateResolverTypeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    caseId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(32),
      schemaPattern_3,
    ),
    resolverType: ResolverType,
  }),
);

export type UpdateResolverTypeRequest = typeof UpdateResolverTypeRequest.Type;

export const UpdateResolverTypeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      caseId: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(32),
        schemaPattern_3,
      ),
      caseStatus: Schema_optionalKey(optionalRestJsonMember(CaseStatus)),
      resolverType: Schema_optionalKey(optionalRestJsonMember(ResolverType)),
    }),
  );

export type UpdateResolverTypeResponseContent =
  typeof UpdateResolverTypeResponseContent.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: TagMap,
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(1010),
      schemaPattern_11,
    ),
    tags: TagMap,
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const ListCasesItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    caseId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(32),
      schemaPattern_3,
    ),
    lastUpdatedDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    title: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(300),
        ),
      ),
    ),
    caseArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(80),
          schemaPattern_6,
        ),
      ),
    ),
    engagementType: Schema_optionalKey(optionalRestJsonMember(EngagementType)),
    caseStatus: Schema_optionalKey(optionalRestJsonMember(CaseStatus)),
    createdDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    closedDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    resolverType: Schema_optionalKey(optionalRestJsonMember(ResolverType)),
    pendingAction: Schema_optionalKey(optionalRestJsonMember(PendingAction)),
  }).annotate({ identifier: "ListCasesItem" }),
);

export type ListCasesItem = typeof ListCasesItem.Type;

export const ImpactedAwsRegion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    region: AwsRegion,
  }).annotate({ identifier: "ImpactedAwsRegion" }),
);

export type ImpactedAwsRegion = typeof ImpactedAwsRegion.Type;

export const ListMembershipItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    membershipId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(34),
      schemaPattern,
    ),
    accountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    region: Schema_optionalKey(optionalRestJsonMember(AwsRegion)),
    membershipArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(80),
          schemaPattern_10,
        ),
      ),
    ),
    membershipStatus: Schema_optionalKey(
      optionalRestJsonMember(MembershipStatus),
    ),
  }).annotate({ identifier: "ListMembershipItem" }),
);

export type ListMembershipItem = typeof ListMembershipItem.Type;

export const ListCaseEditsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(CaseEditItem)),
      ),
      total: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type ListCaseEditsResponseContent =
  typeof ListCaseEditsResponseContent.Type;

export const ListCommentsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ListCommentsItem)),
      ),
      total: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type ListCommentsResponseContent =
  typeof ListCommentsResponseContent.Type;

export const SendFeedbackRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    caseId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(32),
      schemaPattern_3,
    ),
    resultId: Schema_String.check(schemaPattern_12),
    usefulness: UsefulnessRating,
    comment: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1000),
        ),
      ),
    ),
  }),
);

export type SendFeedbackRequest = typeof SendFeedbackRequest.Type;

export const InvestigationFeedback = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    usefulness: Schema_optionalKey(optionalRestJsonMember(UsefulnessRating)),
    comment: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1000),
        ),
      ),
    ),
    submittedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "InvestigationFeedback" }),
);

export type InvestigationFeedback = typeof InvestigationFeedback.Type;

export const UpdateCaseStatusRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    caseId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(32),
      schemaPattern_3,
    ),
    caseStatus: SelfManagedCaseStatus,
  }),
);

export type UpdateCaseStatusRequest = typeof UpdateCaseStatusRequest.Type;

export const UpdateCaseStatusResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      caseStatus: Schema_optionalKey(
        optionalRestJsonMember(SelfManagedCaseStatus),
      ),
    }),
);

export type UpdateCaseStatusResponseContent =
  typeof UpdateCaseStatusResponseContent.Type;

export const GetMembershipAccountDetailItem = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      accountId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
      relationshipStatus: Schema_optionalKey(
        optionalRestJsonMember(MembershipAccountRelationshipStatus),
      ),
      relationshipType: Schema_optionalKey(
        optionalRestJsonMember(MembershipAccountRelationshipType),
      ),
    }).annotate({ identifier: "GetMembershipAccountDetailItem" }),
);

export type GetMembershipAccountDetailItem =
  typeof GetMembershipAccountDetailItem.Type;

export const IncidentResponder = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(50),
    ),
    jobTitle: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(50),
    ),
    email: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(6),
      Schema_isMaxCodePoints(254),
      schemaPattern_13,
    ),
    communicationPreferences: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(CommunicationType).check(
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "IncidentResponder" }),
);

export type IncidentResponder = typeof IncidentResponder.Type;

export const OptInFeature = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    featureName: OptInFeatureName,
    isEnabled: Schema_Boolean,
  }).annotate({ identifier: "OptInFeature" }),
);

export type OptInFeature = typeof OptInFeature.Type;

export const CaseAttachmentAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    attachmentId: Schema_String.check(schemaPattern_7),
    fileName: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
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
  Schema_Struct({
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    items: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ListCasesItem)),
    ),
    total: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ListCasesResponseContent = typeof ListCasesResponseContent.Type;

export const CreateCaseRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    resolverType: ResolverType,
    title: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(300),
    ),
    description: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(8000),
    ),
    engagementType: EngagementType,
    reportedIncidentStartDate: Schema_Number.annotate({
      format: "double",
    }).check(Schema_isFinite()),
    impactedAccounts: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_2,
      ),
    ).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
    watchers: Schema_Array(Watcher).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(30),
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
    threatActorIpAddresses: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ThreatActorIp)
          .annotate({ default: [] })
          .check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    ),
    impactedServices: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(50),
            schemaPattern_4,
          ),
        )
          .annotate({ default: [] })
          .check(
            Schema_isMinLength(0),
            Schema_isMaxLength(600),
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
      ),
    ),
    impactedAwsRegions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ImpactedAwsRegion)
          .annotate({ default: [] })
          .check(
            Schema_isMinLength(0),
            Schema_isMaxLength(50),
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateCaseRequest = typeof CreateCaseRequest.Type;

export const UpdateCaseRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    caseId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(32),
      schemaPattern_3,
    ),
    title: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(300),
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8000),
        ),
      ),
    ),
    reportedIncidentStartDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    actualIncidentStartDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    engagementType: Schema_optionalKey(optionalRestJsonMember(EngagementType)),
    watchersToAdd: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Watcher).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(30),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    watchersToDelete: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Watcher).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(30),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    threatActorIpAddressesToAdd: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ThreatActorIp).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(200),
        ),
      ),
    ),
    threatActorIpAddressesToDelete: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ThreatActorIp).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(200),
        ),
      ),
    ),
    impactedServicesToAdd: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(50),
            schemaPattern_4,
          ),
        ).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(600),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    impactedServicesToDelete: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(50),
            schemaPattern_4,
          ),
        ).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(600),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    impactedAwsRegionsToAdd: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ImpactedAwsRegion).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    impactedAwsRegionsToDelete: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ImpactedAwsRegion).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    impactedAccountsToAdd: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(200),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    impactedAccountsToDelete: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(200),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    caseMetadata: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(CaseMetadataEntry).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(30),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
  }),
);

export type UpdateCaseRequest = typeof UpdateCaseRequest.Type;

export const ListMembershipsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ListMembershipItem)),
      ),
    }),
);

export type ListMembershipsResponseContent =
  typeof ListMembershipsResponseContent.Type;

export const InvestigationAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    investigationId: Schema_String.check(schemaPattern_12),
    actionType: ActionType,
    title: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(200),
    ),
    content: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(5000),
    ),
    status: ExecutionStatus,
    lastUpdated: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    feedback: Schema_optionalKey(optionalRestJsonMember(InvestigationFeedback)),
  }).annotate({ identifier: "InvestigationAction" }),
);

export type InvestigationAction = typeof InvestigationAction.Type;

export const BatchGetMemberAccountDetailsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(GetMembershipAccountDetailItem).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      errors: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(GetMembershipAccountDetailError).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
    }),
  );

export type BatchGetMemberAccountDetailsResponseContent =
  typeof BatchGetMemberAccountDetailsResponseContent.Type;

export const CreateMembershipRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    membershipName: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(50),
    ),
    incidentResponseTeam: Schema_Array(IncidentResponder).check(
      Schema_isMinLength(2),
      Schema_isMaxLength(10),
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
    optInFeatures: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(OptInFeature).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(2),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    coverEntireOrganization: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: true })),
    ),
  }),
);

export type CreateMembershipRequest = typeof CreateMembershipRequest.Type;

export const GetMembershipResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      membershipId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(34),
        schemaPattern,
      ),
      accountId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
      region: Schema_optionalKey(optionalRestJsonMember(AwsRegion)),
      membershipName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(50),
          ),
        ),
      ),
      membershipArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(80),
            schemaPattern_10,
          ),
        ),
      ),
      membershipStatus: Schema_optionalKey(
        optionalRestJsonMember(MembershipStatus),
      ),
      membershipActivationTimestamp: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      membershipDeactivationTimestamp: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      customerType: Schema_optionalKey(optionalRestJsonMember(CustomerType)),
      numberOfAccountsCovered: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      incidentResponseTeam: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(IncidentResponder).check(
            Schema_isMinLength(2),
            Schema_isMaxLength(10),
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
        ),
      ),
      optInFeatures: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(OptInFeature).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(2),
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
        ),
      ),
      membershipAccountsConfigurations: Schema_optionalKey(
        optionalRestJsonMember(MembershipAccountsConfigurations),
      ),
    }),
);

export type GetMembershipResponseContent =
  typeof GetMembershipResponseContent.Type;

export const UpdateMembershipRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    membershipId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(34),
      schemaPattern,
    ),
    membershipName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(50),
        ),
      ),
    ),
    incidentResponseTeam: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(IncidentResponder).check(
          Schema_isMinLength(2),
          Schema_isMaxLength(10),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    optInFeatures: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(OptInFeature).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(2),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    membershipAccountsConfigurationsUpdate: Schema_optionalKey(
      optionalRestJsonMember(MembershipAccountsConfigurationsUpdate),
    ),
    undoMembershipCancellation: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }),
);

export type UpdateMembershipRequest = typeof UpdateMembershipRequest.Type;

export const GetCaseResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    title: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(300),
        ),
      ),
    ),
    caseArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(80),
          schemaPattern_6,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8000),
        ),
      ),
    ),
    caseStatus: Schema_optionalKey(optionalRestJsonMember(CaseStatus)),
    engagementType: Schema_optionalKey(optionalRestJsonMember(EngagementType)),
    reportedIncidentStartDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    actualIncidentStartDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    impactedAwsRegions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ImpactedAwsRegion).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    threatActorIpAddresses: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ThreatActorIp).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(200),
        ),
      ),
    ),
    pendingAction: Schema_optionalKey(optionalRestJsonMember(PendingAction)),
    impactedAccounts: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(200),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    watchers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Watcher).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(30),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    createdDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastUpdatedDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    closureCode: Schema_optionalKey(optionalRestJsonMember(ClosureCode)),
    resolverType: Schema_optionalKey(optionalRestJsonMember(ResolverType)),
    impactedServices: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(50),
            schemaPattern_4,
          ),
        ).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(600),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    caseAttachments: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(CaseAttachmentAttributes).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
        ),
      ),
    ),
    closedDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    caseMetadata: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(CaseMetadataEntry).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(30),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
  }),
);

export type GetCaseResponseContent = typeof GetCaseResponseContent.Type;

export const ListInvestigationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      investigationActions: Schema_Array(InvestigationAction),
    }),
  );

export type ListInvestigationsResponseContent =
  typeof ListInvestigationsResponseContent.Type;
