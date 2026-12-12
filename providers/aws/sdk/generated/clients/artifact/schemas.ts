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
  Never as Schema_Never,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^compliance-inquiry-[a-zA-Z0-9]{16}$", "u"),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^report-[a-zA-Z0-9]{16}$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-\\s]*$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^<>]*$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9\\s.,;:!?'\\-()/@#&+=]+$", "u"),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\s_.:/=+\\-@]*$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^customer-agreement-[a-zA-Z0-9]{16}$", "u"),
  ),
);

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

export const ExportComplianceInquiryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      complianceInquiryId: Schema_String.check(schemaPattern_2),
      queryIdentifiers: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_Number.check(Schema_isFinite())),
        ),
      ),
      includeCitations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }),
);

export type ExportComplianceInquiryRequest =
  typeof ExportComplianceInquiryRequest.Type;

export const ResourceNotFoundException = ConflictException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const GetAccountSettingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Never),
);

export type GetAccountSettingsRequest = typeof GetAccountSettingsRequest.Type;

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

export const GetComplianceInquiryMetadataRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      complianceInquiryId: Schema_String.check(schemaPattern_2),
    }),
  );

export type GetComplianceInquiryMetadataRequest =
  typeof GetComplianceInquiryMetadataRequest.Type;

export const GetReportRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    reportId: Schema_String.check(schemaPattern_3),
    reportVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    termToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_4,
    ),
  }),
);

export type GetReportRequest = typeof GetReportRequest.Type;

export const GetReportResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    documentPresignedUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(10240),
        ),
      ),
    ),
  }),
);

export type GetReportResponseContent = typeof GetReportResponseContent.Type;

export const GetReportMetadataRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    reportId: Schema_String.check(schemaPattern_3),
    reportVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
  }),
);

export type GetReportMetadataRequest = typeof GetReportMetadataRequest.Type;

export const GetTermForReportRequest = GetReportMetadataRequest;

export type GetTermForReportRequest = typeof GetTermForReportRequest.Type;

export const GetTermForReportResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      documentPresignedUrl: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(10240),
          ),
        ),
      ),
      termToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetTermForReportResponseContent =
  typeof GetTermForReportResponseContent.Type;

export const ListComplianceInquiriesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(300).annotate({
              expected: "a value less than or equal to 300",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
);

export type ListComplianceInquiriesRequest =
  typeof ListComplianceInquiriesRequest.Type;

export const ListComplianceInquiryQueriesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      complianceInquiryId: Schema_String.check(schemaPattern_2),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(300).annotate({
              expected: "a value less than or equal to 300",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type ListComplianceInquiryQueriesRequest =
  typeof ListComplianceInquiryQueriesRequest.Type;

export const ListCustomerAgreementsRequest = ListComplianceInquiriesRequest;

export type ListCustomerAgreementsRequest =
  typeof ListCustomerAgreementsRequest.Type;

export const ListReportVersionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    reportId: Schema_String.check(schemaPattern_3),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(300).annotate({
            expected: "a value less than or equal to 300",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }),
);

export type ListReportVersionsRequest = typeof ListReportVersionsRequest.Type;

export const ListReportsRequest = ListComplianceInquiriesRequest;

export type ListReportsRequest = typeof ListReportsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_5,
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const PutComplianceInquiryFeedbackResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      submittedAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type PutComplianceInquiryFeedbackResponseContent =
  typeof PutComplianceInquiryFeedbackResponseContent.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_5,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_7,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const InquirySupportMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InquirySupportMode" }),
);

export type InquirySupportMode = typeof InquirySupportMode.Type;

export const TagsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_7,
    ),
  ).check(
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_7,
      ),
    ).annotate({
      identifier: "TagsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagsMap = typeof TagsMap.Type;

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

export const NotificationSubscriptionStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "NotificationSubscriptionStatus" }),
);

export type NotificationSubscriptionStatus =
  typeof NotificationSubscriptionStatus.Type;

export const FeedbackRating = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FeedbackRating" }),
);

export type FeedbackRating = typeof FeedbackRating.Type;

export const FeedbackReasonCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FeedbackReasonCode" }),
);

export type FeedbackReasonCode = typeof FeedbackReasonCode.Type;

export const InquiryFileContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fileSections: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_4,
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(30)),
      ),
    ),
    content: Schema_String,
  }).annotate({ identifier: "InquiryFileContent" }),
);

export type InquiryFileContent = typeof InquiryFileContent.Type;

export const InquiryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InquiryStatus" }),
);

export type InquiryStatus = typeof InquiryStatus.Type;

export const InquiryStatusMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InquiryStatusMessage" }),
);

export type InquiryStatusMessage = typeof InquiryStatusMessage.Type;

export const InputSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InputSource" }),
);

export type InputSource = typeof InputSource.Type;

export const PublishedState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PublishedState" }),
);

export type PublishedState = typeof PublishedState.Type;

export const AcceptanceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AcceptanceType" }),
);

export type AcceptanceType = typeof AcceptanceType.Type;

export const UploadState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UploadState" }),
);

export type UploadState = typeof UploadState.Type;

export const ReviewType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReviewType" }),
);

export type ReviewType = typeof ReviewType.Type;

export const Citation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceLabel: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_4,
        ),
      ),
    ),
    sourceContent: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
    sourceLink: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
  }).annotate({ identifier: "Citation" }),
);

export type Citation = typeof Citation.Type;

export const QueryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QueryStatus" }),
);

export type QueryStatus = typeof QueryStatus.Type;

export const QueryStatusMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QueryStatusMessage" }),
);

export type QueryStatusMessage = typeof QueryStatusMessage.Type;

export const ResponseVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    responseText: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_5,
    ),
    timestamp: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "ResponseVersion" }),
);

export type ResponseVersion = typeof ResponseVersion.Type;

export const CustomerAgreementState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CustomerAgreementState" }),
);

export type CustomerAgreementState = typeof CustomerAgreementState.Type;

export const AgreementType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AgreementType" }),
);

export type AgreementType = typeof AgreementType.Type;

export const ExportComplianceInquiryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      documentPresignedUrl: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    }),
  );

export type ExportComplianceInquiryResponseContent =
  typeof ExportComplianceInquiryResponseContent.Type;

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
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_5,
    ),
    tags: TagsMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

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

export const PutAccountSettingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    notificationSubscriptionStatus: Schema_optionalKey(
      optionalRestJsonMember(NotificationSubscriptionStatus),
    ),
  }),
);

export type PutAccountSettingsRequest = typeof PutAccountSettingsRequest.Type;

export const AccountSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    notificationSubscriptionStatus: Schema_optionalKey(
      optionalRestJsonMember(NotificationSubscriptionStatus),
    ),
  }).annotate({ identifier: "AccountSettings" }),
);

export type AccountSettings = typeof AccountSettings.Type;

export const PutComplianceInquiryFeedbackRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      complianceInquiryId: Schema_String.check(schemaPattern_2),
      queryIdentifier: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      rating: FeedbackRating,
      responseRevisionId: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      reasonCodes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(FeedbackReasonCode)),
      ),
      comment: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
            schemaPattern_6,
          ),
        ),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type PutComplianceInquiryFeedbackRequest =
  typeof PutComplianceInquiryFeedbackRequest.Type;

export const InquiryContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        query: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      }).annotate({ title: "query" }),
      Schema_Struct({
        fileContent: InquiryFileContent,
      }).annotate({ title: "fileContent" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "InquiryContent", format: "password" }),
);

export type InquiryContent = typeof InquiryContent.Type;

export const InquirySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String,
    name: Schema_String,
    id: Schema_String.check(schemaPattern_2),
    status: InquiryStatus,
    statusMessage: InquiryStatusMessage,
    inputSource: InputSource,
    createdAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "InquirySummary" }),
);

export type InquirySummary = typeof InquirySummary.Type;

export const InquiryDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String,
    name: Schema_String,
    id: Schema_String.check(schemaPattern_2),
    status: InquiryStatus,
    statusMessage: InquiryStatusMessage,
    inputSource: InputSource,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    supportMode: Schema_optionalKey(optionalRestJsonMember(InquirySupportMode)),
  }).annotate({ identifier: "InquiryDetail" }),
);

export type InquiryDetail = typeof InquiryDetail.Type;

export const ReportDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_4,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
    periodStart: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    periodEnd: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    lastModifiedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    deletedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    state: Schema_optionalKey(optionalRestJsonMember(PublishedState)),
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
    series: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_4,
        ),
      ),
    ),
    category: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_4,
        ),
      ),
    ),
    companyName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_4,
        ),
      ),
    ),
    productName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_4,
        ),
      ),
    ),
    termArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
    version: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    acceptanceType: Schema_optionalKey(optionalRestJsonMember(AcceptanceType)),
    sequenceNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    uploadState: Schema_optionalKey(optionalRestJsonMember(UploadState)),
    statusMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ReportDetail" }),
);

export type ReportDetail = typeof ReportDetail.Type;

export const ReportSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_4,
        ),
      ),
    ),
    state: Schema_optionalKey(optionalRestJsonMember(PublishedState)),
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
    version: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    uploadState: Schema_optionalKey(optionalRestJsonMember(UploadState)),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
    periodStart: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    periodEnd: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    series: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_4,
        ),
      ),
    ),
    category: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_4,
        ),
      ),
    ),
    companyName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_4,
        ),
      ),
    ),
    productName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_4,
        ),
      ),
    ),
    statusMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    acceptanceType: Schema_optionalKey(optionalRestJsonMember(AcceptanceType)),
  }).annotate({ identifier: "ReportSummary" }),
);

export type ReportSummary = typeof ReportSummary.Type;

export const QuerySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    queryIdentifier: Schema_Number.check(Schema_isFinite()),
    query: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_5,
    ),
    response: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
    reviewType: Schema_optionalKey(optionalRestJsonMember(ReviewType)),
    citations: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Citation)),
    ),
    status: QueryStatus,
    statusMessage: QueryStatusMessage,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedResponseVersions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ResponseVersion)),
    ),
  }).annotate({ identifier: "QuerySummary" }),
);

export type QuerySummary = typeof QuerySummary.Type;

export const CustomerAgreementSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
    id: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
    ),
    agreementArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
    awsAccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_4,
        ),
      ),
    ),
    organizationArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
    effectiveStart: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    effectiveEnd: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    state: Schema_optionalKey(optionalRestJsonMember(CustomerAgreementState)),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
    acceptanceTerms: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ).check(Schema_isMaxLength(10)),
      ),
    ),
    terminateTerms: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ).check(Schema_isMaxLength(10)),
      ),
    ),
    type: Schema_optionalKey(optionalRestJsonMember(AgreementType)),
  }).annotate({ identifier: "CustomerAgreementSummary" }),
);

export type CustomerAgreementSummary = typeof CustomerAgreementSummary.Type;

export const GetAccountSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accountSettings: Schema_optionalKey(
        optionalRestJsonMember(AccountSettings),
      ),
    }),
  );

export type GetAccountSettingsResponseContent =
  typeof GetAccountSettingsResponseContent.Type;

export const PutAccountSettingsResponseContent =
  GetAccountSettingsResponseContent;

export type PutAccountSettingsResponseContent =
  typeof PutAccountSettingsResponseContent.Type;

export const CreateComplianceInquiryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_String.annotate({ format: "password" }),
      inquiryContent: InquiryContent,
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern,
          ),
        ),
      ),
      supportMode: Schema_optionalKey(
        optionalRestJsonMember(InquirySupportMode),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    }),
);

export type CreateComplianceInquiryRequest =
  typeof CreateComplianceInquiryRequest.Type;

export const CreateComplianceInquiryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      complianceInquirySummary: Schema_optionalKey(
        optionalRestJsonMember(InquirySummary),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    }),
  );

export type CreateComplianceInquiryResponseContent =
  typeof CreateComplianceInquiryResponseContent.Type;

export const ListComplianceInquiriesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      complianceInquiries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(InquirySummary)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type ListComplianceInquiriesResponseContent =
  typeof ListComplianceInquiriesResponseContent.Type;

export const GetComplianceInquiryMetadataResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      complianceInquiryDetail: Schema_optionalKey(
        optionalRestJsonMember(InquiryDetail),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    }),
  );

export type GetComplianceInquiryMetadataResponseContent =
  typeof GetComplianceInquiryMetadataResponseContent.Type;

export const GetReportMetadataResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      reportDetails: Schema_optionalKey(optionalRestJsonMember(ReportDetail)),
    }),
  );

export type GetReportMetadataResponseContent =
  typeof GetReportMetadataResponseContent.Type;

export const ListReportVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      reports: Schema_Array(ReportSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type ListReportVersionsResponseContent =
  typeof ListReportVersionsResponseContent.Type;

export const ListReportsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    reports: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ReportSummary)),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }),
);

export type ListReportsResponseContent = typeof ListReportsResponseContent.Type;

export const ListComplianceInquiryQueriesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      queries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(QuerySummary)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type ListComplianceInquiryQueriesResponseContent =
  typeof ListComplianceInquiryQueriesResponseContent.Type;

export const ListCustomerAgreementsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      customerAgreements: Schema_Array(CustomerAgreementSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type ListCustomerAgreementsResponseContent =
  typeof ListCustomerAgreementsResponseContent.Type;
