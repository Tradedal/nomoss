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
  isMinProperties,
  isPattern,
  isPropertyNames,
  isUnique,
  Json,
  Never,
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
  isPattern(new globalThis.RegExp("^[0-9a-f]{32}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]*:wellarchitected:[a-z]{2}(-gov)?-[a-z]+-\\d:\\d{12}:profile\\/[a-z0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws([a-z0-9-]+)?:wellarchitected:[a-z0-9-]{6,64}:\\d{12}:agent-profile\\/([a-zA-Z0-9_-]+)$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\x21-\\x7E]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(?:(?!\\$\\{[a-zA-Z]+:)[\\P{C}])+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(?:(?!\\$\\{[a-zA-Z]+:)[\\P{C}])*$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:([a-z\\-]+):iam::\\d{12}:role\\/(service-role\\/)?[a-zA-Z0-9+=,.@\\-_]+$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\x00-\\x7F]*$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9-]+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[A-Za-z0-9-_.,:/()@!&?#+'\u2019\\s]+$", "u"),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-us-gov|-iso(-[a-z])?|-cn)?:wellarchitected:[a-z]{2}(-gov|-iso([a-z])?)?-[a-z]+-\\d:\\d{12}:(review-template)\\/[a-f0-9]{32}$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^(|(https?|ftp):\\/\\/[^\\s/$.?#].[^\\s]*)$", "u"),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\\d:\\d{12}:\\/applications\\/[a-z0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws([a-z0-9-]+)?:wellarchitected:[a-z0-9-]{6,64}:\\d{12}:agent-recommendation\\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$", "u"),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9+\\/=_-]+$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^(?:(?!\\$\\{[a-zA-Z]+:)[\\P{C}\\r\\n])+$", "u"),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:[^:]+:s3:::.+$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9_-]+$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\p{L}\\p{N}\\p{Z}_.:/=+@-]+$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\P{C}]+$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\P{C}]*$", "u")),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+$", "u")),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z]{2}(-gov)?-[a-z]+-\\d+$", "u")),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(ou-[a-z0-9]{4,32}-[a-z0-9]{8,32}|r-[a-z0-9]{4,32})$",
      "u",
    ),
  ),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^(?:(?!\\$\\{[a-zA-Z]+:)[\\P{C}\\r\\n])*$", "u"),
  ),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$", "u")),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z]{2}-[a-z]+-\\d{1}$", "u")),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Z][A-Z0-9_]*$", "u")),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(r-[a-z0-9]{4,32}|ou-[a-z0-9]{4,32}-[a-z0-9]{8,32})$",
      "u",
    ),
  ),
);

export const AssociateLensesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkloadId: Schema_String.check(
      isMinCodePoints(32),
      isMaxCodePoints(32),
      schemaPattern,
    ),
    LensAliases: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).check(isMinLength(1)),
  }),
);

export type AssociateLensesInput = typeof AssociateLensesInput.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String,
    ResourceId: Schema_String,
    ResourceType: Schema_String,
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = ConflictException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String,
    QuotaCode: optionalKey(optionalRestJsonMember(Schema_String)),
    ServiceCode: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const AssociateProfilesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkloadId: Schema_String.check(
      isMinCodePoints(32),
      isMaxCodePoints(32),
      schemaPattern,
    ),
    ProfileArns: Schema_Array(
      Schema_String.check(isMaxCodePoints(2084), schemaPattern_2),
    ).check(isMinLength(1)),
  }),
);

export type AssociateProfilesInput = typeof AssociateProfilesInput.Type;

export const CreateAgentBasicProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      createdBy: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      lastModifiedBy: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
      lastModifiedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      arn: Schema_String.check(isMaxCodePoints(2048), schemaPattern_3),
    }),
  );

export type CreateAgentBasicProfileResponseContent =
  typeof CreateAgentBasicProfileResponseContent.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Message: Schema_String,
      ResourceId: optionalKey(optionalRestJsonMember(Schema_String)),
      ResourceType: optionalKey(optionalRestJsonMember(Schema_String)),
      QuotaCode: Schema_String,
      ServiceCode: Schema_String,
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const CreateLensShareInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LensAlias: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    SharedWith: Schema_String.check(isMinCodePoints(12), isMaxCodePoints(2048)),
    ClientRequestToken: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_10,
    ),
  }),
);

export type CreateLensShareInput = typeof CreateLensShareInput.Type;

export const CreateLensShareResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ShareId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }),
);

export type CreateLensShareResponseContent =
  typeof CreateLensShareResponseContent.Type;

export const CreateLensVersionInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LensAlias: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    LensVersion: Schema_String.check(isMinLength(1), isMaxCodePoints(32)),
    IsMajorVersion: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    ClientRequestToken: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_10,
    ),
  }),
);

export type CreateLensVersionInput = typeof CreateLensVersionInput.Type;

export const CreateLensVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LensArn: optionalKey(optionalRestJsonMember(Schema_String)),
      LensVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(32)),
        ),
      ),
    }),
  );

export type CreateLensVersionResponseContent =
  typeof CreateLensVersionResponseContent.Type;

export const CreateMilestoneInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkloadId: Schema_String.check(
      isMinCodePoints(32),
      isMaxCodePoints(32),
      schemaPattern,
    ),
    MilestoneName: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(100),
    ),
    ClientRequestToken: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_10,
    ),
  }),
);

export type CreateMilestoneInput = typeof CreateMilestoneInput.Type;

export const CreateMilestoneResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      WorkloadId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(32),
            isMaxCodePoints(32),
            schemaPattern,
          ),
        ),
      ),
      MilestoneNumber: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
    }),
);

export type CreateMilestoneResponseContent =
  typeof CreateMilestoneResponseContent.Type;

export const CreateProfileResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ProfileArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMaxCodePoints(2084), schemaPattern_2),
        ),
      ),
      ProfileVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(32),
            schemaPattern_11,
          ),
        ),
      ),
    }),
);

export type CreateProfileResponseContent =
  typeof CreateProfileResponseContent.Type;

export const CreateProfileShareInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProfileArn: Schema_String.check(isMaxCodePoints(2084), schemaPattern_2),
    SharedWith: Schema_String.check(isMinCodePoints(12), isMaxCodePoints(2048)),
    ClientRequestToken: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_10,
    ),
  }),
);

export type CreateProfileShareInput = typeof CreateProfileShareInput.Type;

export const CreateProfileShareResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ShareId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ProfileArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMaxCodePoints(2084), schemaPattern_2),
        ),
      ),
    }),
  );

export type CreateProfileShareResponseContent =
  typeof CreateProfileShareResponseContent.Type;

export const CreateReviewTemplateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TemplateArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(50),
            isMaxCodePoints(250),
            schemaPattern_13,
          ),
        ),
      ),
    }),
  );

export type CreateReviewTemplateResponseContent =
  typeof CreateReviewTemplateResponseContent.Type;

export const CreateTemplateShareInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TemplateArn: Schema_String.check(
      isMinCodePoints(50),
      isMaxCodePoints(250),
      schemaPattern_13,
    ),
    SharedWith: Schema_String.check(isMinCodePoints(12), isMaxCodePoints(2048)),
    ClientRequestToken: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_10,
    ),
  }),
);

export type CreateTemplateShareInput = typeof CreateTemplateShareInput.Type;

export const CreateTemplateShareResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TemplateArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(50),
            isMaxCodePoints(250),
            schemaPattern_13,
          ),
        ),
      ),
      ShareId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }),
  );

export type CreateTemplateShareResponseContent =
  typeof CreateTemplateShareResponseContent.Type;

export const CreateWorkloadResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      WorkloadId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(32),
            isMaxCodePoints(32),
            schemaPattern,
          ),
        ),
      ),
      WorkloadArn: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type CreateWorkloadResponseContent =
  typeof CreateWorkloadResponseContent.Type;

export const CreateWorkloadShareResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WorkloadId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(32),
            isMaxCodePoints(32),
            schemaPattern,
          ),
        ),
      ),
      ShareId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }),
  );

export type CreateWorkloadShareResponseContent =
  typeof CreateWorkloadShareResponseContent.Type;

export const DeleteAgentContextRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    profileArn: Schema_String.check(isMaxCodePoints(2048), schemaPattern_3),
    id: Schema_String.check(schemaPattern_8),
  }),
);

export type DeleteAgentContextRequest = typeof DeleteAgentContextRequest.Type;

export const DeleteAgentGoalRequest = DeleteAgentContextRequest;

export type DeleteAgentGoalRequest = typeof DeleteAgentGoalRequest.Type;

export const DeleteAgentOrganizationalReportRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      reportId: Schema_String.check(schemaPattern_8),
    }),
  );

export type DeleteAgentOrganizationalReportRequest =
  typeof DeleteAgentOrganizationalReportRequest.Type;

export const DeleteAgentProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    profileArn: Schema_String.check(isMaxCodePoints(2048), schemaPattern_3),
  }),
);

export type DeleteAgentProfileRequest = typeof DeleteAgentProfileRequest.Type;

export const DeleteAgentProfilePolicyRequest = DeleteAgentProfileRequest;

export type DeleteAgentProfilePolicyRequest =
  typeof DeleteAgentProfilePolicyRequest.Type;

export const DeleteAgentRecommendationPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      recommendationArn: Schema_String.check(
        isMaxCodePoints(2048),
        schemaPattern_17,
      ),
    }),
  );

export type DeleteAgentRecommendationPolicyRequest =
  typeof DeleteAgentRecommendationPolicyRequest.Type;

export const DeleteLensShareInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ShareId: Schema_String.check(schemaPattern),
    LensAlias: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ClientRequestToken: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_10,
    ),
  }),
);

export type DeleteLensShareInput = typeof DeleteLensShareInput.Type;

export const DeleteProfileInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProfileArn: Schema_String.check(isMaxCodePoints(2084), schemaPattern_2),
    ClientRequestToken: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_10,
    ),
  }),
);

export type DeleteProfileInput = typeof DeleteProfileInput.Type;

export const DeleteProfileShareInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ShareId: Schema_String.check(schemaPattern),
    ProfileArn: Schema_String.check(isMaxCodePoints(2084), schemaPattern_2),
    ClientRequestToken: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_10,
    ),
  }),
);

export type DeleteProfileShareInput = typeof DeleteProfileShareInput.Type;

export const DeleteReviewTemplateInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TemplateArn: Schema_String.check(
      isMinCodePoints(50),
      isMaxCodePoints(250),
      schemaPattern_13,
    ),
    ClientRequestToken: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_10,
    ),
  }),
);

export type DeleteReviewTemplateInput = typeof DeleteReviewTemplateInput.Type;

export const DeleteTemplateShareInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ShareId: Schema_String.check(schemaPattern),
    TemplateArn: Schema_String.check(
      isMinCodePoints(50),
      isMaxCodePoints(250),
      schemaPattern_13,
    ),
    ClientRequestToken: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_10,
    ),
  }),
);

export type DeleteTemplateShareInput = typeof DeleteTemplateShareInput.Type;

export const DeleteWorkloadInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkloadId: Schema_String.check(
      isMinCodePoints(32),
      isMaxCodePoints(32),
      schemaPattern,
    ),
    ClientRequestToken: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_10,
    ),
  }),
);

export type DeleteWorkloadInput = typeof DeleteWorkloadInput.Type;

export const DeleteWorkloadShareInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ShareId: Schema_String.check(schemaPattern),
    WorkloadId: Schema_String.check(
      isMinCodePoints(32),
      isMaxCodePoints(32),
      schemaPattern,
    ),
    ClientRequestToken: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_10,
    ),
  }),
);

export type DeleteWorkloadShareInput = typeof DeleteWorkloadShareInput.Type;

export const DisassociateLensesInput = AssociateLensesInput;

export type DisassociateLensesInput = typeof DisassociateLensesInput.Type;

export const DisassociateProfilesInput = AssociateProfilesInput;

export type DisassociateProfilesInput = typeof DisassociateProfilesInput.Type;

export const ExportLensInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LensAlias: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    LensVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(32)),
      ),
    ),
  }),
);

export type ExportLensInput = typeof ExportLensInput.Type;

export const ExportLensResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LensJSON: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(2), isMaxCodePoints(500000)),
      ),
    ),
  }),
);

export type ExportLensResponseContent = typeof ExportLensResponseContent.Type;

export const GetAgentContextRequest = DeleteAgentContextRequest;

export type GetAgentContextRequest = typeof GetAgentContextRequest.Type;

export const GetAgentGoalRequest = DeleteAgentContextRequest;

export type GetAgentGoalRequest = typeof GetAgentGoalRequest.Type;

export const GetAgentOrganizationalReportRequest =
  DeleteAgentOrganizationalReportRequest;

export type GetAgentOrganizationalReportRequest =
  typeof GetAgentOrganizationalReportRequest.Type;

export const GetAgentOrganizationalReportDataResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      downloadUrl: Schema_String,
      expiresAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type GetAgentOrganizationalReportDataResponseContent =
  typeof GetAgentOrganizationalReportDataResponseContent.Type;

export const GetAgentPreferencesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Never),
);

export type GetAgentPreferencesRequest = typeof GetAgentPreferencesRequest.Type;

export const GetAgentProfileRequest = DeleteAgentProfileRequest;

export type GetAgentProfileRequest = typeof GetAgentProfileRequest.Type;

export const GetAgentProfilePolicyRequest = DeleteAgentProfileRequest;

export type GetAgentProfilePolicyRequest =
  typeof GetAgentProfilePolicyRequest.Type;

export const GetAgentProfilePolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      profileArn: Schema_String.check(isMaxCodePoints(2048), schemaPattern_3),
      policy: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(51200),
        schemaPattern_19,
      ),
    }),
  );

export type GetAgentProfilePolicyResponseContent =
  typeof GetAgentProfilePolicyResponseContent.Type;

export const GetAgentRecommendationGenerationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      profileArn: Schema_String.check(isMaxCodePoints(2048), schemaPattern_3),
      generationId: Schema_String.check(schemaPattern_8),
    }),
  );

export type GetAgentRecommendationGenerationRequest =
  typeof GetAgentRecommendationGenerationRequest.Type;

export const GetAgentRecommendationPolicyRequest =
  DeleteAgentRecommendationPolicyRequest;

export type GetAgentRecommendationPolicyRequest =
  typeof GetAgentRecommendationPolicyRequest.Type;

export const GetAgentRecommendationPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      recommendationArn: Schema_String.check(
        isMaxCodePoints(2048),
        schemaPattern_17,
      ),
      policy: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(51200),
        schemaPattern_19,
      ),
    }),
  );

export type GetAgentRecommendationPolicyResponseContent =
  typeof GetAgentRecommendationPolicyResponseContent.Type;

export const GetAnswerInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkloadId: Schema_String.check(
      isMinCodePoints(32),
      isMaxCodePoints(32),
      schemaPattern,
    ),
    LensAlias: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    QuestionId: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    MilestoneNumber: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
  }),
);

export type GetAnswerInput = typeof GetAnswerInput.Type;

export const Unit = GetAgentPreferencesRequest;

export type Unit = typeof Unit.Type;

export const GetLensInput = ExportLensInput;

export type GetLensInput = typeof GetLensInput.Type;

export const GetLensReviewInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkloadId: Schema_String.check(
      isMinCodePoints(32),
      isMaxCodePoints(32),
      schemaPattern,
    ),
    LensAlias: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    MilestoneNumber: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
  }),
);

export type GetLensReviewInput = typeof GetLensReviewInput.Type;

export const GetLensReviewReportInput = GetLensReviewInput;

export type GetLensReviewReportInput = typeof GetLensReviewReportInput.Type;

export const GetLensVersionDifferenceInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LensAlias: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      BaseLensVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(32)),
        ),
      ),
      TargetLensVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(32)),
        ),
      ),
    }),
);

export type GetLensVersionDifferenceInput =
  typeof GetLensVersionDifferenceInput.Type;

export const GetMilestoneInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkloadId: Schema_String.check(
      isMinCodePoints(32),
      isMaxCodePoints(32),
      schemaPattern,
    ),
    MilestoneNumber: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
  }),
);

export type GetMilestoneInput = typeof GetMilestoneInput.Type;

export const GetProfileInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProfileArn: Schema_String.check(isMaxCodePoints(2084), schemaPattern_2),
    ProfileVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(32),
          schemaPattern_11,
        ),
      ),
    ),
  }),
);

export type GetProfileInput = typeof GetProfileInput.Type;

export const GetProfileTemplateInput = GetAgentPreferencesRequest;

export type GetProfileTemplateInput = typeof GetProfileTemplateInput.Type;

export const GetReviewTemplateInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TemplateArn: Schema_String.check(
      isMinCodePoints(50),
      isMaxCodePoints(250),
      schemaPattern_13,
    ),
  }),
);

export type GetReviewTemplateInput = typeof GetReviewTemplateInput.Type;

export const GetReviewTemplateAnswerInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TemplateArn: Schema_String.check(
        isMinCodePoints(50),
        isMaxCodePoints(250),
        schemaPattern_13,
      ),
      LensAlias: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      QuestionId: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    }),
);

export type GetReviewTemplateAnswerInput =
  typeof GetReviewTemplateAnswerInput.Type;

export const GetReviewTemplateLensReviewInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TemplateArn: Schema_String.check(
        isMinCodePoints(50),
        isMaxCodePoints(250),
        schemaPattern_13,
      ),
      LensAlias: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    }),
  );

export type GetReviewTemplateLensReviewInput =
  typeof GetReviewTemplateLensReviewInput.Type;

export const GetWorkloadInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkloadId: Schema_String.check(
      isMinCodePoints(32),
      isMaxCodePoints(32),
      schemaPattern,
    ),
  }),
);

export type GetWorkloadInput = typeof GetWorkloadInput.Type;

export const ListAgentContextsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    profileArn: Schema_String.check(isMaxCodePoints(2048), schemaPattern_3),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), schemaPattern_20),
      ),
    ),
  }),
);

export type ListAgentContextsRequest = typeof ListAgentContextsRequest.Type;

export const ListAgentGoalsRequest = ListAgentContextsRequest;

export type ListAgentGoalsRequest = typeof ListAgentGoalsRequest.Type;

export const ListAgentProfilesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), schemaPattern_20),
      ),
    ),
  }),
);

export type ListAgentProfilesRequest = typeof ListAgentProfilesRequest.Type;

export const ListCheckDetailsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkloadId: Schema_String.check(
      isMinCodePoints(32),
      isMaxCodePoints(32),
      schemaPattern,
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
    ),
    MaxResults: optionalKey(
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
    LensArn: Schema_String,
    PillarId: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    QuestionId: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ChoiceId: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
  }),
);

export type ListCheckDetailsInput = typeof ListCheckDetailsInput.Type;

export const ListCheckSummariesInput = ListCheckDetailsInput;

export type ListCheckSummariesInput = typeof ListCheckSummariesInput.Type;

export const ListLensReviewsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkloadId: Schema_String.check(
      isMinCodePoints(32),
      isMaxCodePoints(32),
      schemaPattern,
    ),
    MilestoneNumber: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
    ),
    MaxResults: optionalKey(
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
  }),
);

export type ListLensReviewsInput = typeof ListLensReviewsInput.Type;

export const ListMilestonesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkloadId: Schema_String.check(
      isMinCodePoints(32),
      isMaxCodePoints(32),
      schemaPattern,
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
    ),
    MaxResults: optionalKey(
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
  }),
);

export type ListMilestonesInput = typeof ListMilestonesInput.Type;

export const ListNotificationsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkloadId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(32),
          isMaxCodePoints(32),
          schemaPattern,
        ),
      ),
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
    ),
    MaxResults: optionalKey(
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
    ResourceArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(50),
          isMaxCodePoints(250),
          schemaPattern_13,
        ),
      ),
    ),
  }),
);

export type ListNotificationsInput = typeof ListNotificationsInput.Type;

export const ListProfileNotificationsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      WorkloadId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(32),
            isMaxCodePoints(32),
            schemaPattern,
          ),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
      ),
      MaxResults: optionalKey(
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
    }),
);

export type ListProfileNotificationsInput =
  typeof ListProfileNotificationsInput.Type;

export const ListReviewTemplateAnswersInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TemplateArn: Schema_String.check(
        isMinCodePoints(50),
        isMaxCodePoints(250),
        schemaPattern_13,
      ),
      LensAlias: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      PillarId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
      ),
      MaxResults: optionalKey(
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
    }),
);

export type ListReviewTemplateAnswersInput =
  typeof ListReviewTemplateAnswersInput.Type;

export const ListReviewTemplatesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
    ),
    MaxResults: optionalKey(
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
  }),
);

export type ListReviewTemplatesInput = typeof ListReviewTemplatesInput.Type;

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkloadArn: Schema_String,
  }),
);

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const ListWorkloadsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkloadNamePrefix: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(100))),
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
    ),
    MaxResults: optionalKey(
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
  }),
);

export type ListWorkloadsInput = typeof ListWorkloadsInput.Type;

export const PutAgentProfilePolicyRequest =
  GetAgentProfilePolicyResponseContent;

export type PutAgentProfilePolicyRequest =
  typeof PutAgentProfilePolicyRequest.Type;

export const PutAgentRecommendationPolicyRequest =
  GetAgentRecommendationPolicyResponseContent;

export type PutAgentRecommendationPolicyRequest =
  typeof PutAgentRecommendationPolicyRequest.Type;

export const SendAgentOrganizationalReportDataToS3ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      deliveredTo: Schema_String,
    }),
  );

export type SendAgentOrganizationalReportDataToS3ResponseContent =
  typeof SendAgentOrganizationalReportDataToS3ResponseContent.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkloadArn: Schema_String,
    TagKeys: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_24,
      ),
    ).check(isMinLength(1), isMaxLength(50)),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const UpdateReviewTemplateInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TemplateArn: Schema_String.check(
      isMinCodePoints(50),
      isMaxCodePoints(250),
      schemaPattern_13,
    ),
    TemplateName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(100),
          schemaPattern_12,
        ),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(250),
          schemaPattern_12,
        ),
      ),
    ),
    Notes: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(2084))),
    ),
    LensesToAssociate: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    LensesToDisassociate: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
  }),
);

export type UpdateReviewTemplateInput = typeof UpdateReviewTemplateInput.Type;

export const UpgradeLensReviewInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkloadId: Schema_String.check(
      isMinCodePoints(32),
      isMaxCodePoints(32),
      schemaPattern,
    ),
    LensAlias: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    MilestoneName: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(100),
    ),
    ClientRequestToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_10,
        ),
      ),
    ),
  }),
);

export type UpgradeLensReviewInput = typeof UpgradeLensReviewInput.Type;

export const UpgradeProfileVersionInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkloadId: Schema_String.check(
      isMinCodePoints(32),
      isMaxCodePoints(32),
      schemaPattern,
    ),
    ProfileArn: Schema_String.check(isMaxCodePoints(2084), schemaPattern_2),
    MilestoneName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(100)),
      ),
    ),
    ClientRequestToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_10,
        ),
      ),
    ),
  }),
);

export type UpgradeProfileVersionInput = typeof UpgradeProfileVersionInput.Type;

export const UpgradeReviewTemplateLensReviewInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TemplateArn: Schema_String.check(
        isMinCodePoints(50),
        isMaxCodePoints(250),
        schemaPattern_13,
      ),
      LensAlias: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ClientRequestToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_10,
          ),
        ),
      ),
    }),
  );

export type UpgradeReviewTemplateLensReviewInput =
  typeof UpgradeReviewTemplateLensReviewInput.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String,
    Message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_27,
    ),
    value: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_27,
    ),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const ContextType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContextType" }),
);

export type ContextType = typeof ContextType.Type;

export const Pillar = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Pillar" }),
);

export type Pillar = typeof Pillar.Type;

export const FieldErrors = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
  ).check(
    isMaxProperties(100).annotate({
      expected: "a value with at most 100 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    ).annotate({
      identifier: "FieldErrors",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type FieldErrors = typeof FieldErrors.Type;

export const OrganizationalReportState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OrganizationalReportState" }),
);

export type OrganizationalReportState = typeof OrganizationalReportState.Type;

export const AggregationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: Schema_String.check(schemaPattern_18),
    regions: Schema_Array(
      Schema_String.check(isMaxCodePoints(64), schemaPattern_32),
    ).check(
      isMinLength(0),
      isMaxLength(25),
      isUnique().annotate({ expected: "an array with unique items" }),
    ),
    accessRoleArn: Schema_String.check(isMaxCodePoints(2048), schemaPattern_9),
  }).annotate({ identifier: "AggregationConfiguration" }),
);

export type AggregationConfiguration = typeof AggregationConfiguration.Type;

export const ProfileQuestionUpdate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    QuestionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    SelectedChoiceIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMinLength(1), isMaxCodePoints(64))),
      ),
    ),
  }).annotate({ identifier: "ProfileQuestionUpdate" }),
);

export type ProfileQuestionUpdate = typeof ProfileQuestionUpdate.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String.check(isMaxCodePoints(256))).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_24,
      ),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const WorkloadEnvironment = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WorkloadEnvironment" }),
);

export type WorkloadEnvironment = typeof WorkloadEnvironment.Type;

export const PermissionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PermissionType" }),
);

export type PermissionType = typeof PermissionType.Type;

export const LensStatusType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LensStatusType" }),
);

export type LensStatusType = typeof LensStatusType.Type;

export const OrganizationalReportFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OrganizationalReportFormat" }),
);

export type OrganizationalReportFormat = typeof OrganizationalReportFormat.Type;

export const ProfileType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProfileType" }),
);

export type ProfileType = typeof ProfileType.Type;

export const RemediationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RemediationType" }),
);

export type RemediationType = typeof RemediationType.Type;

export const RecommendationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecommendationType" }),
);

export type RecommendationType = typeof RecommendationType.Type;

export const Priority = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Priority" }),
);

export type Priority = typeof Priority.Type;

export const Effort = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Effort" }),
);

export type Effort = typeof Effort.Type;

export const RecommendationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecommendationStatus" }),
);

export type RecommendationStatus = typeof RecommendationStatus.Type;

export const RecommendationState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecommendationState" }),
);

export type RecommendationState = typeof RecommendationState.Type;

export const ImpactCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ImpactCategory" }),
);

export type ImpactCategory = typeof ImpactCategory.Type;

export const Roi = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    estimate: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(2), isMaxCodePoints(40)),
      ),
    ),
    detail: Schema_String.check(isMinCodePoints(30), isMaxCodePoints(300)),
  }).annotate({ identifier: "Roi" }),
);

export type Roi = typeof Roi.Type;

export const Insight = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    usagePattern: Schema_String.check(
      isMinCodePoints(100),
      isMaxCodePoints(2000),
    ),
    signalsDetected: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(30), isMaxCodePoints(1500)),
      ),
    ),
  }).annotate({ identifier: "Insight" }),
);

export type Insight = typeof Insight.Type;

export const RemediationSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    recommendation: Schema_String.check(
      isMinCodePoints(80),
      isMaxCodePoints(240),
    ),
    steps: Schema_Array(
      Schema_String.check(isMinCodePoints(20), isMaxCodePoints(200)),
    ).check(isMinLength(1), isMaxLength(5)),
  }).annotate({ identifier: "RemediationSummary" }),
);

export type RemediationSummary = typeof RemediationSummary.Type;

export const RecommendationSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecommendationSource" }),
);

export type RecommendationSource = typeof RecommendationSource.Type;

export const RecommendationGoal = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    title: Schema_String,
  }).annotate({ identifier: "RecommendationGoal" }),
);

export type RecommendationGoal = typeof RecommendationGoal.Type;

export const GenerationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GenerationStatus" }),
);

export type GenerationStatus = typeof GenerationStatus.Type;

export const GenerationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GenerationType" }),
);

export type GenerationType = typeof GenerationType.Type;

export const ErrorDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    code: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ErrorDetails" }),
);

export type ErrorDetails = typeof ErrorDetails.Type;

export const Progress = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    stepsCompleted: Schema_Number.check(Schema_isFinite()),
    totalSteps: Schema_Number.check(Schema_isFinite()),
    completionPercentage: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "Progress" }),
);

export type Progress = typeof Progress.Type;

export const ReportFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReportFormat" }),
);

export type ReportFormat = typeof ReportFormat.Type;

export const OrganizationSharingStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OrganizationSharingStatus" }),
);

export type OrganizationSharingStatus = typeof OrganizationSharingStatus.Type;

export const DiscoveryIntegrationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DiscoveryIntegrationStatus" }),
);

export type DiscoveryIntegrationStatus = typeof DiscoveryIntegrationStatus.Type;

export const LensReviewReport = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LensAlias: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    LensArn: optionalKey(optionalRestJsonMember(Schema_String)),
    Base64String: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "LensReviewReport" }),
);

export type LensReviewReport = typeof LensReviewReport.Type;

export const ImportLensStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ImportLensStatus" }),
);

export type ImportLensStatus = typeof ImportLensStatus.Type;

export const RecommendationItemType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecommendationItemType" }),
);

export type RecommendationItemType = typeof RecommendationItemType.Type;

export const QuestionPriority = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QuestionPriority" }),
);

export type QuestionPriority = typeof QuestionPriority.Type;

export const ShareStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ShareStatus" }),
);

export type ShareStatus = typeof ShareStatus.Type;

export const LensType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LensType" }),
);

export type LensType = typeof LensType.Type;

export const ProfileOwnerType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProfileOwnerType" }),
);

export type ProfileOwnerType = typeof ProfileOwnerType.Type;

export const ProfileSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProfileArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(2084), schemaPattern_2),
      ),
    ),
    ProfileVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(32),
          schemaPattern_11,
        ),
      ),
    ),
    ProfileName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(100)),
      ),
    ),
    ProfileDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(100)),
      ),
    ),
    Owner: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_14,
        ),
      ),
    ),
    CreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    UpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ProfileSummary" }),
);

export type ProfileSummary = typeof ProfileSummary.Type;

export const ShareResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ShareResourceType" }),
);

export type ShareResourceType = typeof ShareResourceType.Type;

export const RecommendationFeedbackType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecommendationFeedbackType" }),
);

export type RecommendationFeedbackType = typeof RecommendationFeedbackType.Type;

export const FeedbackCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FeedbackCategory" }),
);

export type FeedbackCategory = typeof FeedbackCategory.Type;

export const AnswerReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AnswerReason" }),
);

export type AnswerReason = typeof AnswerReason.Type;

export const IntegratingService = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IntegratingService" }),
);

export type IntegratingService = typeof IntegratingService.Type;

export const PillarNotes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMaxCodePoints(2084)),
  ).check(
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    ).annotate({
      identifier: "PillarNotes",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type PillarNotes = typeof PillarNotes.Type;

export const ShareInvitationAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ShareInvitationAction" }),
);

export type ShareInvitationAction = typeof ShareInvitationAction.Type;

export const WorkloadImprovementStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WorkloadImprovementStatus" }),
);

export type WorkloadImprovementStatus = typeof WorkloadImprovementStatus.Type;

export const ContextResourceTag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_5,
    ),
    value: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_7,
    ),
  }).annotate({ identifier: "ContextResourceTag" }),
);

export type ContextResourceTag = typeof ContextResourceTag.Type;

export const ApplicationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApplicationType" }),
);

export type ApplicationType = typeof ApplicationType.Type;

export const Criticality = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Criticality" }),
);

export type Criticality = typeof Criticality.Type;

export const OrganizationalUnitEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    organizationalUnitId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(68),
      schemaPattern_34,
    ),
    regions: Schema_Array(
      Schema_String.check(isMaxCodePoints(64), schemaPattern_32),
    ).check(
      isMinLength(0),
      isMaxLength(25),
      isUnique().annotate({ expected: "an array with unique items" }),
    ),
  }).annotate({ identifier: "OrganizationalUnitEntry" }),
);

export type OrganizationalUnitEntry = typeof OrganizationalUnitEntry.Type;

export const OrganizationalAccountEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: Schema_String.check(schemaPattern_18),
    regions: Schema_Array(
      Schema_String.check(isMaxCodePoints(64), schemaPattern_32),
    ).check(
      isMinLength(0),
      isMaxLength(25),
      isUnique().annotate({ expected: "an array with unique items" }),
    ),
  }).annotate({ identifier: "OrganizationalAccountEntry" }),
);

export type OrganizationalAccountEntry = typeof OrganizationalAccountEntry.Type;

export const TimeWindow = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    from: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    to: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "TimeWindow" }),
);

export type TimeWindow = typeof TimeWindow.Type;

export const TrustedAdvisorIntegrationStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "TrustedAdvisorIntegrationStatus" }),
);

export type TrustedAdvisorIntegrationStatus =
  typeof TrustedAdvisorIntegrationStatus.Type;

export const DefinitionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DefinitionType" }),
);

export type DefinitionType = typeof DefinitionType.Type;

export const WorkloadIssueManagementStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "WorkloadIssueManagementStatus" }),
);

export type WorkloadIssueManagementStatus =
  typeof WorkloadIssueManagementStatus.Type;

export const IssueManagementType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IssueManagementType" }),
);

export type IssueManagementType = typeof IssueManagementType.Type;

export const FailedAccount = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: Schema_String.check(schemaPattern_18),
    reason: Schema_String,
  }).annotate({ identifier: "FailedAccount" }),
);

export type FailedAccount = typeof FailedAccount.Type;

export const FailedOrganizationalUnit = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    organizationalUnitId: Schema_String.check(schemaPattern_31),
    reason: Schema_String,
  }).annotate({ identifier: "FailedOrganizationalUnit" }),
);

export type FailedOrganizationalUnit = typeof FailedOrganizationalUnit.Type;

export const PreferenceKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PreferenceKey" }),
);

export type PreferenceKey = typeof PreferenceKey.Type;

export const PreferenceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PreferenceStatus" }),
);

export type PreferenceStatus = typeof PreferenceStatus.Type;

export const RiskRating = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RiskRating" }),
);

export type RiskRating = typeof RiskRating.Type;

export const RemediationStep = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    title: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(3),
          isMaxCodePoints(80),
        ),
      ),
    ),
    content: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(80),
      isMaxCodePoints(8000),
    ),
  }).annotate({ identifier: "RemediationStep" }),
);

export type RemediationStep = typeof RemediationStep.Type;

export const ResourceLink = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    url: Schema_String.check(isMinCodePoints(10), isMaxCodePoints(16384)),
    title: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(100)),
      ),
    ),
  }).annotate({ identifier: "ResourceLink" }),
);

export type ResourceLink = typeof ResourceLink.Type;

export const Risk = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Risk" }),
);

export type Risk = typeof Risk.Type;

export const JiraConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    JiraIssueUrl: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    LastSyncedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "JiraConfiguration" }),
);

export type JiraConfiguration = typeof JiraConfiguration.Type;

export const MetricType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MetricType" }),
);

export type MetricType = typeof MetricType.Type;

export const RiskCounts = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  ).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "RiskCounts",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RiskCounts = typeof RiskCounts.Type;

export const IntegrationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IntegrationStatus" }),
);

export type IntegrationStatus = typeof IntegrationStatus.Type;

export const AccountJiraIssueManagementStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "AccountJiraIssueManagementStatus" }),
  );

export type AccountJiraIssueManagementStatus =
  typeof AccountJiraIssueManagementStatus.Type;

export const LensStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LensStatus" }),
);

export type LensStatus = typeof LensStatus.Type;

export const WorkloadProfile = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProfileArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(2084), schemaPattern_2),
      ),
    ),
    ProfileVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(32),
          schemaPattern_11,
        ),
      ),
    ),
  }).annotate({ identifier: "WorkloadProfile" }),
);

export type WorkloadProfile = typeof WorkloadProfile.Type;

export const QuestionCounts = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  ).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "QuestionCounts",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type QuestionCounts = typeof QuestionCounts.Type;

export const ReviewTemplateUpdateStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReviewTemplateUpdateStatus" }),
);

export type ReviewTemplateUpdateStatus = typeof ReviewTemplateUpdateStatus.Type;

export const ReviewTemplateAnswerStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReviewTemplateAnswerStatus" }),
);

export type ReviewTemplateAnswerStatus = typeof ReviewTemplateAnswerStatus.Type;

export const AutoRemediation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    deepLink: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    cliCommand: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
    ),
  }).annotate({ identifier: "AutoRemediation" }),
);

export type AutoRemediation = typeof AutoRemediation.Type;

export const QuestionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QuestionType" }),
);

export type QuestionType = typeof QuestionType.Type;

export const CheckProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CheckProvider" }),
);

export type CheckProvider = typeof CheckProvider.Type;

export const CheckStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CheckStatus" }),
);

export type CheckStatus = typeof CheckStatus.Type;

export const CheckFailureReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CheckFailureReason" }),
);

export type CheckFailureReason = typeof CheckFailureReason.Type;

export const AccountSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(101).annotate({
        expected: "a value less than or equal to 101",
      }),
    ),
  ).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "AccountSummary",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AccountSummary = typeof AccountSummary.Type;

export const ChoiceImprovementPlan = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChoiceId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    DisplayText: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    ImprovementPlanUrl: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
  }).annotate({ identifier: "ChoiceImprovementPlan" }),
);

export type ChoiceImprovementPlan = typeof ChoiceImprovementPlan.Type;

export const NotificationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NotificationType" }),
);

export type NotificationType = typeof NotificationType.Type;

export const LensUpgradeSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkloadId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(32),
          isMaxCodePoints(32),
          schemaPattern,
        ),
      ),
    ),
    WorkloadName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(100)),
      ),
    ),
    LensAlias: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    LensArn: optionalKey(optionalRestJsonMember(Schema_String)),
    CurrentLensVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(32)),
      ),
    ),
    LatestLensVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(32)),
      ),
    ),
    ResourceArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(50),
          isMaxCodePoints(250),
          schemaPattern_13,
        ),
      ),
    ),
    ResourceName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(100)),
      ),
    ),
  }).annotate({ identifier: "LensUpgradeSummary" }),
);

export type LensUpgradeSummary = typeof LensUpgradeSummary.Type;

export const ProfileNotificationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProfileNotificationType" }),
);

export type ProfileNotificationType = typeof ProfileNotificationType.Type;

export const PreferenceState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PreferenceState" }),
);

export type PreferenceState = typeof PreferenceState.Type;

export const IntegrationStatusInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IntegrationStatusInput" }),
);

export type IntegrationStatusInput = typeof IntegrationStatusInput.Type;

export const SelectedPillar = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PillarId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    SelectedQuestionIds: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "SelectedPillar" }),
);

export type SelectedPillar = typeof SelectedPillar.Type;

export const ChoiceContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DisplayText: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    Url: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
  }).annotate({ identifier: "ChoiceContent" }),
);

export type ChoiceContent = typeof ChoiceContent.Type;

export const ChoiceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChoiceStatus" }),
);

export type ChoiceStatus = typeof ChoiceStatus.Type;

export const ChoiceReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChoiceReason" }),
);

export type ChoiceReason = typeof ChoiceReason.Type;

export const DifferenceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DifferenceStatus" }),
);

export type DifferenceStatus = typeof DifferenceStatus.Type;

export const ProfileChoice = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChoiceId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    ChoiceTitle: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
    ChoiceDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
  }).annotate({ identifier: "ProfileChoice" }),
);

export type ProfileChoice = typeof ProfileChoice.Type;

export const ProfileTemplateChoice = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChoiceId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    ChoiceTitle: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
    ChoiceDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
  }).annotate({ identifier: "ProfileTemplateChoice" }),
);

export type ProfileTemplateChoice = typeof ProfileTemplateChoice.Type;

export const AdditionalResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AdditionalResourceType" }),
);

export type AdditionalResourceType = typeof AdditionalResourceType.Type;

export const BestPractice = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChoiceId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    ChoiceTitle: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
  }).annotate({ identifier: "BestPractice" }),
);

export type BestPractice = typeof BestPractice.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String,
    Reason: optionalKey(optionalRestJsonMember(ValidationExceptionReason)),
    Fields: optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const CreateAgentBasicProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    }),
);

export type CreateAgentBasicProfileRequest =
  typeof CreateAgentBasicProfileRequest.Type;

export const CreateAgentGoalRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_4,
        ),
      ),
    ),
    profileArn: Schema_String.check(isMaxCodePoints(2048), schemaPattern_3),
    pillars: Schema_Array(Pillar).check(
      isMinLength(1),
      isMaxLength(5),
      isUnique().annotate({ expected: "an array with unique items" }),
    ),
    title: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(1000),
      schemaPattern_5,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(4000),
          schemaPattern_5,
        ),
      ),
    ),
  }),
);

export type CreateAgentGoalRequest = typeof CreateAgentGoalRequest.Type;

export const UpdateAgentGoalRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_4,
        ),
      ),
    ),
    profileArn: Schema_String.check(isMaxCodePoints(2048), schemaPattern_3),
    id: Schema_String.check(schemaPattern_8),
    pillars: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Pillar).check(
          isMinLength(1),
          isMaxLength(5),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    title: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(1000),
          schemaPattern_5,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(4000),
          schemaPattern_5,
        ),
      ),
    ),
  }),
);

export type UpdateAgentGoalRequest = typeof UpdateAgentGoalRequest.Type;

export const GoalSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(schemaPattern_8),
    profileArn: Schema_String.check(isMaxCodePoints(2048), schemaPattern_3),
    pillars: Schema_Array(Pillar).check(
      isMinLength(1),
      isMaxLength(5),
      isUnique().annotate({ expected: "an array with unique items" }),
    ),
    title: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(1000),
      schemaPattern_5,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(4000),
          schemaPattern_5,
        ),
      ),
    ),
    createdBy: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    lastModifiedBy: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    lastModifiedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "GoalSummary" }),
);

export type GoalSummary = typeof GoalSummary.Type;

export const PillarCount = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pillar: Pillar,
    count: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "PillarCount" }),
);

export type PillarCount = typeof PillarCount.Type;

export const PillarItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pillar: Pillar,
    ids: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    ).check(isMinLength(1)),
  }).annotate({ identifier: "PillarItem" }),
);

export type PillarItem = typeof PillarItem.Type;

export const CreateAgentOrganizationalReportResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      reportId: Schema_String.check(schemaPattern_8),
      state: OrganizationalReportState,
    }),
  );

export type CreateAgentOrganizationalReportResponseContent =
  typeof CreateAgentOrganizationalReportResponseContent.Type;

export const ListAgentOrganizationalReportsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 100 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), schemaPattern_20),
        ),
      ),
      state: optionalKey(optionalRestJsonMember(OrganizationalReportState)),
    }),
  );

export type ListAgentOrganizationalReportsRequest =
  typeof ListAgentOrganizationalReportsRequest.Type;

export const OrganizationalReportSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      reportId: Schema_String.check(schemaPattern_8),
      ownerAccountId: Schema_String.check(schemaPattern_18),
      organizationId: Schema_String,
      label: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
        ),
      ),
      state: OrganizationalReportState,
      createdAt: Schema_String.annotate({ format: "date-time" }),
    }).annotate({ identifier: "OrganizationalReportSummary" }),
);

export type OrganizationalReportSummary =
  typeof OrganizationalReportSummary.Type;

export const CreateAgentProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(128),
      schemaPattern_6,
    ),
    displayName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(3),
          isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(512),
          schemaPattern_7,
        ),
      ),
    ),
    businessOverview: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(512),
          schemaPattern_7,
        ),
      ),
    ),
    pillars: Schema_Array(Pillar).check(
      isMinLength(1),
      isMaxLength(5),
      isUnique().annotate({ expected: "an array with unique items" }),
    ),
    deletionProtection: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: true })),
    ),
    executionRoleArn: Schema_String.check(
      isMaxCodePoints(2048),
      schemaPattern_9,
    ),
    aggregationConfiguration: Schema_Array(AggregationConfiguration).check(
      isMinLength(0),
      isMaxLength(1000),
      isUnique().annotate({ expected: "an array with unique items" }),
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_4,
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }),
);

export type CreateAgentProfileRequest = typeof CreateAgentProfileRequest.Type;

export const CreateAgentProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(128),
        schemaPattern_6,
      ),
      displayName: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(3),
            isMaxCodePoints(128),
            schemaPattern_5,
          ),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(512),
            schemaPattern_7,
          ),
        ),
      ),
      businessOverview: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(512),
            schemaPattern_7,
          ),
        ),
      ),
      pillars: Schema_Array(Pillar).check(
        isMinLength(1),
        isMaxLength(5),
        isUnique().annotate({ expected: "an array with unique items" }),
      ),
      deletionProtection: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: true })),
      ),
      executionRoleArn: Schema_String.check(
        isMaxCodePoints(2048),
        schemaPattern_9,
      ),
      aggregationConfiguration: Schema_Array(AggregationConfiguration).check(
        isMinLength(0),
        isMaxLength(1000),
        isUnique().annotate({ expected: "an array with unique items" }),
      ),
      arn: Schema_String.check(isMaxCodePoints(2048), schemaPattern_3),
      eligibleForScheduledGeneration: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      eligibleForArchitectureGeneration: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      fieldErrors: optionalKey(optionalRestJsonMember(FieldErrors)),
      tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
      createdBy: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      lastModifiedBy: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
      lastModifiedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
  );

export type CreateAgentProfileResponseContent =
  typeof CreateAgentProfileResponseContent.Type;

export const UpdateAgentProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_4,
        ),
      ),
    ),
    profileArn: Schema_String.check(isMaxCodePoints(2048), schemaPattern_3),
    displayName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(3),
          isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(512),
          schemaPattern_7,
        ),
      ),
    ),
    executionRoleArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(2048), schemaPattern_9),
      ),
    ),
    aggregationConfiguration: optionalKey(
      optionalRestJsonMember(
        Schema_Array(AggregationConfiguration).check(
          isMinLength(0),
          isMaxLength(1000),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    businessOverview: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(512),
          schemaPattern_7,
        ),
      ),
    ),
    pillars: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Pillar).check(
          isMinLength(1),
          isMaxLength(5),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    deletionProtection: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type UpdateAgentProfileRequest = typeof UpdateAgentProfileRequest.Type;

export const UpdateAgentProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(128),
        schemaPattern_6,
      ),
      displayName: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(3),
            isMaxCodePoints(128),
            schemaPattern_5,
          ),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(512),
            schemaPattern_7,
          ),
        ),
      ),
      businessOverview: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(512),
            schemaPattern_7,
          ),
        ),
      ),
      pillars: Schema_Array(Pillar).check(
        isMinLength(1),
        isMaxLength(5),
        isUnique().annotate({ expected: "an array with unique items" }),
      ),
      deletionProtection: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: true })),
      ),
      executionRoleArn: Schema_String.check(
        isMaxCodePoints(2048),
        schemaPattern_9,
      ),
      aggregationConfiguration: Schema_Array(AggregationConfiguration).check(
        isMinLength(0),
        isMaxLength(1000),
        isUnique().annotate({ expected: "an array with unique items" }),
      ),
      arn: Schema_String.check(isMaxCodePoints(2048), schemaPattern_3),
      eligibleForScheduledGeneration: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      eligibleForArchitectureGeneration: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      fieldErrors: optionalKey(optionalRestJsonMember(FieldErrors)),
      createdBy: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      lastModifiedBy: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
      lastModifiedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
  );

export type UpdateAgentProfileResponseContent =
  typeof UpdateAgentProfileResponseContent.Type;

export const UpdateProfileInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProfileArn: Schema_String.check(isMaxCodePoints(2084), schemaPattern_2),
    ProfileDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(100)),
      ),
    ),
    ProfileQuestions: optionalKey(
      optionalRestJsonMember(Schema_Array(ProfileQuestionUpdate)),
    ),
  }),
);

export type UpdateProfileInput = typeof UpdateProfileInput.Type;

export const CreateProfileInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProfileName: Schema_String.check(isMinCodePoints(3), isMaxCodePoints(100)),
    ProfileDescription: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(100),
    ),
    ProfileQuestions: Schema_Array(ProfileQuestionUpdate),
    ClientRequestToken: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_10,
    ),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateProfileInput = typeof CreateProfileInput.Type;

export const CreateReviewTemplateInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TemplateName: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(100),
      schemaPattern_12,
    ),
    Description: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(250),
      schemaPattern_12,
    ),
    Lenses: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ),
    Notes: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(2084))),
    ),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
    ClientRequestToken: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_10,
    ),
  }),
);

export type CreateReviewTemplateInput = typeof CreateReviewTemplateInput.Type;

export const ImportLensInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LensAlias: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    JSONString: Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(500000),
    ),
    ClientRequestToken: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_10,
    ),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type ImportLensInput = typeof ImportLensInput.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkloadArn: Schema_String,
    Tags: TagMap,
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const Lens = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LensArn: optionalKey(optionalRestJsonMember(Schema_String)),
    LensVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(32)),
      ),
    ),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    Owner: optionalKey(optionalRestJsonMember(Schema_String)),
    ShareInvitationId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "Lens" }),
);

export type Lens = typeof Lens.Type;

export const CreateWorkloadShareInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkloadId: Schema_String.check(
      isMinCodePoints(32),
      isMaxCodePoints(32),
      schemaPattern,
    ),
    SharedWith: Schema_String.check(isMinCodePoints(12), isMaxCodePoints(2048)),
    PermissionType: PermissionType,
    ClientRequestToken: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_10,
    ),
  }),
);

export type CreateWorkloadShareInput = typeof CreateWorkloadShareInput.Type;

export const UpdateWorkloadShareInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ShareId: Schema_String.check(schemaPattern),
    WorkloadId: Schema_String.check(
      isMinCodePoints(32),
      isMaxCodePoints(32),
      schemaPattern,
    ),
    PermissionType: PermissionType,
  }),
);

export type UpdateWorkloadShareInput = typeof UpdateWorkloadShareInput.Type;

export const DeleteLensInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LensAlias: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ClientRequestToken: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_10,
    ),
    LensStatus: LensStatusType,
  }),
);

export type DeleteLensInput = typeof DeleteLensInput.Type;

export const GetAgentOrganizationalReportDataRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      reportId: Schema_String.check(schemaPattern_8),
      format: OrganizationalReportFormat,
    }),
  );

export type GetAgentOrganizationalReportDataRequest =
  typeof GetAgentOrganizationalReportDataRequest.Type;

export const SendAgentOrganizationalReportDataToS3Request =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      reportId: Schema_String.check(schemaPattern_8),
      format: OrganizationalReportFormat,
      bucketArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_22,
      ),
      objectKey: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    }),
  );

export type SendAgentOrganizationalReportDataToS3Request =
  typeof SendAgentOrganizationalReportDataToS3Request.Type;

export const GetAgentRecommendationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      recommendationArn: Schema_String.check(
        isMaxCodePoints(2048),
        schemaPattern_17,
      ),
      remediationType: optionalKey(optionalRestJsonMember(RemediationType)),
    }),
);

export type GetAgentRecommendationRequest =
  typeof GetAgentRecommendationRequest.Type;

export const ListAgentRecommendationGenerationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      profileArn: Schema_String.check(isMaxCodePoints(2048), schemaPattern_3),
      recommendationType: optionalKey(
        optionalRestJsonMember(RecommendationType),
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 100 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), schemaPattern_20),
        ),
      ),
    }),
  );

export type ListAgentRecommendationGenerationsRequest =
  typeof ListAgentRecommendationGenerationsRequest.Type;

export const PriorityCount = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    priority: Priority,
    count: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "PriorityCount" }),
);

export type PriorityCount = typeof PriorityCount.Type;

export const UpdateAgentRecommendationStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      recommendationArn: Schema_String.check(
        isMaxCodePoints(2048),
        schemaPattern_17,
      ),
      status: RecommendationStatus,
      updateReason: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(4096),
          ),
        ),
      ),
    }),
  );

export type UpdateAgentRecommendationStatusRequest =
  typeof UpdateAgentRecommendationStatusRequest.Type;

export const ListAgentRecommendationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      profileArn: Schema_String.check(isMaxCodePoints(2048), schemaPattern_3),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 100 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), schemaPattern_20),
        ),
      ),
      state: optionalKey(optionalRestJsonMember(RecommendationState)),
      pillar: optionalKey(optionalRestJsonMember(Pillar)),
    }),
);

export type ListAgentRecommendationsRequest =
  typeof ListAgentRecommendationsRequest.Type;

export const CrossPillarBenefit = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pillar: Pillar,
    title: Schema_String.check(isMinCodePoints(3), isMaxCodePoints(80)),
    description: Schema_String.check(isMinCodePoints(30), isMaxCodePoints(300)),
    impact: ImpactCategory,
  }).annotate({ identifier: "CrossPillarBenefit" }),
);

export type CrossPillarBenefit = typeof CrossPillarBenefit.Type;

export const AgentRecommendationSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    recommendationArn: Schema_String.check(
      isMaxCodePoints(2048),
      schemaPattern_17,
    ),
    profileArn: Schema_String.check(isMaxCodePoints(2048), schemaPattern_3),
    generationId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
    ),
    title: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(3),
      isMaxCodePoints(120),
    ),
    description: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(80),
      isMaxCodePoints(500),
    ),
    type: RecommendationType,
    pillar: Pillar,
    priority: Priority,
    effort: Effort,
    status: RecommendationStatus,
    state: RecommendationState,
    updateReason: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(4096),
        ),
      ),
    ),
    impact: ImpactCategory,
    roi: Roi,
    numberOfResources: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    awsServices: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    businessUnits: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    applications: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    createdBy: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    lastModifiedBy: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    lastModifiedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "AgentRecommendationSummary" }),
);

export type AgentRecommendationSummary = typeof AgentRecommendationSummary.Type;

export const StartAgentRecommendationGenerationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(schemaPattern_8),
      profileArn: Schema_String.check(isMaxCodePoints(2048), schemaPattern_3),
      name: optionalKey(optionalRestJsonMember(Schema_String)),
      status: GenerationStatus,
      estimatedCompletionTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      createdBy: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      lastModifiedBy: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
      lastModifiedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
  );

export type StartAgentRecommendationGenerationResponseContent =
  typeof StartAgentRecommendationGenerationResponseContent.Type;

export const AgentRecommendationGenerationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(schemaPattern_8),
      profileArn: Schema_String.check(isMaxCodePoints(2048), schemaPattern_3),
      name: optionalKey(optionalRestJsonMember(Schema_String)),
      status: GenerationStatus,
      estimatedCompletionTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      createdBy: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      lastModifiedBy: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
      lastModifiedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      generationType: optionalKey(optionalRestJsonMember(GenerationType)),
      generationRecommendationTypes: optionalKey(
        optionalRestJsonMember(
          Schema_Array(RecommendationType).check(
            isMaxLength(3),
            isUnique().annotate({ expected: "an array with unique items" }),
          ),
        ),
      ),
      startedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      endedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      errorDetails: optionalKey(optionalRestJsonMember(ErrorDetails)),
    }).annotate({ identifier: "AgentRecommendationGenerationSummary" }),
  );

export type AgentRecommendationGenerationSummary =
  typeof AgentRecommendationGenerationSummary.Type;

export const GetConsolidatedReportInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Format: ReportFormat,
    IncludeSharedResources: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    NextToken: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
    ),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(15).annotate({
            expected: "a value less than or equal to 15",
          }),
        ),
      ),
    ),
  }),
);

export type GetConsolidatedReportInput = typeof GetConsolidatedReportInput.Type;

export const GetLensReviewReportResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WorkloadId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(32),
            isMaxCodePoints(32),
            schemaPattern,
          ),
        ),
      ),
      MilestoneNumber: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      LensReviewReport: optionalKey(optionalRestJsonMember(LensReviewReport)),
    }),
  );

export type GetLensReviewReportResponseContent =
  typeof GetLensReviewReportResponseContent.Type;

export const ImportLensResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LensArn: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(optionalRestJsonMember(ImportLensStatus)),
  }),
);

export type ImportLensResponseContent = typeof ImportLensResponseContent.Type;

export const ListAgentRecommendationItemsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      recommendationArn: Schema_String.check(
        isMaxCodePoints(2048),
        schemaPattern_17,
      ),
      type: optionalKey(optionalRestJsonMember(RecommendationItemType)),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 100 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), schemaPattern_20),
        ),
      ),
    }),
  );

export type ListAgentRecommendationItemsRequest =
  typeof ListAgentRecommendationItemsRequest.Type;

export const ListAnswersInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkloadId: Schema_String.check(
      isMinCodePoints(32),
      isMaxCodePoints(32),
      schemaPattern,
    ),
    LensAlias: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    PillarId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    MilestoneNumber: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
    ),
    MaxResults: optionalKey(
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
    QuestionPriority: optionalKey(optionalRestJsonMember(QuestionPriority)),
  }),
);

export type ListAnswersInput = typeof ListAnswersInput.Type;

export const ListLensReviewImprovementsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      WorkloadId: Schema_String.check(
        isMinCodePoints(32),
        isMaxCodePoints(32),
        schemaPattern,
      ),
      LensAlias: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      PillarId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        ),
      ),
      MilestoneNumber: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
      ),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      QuestionPriority: optionalKey(optionalRestJsonMember(QuestionPriority)),
    }),
);

export type ListLensReviewImprovementsInput =
  typeof ListLensReviewImprovementsInput.Type;

export const ListLensSharesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LensAlias: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    SharedWithPrefix: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(100))),
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
    ),
    MaxResults: optionalKey(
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
    Status: optionalKey(optionalRestJsonMember(ShareStatus)),
  }),
);

export type ListLensSharesInput = typeof ListLensSharesInput.Type;

export const ListProfileSharesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProfileArn: Schema_String.check(isMaxCodePoints(2084), schemaPattern_2),
    SharedWithPrefix: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(100))),
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
    ),
    MaxResults: optionalKey(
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
    Status: optionalKey(optionalRestJsonMember(ShareStatus)),
  }),
);

export type ListProfileSharesInput = typeof ListProfileSharesInput.Type;

export const ListTemplateSharesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TemplateArn: Schema_String.check(
      isMinCodePoints(50),
      isMaxCodePoints(250),
      schemaPattern_13,
    ),
    SharedWithPrefix: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(100))),
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
    ),
    MaxResults: optionalKey(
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
    Status: optionalKey(optionalRestJsonMember(ShareStatus)),
  }),
);

export type ListTemplateSharesInput = typeof ListTemplateSharesInput.Type;

export const ListWorkloadSharesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkloadId: Schema_String.check(
      isMinCodePoints(32),
      isMaxCodePoints(32),
      schemaPattern,
    ),
    SharedWithPrefix: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(100))),
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
    ),
    MaxResults: optionalKey(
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
    Status: optionalKey(optionalRestJsonMember(ShareStatus)),
  }),
);

export type ListWorkloadSharesInput = typeof ListWorkloadSharesInput.Type;

export const LensShareSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ShareId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    SharedWith: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(12), isMaxCodePoints(2048)),
      ),
    ),
    Status: optionalKey(optionalRestJsonMember(ShareStatus)),
    StatusMessage: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
  }).annotate({ identifier: "LensShareSummary" }),
);

export type LensShareSummary = typeof LensShareSummary.Type;

export const ProfileShareSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ShareId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    SharedWith: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(12), isMaxCodePoints(2048)),
      ),
    ),
    Status: optionalKey(optionalRestJsonMember(ShareStatus)),
    StatusMessage: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
  }).annotate({ identifier: "ProfileShareSummary" }),
);

export type ProfileShareSummary = typeof ProfileShareSummary.Type;

export const TemplateShareSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ShareId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    SharedWith: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(12), isMaxCodePoints(2048)),
      ),
    ),
    Status: optionalKey(optionalRestJsonMember(ShareStatus)),
    StatusMessage: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
  }).annotate({ identifier: "TemplateShareSummary" }),
);

export type TemplateShareSummary = typeof TemplateShareSummary.Type;

export const WorkloadShareSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ShareId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    SharedWith: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(12), isMaxCodePoints(2048)),
      ),
    ),
    PermissionType: optionalKey(optionalRestJsonMember(PermissionType)),
    Status: optionalKey(optionalRestJsonMember(ShareStatus)),
    StatusMessage: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
  }).annotate({ identifier: "WorkloadShareSummary" }),
);

export type WorkloadShareSummary = typeof WorkloadShareSummary.Type;

export const WorkloadShare = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ShareId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    SharedBy: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_14,
        ),
      ),
    ),
    SharedWith: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(12), isMaxCodePoints(2048)),
      ),
    ),
    PermissionType: optionalKey(optionalRestJsonMember(PermissionType)),
    Status: optionalKey(optionalRestJsonMember(ShareStatus)),
    WorkloadName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(100)),
      ),
    ),
    WorkloadId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(32),
          isMaxCodePoints(32),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "WorkloadShare" }),
);

export type WorkloadShare = typeof WorkloadShare.Type;

export const ListLensesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
    ),
    MaxResults: optionalKey(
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
    LensType: optionalKey(optionalRestJsonMember(LensType)),
    LensStatus: optionalKey(optionalRestJsonMember(LensStatusType)),
    LensName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
  }),
);

export type ListLensesInput = typeof ListLensesInput.Type;

export const ListProfilesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProfileNamePrefix: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(100))),
    ),
    ProfileOwnerType: optionalKey(optionalRestJsonMember(ProfileOwnerType)),
    NextToken: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
    ),
    MaxResults: optionalKey(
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
  }),
);

export type ListProfilesInput = typeof ListProfilesInput.Type;

export const ListProfilesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ProfileSummaries: optionalKey(
        optionalRestJsonMember(Schema_Array(ProfileSummary)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
      ),
    }),
);

export type ListProfilesResponseContent =
  typeof ListProfilesResponseContent.Type;

export const ListShareInvitationsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkloadNamePrefix: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(100))),
    ),
    LensNamePrefix: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(100))),
    ),
    ShareResourceType: optionalKey(optionalRestJsonMember(ShareResourceType)),
    NextToken: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
    ),
    MaxResults: optionalKey(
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
    ProfileNamePrefix: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(100))),
    ),
    TemplateNamePrefix: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(100), schemaPattern_12),
      ),
    ),
  }),
);

export type ListShareInvitationsInput = typeof ListShareInvitationsInput.Type;

export const ShareInvitationSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ShareInvitationId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    SharedBy: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_14,
        ),
      ),
    ),
    SharedWith: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(12), isMaxCodePoints(2048)),
      ),
    ),
    PermissionType: optionalKey(optionalRestJsonMember(PermissionType)),
    ShareResourceType: optionalKey(optionalRestJsonMember(ShareResourceType)),
    WorkloadName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(100)),
      ),
    ),
    WorkloadId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(32),
          isMaxCodePoints(32),
          schemaPattern,
        ),
      ),
    ),
    LensName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    LensArn: optionalKey(optionalRestJsonMember(Schema_String)),
    ProfileName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(100)),
      ),
    ),
    ProfileArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(2084), schemaPattern_2),
      ),
    ),
    TemplateName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(100),
          schemaPattern_12,
        ),
      ),
    ),
    TemplateArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(50),
          isMaxCodePoints(250),
          schemaPattern_13,
        ),
      ),
    ),
  }).annotate({ identifier: "ShareInvitationSummary" }),
);

export type ShareInvitationSummary = typeof ShareInvitationSummary.Type;

export const ShareInvitation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ShareInvitationId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    ShareResourceType: optionalKey(optionalRestJsonMember(ShareResourceType)),
    WorkloadId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(32),
          isMaxCodePoints(32),
          schemaPattern,
        ),
      ),
    ),
    LensAlias: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    LensArn: optionalKey(optionalRestJsonMember(Schema_String)),
    ProfileArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(2084), schemaPattern_2),
      ),
    ),
    TemplateArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(50),
          isMaxCodePoints(250),
          schemaPattern_13,
        ),
      ),
    ),
  }).annotate({ identifier: "ShareInvitation" }),
);

export type ShareInvitation = typeof ShareInvitation.Type;

export const PutAgentRecommendationFeedbackRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      recommendationArn: Schema_String.check(
        isMaxCodePoints(2048),
        schemaPattern_17,
      ),
      type: RecommendationFeedbackType,
      feedbackCategory: optionalKey(optionalRestJsonMember(FeedbackCategory)),
      comments: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(4096),
            schemaPattern_21,
          ),
        ),
      ),
    }),
  );

export type PutAgentRecommendationFeedbackRequest =
  typeof PutAgentRecommendationFeedbackRequest.Type;

export const UpdateIntegrationInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkloadId: Schema_String.check(
      isMinCodePoints(32),
      isMaxCodePoints(32),
      schemaPattern,
    ),
    ClientRequestToken: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_10,
    ),
    IntegratingService: IntegratingService,
  }),
);

export type UpdateIntegrationInput = typeof UpdateIntegrationInput.Type;

export const UpdateReviewTemplateLensReviewInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TemplateArn: Schema_String.check(
        isMinCodePoints(50),
        isMaxCodePoints(250),
        schemaPattern_13,
      ),
      LensAlias: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      LensNotes: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(2084))),
      ),
      PillarNotes: optionalKey(optionalRestJsonMember(PillarNotes)),
    }),
  );

export type UpdateReviewTemplateLensReviewInput =
  typeof UpdateReviewTemplateLensReviewInput.Type;

export const UpdateShareInvitationInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ShareInvitationId: Schema_String.check(schemaPattern),
    ShareInvitationAction: ShareInvitationAction,
  }),
);

export type UpdateShareInvitationInput = typeof UpdateShareInvitationInput.Type;

export const ContextContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_18,
          ),
        ).check(isMaxLength(1000)),
      ),
    ),
    regions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_28,
          ),
        ).check(isMaxLength(50)),
      ),
    ),
    awsServices: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_25,
          ),
        ).check(isMaxLength(300)),
      ),
    ),
    resourceTypes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_25,
          ),
        ).check(isMaxLength(1500)),
      ),
    ),
    resourceTags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ContextResourceTag).check(isMaxLength(20)),
      ),
    ),
    organizationalUnitIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(68),
            schemaPattern_29,
          ),
        ).check(isMaxLength(2500)),
      ),
    ),
    applicationOverview: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(10000),
          schemaPattern_30,
        ),
      ),
    ),
    industry: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(1000),
          schemaPattern_30,
        ),
      ),
    ),
    applicationType: optionalKey(optionalRestJsonMember(ApplicationType)),
    criticality: optionalKey(optionalRestJsonMember(Criticality)),
    architectureOverview: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(10000),
          schemaPattern_30,
        ),
      ),
    ),
    additionalContext: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(10000),
          schemaPattern_30,
        ),
      ),
    ),
  }).annotate({ identifier: "ContextContent" }),
);

export type ContextContent = typeof ContextContent.Type;

export const OrganizationalAggregationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      organizationalUnits: optionalKey(
        optionalRestJsonMember(
          Schema_Array(OrganizationalUnitEntry).check(
            isMinLength(0),
            isMaxLength(2500),
            isUnique().annotate({ expected: "an array with unique items" }),
          ),
        ),
      ),
      accounts: optionalKey(
        optionalRestJsonMember(
          Schema_Array(OrganizationalAccountEntry).check(
            isMinLength(0),
            isMaxLength(2500),
            isUnique().annotate({ expected: "an array with unique items" }),
          ),
        ),
      ),
    }).annotate({ identifier: "OrganizationalAggregationConfiguration" }),
  );

export type OrganizationalAggregationConfiguration =
  typeof OrganizationalAggregationConfiguration.Type;

export const OrganizationalReportFilters = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      accountIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_18)).check(
            isMaxLength(10000),
            isUnique().annotate({ expected: "an array with unique items" }),
          ),
        ),
      ),
      organizationalUnitIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_31)).check(
            isMaxLength(10000),
            isUnique().annotate({ expected: "an array with unique items" }),
          ),
        ),
      ),
      pillars: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Pillar).check(
            isMaxLength(10),
            isUnique().annotate({ expected: "an array with unique items" }),
          ),
        ),
      ),
      recommendationTypes: optionalKey(
        optionalRestJsonMember(
          Schema_Array(RecommendationType).check(
            isMaxLength(10),
            isUnique().annotate({ expected: "an array with unique items" }),
          ),
        ),
      ),
      statuses: optionalKey(
        optionalRestJsonMember(
          Schema_Array(RecommendationStatus).check(
            isMaxLength(10),
            isUnique().annotate({ expected: "an array with unique items" }),
          ),
        ),
      ),
      priorities: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Priority).check(
            isMaxLength(10),
            isUnique().annotate({ expected: "an array with unique items" }),
          ),
        ),
      ),
      createdAtRange: optionalKey(optionalRestJsonMember(TimeWindow)),
      updatedAtRange: optionalKey(optionalRestJsonMember(TimeWindow)),
    }).annotate({ identifier: "OrganizationalReportFilters" }),
);

export type OrganizationalReportFilters =
  typeof OrganizationalReportFilters.Type;

export const WorkloadDiscoveryConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TrustedAdvisorIntegrationStatus: optionalKey(
      optionalRestJsonMember(TrustedAdvisorIntegrationStatus),
    ),
    WorkloadResourceDefinition: optionalKey(
      optionalRestJsonMember(Schema_Array(DefinitionType)),
    ),
  }).annotate({ identifier: "WorkloadDiscoveryConfig" }),
);

export type WorkloadDiscoveryConfig = typeof WorkloadDiscoveryConfig.Type;

export const WorkloadJiraConfigurationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      IssueManagementStatus: optionalKey(
        optionalRestJsonMember(WorkloadIssueManagementStatus),
      ),
      IssueManagementType: optionalKey(
        optionalRestJsonMember(IssueManagementType),
      ),
      JiraProjectKey: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(100),
            schemaPattern_33,
          ),
        ),
      ),
    }).annotate({ identifier: "WorkloadJiraConfigurationInput" }),
);

export type WorkloadJiraConfigurationInput =
  typeof WorkloadJiraConfigurationInput.Type;

export const WorkloadJiraConfigurationOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      IssueManagementStatus: optionalKey(
        optionalRestJsonMember(WorkloadIssueManagementStatus),
      ),
      IssueManagementType: optionalKey(
        optionalRestJsonMember(IssueManagementType),
      ),
      JiraProjectKey: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(100),
            schemaPattern_33,
          ),
        ),
      ),
      StatusMessage: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        ),
      ),
    }).annotate({ identifier: "WorkloadJiraConfigurationOutput" }),
);

export type WorkloadJiraConfigurationOutput =
  typeof WorkloadJiraConfigurationOutput.Type;

export const PreferenceEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: PreferenceKey,
    status: PreferenceStatus,
    detail: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
  }).annotate({ identifier: "PreferenceEntry" }),
);

export type PreferenceEntry = typeof PreferenceEntry.Type;

export const TradeOff = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pillar: Pillar,
    title: Schema_String.check(isMinCodePoints(3), isMaxCodePoints(80)),
    description: Schema_String.check(isMinCodePoints(30), isMaxCodePoints(450)),
    risk: RiskRating,
    mitigation: Schema_String.check(isMinCodePoints(30), isMaxCodePoints(450)),
    riskExplanation: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(160)),
      ),
    ),
  }).annotate({ identifier: "TradeOff" }),
);

export type TradeOff = typeof TradeOff.Type;

export const AgentRecommendationRemediation = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      recommendationArn: Schema_String.check(
        isMaxCodePoints(2048),
        schemaPattern_17,
      ),
      type: RemediationType,
      steps: Schema_Array(RemediationStep).check(
        isMinLength(1),
        isMaxLength(10),
      ),
      resourceLinks: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourceLink).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
      createdBy: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      lastModifiedBy: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
      lastModifiedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }).annotate({ identifier: "AgentRecommendationRemediation" }),
);

export type AgentRecommendationRemediation =
  typeof AgentRecommendationRemediation.Type;

export const PillarReviewSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PillarId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    PillarName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    Notes: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(2084))),
    ),
    RiskCounts: optionalKey(optionalRestJsonMember(RiskCounts)),
    PrioritizedRiskCounts: optionalKey(optionalRestJsonMember(RiskCounts)),
  }).annotate({ identifier: "PillarReviewSummary" }),
);

export type PillarReviewSummary = typeof PillarReviewSummary.Type;

export const AccountJiraConfigurationOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      IntegrationStatus: optionalKey(optionalRestJsonMember(IntegrationStatus)),
      IssueManagementStatus: optionalKey(
        optionalRestJsonMember(AccountJiraIssueManagementStatus),
      ),
      IssueManagementType: optionalKey(
        optionalRestJsonMember(IssueManagementType),
      ),
      Subdomain: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
        ),
      ),
      JiraProjectKey: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(100),
            schemaPattern_33,
          ),
        ),
      ),
      StatusMessage: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        ),
      ),
    }).annotate({ identifier: "AccountJiraConfigurationOutput" }),
);

export type AccountJiraConfigurationOutput =
  typeof AccountJiraConfigurationOutput.Type;

export const LensSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LensArn: optionalKey(optionalRestJsonMember(Schema_String)),
    LensAlias: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    LensName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    LensType: optionalKey(optionalRestJsonMember(LensType)),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    CreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    UpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LensVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(32)),
      ),
    ),
    Owner: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_14,
        ),
      ),
    ),
    LensStatus: optionalKey(optionalRestJsonMember(LensStatus)),
  }).annotate({ identifier: "LensSummary" }),
);

export type LensSummary = typeof LensSummary.Type;

export const LensReviewSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LensAlias: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    LensArn: optionalKey(optionalRestJsonMember(Schema_String)),
    LensVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(32)),
      ),
    ),
    LensName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    LensStatus: optionalKey(optionalRestJsonMember(LensStatus)),
    UpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    RiskCounts: optionalKey(optionalRestJsonMember(RiskCounts)),
    Profiles: optionalKey(
      optionalRestJsonMember(
        Schema_Array(WorkloadProfile).check(isMaxLength(1)),
      ),
    ),
    PrioritizedRiskCounts: optionalKey(optionalRestJsonMember(RiskCounts)),
  }).annotate({ identifier: "LensReviewSummary" }),
);

export type LensReviewSummary = typeof LensReviewSummary.Type;

export const WorkloadSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkloadId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(32),
          isMaxCodePoints(32),
          schemaPattern,
        ),
      ),
    ),
    WorkloadArn: optionalKey(optionalRestJsonMember(Schema_String)),
    WorkloadName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(100)),
      ),
    ),
    Owner: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_14,
        ),
      ),
    ),
    UpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Lenses: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMinLength(1), isMaxCodePoints(128))),
      ),
    ),
    RiskCounts: optionalKey(optionalRestJsonMember(RiskCounts)),
    ImprovementStatus: optionalKey(
      optionalRestJsonMember(WorkloadImprovementStatus),
    ),
    Profiles: optionalKey(
      optionalRestJsonMember(
        Schema_Array(WorkloadProfile).check(isMaxLength(1)),
      ),
    ),
    PrioritizedRiskCounts: optionalKey(optionalRestJsonMember(RiskCounts)),
  }).annotate({ identifier: "WorkloadSummary" }),
);

export type WorkloadSummary = typeof WorkloadSummary.Type;

export const ReviewTemplatePillarReviewSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PillarId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        ),
      ),
      PillarName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
      Notes: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(2084))),
      ),
      QuestionCounts: optionalKey(optionalRestJsonMember(QuestionCounts)),
    }).annotate({ identifier: "ReviewTemplatePillarReviewSummary" }),
  );

export type ReviewTemplatePillarReviewSummary =
  typeof ReviewTemplatePillarReviewSummary.Type;

export const ReviewTemplate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(250),
          schemaPattern_12,
        ),
      ),
    ),
    Lenses: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMinLength(1), isMaxCodePoints(128))),
      ),
    ),
    Notes: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(2084))),
    ),
    QuestionCounts: optionalKey(optionalRestJsonMember(QuestionCounts)),
    Owner: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_14,
        ),
      ),
    ),
    UpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    TemplateArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(50),
          isMaxCodePoints(250),
          schemaPattern_13,
        ),
      ),
    ),
    TemplateName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(100),
          schemaPattern_12,
        ),
      ),
    ),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
    UpdateStatus: optionalKey(
      optionalRestJsonMember(ReviewTemplateUpdateStatus),
    ),
    ShareInvitationId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "ReviewTemplate" }),
);

export type ReviewTemplate = typeof ReviewTemplate.Type;

export const ReviewTemplateSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(250),
          schemaPattern_12,
        ),
      ),
    ),
    Lenses: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMinLength(1), isMaxCodePoints(128))),
      ),
    ),
    Owner: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_14,
        ),
      ),
    ),
    UpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    TemplateArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(50),
          isMaxCodePoints(250),
          schemaPattern_13,
        ),
      ),
    ),
    TemplateName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(100),
          schemaPattern_12,
        ),
      ),
    ),
    UpdateStatus: optionalKey(
      optionalRestJsonMember(ReviewTemplateUpdateStatus),
    ),
  }).annotate({ identifier: "ReviewTemplateSummary" }),
);

export type ReviewTemplateSummary = typeof ReviewTemplateSummary.Type;

export const AgentRecommendationItemSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: Schema_String,
      recommendationArn: Schema_String.check(
        isMaxCodePoints(2048),
        schemaPattern_17,
      ),
      type: RecommendationItemType,
      metadata: Json.annotate({ expected: "JSON value" }),
      createdBy: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      lastModifiedBy: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
      lastModifiedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      autoRemediation: optionalKey(optionalRestJsonMember(AutoRemediation)),
    }).annotate({ identifier: "AgentRecommendationItemSummary" }),
);

export type AgentRecommendationItemSummary =
  typeof AgentRecommendationItemSummary.Type;

export const CheckDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(optionalRestJsonMember(Schema_String)),
    Name: optionalKey(optionalRestJsonMember(Schema_String)),
    Description: optionalKey(optionalRestJsonMember(Schema_String)),
    Provider: optionalKey(optionalRestJsonMember(CheckProvider)),
    LensArn: optionalKey(optionalRestJsonMember(Schema_String)),
    PillarId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    QuestionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    ChoiceId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    Status: optionalKey(optionalRestJsonMember(CheckStatus)),
    AccountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_14,
        ),
      ),
    ),
    FlaggedResources: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(9999).annotate({
            expected: "a value less than or equal to 9999",
          }),
        ),
      ),
    ),
    Reason: optionalKey(optionalRestJsonMember(CheckFailureReason)),
    UpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "CheckDetail" }),
);

export type CheckDetail = typeof CheckDetail.Type;

export const CheckSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(optionalRestJsonMember(Schema_String)),
    Name: optionalKey(optionalRestJsonMember(Schema_String)),
    Provider: optionalKey(optionalRestJsonMember(CheckProvider)),
    Description: optionalKey(optionalRestJsonMember(Schema_String)),
    UpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LensArn: optionalKey(optionalRestJsonMember(Schema_String)),
    PillarId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    QuestionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    ChoiceId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    Status: optionalKey(optionalRestJsonMember(CheckStatus)),
    AccountSummary: optionalKey(optionalRestJsonMember(AccountSummary)),
  }).annotate({ identifier: "CheckSummary" }),
);

export type CheckSummary = typeof CheckSummary.Type;

export const ImprovementSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    QuestionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    PillarId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    QuestionTitle: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
    Risk: optionalKey(optionalRestJsonMember(Risk)),
    ImprovementPlanUrl: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    ImprovementPlans: optionalKey(
      optionalRestJsonMember(Schema_Array(ChoiceImprovementPlan)),
    ),
    JiraConfiguration: optionalKey(optionalRestJsonMember(JiraConfiguration)),
  }).annotate({ identifier: "ImprovementSummary" }),
);

export type ImprovementSummary = typeof ImprovementSummary.Type;

export const NotificationSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: optionalKey(optionalRestJsonMember(NotificationType)),
    LensUpgradeSummary: optionalKey(optionalRestJsonMember(LensUpgradeSummary)),
  }).annotate({ identifier: "NotificationSummary" }),
);

export type NotificationSummary = typeof NotificationSummary.Type;

export const ProfileNotificationSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CurrentProfileVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(32),
          schemaPattern_11,
        ),
      ),
    ),
    LatestProfileVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(32),
          schemaPattern_11,
        ),
      ),
    ),
    Type: optionalKey(optionalRestJsonMember(ProfileNotificationType)),
    ProfileArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(2084), schemaPattern_2),
      ),
    ),
    ProfileName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(100)),
      ),
    ),
    WorkloadId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(32),
          isMaxCodePoints(32),
          schemaPattern,
        ),
      ),
    ),
    WorkloadName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(100)),
      ),
    ),
  }).annotate({ identifier: "ProfileNotificationSummary" }),
);

export type ProfileNotificationSummary = typeof ProfileNotificationSummary.Type;

export const PreferenceUpdate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: PreferenceKey,
    state: PreferenceState,
  }).annotate({ identifier: "PreferenceUpdate" }),
);

export type PreferenceUpdate = typeof PreferenceUpdate.Type;

export const AccountJiraConfigurationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      IssueManagementStatus: optionalKey(
        optionalRestJsonMember(AccountJiraIssueManagementStatus),
      ),
      IssueManagementType: optionalKey(
        optionalRestJsonMember(IssueManagementType),
      ),
      JiraProjectKey: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(100),
            schemaPattern_33,
          ),
        ),
      ),
      IntegrationStatus: optionalKey(
        optionalRestJsonMember(IntegrationStatusInput),
      ),
    }).annotate({ identifier: "AccountJiraConfigurationInput" }),
);

export type AccountJiraConfigurationInput =
  typeof AccountJiraConfigurationInput.Type;

export const JiraSelectedQuestionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SelectedPillars: optionalKey(
        optionalRestJsonMember(Schema_Array(SelectedPillar)),
      ),
    }).annotate({ identifier: "JiraSelectedQuestionConfiguration" }),
  );

export type JiraSelectedQuestionConfiguration =
  typeof JiraSelectedQuestionConfiguration.Type;

export const ChoiceAnswer = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChoiceId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    Status: optionalKey(optionalRestJsonMember(ChoiceStatus)),
    Reason: optionalKey(optionalRestJsonMember(ChoiceReason)),
    Notes: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(250))),
    ),
  }).annotate({ identifier: "ChoiceAnswer" }),
);

export type ChoiceAnswer = typeof ChoiceAnswer.Type;

export const ChoiceAnswerSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChoiceId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    Status: optionalKey(optionalRestJsonMember(ChoiceStatus)),
    Reason: optionalKey(optionalRestJsonMember(ChoiceReason)),
  }).annotate({ identifier: "ChoiceAnswerSummary" }),
);

export type ChoiceAnswerSummary = typeof ChoiceAnswerSummary.Type;

export const ChoiceUpdate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: ChoiceStatus,
    Reason: optionalKey(optionalRestJsonMember(ChoiceReason)),
    Notes: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(250))),
    ),
  }).annotate({ identifier: "ChoiceUpdate" }),
);

export type ChoiceUpdate = typeof ChoiceUpdate.Type;

export const QuestionDifference = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    QuestionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    QuestionTitle: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
    DifferenceStatus: optionalKey(optionalRestJsonMember(DifferenceStatus)),
  }).annotate({ identifier: "QuestionDifference" }),
);

export type QuestionDifference = typeof QuestionDifference.Type;

export const ProfileQuestion = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    QuestionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    QuestionTitle: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
    QuestionDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    QuestionChoices: optionalKey(
      optionalRestJsonMember(Schema_Array(ProfileChoice)),
    ),
    SelectedChoiceIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMinLength(1), isMaxCodePoints(64))),
      ),
    ),
    MinSelectedChoices: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    MaxSelectedChoices: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "ProfileQuestion" }),
);

export type ProfileQuestion = typeof ProfileQuestion.Type;

export const ProfileTemplateQuestion = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    QuestionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    QuestionTitle: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
    QuestionDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    QuestionChoices: optionalKey(
      optionalRestJsonMember(Schema_Array(ProfileTemplateChoice)),
    ),
    MinSelectedChoices: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    MaxSelectedChoices: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "ProfileTemplateQuestion" }),
);

export type ProfileTemplateQuestion = typeof ProfileTemplateQuestion.Type;

export const AdditionalResources = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: optionalKey(optionalRestJsonMember(AdditionalResourceType)),
    Content: optionalKey(optionalRestJsonMember(Schema_Array(ChoiceContent))),
  }).annotate({ identifier: "AdditionalResources" }),
);

export type AdditionalResources = typeof AdditionalResources.Type;

export const QuestionMetric = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    QuestionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    Risk: optionalKey(optionalRestJsonMember(Risk)),
    BestPractices: optionalKey(
      optionalRestJsonMember(Schema_Array(BestPractice)),
    ),
  }).annotate({ identifier: "QuestionMetric" }),
);

export type QuestionMetric = typeof QuestionMetric.Type;

export const CreateAgentGoalResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      goal: GoalSummary,
    }),
);

export type CreateAgentGoalResponseContent =
  typeof CreateAgentGoalResponseContent.Type;

export const GetAgentGoalResponseContent = CreateAgentGoalResponseContent;

export type GetAgentGoalResponseContent =
  typeof GetAgentGoalResponseContent.Type;

export const ListAgentGoalsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      items: Schema_Array(GoalSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), schemaPattern_20),
        ),
      ),
    }),
);

export type ListAgentGoalsResponseContent =
  typeof ListAgentGoalsResponseContent.Type;

export const UpdateAgentGoalResponseContent = CreateAgentGoalResponseContent;

export type UpdateAgentGoalResponseContent =
  typeof UpdateAgentGoalResponseContent.Type;

export const Scope = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pillars: Schema_Array(Pillar).check(
      isMinLength(1),
      isMaxLength(5),
      isUnique().annotate({ expected: "an array with unique items" }),
    ),
    goalIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_8)).check(
          isMinLength(1),
          isMaxLength(10),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    items: optionalKey(optionalRestJsonMember(Schema_Array(PillarItem))),
  }).annotate({ identifier: "Scope" }),
);

export type Scope = typeof Scope.Type;

export const ListAgentOrganizationalReportsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: Schema_Array(OrganizationalReportSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), schemaPattern_20),
        ),
      ),
    }),
  );

export type ListAgentOrganizationalReportsResponseContent =
  typeof ListAgentOrganizationalReportsResponseContent.Type;

export const GetLensResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Lens: optionalKey(optionalRestJsonMember(Lens)),
  }),
);

export type GetLensResponseContent = typeof GetLensResponseContent.Type;

export const CoverageSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    totalAccountsInScope: Schema_Number.check(Schema_isFinite()),
    accountsWithProfile: Schema_Number.check(Schema_isFinite()),
    accountsWithoutProfile: Schema_Number.check(Schema_isFinite()),
    failedAccountCount: Schema_Number.check(Schema_isFinite()),
    totalProfiles: Schema_Number.check(Schema_isFinite()),
    totalRecommendations: Schema_Number.check(Schema_isFinite()),
    recommendationCountByPillar: optionalKey(
      optionalRestJsonMember(
        Schema_Array(PillarCount).check(
          isMaxLength(10),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    recommendationCountByPriority: optionalKey(
      optionalRestJsonMember(
        Schema_Array(PriorityCount).check(
          isMaxLength(10),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    failedAccounts: optionalKey(
      optionalRestJsonMember(
        Schema_Array(FailedAccount).check(isMaxLength(1000)),
      ),
    ),
    failedOrganizationalUnits: optionalKey(
      optionalRestJsonMember(
        Schema_Array(FailedOrganizationalUnit).check(isMaxLength(1000)),
      ),
    ),
  }).annotate({ identifier: "CoverageSummary" }),
);

export type CoverageSummary = typeof CoverageSummary.Type;

export const ListAgentRecommendationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: Schema_Array(AgentRecommendationSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), schemaPattern_20),
        ),
      ),
    }),
  );

export type ListAgentRecommendationsResponseContent =
  typeof ListAgentRecommendationsResponseContent.Type;

export const ListAgentRecommendationGenerationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: Schema_Array(AgentRecommendationGenerationSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), schemaPattern_20),
        ),
      ),
    }),
  );

export type ListAgentRecommendationGenerationsResponseContent =
  typeof ListAgentRecommendationGenerationsResponseContent.Type;

export const ListLensSharesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LensShareSummaries: optionalKey(
        optionalRestJsonMember(Schema_Array(LensShareSummary)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
      ),
    }),
);

export type ListLensSharesResponseContent =
  typeof ListLensSharesResponseContent.Type;

export const ListProfileSharesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProfileShareSummaries: optionalKey(
        optionalRestJsonMember(Schema_Array(ProfileShareSummary)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
      ),
    }),
  );

export type ListProfileSharesResponseContent =
  typeof ListProfileSharesResponseContent.Type;

export const ListTemplateSharesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TemplateArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(50),
            isMaxCodePoints(250),
            schemaPattern_13,
          ),
        ),
      ),
      TemplateShareSummaries: optionalKey(
        optionalRestJsonMember(Schema_Array(TemplateShareSummary)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
      ),
    }),
  );

export type ListTemplateSharesResponseContent =
  typeof ListTemplateSharesResponseContent.Type;

export const ListWorkloadSharesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WorkloadId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(32),
            isMaxCodePoints(32),
            schemaPattern,
          ),
        ),
      ),
      WorkloadShareSummaries: optionalKey(
        optionalRestJsonMember(Schema_Array(WorkloadShareSummary)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
      ),
    }),
  );

export type ListWorkloadSharesResponseContent =
  typeof ListWorkloadSharesResponseContent.Type;

export const UpdateWorkloadShareResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WorkloadId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(32),
            isMaxCodePoints(32),
            schemaPattern,
          ),
        ),
      ),
      WorkloadShare: optionalKey(optionalRestJsonMember(WorkloadShare)),
    }),
  );

export type UpdateWorkloadShareResponseContent =
  typeof UpdateWorkloadShareResponseContent.Type;

export const ListShareInvitationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ShareInvitationSummaries: optionalKey(
        optionalRestJsonMember(Schema_Array(ShareInvitationSummary)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
      ),
    }),
  );

export type ListShareInvitationsResponseContent =
  typeof ListShareInvitationsResponseContent.Type;

export const UpdateShareInvitationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ShareInvitation: optionalKey(optionalRestJsonMember(ShareInvitation)),
    }),
  );

export type UpdateShareInvitationResponseContent =
  typeof UpdateShareInvitationResponseContent.Type;

export const CreateAgentContextRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_4,
        ),
      ),
    ),
    profileArn: Schema_String.check(isMaxCodePoints(2048), schemaPattern_3),
    title: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(1000),
      schemaPattern_5,
    ),
    contextType: ContextType,
    content: ContextContent,
  }),
);

export type CreateAgentContextRequest = typeof CreateAgentContextRequest.Type;

export const UpdateAgentContextRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_4,
        ),
      ),
    ),
    profileArn: Schema_String.check(isMaxCodePoints(2048), schemaPattern_3),
    id: Schema_String.check(schemaPattern_8),
    title: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(1000),
          schemaPattern_5,
        ),
      ),
    ),
    content: optionalKey(optionalRestJsonMember(ContextContent)),
  }),
);

export type UpdateAgentContextRequest = typeof UpdateAgentContextRequest.Type;

export const ContextSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(schemaPattern_8),
    profileArn: Schema_String.check(isMaxCodePoints(2048), schemaPattern_3),
    title: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(1000),
      schemaPattern_5,
    ),
    contextType: ContextType,
    content: ContextContent,
    applicationType: optionalKey(optionalRestJsonMember(ApplicationType)),
    criticality: optionalKey(optionalRestJsonMember(Criticality)),
    createdBy: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    lastModifiedBy: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    lastModifiedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "ContextSummary" }),
);

export type ContextSummary = typeof ContextSummary.Type;

export const CreateAgentOrganizationalProfileRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(128),
        schemaPattern_6,
      ),
      displayName: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(3),
            isMaxCodePoints(128),
            schemaPattern_5,
          ),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(512),
            schemaPattern_7,
          ),
        ),
      ),
      businessOverview: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(512),
            schemaPattern_7,
          ),
        ),
      ),
      pillars: Schema_Array(Pillar).check(
        isMinLength(1),
        isMaxLength(5),
        isUnique().annotate({ expected: "an array with unique items" }),
      ),
      deletionProtection: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: true })),
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_4,
          ),
        ),
      ),
      organizationalAggregationConfiguration: optionalKey(
        optionalRestJsonMember(OrganizationalAggregationConfiguration),
      ),
      tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    }),
  );

export type CreateAgentOrganizationalProfileRequest =
  typeof CreateAgentOrganizationalProfileRequest.Type;

export const CreateAgentOrganizationalProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(128),
        schemaPattern_6,
      ),
      displayName: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(3),
            isMaxCodePoints(128),
            schemaPattern_5,
          ),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(512),
            schemaPattern_7,
          ),
        ),
      ),
      businessOverview: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(512),
            schemaPattern_7,
          ),
        ),
      ),
      pillars: Schema_Array(Pillar).check(
        isMinLength(1),
        isMaxLength(5),
        isUnique().annotate({ expected: "an array with unique items" }),
      ),
      deletionProtection: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: true })),
      ),
      organizationId: Schema_String,
      organizationalAggregationConfiguration: optionalKey(
        optionalRestJsonMember(OrganizationalAggregationConfiguration),
      ),
      arn: Schema_String.check(isMaxCodePoints(2048), schemaPattern_3),
      eligibleForScheduledGeneration: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      eligibleForArchitectureGeneration: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      fieldErrors: optionalKey(optionalRestJsonMember(FieldErrors)),
      tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
      createdBy: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      lastModifiedBy: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
      lastModifiedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
  );

export type CreateAgentOrganizationalProfileResponseContent =
  typeof CreateAgentOrganizationalProfileResponseContent.Type;

export const GetAgentProfileResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(128),
        schemaPattern_6,
      ),
      displayName: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(3),
            isMaxCodePoints(128),
            schemaPattern_5,
          ),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(512),
            schemaPattern_7,
          ),
        ),
      ),
      businessOverview: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(512),
            schemaPattern_7,
          ),
        ),
      ),
      pillars: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Pillar).check(
            isMinLength(1),
            isMaxLength(5),
            isUnique().annotate({ expected: "an array with unique items" }),
          ),
        ),
      ),
      deletionProtection: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: true })),
      ),
      profileType: optionalKey(optionalRestJsonMember(ProfileType)),
      executionRoleArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMaxCodePoints(2048), schemaPattern_9),
        ),
      ),
      aggregationConfiguration: optionalKey(
        optionalRestJsonMember(
          Schema_Array(AggregationConfiguration).check(
            isMinLength(0),
            isMaxLength(1000),
            isUnique().annotate({ expected: "an array with unique items" }),
          ),
        ),
      ),
      arn: Schema_String.check(isMaxCodePoints(2048), schemaPattern_3),
      eligibleForScheduledGeneration: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      eligibleForArchitectureGeneration: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      fieldErrors: optionalKey(optionalRestJsonMember(FieldErrors)),
      tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
      createdBy: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      lastModifiedBy: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
      lastModifiedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      organizationalAggregationConfiguration: optionalKey(
        optionalRestJsonMember(OrganizationalAggregationConfiguration),
      ),
    }),
);

export type GetAgentProfileResponseContent =
  typeof GetAgentProfileResponseContent.Type;

export const UpdateAgentOrganizationalProfileRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_4,
          ),
        ),
      ),
      profileArn: Schema_String.check(isMaxCodePoints(2048), schemaPattern_3),
      displayName: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(3),
            isMaxCodePoints(128),
            schemaPattern_25,
          ),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(512),
            schemaPattern_26,
          ),
        ),
      ),
      businessOverview: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(512),
            schemaPattern_26,
          ),
        ),
      ),
      pillars: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Pillar).check(
            isMinLength(1),
            isMaxLength(5),
            isUnique().annotate({ expected: "an array with unique items" }),
          ),
        ),
      ),
      deletionProtection: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      organizationalAggregationConfiguration: optionalKey(
        optionalRestJsonMember(OrganizationalAggregationConfiguration),
      ),
    }),
  );

export type UpdateAgentOrganizationalProfileRequest =
  typeof UpdateAgentOrganizationalProfileRequest.Type;

export const UpdateAgentOrganizationalProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(128),
        schemaPattern_6,
      ),
      displayName: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(3),
            isMaxCodePoints(128),
            schemaPattern_5,
          ),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(512),
            schemaPattern_7,
          ),
        ),
      ),
      businessOverview: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(512),
            schemaPattern_7,
          ),
        ),
      ),
      pillars: Schema_Array(Pillar).check(
        isMinLength(1),
        isMaxLength(5),
        isUnique().annotate({ expected: "an array with unique items" }),
      ),
      deletionProtection: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: true })),
      ),
      organizationId: Schema_String,
      organizationalAggregationConfiguration: optionalKey(
        optionalRestJsonMember(OrganizationalAggregationConfiguration),
      ),
      arn: Schema_String.check(isMaxCodePoints(2048), schemaPattern_3),
      eligibleForScheduledGeneration: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      eligibleForArchitectureGeneration: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      fieldErrors: optionalKey(optionalRestJsonMember(FieldErrors)),
      createdBy: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      lastModifiedBy: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
      lastModifiedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
  );

export type UpdateAgentOrganizationalProfileResponseContent =
  typeof UpdateAgentOrganizationalProfileResponseContent.Type;

export const AgentProfileSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(128),
      schemaPattern_6,
    ),
    displayName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(3),
          isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(512),
          schemaPattern_7,
        ),
      ),
    ),
    businessOverview: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(512),
          schemaPattern_7,
        ),
      ),
    ),
    pillars: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Pillar).check(
          isMinLength(1),
          isMaxLength(5),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    deletionProtection: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: true })),
    ),
    profileType: optionalKey(optionalRestJsonMember(ProfileType)),
    executionRoleArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(2048), schemaPattern_9),
      ),
    ),
    aggregationConfiguration: optionalKey(
      optionalRestJsonMember(
        Schema_Array(AggregationConfiguration).check(
          isMinLength(0),
          isMaxLength(1000),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    arn: Schema_String.check(isMaxCodePoints(2048), schemaPattern_3),
    eligibleForScheduledGeneration: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    eligibleForArchitectureGeneration: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    fieldErrors: optionalKey(optionalRestJsonMember(FieldErrors)),
    createdBy: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    lastModifiedBy: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    lastModifiedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    organizationalAggregationConfiguration: optionalKey(
      optionalRestJsonMember(OrganizationalAggregationConfiguration),
    ),
  }).annotate({ identifier: "AgentProfileSummary" }),
);

export type AgentProfileSummary = typeof AgentProfileSummary.Type;

export const CreateAgentOrganizationalReportRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_4,
          ),
        ),
      ),
      label: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
        ),
      ),
      filters: optionalKey(optionalRestJsonMember(OrganizationalReportFilters)),
    }),
  );

export type CreateAgentOrganizationalReportRequest =
  typeof CreateAgentOrganizationalReportRequest.Type;

export const CreateWorkloadInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkloadName: Schema_String.check(isMinCodePoints(3), isMaxCodePoints(100)),
    Description: Schema_String.check(isMinCodePoints(3), isMaxCodePoints(250)),
    Environment: WorkloadEnvironment,
    AccountIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_14,
          ),
        ).check(isMaxLength(100)),
      ),
    ),
    AwsRegions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMaxCodePoints(100))).check(
          isMaxLength(50),
        ),
      ),
    ),
    NonAwsRegions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinCodePoints(3), isMaxCodePoints(25)),
        ).check(isMaxLength(5)),
      ),
    ),
    PillarPriorities: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMinLength(1), isMaxCodePoints(64))),
      ),
    ),
    ArchitecturalDesign: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(2048), schemaPattern_15),
      ),
    ),
    ReviewOwner: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(255)),
      ),
    ),
    IndustryType: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(100))),
    ),
    Industry: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(100))),
    ),
    Lenses: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ),
    Notes: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(2084))),
    ),
    ClientRequestToken: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_10,
    ),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
    DiscoveryConfig: optionalKey(
      optionalRestJsonMember(WorkloadDiscoveryConfig),
    ),
    Applications: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMaxCodePoints(2084), schemaPattern_16),
        ).check(isMaxLength(1)),
      ),
    ),
    ProfileArns: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMaxCodePoints(2084), schemaPattern_2),
        ).check(isMaxLength(1)),
      ),
    ),
    ReviewTemplateArns: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(50),
            isMaxCodePoints(250),
            schemaPattern_13,
          ),
        ).check(isMaxLength(1)),
      ),
    ),
    JiraConfiguration: optionalKey(
      optionalRestJsonMember(WorkloadJiraConfigurationInput),
    ),
  }),
);

export type CreateWorkloadInput = typeof CreateWorkloadInput.Type;

export const UpdateWorkloadInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkloadId: Schema_String.check(
      isMinCodePoints(32),
      isMaxCodePoints(32),
      schemaPattern,
    ),
    WorkloadName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(100)),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(250)),
      ),
    ),
    Environment: optionalKey(optionalRestJsonMember(WorkloadEnvironment)),
    AccountIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_14,
          ),
        ).check(isMaxLength(100)),
      ),
    ),
    AwsRegions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMaxCodePoints(100))).check(
          isMaxLength(50),
        ),
      ),
    ),
    NonAwsRegions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinCodePoints(3), isMaxCodePoints(25)),
        ).check(isMaxLength(5)),
      ),
    ),
    PillarPriorities: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMinLength(1), isMaxCodePoints(64))),
      ),
    ),
    ArchitecturalDesign: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(2048), schemaPattern_15),
      ),
    ),
    ReviewOwner: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(255)),
      ),
    ),
    IsReviewOwnerUpdateAcknowledged: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    IndustryType: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(100))),
    ),
    Industry: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(100))),
    ),
    Notes: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(2084))),
    ),
    ImprovementStatus: optionalKey(
      optionalRestJsonMember(WorkloadImprovementStatus),
    ),
    DiscoveryConfig: optionalKey(
      optionalRestJsonMember(WorkloadDiscoveryConfig),
    ),
    Applications: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMaxCodePoints(2084), schemaPattern_16),
        ).check(isMaxLength(1)),
      ),
    ),
    JiraConfiguration: optionalKey(
      optionalRestJsonMember(WorkloadJiraConfigurationInput),
    ),
  }),
);

export type UpdateWorkloadInput = typeof UpdateWorkloadInput.Type;

export const Workload = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkloadId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(32),
          isMaxCodePoints(32),
          schemaPattern,
        ),
      ),
    ),
    WorkloadArn: optionalKey(optionalRestJsonMember(Schema_String)),
    WorkloadName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(100)),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(250)),
      ),
    ),
    Environment: optionalKey(optionalRestJsonMember(WorkloadEnvironment)),
    UpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    AccountIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_14,
          ),
        ).check(isMaxLength(100)),
      ),
    ),
    AwsRegions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMaxCodePoints(100))).check(
          isMaxLength(50),
        ),
      ),
    ),
    NonAwsRegions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinCodePoints(3), isMaxCodePoints(25)),
        ).check(isMaxLength(5)),
      ),
    ),
    ArchitecturalDesign: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(2048), schemaPattern_15),
      ),
    ),
    ReviewOwner: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(255)),
      ),
    ),
    ReviewRestrictionDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    IsReviewOwnerUpdateAcknowledged: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    IndustryType: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(100))),
    ),
    Industry: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(100))),
    ),
    Notes: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(2084))),
    ),
    ImprovementStatus: optionalKey(
      optionalRestJsonMember(WorkloadImprovementStatus),
    ),
    RiskCounts: optionalKey(optionalRestJsonMember(RiskCounts)),
    PillarPriorities: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMinLength(1), isMaxCodePoints(64))),
      ),
    ),
    Lenses: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMinLength(1), isMaxCodePoints(128))),
      ),
    ),
    Owner: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_14,
        ),
      ),
    ),
    ShareInvitationId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
    DiscoveryConfig: optionalKey(
      optionalRestJsonMember(WorkloadDiscoveryConfig),
    ),
    Applications: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMaxCodePoints(2084), schemaPattern_16),
        ).check(isMaxLength(1)),
      ),
    ),
    Profiles: optionalKey(
      optionalRestJsonMember(
        Schema_Array(WorkloadProfile).check(isMaxLength(1)),
      ),
    ),
    PrioritizedRiskCounts: optionalKey(optionalRestJsonMember(RiskCounts)),
    JiraConfiguration: optionalKey(
      optionalRestJsonMember(WorkloadJiraConfigurationOutput),
    ),
  }).annotate({ identifier: "Workload" }),
);

export type Workload = typeof Workload.Type;

export const GetAgentPreferencesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      preferences: Schema_Array(PreferenceEntry),
    }),
  );

export type GetAgentPreferencesResponseContent =
  typeof GetAgentPreferencesResponseContent.Type;

export const GetAgentRecommendationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      recommendationArn: Schema_String.check(
        isMaxCodePoints(2048),
        schemaPattern_17,
      ),
      profileArn: Schema_String.check(isMaxCodePoints(2048), schemaPattern_3),
      generationId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
      ),
      title: Schema_String.annotate({ format: "password" }).check(
        isMinCodePoints(3),
        isMaxCodePoints(120),
      ),
      description: Schema_String.annotate({ format: "password" }).check(
        isMinCodePoints(80),
        isMaxCodePoints(500),
      ),
      type: RecommendationType,
      pillar: Pillar,
      priority: Priority,
      effort: Effort,
      status: RecommendationStatus,
      state: RecommendationState,
      updateReason: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(4096),
          ),
        ),
      ),
      impact: ImpactCategory,
      roi: Roi,
      numberOfResources: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      awsServices: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      businessUnits: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      applications: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      impactDetails: Schema_Array(
        Schema_String.check(isMinCodePoints(10), isMaxCodePoints(100)),
      ).check(isMinLength(2), isMaxLength(3)),
      insights: Schema_Array(Insight).check(isMinLength(1), isMaxLength(5)),
      highlights: Schema_Array(
        Schema_String.check(isMinCodePoints(20), isMaxCodePoints(250)),
      ).check(isMinLength(1), isMaxLength(5)),
      remediationSummary: RemediationSummary,
      crossPillarBenefits: optionalKey(
        optionalRestJsonMember(Schema_Array(CrossPillarBenefit)),
      ),
      tradeOffs: optionalKey(optionalRestJsonMember(Schema_Array(TradeOff))),
      sources: optionalKey(
        optionalRestJsonMember(Schema_Array(RecommendationSource)),
      ),
      goals: optionalKey(
        optionalRestJsonMember(Schema_Array(RecommendationGoal)),
      ),
      tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
      createdBy: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      lastModifiedBy: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
      lastModifiedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      remediations: optionalKey(
        optionalRestJsonMember(Schema_Array(AgentRecommendationRemediation)),
      ),
    }),
  );

export type GetAgentRecommendationResponseContent =
  typeof GetAgentRecommendationResponseContent.Type;

export const GetGlobalSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      OrganizationSharingStatus: optionalKey(
        optionalRestJsonMember(OrganizationSharingStatus),
      ),
      DiscoveryIntegrationStatus: optionalKey(
        optionalRestJsonMember(DiscoveryIntegrationStatus),
      ),
      JiraConfiguration: optionalKey(
        optionalRestJsonMember(AccountJiraConfigurationOutput),
      ),
    }),
  );

export type GetGlobalSettingsResponseContent =
  typeof GetGlobalSettingsResponseContent.Type;

export const ListLensesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LensSummaries: optionalKey(
      optionalRestJsonMember(Schema_Array(LensSummary)),
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
    ),
  }),
);

export type ListLensesResponseContent = typeof ListLensesResponseContent.Type;

export const ListLensReviewsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      WorkloadId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(32),
            isMaxCodePoints(32),
            schemaPattern,
          ),
        ),
      ),
      MilestoneNumber: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      LensReviewSummaries: optionalKey(
        optionalRestJsonMember(Schema_Array(LensReviewSummary)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
      ),
    }),
);

export type ListLensReviewsResponseContent =
  typeof ListLensReviewsResponseContent.Type;

export const ListWorkloadsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      WorkloadSummaries: optionalKey(
        optionalRestJsonMember(Schema_Array(WorkloadSummary)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
      ),
    }),
);

export type ListWorkloadsResponseContent =
  typeof ListWorkloadsResponseContent.Type;

export const MilestoneSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MilestoneNumber: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    MilestoneName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(100)),
      ),
    ),
    RecordedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    WorkloadSummary: optionalKey(optionalRestJsonMember(WorkloadSummary)),
  }).annotate({ identifier: "MilestoneSummary" }),
);

export type MilestoneSummary = typeof MilestoneSummary.Type;

export const ReviewTemplateLensReview = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LensAlias: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    LensArn: optionalKey(optionalRestJsonMember(Schema_String)),
    LensVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(32)),
      ),
    ),
    LensName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    LensStatus: optionalKey(optionalRestJsonMember(LensStatus)),
    PillarReviewSummaries: optionalKey(
      optionalRestJsonMember(Schema_Array(ReviewTemplatePillarReviewSummary)),
    ),
    UpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Notes: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(2084))),
    ),
    QuestionCounts: optionalKey(optionalRestJsonMember(QuestionCounts)),
    NextToken: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
    ),
  }).annotate({ identifier: "ReviewTemplateLensReview" }),
);

export type ReviewTemplateLensReview = typeof ReviewTemplateLensReview.Type;

export const GetReviewTemplateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReviewTemplate: optionalKey(optionalRestJsonMember(ReviewTemplate)),
    }),
  );

export type GetReviewTemplateResponseContent =
  typeof GetReviewTemplateResponseContent.Type;

export const UpdateReviewTemplateResponseContent =
  GetReviewTemplateResponseContent;

export type UpdateReviewTemplateResponseContent =
  typeof UpdateReviewTemplateResponseContent.Type;

export const ListReviewTemplatesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReviewTemplates: optionalKey(
        optionalRestJsonMember(Schema_Array(ReviewTemplateSummary)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
      ),
    }),
  );

export type ListReviewTemplatesResponseContent =
  typeof ListReviewTemplatesResponseContent.Type;

export const ListAgentRecommendationItemsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: Schema_Array(AgentRecommendationItemSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), schemaPattern_20),
        ),
      ),
    }),
  );

export type ListAgentRecommendationItemsResponseContent =
  typeof ListAgentRecommendationItemsResponseContent.Type;

export const ListCheckDetailsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CheckDetails: optionalKey(
        optionalRestJsonMember(Schema_Array(CheckDetail)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
      ),
    }),
);

export type ListCheckDetailsResponseContent =
  typeof ListCheckDetailsResponseContent.Type;

export const ListCheckSummariesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CheckSummaries: optionalKey(
        optionalRestJsonMember(Schema_Array(CheckSummary)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
      ),
    }),
  );

export type ListCheckSummariesResponseContent =
  typeof ListCheckSummariesResponseContent.Type;

export const ListLensReviewImprovementsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WorkloadId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(32),
            isMaxCodePoints(32),
            schemaPattern,
          ),
        ),
      ),
      MilestoneNumber: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      LensAlias: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
      LensArn: optionalKey(optionalRestJsonMember(Schema_String)),
      ImprovementSummaries: optionalKey(
        optionalRestJsonMember(Schema_Array(ImprovementSummary)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
      ),
    }),
  );

export type ListLensReviewImprovementsResponseContent =
  typeof ListLensReviewImprovementsResponseContent.Type;

export const ListNotificationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NotificationSummaries: optionalKey(
        optionalRestJsonMember(Schema_Array(NotificationSummary)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
      ),
    }),
  );

export type ListNotificationsResponseContent =
  typeof ListNotificationsResponseContent.Type;

export const ListProfileNotificationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NotificationSummaries: optionalKey(
        optionalRestJsonMember(Schema_Array(ProfileNotificationSummary)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
      ),
    }),
  );

export type ListProfileNotificationsResponseContent =
  typeof ListProfileNotificationsResponseContent.Type;

export const PutAgentPreferencesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    preferences: Schema_Array(PreferenceUpdate).check(
      isMinLength(1),
      isMaxLength(50),
    ),
  }),
);

export type PutAgentPreferencesRequest = typeof PutAgentPreferencesRequest.Type;

export const UpdateGlobalSettingsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OrganizationSharingStatus: optionalKey(
      optionalRestJsonMember(OrganizationSharingStatus),
    ),
    DiscoveryIntegrationStatus: optionalKey(
      optionalRestJsonMember(DiscoveryIntegrationStatus),
    ),
    JiraConfiguration: optionalKey(
      optionalRestJsonMember(AccountJiraConfigurationInput),
    ),
  }),
);

export type UpdateGlobalSettingsInput = typeof UpdateGlobalSettingsInput.Type;

export const UpdateLensReviewInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkloadId: Schema_String.check(
      isMinCodePoints(32),
      isMaxCodePoints(32),
      schemaPattern,
    ),
    LensAlias: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    LensNotes: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(2084))),
    ),
    PillarNotes: optionalKey(optionalRestJsonMember(PillarNotes)),
    JiraConfiguration: optionalKey(
      optionalRestJsonMember(JiraSelectedQuestionConfiguration),
    ),
  }),
);

export type UpdateLensReviewInput = typeof UpdateLensReviewInput.Type;

export const LensReview = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LensAlias: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    LensArn: optionalKey(optionalRestJsonMember(Schema_String)),
    LensVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(32)),
      ),
    ),
    LensName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    LensStatus: optionalKey(optionalRestJsonMember(LensStatus)),
    PillarReviewSummaries: optionalKey(
      optionalRestJsonMember(Schema_Array(PillarReviewSummary)),
    ),
    JiraConfiguration: optionalKey(
      optionalRestJsonMember(JiraSelectedQuestionConfiguration),
    ),
    UpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Notes: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(2084))),
    ),
    RiskCounts: optionalKey(optionalRestJsonMember(RiskCounts)),
    NextToken: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
    ),
    Profiles: optionalKey(
      optionalRestJsonMember(
        Schema_Array(WorkloadProfile).check(isMaxLength(1)),
      ),
    ),
    PrioritizedRiskCounts: optionalKey(optionalRestJsonMember(RiskCounts)),
  }).annotate({ identifier: "LensReview" }),
);

export type LensReview = typeof LensReview.Type;

export const ChoiceUpdates = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ChoiceUpdate).check(
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    ).annotate({
      identifier: "ChoiceUpdates",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ChoiceUpdates = typeof ChoiceUpdates.Type;

export const PillarDifference = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PillarId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    PillarName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    DifferenceStatus: optionalKey(optionalRestJsonMember(DifferenceStatus)),
    QuestionDifferences: optionalKey(
      optionalRestJsonMember(Schema_Array(QuestionDifference)),
    ),
  }).annotate({ identifier: "PillarDifference" }),
);

export type PillarDifference = typeof PillarDifference.Type;

export const Profile = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProfileArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(2084), schemaPattern_2),
      ),
    ),
    ProfileVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(32),
          schemaPattern_11,
        ),
      ),
    ),
    ProfileName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(100)),
      ),
    ),
    ProfileDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(100)),
      ),
    ),
    ProfileQuestions: optionalKey(
      optionalRestJsonMember(Schema_Array(ProfileQuestion)),
    ),
    Owner: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_14,
        ),
      ),
    ),
    CreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    UpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ShareInvitationId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "Profile" }),
);

export type Profile = typeof Profile.Type;

export const ProfileTemplate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TemplateName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(100)),
      ),
    ),
    TemplateQuestions: optionalKey(
      optionalRestJsonMember(Schema_Array(ProfileTemplateQuestion)),
    ),
    CreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    UpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ProfileTemplate" }),
);

export type ProfileTemplate = typeof ProfileTemplate.Type;

export const Choice = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChoiceId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    Title: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    HelpfulResource: optionalKey(optionalRestJsonMember(ChoiceContent)),
    ImprovementPlan: optionalKey(optionalRestJsonMember(ChoiceContent)),
    AdditionalResources: optionalKey(
      optionalRestJsonMember(Schema_Array(AdditionalResources)),
    ),
  }).annotate({ identifier: "Choice" }),
);

export type Choice = typeof Choice.Type;

export const PillarMetric = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PillarId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    RiskCounts: optionalKey(optionalRestJsonMember(RiskCounts)),
    Questions: optionalKey(
      optionalRestJsonMember(Schema_Array(QuestionMetric)),
    ),
  }).annotate({ identifier: "PillarMetric" }),
);

export type PillarMetric = typeof PillarMetric.Type;

export const GetAgentRecommendationGenerationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(schemaPattern_8),
      profileArn: Schema_String.check(isMaxCodePoints(2048), schemaPattern_3),
      name: optionalKey(optionalRestJsonMember(Schema_String)),
      status: GenerationStatus,
      estimatedCompletionTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      createdBy: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      lastModifiedBy: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
      lastModifiedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      generationType: optionalKey(optionalRestJsonMember(GenerationType)),
      generationRecommendationTypes: optionalKey(
        optionalRestJsonMember(
          Schema_Array(RecommendationType).check(
            isMaxLength(3),
            isUnique().annotate({ expected: "an array with unique items" }),
          ),
        ),
      ),
      startedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      endedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      errorDetails: optionalKey(optionalRestJsonMember(ErrorDetails)),
      additionalContext: optionalKey(
        optionalRestJsonMember(
          Json.annotate({ expected: "JSON value", format: "password" }),
        ),
      ),
      scope: optionalKey(optionalRestJsonMember(Scope)),
      progress: optionalKey(optionalRestJsonMember(Progress)),
    }),
  );

export type GetAgentRecommendationGenerationResponseContent =
  typeof GetAgentRecommendationGenerationResponseContent.Type;

export const StartAgentRecommendationGenerationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      profileArn: Schema_String.check(isMaxCodePoints(2048), schemaPattern_3),
      types: Schema_Array(RecommendationType).check(
        isMinLength(1),
        isMaxLength(2),
        isUnique().annotate({ expected: "an array with unique items" }),
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_23,
          ),
        ),
      ),
      additionalContext: optionalKey(
        optionalRestJsonMember(
          Json.annotate({ expected: "JSON value", format: "password" }),
        ),
      ),
      scope: optionalKey(optionalRestJsonMember(Scope)),
    }),
  );

export type StartAgentRecommendationGenerationRequest =
  typeof StartAgentRecommendationGenerationRequest.Type;

export const GetAgentOrganizationalReportResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      reportId: Schema_String.check(schemaPattern_8),
      ownerAccountId: Schema_String.check(schemaPattern_18),
      organizationId: Schema_String,
      label: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
        ),
      ),
      state: OrganizationalReportState,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      filters: optionalKey(optionalRestJsonMember(OrganizationalReportFilters)),
      coverageSummary: optionalKey(optionalRestJsonMember(CoverageSummary)),
    }),
  );

export type GetAgentOrganizationalReportResponseContent =
  typeof GetAgentOrganizationalReportResponseContent.Type;

export const CreateAgentContextResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      context: ContextSummary,
    }),
  );

export type CreateAgentContextResponseContent =
  typeof CreateAgentContextResponseContent.Type;

export const GetAgentContextResponseContent = CreateAgentContextResponseContent;

export type GetAgentContextResponseContent =
  typeof GetAgentContextResponseContent.Type;

export const ListAgentContextsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: Schema_Array(ContextSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), schemaPattern_20),
        ),
      ),
    }),
  );

export type ListAgentContextsResponseContent =
  typeof ListAgentContextsResponseContent.Type;

export const UpdateAgentContextResponseContent =
  CreateAgentContextResponseContent;

export type UpdateAgentContextResponseContent =
  typeof UpdateAgentContextResponseContent.Type;

export const ListAgentProfilesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: Schema_Array(AgentProfileSummary).check(
        isUnique().annotate({ expected: "an array with unique items" }),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), schemaPattern_20),
        ),
      ),
    }),
  );

export type ListAgentProfilesResponseContent =
  typeof ListAgentProfilesResponseContent.Type;

export const GetWorkloadResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Workload: optionalKey(optionalRestJsonMember(Workload)),
  }),
);

export type GetWorkloadResponseContent = typeof GetWorkloadResponseContent.Type;

export const UpdateWorkloadResponseContent = GetWorkloadResponseContent;

export type UpdateWorkloadResponseContent =
  typeof UpdateWorkloadResponseContent.Type;

export const Milestone = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MilestoneNumber: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    MilestoneName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(100)),
      ),
    ),
    RecordedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Workload: optionalKey(optionalRestJsonMember(Workload)),
  }).annotate({ identifier: "Milestone" }),
);

export type Milestone = typeof Milestone.Type;

export const ListMilestonesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      WorkloadId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(32),
            isMaxCodePoints(32),
            schemaPattern,
          ),
        ),
      ),
      MilestoneSummaries: optionalKey(
        optionalRestJsonMember(Schema_Array(MilestoneSummary)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
      ),
    }),
);

export type ListMilestonesResponseContent =
  typeof ListMilestonesResponseContent.Type;

export const GetReviewTemplateLensReviewResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TemplateArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(50),
            isMaxCodePoints(250),
            schemaPattern_13,
          ),
        ),
      ),
      LensReview: optionalKey(optionalRestJsonMember(ReviewTemplateLensReview)),
    }),
  );

export type GetReviewTemplateLensReviewResponseContent =
  typeof GetReviewTemplateLensReviewResponseContent.Type;

export const UpdateReviewTemplateLensReviewResponseContent =
  GetReviewTemplateLensReviewResponseContent;

export type UpdateReviewTemplateLensReviewResponseContent =
  typeof UpdateReviewTemplateLensReviewResponseContent.Type;

export const GetLensReviewResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      WorkloadId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(32),
            isMaxCodePoints(32),
            schemaPattern,
          ),
        ),
      ),
      MilestoneNumber: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      LensReview: optionalKey(optionalRestJsonMember(LensReview)),
    }),
);

export type GetLensReviewResponseContent =
  typeof GetLensReviewResponseContent.Type;

export const UpdateLensReviewResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      WorkloadId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(32),
            isMaxCodePoints(32),
            schemaPattern,
          ),
        ),
      ),
      LensReview: optionalKey(optionalRestJsonMember(LensReview)),
    }),
);

export type UpdateLensReviewResponseContent =
  typeof UpdateLensReviewResponseContent.Type;

export const UpdateAnswerInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkloadId: Schema_String.check(
      isMinCodePoints(32),
      isMaxCodePoints(32),
      schemaPattern,
    ),
    LensAlias: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    QuestionId: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    SelectedChoices: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMinLength(1), isMaxCodePoints(64))),
      ),
    ),
    ChoiceUpdates: optionalKey(optionalRestJsonMember(ChoiceUpdates)),
    Notes: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(2084))),
    ),
    IsApplicable: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Reason: optionalKey(optionalRestJsonMember(AnswerReason)),
  }),
);

export type UpdateAnswerInput = typeof UpdateAnswerInput.Type;

export const UpdateReviewTemplateAnswerInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TemplateArn: Schema_String.check(
        isMinCodePoints(50),
        isMaxCodePoints(250),
        schemaPattern_13,
      ),
      LensAlias: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      QuestionId: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      SelectedChoices: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
          ),
        ),
      ),
      ChoiceUpdates: optionalKey(optionalRestJsonMember(ChoiceUpdates)),
      Notes: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(2084))),
      ),
      IsApplicable: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      Reason: optionalKey(optionalRestJsonMember(AnswerReason)),
    }),
);

export type UpdateReviewTemplateAnswerInput =
  typeof UpdateReviewTemplateAnswerInput.Type;

export const VersionDifferences = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PillarDifferences: optionalKey(
      optionalRestJsonMember(Schema_Array(PillarDifference)),
    ),
  }).annotate({ identifier: "VersionDifferences" }),
);

export type VersionDifferences = typeof VersionDifferences.Type;

export const GetProfileResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Profile: optionalKey(optionalRestJsonMember(Profile)),
  }),
);

export type GetProfileResponseContent = typeof GetProfileResponseContent.Type;

export const UpdateProfileResponseContent = GetProfileResponseContent;

export type UpdateProfileResponseContent =
  typeof UpdateProfileResponseContent.Type;

export const GetProfileTemplateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProfileTemplate: optionalKey(optionalRestJsonMember(ProfileTemplate)),
    }),
  );

export type GetProfileTemplateResponseContent =
  typeof GetProfileTemplateResponseContent.Type;

export const Answer = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    QuestionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    PillarId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    QuestionTitle: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
    QuestionDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    ImprovementPlanUrl: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    HelpfulResourceUrl: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    HelpfulResourceDisplayText: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    Choices: optionalKey(optionalRestJsonMember(Schema_Array(Choice))),
    SelectedChoices: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMinLength(1), isMaxCodePoints(64))),
      ),
    ),
    ChoiceAnswers: optionalKey(
      optionalRestJsonMember(Schema_Array(ChoiceAnswer)),
    ),
    IsApplicable: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Risk: optionalKey(optionalRestJsonMember(Risk)),
    Notes: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(2084))),
    ),
    Reason: optionalKey(optionalRestJsonMember(AnswerReason)),
    JiraConfiguration: optionalKey(optionalRestJsonMember(JiraConfiguration)),
  }).annotate({ identifier: "Answer" }),
);

export type Answer = typeof Answer.Type;

export const ReviewTemplateAnswer = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    QuestionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    PillarId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    QuestionTitle: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
    QuestionDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    ImprovementPlanUrl: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    HelpfulResourceUrl: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    HelpfulResourceDisplayText: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    Choices: optionalKey(optionalRestJsonMember(Schema_Array(Choice))),
    SelectedChoices: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMinLength(1), isMaxCodePoints(64))),
      ),
    ),
    ChoiceAnswers: optionalKey(
      optionalRestJsonMember(Schema_Array(ChoiceAnswer)),
    ),
    IsApplicable: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    AnswerStatus: optionalKey(
      optionalRestJsonMember(ReviewTemplateAnswerStatus),
    ),
    Notes: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(2084))),
    ),
    Reason: optionalKey(optionalRestJsonMember(AnswerReason)),
  }).annotate({ identifier: "ReviewTemplateAnswer" }),
);

export type ReviewTemplateAnswer = typeof ReviewTemplateAnswer.Type;

export const AnswerSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    QuestionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    PillarId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    QuestionTitle: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
    Choices: optionalKey(optionalRestJsonMember(Schema_Array(Choice))),
    SelectedChoices: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMinLength(1), isMaxCodePoints(64))),
      ),
    ),
    ChoiceAnswerSummaries: optionalKey(
      optionalRestJsonMember(Schema_Array(ChoiceAnswerSummary)),
    ),
    IsApplicable: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Risk: optionalKey(optionalRestJsonMember(Risk)),
    Reason: optionalKey(optionalRestJsonMember(AnswerReason)),
    QuestionType: optionalKey(optionalRestJsonMember(QuestionType)),
    JiraConfiguration: optionalKey(optionalRestJsonMember(JiraConfiguration)),
  }).annotate({ identifier: "AnswerSummary" }),
);

export type AnswerSummary = typeof AnswerSummary.Type;

export const ReviewTemplateAnswerSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      QuestionId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
      PillarId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        ),
      ),
      QuestionTitle: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        ),
      ),
      Choices: optionalKey(optionalRestJsonMember(Schema_Array(Choice))),
      SelectedChoices: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
          ),
        ),
      ),
      ChoiceAnswerSummaries: optionalKey(
        optionalRestJsonMember(Schema_Array(ChoiceAnswerSummary)),
      ),
      IsApplicable: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      AnswerStatus: optionalKey(
        optionalRestJsonMember(ReviewTemplateAnswerStatus),
      ),
      Reason: optionalKey(optionalRestJsonMember(AnswerReason)),
      QuestionType: optionalKey(optionalRestJsonMember(QuestionType)),
    }).annotate({ identifier: "ReviewTemplateAnswerSummary" }),
);

export type ReviewTemplateAnswerSummary =
  typeof ReviewTemplateAnswerSummary.Type;

export const LensMetric = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LensArn: optionalKey(optionalRestJsonMember(Schema_String)),
    Pillars: optionalKey(optionalRestJsonMember(Schema_Array(PillarMetric))),
    RiskCounts: optionalKey(optionalRestJsonMember(RiskCounts)),
  }).annotate({ identifier: "LensMetric" }),
);

export type LensMetric = typeof LensMetric.Type;

export const GetMilestoneResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      WorkloadId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(32),
            isMaxCodePoints(32),
            schemaPattern,
          ),
        ),
      ),
      Milestone: optionalKey(optionalRestJsonMember(Milestone)),
    }),
);

export type GetMilestoneResponseContent =
  typeof GetMilestoneResponseContent.Type;

export const GetLensVersionDifferenceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LensAlias: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
      LensArn: optionalKey(optionalRestJsonMember(Schema_String)),
      BaseLensVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(32)),
        ),
      ),
      TargetLensVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(32)),
        ),
      ),
      LatestLensVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(32)),
        ),
      ),
      VersionDifferences: optionalKey(
        optionalRestJsonMember(VersionDifferences),
      ),
    }),
  );

export type GetLensVersionDifferenceResponseContent =
  typeof GetLensVersionDifferenceResponseContent.Type;

export const GetAnswerResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkloadId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(32),
          isMaxCodePoints(32),
          schemaPattern,
        ),
      ),
    ),
    MilestoneNumber: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    LensAlias: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    LensArn: optionalKey(optionalRestJsonMember(Schema_String)),
    Answer: optionalKey(optionalRestJsonMember(Answer)),
  }),
);

export type GetAnswerResponseContent = typeof GetAnswerResponseContent.Type;

export const UpdateAnswerResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      WorkloadId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(32),
            isMaxCodePoints(32),
            schemaPattern,
          ),
        ),
      ),
      LensAlias: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
      LensArn: optionalKey(optionalRestJsonMember(Schema_String)),
      Answer: optionalKey(optionalRestJsonMember(Answer)),
    }),
);

export type UpdateAnswerResponseContent =
  typeof UpdateAnswerResponseContent.Type;

export const GetReviewTemplateAnswerResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TemplateArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(50),
            isMaxCodePoints(250),
            schemaPattern_13,
          ),
        ),
      ),
      LensAlias: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
      Answer: optionalKey(optionalRestJsonMember(ReviewTemplateAnswer)),
    }),
  );

export type GetReviewTemplateAnswerResponseContent =
  typeof GetReviewTemplateAnswerResponseContent.Type;

export const UpdateReviewTemplateAnswerResponseContent =
  GetReviewTemplateAnswerResponseContent;

export type UpdateReviewTemplateAnswerResponseContent =
  typeof UpdateReviewTemplateAnswerResponseContent.Type;

export const ListAnswersResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkloadId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(32),
          isMaxCodePoints(32),
          schemaPattern,
        ),
      ),
    ),
    MilestoneNumber: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    LensAlias: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    LensArn: optionalKey(optionalRestJsonMember(Schema_String)),
    AnswerSummaries: optionalKey(
      optionalRestJsonMember(Schema_Array(AnswerSummary)),
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
    ),
  }),
);

export type ListAnswersResponseContent = typeof ListAnswersResponseContent.Type;

export const ListReviewTemplateAnswersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TemplateArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(50),
            isMaxCodePoints(250),
            schemaPattern_13,
          ),
        ),
      ),
      LensAlias: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
      AnswerSummaries: optionalKey(
        optionalRestJsonMember(Schema_Array(ReviewTemplateAnswerSummary)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
      ),
    }),
  );

export type ListReviewTemplateAnswersResponseContent =
  typeof ListReviewTemplateAnswersResponseContent.Type;

export const ConsolidatedReportMetric = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MetricType: optionalKey(optionalRestJsonMember(MetricType)),
    RiskCounts: optionalKey(optionalRestJsonMember(RiskCounts)),
    WorkloadId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(32),
          isMaxCodePoints(32),
          schemaPattern,
        ),
      ),
    ),
    WorkloadName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(100)),
      ),
    ),
    WorkloadArn: optionalKey(optionalRestJsonMember(Schema_String)),
    UpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Lenses: optionalKey(optionalRestJsonMember(Schema_Array(LensMetric))),
    LensesAppliedCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "ConsolidatedReportMetric" }),
);

export type ConsolidatedReportMetric = typeof ConsolidatedReportMetric.Type;

export const GetConsolidatedReportResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Metrics: optionalKey(
        optionalRestJsonMember(Schema_Array(ConsolidatedReportMetric)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
      ),
      Base64String: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetConsolidatedReportResponseContent =
  typeof GetConsolidatedReportResponseContent.Type;
