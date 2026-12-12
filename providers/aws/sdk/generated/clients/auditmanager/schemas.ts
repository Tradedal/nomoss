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
  isMinProperties as Schema_isMinProperties,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Never as Schema_Never,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp(".*", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w\\W\\s\\S]*$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^\\\\]*$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_\\.]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9+\\/=]*$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^\\/]*$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("\\S", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^o-[a-z0-9]{10,32}$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:.*:controlcatalog:.*:.*:domain\\/.*|UNCATEGORIZED|^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:.*:controlcatalog:.*|UNCATEGORIZED$", "u"),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z_0-9-\\s().:\\/]+$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:.*:auditmanager:", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:.*:kms:.*|DEFAULT$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z]{2}-[a-z]+-[0-9]{1}$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:.*:sns:.*|NONE$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(S|s)3:\\/\\/[a-zA-Z0-9\\-\\.\\(\\)'\\*_!=\\+@:\\s,\\?\\/]+$",
      "u",
    ),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{3}$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:.*:iam:", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\s\\-_()\\[\\]]+$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.{0,255}$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^\\\\_]*$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w,\\s-]+\\.[A-Za-z]+$", "u")),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z_0-9-\\s.,]+$", "u")),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_()\\s\\+=,.@]+$", "u")),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(https?:\\/\\/)?(www\\.)?[a-zA-Z0-9-_]+([\\.]+[a-zA-Z]+)+[\\/\\w]*$",
      "u",
    ),
  ),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-\\s().]+$", "u")),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_\\(\\)\\[\\]]+$", "u")),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[0-9]{10,13}_[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.*@.*$", "u")),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\u0020-\\u007E]+$", "u")),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:", "u")),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:.*:cloudtrail:", "u")),
);

export const AssociateAssessmentReportEvidenceFolderRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assessmentId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      evidenceFolderId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
    }),
  );

export type AssociateAssessmentReportEvidenceFolderRequest =
  typeof AssociateAssessmentReportEvidenceFolderRequest.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    resourceId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    resourceType: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const BatchAssociateAssessmentReportEvidenceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assessmentId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      evidenceFolderId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      evidenceIds: Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    }),
  );

export type BatchAssociateAssessmentReportEvidenceRequest =
  typeof BatchAssociateAssessmentReportEvidenceRequest.Type;

export const BatchDeleteDelegationByAssessmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      delegationIds: Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
      assessmentId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
    }),
  );

export type BatchDeleteDelegationByAssessmentRequest =
  typeof BatchDeleteDelegationByAssessmentRequest.Type;

export const BatchDisassociateAssessmentReportEvidenceRequest =
  BatchAssociateAssessmentReportEvidenceRequest;

export type BatchDisassociateAssessmentReportEvidenceRequest =
  typeof BatchDisassociateAssessmentReportEvidenceRequest.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const CreateAssessmentReportRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(300),
        schemaPattern_5,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1000),
            schemaPattern_3,
          ),
        ),
      ),
      assessmentId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      queryStatement: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(10000),
            schemaPattern_6,
          ),
        ),
      ),
    }),
);

export type CreateAssessmentReportRequest =
  typeof CreateAssessmentReportRequest.Type;

export const DeleteAssessmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assessmentId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
  }),
);

export type DeleteAssessmentRequest = typeof DeleteAssessmentRequest.Type;

export const DeleteAssessmentFrameworkRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      frameworkId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
    }),
  );

export type DeleteAssessmentFrameworkRequest =
  typeof DeleteAssessmentFrameworkRequest.Type;

export const DeleteAssessmentReportRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      assessmentId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      assessmentReportId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
    }),
);

export type DeleteAssessmentReportRequest =
  typeof DeleteAssessmentReportRequest.Type;

export const DeleteControlRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    controlId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
  }),
);

export type DeleteControlRequest = typeof DeleteControlRequest.Type;

export const DeregisterAccountRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Never),
);

export type DeregisterAccountRequest = typeof DeregisterAccountRequest.Type;

export const DeregisterOrganizationAdminAccountRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      adminAccountId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_7,
          ),
        ),
      ),
    }),
  );

export type DeregisterOrganizationAdminAccountRequest =
  typeof DeregisterOrganizationAdminAccountRequest.Type;

export const DisassociateAssessmentReportEvidenceFolderRequest =
  AssociateAssessmentReportEvidenceFolderRequest;

export type DisassociateAssessmentReportEvidenceFolderRequest =
  typeof DisassociateAssessmentReportEvidenceFolderRequest.Type;

export const GetAccountStatusRequest = DeregisterAccountRequest;

export type GetAccountStatusRequest = typeof GetAccountStatusRequest.Type;

export const GetAssessmentRequest = DeleteAssessmentRequest;

export type GetAssessmentRequest = typeof GetAssessmentRequest.Type;

export const GetAssessmentFrameworkRequest = DeleteAssessmentFrameworkRequest;

export type GetAssessmentFrameworkRequest =
  typeof GetAssessmentFrameworkRequest.Type;

export const GetAssessmentReportUrlRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      assessmentReportId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      assessmentId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
    }),
);

export type GetAssessmentReportUrlRequest =
  typeof GetAssessmentReportUrlRequest.Type;

export const GetChangeLogsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assessmentId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    controlSetId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(300),
          schemaPattern_3,
        ),
      ),
    ),
    controlId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1000),
          schemaPattern_8,
        ),
      ),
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
  }),
);

export type GetChangeLogsRequest = typeof GetChangeLogsRequest.Type;

export const GetControlRequest = DeleteControlRequest;

export type GetControlRequest = typeof GetControlRequest.Type;

export const GetDelegationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1000),
          schemaPattern_8,
        ),
      ),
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
  }),
);

export type GetDelegationsRequest = typeof GetDelegationsRequest.Type;

export const GetEvidenceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assessmentId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    controlSetId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(300),
      schemaPattern_3,
    ),
    evidenceFolderId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    evidenceId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
  }),
);

export type GetEvidenceRequest = typeof GetEvidenceRequest.Type;

export const GetEvidenceByEvidenceFolderRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assessmentId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      controlSetId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(300),
        schemaPattern_3,
      ),
      evidenceFolderId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
            schemaPattern_8,
          ),
        ),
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
    }),
  );

export type GetEvidenceByEvidenceFolderRequest =
  typeof GetEvidenceByEvidenceFolderRequest.Type;

export const GetEvidenceFileUploadUrlRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      fileName: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(300),
        schemaPattern_9,
      ),
    }),
);

export type GetEvidenceFileUploadUrlRequest =
  typeof GetEvidenceFileUploadUrlRequest.Type;

export const GetEvidenceFileUploadUrlResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      evidenceFileName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_10,
          ),
        ),
      ),
      uploadUrl: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_10,
          ),
        ),
      ),
    }).annotate({ format: "password" }),
  );

export type GetEvidenceFileUploadUrlResponseContent =
  typeof GetEvidenceFileUploadUrlResponseContent.Type;

export const GetEvidenceFolderRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assessmentId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    controlSetId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(300),
      schemaPattern_3,
    ),
    evidenceFolderId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
  }),
);

export type GetEvidenceFolderRequest = typeof GetEvidenceFolderRequest.Type;

export const GetEvidenceFoldersByAssessmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assessmentId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
            schemaPattern_8,
          ),
        ),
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
    }),
  );

export type GetEvidenceFoldersByAssessmentRequest =
  typeof GetEvidenceFoldersByAssessmentRequest.Type;

export const GetEvidenceFoldersByAssessmentControlRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assessmentId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      controlSetId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(300),
        schemaPattern_3,
      ),
      controlId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
            schemaPattern_8,
          ),
        ),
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
    }),
  );

export type GetEvidenceFoldersByAssessmentControlRequest =
  typeof GetEvidenceFoldersByAssessmentControlRequest.Type;

export const GetInsightsRequest = DeregisterAccountRequest;

export type GetInsightsRequest = typeof GetInsightsRequest.Type;

export const GetInsightsByAssessmentRequest = DeleteAssessmentRequest;

export type GetInsightsByAssessmentRequest =
  typeof GetInsightsByAssessmentRequest.Type;

export const GetOrganizationAdminAccountRequest = DeregisterAccountRequest;

export type GetOrganizationAdminAccountRequest =
  typeof GetOrganizationAdminAccountRequest.Type;

export const GetOrganizationAdminAccountResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      adminAccountId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_7,
          ),
        ),
      ),
      organizationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(34),
            schemaPattern_11,
          ),
        ),
      ),
    }),
  );

export type GetOrganizationAdminAccountResponseContent =
  typeof GetOrganizationAdminAccountResponseContent.Type;

export const GetServicesInScopeRequest = DeregisterAccountRequest;

export type GetServicesInScopeRequest = typeof GetServicesInScopeRequest.Type;

export const ListAssessmentControlInsightsByControlDomainRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      controlDomainId: Schema_String.check(
        Schema_isMinCodePoints(13),
        Schema_isMaxCodePoints(2048),
        schemaPattern_12,
      ),
      assessmentId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
            schemaPattern_8,
          ),
        ),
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
    }),
  );

export type ListAssessmentControlInsightsByControlDomainRequest =
  typeof ListAssessmentControlInsightsByControlDomainRequest.Type;

export const ListAssessmentReportsRequest = GetDelegationsRequest;

export type ListAssessmentReportsRequest =
  typeof ListAssessmentReportsRequest.Type;

export const ListControlDomainInsightsRequest = GetDelegationsRequest;

export type ListControlDomainInsightsRequest =
  typeof ListControlDomainInsightsRequest.Type;

export const ListControlDomainInsightsByAssessmentRequest =
  GetEvidenceFoldersByAssessmentRequest;

export type ListControlDomainInsightsByAssessmentRequest =
  typeof ListControlDomainInsightsByAssessmentRequest.Type;

export const ListControlInsightsByControlDomainRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      controlDomainId: Schema_String.check(
        Schema_isMinCodePoints(13),
        Schema_isMaxCodePoints(2048),
        schemaPattern_12,
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
            schemaPattern_8,
          ),
        ),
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
    }),
  );

export type ListControlInsightsByControlDomainRequest =
  typeof ListControlInsightsByControlDomainRequest.Type;

export const ListKeywordsForDataSourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      keywords: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(100),
              schemaPattern_14,
            ),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
            schemaPattern_8,
          ),
        ),
      ),
    }),
  );

export type ListKeywordsForDataSourceResponseContent =
  typeof ListKeywordsForDataSourceResponseContent.Type;

export const ListNotificationsRequest = GetDelegationsRequest;

export type ListNotificationsRequest = typeof ListNotificationsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_15,
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const RegisterAccountRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    kmsKey: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(7),
          Schema_isMaxCodePoints(2048),
          schemaPattern_16,
        ),
      ),
    ),
    delegatedAdminAccount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_7,
        ),
      ),
    ),
  }),
);

export type RegisterAccountRequest = typeof RegisterAccountRequest.Type;

export const RegisterOrganizationAdminAccountRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      adminAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_7,
      ),
    }),
  );

export type RegisterOrganizationAdminAccountRequest =
  typeof RegisterOrganizationAdminAccountRequest.Type;

export const RegisterOrganizationAdminAccountResponseContent =
  GetOrganizationAdminAccountResponseContent;

export type RegisterOrganizationAdminAccountResponseContent =
  typeof RegisterOrganizationAdminAccountResponseContent.Type;

export const StartAssessmentFrameworkShareRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      frameworkId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      destinationAccount: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_7,
      ),
      destinationRegion: Schema_String.check(schemaPattern_17),
      comment: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
            schemaPattern_3,
          ),
        ),
      ),
    }),
  );

export type StartAssessmentFrameworkShareRequest =
  typeof StartAssessmentFrameworkShareRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_15,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_18,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const ValidateAssessmentReportIntegrityRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      s3RelativePath: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern_20,
      ),
    }),
  );

export type ValidateAssessmentReportIntegrityRequest =
  typeof ValidateAssessmentReportIntegrityRequest.Type;

export const ValidateAssessmentReportIntegrityResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      signatureValid: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      signatureAlgorithm: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
      signatureDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
      signatureKeyId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
      validationErrors: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(2048),
              schemaPattern_10,
            ),
          ),
        ),
      ),
    }),
  );

export type ValidateAssessmentReportIntegrityResponseContent =
  typeof ValidateAssessmentReportIntegrityResponseContent.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    message: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const AssessmentReportEvidenceError = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      evidenceId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      errorCode: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(3),
            schemaPattern_21,
          ),
        ),
      ),
      errorMessage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(300),
            schemaPattern_3,
          ),
        ),
      ),
    }).annotate({ identifier: "AssessmentReportEvidenceError" }),
);

export type AssessmentReportEvidenceError =
  typeof AssessmentReportEvidenceError.Type;

export const BatchDeleteDelegationByAssessmentError =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      delegationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      errorCode: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(3),
            schemaPattern_21,
          ),
        ),
      ),
      errorMessage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(300),
            schemaPattern_3,
          ),
        ),
      ),
    }).annotate({ identifier: "BatchDeleteDelegationByAssessmentError" }),
  );

export type BatchDeleteDelegationByAssessmentError =
  typeof BatchDeleteDelegationByAssessmentError.Type;

export const ManualEvidence = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3ResourcePath: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_20,
        ),
      ),
    ),
    textResponse: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1000),
          schemaPattern_3,
        ),
      ),
    ),
    evidenceFileName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(300),
          schemaPattern_9,
        ),
      ),
    ),
  }).annotate({ identifier: "ManualEvidence" }),
);

export type ManualEvidence = typeof ManualEvidence.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_24,
    ),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_18,
      ),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const ShareRequestType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ShareRequestType" }),
);

export type ShareRequestType = typeof ShareRequestType.Type;

export const AccountStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AccountStatus" }),
);

export type AccountStatus = typeof AccountStatus.Type;

export const URL = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    hyperlinkName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(200),
          schemaPattern_3,
        ),
      ),
    ),
    link: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8192),
          schemaPattern_29,
        ),
      ),
    ),
  }).annotate({ identifier: "URL" }),
);

export type URL = typeof URL.Type;

export const AssessmentEvidenceFolder = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(300),
          schemaPattern_3,
        ),
      ),
    ),
    date: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    assessmentId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    controlSetId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(300),
          schemaPattern_3,
        ),
      ),
    ),
    controlId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    dataSource: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
    author: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
    totalEvidence: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    assessmentReportSelectionCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    controlName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(300),
          schemaPattern_4,
        ),
      ),
    ),
    evidenceResourcesIncludedCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    evidenceByTypeConfigurationDataCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    evidenceByTypeManualCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    evidenceByTypeComplianceCheckCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    evidenceByTypeComplianceCheckIssuesCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    evidenceByTypeUserActivityCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    evidenceAwsServiceSourceCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "AssessmentEvidenceFolder" }),
);

export type AssessmentEvidenceFolder = typeof AssessmentEvidenceFolder.Type;

export const Insights = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    activeAssessmentsCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    noncompliantEvidenceCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    compliantEvidenceCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    inconclusiveEvidenceCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    assessmentControlsCountByNoncompliantEvidence: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    totalAssessmentControlsCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    lastUpdated: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "Insights" }),
);

export type Insights = typeof Insights.Type;

export const InsightsByAssessment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    noncompliantEvidenceCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    compliantEvidenceCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    inconclusiveEvidenceCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    assessmentControlsCountByNoncompliantEvidence: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    totalAssessmentControlsCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    lastUpdated: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "InsightsByAssessment" }),
);

export type InsightsByAssessment = typeof InsightsByAssessment.Type;

export const ServiceMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(40),
          schemaPattern_30,
        ),
      ),
    ),
    displayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_10,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_10,
        ),
      ),
    ),
    category: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_10,
        ),
      ),
    ),
  }).annotate({ identifier: "ServiceMetadata" }),
);

export type ServiceMetadata = typeof ServiceMetadata.Type;

export const SettingAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SettingAttribute" }),
);

export type SettingAttribute = typeof SettingAttribute.Type;

export const FrameworkType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FrameworkType" }),
);

export type FrameworkType = typeof FrameworkType.Type;

export const AssessmentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AssessmentStatus" }),
);

export type AssessmentStatus = typeof AssessmentStatus.Type;

export const ControlType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ControlType" }),
);

export type ControlType = typeof ControlType.Type;

export const ControlMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_15,
        ),
      ),
    ),
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(300),
          schemaPattern_4,
        ),
      ),
    ),
    controlSources: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_27,
        ),
      ),
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastUpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ControlMetadata" }),
);

export type ControlMetadata = typeof ControlMetadata.Type;

export const DataSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataSourceType" }),
);

export type DataSourceType = typeof DataSourceType.Type;

export const Notification = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(47),
          Schema_isMaxCodePoints(50),
          schemaPattern_32,
        ),
      ),
    ),
    assessmentId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    assessmentName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(300),
          schemaPattern_4,
        ),
      ),
    ),
    controlSetId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(300),
          schemaPattern_3,
        ),
      ),
    ),
    controlSetName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_10,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_10,
        ),
      ),
    ),
    eventTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    source: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_10,
        ),
      ),
    ),
  }).annotate({ identifier: "Notification" }),
);

export type Notification = typeof Notification.Type;

export const ControlStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ControlStatus" }),
);

export type ControlStatus = typeof ControlStatus.Type;

export const ControlSetStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ControlSetStatus" }),
);

export type ControlSetStatus = typeof ControlSetStatus.Type;

export const ShareRequestAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ShareRequestAction" }),
);

export type ShareRequestAction = typeof ShareRequestAction.Type;

export const RoleType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RoleType" }),
);

export type RoleType = typeof RoleType.Type;

export const DelegationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DelegationStatus" }),
);

export type DelegationStatus = typeof DelegationStatus.Type;

export const AssessmentReportDestinationType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "AssessmentReportDestinationType" }),
);

export type AssessmentReportDestinationType =
  typeof AssessmentReportDestinationType.Type;

export const AWSAccount = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_7,
        ),
      ),
    ),
    emailAddress: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(320),
          schemaPattern_33,
        ),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(50),
          schemaPattern_34,
        ),
      ),
    ),
  }).annotate({ identifier: "AWSAccount" }),
);

export type AWSAccount = typeof AWSAccount.Type;

export const AWSService = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    serviceName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(40),
          schemaPattern_30,
        ),
      ),
    ),
  }).annotate({ identifier: "AWSService" }),
);

export type AWSService = typeof AWSService.Type;

export const CreateAssessmentFrameworkControl =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
    }).annotate({ identifier: "CreateAssessmentFrameworkControl" }),
  );

export type CreateAssessmentFrameworkControl =
  typeof CreateAssessmentFrameworkControl.Type;

export const AssessmentReportStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AssessmentReportStatus" }),
);

export type AssessmentReportStatus = typeof AssessmentReportStatus.Type;

export const SourceSetUpOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SourceSetUpOption" }),
);

export type SourceSetUpOption = typeof SourceSetUpOption.Type;

export const SourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SourceType" }),
);

export type SourceType = typeof SourceType.Type;

export const SourceFrequency = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SourceFrequency" }),
);

export type SourceFrequency = typeof SourceFrequency.Type;

export const ControlState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ControlState" }),
);

export type ControlState = typeof ControlState.Type;

export const ObjectTypeEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ObjectTypeEnum" }),
);

export type ObjectTypeEnum = typeof ObjectTypeEnum.Type;

export const ActionEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ActionEnum" }),
);

export type ActionEnum = typeof ActionEnum.Type;

export const Resource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_35,
        ),
      ),
    ),
    value: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
    complianceCheck: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "Resource" }),
);

export type Resource = typeof Resource.Type;

export const EvidenceAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(200),
      schemaPattern_3,
    ),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(100),
        schemaPattern_3,
      ),
    ).annotate({
      identifier: "EvidenceAttributes",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EvidenceAttributes = typeof EvidenceAttributes.Type;

export const EvidenceInsights = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    noncompliantEvidenceCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    compliantEvidenceCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    inconclusiveEvidenceCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "EvidenceInsights" }),
);

export type EvidenceInsights = typeof EvidenceInsights.Type;

export const ShareRequestStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ShareRequestStatus" }),
);

export type ShareRequestStatus = typeof ShareRequestStatus.Type;

export const ControlResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ControlResponse" }),
);

export type ControlResponse = typeof ControlResponse.Type;

export const ControlComment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    authorName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_28,
        ),
      ),
    ),
    commentBody: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
          schemaPattern_3,
        ),
      ),
    ),
    postedDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ControlComment" }),
);

export type ControlComment = typeof ControlComment.Type;

export const DeleteResources = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeleteResources" }),
);

export type DeleteResources = typeof DeleteResources.Type;

export const ExportDestinationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExportDestinationType" }),
);

export type ExportDestinationType = typeof ExportDestinationType.Type;

export const FrameworkMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(300),
          schemaPattern_4,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(200),
          schemaPattern_3,
        ),
      ),
    ),
    logo: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_26,
        ),
      ),
    ),
    complianceType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(100),
          schemaPattern_3,
        ),
      ),
    ),
  }).annotate({ identifier: "FrameworkMetadata" }),
);

export type FrameworkMetadata = typeof FrameworkMetadata.Type;

export const KeywordInputType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "KeywordInputType" }),
);

export type KeywordInputType = typeof KeywordInputType.Type;

export const EvidenceFinderEnablementStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "EvidenceFinderEnablementStatus" }),
);

export type EvidenceFinderEnablementStatus =
  typeof EvidenceFinderEnablementStatus.Type;

export const EvidenceFinderBackfillStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "EvidenceFinderBackfillStatus" }),
);

export type EvidenceFinderBackfillStatus =
  typeof EvidenceFinderBackfillStatus.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    reason: Schema_optionalKey(
      optionalRestJsonMember(ValidationExceptionReason),
    ),
    fields: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const BatchAssociateAssessmentReportEvidenceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      evidenceIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(36),
              Schema_isMaxCodePoints(36),
              schemaPattern,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
        ),
      ),
      errors: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AssessmentReportEvidenceError)),
      ),
    }),
  );

export type BatchAssociateAssessmentReportEvidenceResponseContent =
  typeof BatchAssociateAssessmentReportEvidenceResponseContent.Type;

export const BatchDisassociateAssessmentReportEvidenceResponseContent =
  BatchAssociateAssessmentReportEvidenceResponseContent;

export type BatchDisassociateAssessmentReportEvidenceResponseContent =
  typeof BatchDisassociateAssessmentReportEvidenceResponseContent.Type;

export const BatchDeleteDelegationByAssessmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      errors: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(BatchDeleteDelegationByAssessmentError).annotate({
            format: "password",
          }),
        ),
      ),
    }),
  );

export type BatchDeleteDelegationByAssessmentResponseContent =
  typeof BatchDeleteDelegationByAssessmentResponseContent.Type;

export const BatchImportEvidenceToAssessmentControlRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assessmentId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      controlSetId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(300),
        schemaPattern_3,
      ),
      controlId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      manualEvidence: Schema_Array(ManualEvidence).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(50),
      ),
    }),
  );

export type BatchImportEvidenceToAssessmentControlRequest =
  typeof BatchImportEvidenceToAssessmentControlRequest.Type;

export const BatchImportEvidenceToAssessmentControlError =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      manualEvidence: Schema_optionalKey(
        optionalRestJsonMember(ManualEvidence),
      ),
      errorCode: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(3),
            schemaPattern_21,
          ),
        ),
      ),
      errorMessage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(300),
            schemaPattern_3,
          ),
        ),
      ),
    }).annotate({ identifier: "BatchImportEvidenceToAssessmentControlError" }),
  );

export type BatchImportEvidenceToAssessmentControlError =
  typeof BatchImportEvidenceToAssessmentControlError.Type;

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
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_15,
    ),
    tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const DeleteAssessmentFrameworkShareRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      requestId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      requestType: ShareRequestType,
    }),
  );

export type DeleteAssessmentFrameworkShareRequest =
  typeof DeleteAssessmentFrameworkShareRequest.Type;

export const ListAssessmentFrameworkShareRequestsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      requestType: ShareRequestType,
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
            schemaPattern_8,
          ),
        ),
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
    }),
  );

export type ListAssessmentFrameworkShareRequestsRequest =
  typeof ListAssessmentFrameworkShareRequestsRequest.Type;

export const DeregisterAccountResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      status: Schema_optionalKey(optionalRestJsonMember(AccountStatus)),
    }),
  );

export type DeregisterAccountResponseContent =
  typeof DeregisterAccountResponseContent.Type;

export const GetAccountStatusResponseContent = DeregisterAccountResponseContent;

export type GetAccountStatusResponseContent =
  typeof GetAccountStatusResponseContent.Type;

export const RegisterAccountResponseContent = DeregisterAccountResponseContent;

export type RegisterAccountResponseContent =
  typeof RegisterAccountResponseContent.Type;

export const GetAssessmentReportUrlResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      preSignedUrl: Schema_optionalKey(optionalRestJsonMember(URL)),
    }),
  );

export type GetAssessmentReportUrlResponseContent =
  typeof GetAssessmentReportUrlResponseContent.Type;

export const GetEvidenceFolderResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      evidenceFolder: Schema_optionalKey(
        optionalRestJsonMember(AssessmentEvidenceFolder),
      ),
    }),
  );

export type GetEvidenceFolderResponseContent =
  typeof GetEvidenceFolderResponseContent.Type;

export const GetEvidenceFoldersByAssessmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      evidenceFolders: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AssessmentEvidenceFolder)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
            schemaPattern_8,
          ),
        ),
      ),
    }),
  );

export type GetEvidenceFoldersByAssessmentResponseContent =
  typeof GetEvidenceFoldersByAssessmentResponseContent.Type;

export const GetEvidenceFoldersByAssessmentControlResponseContent =
  GetEvidenceFoldersByAssessmentResponseContent;

export type GetEvidenceFoldersByAssessmentControlResponseContent =
  typeof GetEvidenceFoldersByAssessmentControlResponseContent.Type;

export const GetInsightsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    insights: Schema_optionalKey(optionalRestJsonMember(Insights)),
  }),
);

export type GetInsightsResponseContent = typeof GetInsightsResponseContent.Type;

export const GetInsightsByAssessmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      insights: Schema_optionalKey(
        optionalRestJsonMember(InsightsByAssessment),
      ),
    }),
  );

export type GetInsightsByAssessmentResponseContent =
  typeof GetInsightsByAssessmentResponseContent.Type;

export const GetServicesInScopeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      serviceMetadata: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ServiceMetadata)),
      ),
    }),
  );

export type GetServicesInScopeResponseContent =
  typeof GetServicesInScopeResponseContent.Type;

export const GetSettingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    attribute: SettingAttribute,
  }),
);

export type GetSettingsRequest = typeof GetSettingsRequest.Type;

export const ListAssessmentFrameworksRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      frameworkType: FrameworkType,
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
            schemaPattern_8,
          ),
        ),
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
    }),
);

export type ListAssessmentFrameworksRequest =
  typeof ListAssessmentFrameworksRequest.Type;

export const AssessmentFrameworkMetadata = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_15,
          ),
        ),
      ),
      id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      type: Schema_optionalKey(optionalRestJsonMember(FrameworkType)),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(300),
            schemaPattern_4,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
            schemaPattern_3,
          ),
        ),
      ),
      logo: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_26,
          ),
        ),
      ),
      complianceType: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(100),
            schemaPattern_3,
          ),
        ),
      ),
      controlsCount: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      controlSetsCount: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastUpdatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "AssessmentFrameworkMetadata" }),
);

export type AssessmentFrameworkMetadata =
  typeof AssessmentFrameworkMetadata.Type;

export const ListAssessmentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: Schema_optionalKey(optionalRestJsonMember(AssessmentStatus)),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1000),
          schemaPattern_8,
        ),
      ),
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
  }),
);

export type ListAssessmentsRequest = typeof ListAssessmentsRequest.Type;

export const UpdateAssessmentStatusRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      assessmentId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      status: AssessmentStatus,
    }),
);

export type UpdateAssessmentStatusRequest =
  typeof UpdateAssessmentStatusRequest.Type;

export const ListControlsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    controlType: ControlType,
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1000),
          schemaPattern_8,
        ),
      ),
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
    controlCatalogId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(13),
          Schema_isMaxCodePoints(2048),
          schemaPattern_13,
        ),
      ),
    ),
  }),
);

export type ListControlsRequest = typeof ListControlsRequest.Type;

export const ListControlsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      controlMetadataList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ControlMetadata)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
            schemaPattern_8,
          ),
        ),
      ),
    }),
);

export type ListControlsResponseContent =
  typeof ListControlsResponseContent.Type;

export const ListKeywordsForDataSourceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      source: DataSourceType,
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
            schemaPattern_8,
          ),
        ),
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
    }),
  );

export type ListKeywordsForDataSourceRequest =
  typeof ListKeywordsForDataSourceRequest.Type;

export const ListNotificationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      notifications: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Notification)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
            schemaPattern_8,
          ),
        ),
      ),
    }),
  );

export type ListNotificationsResponseContent =
  typeof ListNotificationsResponseContent.Type;

export const UpdateAssessmentControlRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      assessmentId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      controlSetId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(300),
        schemaPattern_3,
      ),
      controlId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      controlStatus: Schema_optionalKey(optionalRestJsonMember(ControlStatus)),
      commentBody: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
            schemaPattern_3,
          ),
        ),
      ),
    }),
);

export type UpdateAssessmentControlRequest =
  typeof UpdateAssessmentControlRequest.Type;

export const UpdateAssessmentControlSetStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assessmentId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      controlSetId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(2048),
        schemaPattern_2,
      ),
      status: ControlSetStatus,
      comment: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(350),
        schemaPattern_3,
      ),
    }),
  );

export type UpdateAssessmentControlSetStatusRequest =
  typeof UpdateAssessmentControlSetStatusRequest.Type;

export const UpdateAssessmentFrameworkShareRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      requestId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      requestType: ShareRequestType,
      action: ShareRequestAction,
    }),
  );

export type UpdateAssessmentFrameworkShareRequest =
  typeof UpdateAssessmentFrameworkShareRequest.Type;

export const CreateDelegationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    comment: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(350),
          schemaPattern_3,
        ),
      ),
    ),
    controlSetId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(300),
          schemaPattern_3,
        ),
      ),
    ),
    roleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_22,
        ),
      ),
    ),
    roleType: Schema_optionalKey(optionalRestJsonMember(RoleType)),
  }).annotate({ identifier: "CreateDelegationRequest" }),
);

export type CreateDelegationRequest = typeof CreateDelegationRequest.Type;

export const Role = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    roleType: RoleType,
    roleArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_22,
    ),
  }).annotate({ identifier: "Role" }),
);

export type Role = typeof Role.Type;

export const Delegation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    assessmentName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(300),
          schemaPattern_4,
        ),
      ),
    ),
    assessmentId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(DelegationStatus)),
    roleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_22,
        ),
      ),
    ),
    roleType: Schema_optionalKey(optionalRestJsonMember(RoleType)),
    creationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastUpdated: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    controlSetId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(300),
          schemaPattern_3,
        ),
      ),
    ),
    comment: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(350),
          schemaPattern_3,
        ),
      ),
    ),
    createdBy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_23,
        ),
      ),
    ),
  }).annotate({ identifier: "Delegation", format: "password" }),
);

export type Delegation = typeof Delegation.Type;

export const DelegationMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    assessmentName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(300),
          schemaPattern_4,
        ),
      ),
    ),
    assessmentId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(DelegationStatus)),
    roleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_22,
        ),
      ),
    ),
    creationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    controlSetName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_10,
        ),
      ),
    ),
  }).annotate({ identifier: "DelegationMetadata" }),
);

export type DelegationMetadata = typeof DelegationMetadata.Type;

export const AssessmentReportsDestination = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      destinationType: Schema_optionalKey(
        optionalRestJsonMember(AssessmentReportDestinationType),
      ),
      destination: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern_20,
          ),
        ),
      ),
    }).annotate({
      identifier: "AssessmentReportsDestination",
      format: "password",
    }),
);

export type AssessmentReportsDestination =
  typeof AssessmentReportsDestination.Type;

export const Scope = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    awsAccounts: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AWSAccount)
          .annotate({ format: "password" })
          .check(Schema_isMinLength(1), Schema_isMaxLength(200)),
      ),
    ),
    awsServices: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AWSService)),
    ),
  }).annotate({ identifier: "Scope", format: "password" }),
);

export type Scope = typeof Scope.Type;

export const CreateAssessmentFrameworkControlSet =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(300),
        schemaPattern_25,
      ),
      controls: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(CreateAssessmentFrameworkControl).check(
            Schema_isMinLength(1),
          ),
        ),
      ),
    }).annotate({ identifier: "CreateAssessmentFrameworkControlSet" }),
  );

export type CreateAssessmentFrameworkControlSet =
  typeof CreateAssessmentFrameworkControlSet.Type;

export const UpdateAssessmentFrameworkControlSet =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(300),
            schemaPattern_25,
          ),
        ),
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(300),
        schemaPattern_25,
      ),
      controls: Schema_Array(CreateAssessmentFrameworkControl).check(
        Schema_isMinLength(1),
      ),
    }).annotate({ identifier: "UpdateAssessmentFrameworkControlSet" }),
  );

export type UpdateAssessmentFrameworkControlSet =
  typeof UpdateAssessmentFrameworkControlSet.Type;

export const AssessmentReport = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(300),
          schemaPattern_5,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_3,
        ),
      ),
    ),
    awsAccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_7,
        ),
      ),
    ),
    assessmentId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    assessmentName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(300),
          schemaPattern_4,
        ),
      ),
    ),
    author: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_28,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(AssessmentReportStatus)),
    creationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "AssessmentReport" }),
);

export type AssessmentReport = typeof AssessmentReport.Type;

export const AssessmentReportMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(300),
          schemaPattern_5,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_3,
        ),
      ),
    ),
    assessmentId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    assessmentName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(300),
          schemaPattern_4,
        ),
      ),
    ),
    author: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_28,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(AssessmentReportStatus)),
    creationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "AssessmentReportMetadata" }),
);

export type AssessmentReportMetadata = typeof AssessmentReportMetadata.Type;

export const ChangeLog = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    objectType: Schema_optionalKey(optionalRestJsonMember(ObjectTypeEnum)),
    objectName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_10,
        ),
      ),
    ),
    action: Schema_optionalKey(optionalRestJsonMember(ActionEnum)),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    createdBy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_22,
        ),
      ),
    ),
  }).annotate({ identifier: "ChangeLog" }),
);

export type ChangeLog = typeof ChangeLog.Type;

export const Evidence = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dataSource: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
    evidenceAwsAccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_7,
        ),
      ),
    ),
    time: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    eventSource: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(40),
          schemaPattern_30,
        ),
      ),
    ),
    eventName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(100),
          schemaPattern_3,
        ),
      ),
    ),
    evidenceByType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
    resourcesIncluded: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Resource)),
    ),
    attributes: Schema_optionalKey(optionalRestJsonMember(EvidenceAttributes)),
    iamId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_22,
        ),
      ),
    ),
    complianceCheck: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
    awsOrganization: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
    awsAccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_7,
        ),
      ),
    ),
    evidenceFolderId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    assessmentReportSelection: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "Evidence" }),
);

export type Evidence = typeof Evidence.Type;

export const ControlInsightsMetadataByAssessmentItem =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
      id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(13),
            Schema_isMaxCodePoints(2048),
            schemaPattern_12,
          ),
        ),
      ),
      evidenceInsights: Schema_optionalKey(
        optionalRestJsonMember(EvidenceInsights),
      ),
      controlSetName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_10,
          ),
        ),
      ),
      lastUpdated: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "ControlInsightsMetadataByAssessmentItem" }),
  );

export type ControlInsightsMetadataByAssessmentItem =
  typeof ControlInsightsMetadataByAssessmentItem.Type;

export const ControlDomainInsights = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(13),
          Schema_isMaxCodePoints(2048),
          schemaPattern_12,
        ),
      ),
    ),
    controlsCountByNoncompliantEvidence: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    totalControlsCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    evidenceInsights: Schema_optionalKey(
      optionalRestJsonMember(EvidenceInsights),
    ),
    lastUpdated: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ControlDomainInsights" }),
);

export type ControlDomainInsights = typeof ControlDomainInsights.Type;

export const ControlInsightsMetadataItem = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
      id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(13),
            Schema_isMaxCodePoints(2048),
            schemaPattern_12,
          ),
        ),
      ),
      evidenceInsights: Schema_optionalKey(
        optionalRestJsonMember(EvidenceInsights),
      ),
      lastUpdated: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "ControlInsightsMetadataItem" }),
);

export type ControlInsightsMetadataItem =
  typeof ControlInsightsMetadataItem.Type;

export const AssessmentFrameworkShareRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      frameworkId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      frameworkName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(300),
            schemaPattern_4,
          ),
        ),
      ),
      frameworkDescription: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
            schemaPattern_3,
          ),
        ),
      ),
      status: Schema_optionalKey(optionalRestJsonMember(ShareRequestStatus)),
      sourceAccount: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_7,
          ),
        ),
      ),
      destinationAccount: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_7,
          ),
        ),
      ),
      destinationRegion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_17)),
      ),
      expirationTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      creationTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastUpdated: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      comment: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
            schemaPattern_3,
          ),
        ),
      ),
      standardControlsCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      customControlsCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      complianceType: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(100),
            schemaPattern_3,
          ),
        ),
      ),
    }).annotate({ identifier: "AssessmentFrameworkShareRequest" }),
);

export type AssessmentFrameworkShareRequest =
  typeof AssessmentFrameworkShareRequest.Type;

export const AssessmentControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(300),
          schemaPattern_4,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_3,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(ControlStatus)),
    response: Schema_optionalKey(optionalRestJsonMember(ControlResponse)),
    comments: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ControlComment)),
    ),
    evidenceSources: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_10,
          ),
        ),
      ),
    ),
    evidenceCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    assessmentReportEvidenceCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "AssessmentControl" }),
);

export type AssessmentControl = typeof AssessmentControl.Type;

export const DeregistrationPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    deleteResources: Schema_optionalKey(
      optionalRestJsonMember(DeleteResources),
    ),
  }).annotate({ identifier: "DeregistrationPolicy" }),
);

export type DeregistrationPolicy = typeof DeregistrationPolicy.Type;

export const DefaultExportDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    destinationType: Schema_optionalKey(
      optionalRestJsonMember(ExportDestinationType),
    ),
    destination: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_20,
        ),
      ),
    ),
  }).annotate({ identifier: "DefaultExportDestination" }),
);

export type DefaultExportDestination = typeof DefaultExportDestination.Type;

export const SourceKeyword = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    keywordInputType: Schema_optionalKey(
      optionalRestJsonMember(KeywordInputType),
    ),
    keywordValue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_14,
        ),
      ),
    ),
  }).annotate({ identifier: "SourceKeyword" }),
);

export type SourceKeyword = typeof SourceKeyword.Type;

export const EvidenceFinderEnablement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eventDataStoreArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_36,
        ),
      ),
    ),
    enablementStatus: Schema_optionalKey(
      optionalRestJsonMember(EvidenceFinderEnablementStatus),
    ),
    backfillStatus: Schema_optionalKey(
      optionalRestJsonMember(EvidenceFinderBackfillStatus),
    ),
    error: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(300),
          schemaPattern_3,
        ),
      ),
    ),
  }).annotate({ identifier: "EvidenceFinderEnablement" }),
);

export type EvidenceFinderEnablement = typeof EvidenceFinderEnablement.Type;

export const BatchImportEvidenceToAssessmentControlResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      errors: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(BatchImportEvidenceToAssessmentControlError),
        ),
      ),
    }),
  );

export type BatchImportEvidenceToAssessmentControlResponseContent =
  typeof BatchImportEvidenceToAssessmentControlResponseContent.Type;

export const ListAssessmentFrameworksResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      frameworkMetadataList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AssessmentFrameworkMetadata)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
            schemaPattern_8,
          ),
        ),
      ),
    }),
  );

export type ListAssessmentFrameworksResponseContent =
  typeof ListAssessmentFrameworksResponseContent.Type;

export const BatchCreateDelegationByAssessmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      createDelegationRequests: Schema_Array(CreateDelegationRequest)
        .annotate({ format: "password" })
        .check(Schema_isMinLength(1), Schema_isMaxLength(50)),
      assessmentId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
    }),
  );

export type BatchCreateDelegationByAssessmentRequest =
  typeof BatchCreateDelegationByAssessmentRequest.Type;

export const BatchCreateDelegationByAssessmentError =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      createDelegationRequest: Schema_optionalKey(
        optionalRestJsonMember(CreateDelegationRequest),
      ),
      errorCode: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(3),
            schemaPattern_21,
          ),
        ),
      ),
      errorMessage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(300),
            schemaPattern_3,
          ),
        ),
      ),
    }).annotate({ identifier: "BatchCreateDelegationByAssessmentError" }),
  );

export type BatchCreateDelegationByAssessmentError =
  typeof BatchCreateDelegationByAssessmentError.Type;

export const AssessmentMetadataItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(300),
          schemaPattern_4,
        ),
      ),
    ),
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    complianceType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(100),
          schemaPattern_3,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(AssessmentStatus)),
    roles: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Role).annotate({ format: "password" }),
      ),
    ),
    delegations: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Delegation)),
    ),
    creationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastUpdated: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "AssessmentMetadataItem" }),
);

export type AssessmentMetadataItem = typeof AssessmentMetadataItem.Type;

export const GetDelegationsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      delegations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DelegationMetadata)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
            schemaPattern_8,
          ),
        ),
      ),
    }),
);

export type GetDelegationsResponseContent =
  typeof GetDelegationsResponseContent.Type;

export const CreateAssessmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(300),
      schemaPattern_4,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_3,
        ),
      ),
    ),
    assessmentReportsDestination: AssessmentReportsDestination,
    scope: Scope,
    roles: Schema_Array(Role).annotate({ format: "password" }),
    frameworkId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateAssessmentRequest = typeof CreateAssessmentRequest.Type;

export const UpdateAssessmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assessmentId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    assessmentName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(300),
          schemaPattern_4,
        ),
      ),
    ),
    assessmentDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_3,
        ),
      ),
    ),
    scope: Scope,
    assessmentReportsDestination: Schema_optionalKey(
      optionalRestJsonMember(AssessmentReportsDestination),
    ),
    roles: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Role).annotate({ format: "password" }),
      ),
    ),
  }),
);

export type UpdateAssessmentRequest = typeof UpdateAssessmentRequest.Type;

export const AssessmentMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(300),
          schemaPattern_4,
        ),
      ),
    ),
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_3,
        ),
      ),
    ),
    complianceType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(100),
          schemaPattern_3,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(AssessmentStatus)),
    assessmentReportsDestination: Schema_optionalKey(
      optionalRestJsonMember(AssessmentReportsDestination),
    ),
    scope: Schema_optionalKey(optionalRestJsonMember(Scope)),
    roles: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Role).annotate({ format: "password" }),
      ),
    ),
    delegations: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Delegation)),
    ),
    creationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastUpdated: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "AssessmentMetadata" }),
);

export type AssessmentMetadata = typeof AssessmentMetadata.Type;

export const CreateAssessmentFrameworkRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(300),
        schemaPattern_4,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
            schemaPattern_3,
          ),
        ),
      ),
      complianceType: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(100),
            schemaPattern_3,
          ),
        ),
      ),
      controlSets: Schema_Array(CreateAssessmentFrameworkControlSet).check(
        Schema_isMinLength(1),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateAssessmentFrameworkRequest =
  typeof CreateAssessmentFrameworkRequest.Type;

export const UpdateAssessmentFrameworkRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      frameworkId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(300),
        schemaPattern_4,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
            schemaPattern_3,
          ),
        ),
      ),
      complianceType: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(100),
            schemaPattern_3,
          ),
        ),
      ),
      controlSets: Schema_Array(UpdateAssessmentFrameworkControlSet).check(
        Schema_isMinLength(1),
      ),
    }),
  );

export type UpdateAssessmentFrameworkRequest =
  typeof UpdateAssessmentFrameworkRequest.Type;

export const CreateAssessmentReportResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assessmentReport: Schema_optionalKey(
        optionalRestJsonMember(AssessmentReport),
      ),
    }),
  );

export type CreateAssessmentReportResponseContent =
  typeof CreateAssessmentReportResponseContent.Type;

export const ListAssessmentReportsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assessmentReports: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AssessmentReportMetadata)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
            schemaPattern_8,
          ),
        ),
      ),
    }),
  );

export type ListAssessmentReportsResponseContent =
  typeof ListAssessmentReportsResponseContent.Type;

export const GetChangeLogsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      changeLogs: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ChangeLog)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
            schemaPattern_8,
          ),
        ),
      ),
    }),
);

export type GetChangeLogsResponseContent =
  typeof GetChangeLogsResponseContent.Type;

export const GetEvidenceResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    evidence: Schema_optionalKey(optionalRestJsonMember(Evidence)),
  }),
);

export type GetEvidenceResponseContent = typeof GetEvidenceResponseContent.Type;

export const GetEvidenceByEvidenceFolderResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      evidence: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Evidence)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
            schemaPattern_8,
          ),
        ),
      ),
    }),
  );

export type GetEvidenceByEvidenceFolderResponseContent =
  typeof GetEvidenceByEvidenceFolderResponseContent.Type;

export const ListAssessmentControlInsightsByControlDomainResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      controlInsightsByAssessment: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ControlInsightsMetadataByAssessmentItem),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
            schemaPattern_8,
          ),
        ),
      ),
    }),
  );

export type ListAssessmentControlInsightsByControlDomainResponseContent =
  typeof ListAssessmentControlInsightsByControlDomainResponseContent.Type;

export const ListControlDomainInsightsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      controlDomainInsights: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ControlDomainInsights)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
            schemaPattern_8,
          ),
        ),
      ),
    }),
  );

export type ListControlDomainInsightsResponseContent =
  typeof ListControlDomainInsightsResponseContent.Type;

export const ListControlDomainInsightsByAssessmentResponseContent =
  ListControlDomainInsightsResponseContent;

export type ListControlDomainInsightsByAssessmentResponseContent =
  typeof ListControlDomainInsightsByAssessmentResponseContent.Type;

export const ListControlInsightsByControlDomainResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      controlInsightsMetadata: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ControlInsightsMetadataItem)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
            schemaPattern_8,
          ),
        ),
      ),
    }),
  );

export type ListControlInsightsByControlDomainResponseContent =
  typeof ListControlInsightsByControlDomainResponseContent.Type;

export const ListAssessmentFrameworkShareRequestsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assessmentFrameworkShareRequests: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AssessmentFrameworkShareRequest)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
            schemaPattern_8,
          ),
        ),
      ),
    }),
  );

export type ListAssessmentFrameworkShareRequestsResponseContent =
  typeof ListAssessmentFrameworkShareRequestsResponseContent.Type;

export const StartAssessmentFrameworkShareResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assessmentFrameworkShareRequest: Schema_optionalKey(
        optionalRestJsonMember(AssessmentFrameworkShareRequest),
      ),
    }),
  );

export type StartAssessmentFrameworkShareResponseContent =
  typeof StartAssessmentFrameworkShareResponseContent.Type;

export const UpdateAssessmentFrameworkShareResponseContent =
  StartAssessmentFrameworkShareResponseContent;

export type UpdateAssessmentFrameworkShareResponseContent =
  typeof UpdateAssessmentFrameworkShareResponseContent.Type;

export const UpdateAssessmentControlResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      control: Schema_optionalKey(optionalRestJsonMember(AssessmentControl)),
    }),
  );

export type UpdateAssessmentControlResponseContent =
  typeof UpdateAssessmentControlResponseContent.Type;

export const AssessmentControlSet = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(300),
          schemaPattern_3,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_10,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(ControlSetStatus)),
    roles: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Role).annotate({ format: "password" }),
      ),
    ),
    controls: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AssessmentControl)),
    ),
    delegations: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Delegation)),
    ),
    systemEvidenceCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    manualEvidenceCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "AssessmentControlSet" }),
);

export type AssessmentControlSet = typeof AssessmentControlSet.Type;

export const UpdateSettingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    snsTopic: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(4),
          Schema_isMaxCodePoints(2048),
          schemaPattern_19,
        ),
      ),
    ),
    defaultAssessmentReportsDestination: Schema_optionalKey(
      optionalRestJsonMember(AssessmentReportsDestination),
    ),
    defaultProcessOwners: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Role).annotate({ format: "password" }),
      ),
    ),
    kmsKey: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(7),
          Schema_isMaxCodePoints(2048),
          schemaPattern_16,
        ),
      ),
    ),
    evidenceFinderEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    deregistrationPolicy: Schema_optionalKey(
      optionalRestJsonMember(DeregistrationPolicy),
    ),
    defaultExportDestination: Schema_optionalKey(
      optionalRestJsonMember(DefaultExportDestination),
    ),
  }),
);

export type UpdateSettingsRequest = typeof UpdateSettingsRequest.Type;

export const CreateControlMappingSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(300)),
      ),
    ),
    sourceDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_3,
        ),
      ),
    ),
    sourceSetUpOption: Schema_optionalKey(
      optionalRestJsonMember(SourceSetUpOption),
    ),
    sourceType: Schema_optionalKey(optionalRestJsonMember(SourceType)),
    sourceKeyword: Schema_optionalKey(optionalRestJsonMember(SourceKeyword)),
    sourceFrequency: Schema_optionalKey(
      optionalRestJsonMember(SourceFrequency),
    ),
    troubleshootingText: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_3,
        ),
      ),
    ),
  }).annotate({ identifier: "CreateControlMappingSource" }),
);

export type CreateControlMappingSource = typeof CreateControlMappingSource.Type;

export const ControlMappingSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    sourceName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(300)),
      ),
    ),
    sourceDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_3,
        ),
      ),
    ),
    sourceSetUpOption: Schema_optionalKey(
      optionalRestJsonMember(SourceSetUpOption),
    ),
    sourceType: Schema_optionalKey(optionalRestJsonMember(SourceType)),
    sourceKeyword: Schema_optionalKey(optionalRestJsonMember(SourceKeyword)),
    sourceFrequency: Schema_optionalKey(
      optionalRestJsonMember(SourceFrequency),
    ),
    troubleshootingText: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_3,
        ),
      ),
    ),
  }).annotate({ identifier: "ControlMappingSource" }),
);

export type ControlMappingSource = typeof ControlMappingSource.Type;

export const Settings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    isAwsOrgEnabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    snsTopic: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_31,
        ),
      ),
    ),
    defaultAssessmentReportsDestination: Schema_optionalKey(
      optionalRestJsonMember(AssessmentReportsDestination),
    ),
    defaultProcessOwners: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Role).annotate({ format: "password" }),
      ),
    ),
    kmsKey: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(7),
          Schema_isMaxCodePoints(2048),
          schemaPattern_16,
        ),
      ),
    ),
    evidenceFinderEnablement: Schema_optionalKey(
      optionalRestJsonMember(EvidenceFinderEnablement),
    ),
    deregistrationPolicy: Schema_optionalKey(
      optionalRestJsonMember(DeregistrationPolicy),
    ),
    defaultExportDestination: Schema_optionalKey(
      optionalRestJsonMember(DefaultExportDestination),
    ),
  }).annotate({ identifier: "Settings" }),
);

export type Settings = typeof Settings.Type;

export const BatchCreateDelegationByAssessmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      delegations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Delegation)),
      ),
      errors: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(BatchCreateDelegationByAssessmentError).annotate({
            format: "password",
          }),
        ),
      ),
    }),
  );

export type BatchCreateDelegationByAssessmentResponseContent =
  typeof BatchCreateDelegationByAssessmentResponseContent.Type;

export const ListAssessmentsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      assessmentMetadata: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AssessmentMetadataItem)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
            schemaPattern_8,
          ),
        ),
      ),
    }),
);

export type ListAssessmentsResponseContent =
  typeof ListAssessmentsResponseContent.Type;

export const UpdateAssessmentControlSetStatusResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      controlSet: Schema_optionalKey(
        optionalRestJsonMember(AssessmentControlSet),
      ),
    }),
  );

export type UpdateAssessmentControlSetStatusResponseContent =
  typeof UpdateAssessmentControlSetStatusResponseContent.Type;

export const AssessmentFramework = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_15,
        ),
      ),
    ),
    metadata: Schema_optionalKey(optionalRestJsonMember(FrameworkMetadata)),
    controlSets: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AssessmentControlSet)),
    ),
  }).annotate({ identifier: "AssessmentFramework", format: "password" }),
);

export type AssessmentFramework = typeof AssessmentFramework.Type;

export const CreateControlRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(300),
      schemaPattern_4,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_3,
        ),
      ),
    ),
    testingInformation: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_3,
        ),
      ),
    ),
    actionPlanTitle: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(300),
          schemaPattern_3,
        ),
      ),
    ),
    actionPlanInstructions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_3,
        ),
      ),
    ),
    controlMappingSources: Schema_Array(CreateControlMappingSource).check(
      Schema_isMinLength(1),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateControlRequest = typeof CreateControlRequest.Type;

export const UpdateControlRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    controlId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(300),
      schemaPattern_4,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_3,
        ),
      ),
    ),
    testingInformation: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_3,
        ),
      ),
    ),
    actionPlanTitle: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(300),
          schemaPattern_3,
        ),
      ),
    ),
    actionPlanInstructions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_3,
        ),
      ),
    ),
    controlMappingSources: Schema_Array(ControlMappingSource).check(
      Schema_isMinLength(1),
    ),
  }),
);

export type UpdateControlRequest = typeof UpdateControlRequest.Type;

export const Control = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_15,
        ),
      ),
    ),
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    type: Schema_optionalKey(optionalRestJsonMember(ControlType)),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(300),
          schemaPattern_4,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_3,
        ),
      ),
    ),
    testingInformation: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_3,
        ),
      ),
    ),
    actionPlanTitle: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(300),
          schemaPattern_3,
        ),
      ),
    ),
    actionPlanInstructions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_3,
        ),
      ),
    ),
    controlSources: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_27,
        ),
      ),
    ),
    controlMappingSources: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ControlMappingSource).check(Schema_isMinLength(1)),
      ),
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastUpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    createdBy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_23,
        ),
      ),
    ),
    lastUpdatedBy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_23,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    state: Schema_optionalKey(optionalRestJsonMember(ControlState)),
  }).annotate({ identifier: "Control" }),
);

export type Control = typeof Control.Type;

export const GetSettingsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    settings: Schema_optionalKey(optionalRestJsonMember(Settings)),
  }),
);

export type GetSettingsResponseContent = typeof GetSettingsResponseContent.Type;

export const UpdateSettingsResponseContent = GetSettingsResponseContent;

export type UpdateSettingsResponseContent =
  typeof UpdateSettingsResponseContent.Type;

export const Assessment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_15,
        ),
      ),
    ),
    awsAccount: Schema_optionalKey(optionalRestJsonMember(AWSAccount)),
    metadata: Schema_optionalKey(optionalRestJsonMember(AssessmentMetadata)),
    framework: Schema_optionalKey(optionalRestJsonMember(AssessmentFramework)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "Assessment" }),
);

export type Assessment = typeof Assessment.Type;

export const CreateControlResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      control: Schema_optionalKey(optionalRestJsonMember(Control)),
    }),
);

export type CreateControlResponseContent =
  typeof CreateControlResponseContent.Type;

export const GetControlResponseContent = CreateControlResponseContent;

export type GetControlResponseContent = typeof GetControlResponseContent.Type;

export const UpdateControlResponseContent = CreateControlResponseContent;

export type UpdateControlResponseContent =
  typeof UpdateControlResponseContent.Type;

export const ControlSet = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(300),
          schemaPattern_25,
        ),
      ),
    ),
    controls: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Control).check(Schema_isMinLength(1)),
      ),
    ),
  }).annotate({ identifier: "ControlSet" }),
);

export type ControlSet = typeof ControlSet.Type;

export const CreateAssessmentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      assessment: Schema_optionalKey(optionalRestJsonMember(Assessment)),
    }),
);

export type CreateAssessmentResponseContent =
  typeof CreateAssessmentResponseContent.Type;

export const GetAssessmentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      assessment: Schema_optionalKey(optionalRestJsonMember(Assessment)),
      userRole: Schema_optionalKey(optionalRestJsonMember(Role)),
    }),
);

export type GetAssessmentResponseContent =
  typeof GetAssessmentResponseContent.Type;

export const UpdateAssessmentResponseContent = CreateAssessmentResponseContent;

export type UpdateAssessmentResponseContent =
  typeof UpdateAssessmentResponseContent.Type;

export const UpdateAssessmentStatusResponseContent =
  CreateAssessmentResponseContent;

export type UpdateAssessmentStatusResponseContent =
  typeof UpdateAssessmentStatusResponseContent.Type;

export const Framework = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_15,
        ),
      ),
    ),
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(300),
          schemaPattern_4,
        ),
      ),
    ),
    type: Schema_optionalKey(optionalRestJsonMember(FrameworkType)),
    complianceType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(100),
          schemaPattern_3,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1000),
          schemaPattern_3,
        ),
      ),
    ),
    logo: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_26,
        ),
      ),
    ),
    controlSources: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_27,
        ),
      ),
    ),
    controlSets: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ControlSet)
          .annotate({ format: "password" })
          .check(Schema_isMinLength(1)),
      ),
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastUpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    createdBy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_23,
        ),
      ),
    ),
    lastUpdatedBy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_23,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "Framework" }),
);

export type Framework = typeof Framework.Type;

export const CreateAssessmentFrameworkResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      framework: Schema_optionalKey(optionalRestJsonMember(Framework)),
    }),
  );

export type CreateAssessmentFrameworkResponseContent =
  typeof CreateAssessmentFrameworkResponseContent.Type;

export const GetAssessmentFrameworkResponseContent =
  CreateAssessmentFrameworkResponseContent;

export type GetAssessmentFrameworkResponseContent =
  typeof GetAssessmentFrameworkResponseContent.Type;

export const UpdateAssessmentFrameworkResponseContent =
  CreateAssessmentFrameworkResponseContent;

export type UpdateAssessmentFrameworkResponseContent =
  typeof UpdateAssessmentFrameworkResponseContent.Type;
