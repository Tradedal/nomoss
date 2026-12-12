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
  isUnique as Schema_isUnique,
  Json as Schema_Json,
  Never as Schema_Never,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-f]{32}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]*:wellarchitected:[a-z]{2}(-gov)?-[a-z]+-\\d:\\d{12}:profile\\/[a-z0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\x21-\\x7E]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws([a-z0-9-]+)?:wellarchitected:[a-z0-9-]{6,64}:\\d{12}:agent-profile\\/([a-zA-Z0-9_-]+)$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(?:(?!\\$\\{[a-zA-Z]+:)[\\P{C}])+$", "u"),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(?:(?!\\$\\{[a-zA-Z]+:)[\\P{C}])*$", "u"),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:([a-z\\-]+):iam::\\d{12}:role\\/(service-role\\/)?[a-zA-Z0-9+=,.@\\-_]+$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\x00-\\x7F]*$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9-]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[A-Za-z0-9-_.,:/()@!&?#+'\u2019\\s]+$", "u"),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-us-gov|-iso(-[a-z])?|-cn)?:wellarchitected:[a-z]{2}(-gov|-iso([a-z])?)?-[a-z]+-\\d:\\d{12}:(review-template)\\/[a-f0-9]{32}$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(|(https?|ftp):\\/\\/[^\\s/$.?#].[^\\s]*)$", "u"),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\\d:\\d{12}:\\/applications\\/[a-z0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws([a-z0-9-]+)?:wellarchitected:[a-z0-9-]{6,64}:\\d{12}:agent-recommendation\\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9+\\/=_-]+$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\P{C}]+$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9_-]+$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[\\p{L}\\p{N}\\p{Z}_.:/=+@-]+$", "u"),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z]{2}(-gov)?-[a-z]+-\\d+$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(?:(?!\\$\\{[a-zA-Z]+:)[\\P{C}\\r\\n])*$", "u"),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z]{2}-[a-z]+-\\d{1}$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+$", "u"),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Z][A-Z0-9_]*$", "u")),
);

export const AssociateLensesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkloadId: Schema_String.check(
      Schema_isMinCodePoints(32),
      Schema_isMaxCodePoints(32),
      schemaPattern,
    ),
    LensAliases: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).check(Schema_isMinLength(1)),
  }),
);

export type AssociateLensesInput = typeof AssociateLensesInput.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
  Schema_Struct({
    Message: Schema_String,
    QuotaCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ServiceCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const AssociateProfilesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkloadId: Schema_String.check(
      Schema_isMinCodePoints(32),
      Schema_isMaxCodePoints(32),
      schemaPattern,
    ),
    ProfileArns: Schema_Array(
      Schema_String.check(Schema_isMaxCodePoints(2084), schemaPattern_2),
    ).check(Schema_isMinLength(1)),
  }),
);

export type AssociateProfilesInput = typeof AssociateProfilesInput.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Message: Schema_String,
      ResourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ResourceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      QuotaCode: Schema_String,
      ServiceCode: Schema_String,
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const CreateLensShareInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LensAlias: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    SharedWith: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(2048),
    ),
    ClientRequestToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_9,
    ),
  }),
);

export type CreateLensShareInput = typeof CreateLensShareInput.Type;

export const CreateLensShareResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ShareId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }),
);

export type CreateLensShareResponseContent =
  typeof CreateLensShareResponseContent.Type;

export const CreateLensVersionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LensAlias: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    LensVersion: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(32),
    ),
    IsMajorVersion: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    ClientRequestToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_9,
    ),
  }),
);

export type CreateLensVersionInput = typeof CreateLensVersionInput.Type;

export const CreateLensVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LensArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      LensVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(32),
          ),
        ),
      ),
    }),
  );

export type CreateLensVersionResponseContent =
  typeof CreateLensVersionResponseContent.Type;

export const CreateMilestoneInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkloadId: Schema_String.check(
      Schema_isMinCodePoints(32),
      Schema_isMaxCodePoints(32),
      schemaPattern,
    ),
    MilestoneName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(100),
    ),
    ClientRequestToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_9,
    ),
  }),
);

export type CreateMilestoneInput = typeof CreateMilestoneInput.Type;

export const CreateMilestoneResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      WorkloadId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(32),
            Schema_isMaxCodePoints(32),
            schemaPattern,
          ),
        ),
      ),
      MilestoneNumber: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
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
    Schema_Struct({
      ProfileArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(2084), schemaPattern_2),
        ),
      ),
      ProfileVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(32),
            schemaPattern_10,
          ),
        ),
      ),
    }),
);

export type CreateProfileResponseContent =
  typeof CreateProfileResponseContent.Type;

export const CreateProfileShareInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProfileArn: Schema_String.check(
      Schema_isMaxCodePoints(2084),
      schemaPattern_2,
    ),
    SharedWith: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(2048),
    ),
    ClientRequestToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_9,
    ),
  }),
);

export type CreateProfileShareInput = typeof CreateProfileShareInput.Type;

export const CreateProfileShareResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ShareId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ProfileArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(2084), schemaPattern_2),
        ),
      ),
    }),
  );

export type CreateProfileShareResponseContent =
  typeof CreateProfileShareResponseContent.Type;

export const CreateReviewTemplateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TemplateArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(50),
            Schema_isMaxCodePoints(250),
            schemaPattern_12,
          ),
        ),
      ),
    }),
  );

export type CreateReviewTemplateResponseContent =
  typeof CreateReviewTemplateResponseContent.Type;

export const CreateTemplateShareInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TemplateArn: Schema_String.check(
      Schema_isMinCodePoints(50),
      Schema_isMaxCodePoints(250),
      schemaPattern_12,
    ),
    SharedWith: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(2048),
    ),
    ClientRequestToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_9,
    ),
  }),
);

export type CreateTemplateShareInput = typeof CreateTemplateShareInput.Type;

export const CreateTemplateShareResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TemplateArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(50),
            Schema_isMaxCodePoints(250),
            schemaPattern_12,
          ),
        ),
      ),
      ShareId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }),
  );

export type CreateTemplateShareResponseContent =
  typeof CreateTemplateShareResponseContent.Type;

export const CreateWorkloadResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      WorkloadId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(32),
            Schema_isMaxCodePoints(32),
            schemaPattern,
          ),
        ),
      ),
      WorkloadArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type CreateWorkloadResponseContent =
  typeof CreateWorkloadResponseContent.Type;

export const CreateWorkloadShareResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      WorkloadId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(32),
            Schema_isMaxCodePoints(32),
            schemaPattern,
          ),
        ),
      ),
      ShareId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }),
  );

export type CreateWorkloadShareResponseContent =
  typeof CreateWorkloadShareResponseContent.Type;

export const DeleteAgentContextRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    profileArn: Schema_String.check(
      Schema_isMaxCodePoints(2048),
      schemaPattern_4,
    ),
    id: Schema_String.check(schemaPattern_16),
  }),
);

export type DeleteAgentContextRequest = typeof DeleteAgentContextRequest.Type;

export const DeleteAgentGoalRequest = DeleteAgentContextRequest;

export type DeleteAgentGoalRequest = typeof DeleteAgentGoalRequest.Type;

export const DeleteAgentProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    profileArn: Schema_String.check(
      Schema_isMaxCodePoints(2048),
      schemaPattern_4,
    ),
  }),
);

export type DeleteAgentProfileRequest = typeof DeleteAgentProfileRequest.Type;

export const DeleteLensShareInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ShareId: Schema_String.check(schemaPattern),
    LensAlias: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    ClientRequestToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_9,
    ),
  }),
);

export type DeleteLensShareInput = typeof DeleteLensShareInput.Type;

export const DeleteProfileInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProfileArn: Schema_String.check(
      Schema_isMaxCodePoints(2084),
      schemaPattern_2,
    ),
    ClientRequestToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_9,
    ),
  }),
);

export type DeleteProfileInput = typeof DeleteProfileInput.Type;

export const DeleteProfileShareInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ShareId: Schema_String.check(schemaPattern),
    ProfileArn: Schema_String.check(
      Schema_isMaxCodePoints(2084),
      schemaPattern_2,
    ),
    ClientRequestToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_9,
    ),
  }),
);

export type DeleteProfileShareInput = typeof DeleteProfileShareInput.Type;

export const DeleteReviewTemplateInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TemplateArn: Schema_String.check(
      Schema_isMinCodePoints(50),
      Schema_isMaxCodePoints(250),
      schemaPattern_12,
    ),
    ClientRequestToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_9,
    ),
  }),
);

export type DeleteReviewTemplateInput = typeof DeleteReviewTemplateInput.Type;

export const DeleteTemplateShareInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ShareId: Schema_String.check(schemaPattern),
    TemplateArn: Schema_String.check(
      Schema_isMinCodePoints(50),
      Schema_isMaxCodePoints(250),
      schemaPattern_12,
    ),
    ClientRequestToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_9,
    ),
  }),
);

export type DeleteTemplateShareInput = typeof DeleteTemplateShareInput.Type;

export const DeleteWorkloadInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkloadId: Schema_String.check(
      Schema_isMinCodePoints(32),
      Schema_isMaxCodePoints(32),
      schemaPattern,
    ),
    ClientRequestToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_9,
    ),
  }),
);

export type DeleteWorkloadInput = typeof DeleteWorkloadInput.Type;

export const DeleteWorkloadShareInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ShareId: Schema_String.check(schemaPattern),
    WorkloadId: Schema_String.check(
      Schema_isMinCodePoints(32),
      Schema_isMaxCodePoints(32),
      schemaPattern,
    ),
    ClientRequestToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_9,
    ),
  }),
);

export type DeleteWorkloadShareInput = typeof DeleteWorkloadShareInput.Type;

export const DisassociateLensesInput = AssociateLensesInput;

export type DisassociateLensesInput = typeof DisassociateLensesInput.Type;

export const DisassociateProfilesInput = AssociateProfilesInput;

export type DisassociateProfilesInput = typeof DisassociateProfilesInput.Type;

export const ExportLensInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LensAlias: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    LensVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(32)),
      ),
    ),
  }),
);

export type ExportLensInput = typeof ExportLensInput.Type;

export const ExportLensResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LensJSON: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(500000),
        ),
      ),
    ),
  }),
);

export type ExportLensResponseContent = typeof ExportLensResponseContent.Type;

export const GetAgentContextRequest = DeleteAgentContextRequest;

export type GetAgentContextRequest = typeof GetAgentContextRequest.Type;

export const GetAgentGoalRequest = DeleteAgentContextRequest;

export type GetAgentGoalRequest = typeof GetAgentGoalRequest.Type;

export const GetAgentProfileRequest = DeleteAgentProfileRequest;

export type GetAgentProfileRequest = typeof GetAgentProfileRequest.Type;

export const GetAgentRecommendationGenerationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      profileArn: Schema_String.check(
        Schema_isMaxCodePoints(2048),
        schemaPattern_4,
      ),
      generationId: Schema_String.check(schemaPattern_16),
    }),
  );

export type GetAgentRecommendationGenerationRequest =
  typeof GetAgentRecommendationGenerationRequest.Type;

export const GetAnswerInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkloadId: Schema_String.check(
      Schema_isMinCodePoints(32),
      Schema_isMaxCodePoints(32),
      schemaPattern,
    ),
    LensAlias: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    QuestionId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    MilestoneNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
  }),
);

export type GetAnswerInput = typeof GetAnswerInput.Type;

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Never),
);

export type Unit = typeof Unit.Type;

export const GetLensInput = ExportLensInput;

export type GetLensInput = typeof GetLensInput.Type;

export const GetLensReviewInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkloadId: Schema_String.check(
      Schema_isMinCodePoints(32),
      Schema_isMaxCodePoints(32),
      schemaPattern,
    ),
    LensAlias: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    MilestoneNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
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
    Schema_Struct({
      LensAlias: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
      ),
      BaseLensVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(32),
          ),
        ),
      ),
      TargetLensVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(32),
          ),
        ),
      ),
    }),
);

export type GetLensVersionDifferenceInput =
  typeof GetLensVersionDifferenceInput.Type;

export const GetMilestoneInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkloadId: Schema_String.check(
      Schema_isMinCodePoints(32),
      Schema_isMaxCodePoints(32),
      schemaPattern,
    ),
    MilestoneNumber: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
  }),
);

export type GetMilestoneInput = typeof GetMilestoneInput.Type;

export const GetProfileInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProfileArn: Schema_String.check(
      Schema_isMaxCodePoints(2084),
      schemaPattern_2,
    ),
    ProfileVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(32),
          schemaPattern_10,
        ),
      ),
    ),
  }),
);

export type GetProfileInput = typeof GetProfileInput.Type;

export const GetProfileTemplateInput = Unit;

export type GetProfileTemplateInput = typeof GetProfileTemplateInput.Type;

export const GetReviewTemplateInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TemplateArn: Schema_String.check(
      Schema_isMinCodePoints(50),
      Schema_isMaxCodePoints(250),
      schemaPattern_12,
    ),
  }),
);

export type GetReviewTemplateInput = typeof GetReviewTemplateInput.Type;

export const GetReviewTemplateAnswerInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TemplateArn: Schema_String.check(
        Schema_isMinCodePoints(50),
        Schema_isMaxCodePoints(250),
        schemaPattern_12,
      ),
      LensAlias: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
      ),
      QuestionId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
      ),
    }),
);

export type GetReviewTemplateAnswerInput =
  typeof GetReviewTemplateAnswerInput.Type;

export const GetReviewTemplateLensReviewInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TemplateArn: Schema_String.check(
        Schema_isMinCodePoints(50),
        Schema_isMaxCodePoints(250),
        schemaPattern_12,
      ),
      LensAlias: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
      ),
    }),
  );

export type GetReviewTemplateLensReviewInput =
  typeof GetReviewTemplateLensReviewInput.Type;

export const GetWorkloadInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkloadId: Schema_String.check(
      Schema_isMinCodePoints(32),
      Schema_isMaxCodePoints(32),
      schemaPattern,
    ),
  }),
);

export type GetWorkloadInput = typeof GetWorkloadInput.Type;

export const ListAgentContextsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    profileArn: Schema_String.check(
      Schema_isMaxCodePoints(2048),
      schemaPattern_4,
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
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
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), schemaPattern_18),
      ),
    ),
  }),
);

export type ListAgentContextsRequest = typeof ListAgentContextsRequest.Type;

export const ListAgentGoalsRequest = ListAgentContextsRequest;

export type ListAgentGoalsRequest = typeof ListAgentGoalsRequest.Type;

export const ListAgentProfilesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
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
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), schemaPattern_18),
      ),
    ),
  }),
);

export type ListAgentProfilesRequest = typeof ListAgentProfilesRequest.Type;

export const ListCheckDetailsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkloadId: Schema_String.check(
      Schema_isMinCodePoints(32),
      Schema_isMaxCodePoints(32),
      schemaPattern,
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
    ),
    MaxResults: Schema_optionalKey(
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
    LensArn: Schema_String,
    PillarId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    QuestionId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    ChoiceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
  }),
);

export type ListCheckDetailsInput = typeof ListCheckDetailsInput.Type;

export const ListCheckSummariesInput = ListCheckDetailsInput;

export type ListCheckSummariesInput = typeof ListCheckSummariesInput.Type;

export const ListLensReviewsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkloadId: Schema_String.check(
      Schema_isMinCodePoints(32),
      Schema_isMaxCodePoints(32),
      schemaPattern,
    ),
    MilestoneNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
    ),
    MaxResults: Schema_optionalKey(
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
  }),
);

export type ListLensReviewsInput = typeof ListLensReviewsInput.Type;

export const ListMilestonesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkloadId: Schema_String.check(
      Schema_isMinCodePoints(32),
      Schema_isMaxCodePoints(32),
      schemaPattern,
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
    ),
    MaxResults: Schema_optionalKey(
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
  }),
);

export type ListMilestonesInput = typeof ListMilestonesInput.Type;

export const ListNotificationsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkloadId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(32),
          Schema_isMaxCodePoints(32),
          schemaPattern,
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
    ),
    MaxResults: Schema_optionalKey(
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
    ResourceArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(50),
          Schema_isMaxCodePoints(250),
          schemaPattern_12,
        ),
      ),
    ),
  }),
);

export type ListNotificationsInput = typeof ListNotificationsInput.Type;

export const ListProfileNotificationsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      WorkloadId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(32),
            Schema_isMaxCodePoints(32),
            schemaPattern,
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
      ),
      MaxResults: Schema_optionalKey(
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
    }),
);

export type ListProfileNotificationsInput =
  typeof ListProfileNotificationsInput.Type;

export const ListReviewTemplateAnswersInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TemplateArn: Schema_String.check(
        Schema_isMinCodePoints(50),
        Schema_isMaxCodePoints(250),
        schemaPattern_12,
      ),
      LensAlias: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
      ),
      PillarId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
      ),
      MaxResults: Schema_optionalKey(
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
    }),
);

export type ListReviewTemplateAnswersInput =
  typeof ListReviewTemplateAnswersInput.Type;

export const ListReviewTemplatesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
    ),
    MaxResults: Schema_optionalKey(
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
  }),
);

export type ListReviewTemplatesInput = typeof ListReviewTemplatesInput.Type;

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkloadArn: Schema_String,
  }),
);

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const ListWorkloadsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkloadNamePrefix: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(100))),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
    ),
    MaxResults: Schema_optionalKey(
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
  }),
);

export type ListWorkloadsInput = typeof ListWorkloadsInput.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkloadArn: Schema_String,
    TagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_21,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const UpdateReviewTemplateInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TemplateArn: Schema_String.check(
      Schema_isMinCodePoints(50),
      Schema_isMaxCodePoints(250),
      schemaPattern_12,
    ),
    TemplateName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(100),
          schemaPattern_11,
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(250),
          schemaPattern_11,
        ),
      ),
    ),
    Notes: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(2084))),
    ),
    LensesToAssociate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      ),
    ),
    LensesToDisassociate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      ),
    ),
  }),
);

export type UpdateReviewTemplateInput = typeof UpdateReviewTemplateInput.Type;

export const UpgradeLensReviewInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkloadId: Schema_String.check(
      Schema_isMinCodePoints(32),
      Schema_isMaxCodePoints(32),
      schemaPattern,
    ),
    LensAlias: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    MilestoneName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(100),
    ),
    ClientRequestToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_9,
        ),
      ),
    ),
  }),
);

export type UpgradeLensReviewInput = typeof UpgradeLensReviewInput.Type;

export const UpgradeProfileVersionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkloadId: Schema_String.check(
      Schema_isMinCodePoints(32),
      Schema_isMaxCodePoints(32),
      schemaPattern,
    ),
    ProfileArn: Schema_String.check(
      Schema_isMaxCodePoints(2084),
      schemaPattern_2,
    ),
    MilestoneName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(100),
        ),
      ),
    ),
    ClientRequestToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_9,
        ),
      ),
    ),
  }),
);

export type UpgradeProfileVersionInput = typeof UpgradeProfileVersionInput.Type;

export const UpgradeReviewTemplateLensReviewInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TemplateArn: Schema_String.check(
        Schema_isMinCodePoints(50),
        Schema_isMaxCodePoints(250),
        schemaPattern_12,
      ),
      LensAlias: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
      ),
      ClientRequestToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_9,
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
  Schema_Struct({
    Name: Schema_String,
    Message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const ContextType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContextType" }),
);

export type ContextType = typeof ContextType.Type;

export const Pillar = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Pillar" }),
);

export type Pillar = typeof Pillar.Type;

export const AggregationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_String.check(schemaPattern_22),
    regions: Schema_Array(
      Schema_String.check(Schema_isMaxCodePoints(64), schemaPattern_25),
    ).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(25),
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
    accessRoleArn: Schema_String.check(
      Schema_isMaxCodePoints(2048),
      schemaPattern_8,
    ),
  }).annotate({ identifier: "AggregationConfiguration" }),
);

export type AggregationConfiguration = typeof AggregationConfiguration.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_26,
    ),
    value: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_26,
    ),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const FieldErrors = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(1024)),
  ).check(
    Schema_isMaxProperties(100).annotate({
      expected: "a value with at most 100 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
    ).annotate({
      identifier: "FieldErrors",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type FieldErrors = typeof FieldErrors.Type;

export const ProfileQuestionUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QuestionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    SelectedChoiceIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "ProfileQuestionUpdate" }),
);

export type ProfileQuestionUpdate = typeof ProfileQuestionUpdate.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_21,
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
  Schema_Struct({
    estimate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(40),
        ),
      ),
    ),
    detail: Schema_String.check(
      Schema_isMinCodePoints(30),
      Schema_isMaxCodePoints(300),
    ),
  }).annotate({ identifier: "Roi" }),
);

export type Roi = typeof Roi.Type;

export const Insight = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    usagePattern: Schema_String.check(
      Schema_isMinCodePoints(100),
      Schema_isMaxCodePoints(2000),
    ),
    signalsDetected: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(30),
          Schema_isMaxCodePoints(1500),
        ),
      ),
    ),
  }).annotate({ identifier: "Insight" }),
);

export type Insight = typeof Insight.Type;

export const RemediationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    recommendation: Schema_String.check(
      Schema_isMinCodePoints(80),
      Schema_isMaxCodePoints(240),
    ),
    steps: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(200),
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(5)),
  }).annotate({ identifier: "RemediationSummary" }),
);

export type RemediationSummary = typeof RemediationSummary.Type;

export const RecommendationSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecommendationSource" }),
);

export type RecommendationSource = typeof RecommendationSource.Type;

export const RecommendationGoal = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    title: Schema_String,
  }).annotate({ identifier: "RecommendationGoal" }),
);

export type RecommendationGoal = typeof RecommendationGoal.Type;

export const GenerationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GenerationStatus" }),
);

export type GenerationStatus = typeof GenerationStatus.Type;

export const Progress = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    stepsCompleted: Schema_Number.check(Schema_isFinite()),
    totalSteps: Schema_Number.check(Schema_isFinite()),
    completionPercentage: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "Progress" }),
);

export type Progress = typeof Progress.Type;

export const ErrorDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    code: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ErrorDetails" }),
);

export type ErrorDetails = typeof ErrorDetails.Type;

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
  Schema_Struct({
    LensAlias: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    LensArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Base64String: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
  Schema_Struct({
    ProfileArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(2084), schemaPattern_2),
      ),
    ),
    ProfileVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(32),
          schemaPattern_10,
        ),
      ),
    ),
    ProfileName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(100),
        ),
      ),
    ),
    ProfileDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(100),
        ),
      ),
    ),
    Owner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_13,
        ),
      ),
    ),
    CreatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    UpdatedAt: Schema_optionalKey(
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
    Schema_String.check(Schema_isMaxCodePoints(2084)),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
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
  Schema_Struct({
    key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_5,
    ),
    value: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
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

export const RiskRating = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RiskRating" }),
);

export type RiskRating = typeof RiskRating.Type;

export const RemediationStep = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    title: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(80),
        ),
      ),
    ),
    content: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(80),
      Schema_isMaxCodePoints(8000),
    ),
  }).annotate({ identifier: "RemediationStep" }),
);

export type RemediationStep = typeof RemediationStep.Type;

export const ResourceLink = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    url: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(500),
    ),
    title: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(100),
        ),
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
  Schema_Struct({
    JiraIssueUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    LastSyncedTime: Schema_optionalKey(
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
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  ).check(
    Schema_isPropertyNames(Schema_String).annotate({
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
  Schema_Struct({
    ProfileArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(2084), schemaPattern_2),
      ),
    ),
    ProfileVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(32),
          schemaPattern_10,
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
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  ).check(
    Schema_isPropertyNames(Schema_String).annotate({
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
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(101).annotate({
        expected: "a value less than or equal to 101",
      }),
    ),
  ).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "AccountSummary",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AccountSummary = typeof AccountSummary.Type;

export const ChoiceImprovementPlan = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ChoiceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    DisplayText: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    ImprovementPlanUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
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
  Schema_Struct({
    WorkloadId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(32),
          Schema_isMaxCodePoints(32),
          schemaPattern,
        ),
      ),
    ),
    WorkloadName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(100),
        ),
      ),
    ),
    LensAlias: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    LensArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CurrentLensVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(32)),
      ),
    ),
    LatestLensVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(32)),
      ),
    ),
    ResourceArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(50),
          Schema_isMaxCodePoints(250),
          schemaPattern_12,
        ),
      ),
    ),
    ResourceName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(100),
        ),
      ),
    ),
  }).annotate({ identifier: "LensUpgradeSummary" }),
);

export type LensUpgradeSummary = typeof LensUpgradeSummary.Type;

export const ProfileNotificationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProfileNotificationType" }),
);

export type ProfileNotificationType = typeof ProfileNotificationType.Type;

export const IntegrationStatusInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IntegrationStatusInput" }),
);

export type IntegrationStatusInput = typeof IntegrationStatusInput.Type;

export const SelectedPillar = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PillarId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    SelectedQuestionIds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "SelectedPillar" }),
);

export type SelectedPillar = typeof SelectedPillar.Type;

export const ChoiceContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DisplayText: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    Url: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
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
  Schema_Struct({
    ChoiceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    ChoiceTitle: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
    ChoiceDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }).annotate({ identifier: "ProfileChoice" }),
);

export type ProfileChoice = typeof ProfileChoice.Type;

export const ProfileTemplateChoice = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ChoiceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    ChoiceTitle: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
    ChoiceDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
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
  Schema_Struct({
    ChoiceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    ChoiceTitle: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
  }).annotate({ identifier: "BestPractice" }),
);

export type BestPractice = typeof BestPractice.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
    Reason: Schema_optionalKey(
      optionalRestJsonMember(ValidationExceptionReason),
    ),
    Fields: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const CreateAgentGoalRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
    profileArn: Schema_String.check(
      Schema_isMaxCodePoints(2048),
      schemaPattern_4,
    ),
    pillars: Schema_Array(Pillar).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(5),
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
    title: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1000),
      schemaPattern_5,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4000),
          schemaPattern_5,
        ),
      ),
    ),
  }),
);

export type CreateAgentGoalRequest = typeof CreateAgentGoalRequest.Type;

export const UpdateAgentGoalRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
    profileArn: Schema_String.check(
      Schema_isMaxCodePoints(2048),
      schemaPattern_4,
    ),
    id: Schema_String.check(schemaPattern_16),
    pillars: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Pillar).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(5),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    title: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1000),
          schemaPattern_5,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4000),
          schemaPattern_5,
        ),
      ),
    ),
  }),
);

export type UpdateAgentGoalRequest = typeof UpdateAgentGoalRequest.Type;

export const GoalSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(schemaPattern_16),
    profileArn: Schema_String.check(
      Schema_isMaxCodePoints(2048),
      schemaPattern_4,
    ),
    pillars: Schema_Array(Pillar).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(5),
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
    title: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1000),
      schemaPattern_5,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4000),
          schemaPattern_5,
        ),
      ),
    ),
    createdBy: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    lastModifiedBy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    lastModifiedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "GoalSummary" }),
);

export type GoalSummary = typeof GoalSummary.Type;

export const PillarItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pillar: Pillar,
    ids: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(2048)),
    ).check(Schema_isMinLength(1)),
  }).annotate({ identifier: "PillarItem" }),
);

export type PillarItem = typeof PillarItem.Type;

export const UpdateAgentProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
    profileArn: Schema_String.check(
      Schema_isMaxCodePoints(2048),
      schemaPattern_4,
    ),
    displayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMaxCodePoints(512),
          schemaPattern_7,
        ),
      ),
    ),
    executionRoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(2048), schemaPattern_8),
      ),
    ),
    aggregationConfiguration: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AggregationConfiguration).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    businessOverview: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMaxCodePoints(512),
          schemaPattern_7,
        ),
      ),
    ),
    pillars: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Pillar).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(5),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    deletionProtection: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }),
);

export type UpdateAgentProfileRequest = typeof UpdateAgentProfileRequest.Type;

export const CreateAgentProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(128),
      schemaPattern_6,
    ),
    displayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMaxCodePoints(512),
          schemaPattern_7,
        ),
      ),
    ),
    businessOverview: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMaxCodePoints(512),
          schemaPattern_7,
        ),
      ),
    ),
    pillars: Schema_Array(Pillar).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(5),
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
    deletionProtection: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: true })),
    ),
    executionRoleArn: Schema_String.check(
      Schema_isMaxCodePoints(2048),
      schemaPattern_8,
    ),
    aggregationConfiguration: Schema_Array(AggregationConfiguration).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(100),
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }),
);

export type CreateAgentProfileRequest = typeof CreateAgentProfileRequest.Type;

export const CreateAgentProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(128),
        schemaPattern_6,
      ),
      displayName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(128),
            schemaPattern_5,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMaxCodePoints(512),
            schemaPattern_7,
          ),
        ),
      ),
      businessOverview: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMaxCodePoints(512),
            schemaPattern_7,
          ),
        ),
      ),
      pillars: Schema_Array(Pillar).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(5),
        Schema_isUnique().annotate({ expected: "an array with unique items" }),
      ),
      deletionProtection: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: true })),
      ),
      executionRoleArn: Schema_String.check(
        Schema_isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      aggregationConfiguration: Schema_Array(AggregationConfiguration).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
        Schema_isUnique().annotate({ expected: "an array with unique items" }),
      ),
      arn: Schema_String.check(Schema_isMaxCodePoints(2048), schemaPattern_4),
      eligibleForScheduledGeneration: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      eligibleForArchitectureGeneration: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      fieldErrors: Schema_optionalKey(optionalRestJsonMember(FieldErrors)),
      tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
      createdBy: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      lastModifiedBy: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      lastModifiedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
  );

export type CreateAgentProfileResponseContent =
  typeof CreateAgentProfileResponseContent.Type;

export const GetAgentProfileResponseContent = CreateAgentProfileResponseContent;

export type GetAgentProfileResponseContent =
  typeof GetAgentProfileResponseContent.Type;

export const UpdateAgentProfileResponseContent =
  CreateAgentProfileResponseContent;

export type UpdateAgentProfileResponseContent =
  typeof UpdateAgentProfileResponseContent.Type;

export const AgentProfileSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(128),
      schemaPattern_6,
    ),
    displayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMaxCodePoints(512),
          schemaPattern_7,
        ),
      ),
    ),
    businessOverview: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMaxCodePoints(512),
          schemaPattern_7,
        ),
      ),
    ),
    pillars: Schema_Array(Pillar).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(5),
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
    deletionProtection: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: true })),
    ),
    executionRoleArn: Schema_String.check(
      Schema_isMaxCodePoints(2048),
      schemaPattern_8,
    ),
    aggregationConfiguration: Schema_Array(AggregationConfiguration).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(100),
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
    arn: Schema_String.check(Schema_isMaxCodePoints(2048), schemaPattern_4),
    eligibleForScheduledGeneration: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    eligibleForArchitectureGeneration: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    fieldErrors: Schema_optionalKey(optionalRestJsonMember(FieldErrors)),
    tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    createdBy: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    lastModifiedBy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    lastModifiedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "AgentProfileSummary" }),
);

export type AgentProfileSummary = typeof AgentProfileSummary.Type;

export const UpdateProfileInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProfileArn: Schema_String.check(
      Schema_isMaxCodePoints(2084),
      schemaPattern_2,
    ),
    ProfileDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(100),
        ),
      ),
    ),
    ProfileQuestions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ProfileQuestionUpdate)),
    ),
  }),
);

export type UpdateProfileInput = typeof UpdateProfileInput.Type;

export const CreateProfileInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProfileName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(100),
    ),
    ProfileDescription: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(100),
    ),
    ProfileQuestions: Schema_Array(ProfileQuestionUpdate),
    ClientRequestToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_9,
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateProfileInput = typeof CreateProfileInput.Type;

export const CreateReviewTemplateInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TemplateName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(100),
      schemaPattern_11,
    ),
    Description: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(250),
      schemaPattern_11,
    ),
    Lenses: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ),
    Notes: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(2084))),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    ClientRequestToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_9,
    ),
  }),
);

export type CreateReviewTemplateInput = typeof CreateReviewTemplateInput.Type;

export const ImportLensInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LensAlias: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    JSONString: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(500000),
    ),
    ClientRequestToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_9,
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type ImportLensInput = typeof ImportLensInput.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkloadArn: Schema_String,
    Tags: TagMap,
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const Lens = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LensArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LensVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(32)),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    Owner: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ShareInvitationId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "Lens" }),
);

export type Lens = typeof Lens.Type;

export const CreateWorkloadShareInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkloadId: Schema_String.check(
      Schema_isMinCodePoints(32),
      Schema_isMaxCodePoints(32),
      schemaPattern,
    ),
    SharedWith: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(2048),
    ),
    PermissionType: PermissionType,
    ClientRequestToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_9,
    ),
  }),
);

export type CreateWorkloadShareInput = typeof CreateWorkloadShareInput.Type;

export const UpdateWorkloadShareInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ShareId: Schema_String.check(schemaPattern),
    WorkloadId: Schema_String.check(
      Schema_isMinCodePoints(32),
      Schema_isMaxCodePoints(32),
      schemaPattern,
    ),
    PermissionType: PermissionType,
  }),
);

export type UpdateWorkloadShareInput = typeof UpdateWorkloadShareInput.Type;

export const DeleteLensInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LensAlias: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    ClientRequestToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_9,
    ),
    LensStatus: LensStatusType,
  }),
);

export type DeleteLensInput = typeof DeleteLensInput.Type;

export const GetAgentRecommendationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      recommendationArn: Schema_String.check(
        Schema_isMaxCodePoints(2048),
        schemaPattern_17,
      ),
      remediationType: Schema_optionalKey(
        optionalRestJsonMember(RemediationType),
      ),
    }),
);

export type GetAgentRecommendationRequest =
  typeof GetAgentRecommendationRequest.Type;

export const ListAgentRecommendationGenerationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      profileArn: Schema_String.check(
        Schema_isMaxCodePoints(2048),
        schemaPattern_4,
      ),
      recommendationType: Schema_optionalKey(
        optionalRestJsonMember(RecommendationType),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 100 }).check(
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
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMinLength(1), schemaPattern_18),
        ),
      ),
    }),
  );

export type ListAgentRecommendationGenerationsRequest =
  typeof ListAgentRecommendationGenerationsRequest.Type;

export const UpdateAgentRecommendationStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      recommendationArn: Schema_String.check(
        Schema_isMaxCodePoints(2048),
        schemaPattern_17,
      ),
      status: RecommendationStatus,
      updateReason: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
    }),
  );

export type UpdateAgentRecommendationStatusRequest =
  typeof UpdateAgentRecommendationStatusRequest.Type;

export const ListAgentRecommendationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      profileArn: Schema_String.check(
        Schema_isMaxCodePoints(2048),
        schemaPattern_4,
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 100 }).check(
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
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMinLength(1), schemaPattern_18),
        ),
      ),
      state: Schema_optionalKey(optionalRestJsonMember(RecommendationState)),
      pillar: Schema_optionalKey(optionalRestJsonMember(Pillar)),
    }),
);

export type ListAgentRecommendationsRequest =
  typeof ListAgentRecommendationsRequest.Type;

export const CrossPillarBenefit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pillar: Pillar,
    title: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(80),
    ),
    description: Schema_String.check(
      Schema_isMinCodePoints(30),
      Schema_isMaxCodePoints(300),
    ),
    impact: ImpactCategory,
  }).annotate({ identifier: "CrossPillarBenefit" }),
);

export type CrossPillarBenefit = typeof CrossPillarBenefit.Type;

export const AgentRecommendationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    recommendationArn: Schema_String.check(
      Schema_isMaxCodePoints(2048),
      schemaPattern_17,
    ),
    profileArn: Schema_String.check(
      Schema_isMaxCodePoints(2048),
      schemaPattern_4,
    ),
    generationId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_16)),
    ),
    title: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(120),
    ),
    description: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(80),
      Schema_isMaxCodePoints(500),
    ),
    type: RecommendationType,
    pillar: Pillar,
    priority: Priority,
    effort: Effort,
    status: RecommendationStatus,
    state: RecommendationState,
    updateReason: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    impact: ImpactCategory,
    roi: Roi,
    numberOfResources: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    awsServices: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    businessUnits: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    applications: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    createdBy: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    lastModifiedBy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    lastModifiedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "AgentRecommendationSummary" }),
);

export type AgentRecommendationSummary = typeof AgentRecommendationSummary.Type;

export const StartAgentRecommendationGenerationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String.check(schemaPattern_16),
      profileArn: Schema_String.check(
        Schema_isMaxCodePoints(2048),
        schemaPattern_4,
      ),
      name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      status: GenerationStatus,
      estimatedCompletionTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      createdBy: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      lastModifiedBy: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      lastModifiedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
  );

export type StartAgentRecommendationGenerationResponseContent =
  typeof StartAgentRecommendationGenerationResponseContent.Type;

export const AgentRecommendationGenerationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String.check(schemaPattern_16),
      profileArn: Schema_String.check(
        Schema_isMaxCodePoints(2048),
        schemaPattern_4,
      ),
      name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      status: GenerationStatus,
      estimatedCompletionTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      createdBy: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      lastModifiedBy: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      lastModifiedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }).annotate({ identifier: "AgentRecommendationGenerationSummary" }),
  );

export type AgentRecommendationGenerationSummary =
  typeof AgentRecommendationGenerationSummary.Type;

export const GetConsolidatedReportInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Format: ReportFormat,
    IncludeSharedResources: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(15).annotate({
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
    Schema_Struct({
      WorkloadId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(32),
            Schema_isMaxCodePoints(32),
            schemaPattern,
          ),
        ),
      ),
      MilestoneNumber: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      LensReviewReport: Schema_optionalKey(
        optionalRestJsonMember(LensReviewReport),
      ),
    }),
  );

export type GetLensReviewReportResponseContent =
  typeof GetLensReviewReportResponseContent.Type;

export const ImportLensResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LensArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Status: Schema_optionalKey(optionalRestJsonMember(ImportLensStatus)),
  }),
);

export type ImportLensResponseContent = typeof ImportLensResponseContent.Type;

export const ListAgentRecommendationItemsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      recommendationArn: Schema_String.check(
        Schema_isMaxCodePoints(2048),
        schemaPattern_17,
      ),
      type: Schema_optionalKey(optionalRestJsonMember(RecommendationItemType)),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 100 }).check(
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
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMinLength(1), schemaPattern_18),
        ),
      ),
    }),
  );

export type ListAgentRecommendationItemsRequest =
  typeof ListAgentRecommendationItemsRequest.Type;

export const AgentRecommendationItemSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_String,
      recommendationArn: Schema_String.check(
        Schema_isMaxCodePoints(2048),
        schemaPattern_17,
      ),
      type: RecommendationItemType,
      metadata: Schema_Json.annotate({ expected: "JSON value" }),
      createdBy: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      lastModifiedBy: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      lastModifiedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }).annotate({ identifier: "AgentRecommendationItemSummary" }),
);

export type AgentRecommendationItemSummary =
  typeof AgentRecommendationItemSummary.Type;

export const ListAnswersInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkloadId: Schema_String.check(
      Schema_isMinCodePoints(32),
      Schema_isMaxCodePoints(32),
      schemaPattern,
    ),
    LensAlias: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    PillarId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    MilestoneNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
    ),
    MaxResults: Schema_optionalKey(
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
    QuestionPriority: Schema_optionalKey(
      optionalRestJsonMember(QuestionPriority),
    ),
  }),
);

export type ListAnswersInput = typeof ListAnswersInput.Type;

export const ListLensReviewImprovementsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      WorkloadId: Schema_String.check(
        Schema_isMinCodePoints(32),
        Schema_isMaxCodePoints(32),
        schemaPattern,
      ),
      LensAlias: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
      ),
      PillarId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      MilestoneNumber: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      QuestionPriority: Schema_optionalKey(
        optionalRestJsonMember(QuestionPriority),
      ),
    }),
);

export type ListLensReviewImprovementsInput =
  typeof ListLensReviewImprovementsInput.Type;

export const ListLensSharesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LensAlias: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    SharedWithPrefix: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(100))),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
    ),
    MaxResults: Schema_optionalKey(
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
    Status: Schema_optionalKey(optionalRestJsonMember(ShareStatus)),
  }),
);

export type ListLensSharesInput = typeof ListLensSharesInput.Type;

export const ListProfileSharesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProfileArn: Schema_String.check(
      Schema_isMaxCodePoints(2084),
      schemaPattern_2,
    ),
    SharedWithPrefix: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(100))),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
    ),
    MaxResults: Schema_optionalKey(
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
    Status: Schema_optionalKey(optionalRestJsonMember(ShareStatus)),
  }),
);

export type ListProfileSharesInput = typeof ListProfileSharesInput.Type;

export const ListTemplateSharesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TemplateArn: Schema_String.check(
      Schema_isMinCodePoints(50),
      Schema_isMaxCodePoints(250),
      schemaPattern_12,
    ),
    SharedWithPrefix: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(100))),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
    ),
    MaxResults: Schema_optionalKey(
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
    Status: Schema_optionalKey(optionalRestJsonMember(ShareStatus)),
  }),
);

export type ListTemplateSharesInput = typeof ListTemplateSharesInput.Type;

export const ListWorkloadSharesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkloadId: Schema_String.check(
      Schema_isMinCodePoints(32),
      Schema_isMaxCodePoints(32),
      schemaPattern,
    ),
    SharedWithPrefix: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(100))),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
    ),
    MaxResults: Schema_optionalKey(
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
    Status: Schema_optionalKey(optionalRestJsonMember(ShareStatus)),
  }),
);

export type ListWorkloadSharesInput = typeof ListWorkloadSharesInput.Type;

export const LensShareSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ShareId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    SharedWith: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(ShareStatus)),
    StatusMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
  }).annotate({ identifier: "LensShareSummary" }),
);

export type LensShareSummary = typeof LensShareSummary.Type;

export const ProfileShareSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ShareId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    SharedWith: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(ShareStatus)),
    StatusMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
  }).annotate({ identifier: "ProfileShareSummary" }),
);

export type ProfileShareSummary = typeof ProfileShareSummary.Type;

export const TemplateShareSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ShareId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    SharedWith: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(ShareStatus)),
    StatusMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
  }).annotate({ identifier: "TemplateShareSummary" }),
);

export type TemplateShareSummary = typeof TemplateShareSummary.Type;

export const WorkloadShareSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ShareId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    SharedWith: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    PermissionType: Schema_optionalKey(optionalRestJsonMember(PermissionType)),
    Status: Schema_optionalKey(optionalRestJsonMember(ShareStatus)),
    StatusMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
  }).annotate({ identifier: "WorkloadShareSummary" }),
);

export type WorkloadShareSummary = typeof WorkloadShareSummary.Type;

export const WorkloadShare = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ShareId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    SharedBy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_13,
        ),
      ),
    ),
    SharedWith: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    PermissionType: Schema_optionalKey(optionalRestJsonMember(PermissionType)),
    Status: Schema_optionalKey(optionalRestJsonMember(ShareStatus)),
    WorkloadName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(100),
        ),
      ),
    ),
    WorkloadId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(32),
          Schema_isMaxCodePoints(32),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "WorkloadShare" }),
);

export type WorkloadShare = typeof WorkloadShare.Type;

export const ListLensesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
    ),
    MaxResults: Schema_optionalKey(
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
    LensType: Schema_optionalKey(optionalRestJsonMember(LensType)),
    LensStatus: Schema_optionalKey(optionalRestJsonMember(LensStatusType)),
    LensName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
  }),
);

export type ListLensesInput = typeof ListLensesInput.Type;

export const ListProfilesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProfileNamePrefix: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(100))),
    ),
    ProfileOwnerType: Schema_optionalKey(
      optionalRestJsonMember(ProfileOwnerType),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
    ),
    MaxResults: Schema_optionalKey(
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
  }),
);

export type ListProfilesInput = typeof ListProfilesInput.Type;

export const ListProfilesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ProfileSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ProfileSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
      ),
    }),
);

export type ListProfilesResponseContent =
  typeof ListProfilesResponseContent.Type;

export const ListShareInvitationsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkloadNamePrefix: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(100))),
    ),
    LensNamePrefix: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(100))),
    ),
    ShareResourceType: Schema_optionalKey(
      optionalRestJsonMember(ShareResourceType),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
    ),
    MaxResults: Schema_optionalKey(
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
    ProfileNamePrefix: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(100))),
    ),
    TemplateNamePrefix: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(100), schemaPattern_11),
      ),
    ),
  }),
);

export type ListShareInvitationsInput = typeof ListShareInvitationsInput.Type;

export const ShareInvitationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ShareInvitationId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    SharedBy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_13,
        ),
      ),
    ),
    SharedWith: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    PermissionType: Schema_optionalKey(optionalRestJsonMember(PermissionType)),
    ShareResourceType: Schema_optionalKey(
      optionalRestJsonMember(ShareResourceType),
    ),
    WorkloadName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(100),
        ),
      ),
    ),
    WorkloadId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(32),
          Schema_isMaxCodePoints(32),
          schemaPattern,
        ),
      ),
    ),
    LensName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    LensArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ProfileName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(100),
        ),
      ),
    ),
    ProfileArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(2084), schemaPattern_2),
      ),
    ),
    TemplateName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(100),
          schemaPattern_11,
        ),
      ),
    ),
    TemplateArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(50),
          Schema_isMaxCodePoints(250),
          schemaPattern_12,
        ),
      ),
    ),
  }).annotate({ identifier: "ShareInvitationSummary" }),
);

export type ShareInvitationSummary = typeof ShareInvitationSummary.Type;

export const ShareInvitation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ShareInvitationId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    ShareResourceType: Schema_optionalKey(
      optionalRestJsonMember(ShareResourceType),
    ),
    WorkloadId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(32),
          Schema_isMaxCodePoints(32),
          schemaPattern,
        ),
      ),
    ),
    LensAlias: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    LensArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ProfileArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(2084), schemaPattern_2),
      ),
    ),
    TemplateArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(50),
          Schema_isMaxCodePoints(250),
          schemaPattern_12,
        ),
      ),
    ),
  }).annotate({ identifier: "ShareInvitation" }),
);

export type ShareInvitation = typeof ShareInvitation.Type;

export const PutAgentRecommendationFeedbackRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      recommendationArn: Schema_String.check(
        Schema_isMaxCodePoints(2048),
        schemaPattern_17,
      ),
      type: RecommendationFeedbackType,
      feedbackCategory: Schema_optionalKey(
        optionalRestJsonMember(FeedbackCategory),
      ),
      comments: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_19,
          ),
        ),
      ),
    }),
  );

export type PutAgentRecommendationFeedbackRequest =
  typeof PutAgentRecommendationFeedbackRequest.Type;

export const UpdateIntegrationInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkloadId: Schema_String.check(
      Schema_isMinCodePoints(32),
      Schema_isMaxCodePoints(32),
      schemaPattern,
    ),
    ClientRequestToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_9,
    ),
    IntegratingService: IntegratingService,
  }),
);

export type UpdateIntegrationInput = typeof UpdateIntegrationInput.Type;

export const UpdateReviewTemplateLensReviewInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TemplateArn: Schema_String.check(
        Schema_isMinCodePoints(50),
        Schema_isMaxCodePoints(250),
        schemaPattern_12,
      ),
      LensAlias: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
      ),
      LensNotes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(2084)),
        ),
      ),
      PillarNotes: Schema_optionalKey(optionalRestJsonMember(PillarNotes)),
    }),
  );

export type UpdateReviewTemplateLensReviewInput =
  typeof UpdateReviewTemplateLensReviewInput.Type;

export const UpdateShareInvitationInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ShareInvitationId: Schema_String.check(schemaPattern),
    ShareInvitationAction: ShareInvitationAction,
  }),
);

export type UpdateShareInvitationInput = typeof UpdateShareInvitationInput.Type;

export const ContextContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_22,
          ),
        ).check(Schema_isMaxLength(1000)),
      ),
    ),
    regions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_23,
          ),
        ).check(Schema_isMaxLength(50)),
      ),
    ),
    awsServices: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_19,
          ),
        ).check(Schema_isMaxLength(300)),
      ),
    ),
    resourceTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_19,
          ),
        ).check(Schema_isMaxLength(1500)),
      ),
    ),
    resourceTags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ContextResourceTag).check(Schema_isMaxLength(20)),
      ),
    ),
    applicationOverview: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMaxCodePoints(10000),
          schemaPattern_24,
        ),
      ),
    ),
    industry: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMaxCodePoints(1000),
          schemaPattern_24,
        ),
      ),
    ),
    applicationType: Schema_optionalKey(
      optionalRestJsonMember(ApplicationType),
    ),
    criticality: Schema_optionalKey(optionalRestJsonMember(Criticality)),
    architectureOverview: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMaxCodePoints(10000),
          schemaPattern_24,
        ),
      ),
    ),
    additionalContext: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMaxCodePoints(10000),
          schemaPattern_24,
        ),
      ),
    ),
  }).annotate({ identifier: "ContextContent" }),
);

export type ContextContent = typeof ContextContent.Type;

export const WorkloadDiscoveryConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TrustedAdvisorIntegrationStatus: Schema_optionalKey(
      optionalRestJsonMember(TrustedAdvisorIntegrationStatus),
    ),
    WorkloadResourceDefinition: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(DefinitionType)),
    ),
  }).annotate({ identifier: "WorkloadDiscoveryConfig" }),
);

export type WorkloadDiscoveryConfig = typeof WorkloadDiscoveryConfig.Type;

export const WorkloadJiraConfigurationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      IssueManagementStatus: Schema_optionalKey(
        optionalRestJsonMember(WorkloadIssueManagementStatus),
      ),
      IssueManagementType: Schema_optionalKey(
        optionalRestJsonMember(IssueManagementType),
      ),
      JiraProjectKey: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_27,
          ),
        ),
      ),
    }).annotate({ identifier: "WorkloadJiraConfigurationInput" }),
);

export type WorkloadJiraConfigurationInput =
  typeof WorkloadJiraConfigurationInput.Type;

export const WorkloadJiraConfigurationOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      IssueManagementStatus: Schema_optionalKey(
        optionalRestJsonMember(WorkloadIssueManagementStatus),
      ),
      IssueManagementType: Schema_optionalKey(
        optionalRestJsonMember(IssueManagementType),
      ),
      JiraProjectKey: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_27,
          ),
        ),
      ),
      StatusMessage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
          ),
        ),
      ),
    }).annotate({ identifier: "WorkloadJiraConfigurationOutput" }),
);

export type WorkloadJiraConfigurationOutput =
  typeof WorkloadJiraConfigurationOutput.Type;

export const TradeOff = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pillar: Pillar,
    title: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(80),
    ),
    description: Schema_String.check(
      Schema_isMinCodePoints(30),
      Schema_isMaxCodePoints(450),
    ),
    risk: RiskRating,
    mitigation: Schema_String.check(
      Schema_isMinCodePoints(30),
      Schema_isMaxCodePoints(450),
    ),
    riskExplanation: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(160)),
      ),
    ),
  }).annotate({ identifier: "TradeOff" }),
);

export type TradeOff = typeof TradeOff.Type;

export const AgentRecommendationRemediation = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      recommendationArn: Schema_String.check(
        Schema_isMaxCodePoints(2048),
        schemaPattern_17,
      ),
      type: RemediationType,
      steps: Schema_Array(RemediationStep).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
      resourceLinks: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourceLink).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      createdBy: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      lastModifiedBy: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      lastModifiedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }).annotate({ identifier: "AgentRecommendationRemediation" }),
);

export type AgentRecommendationRemediation =
  typeof AgentRecommendationRemediation.Type;

export const PillarReviewSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PillarId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    PillarName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    Notes: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(2084))),
    ),
    RiskCounts: Schema_optionalKey(optionalRestJsonMember(RiskCounts)),
    PrioritizedRiskCounts: Schema_optionalKey(
      optionalRestJsonMember(RiskCounts),
    ),
  }).annotate({ identifier: "PillarReviewSummary" }),
);

export type PillarReviewSummary = typeof PillarReviewSummary.Type;

export const AccountJiraConfigurationOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      IntegrationStatus: Schema_optionalKey(
        optionalRestJsonMember(IntegrationStatus),
      ),
      IssueManagementStatus: Schema_optionalKey(
        optionalRestJsonMember(AccountJiraIssueManagementStatus),
      ),
      IssueManagementType: Schema_optionalKey(
        optionalRestJsonMember(IssueManagementType),
      ),
      Subdomain: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
          ),
        ),
      ),
      JiraProjectKey: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_27,
          ),
        ),
      ),
      StatusMessage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
          ),
        ),
      ),
    }).annotate({ identifier: "AccountJiraConfigurationOutput" }),
);

export type AccountJiraConfigurationOutput =
  typeof AccountJiraConfigurationOutput.Type;

export const LensSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LensArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LensAlias: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    LensName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    LensType: Schema_optionalKey(optionalRestJsonMember(LensType)),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    CreatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    UpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LensVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(32)),
      ),
    ),
    Owner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_13,
        ),
      ),
    ),
    LensStatus: Schema_optionalKey(optionalRestJsonMember(LensStatus)),
  }).annotate({ identifier: "LensSummary" }),
);

export type LensSummary = typeof LensSummary.Type;

export const LensReviewSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LensAlias: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    LensArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LensVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(32)),
      ),
    ),
    LensName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    LensStatus: Schema_optionalKey(optionalRestJsonMember(LensStatus)),
    UpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    RiskCounts: Schema_optionalKey(optionalRestJsonMember(RiskCounts)),
    Profiles: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(WorkloadProfile).check(Schema_isMaxLength(1)),
      ),
    ),
    PrioritizedRiskCounts: Schema_optionalKey(
      optionalRestJsonMember(RiskCounts),
    ),
  }).annotate({ identifier: "LensReviewSummary" }),
);

export type LensReviewSummary = typeof LensReviewSummary.Type;

export const WorkloadSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkloadId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(32),
          Schema_isMaxCodePoints(32),
          schemaPattern,
        ),
      ),
    ),
    WorkloadArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    WorkloadName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(100),
        ),
      ),
    ),
    Owner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_13,
        ),
      ),
    ),
    UpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Lenses: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
    ),
    RiskCounts: Schema_optionalKey(optionalRestJsonMember(RiskCounts)),
    ImprovementStatus: Schema_optionalKey(
      optionalRestJsonMember(WorkloadImprovementStatus),
    ),
    Profiles: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(WorkloadProfile).check(Schema_isMaxLength(1)),
      ),
    ),
    PrioritizedRiskCounts: Schema_optionalKey(
      optionalRestJsonMember(RiskCounts),
    ),
  }).annotate({ identifier: "WorkloadSummary" }),
);

export type WorkloadSummary = typeof WorkloadSummary.Type;

export const ReviewTemplatePillarReviewSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PillarId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      PillarName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      Notes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(2084)),
        ),
      ),
      QuestionCounts: Schema_optionalKey(
        optionalRestJsonMember(QuestionCounts),
      ),
    }).annotate({ identifier: "ReviewTemplatePillarReviewSummary" }),
  );

export type ReviewTemplatePillarReviewSummary =
  typeof ReviewTemplatePillarReviewSummary.Type;

export const ReviewTemplate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(250),
          schemaPattern_11,
        ),
      ),
    ),
    Lenses: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
    ),
    Notes: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(2084))),
    ),
    QuestionCounts: Schema_optionalKey(optionalRestJsonMember(QuestionCounts)),
    Owner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_13,
        ),
      ),
    ),
    UpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    TemplateArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(50),
          Schema_isMaxCodePoints(250),
          schemaPattern_12,
        ),
      ),
    ),
    TemplateName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(100),
          schemaPattern_11,
        ),
      ),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    UpdateStatus: Schema_optionalKey(
      optionalRestJsonMember(ReviewTemplateUpdateStatus),
    ),
    ShareInvitationId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "ReviewTemplate" }),
);

export type ReviewTemplate = typeof ReviewTemplate.Type;

export const ReviewTemplateSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(250),
          schemaPattern_11,
        ),
      ),
    ),
    Lenses: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
    ),
    Owner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_13,
        ),
      ),
    ),
    UpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    TemplateArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(50),
          Schema_isMaxCodePoints(250),
          schemaPattern_12,
        ),
      ),
    ),
    TemplateName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(100),
          schemaPattern_11,
        ),
      ),
    ),
    UpdateStatus: Schema_optionalKey(
      optionalRestJsonMember(ReviewTemplateUpdateStatus),
    ),
  }).annotate({ identifier: "ReviewTemplateSummary" }),
);

export type ReviewTemplateSummary = typeof ReviewTemplateSummary.Type;

export const CheckDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Provider: Schema_optionalKey(optionalRestJsonMember(CheckProvider)),
    LensArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    PillarId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    QuestionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    ChoiceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(CheckStatus)),
    AccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_13,
        ),
      ),
    ),
    FlaggedResources: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(9999).annotate({
            expected: "a value less than or equal to 9999",
          }),
        ),
      ),
    ),
    Reason: Schema_optionalKey(optionalRestJsonMember(CheckFailureReason)),
    UpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "CheckDetail" }),
);

export type CheckDetail = typeof CheckDetail.Type;

export const CheckSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Provider: Schema_optionalKey(optionalRestJsonMember(CheckProvider)),
    Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    UpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LensArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    PillarId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    QuestionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    ChoiceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(CheckStatus)),
    AccountSummary: Schema_optionalKey(optionalRestJsonMember(AccountSummary)),
  }).annotate({ identifier: "CheckSummary" }),
);

export type CheckSummary = typeof CheckSummary.Type;

export const ImprovementSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QuestionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    PillarId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    QuestionTitle: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
    Risk: Schema_optionalKey(optionalRestJsonMember(Risk)),
    ImprovementPlanUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    ImprovementPlans: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ChoiceImprovementPlan)),
    ),
    JiraConfiguration: Schema_optionalKey(
      optionalRestJsonMember(JiraConfiguration),
    ),
  }).annotate({ identifier: "ImprovementSummary" }),
);

export type ImprovementSummary = typeof ImprovementSummary.Type;

export const NotificationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(optionalRestJsonMember(NotificationType)),
    LensUpgradeSummary: Schema_optionalKey(
      optionalRestJsonMember(LensUpgradeSummary),
    ),
  }).annotate({ identifier: "NotificationSummary" }),
);

export type NotificationSummary = typeof NotificationSummary.Type;

export const ProfileNotificationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CurrentProfileVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(32),
          schemaPattern_10,
        ),
      ),
    ),
    LatestProfileVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(32),
          schemaPattern_10,
        ),
      ),
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(ProfileNotificationType)),
    ProfileArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(2084), schemaPattern_2),
      ),
    ),
    ProfileName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(100),
        ),
      ),
    ),
    WorkloadId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(32),
          Schema_isMaxCodePoints(32),
          schemaPattern,
        ),
      ),
    ),
    WorkloadName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(100),
        ),
      ),
    ),
  }).annotate({ identifier: "ProfileNotificationSummary" }),
);

export type ProfileNotificationSummary = typeof ProfileNotificationSummary.Type;

export const AccountJiraConfigurationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      IssueManagementStatus: Schema_optionalKey(
        optionalRestJsonMember(AccountJiraIssueManagementStatus),
      ),
      IssueManagementType: Schema_optionalKey(
        optionalRestJsonMember(IssueManagementType),
      ),
      JiraProjectKey: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_27,
          ),
        ),
      ),
      IntegrationStatus: Schema_optionalKey(
        optionalRestJsonMember(IntegrationStatusInput),
      ),
    }).annotate({ identifier: "AccountJiraConfigurationInput" }),
);

export type AccountJiraConfigurationInput =
  typeof AccountJiraConfigurationInput.Type;

export const JiraSelectedQuestionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SelectedPillars: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SelectedPillar)),
      ),
    }).annotate({ identifier: "JiraSelectedQuestionConfiguration" }),
  );

export type JiraSelectedQuestionConfiguration =
  typeof JiraSelectedQuestionConfiguration.Type;

export const ChoiceAnswer = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ChoiceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(ChoiceStatus)),
    Reason: Schema_optionalKey(optionalRestJsonMember(ChoiceReason)),
    Notes: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(250))),
    ),
  }).annotate({ identifier: "ChoiceAnswer" }),
);

export type ChoiceAnswer = typeof ChoiceAnswer.Type;

export const ChoiceAnswerSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ChoiceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(ChoiceStatus)),
    Reason: Schema_optionalKey(optionalRestJsonMember(ChoiceReason)),
  }).annotate({ identifier: "ChoiceAnswerSummary" }),
);

export type ChoiceAnswerSummary = typeof ChoiceAnswerSummary.Type;

export const ChoiceUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Status: ChoiceStatus,
    Reason: Schema_optionalKey(optionalRestJsonMember(ChoiceReason)),
    Notes: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(250))),
    ),
  }).annotate({ identifier: "ChoiceUpdate" }),
);

export type ChoiceUpdate = typeof ChoiceUpdate.Type;

export const QuestionDifference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QuestionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    QuestionTitle: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
    DifferenceStatus: Schema_optionalKey(
      optionalRestJsonMember(DifferenceStatus),
    ),
  }).annotate({ identifier: "QuestionDifference" }),
);

export type QuestionDifference = typeof QuestionDifference.Type;

export const ProfileQuestion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QuestionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    QuestionTitle: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
    QuestionDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    QuestionChoices: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ProfileChoice)),
    ),
    SelectedChoiceIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
    ),
    MinSelectedChoices: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    MaxSelectedChoices: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "ProfileQuestion" }),
);

export type ProfileQuestion = typeof ProfileQuestion.Type;

export const ProfileTemplateQuestion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QuestionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    QuestionTitle: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
    QuestionDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    QuestionChoices: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ProfileTemplateChoice)),
    ),
    MinSelectedChoices: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    MaxSelectedChoices: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "ProfileTemplateQuestion" }),
);

export type ProfileTemplateQuestion = typeof ProfileTemplateQuestion.Type;

export const AdditionalResources = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(optionalRestJsonMember(AdditionalResourceType)),
    Content: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ChoiceContent)),
    ),
  }).annotate({ identifier: "AdditionalResources" }),
);

export type AdditionalResources = typeof AdditionalResources.Type;

export const QuestionMetric = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QuestionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    Risk: Schema_optionalKey(optionalRestJsonMember(Risk)),
    BestPractices: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(BestPractice)),
    ),
  }).annotate({ identifier: "QuestionMetric" }),
);

export type QuestionMetric = typeof QuestionMetric.Type;

export const CreateAgentGoalResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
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
    Schema_Struct({
      items: Schema_Array(GoalSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMinLength(1), schemaPattern_18),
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
  Schema_Struct({
    pillars: Schema_Array(Pillar).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(5),
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
    goalIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_16)).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    items: Schema_optionalKey(optionalRestJsonMember(Schema_Array(PillarItem))),
  }).annotate({ identifier: "Scope" }),
);

export type Scope = typeof Scope.Type;

export const ListAgentProfilesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_Array(AgentProfileSummary).check(
        Schema_isUnique().annotate({ expected: "an array with unique items" }),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMinLength(1), schemaPattern_18),
        ),
      ),
    }),
  );

export type ListAgentProfilesResponseContent =
  typeof ListAgentProfilesResponseContent.Type;

export const GetLensResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Lens: Schema_optionalKey(optionalRestJsonMember(Lens)),
  }),
);

export type GetLensResponseContent = typeof GetLensResponseContent.Type;

export const ListAgentRecommendationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_Array(AgentRecommendationSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMinLength(1), schemaPattern_18),
        ),
      ),
    }),
  );

export type ListAgentRecommendationsResponseContent =
  typeof ListAgentRecommendationsResponseContent.Type;

export const ListAgentRecommendationGenerationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_Array(AgentRecommendationGenerationSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMinLength(1), schemaPattern_18),
        ),
      ),
    }),
  );

export type ListAgentRecommendationGenerationsResponseContent =
  typeof ListAgentRecommendationGenerationsResponseContent.Type;

export const ListAgentRecommendationItemsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_Array(AgentRecommendationItemSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMinLength(1), schemaPattern_18),
        ),
      ),
    }),
  );

export type ListAgentRecommendationItemsResponseContent =
  typeof ListAgentRecommendationItemsResponseContent.Type;

export const ListLensSharesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      LensShareSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(LensShareSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
      ),
    }),
);

export type ListLensSharesResponseContent =
  typeof ListLensSharesResponseContent.Type;

export const ListProfileSharesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProfileShareSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ProfileShareSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
      ),
    }),
  );

export type ListProfileSharesResponseContent =
  typeof ListProfileSharesResponseContent.Type;

export const ListTemplateSharesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TemplateArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(50),
            Schema_isMaxCodePoints(250),
            schemaPattern_12,
          ),
        ),
      ),
      TemplateShareSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(TemplateShareSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
      ),
    }),
  );

export type ListTemplateSharesResponseContent =
  typeof ListTemplateSharesResponseContent.Type;

export const ListWorkloadSharesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      WorkloadId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(32),
            Schema_isMaxCodePoints(32),
            schemaPattern,
          ),
        ),
      ),
      WorkloadShareSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(WorkloadShareSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
      ),
    }),
  );

export type ListWorkloadSharesResponseContent =
  typeof ListWorkloadSharesResponseContent.Type;

export const UpdateWorkloadShareResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      WorkloadId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(32),
            Schema_isMaxCodePoints(32),
            schemaPattern,
          ),
        ),
      ),
      WorkloadShare: Schema_optionalKey(optionalRestJsonMember(WorkloadShare)),
    }),
  );

export type UpdateWorkloadShareResponseContent =
  typeof UpdateWorkloadShareResponseContent.Type;

export const ListShareInvitationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ShareInvitationSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ShareInvitationSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
      ),
    }),
  );

export type ListShareInvitationsResponseContent =
  typeof ListShareInvitationsResponseContent.Type;

export const UpdateShareInvitationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ShareInvitation: Schema_optionalKey(
        optionalRestJsonMember(ShareInvitation),
      ),
    }),
  );

export type UpdateShareInvitationResponseContent =
  typeof UpdateShareInvitationResponseContent.Type;

export const CreateAgentContextRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
    profileArn: Schema_String.check(
      Schema_isMaxCodePoints(2048),
      schemaPattern_4,
    ),
    title: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1000),
      schemaPattern_5,
    ),
    contextType: ContextType,
    content: ContextContent,
  }),
);

export type CreateAgentContextRequest = typeof CreateAgentContextRequest.Type;

export const UpdateAgentContextRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
    profileArn: Schema_String.check(
      Schema_isMaxCodePoints(2048),
      schemaPattern_4,
    ),
    id: Schema_String.check(schemaPattern_16),
    title: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1000),
          schemaPattern_5,
        ),
      ),
    ),
    content: Schema_optionalKey(optionalRestJsonMember(ContextContent)),
  }),
);

export type UpdateAgentContextRequest = typeof UpdateAgentContextRequest.Type;

export const ContextSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(schemaPattern_16),
    profileArn: Schema_String.check(
      Schema_isMaxCodePoints(2048),
      schemaPattern_4,
    ),
    title: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1000),
      schemaPattern_5,
    ),
    contextType: ContextType,
    content: ContextContent,
    applicationType: Schema_optionalKey(
      optionalRestJsonMember(ApplicationType),
    ),
    criticality: Schema_optionalKey(optionalRestJsonMember(Criticality)),
    createdBy: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    lastModifiedBy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    lastModifiedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "ContextSummary" }),
);

export type ContextSummary = typeof ContextSummary.Type;

export const CreateWorkloadInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkloadName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(100),
    ),
    Description: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(250),
    ),
    Environment: WorkloadEnvironment,
    AccountIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_13,
          ),
        ).check(Schema_isMaxLength(100)),
      ),
    ),
    AwsRegions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(Schema_isMaxCodePoints(100))).check(
          Schema_isMaxLength(50),
        ),
      ),
    ),
    NonAwsRegions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(25),
          ),
        ).check(Schema_isMaxLength(5)),
      ),
    ),
    PillarPriorities: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
    ),
    ArchitecturalDesign: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(2048), schemaPattern_14),
      ),
    ),
    ReviewOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(255),
        ),
      ),
    ),
    IndustryType: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(100))),
    ),
    Industry: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(100))),
    ),
    Lenses: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ),
    Notes: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(2084))),
    ),
    ClientRequestToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_9,
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    DiscoveryConfig: Schema_optionalKey(
      optionalRestJsonMember(WorkloadDiscoveryConfig),
    ),
    Applications: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(Schema_isMaxCodePoints(2084), schemaPattern_15),
        ).check(Schema_isMaxLength(1)),
      ),
    ),
    ProfileArns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(Schema_isMaxCodePoints(2084), schemaPattern_2),
        ).check(Schema_isMaxLength(1)),
      ),
    ),
    ReviewTemplateArns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(50),
            Schema_isMaxCodePoints(250),
            schemaPattern_12,
          ),
        ).check(Schema_isMaxLength(1)),
      ),
    ),
    JiraConfiguration: Schema_optionalKey(
      optionalRestJsonMember(WorkloadJiraConfigurationInput),
    ),
  }),
);

export type CreateWorkloadInput = typeof CreateWorkloadInput.Type;

export const UpdateWorkloadInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkloadId: Schema_String.check(
      Schema_isMinCodePoints(32),
      Schema_isMaxCodePoints(32),
      schemaPattern,
    ),
    WorkloadName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(100),
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(250),
        ),
      ),
    ),
    Environment: Schema_optionalKey(
      optionalRestJsonMember(WorkloadEnvironment),
    ),
    AccountIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_13,
          ),
        ).check(Schema_isMaxLength(100)),
      ),
    ),
    AwsRegions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(Schema_isMaxCodePoints(100))).check(
          Schema_isMaxLength(50),
        ),
      ),
    ),
    NonAwsRegions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(25),
          ),
        ).check(Schema_isMaxLength(5)),
      ),
    ),
    PillarPriorities: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
    ),
    ArchitecturalDesign: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(2048), schemaPattern_14),
      ),
    ),
    ReviewOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(255),
        ),
      ),
    ),
    IsReviewOwnerUpdateAcknowledged: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    IndustryType: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(100))),
    ),
    Industry: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(100))),
    ),
    Notes: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(2084))),
    ),
    ImprovementStatus: Schema_optionalKey(
      optionalRestJsonMember(WorkloadImprovementStatus),
    ),
    DiscoveryConfig: Schema_optionalKey(
      optionalRestJsonMember(WorkloadDiscoveryConfig),
    ),
    Applications: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(Schema_isMaxCodePoints(2084), schemaPattern_15),
        ).check(Schema_isMaxLength(1)),
      ),
    ),
    JiraConfiguration: Schema_optionalKey(
      optionalRestJsonMember(WorkloadJiraConfigurationInput),
    ),
  }),
);

export type UpdateWorkloadInput = typeof UpdateWorkloadInput.Type;

export const Workload = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkloadId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(32),
          Schema_isMaxCodePoints(32),
          schemaPattern,
        ),
      ),
    ),
    WorkloadArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    WorkloadName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(100),
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(250),
        ),
      ),
    ),
    Environment: Schema_optionalKey(
      optionalRestJsonMember(WorkloadEnvironment),
    ),
    UpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    AccountIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_13,
          ),
        ).check(Schema_isMaxLength(100)),
      ),
    ),
    AwsRegions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(Schema_isMaxCodePoints(100))).check(
          Schema_isMaxLength(50),
        ),
      ),
    ),
    NonAwsRegions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(25),
          ),
        ).check(Schema_isMaxLength(5)),
      ),
    ),
    ArchitecturalDesign: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(2048), schemaPattern_14),
      ),
    ),
    ReviewOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(255),
        ),
      ),
    ),
    ReviewRestrictionDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    IsReviewOwnerUpdateAcknowledged: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    IndustryType: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(100))),
    ),
    Industry: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(100))),
    ),
    Notes: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(2084))),
    ),
    ImprovementStatus: Schema_optionalKey(
      optionalRestJsonMember(WorkloadImprovementStatus),
    ),
    RiskCounts: Schema_optionalKey(optionalRestJsonMember(RiskCounts)),
    PillarPriorities: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
    ),
    Lenses: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
    ),
    Owner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_13,
        ),
      ),
    ),
    ShareInvitationId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    DiscoveryConfig: Schema_optionalKey(
      optionalRestJsonMember(WorkloadDiscoveryConfig),
    ),
    Applications: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(Schema_isMaxCodePoints(2084), schemaPattern_15),
        ).check(Schema_isMaxLength(1)),
      ),
    ),
    Profiles: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(WorkloadProfile).check(Schema_isMaxLength(1)),
      ),
    ),
    PrioritizedRiskCounts: Schema_optionalKey(
      optionalRestJsonMember(RiskCounts),
    ),
    JiraConfiguration: Schema_optionalKey(
      optionalRestJsonMember(WorkloadJiraConfigurationOutput),
    ),
  }).annotate({ identifier: "Workload" }),
);

export type Workload = typeof Workload.Type;

export const GetAgentRecommendationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      recommendationArn: Schema_String.check(
        Schema_isMaxCodePoints(2048),
        schemaPattern_17,
      ),
      profileArn: Schema_String.check(
        Schema_isMaxCodePoints(2048),
        schemaPattern_4,
      ),
      generationId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_16)),
      ),
      title: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(120),
      ),
      description: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinCodePoints(80),
        Schema_isMaxCodePoints(500),
      ),
      type: RecommendationType,
      pillar: Pillar,
      priority: Priority,
      effort: Effort,
      status: RecommendationStatus,
      state: RecommendationState,
      updateReason: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      impact: ImpactCategory,
      roi: Roi,
      numberOfResources: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      awsServices: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      businessUnits: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      applications: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      impactDetails: Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(100),
        ),
      ).check(Schema_isMinLength(2), Schema_isMaxLength(3)),
      insights: Schema_Array(Insight).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(5),
      ),
      highlights: Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(250),
        ),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(5)),
      remediationSummary: RemediationSummary,
      crossPillarBenefits: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(CrossPillarBenefit)),
      ),
      tradeOffs: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(TradeOff)),
      ),
      sources: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(RecommendationSource)),
      ),
      goals: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(RecommendationGoal)),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
      createdBy: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      lastModifiedBy: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      lastModifiedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      remediations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AgentRecommendationRemediation)),
      ),
    }),
  );

export type GetAgentRecommendationResponseContent =
  typeof GetAgentRecommendationResponseContent.Type;

export const GetGlobalSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      OrganizationSharingStatus: Schema_optionalKey(
        optionalRestJsonMember(OrganizationSharingStatus),
      ),
      DiscoveryIntegrationStatus: Schema_optionalKey(
        optionalRestJsonMember(DiscoveryIntegrationStatus),
      ),
      JiraConfiguration: Schema_optionalKey(
        optionalRestJsonMember(AccountJiraConfigurationOutput),
      ),
    }),
  );

export type GetGlobalSettingsResponseContent =
  typeof GetGlobalSettingsResponseContent.Type;

export const ListLensesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LensSummaries: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(LensSummary)),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
    ),
  }),
);

export type ListLensesResponseContent = typeof ListLensesResponseContent.Type;

export const ListLensReviewsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      WorkloadId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(32),
            Schema_isMaxCodePoints(32),
            schemaPattern,
          ),
        ),
      ),
      MilestoneNumber: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      LensReviewSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(LensReviewSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
      ),
    }),
);

export type ListLensReviewsResponseContent =
  typeof ListLensReviewsResponseContent.Type;

export const ListWorkloadsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      WorkloadSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(WorkloadSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
      ),
    }),
);

export type ListWorkloadsResponseContent =
  typeof ListWorkloadsResponseContent.Type;

export const MilestoneSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MilestoneNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    MilestoneName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(100),
        ),
      ),
    ),
    RecordedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    WorkloadSummary: Schema_optionalKey(
      optionalRestJsonMember(WorkloadSummary),
    ),
  }).annotate({ identifier: "MilestoneSummary" }),
);

export type MilestoneSummary = typeof MilestoneSummary.Type;

export const ReviewTemplateLensReview = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LensAlias: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    LensArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LensVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(32)),
      ),
    ),
    LensName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    LensStatus: Schema_optionalKey(optionalRestJsonMember(LensStatus)),
    PillarReviewSummaries: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ReviewTemplatePillarReviewSummary)),
    ),
    UpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Notes: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(2084))),
    ),
    QuestionCounts: Schema_optionalKey(optionalRestJsonMember(QuestionCounts)),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
    ),
  }).annotate({ identifier: "ReviewTemplateLensReview" }),
);

export type ReviewTemplateLensReview = typeof ReviewTemplateLensReview.Type;

export const GetReviewTemplateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReviewTemplate: Schema_optionalKey(
        optionalRestJsonMember(ReviewTemplate),
      ),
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
    Schema_Struct({
      ReviewTemplates: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ReviewTemplateSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
      ),
    }),
  );

export type ListReviewTemplatesResponseContent =
  typeof ListReviewTemplatesResponseContent.Type;

export const ListCheckDetailsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CheckDetails: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(CheckDetail)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
      ),
    }),
);

export type ListCheckDetailsResponseContent =
  typeof ListCheckDetailsResponseContent.Type;

export const ListCheckSummariesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CheckSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(CheckSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
      ),
    }),
  );

export type ListCheckSummariesResponseContent =
  typeof ListCheckSummariesResponseContent.Type;

export const ListLensReviewImprovementsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      WorkloadId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(32),
            Schema_isMaxCodePoints(32),
            schemaPattern,
          ),
        ),
      ),
      MilestoneNumber: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      LensAlias: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      LensArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ImprovementSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ImprovementSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
      ),
    }),
  );

export type ListLensReviewImprovementsResponseContent =
  typeof ListLensReviewImprovementsResponseContent.Type;

export const ListNotificationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NotificationSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(NotificationSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
      ),
    }),
  );

export type ListNotificationsResponseContent =
  typeof ListNotificationsResponseContent.Type;

export const ListProfileNotificationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NotificationSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ProfileNotificationSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
      ),
    }),
  );

export type ListProfileNotificationsResponseContent =
  typeof ListProfileNotificationsResponseContent.Type;

export const UpdateGlobalSettingsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OrganizationSharingStatus: Schema_optionalKey(
      optionalRestJsonMember(OrganizationSharingStatus),
    ),
    DiscoveryIntegrationStatus: Schema_optionalKey(
      optionalRestJsonMember(DiscoveryIntegrationStatus),
    ),
    JiraConfiguration: Schema_optionalKey(
      optionalRestJsonMember(AccountJiraConfigurationInput),
    ),
  }),
);

export type UpdateGlobalSettingsInput = typeof UpdateGlobalSettingsInput.Type;

export const UpdateLensReviewInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkloadId: Schema_String.check(
      Schema_isMinCodePoints(32),
      Schema_isMaxCodePoints(32),
      schemaPattern,
    ),
    LensAlias: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    LensNotes: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(2084))),
    ),
    PillarNotes: Schema_optionalKey(optionalRestJsonMember(PillarNotes)),
    JiraConfiguration: Schema_optionalKey(
      optionalRestJsonMember(JiraSelectedQuestionConfiguration),
    ),
  }),
);

export type UpdateLensReviewInput = typeof UpdateLensReviewInput.Type;

export const LensReview = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LensAlias: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    LensArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LensVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(32)),
      ),
    ),
    LensName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    LensStatus: Schema_optionalKey(optionalRestJsonMember(LensStatus)),
    PillarReviewSummaries: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(PillarReviewSummary)),
    ),
    JiraConfiguration: Schema_optionalKey(
      optionalRestJsonMember(JiraSelectedQuestionConfiguration),
    ),
    UpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Notes: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(2084))),
    ),
    RiskCounts: Schema_optionalKey(optionalRestJsonMember(RiskCounts)),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
    ),
    Profiles: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(WorkloadProfile).check(Schema_isMaxLength(1)),
      ),
    ),
    PrioritizedRiskCounts: Schema_optionalKey(
      optionalRestJsonMember(RiskCounts),
    ),
  }).annotate({ identifier: "LensReview" }),
);

export type LensReview = typeof LensReview.Type;

export const ChoiceUpdates = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ChoiceUpdate).check(
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
    ).annotate({
      identifier: "ChoiceUpdates",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ChoiceUpdates = typeof ChoiceUpdates.Type;

export const PillarDifference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PillarId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    PillarName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    DifferenceStatus: Schema_optionalKey(
      optionalRestJsonMember(DifferenceStatus),
    ),
    QuestionDifferences: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(QuestionDifference)),
    ),
  }).annotate({ identifier: "PillarDifference" }),
);

export type PillarDifference = typeof PillarDifference.Type;

export const Profile = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProfileArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(2084), schemaPattern_2),
      ),
    ),
    ProfileVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(32),
          schemaPattern_10,
        ),
      ),
    ),
    ProfileName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(100),
        ),
      ),
    ),
    ProfileDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(100),
        ),
      ),
    ),
    ProfileQuestions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ProfileQuestion)),
    ),
    Owner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_13,
        ),
      ),
    ),
    CreatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    UpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ShareInvitationId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "Profile" }),
);

export type Profile = typeof Profile.Type;

export const ProfileTemplate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TemplateName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(100),
        ),
      ),
    ),
    TemplateQuestions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ProfileTemplateQuestion)),
    ),
    CreatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    UpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ProfileTemplate" }),
);

export type ProfileTemplate = typeof ProfileTemplate.Type;

export const Choice = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ChoiceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    Title: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    HelpfulResource: Schema_optionalKey(optionalRestJsonMember(ChoiceContent)),
    ImprovementPlan: Schema_optionalKey(optionalRestJsonMember(ChoiceContent)),
    AdditionalResources: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AdditionalResources)),
    ),
  }).annotate({ identifier: "Choice" }),
);

export type Choice = typeof Choice.Type;

export const PillarMetric = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PillarId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    RiskCounts: Schema_optionalKey(optionalRestJsonMember(RiskCounts)),
    Questions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(QuestionMetric)),
    ),
  }).annotate({ identifier: "PillarMetric" }),
);

export type PillarMetric = typeof PillarMetric.Type;

export const GetAgentRecommendationGenerationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String.check(schemaPattern_16),
      profileArn: Schema_String.check(
        Schema_isMaxCodePoints(2048),
        schemaPattern_4,
      ),
      name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      status: GenerationStatus,
      estimatedCompletionTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      createdBy: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      lastModifiedBy: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      lastModifiedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      additionalContext: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Json.annotate({ expected: "JSON value" }),
        ),
      ),
      scope: Schema_optionalKey(optionalRestJsonMember(Scope)),
      startedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      endedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      progress: Schema_optionalKey(optionalRestJsonMember(Progress)),
      errorDetails: Schema_optionalKey(optionalRestJsonMember(ErrorDetails)),
    }),
  );

export type GetAgentRecommendationGenerationResponseContent =
  typeof GetAgentRecommendationGenerationResponseContent.Type;

export const StartAgentRecommendationGenerationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      profileArn: Schema_String.check(
        Schema_isMaxCodePoints(2048),
        schemaPattern_4,
      ),
      types: Schema_Array(RecommendationType).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
        Schema_isUnique().annotate({ expected: "an array with unique items" }),
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_20,
          ),
        ),
      ),
      additionalContext: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Json.annotate({ expected: "JSON value" }),
        ),
      ),
      scope: Scope,
    }),
  );

export type StartAgentRecommendationGenerationRequest =
  typeof StartAgentRecommendationGenerationRequest.Type;

export const CreateAgentContextResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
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
    Schema_Struct({
      items: Schema_Array(ContextSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMinLength(1), schemaPattern_18),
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

export const GetWorkloadResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Workload: Schema_optionalKey(optionalRestJsonMember(Workload)),
  }),
);

export type GetWorkloadResponseContent = typeof GetWorkloadResponseContent.Type;

export const UpdateWorkloadResponseContent = GetWorkloadResponseContent;

export type UpdateWorkloadResponseContent =
  typeof UpdateWorkloadResponseContent.Type;

export const Milestone = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MilestoneNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    MilestoneName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(100),
        ),
      ),
    ),
    RecordedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Workload: Schema_optionalKey(optionalRestJsonMember(Workload)),
  }).annotate({ identifier: "Milestone" }),
);

export type Milestone = typeof Milestone.Type;

export const ListMilestonesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      WorkloadId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(32),
            Schema_isMaxCodePoints(32),
            schemaPattern,
          ),
        ),
      ),
      MilestoneSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(MilestoneSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
      ),
    }),
);

export type ListMilestonesResponseContent =
  typeof ListMilestonesResponseContent.Type;

export const GetReviewTemplateLensReviewResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TemplateArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(50),
            Schema_isMaxCodePoints(250),
            schemaPattern_12,
          ),
        ),
      ),
      LensReview: Schema_optionalKey(
        optionalRestJsonMember(ReviewTemplateLensReview),
      ),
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
    Schema_Struct({
      WorkloadId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(32),
            Schema_isMaxCodePoints(32),
            schemaPattern,
          ),
        ),
      ),
      MilestoneNumber: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      LensReview: Schema_optionalKey(optionalRestJsonMember(LensReview)),
    }),
);

export type GetLensReviewResponseContent =
  typeof GetLensReviewResponseContent.Type;

export const UpdateLensReviewResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      WorkloadId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(32),
            Schema_isMaxCodePoints(32),
            schemaPattern,
          ),
        ),
      ),
      LensReview: Schema_optionalKey(optionalRestJsonMember(LensReview)),
    }),
);

export type UpdateLensReviewResponseContent =
  typeof UpdateLensReviewResponseContent.Type;

export const UpdateAnswerInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkloadId: Schema_String.check(
      Schema_isMinCodePoints(32),
      Schema_isMaxCodePoints(32),
      schemaPattern,
    ),
    LensAlias: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    QuestionId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    SelectedChoices: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
    ),
    ChoiceUpdates: Schema_optionalKey(optionalRestJsonMember(ChoiceUpdates)),
    Notes: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(2084))),
    ),
    IsApplicable: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Reason: Schema_optionalKey(optionalRestJsonMember(AnswerReason)),
  }),
);

export type UpdateAnswerInput = typeof UpdateAnswerInput.Type;

export const UpdateReviewTemplateAnswerInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TemplateArn: Schema_String.check(
        Schema_isMinCodePoints(50),
        Schema_isMaxCodePoints(250),
        schemaPattern_12,
      ),
      LensAlias: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
      ),
      QuestionId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
      ),
      SelectedChoices: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(64),
            ),
          ),
        ),
      ),
      ChoiceUpdates: Schema_optionalKey(optionalRestJsonMember(ChoiceUpdates)),
      Notes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(2084)),
        ),
      ),
      IsApplicable: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      Reason: Schema_optionalKey(optionalRestJsonMember(AnswerReason)),
    }),
);

export type UpdateReviewTemplateAnswerInput =
  typeof UpdateReviewTemplateAnswerInput.Type;

export const VersionDifferences = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PillarDifferences: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(PillarDifference)),
    ),
  }).annotate({ identifier: "VersionDifferences" }),
);

export type VersionDifferences = typeof VersionDifferences.Type;

export const GetProfileResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Profile: Schema_optionalKey(optionalRestJsonMember(Profile)),
  }),
);

export type GetProfileResponseContent = typeof GetProfileResponseContent.Type;

export const UpdateProfileResponseContent = GetProfileResponseContent;

export type UpdateProfileResponseContent =
  typeof UpdateProfileResponseContent.Type;

export const GetProfileTemplateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProfileTemplate: Schema_optionalKey(
        optionalRestJsonMember(ProfileTemplate),
      ),
    }),
  );

export type GetProfileTemplateResponseContent =
  typeof GetProfileTemplateResponseContent.Type;

export const Answer = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QuestionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    PillarId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    QuestionTitle: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
    QuestionDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    ImprovementPlanUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    HelpfulResourceUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    HelpfulResourceDisplayText: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    Choices: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Choice))),
    SelectedChoices: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
    ),
    ChoiceAnswers: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ChoiceAnswer)),
    ),
    IsApplicable: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Risk: Schema_optionalKey(optionalRestJsonMember(Risk)),
    Notes: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(2084))),
    ),
    Reason: Schema_optionalKey(optionalRestJsonMember(AnswerReason)),
    JiraConfiguration: Schema_optionalKey(
      optionalRestJsonMember(JiraConfiguration),
    ),
  }).annotate({ identifier: "Answer" }),
);

export type Answer = typeof Answer.Type;

export const ReviewTemplateAnswer = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QuestionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    PillarId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    QuestionTitle: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
    QuestionDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    ImprovementPlanUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    HelpfulResourceUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    HelpfulResourceDisplayText: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    Choices: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Choice))),
    SelectedChoices: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
    ),
    ChoiceAnswers: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ChoiceAnswer)),
    ),
    IsApplicable: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    AnswerStatus: Schema_optionalKey(
      optionalRestJsonMember(ReviewTemplateAnswerStatus),
    ),
    Notes: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(2084))),
    ),
    Reason: Schema_optionalKey(optionalRestJsonMember(AnswerReason)),
  }).annotate({ identifier: "ReviewTemplateAnswer" }),
);

export type ReviewTemplateAnswer = typeof ReviewTemplateAnswer.Type;

export const AnswerSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QuestionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    PillarId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    QuestionTitle: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
    Choices: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Choice))),
    SelectedChoices: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
    ),
    ChoiceAnswerSummaries: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ChoiceAnswerSummary)),
    ),
    IsApplicable: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Risk: Schema_optionalKey(optionalRestJsonMember(Risk)),
    Reason: Schema_optionalKey(optionalRestJsonMember(AnswerReason)),
    QuestionType: Schema_optionalKey(optionalRestJsonMember(QuestionType)),
    JiraConfiguration: Schema_optionalKey(
      optionalRestJsonMember(JiraConfiguration),
    ),
  }).annotate({ identifier: "AnswerSummary" }),
);

export type AnswerSummary = typeof AnswerSummary.Type;

export const ReviewTemplateAnswerSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      QuestionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      PillarId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      QuestionTitle: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
          ),
        ),
      ),
      Choices: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Choice))),
      SelectedChoices: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(64),
            ),
          ),
        ),
      ),
      ChoiceAnswerSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ChoiceAnswerSummary)),
      ),
      IsApplicable: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      AnswerStatus: Schema_optionalKey(
        optionalRestJsonMember(ReviewTemplateAnswerStatus),
      ),
      Reason: Schema_optionalKey(optionalRestJsonMember(AnswerReason)),
      QuestionType: Schema_optionalKey(optionalRestJsonMember(QuestionType)),
    }).annotate({ identifier: "ReviewTemplateAnswerSummary" }),
);

export type ReviewTemplateAnswerSummary =
  typeof ReviewTemplateAnswerSummary.Type;

export const LensMetric = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LensArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Pillars: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(PillarMetric)),
    ),
    RiskCounts: Schema_optionalKey(optionalRestJsonMember(RiskCounts)),
  }).annotate({ identifier: "LensMetric" }),
);

export type LensMetric = typeof LensMetric.Type;

export const GetMilestoneResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      WorkloadId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(32),
            Schema_isMaxCodePoints(32),
            schemaPattern,
          ),
        ),
      ),
      Milestone: Schema_optionalKey(optionalRestJsonMember(Milestone)),
    }),
);

export type GetMilestoneResponseContent =
  typeof GetMilestoneResponseContent.Type;

export const GetLensVersionDifferenceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LensAlias: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      LensArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      BaseLensVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(32),
          ),
        ),
      ),
      TargetLensVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(32),
          ),
        ),
      ),
      LatestLensVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(32),
          ),
        ),
      ),
      VersionDifferences: Schema_optionalKey(
        optionalRestJsonMember(VersionDifferences),
      ),
    }),
  );

export type GetLensVersionDifferenceResponseContent =
  typeof GetLensVersionDifferenceResponseContent.Type;

export const GetAnswerResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkloadId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(32),
          Schema_isMaxCodePoints(32),
          schemaPattern,
        ),
      ),
    ),
    MilestoneNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    LensAlias: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    LensArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Answer: Schema_optionalKey(optionalRestJsonMember(Answer)),
  }),
);

export type GetAnswerResponseContent = typeof GetAnswerResponseContent.Type;

export const UpdateAnswerResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      WorkloadId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(32),
            Schema_isMaxCodePoints(32),
            schemaPattern,
          ),
        ),
      ),
      LensAlias: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      LensArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Answer: Schema_optionalKey(optionalRestJsonMember(Answer)),
    }),
);

export type UpdateAnswerResponseContent =
  typeof UpdateAnswerResponseContent.Type;

export const GetReviewTemplateAnswerResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TemplateArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(50),
            Schema_isMaxCodePoints(250),
            schemaPattern_12,
          ),
        ),
      ),
      LensAlias: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      Answer: Schema_optionalKey(optionalRestJsonMember(ReviewTemplateAnswer)),
    }),
  );

export type GetReviewTemplateAnswerResponseContent =
  typeof GetReviewTemplateAnswerResponseContent.Type;

export const UpdateReviewTemplateAnswerResponseContent =
  GetReviewTemplateAnswerResponseContent;

export type UpdateReviewTemplateAnswerResponseContent =
  typeof UpdateReviewTemplateAnswerResponseContent.Type;

export const ListAnswersResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkloadId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(32),
          Schema_isMaxCodePoints(32),
          schemaPattern,
        ),
      ),
    ),
    MilestoneNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    LensAlias: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    LensArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    AnswerSummaries: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AnswerSummary)),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
    ),
  }),
);

export type ListAnswersResponseContent = typeof ListAnswersResponseContent.Type;

export const ListReviewTemplateAnswersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TemplateArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(50),
            Schema_isMaxCodePoints(250),
            schemaPattern_12,
          ),
        ),
      ),
      LensAlias: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      AnswerSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ReviewTemplateAnswerSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
      ),
    }),
  );

export type ListReviewTemplateAnswersResponseContent =
  typeof ListReviewTemplateAnswersResponseContent.Type;

export const ConsolidatedReportMetric = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MetricType: Schema_optionalKey(optionalRestJsonMember(MetricType)),
    RiskCounts: Schema_optionalKey(optionalRestJsonMember(RiskCounts)),
    WorkloadId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(32),
          Schema_isMaxCodePoints(32),
          schemaPattern,
        ),
      ),
    ),
    WorkloadName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(100),
        ),
      ),
    ),
    WorkloadArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    UpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Lenses: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(LensMetric)),
    ),
    LensesAppliedCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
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
    Schema_Struct({
      Metrics: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ConsolidatedReportMetric)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
      ),
      Base64String: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetConsolidatedReportResponseContent =
  typeof GetConsolidatedReportResponseContent.Type;
