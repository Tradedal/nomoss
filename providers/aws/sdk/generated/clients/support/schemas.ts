// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isInt,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMinCodePoints,
  isMinLength,
  isPattern,
  Literal,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-z\\-_]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^https:\\/\\/[a-zA-Z0-9][a-zA-Z0-9.-]*[a-zA-Z0-9]\\.[a-zA-Z]{2,}(\\/.*)?$",
      "u",
    ),
  ),
);

export const AddAttachmentsToSetResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      attachmentSetId: optionalKey(Schema_String),
      expiryTime: optionalKey(Schema_String),
    }),
);

export type AddAttachmentsToSetResponse =
  typeof AddAttachmentsToSetResponse.Type;

export const AttachmentLimitExceeded = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(Schema_String),
  }),
);

export type AttachmentLimitExceeded = typeof AttachmentLimitExceeded.Type;

export const AttachmentSetExpired = AttachmentLimitExceeded;

export type AttachmentSetExpired = typeof AttachmentSetExpired.Type;

export const AttachmentSetIdNotFound = AttachmentLimitExceeded;

export type AttachmentSetIdNotFound = typeof AttachmentSetIdNotFound.Type;

export const AttachmentSetSizeLimitExceeded = AttachmentLimitExceeded;

export type AttachmentSetSizeLimitExceeded =
  typeof AttachmentSetSizeLimitExceeded.Type;

export const DryRunOperationException = AttachmentLimitExceeded;

export type DryRunOperationException = typeof DryRunOperationException.Type;

export const InternalServerError = AttachmentLimitExceeded;

export type InternalServerError = typeof InternalServerError.Type;

export const AddCommunicationToCaseResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      result: optionalKey(Schema_Boolean.annotate({ default: false })),
    }),
);

export type AddCommunicationToCaseResponse =
  typeof AddCommunicationToCaseResponse.Type;

export const CaseIdNotFound = AttachmentLimitExceeded;

export type CaseIdNotFound = typeof CaseIdNotFound.Type;

export const UploadIdNotFound = AttachmentLimitExceeded;

export type UploadIdNotFound = typeof UploadIdNotFound.Type;

export const CreateCaseResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    caseId: optionalKey(Schema_String),
  }),
);

export type CreateCaseResponse = typeof CreateCaseResponse.Type;

export const CaseCreationLimitExceeded = AttachmentLimitExceeded;

export type CaseCreationLimitExceeded = typeof CaseCreationLimitExceeded.Type;

export const DescribeAttachmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    attachmentId: Schema_String,
    dryRun: optionalKey(Schema_Boolean),
  }),
);

export type DescribeAttachmentRequest = typeof DescribeAttachmentRequest.Type;

export const AttachmentIdNotFound = AttachmentLimitExceeded;

export type AttachmentIdNotFound = typeof AttachmentIdNotFound.Type;

export const DescribeAttachmentLimitExceeded = AttachmentLimitExceeded;

export type DescribeAttachmentLimitExceeded =
  typeof DescribeAttachmentLimitExceeded.Type;

export const DescribeCasesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    caseIdList: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(100)),
    ),
    displayId: optionalKey(Schema_String),
    afterTime: optionalKey(Schema_String),
    beforeTime: optionalKey(Schema_String),
    includeResolvedCases: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    nextToken: optionalKey(Schema_String),
    maxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(10).annotate({
          expected: "a value greater than or equal to 10",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    language: optionalKey(Schema_String),
    includeCommunications: optionalKey(Schema_Boolean),
    dryRun: optionalKey(Schema_Boolean),
  }),
);

export type DescribeCasesRequest = typeof DescribeCasesRequest.Type;

export const DescribeCommunicationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      caseId: Schema_String,
      beforeTime: optionalKey(Schema_String),
      afterTime: optionalKey(Schema_String),
      nextToken: optionalKey(Schema_String),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(10).annotate({
            expected: "a value greater than or equal to 10",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      dryRun: optionalKey(Schema_Boolean),
    }),
);

export type DescribeCommunicationsRequest =
  typeof DescribeCommunicationsRequest.Type;

export const DescribeSeverityLevelsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      language: optionalKey(Schema_String),
      dryRun: optionalKey(Schema_Boolean),
    }),
);

export type DescribeSeverityLevelsRequest =
  typeof DescribeSeverityLevelsRequest.Type;

export const DescribeTrustedAdvisorCheckRefreshStatusesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      checkIds: Schema_Array(Schema_String),
    }),
  );

export type DescribeTrustedAdvisorCheckRefreshStatusesRequest =
  typeof DescribeTrustedAdvisorCheckRefreshStatusesRequest.Type;

export const DescribeTrustedAdvisorCheckResultRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      checkId: Schema_String,
      language: optionalKey(Schema_String),
    }),
  );

export type DescribeTrustedAdvisorCheckResultRequest =
  typeof DescribeTrustedAdvisorCheckResultRequest.Type;

export const DescribeTrustedAdvisorCheckSummariesRequest =
  DescribeTrustedAdvisorCheckRefreshStatusesRequest;

export type DescribeTrustedAdvisorCheckSummariesRequest =
  typeof DescribeTrustedAdvisorCheckSummariesRequest.Type;

export const DescribeTrustedAdvisorChecksRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      language: Schema_String,
    }),
  );

export type DescribeTrustedAdvisorChecksRequest =
  typeof DescribeTrustedAdvisorChecksRequest.Type;

export const GetAttachmentDownloadLinkRequest = DescribeAttachmentRequest;

export type GetAttachmentDownloadLinkRequest =
  typeof GetAttachmentDownloadLinkRequest.Type;

export const RefreshTrustedAdvisorCheckRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      checkId: Schema_String,
    }),
  );

export type RefreshTrustedAdvisorCheckRequest =
  typeof RefreshTrustedAdvisorCheckRequest.Type;

export const ResolveCaseRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    caseId: optionalKey(Schema_String),
    dryRun: optionalKey(Schema_Boolean),
  }),
);

export type ResolveCaseRequest = typeof ResolveCaseRequest.Type;

export const ResolveCaseResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    initialCaseStatus: optionalKey(Schema_String),
    finalCaseStatus: optionalKey(Schema_String),
  }),
);

export type ResolveCaseResponse = typeof ResolveCaseResponse.Type;

export const Attachment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fileName: optionalKey(Schema_String),
    data: optionalKey(Schema_String),
  }).annotate({ identifier: "Attachment" }),
);

export type Attachment = typeof Attachment.Type;

export const CommunicationBody = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(8000).annotate({ identifier: "CommunicationBody" }),
  ),
);

export type CommunicationBody = typeof CommunicationBody.Type;

export const UploadId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({ identifier: "UploadId" }),
  ),
);

export type UploadId = typeof UploadId.Type;

export const UploadStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("attachment-ready"),
    Literal("attachment-not-ready"),
    Literal("failed"),
  ]).annotate({ identifier: "UploadStatus" }),
);

export type UploadStatus = typeof UploadStatus.Type;

export const ServiceCode2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern.annotate({ identifier: "ServiceCode2" })),
);

export type ServiceCode2 = typeof ServiceCode2.Type;

export const UploadProgress = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    totalParts: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    completedPartsCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "UploadProgress" }),
);

export type UploadProgress = typeof UploadProgress.Type;

export const ValidatedLanguageAvailability = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(100).annotate({
        identifier: "ValidatedLanguageAvailability",
      }),
    ),
);

export type ValidatedLanguageAvailability =
  typeof ValidatedLanguageAvailability.Type;

export const ThrottlingReason = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    reason: optionalKey(Schema_String),
    resource: optionalKey(Schema_String),
  }).annotate({ identifier: "ThrottlingReason" }),
);

export type ThrottlingReason = typeof ThrottlingReason.Type;

export const SeverityLevel = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    code: optionalKey(Schema_String),
    name: optionalKey(Schema_String),
  }).annotate({ identifier: "SeverityLevel" }),
);

export type SeverityLevel = typeof SeverityLevel.Type;

export const ValidatedIssueTypeString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(9),
    isMaxCodePoints(22).annotate({ identifier: "ValidatedIssueTypeString" }),
  ),
);

export type ValidatedIssueTypeString = typeof ValidatedIssueTypeString.Type;

export const ValidatedServiceCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(100).annotate({ identifier: "ValidatedServiceCode" }),
  ),
);

export type ValidatedServiceCode = typeof ValidatedServiceCode.Type;

export const ValidatedCategoryCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(100).annotate({ identifier: "ValidatedCategoryCode" }),
  ),
);

export type ValidatedCategoryCode = typeof ValidatedCategoryCode.Type;

export const SupportedLanguage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    code: optionalKey(Schema_String),
    language: optionalKey(Schema_String),
    display: optionalKey(Schema_String),
  }).annotate({ identifier: "SupportedLanguage" }),
);

export type SupportedLanguage = typeof SupportedLanguage.Type;

export const TrustedAdvisorCheckRefreshStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      checkId: Schema_String,
      status: Schema_String,
      millisUntilNextRefreshable: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(isInt()),
    }).annotate({ identifier: "TrustedAdvisorCheckRefreshStatus" }),
  );

export type TrustedAdvisorCheckRefreshStatus =
  typeof TrustedAdvisorCheckRefreshStatus.Type;

export const TrustedAdvisorCheckDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: Schema_String,
      name: Schema_String,
      description: Schema_String,
      category: Schema_String,
      metadata: Schema_Array(Schema_String),
    }).annotate({ identifier: "TrustedAdvisorCheckDescription" }),
);

export type TrustedAdvisorCheckDescription =
  typeof TrustedAdvisorCheckDescription.Type;

export const UploadRange = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    startIndex: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    endIndex: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(2).annotate({
          expected: "a value greater than or equal to 2",
        }),
      ),
    ),
  }).annotate({ identifier: "UploadRange" }),
);

export type UploadRange = typeof UploadRange.Type;

export const ETag = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "ETag" }),
  ),
);

export type ETag = typeof ETag.Type;

export const ValidatedCommunicationBody = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(8000).annotate({
      identifier: "ValidatedCommunicationBody",
    }),
  ),
);

export type ValidatedCommunicationBody = typeof ValidatedCommunicationBody.Type;

export const AttachmentDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    attachmentId: optionalKey(Schema_String),
    fileName: optionalKey(Schema_String),
  }).annotate({ identifier: "AttachmentDetails" }),
);

export type AttachmentDetails = typeof AttachmentDetails.Type;

export const SupportedHour = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    startTime: optionalKey(Schema_String),
    endTime: optionalKey(Schema_String),
  }).annotate({ identifier: "SupportedHour" }),
);

export type SupportedHour = typeof SupportedHour.Type;

export const Category = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    code: optionalKey(Schema_String),
    name: optionalKey(Schema_String),
  }).annotate({ identifier: "Category" }),
);

export type Category = typeof Category.Type;

export const TrustedAdvisorResourcesSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      resourcesProcessed: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(isInt()),
      resourcesFlagged: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(isInt()),
      resourcesIgnored: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(isInt()),
      resourcesSuppressed: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(isInt()),
    }).annotate({ identifier: "TrustedAdvisorResourcesSummary" }),
);

export type TrustedAdvisorResourcesSummary =
  typeof TrustedAdvisorResourcesSummary.Type;

export const TrustedAdvisorResourceDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      status: Schema_String,
      region: optionalKey(Schema_String),
      resourceId: Schema_String,
      isSuppressed: optionalKey(Schema_Boolean.annotate({ default: false })),
      metadata: Schema_Array(Schema_String),
    }).annotate({ identifier: "TrustedAdvisorResourceDetail" }),
);

export type TrustedAdvisorResourceDetail =
  typeof TrustedAdvisorResourceDetail.Type;

export const HttpsUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(8),
    schemaPattern_2.annotate({ identifier: "HttpsUrl" }),
  ),
);

export type HttpsUrl = typeof HttpsUrl.Type;

export const ValidatedDateTime = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(8),
    isMaxCodePoints(30).annotate({ identifier: "ValidatedDateTime" }),
  ),
);

export type ValidatedDateTime = typeof ValidatedDateTime.Type;

export const TrustedAdvisorCostOptimizingSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      estimatedMonthlySavings: Schema_Number.annotate({
        format: "double",
        default: 0,
      }).check(Schema_isFinite()),
      estimatedPercentMonthlySavings: Schema_Number.annotate({
        format: "double",
        default: 0,
      }).check(Schema_isFinite()),
    }).annotate({ identifier: "TrustedAdvisorCostOptimizingSummary" }),
  );

export type TrustedAdvisorCostOptimizingSummary =
  typeof TrustedAdvisorCostOptimizingSummary.Type;

export const AddAttachmentsToSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    attachmentSetId: optionalKey(Schema_String),
    attachments: Schema_Array(Attachment),
    dryRun: optionalKey(Schema_Boolean),
  }),
);

export type AddAttachmentsToSetRequest = typeof AddAttachmentsToSetRequest.Type;

export const DescribeAttachmentResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    attachment: optionalKey(Attachment),
  }),
);

export type DescribeAttachmentResponse = typeof DescribeAttachmentResponse.Type;

export const AddCommunicationToCaseRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      caseId: optionalKey(Schema_String),
      communicationBody: CommunicationBody,
      ccEmailAddresses: optionalKey(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(10)),
      ),
      attachmentSetId: optionalKey(Schema_String),
      uploadIds: optionalKey(
        Schema_Array(UploadId).check(isMinLength(0), isMaxLength(10)),
      ),
      dryRun: optionalKey(Schema_Boolean),
    }),
);

export type AddCommunicationToCaseRequest =
  typeof AddCommunicationToCaseRequest.Type;

export const DescribeAttachmentUploadStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      uploadId: UploadId,
      dryRun: optionalKey(Schema_Boolean),
    }),
  );

export type DescribeAttachmentUploadStatusRequest =
  typeof DescribeAttachmentUploadStatusRequest.Type;

export const CompleteAttachmentUploadResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      uploadStatus: UploadStatus,
    }),
  );

export type CompleteAttachmentUploadResponse =
  typeof CompleteAttachmentUploadResponse.Type;

export const CreateCaseRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    subject: Schema_String,
    serviceCode: optionalKey(ServiceCode2),
    severityCode: optionalKey(Schema_String),
    categoryCode: optionalKey(Schema_String),
    communicationBody: CommunicationBody,
    ccEmailAddresses: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(10)),
    ),
    language: optionalKey(Schema_String),
    issueType: optionalKey(Schema_String),
    attachmentSetId: optionalKey(Schema_String),
    uploadIds: optionalKey(
      Schema_Array(UploadId).check(isMinLength(0), isMaxLength(10)),
    ),
    dryRun: optionalKey(Schema_Boolean),
  }),
);

export type CreateCaseRequest = typeof CreateCaseRequest.Type;

export const DescribeCreateCaseOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      issueType: Schema_String,
      serviceCode: ServiceCode2,
      language: Schema_String,
      categoryCode: Schema_String,
      dryRun: optionalKey(Schema_Boolean),
    }),
  );

export type DescribeCreateCaseOptionsRequest =
  typeof DescribeCreateCaseOptionsRequest.Type;

export const DescribeServicesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceCodeList: optionalKey(
      Schema_Array(ServiceCode2).check(isMinLength(0), isMaxLength(100)),
    ),
    language: optionalKey(Schema_String),
    dryRun: optionalKey(Schema_Boolean),
  }),
);

export type DescribeServicesRequest = typeof DescribeServicesRequest.Type;

export const DescribeAttachmentUploadStatusResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      uploadStatus: UploadStatus,
      fileName: Schema_String,
      uploadProgress: optionalKey(UploadProgress),
    }),
  );

export type DescribeAttachmentUploadStatusResponse =
  typeof DescribeAttachmentUploadStatusResponse.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(Schema_String),
    throttlingReasons: optionalKey(Schema_Array(ThrottlingReason)),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const DescribeSeverityLevelsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      severityLevels: optionalKey(Schema_Array(SeverityLevel)),
    }),
);

export type DescribeSeverityLevelsResponse =
  typeof DescribeSeverityLevelsResponse.Type;

export const DescribeSupportedLanguagesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      issueType: ValidatedIssueTypeString,
      serviceCode: ValidatedServiceCode,
      categoryCode: ValidatedCategoryCode,
      dryRun: optionalKey(Schema_Boolean),
    }),
  );

export type DescribeSupportedLanguagesRequest =
  typeof DescribeSupportedLanguagesRequest.Type;

export const DescribeSupportedLanguagesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      supportedLanguages: optionalKey(
        Schema_Array(SupportedLanguage).check(isMinLength(0), isMaxLength(100)),
      ),
    }),
  );

export type DescribeSupportedLanguagesResponse =
  typeof DescribeSupportedLanguagesResponse.Type;

export const DescribeTrustedAdvisorCheckRefreshStatusesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      statuses: Schema_Array(TrustedAdvisorCheckRefreshStatus),
    }),
  );

export type DescribeTrustedAdvisorCheckRefreshStatusesResponse =
  typeof DescribeTrustedAdvisorCheckRefreshStatusesResponse.Type;

export const RefreshTrustedAdvisorCheckResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      status: TrustedAdvisorCheckRefreshStatus,
    }),
  );

export type RefreshTrustedAdvisorCheckResponse =
  typeof RefreshTrustedAdvisorCheckResponse.Type;

export const DescribeTrustedAdvisorChecksResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      checks: Schema_Array(TrustedAdvisorCheckDescription),
    }),
  );

export type DescribeTrustedAdvisorChecksResponse =
  typeof DescribeTrustedAdvisorChecksResponse.Type;

export const GetAttachmentUploadLinksRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      fileName: Schema_String,
      fileSizeBytes: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(157286400).annotate({
            expected: "a value less than or equal to 157286400",
          }),
        ),
      ),
      uploadId: optionalKey(UploadId),
      uploadRange: optionalKey(UploadRange),
      dryRun: optionalKey(Schema_Boolean),
    }),
);

export type GetAttachmentUploadLinksRequest =
  typeof GetAttachmentUploadLinksRequest.Type;

export const CompletedUpload = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    partIndex: Schema_Number.annotate({ format: "int32" }).check(isInt()),
    eTag: ETag,
  }).annotate({ identifier: "CompletedUpload" }),
);

export type CompletedUpload = typeof CompletedUpload.Type;

export const Communication = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    caseId: optionalKey(Schema_String),
    body: optionalKey(ValidatedCommunicationBody),
    submittedBy: optionalKey(Schema_String),
    timeCreated: optionalKey(Schema_String),
    attachments: optionalKey(Schema_Array(AttachmentDetails)),
    attachmentSet: optionalKey(Schema_Array(AttachmentDetails)),
  }).annotate({ identifier: "Communication" }),
);

export type Communication = typeof Communication.Type;

export const Service = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    code: optionalKey(Schema_String),
    name: optionalKey(Schema_String),
    categories: optionalKey(Schema_Array(Category)),
  }).annotate({ identifier: "Service" }),
);

export type Service = typeof Service.Type;

export const DownloadUrl = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    url: HttpsUrl,
    expiryDate: ValidatedDateTime,
  }).annotate({ identifier: "DownloadUrl" }),
);

export type DownloadUrl = typeof DownloadUrl.Type;

export const UploadUrl = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    url: HttpsUrl,
    partIndex: Schema_Number.annotate({ format: "int32", default: 0 }).check(
      isInt(),
    ),
    expiryDate: ValidatedDateTime,
  }).annotate({ identifier: "UploadUrl" }),
);

export type UploadUrl = typeof UploadUrl.Type;

export const DateInterval = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    startDateTime: optionalKey(ValidatedDateTime),
    endDateTime: optionalKey(ValidatedDateTime),
  }).annotate({ identifier: "DateInterval" }),
);

export type DateInterval = typeof DateInterval.Type;

export const TrustedAdvisorCategorySpecificSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      costOptimizing: optionalKey(TrustedAdvisorCostOptimizingSummary),
    }).annotate({ identifier: "TrustedAdvisorCategorySpecificSummary" }),
  );

export type TrustedAdvisorCategorySpecificSummary =
  typeof TrustedAdvisorCategorySpecificSummary.Type;

export const CompleteAttachmentUploadRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      uploadId: UploadId,
      completedUploads: Schema_Array(CompletedUpload),
      dryRun: optionalKey(Schema_Boolean),
    }),
);

export type CompleteAttachmentUploadRequest =
  typeof CompleteAttachmentUploadRequest.Type;

export const DescribeCommunicationsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      communications: optionalKey(Schema_Array(Communication)),
      nextToken: optionalKey(Schema_String),
    }),
);

export type DescribeCommunicationsResponse =
  typeof DescribeCommunicationsResponse.Type;

export const RecentCaseCommunications = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    communications: optionalKey(Schema_Array(Communication)),
    nextToken: optionalKey(Schema_String),
  }).annotate({ identifier: "RecentCaseCommunications" }),
);

export type RecentCaseCommunications = typeof RecentCaseCommunications.Type;

export const DescribeServicesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    services: optionalKey(Schema_Array(Service)),
  }),
);

export type DescribeServicesResponse = typeof DescribeServicesResponse.Type;

export const GetAttachmentDownloadLinkResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      fileName: Schema_String,
      downloadUrl: DownloadUrl,
    }),
  );

export type GetAttachmentDownloadLinkResponse =
  typeof GetAttachmentDownloadLinkResponse.Type;

export const GetAttachmentUploadLinksResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      uploadId: UploadId,
      partSizeBytes: Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(104857600).annotate({
          expected: "a value less than or equal to 104857600",
        }),
      ),
      totalParts: Schema_Number.annotate({ format: "int32", default: 0 }).check(
        isInt(),
      ),
      nextIndex: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      uploadUrls: Schema_Array(UploadUrl),
    }),
  );

export type GetAttachmentUploadLinksResponse =
  typeof GetAttachmentUploadLinksResponse.Type;

export const CommunicationTypeOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: optionalKey(Schema_String),
    supportedHours: optionalKey(Schema_Array(SupportedHour)),
    datesWithoutSupport: optionalKey(Schema_Array(DateInterval)),
  }).annotate({ identifier: "CommunicationTypeOptions" }),
);

export type CommunicationTypeOptions = typeof CommunicationTypeOptions.Type;

export const TrustedAdvisorCheckResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    checkId: Schema_String,
    timestamp: Schema_String,
    status: Schema_String,
    resourcesSummary: TrustedAdvisorResourcesSummary,
    categorySpecificSummary: TrustedAdvisorCategorySpecificSummary,
    flaggedResources: Schema_Array(TrustedAdvisorResourceDetail),
  }).annotate({ identifier: "TrustedAdvisorCheckResult" }),
);

export type TrustedAdvisorCheckResult = typeof TrustedAdvisorCheckResult.Type;

export const TrustedAdvisorCheckSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    checkId: Schema_String,
    timestamp: Schema_String,
    status: Schema_String,
    hasFlaggedResources: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    resourcesSummary: TrustedAdvisorResourcesSummary,
    categorySpecificSummary: TrustedAdvisorCategorySpecificSummary,
  }).annotate({ identifier: "TrustedAdvisorCheckSummary" }),
);

export type TrustedAdvisorCheckSummary = typeof TrustedAdvisorCheckSummary.Type;

export const CaseDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    caseId: optionalKey(Schema_String),
    displayId: optionalKey(Schema_String),
    subject: optionalKey(Schema_String),
    status: optionalKey(Schema_String),
    serviceCode: optionalKey(Schema_String),
    categoryCode: optionalKey(Schema_String),
    severityCode: optionalKey(Schema_String),
    submittedBy: optionalKey(Schema_String),
    timeCreated: optionalKey(Schema_String),
    recentCommunications: optionalKey(RecentCaseCommunications),
    ccEmailAddresses: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(10)),
    ),
    language: optionalKey(Schema_String),
  }).annotate({ identifier: "CaseDetails" }),
);

export type CaseDetails = typeof CaseDetails.Type;

export const DescribeCreateCaseOptionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      languageAvailability: optionalKey(ValidatedLanguageAvailability),
      communicationTypes: optionalKey(
        Schema_Array(CommunicationTypeOptions).check(
          isMinLength(1),
          isMaxLength(100),
        ),
      ),
    }),
  );

export type DescribeCreateCaseOptionsResponse =
  typeof DescribeCreateCaseOptionsResponse.Type;

export const DescribeTrustedAdvisorCheckResultResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      result: optionalKey(TrustedAdvisorCheckResult),
    }),
  );

export type DescribeTrustedAdvisorCheckResultResponse =
  typeof DescribeTrustedAdvisorCheckResultResponse.Type;

export const DescribeTrustedAdvisorCheckSummariesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      summaries: Schema_Array(TrustedAdvisorCheckSummary),
    }),
  );

export type DescribeTrustedAdvisorCheckSummariesResponse =
  typeof DescribeTrustedAdvisorCheckSummariesResponse.Type;

export const DescribeCasesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cases: optionalKey(Schema_Array(CaseDetails)),
    nextToken: optionalKey(Schema_String),
  }),
);

export type DescribeCasesResponse = typeof DescribeCasesResponse.Type;
