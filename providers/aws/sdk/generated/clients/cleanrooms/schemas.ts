// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  type Codec as Schema_Codec,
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
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  suspend as Schema_suspend,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]*:cleanrooms:[\\w]{2}-[\\w]{4,9}-[\\d]:[\\d]{12}:membership\\/[\\d\\w-]+\\/analysistemplate\\/[\\d\\w-]+$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9_](([a-zA-Z0-9_ ]+-)*([a-zA-Z0-9_ ]+))?$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDBFF-\\uDC00\\uDFFF\\t\\r\\n]*$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(?!\\s*$)[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDBFF-\\uDC00\\uDFFF\\t]*$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(?!\\s+$)[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDBFF-\\uDC00\\uDFFF\\t\\r\\n]*$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]*:cleanrooms-ml:[-a-z0-9]+:[0-9]{12}:configured-audience-model\\/[-a-zA-Z0-9_/.]+$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-z0-9_](([a-z0-9_ ]+-)*([a-z0-9_ ]+))?$", "u"),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:aws:iam::[\\w]+:role\\/[\\w+=./@-]+$", "u"),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:kms:[\\w]{2}-[\\w]{4,9}-[\\d]:[\\d]{12}:key\\/[a-zA-Z0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:[\\w]+:[\\w]{2}-[\\w]{4,9}-[\\d]:[\\d]{12}:membership\\/[\\d\\w-]+\\/(configuredtableassociation|intermediatetable)\\/[\\d\\w-]+$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:cleanrooms:[\\w]{2}-[\\w]{4,9}-[\\d]:[\\d]{12}:[\\d\\w/-]+$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:[\\w]+:[\\w]{2}-[\\w]{4,9}-[\\d]:[\\d]{12}:collaboration\\/[\\d\\w-]+$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:cleanrooms:[\\w]{2}-[\\w]{4,9}-[\\d]:[\\d]{12}:membership\\/[\\d\\w-]+\\/(configuredtableassociation|idmappingtable)\\/[\\d\\w-]+$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-zA-Z_]+$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:[\\w]+:[\\w]{2}-[\\w]{4,9}-[\\d]:[\\d]{12}:membership\\/[\\d\\w-]+$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:cleanrooms:[\\w]{2}-[\\w]{4,9}-[\\d]:[\\d]{12}:membership\\/[\\d\\w-]+\\/configuredaudiencemodelassociation\\/[\\d\\w-]+$",
      "u",
    ),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:[\\w]+:[\\w]{2}-[\\w]{4,9}-[\\d]:[\\d]{12}:configuredtable\\/[\\d\\w-]+$",
      "u",
    ),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:[\\w]+:[\\w]{2}-[\\w]{4,9}-[\\d]:[\\d]{12}:configuredtableassociation\\/[\\d\\w-]+\\/[\\d\\w-]+$",
      "u",
    ),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-us-gov|aws-cn):entityresolution:.*:[0-9]+:(idmappingworkflow\\/.*)$",
      "u",
    ),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:cleanrooms:[\\w]{2}-[\\w]{4,9}-[\\d]:[\\d]{12}:membership\\/[\\d\\w-]+\\/idmappingtable\\/[\\d\\w-]+$",
      "u",
    ),
  ),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:entityresolution:[\\w]{2}-[\\w]{4,9}-[\\d]:[\\d]{12}:idnamespace\\/[\\d\\w-]+$",
      "u",
    ),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:cleanrooms:[\\w]{2}-[\\w]{4,9}-[\\d]:[\\d]{12}:membership\\/[\\d\\w-]+\\/idnamespaceassociation\\/[\\d\\w-]+$",
      "u",
    ),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:cleanrooms:[\\w]{2}-[\\w]{4,9}-[\\d]:[\\d]{12}:membership\\/[\\d\\w-]+\\/intermediatetable\\/[\\d\\w-]+$",
      "u",
    ),
  ),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:[\\w]+:[\\w]{2}-[\\w]{4,9}-[\\d]:[\\d]{12}:privacybudgettemplate\\/[\\d\\w-]+$",
      "u",
    ),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDBFF-\\uDC00\\uDFFF\\t]*$",
      "u",
    ),
  ),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9_](([a-zA-Z0-9_]+-)*([a-zA-Z0-9_]+))?$",
      "u",
    ),
  ),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:secretsmanager:[a-z]{2}-[a-z]+-[0-9]:\\d{12}:secret:.*$",
      "u",
    ),
  ),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[\\p{L}\\p{M}\\p{N}\\p{Pc}\\p{Pd}\\p{Zs}.]+$", "u"),
  ),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[\\p{L}\\p{M}\\p{N}\\p{Pc}\\p{Pd}\\p{Zs}]+$", "u"),
  ),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([a-zA-Z0-9._-])*$", "u")),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^s3:\\/\\/[a-z0-9.-]{3,63}(.*)$", "u"),
  ),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9_](([a-zA-Z0-9_]+)*([a-zA-Z0-9_]+))?$",
      "u",
    ),
  ),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u")),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[\\p{L}\\p{M}\\p{N}\\p{Pc}\\p{Pd}]+$", "u"),
  ),
);

const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^https:\\/\\/[a-zA-Z0-9.-]+\\.cloud\\.databricks\\.com\\/?$",
      "u",
    ),
  ),
);

const schemaPattern_38 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(ANY_QUERY|ANY_JOB|arn:aws:cleanrooms:[\\w]{2}-[\\w]{4,9}-[\\d]:[\\d]{12}:membership\\/[\\d\\w-]+\\/analysistemplate\\/[\\d\\w-]+)$",
      "u",
    ),
  ),
);

const schemaPattern_39 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:cleanrooms:[\\w]{2}-[\\w]{4,9}-[\\d]:([\\d]{12}|\\*):membership\\/[\\*\\d\\w-]+\\/configuredaudiencemodelassociation\\/[\\*\\d\\w-]+$|^arn:aws[-a-z]*:cleanrooms-ml:[-a-z0-9]+:([0-9]{12}|\\*):membership\\/[\\*\\d\\w-]+\\/configured-model-algorithm-association\\/([-a-zA-Z0-9_\\/.]+|\\*)$",
      "u",
    ),
  ),
);

const schemaPattern_40 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "(?!^(\\d+\\.)+\\d+$)(^(([a-z0-9]|[a-z0-9][a-z0-9\\-]*[a-z0-9])\\.)*([a-z0-9]|[a-z0-9][a-z0-9\\-]*[a-z0-9])$)",
      "u",
    ),
  ),
);

const schemaPattern_41 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w!.=*/-]*$", "u")),
);

const schemaPattern_42 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9!_.*'()-/]+$", "u")),
);

const schemaPattern_43 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-z0-9_](([a-z0-9_]+-)*([a-z0-9_]+))?$", "u"),
  ),
);

const schemaPattern_44 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^https:\\/\\/(?:[a-zA-Z0-9.-]+\\.cloud\\.databricks\\.com\\/api\\/2\\.0\\/delta-sharing|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\\.opensharing\\.[a-z0-9-]+\\.cloud\\.databricks\\.com\\/api\\/2\\.0\\/opensharing)\\/metastores\\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\\/recipients\\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

export const BatchGetCollaborationAnalysisTemplateInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      collaborationIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      analysisTemplateArns: Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(200),
          schemaPattern_2,
        ),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
    }),
  );

export type BatchGetCollaborationAnalysisTemplateInput = {
  readonly collaborationIdentifier: typeof Schema_String.Type;
  readonly analysisTemplateArns: ReadonlyArray<typeof Schema_String.Type>;
};

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type InternalServerException = {
  readonly message?: typeof Schema_String.Type;
};

export const ThrottlingException = InternalServerException;

export type ThrottlingException = {
  readonly message?: typeof Schema_String.Type;
};

export const BatchGetSchemaInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    collaborationIdentifier: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    names: Schema_Array(
      Schema_String.check(Schema_isMaxCodePoints(128), schemaPattern_3),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(25)),
  }),
);

export type BatchGetSchemaInput = {
  readonly collaborationIdentifier: typeof Schema_String.Type;
  readonly names: ReadonlyArray<typeof Schema_String.Type>;
};

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_String,
      quotaName: Schema_String,
      quotaValue: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
);

export type ServiceQuotaExceededException = {
  readonly message: typeof Schema_String.Type;
  readonly quotaName: typeof Schema_String.Type;
  readonly quotaValue: typeof Schema_Number.Type;
};

export const DeleteAnalysisTemplateInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      analysisTemplateIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
    }),
);

export type DeleteAnalysisTemplateInput = {
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly analysisTemplateIdentifier: typeof Schema_String.Type;
};

export const DeleteCollaborationInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    collaborationIdentifier: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
  }),
);

export type DeleteCollaborationInput = {
  readonly collaborationIdentifier: typeof Schema_String.Type;
};

export const DeleteConfiguredAudienceModelAssociationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      configuredAudienceModelAssociationIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
    }),
  );

export type DeleteConfiguredAudienceModelAssociationInput = {
  readonly configuredAudienceModelAssociationIdentifier: typeof Schema_String.Type;
  readonly membershipIdentifier: typeof Schema_String.Type;
};

export const DeleteConfiguredTableInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    configuredTableIdentifier: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
  }),
);

export type DeleteConfiguredTableInput = {
  readonly configuredTableIdentifier: typeof Schema_String.Type;
};

export const DeleteConfiguredTableAssociationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      configuredTableAssociationIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
    }),
  );

export type DeleteConfiguredTableAssociationInput = {
  readonly configuredTableAssociationIdentifier: typeof Schema_String.Type;
  readonly membershipIdentifier: typeof Schema_String.Type;
};

export const DeleteIdMappingTableInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    idMappingTableIdentifier: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    membershipIdentifier: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
  }),
);

export type DeleteIdMappingTableInput = {
  readonly idMappingTableIdentifier: typeof Schema_String.Type;
  readonly membershipIdentifier: typeof Schema_String.Type;
};

export const DeleteIdNamespaceAssociationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      idNamespaceAssociationIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
    }),
  );

export type DeleteIdNamespaceAssociationInput = {
  readonly idNamespaceAssociationIdentifier: typeof Schema_String.Type;
  readonly membershipIdentifier: typeof Schema_String.Type;
};

export const DeleteIntermediateTableInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      intermediateTableIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
    }),
);

export type DeleteIntermediateTableInput = {
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly intermediateTableIdentifier: typeof Schema_String.Type;
};

export const DeleteMemberInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    collaborationIdentifier: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    accountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern_11,
    ),
  }),
);

export type DeleteMemberInput = {
  readonly collaborationIdentifier: typeof Schema_String.Type;
  readonly accountId: typeof Schema_String.Type;
};

export const DeleteMembershipInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    membershipIdentifier: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
  }),
);

export type DeleteMembershipInput = {
  readonly membershipIdentifier: typeof Schema_String.Type;
};

export const DeletePrivacyBudgetTemplateInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      privacyBudgetTemplateIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
    }),
  );

export type DeletePrivacyBudgetTemplateInput = {
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly privacyBudgetTemplateIdentifier: typeof Schema_String.Type;
};

export const DisallowIntermediateTableInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      intermediateTableName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_5,
      ),
      includeDescendants: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: true })),
      ),
    }),
);

export type DisallowIntermediateTableInput = {
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly intermediateTableName: typeof Schema_String.Type;
  readonly includeDescendants?: typeof Schema_Boolean.Type;
};

export const GetAnalysisLogExportInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    membershipIdentifier: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    analysisLogExportIdentifier: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
  }),
);

export type GetAnalysisLogExportInput = {
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly analysisLogExportIdentifier: typeof Schema_String.Type;
};

export const GetAnalysisTemplateInput = DeleteAnalysisTemplateInput;

export type GetAnalysisTemplateInput = {
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly analysisTemplateIdentifier: typeof Schema_String.Type;
};

export const GetCollaborationInput = DeleteCollaborationInput;

export type GetCollaborationInput = {
  readonly collaborationIdentifier: typeof Schema_String.Type;
};

export const GetCollaborationAnalysisTemplateInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      collaborationIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      analysisTemplateArn: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(200),
        schemaPattern_2,
      ),
    }),
  );

export type GetCollaborationAnalysisTemplateInput = {
  readonly collaborationIdentifier: typeof Schema_String.Type;
  readonly analysisTemplateArn: typeof Schema_String.Type;
};

export const GetCollaborationChangeRequestInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      collaborationIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      changeRequestIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
    }),
  );

export type GetCollaborationChangeRequestInput = {
  readonly collaborationIdentifier: typeof Schema_String.Type;
  readonly changeRequestIdentifier: typeof Schema_String.Type;
};

export const GetCollaborationConfiguredAudienceModelAssociationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      collaborationIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      configuredAudienceModelAssociationIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
    }),
  );

export type GetCollaborationConfiguredAudienceModelAssociationInput = {
  readonly collaborationIdentifier: typeof Schema_String.Type;
  readonly configuredAudienceModelAssociationIdentifier: typeof Schema_String.Type;
};

export const GetCollaborationIdNamespaceAssociationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      collaborationIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      idNamespaceAssociationIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
    }),
  );

export type GetCollaborationIdNamespaceAssociationInput = {
  readonly collaborationIdentifier: typeof Schema_String.Type;
  readonly idNamespaceAssociationIdentifier: typeof Schema_String.Type;
};

export const GetCollaborationPrivacyBudgetTemplateInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      collaborationIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      privacyBudgetTemplateIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
    }),
  );

export type GetCollaborationPrivacyBudgetTemplateInput = {
  readonly collaborationIdentifier: typeof Schema_String.Type;
  readonly privacyBudgetTemplateIdentifier: typeof Schema_String.Type;
};

export const GetConfiguredAudienceModelAssociationInput =
  DeleteConfiguredAudienceModelAssociationInput;

export type GetConfiguredAudienceModelAssociationInput = {
  readonly configuredAudienceModelAssociationIdentifier: typeof Schema_String.Type;
  readonly membershipIdentifier: typeof Schema_String.Type;
};

export const GetConfiguredTableInput = DeleteConfiguredTableInput;

export type GetConfiguredTableInput = {
  readonly configuredTableIdentifier: typeof Schema_String.Type;
};

export const GetConfiguredTableAssociationInput =
  DeleteConfiguredTableAssociationInput;

export type GetConfiguredTableAssociationInput = {
  readonly configuredTableAssociationIdentifier: typeof Schema_String.Type;
  readonly membershipIdentifier: typeof Schema_String.Type;
};

export const GetIdMappingTableInput = DeleteIdMappingTableInput;

export type GetIdMappingTableInput = {
  readonly idMappingTableIdentifier: typeof Schema_String.Type;
  readonly membershipIdentifier: typeof Schema_String.Type;
};

export const GetIdNamespaceAssociationInput = DeleteIdNamespaceAssociationInput;

export type GetIdNamespaceAssociationInput = {
  readonly idNamespaceAssociationIdentifier: typeof Schema_String.Type;
  readonly membershipIdentifier: typeof Schema_String.Type;
};

export const GetIntermediateTableInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    intermediateTableIdentifier: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    membershipIdentifier: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
  }),
);

export type GetIntermediateTableInput = {
  readonly intermediateTableIdentifier: typeof Schema_String.Type;
  readonly membershipIdentifier: typeof Schema_String.Type;
};

export const GetMembershipInput = DeleteMembershipInput;

export type GetMembershipInput = {
  readonly membershipIdentifier: typeof Schema_String.Type;
};

export const GetPrivacyBudgetTemplateInput = DeletePrivacyBudgetTemplateInput;

export type GetPrivacyBudgetTemplateInput = {
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly privacyBudgetTemplateIdentifier: typeof Schema_String.Type;
};

export const GetProtectedJobInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    membershipIdentifier: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    protectedJobIdentifier: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
  }),
);

export type GetProtectedJobInput = {
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly protectedJobIdentifier: typeof Schema_String.Type;
};

export const GetProtectedQueryInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    membershipIdentifier: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    protectedQueryIdentifier: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
  }),
);

export type GetProtectedQueryInput = {
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly protectedQueryIdentifier: typeof Schema_String.Type;
};

export const GetSchemaInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    collaborationIdentifier: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    name: Schema_String.check(Schema_isMaxCodePoints(128), schemaPattern_3),
  }),
);

export type GetSchemaInput = {
  readonly collaborationIdentifier: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
};

export const ListAnalysisTemplatesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    membershipIdentifier: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(10240)),
      ),
    ),
    maxResults: Schema_optionalKey(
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

export type ListAnalysisTemplatesInput = {
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListCollaborationAnalysisTemplatesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      collaborationIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(10240)),
        ),
      ),
      maxResults: Schema_optionalKey(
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

export type ListCollaborationAnalysisTemplatesInput = {
  readonly collaborationIdentifier: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListCollaborationConfiguredAudienceModelAssociationsInput =
  ListCollaborationAnalysisTemplatesInput;

export type ListCollaborationConfiguredAudienceModelAssociationsInput = {
  readonly collaborationIdentifier: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListCollaborationIdNamespaceAssociationsInput =
  ListCollaborationAnalysisTemplatesInput;

export type ListCollaborationIdNamespaceAssociationsInput = {
  readonly collaborationIdentifier: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListCollaborationPrivacyBudgetTemplatesInput =
  ListCollaborationAnalysisTemplatesInput;

export type ListCollaborationPrivacyBudgetTemplatesInput = {
  readonly collaborationIdentifier: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListConfiguredAudienceModelAssociationsInput =
  ListAnalysisTemplatesInput;

export type ListConfiguredAudienceModelAssociationsInput = {
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListConfiguredTableAssociationsInput = ListAnalysisTemplatesInput;

export type ListConfiguredTableAssociationsInput = {
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListConfiguredTablesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(10240)),
      ),
    ),
    maxResults: Schema_optionalKey(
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

export type ListConfiguredTablesInput = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListIdMappingTablesInput = ListAnalysisTemplatesInput;

export type ListIdMappingTablesInput = {
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListIdNamespaceAssociationsInput = ListAnalysisTemplatesInput;

export type ListIdNamespaceAssociationsInput = {
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListIntermediateTableVersionsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      intermediateTableIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(10240)),
        ),
      ),
      maxResults: Schema_optionalKey(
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

export type ListIntermediateTableVersionsInput = {
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly intermediateTableIdentifier: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListIntermediateTablesInput = ListAnalysisTemplatesInput;

export type ListIntermediateTablesInput = {
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListMembersInput = ListCollaborationAnalysisTemplatesInput;

export type ListMembersInput = {
  readonly collaborationIdentifier: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListPrivacyBudgetTemplatesInput = ListAnalysisTemplatesInput;

export type ListPrivacyBudgetTemplatesInput = {
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMaxCodePoints(100),
      schemaPattern_13,
    ),
  }),
);

export type ListTagsForResourceInput = {
  readonly resourceArn: typeof Schema_String.Type;
};

export const PopulateIdMappingTableResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      idMappingJobId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
    }),
  );

export type PopulateIdMappingTableResponseContent = {
  readonly idMappingJobId: typeof Schema_String.Type;
};

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMaxCodePoints(100),
      schemaPattern_13,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ),
  }),
);

export type UntagResourceInput = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tagKeys: ReadonlyArray<typeof Schema_String.Type>;
};

export const UpdateAnalysisTemplateInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      analysisTemplateIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_4),
        ),
      ),
    }),
);

export type UpdateAnalysisTemplateInput = {
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly analysisTemplateIdentifier: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
};

export const UpdateConfiguredAudienceModelAssociationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      configuredAudienceModelAssociationIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_4),
        ),
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_5,
          ),
        ),
      ),
    }),
  );

export type UpdateConfiguredAudienceModelAssociationInput = {
  readonly configuredAudienceModelAssociationIdentifier: typeof Schema_String.Type;
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
};

export const UpdateConfiguredTableAssociationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      configuredTableAssociationIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_4),
        ),
      ),
      roleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(32),
            Schema_isMaxCodePoints(512),
            schemaPattern_9,
          ),
        ),
      ),
    }),
  );

export type UpdateConfiguredTableAssociationInput = {
  readonly configuredTableAssociationIdentifier: typeof Schema_String.Type;
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly roleArn?: typeof Schema_String.Type;
};

export const UpdateIdMappingTableInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    idMappingTableIdentifier: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    membershipIdentifier: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_4),
      ),
    ),
    kmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_10,
        ),
      ),
    ),
  }),
);

export type UpdateIdMappingTableInput = {
  readonly idMappingTableIdentifier: typeof Schema_String.Type;
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly kmsKeyArn?: typeof Schema_String.Type;
};

export const BatchGetCollaborationAnalysisTemplateError =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(200),
        schemaPattern_2,
      ),
      code: Schema_String,
      message: Schema_String,
    }).annotate({ identifier: "BatchGetCollaborationAnalysisTemplateError" }),
  );

export type BatchGetCollaborationAnalysisTemplateError = {
  readonly arn: typeof Schema_String.Type;
  readonly code: typeof Schema_String.Type;
  readonly message: typeof Schema_String.Type;
};

export const AccessDeniedExceptionReason = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "AccessDeniedExceptionReason" }),
);

export type AccessDeniedExceptionReason = typeof Schema_String.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof Schema_String.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof Schema_String.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = {
  readonly name: typeof Schema_String.Type;
  readonly message: typeof Schema_String.Type;
};

export const BatchGetSchemaError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(Schema_isMaxCodePoints(128), schemaPattern_3),
    code: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "BatchGetSchemaError" }),
);

export type BatchGetSchemaError = {
  readonly name: typeof Schema_String.Type;
  readonly code: typeof Schema_String.Type;
  readonly message: typeof Schema_String.Type;
};

export const AnalysisFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AnalysisFormat" }),
);

export type AnalysisFormat = typeof Schema_String.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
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

export type TagMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const AnalysisSchema = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    referencedTables: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(Schema_isMaxCodePoints(128), schemaPattern_3),
        ),
      ),
    ),
  }).annotate({ identifier: "AnalysisSchema" }),
);

export type AnalysisSchema = {
  readonly referencedTables?: ReadonlyArray<typeof Schema_String.Type>;
};

export const ConflictExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConflictExceptionReason" }),
);

export type ConflictExceptionReason = typeof Schema_String.Type;

export const MemberAbility = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MemberAbility" }),
);

export type MemberAbility = typeof Schema_String.Type;

export const DataEncryptionMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    allowCleartext: Schema_Boolean,
    allowDuplicates: Schema_Boolean,
    allowJoinsOnColumnsWithDifferentNames: Schema_Boolean,
    preserveNulls: Schema_Boolean,
  }).annotate({ identifier: "DataEncryptionMetadata" }),
);

export type DataEncryptionMetadata = {
  readonly allowCleartext: typeof Schema_Boolean.Type;
  readonly allowDuplicates: typeof Schema_Boolean.Type;
  readonly allowJoinsOnColumnsWithDifferentNames: typeof Schema_Boolean.Type;
  readonly preserveNulls: typeof Schema_Boolean.Type;
};

export const CollaborationQueryLogStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "CollaborationQueryLogStatus" }),
);

export type CollaborationQueryLogStatus = typeof Schema_String.Type;

export const CollaborationJobLogStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CollaborationJobLogStatus" }),
);

export type CollaborationJobLogStatus = typeof Schema_String.Type;

export const AnalyticsEngine = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AnalyticsEngine" }),
);

export type AnalyticsEngine = typeof Schema_String.Type;

export const AutoApprovedChangeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AutoApprovedChangeType" }),
);

export type AutoApprovedChangeType = typeof Schema_String.Type;

export const SupportedS3Region = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SupportedS3Region" }),
);

export type SupportedS3Region = typeof Schema_String.Type;

export const ConfiguredAudienceModelAssociation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      arn: Schema_String.check(Schema_isMaxCodePoints(256), schemaPattern_18),
      configuredAudienceModelArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_7,
      ),
      membershipId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      membershipArn: Schema_String.check(
        Schema_isMaxCodePoints(100),
        schemaPattern_17,
      ),
      collaborationId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      collaborationArn: Schema_String.check(
        Schema_isMaxCodePoints(100),
        schemaPattern_14,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_5,
      ),
      manageResourcePolicies: Schema_Boolean,
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_4),
        ),
      ),
      createTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updateTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }).annotate({ identifier: "ConfiguredAudienceModelAssociation" }),
  );

export type ConfiguredAudienceModelAssociation = {
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly configuredAudienceModelArn: typeof Schema_String.Type;
  readonly membershipId: typeof Schema_String.Type;
  readonly membershipArn: typeof Schema_String.Type;
  readonly collaborationId: typeof Schema_String.Type;
  readonly collaborationArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly manageResourcePolicies: typeof Schema_Boolean.Type;
  readonly description?: typeof Schema_String.Type;
  readonly createTime: typeof Schema_Number.Type;
  readonly updateTime: typeof Schema_Number.Type;
};

export const AnalysisMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AnalysisMethod" }),
);

export type AnalysisMethod = typeof Schema_String.Type;

export const SelectedAnalysisMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SelectedAnalysisMethod" }),
);

export type SelectedAnalysisMethod = typeof Schema_String.Type;

export const ConfiguredTableAnalysisRuleType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "ConfiguredTableAnalysisRuleType" }),
);

export type ConfiguredTableAnalysisRuleType = typeof Schema_String.Type;

export const ConfiguredTableAssociationAnalysisRuleType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "ConfiguredTableAssociationAnalysisRuleType",
    }),
  );

export type ConfiguredTableAssociationAnalysisRuleType =
  typeof Schema_String.Type;

export const IdMappingTableInputReferenceConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      inputReferenceArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_21,
      ),
      manageResourcePolicies: Schema_Boolean,
    }).annotate({ identifier: "IdMappingTableInputReferenceConfig" }),
  );

export type IdMappingTableInputReferenceConfig = {
  readonly inputReferenceArn: typeof Schema_String.Type;
  readonly manageResourcePolicies: typeof Schema_Boolean.Type;
};

export const IdNamespaceAssociationInputReferenceConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      inputReferenceArn: Schema_String.check(
        Schema_isMaxCodePoints(256),
        schemaPattern_23,
      ),
      manageResourcePolicies: Schema_Boolean,
    }).annotate({ identifier: "IdNamespaceAssociationInputReferenceConfig" }),
  );

export type IdNamespaceAssociationInputReferenceConfig = {
  readonly inputReferenceArn: typeof Schema_String.Type;
  readonly manageResourcePolicies: typeof Schema_Boolean.Type;
};

export const IdMappingConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    allowUseAsDimensionColumn: Schema_Boolean.annotate({ default: false }),
  }).annotate({ identifier: "IdMappingConfig" }),
);

export type IdMappingConfig = {
  readonly allowUseAsDimensionColumn: typeof Schema_Boolean.Type;
};

export const IntermediateTableAnalysisRuleType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "IntermediateTableAnalysisRuleType" }),
  );

export type IntermediateTableAnalysisRuleType = typeof Schema_String.Type;

export const MembershipQueryLogStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MembershipQueryLogStatus" }),
);

export type MembershipQueryLogStatus = typeof Schema_String.Type;

export const MembershipJobLogStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MembershipJobLogStatus" }),
);

export type MembershipJobLogStatus = typeof Schema_String.Type;

export const PrivacyBudgetTemplateAutoRefresh =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "PrivacyBudgetTemplateAutoRefresh" }),
  );

export type PrivacyBudgetTemplateAutoRefresh = typeof Schema_String.Type;

export const PrivacyBudgetType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PrivacyBudgetType" }),
);

export type PrivacyBudgetType = typeof Schema_String.Type;

export const CollaborationConfiguredAudienceModelAssociation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      arn: Schema_String.check(Schema_isMaxCodePoints(256), schemaPattern_18),
      collaborationId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      collaborationArn: Schema_String.check(
        Schema_isMaxCodePoints(100),
        schemaPattern_14,
      ),
      configuredAudienceModelArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_7,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_5,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_4),
        ),
      ),
      creatorAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_11,
      ),
      createTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updateTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }).annotate({
      identifier: "CollaborationConfiguredAudienceModelAssociation",
    }),
  );

export type CollaborationConfiguredAudienceModelAssociation = {
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly collaborationId: typeof Schema_String.Type;
  readonly collaborationArn: typeof Schema_String.Type;
  readonly configuredAudienceModelArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly creatorAccountId: typeof Schema_String.Type;
  readonly createTime: typeof Schema_Number.Type;
  readonly updateTime: typeof Schema_Number.Type;
};

export const AnalysisRuleType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AnalysisRuleType" }),
);

export type AnalysisRuleType = typeof Schema_String.Type;

export const AnalysisLogExportStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AnalysisLogExportStatus" }),
);

export type AnalysisLogExportStatus = typeof Schema_String.Type;

export const AnalysisTemplateSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(200),
      schemaPattern_2,
    ),
    createTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    id: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    name: Schema_String.check(Schema_isMaxCodePoints(128), schemaPattern_3),
    updateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    membershipArn: Schema_String.check(
      Schema_isMaxCodePoints(100),
      schemaPattern_17,
    ),
    membershipId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    collaborationArn: Schema_String.check(
      Schema_isMaxCodePoints(100),
      schemaPattern_14,
    ),
    collaborationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_4),
      ),
    ),
    isSyntheticData: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "AnalysisTemplateSummary" }),
);

export type AnalysisTemplateSummary = {
  readonly arn: typeof Schema_String.Type;
  readonly createTime: typeof Schema_Number.Type;
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly updateTime: typeof Schema_Number.Type;
  readonly membershipArn: typeof Schema_String.Type;
  readonly membershipId: typeof Schema_String.Type;
  readonly collaborationArn: typeof Schema_String.Type;
  readonly collaborationId: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly isSyntheticData?: typeof Schema_Boolean.Type;
};

export const CollaborationAnalysisTemplateSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(200),
        schemaPattern_2,
      ),
      createTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      id: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      name: Schema_String.check(Schema_isMaxCodePoints(128), schemaPattern_3),
      updateTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      collaborationArn: Schema_String.check(
        Schema_isMaxCodePoints(100),
        schemaPattern_14,
      ),
      collaborationId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      creatorAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_11,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_4),
        ),
      ),
      isSyntheticData: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }).annotate({ identifier: "CollaborationAnalysisTemplateSummary" }),
  );

export type CollaborationAnalysisTemplateSummary = {
  readonly arn: typeof Schema_String.Type;
  readonly createTime: typeof Schema_Number.Type;
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly updateTime: typeof Schema_Number.Type;
  readonly collaborationArn: typeof Schema_String.Type;
  readonly collaborationId: typeof Schema_String.Type;
  readonly creatorAccountId: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly isSyntheticData?: typeof Schema_Boolean.Type;
};

export const ChangeRequestStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChangeRequestStatus" }),
);

export type ChangeRequestStatus = typeof Schema_String.Type;

export const CollaborationConfiguredAudienceModelAssociationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_String.check(Schema_isMaxCodePoints(256), schemaPattern_18),
      createTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      id: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_5,
      ),
      updateTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      collaborationArn: Schema_String.check(
        Schema_isMaxCodePoints(100),
        schemaPattern_14,
      ),
      collaborationId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      creatorAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_11,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_4),
        ),
      ),
    }).annotate({
      identifier: "CollaborationConfiguredAudienceModelAssociationSummary",
    }),
  );

export type CollaborationConfiguredAudienceModelAssociationSummary = {
  readonly arn: typeof Schema_String.Type;
  readonly createTime: typeof Schema_Number.Type;
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly updateTime: typeof Schema_Number.Type;
  readonly collaborationArn: typeof Schema_String.Type;
  readonly collaborationId: typeof Schema_String.Type;
  readonly creatorAccountId: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
};

export const FilterableMemberStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FilterableMemberStatus" }),
);

export type FilterableMemberStatus = typeof Schema_String.Type;

export const ConfiguredAudienceModelAssociationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      membershipId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      membershipArn: Schema_String.check(
        Schema_isMaxCodePoints(100),
        schemaPattern_17,
      ),
      collaborationArn: Schema_String.check(
        Schema_isMaxCodePoints(100),
        schemaPattern_14,
      ),
      collaborationId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      createTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updateTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      id: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      arn: Schema_String.check(Schema_isMaxCodePoints(256), schemaPattern_18),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_5,
      ),
      configuredAudienceModelArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_7,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_4),
        ),
      ),
    }).annotate({ identifier: "ConfiguredAudienceModelAssociationSummary" }),
  );

export type ConfiguredAudienceModelAssociationSummary = {
  readonly membershipId: typeof Schema_String.Type;
  readonly membershipArn: typeof Schema_String.Type;
  readonly collaborationArn: typeof Schema_String.Type;
  readonly collaborationId: typeof Schema_String.Type;
  readonly createTime: typeof Schema_Number.Type;
  readonly updateTime: typeof Schema_Number.Type;
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly configuredAudienceModelArn: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
};

export const MembershipStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MembershipStatus" }),
);

export type MembershipStatus = typeof Schema_String.Type;

export const ProtectedJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProtectedJobStatus" }),
);

export type ProtectedJobStatus = typeof Schema_String.Type;

export const ProtectedQueryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProtectedQueryStatus" }),
);

export type ProtectedQueryStatus = typeof Schema_String.Type;

export const SchemaType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SchemaType" }),
);

export type SchemaType = typeof Schema_String.Type;

export const JobType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobType" }),
);

export type JobType = typeof Schema_String.Type;

export const ParameterMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1000),
    ),
  )
    .annotate({ format: "password" })
    .check(
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_16,
        ),
      ).annotate({
        identifier: "ParameterMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type ParameterMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const PopulateIntermediateTableAnalysisType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "PopulateIntermediateTableAnalysisType",
    }),
  );

export type PopulateIntermediateTableAnalysisType = typeof Schema_String.Type;

export const LogExportAnalysisType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LogExportAnalysisType" }),
);

export type LogExportAnalysisType = typeof Schema_String.Type;

export const ProtectedJobType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProtectedJobType" }),
);

export type ProtectedJobType = typeof Schema_String.Type;

export const ProtectedQueryType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProtectedQueryType" }),
);

export type ProtectedQueryType = typeof Schema_String.Type;

export const ChangeRequestAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChangeRequestAction" }),
);

export type ChangeRequestAction = typeof Schema_String.Type;

export const IntermediateTableColumn = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(Schema_isMaxCodePoints(128), schemaPattern_8),
    type: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_27,
    ),
  }).annotate({ identifier: "IntermediateTableColumn" }),
);

export type IntermediateTableColumn = {
  readonly name: typeof Schema_String.Type;
  readonly type: typeof Schema_String.Type;
};

export const TargetProtectedJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TargetProtectedJobStatus" }),
);

export type TargetProtectedJobStatus = typeof Schema_String.Type;

export const TargetProtectedQueryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TargetProtectedQueryStatus" }),
);

export type TargetProtectedQueryStatus = typeof Schema_String.Type;

export const Column = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(Schema_isMaxCodePoints(128), schemaPattern_8),
    type: Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_27),
  }).annotate({ identifier: "Column" }),
);

export type Column = {
  readonly name: typeof Schema_String.Type;
  readonly type: typeof Schema_String.Type;
};

export const ParameterType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ParameterType" }),
);

export type ParameterType = typeof Schema_String.Type;

export const ErrorMessageType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ErrorMessageType" }),
);

export type ErrorMessageType = typeof Schema_String.Type;

export const CustomMLMemberAbility = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CustomMLMemberAbility" }),
);

export type CustomMLMemberAbility = typeof Schema_String.Type;

export const QueryComputePaymentConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    isResponsible: Schema_Boolean,
  }).annotate({ identifier: "QueryComputePaymentConfig" }),
);

export type QueryComputePaymentConfig = {
  readonly isResponsible: typeof Schema_Boolean.Type;
};

export const JobComputePaymentConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    isResponsible: Schema_Boolean,
  }).annotate({ identifier: "JobComputePaymentConfig" }),
);

export type JobComputePaymentConfig = {
  readonly isResponsible: typeof Schema_Boolean.Type;
};

export const MemberStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MemberStatus" }),
);

export type MemberStatus = typeof Schema_String.Type;

export const ChangeSpecificationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChangeSpecificationType" }),
);

export type ChangeSpecificationType = typeof Schema_String.Type;

export const TableReferenceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TableReferenceType" }),
);

export type TableReferenceType = typeof Schema_String.Type;

export const PopulationAnalysisSqlParameters = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      queryString: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(500000)),
        ),
      ),
      analysisTemplateArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(200),
            schemaPattern_2,
          ),
        ),
      ),
    }).annotate({
      identifier: "PopulationAnalysisSqlParameters",
      format: "password",
    }),
);

export type PopulationAnalysisSqlParameters = {
  readonly queryString?: typeof Schema_String.Type;
  readonly analysisTemplateArn?: typeof Schema_String.Type;
};

export const IntermediateTableStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IntermediateTableStatus" }),
);

export type IntermediateTableStatus = typeof Schema_String.Type;

export const MembershipQueryComputePaymentConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      isResponsible: Schema_Boolean,
    }).annotate({ identifier: "MembershipQueryComputePaymentConfig" }),
  );

export type MembershipQueryComputePaymentConfig = {
  readonly isResponsible: typeof Schema_Boolean.Type;
};

export const MembershipJobComputePaymentConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      isResponsible: Schema_Boolean,
    }).annotate({ identifier: "MembershipJobComputePaymentConfig" }),
  );

export type MembershipJobComputePaymentConfig = {
  readonly isResponsible: typeof Schema_Boolean.Type;
};

export const DifferentialPrivacyTemplateParametersInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      epsilon: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
      usersNoisePerQuery: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(10).annotate({
          expected: "a value greater than or equal to 10",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    }).annotate({ identifier: "DifferentialPrivacyTemplateParametersInput" }),
  );

export type DifferentialPrivacyTemplateParametersInput = {
  readonly epsilon: typeof Schema_Number.Type;
  readonly usersNoisePerQuery: typeof Schema_Number.Type;
};

export const AnalysisLogExportError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    code: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "AnalysisLogExportError" }),
);

export type AnalysisLogExportError = {
  readonly code: typeof Schema_String.Type;
  readonly message: typeof Schema_String.Type;
};

export const ProtectedJobError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    code: Schema_String,
  }).annotate({ identifier: "ProtectedJobError" }),
);

export type ProtectedJobError = {
  readonly message: typeof Schema_String.Type;
  readonly code: typeof Schema_String.Type;
};

export const ProtectedQueryError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    code: Schema_String,
  }).annotate({ identifier: "ProtectedQueryError" }),
);

export type ProtectedQueryError = {
  readonly message: typeof Schema_String.Type;
  readonly code: typeof Schema_String.Type;
};

export const IntermediateTableVersionStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "IntermediateTableVersionStatus" }),
);

export type IntermediateTableVersionStatus = typeof Schema_String.Type;

export const IntermediateTableOutputConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      arn: Schema_String.check(Schema_isMaxCodePoints(256), schemaPattern_25),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_5,
      ),
    }).annotate({ identifier: "IntermediateTableOutputConfiguration" }),
  );

export type IntermediateTableOutputConfiguration = {
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
};

export const DifferentialPrivacyPreviewParametersInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      epsilon: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
      usersNoisePerQuery: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(10).annotate({
          expected: "a value greater than or equal to 10",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    }).annotate({ identifier: "DifferentialPrivacyPreviewParametersInput" }),
  );

export type DifferentialPrivacyPreviewParametersInput = {
  readonly epsilon: typeof Schema_Number.Type;
  readonly usersNoisePerQuery: typeof Schema_Number.Type;
};

export const JobParameterMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1000),
    ),
  )
    .annotate({ format: "password" })
    .check(
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_16,
        ),
      ).annotate({
        identifier: "JobParameterMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type JobParameterMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const DifferentialPrivacyTemplateUpdateParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      epsilon: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(20).annotate({
              expected: "a value less than or equal to 20",
            }),
          ),
        ),
      ),
      usersNoisePerQuery: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(10).annotate({
              expected: "a value greater than or equal to 10",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "DifferentialPrivacyTemplateUpdateParameters" }),
  );

export type DifferentialPrivacyTemplateUpdateParameters = {
  readonly epsilon?: typeof Schema_Number.Type;
  readonly usersNoisePerQuery?: typeof Schema_Number.Type;
};

export const AnalysisTemplateValidationType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "AnalysisTemplateValidationType" }),
);

export type AnalysisTemplateValidationType = typeof Schema_String.Type;

export const AnalysisTemplateValidationStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "AnalysisTemplateValidationStatus" }),
  );

export type AnalysisTemplateValidationStatus = typeof Schema_String.Type;

export const AnalysisTemplateValidationStatusReason =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      message: Schema_String,
    }).annotate({ identifier: "AnalysisTemplateValidationStatusReason" }),
  );

export type AnalysisTemplateValidationStatusReason = {
  readonly message: typeof Schema_String.Type;
};

export const SchemaStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SchemaStatus" }),
);

export type SchemaStatus = typeof Schema_String.Type;

export const SchemaConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SchemaConfiguration" }),
);

export type SchemaConfiguration = typeof Schema_String.Type;

export const AnalysisType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AnalysisType" }),
);

export type AnalysisType = typeof Schema_String.Type;

export const IntermediateTableSchemaTypeProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      intermediateTableId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
    }).annotate({ identifier: "IntermediateTableSchemaTypeProperties" }),
  );

export type IntermediateTableSchemaTypeProperties = {
  readonly intermediateTableId: typeof Schema_String.Type;
};

export const ConfiguredTableAssociationSchemaTypeProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      configuredTableAssociationId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
    }).annotate({
      identifier: "ConfiguredTableAssociationSchemaTypeProperties",
    }),
  );

export type ConfiguredTableAssociationSchemaTypeProperties = {
  readonly configuredTableAssociationId: typeof Schema_String.Type;
};

export const ModelTrainingPaymentConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    isResponsible: Schema_Boolean,
  }).annotate({ identifier: "ModelTrainingPaymentConfig" }),
);

export type ModelTrainingPaymentConfig = {
  readonly isResponsible: typeof Schema_Boolean.Type;
};

export const ModelInferencePaymentConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      isResponsible: Schema_Boolean,
    }).annotate({ identifier: "ModelInferencePaymentConfig" }),
);

export type ModelInferencePaymentConfig = {
  readonly isResponsible: typeof Schema_Boolean.Type;
};

export const SyntheticDataGenerationPaymentConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      isResponsible: Schema_Boolean,
    }).annotate({ identifier: "SyntheticDataGenerationPaymentConfig" }),
  );

export type SyntheticDataGenerationPaymentConfig = {
  readonly isResponsible: typeof Schema_Boolean.Type;
};

export const ChangeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChangeType" }),
);

export type ChangeType = typeof Schema_String.Type;

export const CommercialRegion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CommercialRegion" }),
);

export type CommercialRegion = typeof Schema_String.Type;

export const ChildResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChildResourceType" }),
);

export type ChildResourceType = typeof Schema_String.Type;

export const ResourceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceStatus" }),
);

export type ResourceStatus = typeof Schema_String.Type;

export const ConfiguredTableAssociationAnalysisRuleList =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      allowedResultReceivers: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(12),
              Schema_isMaxCodePoints(12),
              schemaPattern_11,
            ),
          ),
        ),
      ),
      allowedAdditionalAnalyses: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(Schema_isMaxCodePoints(256), schemaPattern_39),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(25)),
        ),
      ),
    }).annotate({ identifier: "ConfiguredTableAssociationAnalysisRuleList" }),
  );

export type ConfiguredTableAssociationAnalysisRuleList = {
  readonly allowedResultReceivers?: ReadonlyArray<typeof Schema_String.Type>;
  readonly allowedAdditionalAnalyses?: ReadonlyArray<typeof Schema_String.Type>;
};

export const ConfiguredTableAssociationAnalysisRuleAggregation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      allowedResultReceivers: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(12),
              Schema_isMaxCodePoints(12),
              schemaPattern_11,
            ),
          ),
        ),
      ),
      allowedAdditionalAnalyses: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(Schema_isMaxCodePoints(256), schemaPattern_39),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(25)),
        ),
      ),
    }).annotate({
      identifier: "ConfiguredTableAssociationAnalysisRuleAggregation",
    }),
  );

export type ConfiguredTableAssociationAnalysisRuleAggregation = {
  readonly allowedResultReceivers?: ReadonlyArray<typeof Schema_String.Type>;
  readonly allowedAdditionalAnalyses?: ReadonlyArray<typeof Schema_String.Type>;
};

export const ConfiguredTableAssociationAnalysisRuleCustom =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      allowedResultReceivers: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(12),
              Schema_isMaxCodePoints(12),
              schemaPattern_11,
            ),
          ),
        ),
      ),
      allowedAdditionalAnalyses: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(Schema_isMaxCodePoints(256), schemaPattern_39),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(25)),
        ),
      ),
    }).annotate({ identifier: "ConfiguredTableAssociationAnalysisRuleCustom" }),
  );

export type ConfiguredTableAssociationAnalysisRuleCustom = {
  readonly allowedResultReceivers?: ReadonlyArray<typeof Schema_String.Type>;
  readonly allowedAdditionalAnalyses?: ReadonlyArray<typeof Schema_String.Type>;
};

export const IdNamespaceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IdNamespaceType" }),
);

export type IdNamespaceType = typeof Schema_String.Type;

export const BaseTableDependencyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BaseTableDependencyType" }),
);

export type BaseTableDependencyType = typeof Schema_String.Type;

export const BaseTableParentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BaseTableParentType" }),
);

export type BaseTableParentType = typeof Schema_String.Type;

export const MembershipModelTrainingPaymentConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      isResponsible: Schema_Boolean,
    }).annotate({ identifier: "MembershipModelTrainingPaymentConfig" }),
  );

export type MembershipModelTrainingPaymentConfig = {
  readonly isResponsible: typeof Schema_Boolean.Type;
};

export const MembershipModelInferencePaymentConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      isResponsible: Schema_Boolean,
    }).annotate({ identifier: "MembershipModelInferencePaymentConfig" }),
  );

export type MembershipModelInferencePaymentConfig = {
  readonly isResponsible: typeof Schema_Boolean.Type;
};

export const MembershipSyntheticDataGenerationPaymentConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      isResponsible: Schema_Boolean,
    }).annotate({
      identifier: "MembershipSyntheticDataGenerationPaymentConfig",
    }),
  );

export type MembershipSyntheticDataGenerationPaymentConfig = {
  readonly isResponsible: typeof Schema_Boolean.Type;
};

export const DifferentialPrivacyTemplateParametersOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      epsilon: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
      usersNoisePerQuery: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(10).annotate({
          expected: "a value greater than or equal to 10",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    }).annotate({ identifier: "DifferentialPrivacyTemplateParametersOutput" }),
  );

export type DifferentialPrivacyTemplateParametersOutput = {
  readonly epsilon: typeof Schema_Number.Type;
  readonly usersNoisePerQuery: typeof Schema_Number.Type;
};

export const BilledJobResourceUtilization = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      units: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }).annotate({ identifier: "BilledJobResourceUtilization" }),
);

export type BilledJobResourceUtilization = {
  readonly units: typeof Schema_Number.Type;
};

export const BilledResourceUtilization = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    units: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "BilledResourceUtilization" }),
);

export type BilledResourceUtilization = {
  readonly units: typeof Schema_Number.Type;
};

export const ProtectedJobAnalysisType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProtectedJobAnalysisType" }),
);

export type ProtectedJobAnalysisType = typeof Schema_String.Type;

export const WorkerComputeType: Schema_Codec<WorkerComputeType> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "WorkerComputeType" }),
  );

export type WorkerComputeType = typeof Schema_String.Type;

export const AnalysisLogExportS3OutputConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      bucket: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern_40,
      ),
      keyPrefix: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(512),
            schemaPattern_41,
          ),
        ),
      ),
    }).annotate({ identifier: "AnalysisLogExportS3OutputConfiguration" }),
  );

export type AnalysisLogExportS3OutputConfiguration = {
  readonly bucket: typeof Schema_String.Type;
  readonly keyPrefix?: typeof Schema_String.Type;
};

export const ProtectedJobMemberOutputConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_11,
      ),
    }).annotate({ identifier: "ProtectedJobMemberOutputConfigurationInput" }),
  );

export type ProtectedJobMemberOutputConfigurationInput = {
  readonly accountId: typeof Schema_String.Type;
};

export const ProtectedJobWorkerComputeType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ProtectedJobWorkerComputeType" }),
);

export type ProtectedJobWorkerComputeType = typeof Schema_String.Type;

export const ProtectedQueryMemberOutputConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_11,
      ),
    }).annotate({ identifier: "ProtectedQueryMemberOutputConfiguration" }),
  );

export type ProtectedQueryMemberOutputConfiguration = {
  readonly accountId: typeof Schema_String.Type;
};

export const Hash = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sha256: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Hash" }),
);

export type Hash = {
  readonly sha256?: typeof Schema_String.Type;
};

export const SchemaStatusReasonCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SchemaStatusReasonCode" }),
);

export type SchemaStatusReasonCode = typeof Schema_String.Type;

export const S3Location = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucket: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
      schemaPattern_40,
    ),
    key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_42,
    ),
  }).annotate({ identifier: "S3Location" }),
);

export type S3Location = {
  readonly bucket: typeof Schema_String.Type;
  readonly key: typeof Schema_String.Type;
};

export const ApprovalStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApprovalStatus" }),
);

export type ApprovalStatus = typeof Schema_String.Type;

export const SnowflakeTableSchemaV1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    columnName: Schema_String.check(
      Schema_isMaxCodePoints(128),
      schemaPattern_8,
    ),
    columnType: Schema_String.check(
      Schema_isMaxCodePoints(255),
      schemaPattern_27,
    ),
  }).annotate({ identifier: "SnowflakeTableSchemaV1" }),
);

export type SnowflakeTableSchemaV1 = {
  readonly columnName: typeof Schema_String.Type;
  readonly columnType: typeof Schema_String.Type;
};

export const DatabricksDeltaSharingConnection =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      deltaShareEndpoint: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(1024),
        schemaPattern_44,
      ),
      shareName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_36,
      ),
    }).annotate({ identifier: "DatabricksDeltaSharingConnection" }),
  );

export type DatabricksDeltaSharingConnection = {
  readonly deltaShareEndpoint: typeof Schema_String.Type;
  readonly shareName: typeof Schema_String.Type;
};

export const JoinOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JoinOperator" }),
);

export type JoinOperator = typeof Schema_String.Type;

export const AdditionalAnalyses = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AdditionalAnalyses" }),
);

export type AdditionalAnalyses = typeof Schema_String.Type;

export const JoinRequiredOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JoinRequiredOption" }),
);

export type JoinRequiredOption = typeof Schema_String.Type;

export const ScalarFunctions = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScalarFunctions" }),
);

export type ScalarFunctions = typeof Schema_String.Type;

export const ComparisonControls = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    allowedLiteralComparisonColumns: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(127),
        schemaPattern_8,
      ),
    ),
    allowedColumnComparisonColumns: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(127),
        schemaPattern_8,
      ),
    ),
  }).annotate({ identifier: "ComparisonControls" }),
);

export type ComparisonControls = {
  readonly allowedLiteralComparisonColumns: ReadonlyArray<
    typeof Schema_String.Type
  >;
  readonly allowedColumnComparisonColumns: ReadonlyArray<
    typeof Schema_String.Type
  >;
};

export const ResultFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResultFormat" }),
);

export type ResultFormat = typeof Schema_String.Type;

export const AccessBudgetType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AccessBudgetType" }),
);

export type AccessBudgetType = typeof Schema_String.Type;

export const AutoRefreshMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AutoRefreshMode" }),
);

export type AutoRefreshMode = typeof Schema_String.Type;

export const ProtectedJobS3OutputConfigurationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      bucket: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern_40,
      ),
      keyPrefix: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(512),
            schemaPattern_41,
          ),
        ),
      ),
    }).annotate({ identifier: "ProtectedJobS3OutputConfigurationOutput" }),
  );

export type ProtectedJobS3OutputConfigurationOutput = {
  readonly bucket: typeof Schema_String.Type;
  readonly keyPrefix?: typeof Schema_String.Type;
};

export const ProtectedJobMemberOutputConfigurationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_11,
      ),
    }).annotate({ identifier: "ProtectedJobMemberOutputConfigurationOutput" }),
  );

export type ProtectedJobMemberOutputConfigurationOutput = {
  readonly accountId: typeof Schema_String.Type;
};

export const ProtectedJobS3Output = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    location: Schema_String,
  }).annotate({ identifier: "ProtectedJobS3Output" }),
);

export type ProtectedJobS3Output = {
  readonly location: typeof Schema_String.Type;
};

export const ProtectedJobSingleMemberOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      accountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_11,
      ),
    }).annotate({ identifier: "ProtectedJobSingleMemberOutput" }),
);

export type ProtectedJobSingleMemberOutput = {
  readonly accountId: typeof Schema_String.Type;
};

export const ProtectedQueryS3Output = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    location: Schema_String,
  }).annotate({ identifier: "ProtectedQueryS3Output" }),
);

export type ProtectedQueryS3Output = {
  readonly location: typeof Schema_String.Type;
};

export const ProtectedQuerySingleMemberOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_11,
      ),
    }).annotate({ identifier: "ProtectedQuerySingleMemberOutput" }),
  );

export type ProtectedQuerySingleMemberOutput = {
  readonly accountId: typeof Schema_String.Type;
};

export const DifferentialPrivacyAggregationType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "DifferentialPrivacyAggregationType",
    }),
  );

export type DifferentialPrivacyAggregationType = typeof Schema_String.Type;

export const ProtectedJobDirectAnalysisConfigurationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      receiverAccountIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(12),
              Schema_isMaxCodePoints(12),
              schemaPattern_11,
            ),
          ),
        ),
      ),
    }).annotate({
      identifier: "ProtectedJobDirectAnalysisConfigurationDetails",
    }),
  );

export type ProtectedJobDirectAnalysisConfigurationDetails = {
  readonly receiverAccountIds?: ReadonlyArray<typeof Schema_String.Type>;
};

export const DirectAnalysisConfigurationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      receiverAccountIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(12),
              Schema_isMaxCodePoints(12),
              schemaPattern_11,
            ),
          ),
        ),
      ),
    }).annotate({ identifier: "DirectAnalysisConfigurationDetails" }),
  );

export type DirectAnalysisConfigurationDetails = {
  readonly receiverAccountIds?: ReadonlyArray<typeof Schema_String.Type>;
};

export const SparkProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(500)),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(200)),
    ).annotate({
      identifier: "SparkProperties",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type SparkProperties = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const SyntheticDataColumnType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SyntheticDataColumnType" }),
);

export type SyntheticDataColumnType = typeof Schema_String.Type;

export const AggregateFunctionName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AggregateFunctionName" }),
);

export type AggregateFunctionName = typeof Schema_String.Type;

export const AggregationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AggregationType" }),
);

export type AggregationType = typeof Schema_String.Type;

export const DifferentialPrivacyColumn = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(Schema_isMaxCodePoints(128), schemaPattern_8),
  }).annotate({ identifier: "DifferentialPrivacyColumn" }),
);

export type DifferentialPrivacyColumn = {
  readonly name: typeof Schema_String.Type;
};

export const AggregationThresholdType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AggregationThresholdType" }),
);

export type AggregationThresholdType = typeof Schema_String.Type;

export const OutputColumnThreshold = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    outputColumnName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(127),
      schemaPattern_8,
    ),
    minimumIdentityCount: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(100000).annotate({
        expected: "a value less than or equal to 100000",
      }),
    ),
  }).annotate({ identifier: "OutputColumnThreshold" }),
);

export type OutputColumnThreshold = {
  readonly outputColumnName: typeof Schema_String.Type;
  readonly minimumIdentityCount: typeof Schema_Number.Type;
};

export const AllowedAggregateExpressionType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "AllowedAggregateExpressionType" }),
);

export type AllowedAggregateExpressionType = typeof Schema_String.Type;

export const QueryConstraintRequireOverlap = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      columns: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(127),
              schemaPattern_8,
            ),
          ),
        ),
      ),
    }).annotate({ identifier: "QueryConstraintRequireOverlap" }),
);

export type QueryConstraintRequireOverlap = {
  readonly columns?: ReadonlyArray<typeof Schema_String.Type>;
};

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    reason: Schema_optionalKey(
      optionalRestJsonMember(AccessDeniedExceptionReason),
    ),
  }),
);

export type AccessDeniedException = {
  readonly message?: typeof Schema_String.Type;
  readonly reason?: AccessDeniedExceptionReason;
};

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    resourceId: Schema_String,
    resourceType: ResourceType,
  }),
);

export type ResourceNotFoundException = {
  readonly message: typeof Schema_String.Type;
  readonly resourceId: typeof Schema_String.Type;
  readonly resourceType: ResourceType;
};

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    reason: Schema_optionalKey(
      optionalRestJsonMember(ValidationExceptionReason),
    ),
    fieldList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = {
  readonly message?: typeof Schema_String.Type;
  readonly reason?: ValidationExceptionReason;
  readonly fieldList?: ReadonlyArray<ValidationExceptionField>;
};

export const CreateConfiguredAudienceModelAssociationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      configuredAudienceModelArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_7,
      ),
      configuredAudienceModelAssociationName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_5,
      ),
      manageResourcePolicies: Schema_Boolean,
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_4),
        ),
      ),
    }),
  );

export type CreateConfiguredAudienceModelAssociationInput = {
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly configuredAudienceModelArn: typeof Schema_String.Type;
  readonly configuredAudienceModelAssociationName: typeof Schema_String.Type;
  readonly manageResourcePolicies: typeof Schema_Boolean.Type;
  readonly tags?: TagMap;
  readonly description?: typeof Schema_String.Type;
};

export const CreateConfiguredTableAssociationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_String.check(Schema_isMaxCodePoints(128), schemaPattern_3),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_4),
        ),
      ),
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      configuredTableIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      roleArn: Schema_String.check(
        Schema_isMinCodePoints(32),
        Schema_isMaxCodePoints(512),
        schemaPattern_9,
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateConfiguredTableAssociationInput = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly configuredTableIdentifier: typeof Schema_String.Type;
  readonly roleArn: typeof Schema_String.Type;
  readonly tags?: TagMap;
};

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: TagMap,
    }),
  );

export type ListTagsForResourceResponseContent = {
  readonly tags: TagMap;
};

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMaxCodePoints(100),
      schemaPattern_13,
    ),
    tags: TagMap,
  }),
);

export type TagResourceInput = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tags: TagMap;
};

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    resourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    resourceType: Schema_optionalKey(optionalRestJsonMember(ResourceType)),
    reason: Schema_optionalKey(optionalRestJsonMember(ConflictExceptionReason)),
  }),
);

export type ConflictException = {
  readonly message?: typeof Schema_String.Type;
  readonly resourceId?: typeof Schema_String.Type;
  readonly resourceType?: ResourceType;
  readonly reason?: ConflictExceptionReason;
};

export const UpdateCollaborationInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    collaborationIdentifier: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_5,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(255),
          schemaPattern_6,
        ),
      ),
    ),
    analyticsEngine: Schema_optionalKey(
      optionalRestJsonMember(AnalyticsEngine),
    ),
  }),
);

export type UpdateCollaborationInput = {
  readonly collaborationIdentifier: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly analyticsEngine?: AnalyticsEngine;
};

export const CollaborationChangeSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      autoApprovedChangeTypes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(AutoApprovedChangeType).check(
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "CollaborationChangeSpecification" }),
  );

export type CollaborationChangeSpecification = {
  readonly autoApprovedChangeTypes?: ReadonlyArray<AutoApprovedChangeType>;
};

export const CreateConfiguredAudienceModelAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      configuredAudienceModelAssociation: ConfiguredAudienceModelAssociation,
    }),
  );

export type CreateConfiguredAudienceModelAssociationResponseContent = {
  readonly configuredAudienceModelAssociation: ConfiguredAudienceModelAssociation;
};

export const GetConfiguredAudienceModelAssociationResponseContent =
  CreateConfiguredAudienceModelAssociationResponseContent;

export type GetConfiguredAudienceModelAssociationResponseContent = {
  readonly configuredAudienceModelAssociation: ConfiguredAudienceModelAssociation;
};

export const UpdateConfiguredAudienceModelAssociationResponseContent =
  CreateConfiguredAudienceModelAssociationResponseContent;

export type UpdateConfiguredAudienceModelAssociationResponseContent = {
  readonly configuredAudienceModelAssociation: ConfiguredAudienceModelAssociation;
};

export const DeleteConfiguredTableAnalysisRuleInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      configuredTableIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      analysisRuleType: ConfiguredTableAnalysisRuleType,
    }),
  );

export type DeleteConfiguredTableAnalysisRuleInput = {
  readonly configuredTableIdentifier: typeof Schema_String.Type;
  readonly analysisRuleType: ConfiguredTableAnalysisRuleType;
};

export const GetConfiguredTableAnalysisRuleInput =
  DeleteConfiguredTableAnalysisRuleInput;

export type GetConfiguredTableAnalysisRuleInput = {
  readonly configuredTableIdentifier: typeof Schema_String.Type;
  readonly analysisRuleType: ConfiguredTableAnalysisRuleType;
};

export const DeleteConfiguredTableAssociationAnalysisRuleInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      configuredTableAssociationIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      analysisRuleType: ConfiguredTableAssociationAnalysisRuleType,
    }),
  );

export type DeleteConfiguredTableAssociationAnalysisRuleInput = {
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly configuredTableAssociationIdentifier: typeof Schema_String.Type;
  readonly analysisRuleType: ConfiguredTableAssociationAnalysisRuleType;
};

export const GetConfiguredTableAssociationAnalysisRuleInput =
  DeleteConfiguredTableAssociationAnalysisRuleInput;

export type GetConfiguredTableAssociationAnalysisRuleInput = {
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly configuredTableAssociationIdentifier: typeof Schema_String.Type;
  readonly analysisRuleType: ConfiguredTableAssociationAnalysisRuleType;
};

export const ConfiguredTableAssociationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      configuredTableId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      membershipId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      membershipArn: Schema_String.check(
        Schema_isMaxCodePoints(100),
        schemaPattern_17,
      ),
      name: Schema_String.check(Schema_isMaxCodePoints(128), schemaPattern_3),
      createTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updateTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      id: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      arn: Schema_String.check(Schema_isMaxCodePoints(100), schemaPattern_20),
      analysisRuleTypes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ConfiguredTableAssociationAnalysisRuleType),
        ),
      ),
    }).annotate({ identifier: "ConfiguredTableAssociationSummary" }),
  );

export type ConfiguredTableAssociationSummary = {
  readonly configuredTableId: typeof Schema_String.Type;
  readonly membershipId: typeof Schema_String.Type;
  readonly membershipArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly createTime: typeof Schema_Number.Type;
  readonly updateTime: typeof Schema_Number.Type;
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly analysisRuleTypes?: ReadonlyArray<ConfiguredTableAssociationAnalysisRuleType>;
};

export const CreateIdMappingTableInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    membershipIdentifier: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    name: Schema_String.check(Schema_isMaxCodePoints(128), schemaPattern_3),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_4),
      ),
    ),
    inputReferenceConfig: IdMappingTableInputReferenceConfig,
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    kmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_10,
        ),
      ),
    ),
  }),
);

export type CreateIdMappingTableInput = {
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly inputReferenceConfig: IdMappingTableInputReferenceConfig;
  readonly tags?: TagMap;
  readonly kmsKeyArn?: typeof Schema_String.Type;
};

export const IdMappingTableSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    collaborationArn: Schema_String.check(
      Schema_isMaxCodePoints(100),
      schemaPattern_14,
    ),
    collaborationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    membershipId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    membershipArn: Schema_String.check(
      Schema_isMaxCodePoints(100),
      schemaPattern_17,
    ),
    createTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    id: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    arn: Schema_String.check(Schema_isMaxCodePoints(200), schemaPattern_22),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_4),
      ),
    ),
    inputReferenceConfig: IdMappingTableInputReferenceConfig,
    name: Schema_String.check(Schema_isMaxCodePoints(128), schemaPattern_3),
  }).annotate({ identifier: "IdMappingTableSummary" }),
);

export type IdMappingTableSummary = {
  readonly collaborationArn: typeof Schema_String.Type;
  readonly collaborationId: typeof Schema_String.Type;
  readonly membershipId: typeof Schema_String.Type;
  readonly membershipArn: typeof Schema_String.Type;
  readonly createTime: typeof Schema_Number.Type;
  readonly updateTime: typeof Schema_Number.Type;
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly inputReferenceConfig: IdMappingTableInputReferenceConfig;
  readonly name: typeof Schema_String.Type;
};

export const CreateIdNamespaceAssociationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      inputReferenceConfig: IdNamespaceAssociationInputReferenceConfig,
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_5,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_4),
        ),
      ),
      idMappingConfig: Schema_optionalKey(
        optionalRestJsonMember(IdMappingConfig),
      ),
    }),
  );

export type CreateIdNamespaceAssociationInput = {
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly inputReferenceConfig: IdNamespaceAssociationInputReferenceConfig;
  readonly tags?: TagMap;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly idMappingConfig?: IdMappingConfig;
};

export const UpdateIdNamespaceAssociationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      idNamespaceAssociationIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_5,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_4),
        ),
      ),
      idMappingConfig: Schema_optionalKey(
        optionalRestJsonMember(IdMappingConfig),
      ),
    }),
  );

export type UpdateIdNamespaceAssociationInput = {
  readonly idNamespaceAssociationIdentifier: typeof Schema_String.Type;
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly idMappingConfig?: IdMappingConfig;
};

export const DeleteIntermediateTableAnalysisRuleInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      intermediateTableIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      analysisRuleType: IntermediateTableAnalysisRuleType,
    }),
  );

export type DeleteIntermediateTableAnalysisRuleInput = {
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly intermediateTableIdentifier: typeof Schema_String.Type;
  readonly analysisRuleType: IntermediateTableAnalysisRuleType;
};

export const GetIntermediateTableAnalysisRuleInput =
  DeleteIntermediateTableAnalysisRuleInput;

export type GetIntermediateTableAnalysisRuleInput = {
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly intermediateTableIdentifier: typeof Schema_String.Type;
  readonly analysisRuleType: IntermediateTableAnalysisRuleType;
};

export const ListCollaborationPrivacyBudgetsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      collaborationIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      privacyBudgetType: PrivacyBudgetType,
      maxResults: Schema_optionalKey(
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
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(10240)),
        ),
      ),
      accessBudgetResourceArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(200), schemaPattern_12),
        ),
      ),
    }),
  );

export type ListCollaborationPrivacyBudgetsInput = {
  readonly collaborationIdentifier: typeof Schema_String.Type;
  readonly privacyBudgetType: PrivacyBudgetType;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly accessBudgetResourceArn?: typeof Schema_String.Type;
};

export const ListPrivacyBudgetsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    membershipIdentifier: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    privacyBudgetType: PrivacyBudgetType,
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(10240)),
      ),
    ),
    maxResults: Schema_optionalKey(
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
    accessBudgetResourceArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(200), schemaPattern_12),
      ),
    ),
  }),
);

export type ListPrivacyBudgetsInput = {
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly privacyBudgetType: PrivacyBudgetType;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly accessBudgetResourceArn?: typeof Schema_String.Type;
};

export const CollaborationPrivacyBudgetTemplateSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      arn: Schema_String.check(Schema_isMaxCodePoints(100), schemaPattern_26),
      collaborationId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      collaborationArn: Schema_String.check(
        Schema_isMaxCodePoints(100),
        schemaPattern_14,
      ),
      creatorAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_11,
      ),
      privacyBudgetType: PrivacyBudgetType,
      createTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updateTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }).annotate({ identifier: "CollaborationPrivacyBudgetTemplateSummary" }),
  );

export type CollaborationPrivacyBudgetTemplateSummary = {
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly collaborationId: typeof Schema_String.Type;
  readonly collaborationArn: typeof Schema_String.Type;
  readonly creatorAccountId: typeof Schema_String.Type;
  readonly privacyBudgetType: PrivacyBudgetType;
  readonly createTime: typeof Schema_Number.Type;
  readonly updateTime: typeof Schema_Number.Type;
};

export const PrivacyBudgetTemplateSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      arn: Schema_String.check(Schema_isMaxCodePoints(100), schemaPattern_26),
      membershipId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      membershipArn: Schema_String.check(
        Schema_isMaxCodePoints(100),
        schemaPattern_17,
      ),
      collaborationId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      collaborationArn: Schema_String.check(
        Schema_isMaxCodePoints(100),
        schemaPattern_14,
      ),
      privacyBudgetType: PrivacyBudgetType,
      createTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updateTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }).annotate({ identifier: "PrivacyBudgetTemplateSummary" }),
);

export type PrivacyBudgetTemplateSummary = {
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly membershipId: typeof Schema_String.Type;
  readonly membershipArn: typeof Schema_String.Type;
  readonly collaborationId: typeof Schema_String.Type;
  readonly collaborationArn: typeof Schema_String.Type;
  readonly privacyBudgetType: PrivacyBudgetType;
  readonly createTime: typeof Schema_Number.Type;
  readonly updateTime: typeof Schema_Number.Type;
};

export const GetCollaborationConfiguredAudienceModelAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      collaborationConfiguredAudienceModelAssociation:
        CollaborationConfiguredAudienceModelAssociation,
    }),
  );

export type GetCollaborationConfiguredAudienceModelAssociationResponseContent =
  {
    readonly collaborationConfiguredAudienceModelAssociation: CollaborationConfiguredAudienceModelAssociation;
  };

export const GetSchemaAnalysisRuleInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    collaborationIdentifier: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    name: Schema_String.check(Schema_isMaxCodePoints(128), schemaPattern_3),
    type: AnalysisRuleType,
  }),
);

export type GetSchemaAnalysisRuleInput = {
  readonly collaborationIdentifier: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly type: AnalysisRuleType;
};

export const SchemaAnalysisRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(Schema_isMaxCodePoints(128), schemaPattern_3),
    type: AnalysisRuleType,
  }).annotate({ identifier: "SchemaAnalysisRuleRequest" }),
);

export type SchemaAnalysisRuleRequest = {
  readonly name: typeof Schema_String.Type;
  readonly type: AnalysisRuleType;
};

export const BatchGetSchemaAnalysisRuleError = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_String.check(Schema_isMaxCodePoints(128), schemaPattern_3),
      type: AnalysisRuleType,
      code: Schema_String,
      message: Schema_String,
    }).annotate({ identifier: "BatchGetSchemaAnalysisRuleError" }),
);

export type BatchGetSchemaAnalysisRuleError = {
  readonly name: typeof Schema_String.Type;
  readonly type: AnalysisRuleType;
  readonly code: typeof Schema_String.Type;
  readonly message: typeof Schema_String.Type;
};

export const ListAnalysisLogExportsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      analysisIdentifier: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      status: Schema_optionalKey(
        optionalRestJsonMember(AnalysisLogExportStatus),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(10240)),
        ),
      ),
      maxResults: Schema_optionalKey(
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

export type ListAnalysisLogExportsInput = {
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly analysisIdentifier?: typeof Schema_String.Type;
  readonly status?: AnalysisLogExportStatus;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListAnalysisTemplatesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(10240)),
        ),
      ),
      analysisTemplateSummaries: Schema_Array(AnalysisTemplateSummary),
    }),
  );

export type ListAnalysisTemplatesResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly analysisTemplateSummaries: ReadonlyArray<AnalysisTemplateSummary>;
};

export const ListCollaborationAnalysisTemplatesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(10240)),
        ),
      ),
      collaborationAnalysisTemplateSummaries: Schema_Array(
        CollaborationAnalysisTemplateSummary,
      ),
    }),
  );

export type ListCollaborationAnalysisTemplatesResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly collaborationAnalysisTemplateSummaries: ReadonlyArray<CollaborationAnalysisTemplateSummary>;
};

export const ListCollaborationChangeRequestsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      collaborationIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      status: Schema_optionalKey(optionalRestJsonMember(ChangeRequestStatus)),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(10240)),
        ),
      ),
      maxResults: Schema_optionalKey(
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

export type ListCollaborationChangeRequestsInput = {
  readonly collaborationIdentifier: typeof Schema_String.Type;
  readonly status?: ChangeRequestStatus;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListCollaborationConfiguredAudienceModelAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      collaborationConfiguredAudienceModelAssociationSummaries: Schema_Array(
        CollaborationConfiguredAudienceModelAssociationSummary,
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(10240)),
        ),
      ),
    }),
  );

export type ListCollaborationConfiguredAudienceModelAssociationsResponseContent =
  {
    readonly collaborationConfiguredAudienceModelAssociationSummaries: ReadonlyArray<CollaborationConfiguredAudienceModelAssociationSummary>;
    readonly nextToken?: typeof Schema_String.Type;
  };

export const ListCollaborationsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(10240)),
      ),
    ),
    maxResults: Schema_optionalKey(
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
    memberStatus: Schema_optionalKey(
      optionalRestJsonMember(FilterableMemberStatus),
    ),
  }),
);

export type ListCollaborationsInput = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly memberStatus?: FilterableMemberStatus;
};

export const ListConfiguredAudienceModelAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      configuredAudienceModelAssociationSummaries: Schema_Array(
        ConfiguredAudienceModelAssociationSummary,
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(10240)),
        ),
      ),
    }),
  );

export type ListConfiguredAudienceModelAssociationsResponseContent = {
  readonly configuredAudienceModelAssociationSummaries: ReadonlyArray<ConfiguredAudienceModelAssociationSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListMembershipsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(10240)),
      ),
    ),
    maxResults: Schema_optionalKey(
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
    status: Schema_optionalKey(optionalRestJsonMember(MembershipStatus)),
  }),
);

export type ListMembershipsInput = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly status?: MembershipStatus;
};

export const ListProtectedJobsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    membershipIdentifier: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    status: Schema_optionalKey(optionalRestJsonMember(ProtectedJobStatus)),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(10240)),
      ),
    ),
    maxResults: Schema_optionalKey(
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

export type ListProtectedJobsInput = {
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly status?: ProtectedJobStatus;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListProtectedQueriesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    membershipIdentifier: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    status: Schema_optionalKey(optionalRestJsonMember(ProtectedQueryStatus)),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(10240)),
      ),
    ),
    maxResults: Schema_optionalKey(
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

export type ListProtectedQueriesInput = {
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly status?: ProtectedQueryStatus;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListSchemasInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    collaborationIdentifier: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    schemaType: Schema_optionalKey(optionalRestJsonMember(SchemaType)),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(10240)),
      ),
    ),
    maxResults: Schema_optionalKey(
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

export type ListSchemasInput = {
  readonly collaborationIdentifier: typeof Schema_String.Type;
  readonly schemaType?: SchemaType;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const SchemaSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(Schema_isMaxCodePoints(128), schemaPattern_3),
    type: SchemaType,
    creatorAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern_11,
    ),
    createTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    collaborationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    collaborationArn: Schema_String.check(
      Schema_isMaxCodePoints(100),
      schemaPattern_14,
    ),
    analysisRuleTypes: Schema_Array(AnalysisRuleType),
    analysisMethod: Schema_optionalKey(optionalRestJsonMember(AnalysisMethod)),
    resourceArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(200), schemaPattern_15),
      ),
    ),
    selectedAnalysisMethods: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SelectedAnalysisMethod)),
    ),
  }).annotate({ identifier: "SchemaSummary" }),
);

export type SchemaSummary = {
  readonly name: typeof Schema_String.Type;
  readonly type: SchemaType;
  readonly creatorAccountId: typeof Schema_String.Type;
  readonly createTime: typeof Schema_Number.Type;
  readonly updateTime: typeof Schema_Number.Type;
  readonly collaborationId: typeof Schema_String.Type;
  readonly collaborationArn: typeof Schema_String.Type;
  readonly analysisRuleTypes: ReadonlyArray<AnalysisRuleType>;
  readonly analysisMethod?: AnalysisMethod;
  readonly resourceArn?: typeof Schema_String.Type;
  readonly selectedAnalysisMethods?: ReadonlyArray<SelectedAnalysisMethod>;
};

export const PopulateIdMappingTableInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      idMappingTableIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      jobType: Schema_optionalKey(optionalRestJsonMember(JobType)),
    }),
);

export type PopulateIdMappingTableInput = {
  readonly idMappingTableIdentifier: typeof Schema_String.Type;
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly jobType?: JobType;
};

export const ProtectedQuerySQLParameters = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      queryString: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(500000)),
        ),
      ),
      analysisTemplateArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(200),
            schemaPattern_2,
          ),
        ),
      ),
      parameters: Schema_optionalKey(optionalRestJsonMember(ParameterMap)),
    }).annotate({
      identifier: "ProtectedQuerySQLParameters",
      format: "password",
    }),
);

export type ProtectedQuerySQLParameters = {
  readonly queryString?: typeof Schema_String.Type;
  readonly analysisTemplateArn?: typeof Schema_String.Type;
  readonly parameters?: ParameterMap;
};

export const PopulateIntermediateTableResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      analysisId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      analysisType: PopulateIntermediateTableAnalysisType,
      versionId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
    }),
  );

export type PopulateIntermediateTableResponseContent = {
  readonly analysisId: typeof Schema_String.Type;
  readonly analysisType: PopulateIntermediateTableAnalysisType;
  readonly versionId: typeof Schema_String.Type;
};

export const AnalysisLogExportSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    analysisLogExportId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    analysisId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    analysisType: LogExportAnalysisType,
    status: AnalysisLogExportStatus,
    createTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "AnalysisLogExportSummary" }),
);

export type AnalysisLogExportSummary = {
  readonly analysisLogExportId: typeof Schema_String.Type;
  readonly analysisId: typeof Schema_String.Type;
  readonly analysisType: LogExportAnalysisType;
  readonly status: AnalysisLogExportStatus;
  readonly createTime: typeof Schema_Number.Type;
};

export const UpdateCollaborationChangeRequestInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      collaborationIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      changeRequestIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      action: ChangeRequestAction,
    }),
  );

export type UpdateCollaborationChangeRequestInput = {
  readonly collaborationIdentifier: typeof Schema_String.Type;
  readonly changeRequestIdentifier: typeof Schema_String.Type;
  readonly action: ChangeRequestAction;
};

export const UpdateIntermediateTableInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      intermediateTableIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_4),
        ),
      ),
      kmsKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_10,
          ),
        ),
      ),
      columns: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(IntermediateTableColumn)),
      ),
    }),
);

export type UpdateIntermediateTableInput = {
  readonly intermediateTableIdentifier: typeof Schema_String.Type;
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly columns?: ReadonlyArray<IntermediateTableColumn>;
};

export const UpdateProtectedJobInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    membershipIdentifier: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    protectedJobIdentifier: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    targetStatus: TargetProtectedJobStatus,
  }),
);

export type UpdateProtectedJobInput = {
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly protectedJobIdentifier: typeof Schema_String.Type;
  readonly targetStatus: TargetProtectedJobStatus;
};

export const UpdateProtectedQueryInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    membershipIdentifier: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    protectedQueryIdentifier: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    targetStatus: TargetProtectedQueryStatus,
  }),
);

export type UpdateProtectedQueryInput = {
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly protectedQueryIdentifier: typeof Schema_String.Type;
  readonly targetStatus: TargetProtectedQueryStatus;
};

export const IntermediateTableSchema = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    columns: Schema_Array(Column),
  }).annotate({ identifier: "IntermediateTableSchema" }),
);

export type IntermediateTableSchema = {
  readonly columns: ReadonlyArray<Column>;
};

export const AnalysisParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_16,
    ),
    type: ParameterType,
    defaultValue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
        ),
      ),
    ),
  }).annotate({ identifier: "AnalysisParameter", format: "password" }),
);

export type AnalysisParameter = {
  readonly name: typeof Schema_String.Type;
  readonly type: ParameterType;
  readonly defaultValue?: typeof Schema_String.Type;
};

export const ErrorMessageConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: ErrorMessageType,
  }).annotate({ identifier: "ErrorMessageConfiguration" }),
);

export type ErrorMessageConfiguration = {
  readonly type: ErrorMessageType;
};

export const MLMemberAbilities = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    customMLMemberAbilities: Schema_Array(CustomMLMemberAbility).check(
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
  }).annotate({ identifier: "MLMemberAbilities" }),
);

export type MLMemberAbilities = {
  readonly customMLMemberAbilities: ReadonlyArray<CustomMLMemberAbility>;
};

export const Collaboration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    arn: Schema_String.check(Schema_isMaxCodePoints(100), schemaPattern_14),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_5,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(255),
          schemaPattern_6,
        ),
      ),
    ),
    creatorAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern_11,
    ),
    creatorDisplayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_5,
    ),
    createTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    memberStatus: MemberStatus,
    membershipId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    membershipArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(100), schemaPattern_17),
      ),
    ),
    dataEncryptionMetadata: Schema_optionalKey(
      optionalRestJsonMember(DataEncryptionMetadata),
    ),
    queryLogStatus: CollaborationQueryLogStatus,
    jobLogStatus: Schema_optionalKey(
      optionalRestJsonMember(CollaborationJobLogStatus),
    ),
    analyticsEngine: Schema_optionalKey(
      optionalRestJsonMember(AnalyticsEngine),
    ),
    autoApprovedChangeTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AutoApprovedChangeType).check(
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    allowedResultRegions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(SupportedS3Region).check(
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    isMetricsEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "Collaboration" }),
);

export type Collaboration = {
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly creatorAccountId: typeof Schema_String.Type;
  readonly creatorDisplayName: typeof Schema_String.Type;
  readonly createTime: typeof Schema_Number.Type;
  readonly updateTime: typeof Schema_Number.Type;
  readonly memberStatus: MemberStatus;
  readonly membershipId?: typeof Schema_String.Type;
  readonly membershipArn?: typeof Schema_String.Type;
  readonly dataEncryptionMetadata?: DataEncryptionMetadata;
  readonly queryLogStatus: CollaborationQueryLogStatus;
  readonly jobLogStatus?: CollaborationJobLogStatus;
  readonly analyticsEngine?: AnalyticsEngine;
  readonly autoApprovedChangeTypes?: ReadonlyArray<AutoApprovedChangeType>;
  readonly allowedResultRegions?: ReadonlyArray<SupportedS3Region>;
  readonly isMetricsEnabled?: typeof Schema_Boolean.Type;
};

export const CollaborationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    arn: Schema_String.check(Schema_isMaxCodePoints(100), schemaPattern_14),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_5,
    ),
    creatorAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern_11,
    ),
    creatorDisplayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_5,
    ),
    createTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    memberStatus: MemberStatus,
    membershipId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    membershipArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(100), schemaPattern_17),
      ),
    ),
    analyticsEngine: Schema_optionalKey(
      optionalRestJsonMember(AnalyticsEngine),
    ),
  }).annotate({ identifier: "CollaborationSummary" }),
);

export type CollaborationSummary = {
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly creatorAccountId: typeof Schema_String.Type;
  readonly creatorDisplayName: typeof Schema_String.Type;
  readonly createTime: typeof Schema_Number.Type;
  readonly updateTime: typeof Schema_Number.Type;
  readonly memberStatus: MemberStatus;
  readonly membershipId?: typeof Schema_String.Type;
  readonly membershipArn?: typeof Schema_String.Type;
  readonly analyticsEngine?: AnalyticsEngine;
};

export const ConfiguredTableSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    arn: Schema_String.check(Schema_isMaxCodePoints(100), schemaPattern_19),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_5,
    ),
    tableType: Schema_optionalKey(optionalRestJsonMember(TableReferenceType)),
    createTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    analysisRuleTypes: Schema_Array(ConfiguredTableAnalysisRuleType),
    analysisMethod: AnalysisMethod,
    selectedAnalysisMethods: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SelectedAnalysisMethod)),
    ),
  }).annotate({ identifier: "ConfiguredTableSummary" }),
);

export type ConfiguredTableSummary = {
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly tableType?: TableReferenceType;
  readonly createTime: typeof Schema_Number.Type;
  readonly updateTime: typeof Schema_Number.Type;
  readonly analysisRuleTypes: ReadonlyArray<ConfiguredTableAnalysisRuleType>;
  readonly analysisMethod: AnalysisMethod;
  readonly selectedAnalysisMethods?: ReadonlyArray<SelectedAnalysisMethod>;
};

export const PopulationAnalysisConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          sqlParameters: PopulationAnalysisSqlParameters,
        }).annotate({ title: "sqlParameters" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "PopulationAnalysisConfiguration" }),
);

export type PopulationAnalysisConfiguration = {
  readonly sqlParameters: PopulationAnalysisSqlParameters;
};

export const IntermediateTableSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    arn: Schema_String.check(Schema_isMaxCodePoints(256), schemaPattern_25),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_5,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_4),
      ),
    ),
    membershipArn: Schema_String.check(
      Schema_isMaxCodePoints(100),
      schemaPattern_17,
    ),
    membershipId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    collaborationArn: Schema_String.check(
      Schema_isMaxCodePoints(100),
      schemaPattern_14,
    ),
    collaborationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    createTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    status: IntermediateTableStatus,
    retentionInDays: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    analysisRuleTypes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(IntermediateTableAnalysisRuleType)),
    ),
  }).annotate({ identifier: "IntermediateTableSummary" }),
);

export type IntermediateTableSummary = {
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly membershipArn: typeof Schema_String.Type;
  readonly membershipId: typeof Schema_String.Type;
  readonly collaborationArn: typeof Schema_String.Type;
  readonly collaborationId: typeof Schema_String.Type;
  readonly createTime: typeof Schema_Number.Type;
  readonly updateTime: typeof Schema_Number.Type;
  readonly status: IntermediateTableStatus;
  readonly retentionInDays?: typeof Schema_Number.Type;
  readonly analysisRuleTypes?: ReadonlyArray<IntermediateTableAnalysisRuleType>;
};

export const IntermediateTableVersionSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      versionId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      tableId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      createTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      analysisId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      status: IntermediateTableVersionStatus,
      analysisType: PopulateIntermediateTableAnalysisType,
      kmsKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_10,
          ),
        ),
      ),
      expirationTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "IntermediateTableVersionSummary" }),
);

export type IntermediateTableVersionSummary = {
  readonly versionId: typeof Schema_String.Type;
  readonly tableId: typeof Schema_String.Type;
  readonly createTime: typeof Schema_Number.Type;
  readonly analysisId: typeof Schema_String.Type;
  readonly status: IntermediateTableVersionStatus;
  readonly analysisType: PopulateIntermediateTableAnalysisType;
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly expirationTime?: typeof Schema_Number.Type;
};

export const PreviewPrivacyImpactParametersInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          differentialPrivacy: DifferentialPrivacyPreviewParametersInput,
        }).annotate({ title: "differentialPrivacy" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "PreviewPrivacyImpactParametersInput" }),
  );

export type PreviewPrivacyImpactParametersInput = {
  readonly differentialPrivacy: DifferentialPrivacyPreviewParametersInput;
};

export const ProtectedJobParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    analysisTemplateArn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(200),
      schemaPattern_2,
    ),
    parameters: Schema_optionalKey(optionalRestJsonMember(JobParameterMap)),
  }).annotate({ identifier: "ProtectedJobParameters" }),
);

export type ProtectedJobParameters = {
  readonly analysisTemplateArn: typeof Schema_String.Type;
  readonly parameters?: JobParameterMap;
};

export const AnalysisTemplateValidationStatusDetail =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      type: AnalysisTemplateValidationType,
      status: AnalysisTemplateValidationStatus,
      reasons: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(AnalysisTemplateValidationStatusReason),
        ),
      ),
    }).annotate({ identifier: "AnalysisTemplateValidationStatusDetail" }),
  );

export type AnalysisTemplateValidationStatusDetail = {
  readonly type: AnalysisTemplateValidationType;
  readonly status: AnalysisTemplateValidationStatus;
  readonly reasons?: ReadonlyArray<AnalysisTemplateValidationStatusReason>;
};

export const MLPaymentConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    modelTraining: Schema_optionalKey(
      optionalRestJsonMember(ModelTrainingPaymentConfig),
    ),
    modelInference: Schema_optionalKey(
      optionalRestJsonMember(ModelInferencePaymentConfig),
    ),
    syntheticDataGeneration: Schema_optionalKey(
      optionalRestJsonMember(SyntheticDataGenerationPaymentConfig),
    ),
  }).annotate({ identifier: "MLPaymentConfig" }),
);

export type MLPaymentConfig = {
  readonly modelTraining?: ModelTrainingPaymentConfig;
  readonly modelInference?: ModelInferencePaymentConfig;
  readonly syntheticDataGeneration?: SyntheticDataGenerationPaymentConfig;
};

export const GlueTableReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    region: Schema_optionalKey(optionalRestJsonMember(CommercialRegion)),
    tableName: Schema_String.check(
      Schema_isMaxCodePoints(128),
      schemaPattern_3,
    ),
    databaseName: Schema_String.check(
      Schema_isMaxCodePoints(128),
      schemaPattern_28,
    ),
  }).annotate({ identifier: "GlueTableReference" }),
);

export type GlueTableReference = {
  readonly region?: CommercialRegion;
  readonly tableName: typeof Schema_String.Type;
  readonly databaseName: typeof Schema_String.Type;
};

export const AthenaTableReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    region: Schema_optionalKey(optionalRestJsonMember(CommercialRegion)),
    workGroup: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_32,
    ),
    outputLocation: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(8),
          Schema_isMaxCodePoints(1024),
          schemaPattern_33,
        ),
      ),
    ),
    databaseName: Schema_String.check(
      Schema_isMaxCodePoints(128),
      schemaPattern_28,
    ),
    tableName: Schema_String.check(
      Schema_isMaxCodePoints(128),
      schemaPattern_34,
    ),
    catalogName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_35,
        ),
      ),
    ),
  }).annotate({ identifier: "AthenaTableReference" }),
);

export type AthenaTableReference = {
  readonly region?: CommercialRegion;
  readonly workGroup: typeof Schema_String.Type;
  readonly outputLocation?: typeof Schema_String.Type;
  readonly databaseName: typeof Schema_String.Type;
  readonly tableName: typeof Schema_String.Type;
  readonly catalogName?: typeof Schema_String.Type;
};

export const ChildResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    resourceType: ChildResourceType,
    resourceName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_5,
    ),
    ownerAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern_11,
    ),
    resourceStatus: Schema_optionalKey(optionalRestJsonMember(ResourceStatus)),
  }).annotate({ identifier: "ChildResource" }),
);

export type ChildResource = {
  readonly resourceId?: typeof Schema_String.Type;
  readonly resourceType: ChildResourceType;
  readonly resourceName: typeof Schema_String.Type;
  readonly ownerAccountId: typeof Schema_String.Type;
  readonly resourceStatus?: ResourceStatus;
};

export const ConfiguredTableAssociationAnalysisRulePolicyV1 =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          list: ConfiguredTableAssociationAnalysisRuleList,
        }).annotate({ title: "list" }),
        Schema_Struct({
          aggregation: ConfiguredTableAssociationAnalysisRuleAggregation,
        }).annotate({ title: "aggregation" }),
        Schema_Struct({
          custom: ConfiguredTableAssociationAnalysisRuleCustom,
        }).annotate({ title: "custom" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({
      identifier: "ConfiguredTableAssociationAnalysisRulePolicyV1",
    }),
  );

export type ConfiguredTableAssociationAnalysisRulePolicyV1 =
  | {
      readonly list: ConfiguredTableAssociationAnalysisRuleList;
    }
  | {
      readonly aggregation: ConfiguredTableAssociationAnalysisRuleAggregation;
    }
  | {
      readonly custom: ConfiguredTableAssociationAnalysisRuleCustom;
    };

export const IdNamespaceAssociationInputReferenceProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      idNamespaceType: IdNamespaceType,
      idMappingWorkflowsSupported: Schema_Array(
        Schema_Json.annotate({ expected: "JSON value" }),
      ),
    }).annotate({
      identifier: "IdNamespaceAssociationInputReferenceProperties",
    }),
  );

export type IdNamespaceAssociationInputReferenceProperties = {
  readonly idNamespaceType: IdNamespaceType;
  readonly idMappingWorkflowsSupported: ReadonlyArray<typeof Schema_Json.Type>;
};

export const IdNamespaceAssociationInputReferencePropertiesSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      idNamespaceType: IdNamespaceType,
    }).annotate({
      identifier: "IdNamespaceAssociationInputReferencePropertiesSummary",
    }),
  );

export type IdNamespaceAssociationInputReferencePropertiesSummary = {
  readonly idNamespaceType: IdNamespaceType;
};

export const IdMappingTableInputSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    idNamespaceAssociationId: Schema_String,
    type: IdNamespaceType,
  }).annotate({ identifier: "IdMappingTableInputSource" }),
);

export type IdMappingTableInputSource = {
  readonly idNamespaceAssociationId: typeof Schema_String.Type;
  readonly type: IdNamespaceType;
};

export const InheritedAllowedAdditionalAnalysesSource =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_5,
      ),
      id: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      type: BaseTableDependencyType,
      value: Schema_Array(
        Schema_String.check(Schema_isMaxCodePoints(256), schemaPattern_39),
      ).check(Schema_isMinLength(0), Schema_isMaxLength(25)),
      sourceAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_11,
      ),
    }).annotate({ identifier: "InheritedAllowedAdditionalAnalysesSource" }),
  );

export type InheritedAllowedAdditionalAnalysesSource = {
  readonly name: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly type: BaseTableDependencyType;
  readonly value: ReadonlyArray<typeof Schema_String.Type>;
  readonly sourceAccountId: typeof Schema_String.Type;
};

export const InheritedAllowedResultReceiversSource =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_5,
      ),
      id: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      type: BaseTableDependencyType,
      value: Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_11,
        ),
      ),
      sourceAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_11,
      ),
    }).annotate({ identifier: "InheritedAllowedResultReceiversSource" }),
  );

export type InheritedAllowedResultReceiversSource = {
  readonly name: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly type: BaseTableDependencyType;
  readonly value: ReadonlyArray<typeof Schema_String.Type>;
  readonly sourceAccountId: typeof Schema_String.Type;
};

export const ColumnLineageEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    column: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(127),
      schemaPattern_8,
    ),
    sourceColumn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(127),
      schemaPattern_8,
    ),
    sourceName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_5,
    ),
    sourceId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    sourceType: BaseTableDependencyType,
    sourceAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern_11,
    ),
  }).annotate({ identifier: "ColumnLineageEntry" }),
);

export type ColumnLineageEntry = {
  readonly column: typeof Schema_String.Type;
  readonly sourceColumn: typeof Schema_String.Type;
  readonly sourceName: typeof Schema_String.Type;
  readonly sourceId: typeof Schema_String.Type;
  readonly sourceType: BaseTableDependencyType;
  readonly sourceAccountId: typeof Schema_String.Type;
};

export const IntermediateTableDependency = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_5,
      ),
      type: BaseTableDependencyType,
      parentType: BaseTableParentType,
      creatorAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_11,
      ),
    }).annotate({ identifier: "IntermediateTableDependency" }),
);

export type IntermediateTableDependency = {
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly type: BaseTableDependencyType;
  readonly parentType: BaseTableParentType;
  readonly creatorAccountId: typeof Schema_String.Type;
};

export const MembershipMLPaymentConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    modelTraining: Schema_optionalKey(
      optionalRestJsonMember(MembershipModelTrainingPaymentConfig),
    ),
    modelInference: Schema_optionalKey(
      optionalRestJsonMember(MembershipModelInferencePaymentConfig),
    ),
    syntheticDataGeneration: Schema_optionalKey(
      optionalRestJsonMember(MembershipSyntheticDataGenerationPaymentConfig),
    ),
  }).annotate({ identifier: "MembershipMLPaymentConfig" }),
);

export type MembershipMLPaymentConfig = {
  readonly modelTraining?: MembershipModelTrainingPaymentConfig;
  readonly modelInference?: MembershipModelInferencePaymentConfig;
  readonly syntheticDataGeneration?: MembershipSyntheticDataGenerationPaymentConfig;
};

export const ProtectedJobStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    totalDurationInMillis: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    billedResourceUtilization: Schema_optionalKey(
      optionalRestJsonMember(BilledJobResourceUtilization),
    ),
  }).annotate({ identifier: "ProtectedJobStatistics" }),
);

export type ProtectedJobStatistics = {
  readonly totalDurationInMillis?: typeof Schema_Number.Type;
  readonly billedResourceUtilization?: BilledJobResourceUtilization;
};

export const ProtectedQueryStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    totalDurationInMillis: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    billedResourceUtilization: Schema_optionalKey(
      optionalRestJsonMember(BilledResourceUtilization),
    ),
  }).annotate({ identifier: "ProtectedQueryStatistics" }),
);

export type ProtectedQueryStatistics = {
  readonly totalDurationInMillis?: typeof Schema_Number.Type;
  readonly billedResourceUtilization?: BilledResourceUtilization;
};

export const AnalysisLogExportOutputConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      s3: AnalysisLogExportS3OutputConfiguration,
    }).annotate({ identifier: "AnalysisLogExportOutputConfiguration" }),
  );

export type AnalysisLogExportOutputConfiguration = {
  readonly s3: AnalysisLogExportS3OutputConfiguration;
};

export const ProtectedJobOutputConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          member: ProtectedJobMemberOutputConfigurationInput,
        }).annotate({ title: "member" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "ProtectedJobOutputConfigurationInput" }),
  );

export type ProtectedJobOutputConfigurationInput = {
  readonly member: ProtectedJobMemberOutputConfigurationInput;
};

export const AnalysisTemplateArtifactMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      entryPointHash: Hash,
      additionalArtifactHashes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Hash)),
      ),
    }).annotate({ identifier: "AnalysisTemplateArtifactMetadata" }),
  );

export type AnalysisTemplateArtifactMetadata = {
  readonly entryPointHash: Hash;
  readonly additionalArtifactHashes?: ReadonlyArray<Hash>;
};

export const SchemaStatusReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    code: SchemaStatusReasonCode,
    message: Schema_String,
  }).annotate({ identifier: "SchemaStatusReason" }),
);

export type SchemaStatusReason = {
  readonly code: SchemaStatusReasonCode;
  readonly message: typeof Schema_String.Type;
};

export const AnalysisTemplateArtifact = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    location: S3Location,
  }).annotate({ identifier: "AnalysisTemplateArtifact" }),
);

export type AnalysisTemplateArtifact = {
  readonly location: S3Location;
};

export const ApprovalStatusDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: ApprovalStatus,
  }).annotate({ identifier: "ApprovalStatusDetails" }),
);

export type ApprovalStatusDetails = {
  readonly status: ApprovalStatus;
};

export const SnowflakeTableSchema = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        v1: Schema_Array(SnowflakeTableSchemaV1).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(250),
        ),
      }).annotate({ title: "v1" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SnowflakeTableSchema" }),
);

export type SnowflakeTableSchema = {
  readonly v1: ReadonlyArray<SnowflakeTableSchemaV1>;
};

export const DatabricksConnectionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        deltaSharing: DatabricksDeltaSharingConnection,
      }).annotate({ title: "deltaSharing" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "DatabricksConnectionType" }),
);

export type DatabricksConnectionType = {
  readonly deltaSharing: DatabricksDeltaSharingConnection;
};

export const AnalysisRuleList = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    joinColumns: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(127),
        schemaPattern_8,
      ),
    ).check(Schema_isMinLength(1)),
    allowedJoinOperators: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(JoinOperator).check(Schema_isMaxLength(2)),
      ),
    ),
    listColumns: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(127),
        schemaPattern_8,
      ),
    ),
    additionalAnalyses: Schema_optionalKey(
      optionalRestJsonMember(AdditionalAnalyses),
    ),
  }).annotate({ identifier: "AnalysisRuleList" }),
);

export type AnalysisRuleList = {
  readonly joinColumns: ReadonlyArray<typeof Schema_String.Type>;
  readonly allowedJoinOperators?: ReadonlyArray<JoinOperator>;
  readonly listColumns: ReadonlyArray<typeof Schema_String.Type>;
  readonly additionalAnalyses?: AdditionalAnalyses;
};

export const ConsolidatedPolicyList = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    joinColumns: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(127),
        schemaPattern_8,
      ),
    ).check(Schema_isMinLength(1)),
    allowedJoinOperators: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(JoinOperator).check(Schema_isMaxLength(2)),
      ),
    ),
    listColumns: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(127),
        schemaPattern_8,
      ),
    ),
    additionalAnalyses: Schema_optionalKey(
      optionalRestJsonMember(AdditionalAnalyses),
    ),
    allowedResultReceivers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_11,
          ),
        ),
      ),
    ),
    allowedAdditionalAnalyses: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(Schema_isMaxCodePoints(256), schemaPattern_39),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(25)),
      ),
    ),
  }).annotate({ identifier: "ConsolidatedPolicyList" }),
);

export type ConsolidatedPolicyList = {
  readonly joinColumns: ReadonlyArray<typeof Schema_String.Type>;
  readonly allowedJoinOperators?: ReadonlyArray<JoinOperator>;
  readonly listColumns: ReadonlyArray<typeof Schema_String.Type>;
  readonly additionalAnalyses?: AdditionalAnalyses;
  readonly allowedResultReceivers?: ReadonlyArray<typeof Schema_String.Type>;
  readonly allowedAdditionalAnalyses?: ReadonlyArray<typeof Schema_String.Type>;
};

export const InheritedAdditionalAnalysesSource =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_5,
      ),
      id: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      type: BaseTableDependencyType,
      value: AdditionalAnalyses,
      sourceAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_11,
      ),
    }).annotate({ identifier: "InheritedAdditionalAnalysesSource" }),
  );

export type InheritedAdditionalAnalysesSource = {
  readonly name: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly type: BaseTableDependencyType;
  readonly value: AdditionalAnalyses;
  readonly sourceAccountId: typeof Schema_String.Type;
};

export const ProtectedQueryS3OutputConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      resultFormat: ResultFormat,
      bucket: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern_40,
      ),
      keyPrefix: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(512),
            schemaPattern_41,
          ),
        ),
      ),
      singleFileOutput: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }).annotate({ identifier: "ProtectedQueryS3OutputConfiguration" }),
  );

export type ProtectedQueryS3OutputConfiguration = {
  readonly resultFormat: ResultFormat;
  readonly bucket: typeof Schema_String.Type;
  readonly keyPrefix?: typeof Schema_String.Type;
  readonly singleFileOutput?: typeof Schema_Boolean.Type;
};

export const ProtectedJobS3OutputConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      resultFormat: Schema_optionalKey(optionalRestJsonMember(ResultFormat)),
      bucket: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern_40,
      ),
      keyPrefix: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(512),
            schemaPattern_41,
          ),
        ),
      ),
    }).annotate({ identifier: "ProtectedJobS3OutputConfigurationInput" }),
  );

export type ProtectedJobS3OutputConfigurationInput = {
  readonly resultFormat?: ResultFormat;
  readonly bucket: typeof Schema_String.Type;
  readonly keyPrefix?: typeof Schema_String.Type;
};

export const BudgetParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: AccessBudgetType,
    budget: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(1000000).annotate({
        expected: "a value less than or equal to 1000000",
      }),
    ),
    autoRefresh: Schema_optionalKey(optionalRestJsonMember(AutoRefreshMode)),
  }).annotate({ identifier: "BudgetParameter" }),
);

export type BudgetParameter = {
  readonly type: AccessBudgetType;
  readonly budget: typeof Schema_Number.Type;
  readonly autoRefresh?: AutoRefreshMode;
};

export const AccessBudgetDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    startTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    endTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    remainingBudget: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    budget: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(1000000).annotate({
        expected: "a value less than or equal to 1000000",
      }),
    ),
    budgetType: AccessBudgetType,
    autoRefresh: Schema_optionalKey(optionalRestJsonMember(AutoRefreshMode)),
  }).annotate({ identifier: "AccessBudgetDetails" }),
);

export type AccessBudgetDetails = {
  readonly startTime: typeof Schema_Number.Type;
  readonly endTime?: typeof Schema_Number.Type;
  readonly remainingBudget: typeof Schema_Number.Type;
  readonly budget: typeof Schema_Number.Type;
  readonly budgetType: AccessBudgetType;
  readonly autoRefresh?: AutoRefreshMode;
};

export const ProtectedJobOutputConfigurationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          s3: ProtectedJobS3OutputConfigurationOutput,
        }).annotate({ title: "s3" }),
        Schema_Struct({
          member: ProtectedJobMemberOutputConfigurationOutput,
        }).annotate({ title: "member" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "ProtectedJobOutputConfigurationOutput" }),
  );

export type ProtectedJobOutputConfigurationOutput =
  | {
      readonly s3: ProtectedJobS3OutputConfigurationOutput;
    }
  | {
      readonly member: ProtectedJobMemberOutputConfigurationOutput;
    };

export const ProtectedJobOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        s3: ProtectedJobS3Output,
      }).annotate({ title: "s3" }),
      Schema_Struct({
        memberList: Schema_Array(ProtectedJobSingleMemberOutput),
      }).annotate({ title: "memberList" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ProtectedJobOutput" }),
);

export type ProtectedJobOutput =
  | {
      readonly s3: ProtectedJobS3Output;
    }
  | {
      readonly memberList: ReadonlyArray<ProtectedJobSingleMemberOutput>;
    };

export const ProtectedQueryDistributeOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      s3: Schema_optionalKey(optionalRestJsonMember(ProtectedQueryS3Output)),
      memberList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ProtectedQuerySingleMemberOutput)),
      ),
    }).annotate({ identifier: "ProtectedQueryDistributeOutput" }),
);

export type ProtectedQueryDistributeOutput = {
  readonly s3?: ProtectedQueryS3Output;
  readonly memberList?: ReadonlyArray<ProtectedQuerySingleMemberOutput>;
};

export const DifferentialPrivacySensitivityParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      aggregationType: DifferentialPrivacyAggregationType,
      aggregationExpression: Schema_String.check(Schema_isMinLength(1)),
      userContributionLimit: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      minColumnValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
        ),
      ),
      maxColumnValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "DifferentialPrivacySensitivityParameters" }),
  );

export type DifferentialPrivacySensitivityParameters = {
  readonly aggregationType: DifferentialPrivacyAggregationType;
  readonly aggregationExpression: typeof Schema_String.Type;
  readonly userContributionLimit: typeof Schema_Number.Type;
  readonly minColumnValue?: typeof Schema_Number.Type;
  readonly maxColumnValue?: typeof Schema_Number.Type;
};

export const DifferentialPrivacyPreviewAggregation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      type: DifferentialPrivacyAggregationType,
      maxCount: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    }).annotate({ identifier: "DifferentialPrivacyPreviewAggregation" }),
  );

export type DifferentialPrivacyPreviewAggregation = {
  readonly type: DifferentialPrivacyAggregationType;
  readonly maxCount: typeof Schema_Number.Type;
};

export const DifferentialPrivacyPrivacyBudgetAggregation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      type: DifferentialPrivacyAggregationType,
      maxCount: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      remainingCount: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    }).annotate({ identifier: "DifferentialPrivacyPrivacyBudgetAggregation" }),
  );

export type DifferentialPrivacyPrivacyBudgetAggregation = {
  readonly type: DifferentialPrivacyAggregationType;
  readonly maxCount: typeof Schema_Number.Type;
  readonly remainingCount: typeof Schema_Number.Type;
};

export const ProtectedJobConfigurationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          directAnalysisConfigurationDetails:
            ProtectedJobDirectAnalysisConfigurationDetails,
        }).annotate({ title: "directAnalysisConfigurationDetails" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "ProtectedJobConfigurationDetails" }),
  );

export type ProtectedJobConfigurationDetails = {
  readonly directAnalysisConfigurationDetails: ProtectedJobDirectAnalysisConfigurationDetails;
};

export const ConfigurationDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        directAnalysisConfigurationDetails: DirectAnalysisConfigurationDetails,
      }).annotate({ title: "directAnalysisConfigurationDetails" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ConfigurationDetails" }),
);

export type ConfigurationDetails = {
  readonly directAnalysisConfigurationDetails: DirectAnalysisConfigurationDetails;
};

export const WorkerComputeConfigurationProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          spark: SparkProperties,
        }).annotate({ title: "spark" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "WorkerComputeConfigurationProperties" }),
  );

export type WorkerComputeConfigurationProperties = {
  readonly spark: SparkProperties;
};

export const SyntheticDataColumnProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      columnName: Schema_String.check(
        Schema_isMaxCodePoints(128),
        schemaPattern_43,
      ),
      columnType: SyntheticDataColumnType,
      isPredictiveValue: Schema_Boolean,
    }).annotate({ identifier: "SyntheticDataColumnProperties" }),
);

export type SyntheticDataColumnProperties = {
  readonly columnName: typeof Schema_String.Type;
  readonly columnType: SyntheticDataColumnType;
  readonly isPredictiveValue: typeof Schema_Boolean.Type;
};

export const AggregateColumn = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    columnNames: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(127),
        schemaPattern_8,
      ),
    ).check(Schema_isMinLength(1)),
    function: AggregateFunctionName,
  }).annotate({ identifier: "AggregateColumn" }),
);

export type AggregateColumn = {
  readonly columnNames: ReadonlyArray<typeof Schema_String.Type>;
  readonly function: AggregateFunctionName;
};

export const AggregationConstraint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    columnName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(127),
      schemaPattern_8,
    ),
    minimum: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(2).annotate({
        expected: "a value greater than or equal to 2",
      }),
      Schema_isLessThanOrEqualTo(100000).annotate({
        expected: "a value less than or equal to 100000",
      }),
    ),
    type: AggregationType,
  }).annotate({ identifier: "AggregationConstraint" }),
);

export type AggregationConstraint = {
  readonly columnName: typeof Schema_String.Type;
  readonly minimum: typeof Schema_Number.Type;
  readonly type: AggregationType;
};

export const DifferentialPrivacyConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      columns: Schema_Array(DifferentialPrivacyColumn).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
    }).annotate({ identifier: "DifferentialPrivacyConfiguration" }),
  );

export type DifferentialPrivacyConfiguration = {
  readonly columns: ReadonlyArray<DifferentialPrivacyColumn>;
};

export const AggregationThreshold = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    identityColumns: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(127),
        schemaPattern_8,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
    minimumIdentityCount: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(2).annotate({
        expected: "a value greater than or equal to 2",
      }),
      Schema_isLessThanOrEqualTo(100000).annotate({
        expected: "a value less than or equal to 100000",
      }),
    ),
    type: AggregationThresholdType,
    outputColumnThresholds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(OutputColumnThreshold)),
    ),
    allowedAggregateExpressionType: AllowedAggregateExpressionType,
  }).annotate({ identifier: "AggregationThreshold" }),
);

export type AggregationThreshold = {
  readonly identityColumns: ReadonlyArray<typeof Schema_String.Type>;
  readonly minimumIdentityCount: typeof Schema_Number.Type;
  readonly type: AggregationThresholdType;
  readonly outputColumnThresholds?: ReadonlyArray<OutputColumnThreshold>;
  readonly allowedAggregateExpressionType: AllowedAggregateExpressionType;
};

export const QueryConstraint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        requireOverlap: QueryConstraintRequireOverlap,
      }).annotate({ title: "requireOverlap" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "QueryConstraint" }),
);

export type QueryConstraint = {
  readonly requireOverlap: QueryConstraintRequireOverlap;
};

export const ListConfiguredTableAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      configuredTableAssociationSummaries: Schema_Array(
        ConfiguredTableAssociationSummary,
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(10240)),
        ),
      ),
    }),
  );

export type ListConfiguredTableAssociationsResponseContent = {
  readonly configuredTableAssociationSummaries: ReadonlyArray<ConfiguredTableAssociationSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListIdMappingTablesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      idMappingTableSummaries: Schema_Array(IdMappingTableSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(10240)),
        ),
      ),
    }),
  );

export type ListIdMappingTablesResponseContent = {
  readonly idMappingTableSummaries: ReadonlyArray<IdMappingTableSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListCollaborationPrivacyBudgetTemplatesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(10240)),
        ),
      ),
      collaborationPrivacyBudgetTemplateSummaries: Schema_Array(
        CollaborationPrivacyBudgetTemplateSummary,
      ),
    }),
  );

export type ListCollaborationPrivacyBudgetTemplatesResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly collaborationPrivacyBudgetTemplateSummaries: ReadonlyArray<CollaborationPrivacyBudgetTemplateSummary>;
};

export const ListPrivacyBudgetTemplatesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(10240)),
        ),
      ),
      privacyBudgetTemplateSummaries: Schema_Array(
        PrivacyBudgetTemplateSummary,
      ),
    }),
  );

export type ListPrivacyBudgetTemplatesResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly privacyBudgetTemplateSummaries: ReadonlyArray<PrivacyBudgetTemplateSummary>;
};

export const BatchGetSchemaAnalysisRuleInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      collaborationIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      schemaAnalysisRuleRequests: Schema_Array(SchemaAnalysisRuleRequest).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(25),
      ),
    }),
);

export type BatchGetSchemaAnalysisRuleInput = {
  readonly collaborationIdentifier: typeof Schema_String.Type;
  readonly schemaAnalysisRuleRequests: ReadonlyArray<SchemaAnalysisRuleRequest>;
};

export const ListSchemasResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    schemaSummaries: Schema_Array(SchemaSummary),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(10240)),
      ),
    ),
  }),
);

export type ListSchemasResponseContent = {
  readonly schemaSummaries: ReadonlyArray<SchemaSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListAnalysisLogExportsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(10240)),
        ),
      ),
      analysisLogExports: Schema_Array(AnalysisLogExportSummary),
    }),
  );

export type ListAnalysisLogExportsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly analysisLogExports: ReadonlyArray<AnalysisLogExportSummary>;
};

export const CreateCollaborationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      collaboration: Collaboration,
    }),
  );

export type CreateCollaborationResponseContent = {
  readonly collaboration: Collaboration;
};

export const GetCollaborationResponseContent =
  CreateCollaborationResponseContent;

export type GetCollaborationResponseContent = {
  readonly collaboration: Collaboration;
};

export const UpdateCollaborationResponseContent =
  CreateCollaborationResponseContent;

export type UpdateCollaborationResponseContent = {
  readonly collaboration: Collaboration;
};

export const ListCollaborationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(10240)),
        ),
      ),
      collaborationList: Schema_Array(CollaborationSummary),
    }),
  );

export type ListCollaborationsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly collaborationList: ReadonlyArray<CollaborationSummary>;
};

export const ListConfiguredTablesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      configuredTableSummaries: Schema_Array(ConfiguredTableSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(10240)),
        ),
      ),
    }),
  );

export type ListConfiguredTablesResponseContent = {
  readonly configuredTableSummaries: ReadonlyArray<ConfiguredTableSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const CreateIntermediateTableInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_5,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_4),
        ),
      ),
      populationAnalysisConfiguration: PopulationAnalysisConfiguration,
      kmsKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_10,
          ),
        ),
      ),
      retentionInDays: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(365).annotate({
              expected: "a value less than or equal to 365",
            }),
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateIntermediateTableInput = {
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly populationAnalysisConfiguration: PopulationAnalysisConfiguration;
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly retentionInDays?: typeof Schema_Number.Type;
  readonly tags?: TagMap;
};

export const ListIntermediateTablesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      intermediateTableSummaries: Schema_Array(IntermediateTableSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(10240)),
        ),
      ),
    }),
  );

export type ListIntermediateTablesResponseContent = {
  readonly intermediateTableSummaries: ReadonlyArray<IntermediateTableSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListIntermediateTableVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      intermediateTableVersionSummaries: Schema_Array(
        IntermediateTableVersionSummary,
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(10240)),
        ),
      ),
    }),
  );

export type ListIntermediateTableVersionsResponseContent = {
  readonly intermediateTableVersionSummaries: ReadonlyArray<IntermediateTableVersionSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const PreviewPrivacyImpactInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    membershipIdentifier: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    parameters: PreviewPrivacyImpactParametersInput,
  }),
);

export type PreviewPrivacyImpactInput = {
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly parameters: PreviewPrivacyImpactParametersInput;
};

export const PaymentConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    queryCompute: QueryComputePaymentConfig,
    machineLearning: Schema_optionalKey(
      optionalRestJsonMember(MLPaymentConfig),
    ),
    jobCompute: Schema_optionalKey(
      optionalRestJsonMember(JobComputePaymentConfig),
    ),
  }).annotate({ identifier: "PaymentConfiguration" }),
);

export type PaymentConfiguration = {
  readonly queryCompute: QueryComputePaymentConfig;
  readonly machineLearning?: MLPaymentConfig;
  readonly jobCompute?: JobComputePaymentConfig;
};

export const ConfiguredTableAssociation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(Schema_isMaxCodePoints(100), schemaPattern_20),
    id: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    configuredTableId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    configuredTableArn: Schema_String.check(
      Schema_isMaxCodePoints(100),
      schemaPattern_19,
    ),
    membershipId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    membershipArn: Schema_String.check(
      Schema_isMaxCodePoints(100),
      schemaPattern_17,
    ),
    roleArn: Schema_String.check(
      Schema_isMinCodePoints(32),
      Schema_isMaxCodePoints(512),
      schemaPattern_9,
    ),
    name: Schema_String.check(Schema_isMaxCodePoints(128), schemaPattern_3),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_4),
      ),
    ),
    analysisRuleTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ConfiguredTableAssociationAnalysisRuleType),
      ),
    ),
    createTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    childResources: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ChildResource)),
    ),
  }).annotate({ identifier: "ConfiguredTableAssociation" }),
);

export type ConfiguredTableAssociation = {
  readonly arn: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly configuredTableId: typeof Schema_String.Type;
  readonly configuredTableArn: typeof Schema_String.Type;
  readonly membershipId: typeof Schema_String.Type;
  readonly membershipArn: typeof Schema_String.Type;
  readonly roleArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly analysisRuleTypes?: ReadonlyArray<ConfiguredTableAssociationAnalysisRuleType>;
  readonly createTime: typeof Schema_Number.Type;
  readonly updateTime: typeof Schema_Number.Type;
  readonly childResources?: ReadonlyArray<ChildResource>;
};

export const ConfiguredTableAssociationAnalysisRulePolicy =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          v1: ConfiguredTableAssociationAnalysisRulePolicyV1,
        }).annotate({ title: "v1" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "ConfiguredTableAssociationAnalysisRulePolicy" }),
  );

export type ConfiguredTableAssociationAnalysisRulePolicy = {
  readonly v1: ConfiguredTableAssociationAnalysisRulePolicyV1;
};

export const IdNamespaceAssociation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    arn: Schema_String.check(Schema_isMaxCodePoints(256), schemaPattern_24),
    membershipId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    membershipArn: Schema_String.check(
      Schema_isMaxCodePoints(100),
      schemaPattern_17,
    ),
    collaborationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    collaborationArn: Schema_String.check(
      Schema_isMaxCodePoints(100),
      schemaPattern_14,
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_5,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_4),
      ),
    ),
    createTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    inputReferenceConfig: IdNamespaceAssociationInputReferenceConfig,
    inputReferenceProperties: IdNamespaceAssociationInputReferenceProperties,
    idMappingConfig: Schema_optionalKey(
      optionalRestJsonMember(IdMappingConfig),
    ),
  }).annotate({ identifier: "IdNamespaceAssociation" }),
);

export type IdNamespaceAssociation = {
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly membershipId: typeof Schema_String.Type;
  readonly membershipArn: typeof Schema_String.Type;
  readonly collaborationId: typeof Schema_String.Type;
  readonly collaborationArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly createTime: typeof Schema_Number.Type;
  readonly updateTime: typeof Schema_Number.Type;
  readonly inputReferenceConfig: IdNamespaceAssociationInputReferenceConfig;
  readonly inputReferenceProperties: IdNamespaceAssociationInputReferenceProperties;
  readonly idMappingConfig?: IdMappingConfig;
};

export const CollaborationIdNamespaceAssociation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      arn: Schema_String.check(Schema_isMaxCodePoints(256), schemaPattern_24),
      collaborationId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      collaborationArn: Schema_String.check(
        Schema_isMaxCodePoints(100),
        schemaPattern_14,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_5,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_4),
        ),
      ),
      creatorAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_11,
      ),
      createTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updateTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      inputReferenceConfig: IdNamespaceAssociationInputReferenceConfig,
      inputReferenceProperties: IdNamespaceAssociationInputReferenceProperties,
      idMappingConfig: Schema_optionalKey(
        optionalRestJsonMember(IdMappingConfig),
      ),
    }).annotate({ identifier: "CollaborationIdNamespaceAssociation" }),
  );

export type CollaborationIdNamespaceAssociation = {
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly collaborationId: typeof Schema_String.Type;
  readonly collaborationArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly creatorAccountId: typeof Schema_String.Type;
  readonly createTime: typeof Schema_Number.Type;
  readonly updateTime: typeof Schema_Number.Type;
  readonly inputReferenceConfig: IdNamespaceAssociationInputReferenceConfig;
  readonly inputReferenceProperties: IdNamespaceAssociationInputReferenceProperties;
  readonly idMappingConfig?: IdMappingConfig;
};

export const CollaborationIdNamespaceAssociationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_String.check(Schema_isMaxCodePoints(256), schemaPattern_24),
      createTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      id: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      updateTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      collaborationArn: Schema_String.check(
        Schema_isMaxCodePoints(100),
        schemaPattern_14,
      ),
      collaborationId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      creatorAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_11,
      ),
      inputReferenceConfig: IdNamespaceAssociationInputReferenceConfig,
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_5,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_4),
        ),
      ),
      inputReferenceProperties:
        IdNamespaceAssociationInputReferencePropertiesSummary,
    }).annotate({ identifier: "CollaborationIdNamespaceAssociationSummary" }),
  );

export type CollaborationIdNamespaceAssociationSummary = {
  readonly arn: typeof Schema_String.Type;
  readonly createTime: typeof Schema_Number.Type;
  readonly id: typeof Schema_String.Type;
  readonly updateTime: typeof Schema_Number.Type;
  readonly collaborationArn: typeof Schema_String.Type;
  readonly collaborationId: typeof Schema_String.Type;
  readonly creatorAccountId: typeof Schema_String.Type;
  readonly inputReferenceConfig: IdNamespaceAssociationInputReferenceConfig;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly inputReferenceProperties: IdNamespaceAssociationInputReferencePropertiesSummary;
};

export const IdNamespaceAssociationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      membershipId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      membershipArn: Schema_String.check(
        Schema_isMaxCodePoints(100),
        schemaPattern_17,
      ),
      collaborationArn: Schema_String.check(
        Schema_isMaxCodePoints(100),
        schemaPattern_14,
      ),
      collaborationId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      createTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updateTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      id: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      arn: Schema_String.check(Schema_isMaxCodePoints(256), schemaPattern_24),
      inputReferenceConfig: IdNamespaceAssociationInputReferenceConfig,
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_5,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_4),
        ),
      ),
      inputReferenceProperties:
        IdNamespaceAssociationInputReferencePropertiesSummary,
    }).annotate({ identifier: "IdNamespaceAssociationSummary" }),
);

export type IdNamespaceAssociationSummary = {
  readonly membershipId: typeof Schema_String.Type;
  readonly membershipArn: typeof Schema_String.Type;
  readonly collaborationArn: typeof Schema_String.Type;
  readonly collaborationId: typeof Schema_String.Type;
  readonly createTime: typeof Schema_Number.Type;
  readonly updateTime: typeof Schema_Number.Type;
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly inputReferenceConfig: IdNamespaceAssociationInputReferenceConfig;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly inputReferenceProperties: IdNamespaceAssociationInputReferencePropertiesSummary;
};

export const IdMappingTableInputReferenceProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      idMappingTableInputSource: Schema_Array(IdMappingTableInputSource).check(
        Schema_isMinLength(2),
        Schema_isMaxLength(2),
      ),
    }).annotate({ identifier: "IdMappingTableInputReferenceProperties" }),
  );

export type IdMappingTableInputReferenceProperties = {
  readonly idMappingTableInputSource: ReadonlyArray<IdMappingTableInputSource>;
};

export const IdMappingTableSchemaTypeProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      idMappingTableInputSource: Schema_Array(IdMappingTableInputSource).check(
        Schema_isMinLength(2),
        Schema_isMaxLength(2),
      ),
      idMappingTableId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
    }).annotate({ identifier: "IdMappingTableSchemaTypeProperties" }),
  );

export type IdMappingTableSchemaTypeProperties = {
  readonly idMappingTableInputSource: ReadonlyArray<IdMappingTableInputSource>;
  readonly idMappingTableId?: typeof Schema_String.Type;
};

export const InheritedAllowedAdditionalAnalyses =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      value: Schema_Array(
        Schema_String.check(Schema_isMaxCodePoints(256), schemaPattern_39),
      ).check(Schema_isMinLength(0), Schema_isMaxLength(25)),
      sources: Schema_Array(InheritedAllowedAdditionalAnalysesSource),
    }).annotate({ identifier: "InheritedAllowedAdditionalAnalyses" }),
  );

export type InheritedAllowedAdditionalAnalyses = {
  readonly value: ReadonlyArray<typeof Schema_String.Type>;
  readonly sources: ReadonlyArray<InheritedAllowedAdditionalAnalysesSource>;
};

export const InheritedAllowedResultReceivers = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      value: Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_11,
        ),
      ),
      sources: Schema_Array(InheritedAllowedResultReceiversSource),
    }).annotate({ identifier: "InheritedAllowedResultReceivers" }),
);

export type InheritedAllowedResultReceivers = {
  readonly value: ReadonlyArray<typeof Schema_String.Type>;
  readonly sources: ReadonlyArray<InheritedAllowedResultReceiversSource>;
};

export const InheritedDisallowedOutputColumns =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      value: Schema_Array(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_8,
        ),
      ),
      columnLineage: Schema_Array(ColumnLineageEntry),
    }).annotate({ identifier: "InheritedDisallowedOutputColumns" }),
  );

export type InheritedDisallowedOutputColumns = {
  readonly value: ReadonlyArray<typeof Schema_String.Type>;
  readonly columnLineage: ReadonlyArray<ColumnLineageEntry>;
};

export const MembershipPaymentConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      queryCompute: MembershipQueryComputePaymentConfig,
      machineLearning: Schema_optionalKey(
        optionalRestJsonMember(MembershipMLPaymentConfig),
      ),
      jobCompute: Schema_optionalKey(
        optionalRestJsonMember(MembershipJobComputePaymentConfig),
      ),
    }).annotate({ identifier: "MembershipPaymentConfiguration" }),
);

export type MembershipPaymentConfiguration = {
  readonly queryCompute: MembershipQueryComputePaymentConfig;
  readonly machineLearning?: MembershipMLPaymentConfig;
  readonly jobCompute?: MembershipJobComputePaymentConfig;
};

export const UpdateMembershipPaymentConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      queryCompute: Schema_optionalKey(
        optionalRestJsonMember(MembershipQueryComputePaymentConfig),
      ),
      machineLearning: Schema_optionalKey(
        optionalRestJsonMember(MembershipMLPaymentConfig),
      ),
      jobCompute: Schema_optionalKey(
        optionalRestJsonMember(MembershipJobComputePaymentConfig),
      ),
    }).annotate({ identifier: "UpdateMembershipPaymentConfiguration" }),
  );

export type UpdateMembershipPaymentConfiguration = {
  readonly queryCompute?: MembershipQueryComputePaymentConfig;
  readonly machineLearning?: MembershipMLPaymentConfig;
  readonly jobCompute?: MembershipJobComputePaymentConfig;
};

export const AnalysisLogExportResultConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      outputConfiguration: AnalysisLogExportOutputConfiguration,
    }).annotate({ identifier: "AnalysisLogExportResultConfiguration" }),
  );

export type AnalysisLogExportResultConfiguration = {
  readonly outputConfiguration: AnalysisLogExportOutputConfiguration;
};

export const ProtectedJobResultConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      outputConfiguration: ProtectedJobOutputConfigurationInput,
    }).annotate({ identifier: "ProtectedJobResultConfigurationInput" }),
  );

export type ProtectedJobResultConfigurationInput = {
  readonly outputConfiguration: ProtectedJobOutputConfigurationInput;
};

export const AnalysisSourceMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        artifacts: AnalysisTemplateArtifactMetadata,
      }).annotate({ title: "artifacts" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AnalysisSourceMetadata" }),
);

export type AnalysisSourceMetadata = {
  readonly artifacts: AnalysisTemplateArtifactMetadata;
};

export const SchemaStatusDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: SchemaStatus,
    reasons: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SchemaStatusReason)),
    ),
    analysisRuleType: Schema_optionalKey(
      optionalRestJsonMember(AnalysisRuleType),
    ),
    configurations: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SchemaConfiguration)),
    ),
    analysisType: AnalysisType,
  }).annotate({ identifier: "SchemaStatusDetail" }),
);

export type SchemaStatusDetail = {
  readonly status: SchemaStatus;
  readonly reasons?: ReadonlyArray<SchemaStatusReason>;
  readonly analysisRuleType?: AnalysisRuleType;
  readonly configurations?: ReadonlyArray<SchemaConfiguration>;
  readonly analysisType: AnalysisType;
};

export const AnalysisTemplateArtifacts = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    entryPoint: AnalysisTemplateArtifact,
    additionalArtifacts: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AnalysisTemplateArtifact).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
    roleArn: Schema_String.check(
      Schema_isMinCodePoints(32),
      Schema_isMaxCodePoints(512),
      schemaPattern_9,
    ),
  }).annotate({ identifier: "AnalysisTemplateArtifacts" }),
);

export type AnalysisTemplateArtifacts = {
  readonly entryPoint: AnalysisTemplateArtifact;
  readonly additionalArtifacts?: ReadonlyArray<AnalysisTemplateArtifact>;
  readonly roleArn: typeof Schema_String.Type;
};

export const ApprovalStatuses = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ApprovalStatusDetails).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_11,
      ),
    ).annotate({
      identifier: "ApprovalStatuses",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ApprovalStatuses = Readonly<
  Record<typeof Schema_String.Type, ApprovalStatusDetails>
>;

export const SnowflakeTableReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    secretArn: Schema_String.check(
      Schema_isMaxCodePoints(256),
      schemaPattern_29,
    ),
    accountIdentifier: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(256),
      schemaPattern_30,
    ),
    databaseName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_31,
    ),
    tableName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_31,
    ),
    schemaName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_31,
    ),
    tableSchema: SnowflakeTableSchema,
  }).annotate({ identifier: "SnowflakeTableReference" }),
);

export type SnowflakeTableReference = {
  readonly secretArn: typeof Schema_String.Type;
  readonly accountIdentifier: typeof Schema_String.Type;
  readonly databaseName: typeof Schema_String.Type;
  readonly tableName: typeof Schema_String.Type;
  readonly schemaName: typeof Schema_String.Type;
  readonly tableSchema: SnowflakeTableSchema;
};

export const DatabricksTableReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    schemaName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_36,
    ),
    tableName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_36,
    ),
    workspaceUrl: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(256),
      schemaPattern_37,
    ),
    connectionType: DatabricksConnectionType,
  }).annotate({ identifier: "DatabricksTableReference" }),
);

export type DatabricksTableReference = {
  readonly schemaName: typeof Schema_String.Type;
  readonly tableName: typeof Schema_String.Type;
  readonly workspaceUrl: typeof Schema_String.Type;
  readonly connectionType: DatabricksConnectionType;
};

export const InheritedAdditionalAnalyses = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      value: AdditionalAnalyses,
      sources: Schema_Array(InheritedAdditionalAnalysesSource),
    }).annotate({ identifier: "InheritedAdditionalAnalyses" }),
);

export type InheritedAdditionalAnalyses = {
  readonly value: AdditionalAnalyses;
  readonly sources: ReadonlyArray<InheritedAdditionalAnalysesSource>;
};

export const MembershipProtectedQueryOutputConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          s3: ProtectedQueryS3OutputConfiguration,
        }).annotate({ title: "s3" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "MembershipProtectedQueryOutputConfiguration" }),
  );

export type MembershipProtectedQueryOutputConfiguration = {
  readonly s3: ProtectedQueryS3OutputConfiguration;
};

export const ProtectedQueryDistributeOutputConfigurationLocation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          s3: ProtectedQueryS3OutputConfiguration,
        }).annotate({ title: "s3" }),
        Schema_Struct({
          member: ProtectedQueryMemberOutputConfiguration,
        }).annotate({ title: "member" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({
      identifier: "ProtectedQueryDistributeOutputConfigurationLocation",
    }),
  );

export type ProtectedQueryDistributeOutputConfigurationLocation =
  | {
      readonly s3: ProtectedQueryS3OutputConfiguration;
    }
  | {
      readonly member: ProtectedQueryMemberOutputConfiguration;
    };

export const MembershipProtectedJobOutputConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          s3: ProtectedJobS3OutputConfigurationInput,
        }).annotate({ title: "s3" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "MembershipProtectedJobOutputConfiguration" }),
  );

export type MembershipProtectedJobOutputConfiguration = {
  readonly s3: ProtectedJobS3OutputConfigurationInput;
};

export const AccessBudgetsPrivacyTemplateParametersInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      budgetParameters: Schema_Array(BudgetParameter).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(2),
      ),
      resourceArn: Schema_String.check(
        Schema_isMaxCodePoints(200),
        schemaPattern_12,
      ),
    }).annotate({ identifier: "AccessBudgetsPrivacyTemplateParametersInput" }),
  );

export type AccessBudgetsPrivacyTemplateParametersInput = {
  readonly budgetParameters: ReadonlyArray<BudgetParameter>;
  readonly resourceArn: typeof Schema_String.Type;
};

export const AccessBudgetsPrivacyTemplateUpdateParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      budgetParameters: Schema_Array(BudgetParameter).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(2),
      ),
    }).annotate({ identifier: "AccessBudgetsPrivacyTemplateUpdateParameters" }),
  );

export type AccessBudgetsPrivacyTemplateUpdateParameters = {
  readonly budgetParameters: ReadonlyArray<BudgetParameter>;
};

export const AccessBudgetsPrivacyTemplateParametersOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      budgetParameters: Schema_Array(BudgetParameter).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(2),
      ),
      resourceArn: Schema_String.check(
        Schema_isMaxCodePoints(200),
        schemaPattern_12,
      ),
    }).annotate({ identifier: "AccessBudgetsPrivacyTemplateParametersOutput" }),
  );

export type AccessBudgetsPrivacyTemplateParametersOutput = {
  readonly budgetParameters: ReadonlyArray<BudgetParameter>;
  readonly resourceArn: typeof Schema_String.Type;
};

export const AccessBudget = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMaxCodePoints(200),
      schemaPattern_12,
    ),
    details: Schema_Array(AccessBudgetDetails).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(2),
    ),
    aggregateRemainingBudget: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "AccessBudget" }),
);

export type AccessBudget = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly details: ReadonlyArray<AccessBudgetDetails>;
  readonly aggregateRemainingBudget: typeof Schema_Number.Type;
};

export const ProtectedJobResultConfigurationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      outputConfiguration: ProtectedJobOutputConfigurationOutput,
    }).annotate({ identifier: "ProtectedJobResultConfigurationOutput" }),
  );

export type ProtectedJobResultConfigurationOutput = {
  readonly outputConfiguration: ProtectedJobOutputConfigurationOutput;
};

export const ProtectedJobResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    output: ProtectedJobOutput,
  }).annotate({ identifier: "ProtectedJobResult" }),
);

export type ProtectedJobResult = {
  readonly output: ProtectedJobOutput;
};

export const ProtectedQueryOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        s3: ProtectedQueryS3Output,
      }).annotate({ title: "s3" }),
      Schema_Struct({
        memberList: Schema_Array(ProtectedQuerySingleMemberOutput),
      }).annotate({ title: "memberList" }),
      Schema_Struct({
        distribute: ProtectedQueryDistributeOutput,
      }).annotate({ title: "distribute" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ProtectedQueryOutput" }),
);

export type ProtectedQueryOutput =
  | {
      readonly s3: ProtectedQueryS3Output;
    }
  | {
      readonly memberList: ReadonlyArray<ProtectedQuerySingleMemberOutput>;
    }
  | {
      readonly distribute: ProtectedQueryDistributeOutput;
    };

export const DifferentialPrivacyParameters = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      sensitivityParameters: Schema_Array(
        DifferentialPrivacySensitivityParameters,
      ),
    }).annotate({ identifier: "DifferentialPrivacyParameters" }),
);

export type DifferentialPrivacyParameters = {
  readonly sensitivityParameters: ReadonlyArray<DifferentialPrivacySensitivityParameters>;
};

export const DifferentialPrivacyPrivacyImpact =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      aggregations: Schema_Array(DifferentialPrivacyPreviewAggregation),
    }).annotate({ identifier: "DifferentialPrivacyPrivacyImpact" }),
  );

export type DifferentialPrivacyPrivacyImpact = {
  readonly aggregations: ReadonlyArray<DifferentialPrivacyPreviewAggregation>;
};

export const DifferentialPrivacyPrivacyBudget =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      aggregations: Schema_Array(DifferentialPrivacyPrivacyBudgetAggregation),
      epsilon: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
    }).annotate({ identifier: "DifferentialPrivacyPrivacyBudget" }),
  );

export type DifferentialPrivacyPrivacyBudget = {
  readonly aggregations: ReadonlyArray<DifferentialPrivacyPrivacyBudgetAggregation>;
  readonly epsilon: typeof Schema_Number.Type;
};

export const ProtectedJobReceiverConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      analysisType: ProtectedJobAnalysisType,
      configurationDetails: Schema_optionalKey(
        optionalRestJsonMember(ProtectedJobConfigurationDetails),
      ),
    }).annotate({ identifier: "ProtectedJobReceiverConfiguration" }),
  );

export type ProtectedJobReceiverConfiguration = {
  readonly analysisType: ProtectedJobAnalysisType;
  readonly configurationDetails?: ProtectedJobConfigurationDetails;
};

export const ReceiverConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    analysisType: AnalysisType,
    configurationDetails: Schema_optionalKey(
      optionalRestJsonMember(ConfigurationDetails),
    ),
  }).annotate({ identifier: "ReceiverConfiguration" }),
);

export type ReceiverConfiguration = {
  readonly analysisType: AnalysisType;
  readonly configurationDetails?: ConfigurationDetails;
};

export const WorkerComputeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_suspend(
          (): Schema_Codec<WorkerComputeType> => WorkerComputeType,
        ).annotate({ default: "CR.1X" }),
      ),
    ),
    number: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 16 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(2).annotate({
            expected: "a value greater than or equal to 2",
          }),
          Schema_isLessThanOrEqualTo(1024).annotate({
            expected: "a value less than or equal to 1024",
          }),
        ),
      ),
    ),
    properties: Schema_optionalKey(
      optionalRestJsonMember(WorkerComputeConfigurationProperties),
    ),
  }).annotate({ identifier: "WorkerComputeConfiguration" }),
);

export type WorkerComputeConfiguration = {
  readonly type?: WorkerComputeType;
  readonly number?: typeof Schema_Number.Type;
  readonly properties?: WorkerComputeConfigurationProperties;
};

export const ProtectedJobWorkerComputeConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      type: ProtectedJobWorkerComputeType,
      number: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(4).annotate({
          expected: "a value greater than or equal to 4",
        }),
        Schema_isLessThanOrEqualTo(1024).annotate({
          expected: "a value less than or equal to 1024",
        }),
      ),
      properties: Schema_optionalKey(
        optionalRestJsonMember(WorkerComputeConfigurationProperties),
      ),
    }).annotate({ identifier: "ProtectedJobWorkerComputeConfiguration" }),
  );

export type ProtectedJobWorkerComputeConfiguration = {
  readonly type: ProtectedJobWorkerComputeType;
  readonly number: typeof Schema_Number.Type;
  readonly properties?: WorkerComputeConfigurationProperties;
};

export const ColumnClassificationDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      columnMapping: Schema_Array(SyntheticDataColumnProperties).check(
        Schema_isMinLength(5),
        Schema_isMaxLength(1000),
      ),
    }).annotate({ identifier: "ColumnClassificationDetails" }),
);

export type ColumnClassificationDetails = {
  readonly columnMapping: ReadonlyArray<SyntheticDataColumnProperties>;
};

export const AnalysisRuleAggregation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    aggregateColumns: Schema_Array(AggregateColumn).check(
      Schema_isMinLength(1),
    ),
    joinColumns: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(127),
        schemaPattern_8,
      ),
    ),
    joinRequired: Schema_optionalKey(
      optionalRestJsonMember(JoinRequiredOption),
    ),
    allowedJoinOperators: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(JoinOperator).check(Schema_isMaxLength(2)),
      ),
    ),
    dimensionColumns: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(127),
        schemaPattern_8,
      ),
    ),
    scalarFunctions: Schema_Array(ScalarFunctions),
    outputConstraints: Schema_Array(AggregationConstraint).check(
      Schema_isMinLength(1),
    ),
    additionalAnalyses: Schema_optionalKey(
      optionalRestJsonMember(AdditionalAnalyses),
    ),
  }).annotate({ identifier: "AnalysisRuleAggregation" }),
);

export type AnalysisRuleAggregation = {
  readonly aggregateColumns: ReadonlyArray<AggregateColumn>;
  readonly joinColumns: ReadonlyArray<typeof Schema_String.Type>;
  readonly joinRequired?: JoinRequiredOption;
  readonly allowedJoinOperators?: ReadonlyArray<JoinOperator>;
  readonly dimensionColumns: ReadonlyArray<typeof Schema_String.Type>;
  readonly scalarFunctions: ReadonlyArray<ScalarFunctions>;
  readonly outputConstraints: ReadonlyArray<AggregationConstraint>;
  readonly additionalAnalyses?: AdditionalAnalyses;
};

export const ConsolidatedPolicyAggregation = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      aggregateColumns: Schema_Array(AggregateColumn).check(
        Schema_isMinLength(1),
      ),
      joinColumns: Schema_Array(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_8,
        ),
      ),
      joinRequired: Schema_optionalKey(
        optionalRestJsonMember(JoinRequiredOption),
      ),
      allowedJoinOperators: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(JoinOperator).check(Schema_isMaxLength(2)),
        ),
      ),
      dimensionColumns: Schema_Array(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(127),
          schemaPattern_8,
        ),
      ),
      scalarFunctions: Schema_Array(ScalarFunctions),
      outputConstraints: Schema_Array(AggregationConstraint).check(
        Schema_isMinLength(1),
      ),
      additionalAnalyses: Schema_optionalKey(
        optionalRestJsonMember(AdditionalAnalyses),
      ),
      allowedResultReceivers: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(12),
              Schema_isMaxCodePoints(12),
              schemaPattern_11,
            ),
          ),
        ),
      ),
      allowedAdditionalAnalyses: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(Schema_isMaxCodePoints(256), schemaPattern_39),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(25)),
        ),
      ),
    }).annotate({ identifier: "ConsolidatedPolicyAggregation" }),
);

export type ConsolidatedPolicyAggregation = {
  readonly aggregateColumns: ReadonlyArray<AggregateColumn>;
  readonly joinColumns: ReadonlyArray<typeof Schema_String.Type>;
  readonly joinRequired?: JoinRequiredOption;
  readonly allowedJoinOperators?: ReadonlyArray<JoinOperator>;
  readonly dimensionColumns: ReadonlyArray<typeof Schema_String.Type>;
  readonly scalarFunctions: ReadonlyArray<ScalarFunctions>;
  readonly outputConstraints: ReadonlyArray<AggregationConstraint>;
  readonly additionalAnalyses?: AdditionalAnalyses;
  readonly allowedResultReceivers?: ReadonlyArray<typeof Schema_String.Type>;
  readonly allowedAdditionalAnalyses?: ReadonlyArray<typeof Schema_String.Type>;
};

export const AnalysisRuleCustom = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    allowedAnalyses: Schema_Array(
      Schema_String.check(Schema_isMaxCodePoints(200), schemaPattern_38),
    ).check(Schema_isMinLength(0)),
    allowedAnalysisProviders: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_11,
          ),
        ).check(Schema_isMinLength(0)),
      ),
    ),
    additionalAnalyses: Schema_optionalKey(
      optionalRestJsonMember(AdditionalAnalyses),
    ),
    disallowedOutputColumns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(127),
            schemaPattern_8,
          ),
        ),
      ),
    ),
    differentialPrivacy: Schema_optionalKey(
      optionalRestJsonMember(DifferentialPrivacyConfiguration),
    ),
    aggregationThresholds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AggregationThreshold).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
    comparisonControls: Schema_optionalKey(
      optionalRestJsonMember(ComparisonControls),
    ),
    allowedResultReceivers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_11,
          ),
        ),
      ),
    ),
    allowedAdditionalAnalyses: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(Schema_isMaxCodePoints(256), schemaPattern_39),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(25)),
      ),
    ),
  }).annotate({ identifier: "AnalysisRuleCustom" }),
);

export type AnalysisRuleCustom = {
  readonly allowedAnalyses: ReadonlyArray<typeof Schema_String.Type>;
  readonly allowedAnalysisProviders?: ReadonlyArray<typeof Schema_String.Type>;
  readonly additionalAnalyses?: AdditionalAnalyses;
  readonly disallowedOutputColumns?: ReadonlyArray<typeof Schema_String.Type>;
  readonly differentialPrivacy?: DifferentialPrivacyConfiguration;
  readonly aggregationThresholds?: ReadonlyArray<AggregationThreshold>;
  readonly comparisonControls?: ComparisonControls;
  readonly allowedResultReceivers?: ReadonlyArray<typeof Schema_String.Type>;
  readonly allowedAdditionalAnalyses?: ReadonlyArray<typeof Schema_String.Type>;
};

export const IntermediateTableAnalysisRuleCustom =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      allowedAnalyses: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(Schema_isMaxCodePoints(200), schemaPattern_38),
          ),
        ),
      ),
      additionalAnalyses: Schema_optionalKey(
        optionalRestJsonMember(AdditionalAnalyses),
      ),
      allowedAdditionalAnalyses: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(Schema_isMaxCodePoints(256), schemaPattern_39),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(25)),
        ),
      ),
      allowedAnalysisProviders: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(12),
              Schema_isMaxCodePoints(12),
              schemaPattern_11,
            ),
          ),
        ),
      ),
      allowedResultReceivers: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(12),
              Schema_isMaxCodePoints(12),
              schemaPattern_11,
            ),
          ),
        ),
      ),
      differentialPrivacy: Schema_optionalKey(
        optionalRestJsonMember(DifferentialPrivacyConfiguration),
      ),
      disallowedOutputColumns: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(127),
              schemaPattern_8,
            ),
          ),
        ),
      ),
      aggregationThresholds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(AggregationThreshold).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(1),
          ),
        ),
      ),
      comparisonControls: Schema_optionalKey(
        optionalRestJsonMember(ComparisonControls),
      ),
    }).annotate({ identifier: "IntermediateTableAnalysisRuleCustom" }),
  );

export type IntermediateTableAnalysisRuleCustom = {
  readonly allowedAnalyses?: ReadonlyArray<typeof Schema_String.Type>;
  readonly additionalAnalyses?: AdditionalAnalyses;
  readonly allowedAdditionalAnalyses?: ReadonlyArray<typeof Schema_String.Type>;
  readonly allowedAnalysisProviders?: ReadonlyArray<typeof Schema_String.Type>;
  readonly allowedResultReceivers?: ReadonlyArray<typeof Schema_String.Type>;
  readonly differentialPrivacy?: DifferentialPrivacyConfiguration;
  readonly disallowedOutputColumns?: ReadonlyArray<typeof Schema_String.Type>;
  readonly aggregationThresholds?: ReadonlyArray<AggregationThreshold>;
  readonly comparisonControls?: ComparisonControls;
};

export const ConsolidatedPolicyCustom = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    allowedAnalyses: Schema_Array(
      Schema_String.check(Schema_isMaxCodePoints(200), schemaPattern_38),
    ).check(Schema_isMinLength(0)),
    allowedAnalysisProviders: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_11,
          ),
        ).check(Schema_isMinLength(0)),
      ),
    ),
    additionalAnalyses: Schema_optionalKey(
      optionalRestJsonMember(AdditionalAnalyses),
    ),
    disallowedOutputColumns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(127),
            schemaPattern_8,
          ),
        ),
      ),
    ),
    differentialPrivacy: Schema_optionalKey(
      optionalRestJsonMember(DifferentialPrivacyConfiguration),
    ),
    aggregationThresholds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AggregationThreshold).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
    comparisonControls: Schema_optionalKey(
      optionalRestJsonMember(ComparisonControls),
    ),
    allowedResultReceivers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_11,
          ),
        ),
      ),
    ),
    allowedAdditionalAnalyses: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(Schema_isMaxCodePoints(256), schemaPattern_39),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(25)),
      ),
    ),
  }).annotate({ identifier: "ConsolidatedPolicyCustom" }),
);

export type ConsolidatedPolicyCustom = {
  readonly allowedAnalyses: ReadonlyArray<typeof Schema_String.Type>;
  readonly allowedAnalysisProviders?: ReadonlyArray<typeof Schema_String.Type>;
  readonly additionalAnalyses?: AdditionalAnalyses;
  readonly disallowedOutputColumns?: ReadonlyArray<typeof Schema_String.Type>;
  readonly differentialPrivacy?: DifferentialPrivacyConfiguration;
  readonly aggregationThresholds?: ReadonlyArray<AggregationThreshold>;
  readonly comparisonControls?: ComparisonControls;
  readonly allowedResultReceivers?: ReadonlyArray<typeof Schema_String.Type>;
  readonly allowedAdditionalAnalyses?: ReadonlyArray<typeof Schema_String.Type>;
};

export const AnalysisRuleIdMappingTable = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    joinColumns: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(127),
        schemaPattern_8,
      ),
    ).check(Schema_isMinLength(2), Schema_isMaxLength(2)),
    queryConstraints: Schema_Array(QueryConstraint).check(
      Schema_isMaxLength(1),
    ),
    dimensionColumns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(127),
            schemaPattern_8,
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "AnalysisRuleIdMappingTable" }),
);

export type AnalysisRuleIdMappingTable = {
  readonly joinColumns: ReadonlyArray<typeof Schema_String.Type>;
  readonly queryConstraints: ReadonlyArray<QueryConstraint>;
  readonly dimensionColumns?: ReadonlyArray<typeof Schema_String.Type>;
};

export const MemberSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern_11,
    ),
    memberAbilities: Schema_Array(MemberAbility).check(
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
    mlMemberAbilities: Schema_optionalKey(
      optionalRestJsonMember(MLMemberAbilities),
    ),
    displayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_5,
    ),
    paymentConfiguration: Schema_optionalKey(
      optionalRestJsonMember(PaymentConfiguration),
    ),
  }).annotate({ identifier: "MemberSpecification" }),
);

export type MemberSpecification = {
  readonly accountId: typeof Schema_String.Type;
  readonly memberAbilities: ReadonlyArray<MemberAbility>;
  readonly mlMemberAbilities?: MLMemberAbilities;
  readonly displayName: typeof Schema_String.Type;
  readonly paymentConfiguration?: PaymentConfiguration;
};

export const MemberSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern_11,
    ),
    status: MemberStatus,
    displayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_5,
    ),
    abilities: Schema_Array(MemberAbility).check(
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
    mlAbilities: Schema_optionalKey(optionalRestJsonMember(MLMemberAbilities)),
    createTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    membershipId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    membershipArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(100), schemaPattern_17),
      ),
    ),
    paymentConfiguration: PaymentConfiguration,
  }).annotate({ identifier: "MemberSummary" }),
);

export type MemberSummary = {
  readonly accountId: typeof Schema_String.Type;
  readonly status: MemberStatus;
  readonly displayName: typeof Schema_String.Type;
  readonly abilities: ReadonlyArray<MemberAbility>;
  readonly mlAbilities?: MLMemberAbilities;
  readonly createTime: typeof Schema_Number.Type;
  readonly updateTime: typeof Schema_Number.Type;
  readonly membershipId?: typeof Schema_String.Type;
  readonly membershipArn?: typeof Schema_String.Type;
  readonly paymentConfiguration: PaymentConfiguration;
};

export const MemberChangeSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern_11,
    ),
    memberAbilities: Schema_Array(MemberAbility).check(
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
    mlMemberAbilities: Schema_optionalKey(
      optionalRestJsonMember(MLMemberAbilities),
    ),
    paymentConfiguration: Schema_optionalKey(
      optionalRestJsonMember(PaymentConfiguration),
    ),
    displayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_5,
        ),
      ),
    ),
  }).annotate({ identifier: "MemberChangeSpecification" }),
);

export type MemberChangeSpecification = {
  readonly accountId: typeof Schema_String.Type;
  readonly memberAbilities: ReadonlyArray<MemberAbility>;
  readonly mlMemberAbilities?: MLMemberAbilities;
  readonly paymentConfiguration?: PaymentConfiguration;
  readonly displayName?: typeof Schema_String.Type;
};

export const CreateConfiguredTableAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      configuredTableAssociation: ConfiguredTableAssociation,
    }),
  );

export type CreateConfiguredTableAssociationResponseContent = {
  readonly configuredTableAssociation: ConfiguredTableAssociation;
};

export const GetConfiguredTableAssociationResponseContent =
  CreateConfiguredTableAssociationResponseContent;

export type GetConfiguredTableAssociationResponseContent = {
  readonly configuredTableAssociation: ConfiguredTableAssociation;
};

export const UpdateConfiguredTableAssociationResponseContent =
  CreateConfiguredTableAssociationResponseContent;

export type UpdateConfiguredTableAssociationResponseContent = {
  readonly configuredTableAssociation: ConfiguredTableAssociation;
};

export const CreateConfiguredTableAssociationAnalysisRuleInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      configuredTableAssociationIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      analysisRuleType: ConfiguredTableAssociationAnalysisRuleType,
      analysisRulePolicy: ConfiguredTableAssociationAnalysisRulePolicy,
    }),
  );

export type CreateConfiguredTableAssociationAnalysisRuleInput = {
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly configuredTableAssociationIdentifier: typeof Schema_String.Type;
  readonly analysisRuleType: ConfiguredTableAssociationAnalysisRuleType;
  readonly analysisRulePolicy: ConfiguredTableAssociationAnalysisRulePolicy;
};

export const UpdateConfiguredTableAssociationAnalysisRuleInput =
  CreateConfiguredTableAssociationAnalysisRuleInput;

export type UpdateConfiguredTableAssociationAnalysisRuleInput = {
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly configuredTableAssociationIdentifier: typeof Schema_String.Type;
  readonly analysisRuleType: ConfiguredTableAssociationAnalysisRuleType;
  readonly analysisRulePolicy: ConfiguredTableAssociationAnalysisRulePolicy;
};

export const ConfiguredTableAssociationAnalysisRule =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      configuredTableAssociationId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      configuredTableAssociationArn: Schema_String.check(
        Schema_isMaxCodePoints(100),
        schemaPattern_20,
      ),
      policy: ConfiguredTableAssociationAnalysisRulePolicy,
      type: ConfiguredTableAssociationAnalysisRuleType,
      createTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updateTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }).annotate({ identifier: "ConfiguredTableAssociationAnalysisRule" }),
  );

export type ConfiguredTableAssociationAnalysisRule = {
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly configuredTableAssociationId: typeof Schema_String.Type;
  readonly configuredTableAssociationArn: typeof Schema_String.Type;
  readonly policy: ConfiguredTableAssociationAnalysisRulePolicy;
  readonly type: ConfiguredTableAssociationAnalysisRuleType;
  readonly createTime: typeof Schema_Number.Type;
  readonly updateTime: typeof Schema_Number.Type;
};

export const CreateIdNamespaceAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      idNamespaceAssociation: IdNamespaceAssociation,
    }),
  );

export type CreateIdNamespaceAssociationResponseContent = {
  readonly idNamespaceAssociation: IdNamespaceAssociation;
};

export const GetIdNamespaceAssociationResponseContent =
  CreateIdNamespaceAssociationResponseContent;

export type GetIdNamespaceAssociationResponseContent = {
  readonly idNamespaceAssociation: IdNamespaceAssociation;
};

export const UpdateIdNamespaceAssociationResponseContent =
  CreateIdNamespaceAssociationResponseContent;

export type UpdateIdNamespaceAssociationResponseContent = {
  readonly idNamespaceAssociation: IdNamespaceAssociation;
};

export const GetCollaborationIdNamespaceAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      collaborationIdNamespaceAssociation: CollaborationIdNamespaceAssociation,
    }),
  );

export type GetCollaborationIdNamespaceAssociationResponseContent = {
  readonly collaborationIdNamespaceAssociation: CollaborationIdNamespaceAssociation;
};

export const ListCollaborationIdNamespaceAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(10240)),
        ),
      ),
      collaborationIdNamespaceAssociationSummaries: Schema_Array(
        CollaborationIdNamespaceAssociationSummary,
      ),
    }),
  );

export type ListCollaborationIdNamespaceAssociationsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly collaborationIdNamespaceAssociationSummaries: ReadonlyArray<CollaborationIdNamespaceAssociationSummary>;
};

export const ListIdNamespaceAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(10240)),
        ),
      ),
      idNamespaceAssociationSummaries: Schema_Array(
        IdNamespaceAssociationSummary,
      ),
    }),
  );

export type ListIdNamespaceAssociationsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly idNamespaceAssociationSummaries: ReadonlyArray<IdNamespaceAssociationSummary>;
};

export const IdMappingTable = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    arn: Schema_String.check(Schema_isMaxCodePoints(200), schemaPattern_22),
    inputReferenceConfig: IdMappingTableInputReferenceConfig,
    membershipId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    membershipArn: Schema_String.check(
      Schema_isMaxCodePoints(100),
      schemaPattern_17,
    ),
    collaborationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    collaborationArn: Schema_String.check(
      Schema_isMaxCodePoints(100),
      schemaPattern_14,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_4),
      ),
    ),
    name: Schema_String.check(Schema_isMaxCodePoints(128), schemaPattern_3),
    createTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    inputReferenceProperties: IdMappingTableInputReferenceProperties,
    kmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_10,
        ),
      ),
    ),
    childResources: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ChildResource)),
    ),
  }).annotate({ identifier: "IdMappingTable" }),
);

export type IdMappingTable = {
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly inputReferenceConfig: IdMappingTableInputReferenceConfig;
  readonly membershipId: typeof Schema_String.Type;
  readonly membershipArn: typeof Schema_String.Type;
  readonly collaborationId: typeof Schema_String.Type;
  readonly collaborationArn: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly createTime: typeof Schema_Number.Type;
  readonly updateTime: typeof Schema_Number.Type;
  readonly inputReferenceProperties: IdMappingTableInputReferenceProperties;
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly childResources?: ReadonlyArray<ChildResource>;
};

export const SchemaTypeProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        idMappingTable: IdMappingTableSchemaTypeProperties,
      }).annotate({ title: "idMappingTable" }),
      Schema_Struct({
        intermediateTable: IntermediateTableSchemaTypeProperties,
      }).annotate({ title: "intermediateTable" }),
      Schema_Struct({
        configuredTableAssociation:
          ConfiguredTableAssociationSchemaTypeProperties,
      }).annotate({ title: "configuredTableAssociation" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SchemaTypeProperties" }),
);

export type SchemaTypeProperties =
  | {
      readonly idMappingTable: IdMappingTableSchemaTypeProperties;
    }
  | {
      readonly intermediateTable: IntermediateTableSchemaTypeProperties;
    }
  | {
      readonly configuredTableAssociation: ConfiguredTableAssociationSchemaTypeProperties;
    };

export const MembershipSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    arn: Schema_String.check(Schema_isMaxCodePoints(100), schemaPattern_17),
    collaborationArn: Schema_String.check(
      Schema_isMaxCodePoints(100),
      schemaPattern_14,
    ),
    collaborationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    collaborationCreatorAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern_11,
    ),
    collaborationCreatorDisplayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_5,
    ),
    collaborationName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_5,
    ),
    createTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    status: MembershipStatus,
    memberAbilities: Schema_Array(MemberAbility).check(
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
    mlMemberAbilities: Schema_optionalKey(
      optionalRestJsonMember(MLMemberAbilities),
    ),
    paymentConfiguration: MembershipPaymentConfiguration,
  }).annotate({ identifier: "MembershipSummary" }),
);

export type MembershipSummary = {
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly collaborationArn: typeof Schema_String.Type;
  readonly collaborationId: typeof Schema_String.Type;
  readonly collaborationCreatorAccountId: typeof Schema_String.Type;
  readonly collaborationCreatorDisplayName: typeof Schema_String.Type;
  readonly collaborationName: typeof Schema_String.Type;
  readonly createTime: typeof Schema_Number.Type;
  readonly updateTime: typeof Schema_Number.Type;
  readonly status: MembershipStatus;
  readonly memberAbilities: ReadonlyArray<MemberAbility>;
  readonly mlMemberAbilities?: MLMemberAbilities;
  readonly paymentConfiguration: MembershipPaymentConfiguration;
};

export const StartAnalysisLogExportInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      analysisId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      analysisType: LogExportAnalysisType,
      resultConfiguration: AnalysisLogExportResultConfiguration,
    }),
);

export type StartAnalysisLogExportInput = {
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly analysisId: typeof Schema_String.Type;
  readonly analysisType: LogExportAnalysisType;
  readonly resultConfiguration: AnalysisLogExportResultConfiguration;
};

export const AnalysisLogExport = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    analysisLogExportId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    analysisId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    analysisType: LogExportAnalysisType,
    membershipId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    status: AnalysisLogExportStatus,
    resultConfiguration: AnalysisLogExportResultConfiguration,
    createTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    error: Schema_optionalKey(optionalRestJsonMember(AnalysisLogExportError)),
  }).annotate({ identifier: "AnalysisLogExport" }),
);

export type AnalysisLogExport = {
  readonly analysisLogExportId: typeof Schema_String.Type;
  readonly analysisId: typeof Schema_String.Type;
  readonly analysisType: LogExportAnalysisType;
  readonly membershipId: typeof Schema_String.Type;
  readonly status: AnalysisLogExportStatus;
  readonly resultConfiguration: AnalysisLogExportResultConfiguration;
  readonly createTime: typeof Schema_Number.Type;
  readonly updateTime: typeof Schema_Number.Type;
  readonly error?: AnalysisLogExportError;
};

export const AnalysisSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        text: Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500000),
        ),
      }).annotate({ title: "text" }),
      Schema_Struct({
        artifacts: AnalysisTemplateArtifacts,
      }).annotate({ title: "artifacts" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AnalysisSource" }),
);

export type AnalysisSource =
  | {
      readonly text: typeof Schema_String.Type;
    }
  | {
      readonly artifacts: AnalysisTemplateArtifacts;
    };

export const TableReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        glue: GlueTableReference,
      }).annotate({ title: "glue" }),
      Schema_Struct({
        snowflake: SnowflakeTableReference,
      }).annotate({ title: "snowflake" }),
      Schema_Struct({
        athena: AthenaTableReference,
      }).annotate({ title: "athena" }),
      Schema_Struct({
        databricks: DatabricksTableReference,
      }).annotate({ title: "databricks" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "TableReference" }),
);

export type TableReference =
  | {
      readonly glue: GlueTableReference;
    }
  | {
      readonly snowflake: SnowflakeTableReference;
    }
  | {
      readonly athena: AthenaTableReference;
    }
  | {
      readonly databricks: DatabricksTableReference;
    };

export const IntermediateTableInheritedConstraints =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      additionalAnalyses: Schema_optionalKey(
        optionalRestJsonMember(InheritedAdditionalAnalyses),
      ),
      allowedAdditionalAnalyses: Schema_optionalKey(
        optionalRestJsonMember(InheritedAllowedAdditionalAnalyses),
      ),
      allowedResultReceivers: Schema_optionalKey(
        optionalRestJsonMember(InheritedAllowedResultReceivers),
      ),
      disallowedOutputColumns: Schema_optionalKey(
        optionalRestJsonMember(InheritedDisallowedOutputColumns),
      ),
    }).annotate({ identifier: "IntermediateTableInheritedConstraints" }),
  );

export type IntermediateTableInheritedConstraints = {
  readonly additionalAnalyses?: InheritedAdditionalAnalyses;
  readonly allowedAdditionalAnalyses?: InheritedAllowedAdditionalAnalyses;
  readonly allowedResultReceivers?: InheritedAllowedResultReceivers;
  readonly disallowedOutputColumns?: InheritedDisallowedOutputColumns;
};

export const MembershipProtectedQueryResultConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      outputConfiguration: MembershipProtectedQueryOutputConfiguration,
      roleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(32),
            Schema_isMaxCodePoints(512),
            schemaPattern_9,
          ),
        ),
      ),
    }).annotate({ identifier: "MembershipProtectedQueryResultConfiguration" }),
  );

export type MembershipProtectedQueryResultConfiguration = {
  readonly outputConfiguration: MembershipProtectedQueryOutputConfiguration;
  readonly roleArn?: typeof Schema_String.Type;
};

export const ProtectedQueryDistributeOutputConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      locations: Schema_Array(
        ProtectedQueryDistributeOutputConfigurationLocation,
      ).check(Schema_isMinLength(1)),
    }).annotate({ identifier: "ProtectedQueryDistributeOutputConfiguration" }),
  );

export type ProtectedQueryDistributeOutputConfiguration = {
  readonly locations: ReadonlyArray<ProtectedQueryDistributeOutputConfigurationLocation>;
};

export const MembershipProtectedJobResultConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      outputConfiguration: MembershipProtectedJobOutputConfiguration,
      roleArn: Schema_String.check(
        Schema_isMinCodePoints(32),
        Schema_isMaxCodePoints(512),
        schemaPattern_9,
      ),
    }).annotate({ identifier: "MembershipProtectedJobResultConfiguration" }),
  );

export type MembershipProtectedJobResultConfiguration = {
  readonly outputConfiguration: MembershipProtectedJobOutputConfiguration;
  readonly roleArn: typeof Schema_String.Type;
};

export const PrivacyBudgetTemplateParametersInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          differentialPrivacy: DifferentialPrivacyTemplateParametersInput,
        }).annotate({ title: "differentialPrivacy" }),
        Schema_Struct({
          accessBudget: AccessBudgetsPrivacyTemplateParametersInput,
        }).annotate({ title: "accessBudget" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "PrivacyBudgetTemplateParametersInput" }),
  );

export type PrivacyBudgetTemplateParametersInput =
  | {
      readonly differentialPrivacy: DifferentialPrivacyTemplateParametersInput;
    }
  | {
      readonly accessBudget: AccessBudgetsPrivacyTemplateParametersInput;
    };

export const PrivacyBudgetTemplateUpdateParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          differentialPrivacy: DifferentialPrivacyTemplateUpdateParameters,
        }).annotate({ title: "differentialPrivacy" }),
        Schema_Struct({
          accessBudget: AccessBudgetsPrivacyTemplateUpdateParameters,
        }).annotate({ title: "accessBudget" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "PrivacyBudgetTemplateUpdateParameters" }),
  );

export type PrivacyBudgetTemplateUpdateParameters =
  | {
      readonly differentialPrivacy: DifferentialPrivacyTemplateUpdateParameters;
    }
  | {
      readonly accessBudget: AccessBudgetsPrivacyTemplateUpdateParameters;
    };

export const PrivacyBudgetTemplateParametersOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          differentialPrivacy: DifferentialPrivacyTemplateParametersOutput,
        }).annotate({ title: "differentialPrivacy" }),
        Schema_Struct({
          accessBudget: AccessBudgetsPrivacyTemplateParametersOutput,
        }).annotate({ title: "accessBudget" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "PrivacyBudgetTemplateParametersOutput" }),
  );

export type PrivacyBudgetTemplateParametersOutput =
  | {
      readonly differentialPrivacy: DifferentialPrivacyTemplateParametersOutput;
    }
  | {
      readonly accessBudget: AccessBudgetsPrivacyTemplateParametersOutput;
    };

export const ProtectedQueryResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    output: ProtectedQueryOutput,
  }).annotate({ identifier: "ProtectedQueryResult" }),
);

export type ProtectedQueryResult = {
  readonly output: ProtectedQueryOutput;
};

export const PrivacyImpact = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        differentialPrivacy: DifferentialPrivacyPrivacyImpact,
      }).annotate({ title: "differentialPrivacy" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "PrivacyImpact" }),
);

export type PrivacyImpact = {
  readonly differentialPrivacy: DifferentialPrivacyPrivacyImpact;
};

export const PrivacyBudget = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        differentialPrivacy: DifferentialPrivacyPrivacyBudget,
      }).annotate({ title: "differentialPrivacy" }),
      Schema_Struct({
        accessBudget: AccessBudget,
      }).annotate({ title: "accessBudget" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "PrivacyBudget" }),
);

export type PrivacyBudget =
  | {
      readonly differentialPrivacy: DifferentialPrivacyPrivacyBudget;
    }
  | {
      readonly accessBudget: AccessBudget;
    };

export const ProtectedJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    membershipId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    membershipArn: Schema_String.check(
      Schema_isMaxCodePoints(100),
      schemaPattern_17,
    ),
    createTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    status: ProtectedJobStatus,
    receiverConfigurations: Schema_Array(
      ProtectedJobReceiverConfiguration,
    ).annotate({ default: [] }),
    jobComputePayerAccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_11,
        ),
      ),
    ),
  }).annotate({ identifier: "ProtectedJobSummary" }),
);

export type ProtectedJobSummary = {
  readonly id: typeof Schema_String.Type;
  readonly membershipId: typeof Schema_String.Type;
  readonly membershipArn: typeof Schema_String.Type;
  readonly createTime: typeof Schema_Number.Type;
  readonly status: ProtectedJobStatus;
  readonly receiverConfigurations: ReadonlyArray<ProtectedJobReceiverConfiguration>;
  readonly jobComputePayerAccountId?: typeof Schema_String.Type;
};

export const ProtectedQuerySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    membershipId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    membershipArn: Schema_String.check(
      Schema_isMaxCodePoints(100),
      schemaPattern_17,
    ),
    createTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    status: ProtectedQueryStatus,
    receiverConfigurations: Schema_Array(ReceiverConfiguration).annotate({
      default: [],
    }),
    queryComputePayerAccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_11,
        ),
      ),
    ),
    intermediateTableConfiguration: Schema_optionalKey(
      optionalRestJsonMember(IntermediateTableOutputConfiguration),
    ),
  }).annotate({ identifier: "ProtectedQuerySummary" }),
);

export type ProtectedQuerySummary = {
  readonly id: typeof Schema_String.Type;
  readonly membershipId: typeof Schema_String.Type;
  readonly membershipArn: typeof Schema_String.Type;
  readonly createTime: typeof Schema_Number.Type;
  readonly status: ProtectedQueryStatus;
  readonly receiverConfigurations: ReadonlyArray<ReceiverConfiguration>;
  readonly queryComputePayerAccountId?: typeof Schema_String.Type;
  readonly intermediateTableConfiguration?: IntermediateTableOutputConfiguration;
};

export const IntermediateTableComputeConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          queryComputeConfiguration: WorkerComputeConfiguration,
        }).annotate({ title: "queryComputeConfiguration" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "IntermediateTableComputeConfiguration" }),
  );

export type IntermediateTableComputeConfiguration = {
  readonly queryComputeConfiguration: WorkerComputeConfiguration;
};

export const ComputeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        worker: WorkerComputeConfiguration,
      }).annotate({ title: "worker" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ComputeConfiguration" }),
);

export type ComputeConfiguration = {
  readonly worker: WorkerComputeConfiguration;
};

export const ProtectedJobComputeConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          worker: ProtectedJobWorkerComputeConfiguration,
        }).annotate({ title: "worker" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "ProtectedJobComputeConfiguration" }),
  );

export type ProtectedJobComputeConfiguration = {
  readonly worker: ProtectedJobWorkerComputeConfiguration;
};

export const MLSyntheticDataParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    epsilon: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0.0001).annotate({
        expected: "a value greater than or equal to 0.0001",
      }),
      Schema_isLessThanOrEqualTo(10).annotate({
        expected: "a value less than or equal to 10",
      }),
    ),
    maxMembershipInferenceAttackScore: Schema_Number.annotate({
      format: "double",
    }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0.5).annotate({
        expected: "a value greater than or equal to 0.5",
      }),
      Schema_isLessThanOrEqualTo(1).annotate({
        expected: "a value less than or equal to 1",
      }),
    ),
    columnClassification: ColumnClassificationDetails,
  }).annotate({ identifier: "MLSyntheticDataParameters" }),
);

export type MLSyntheticDataParameters = {
  readonly epsilon: typeof Schema_Number.Type;
  readonly maxMembershipInferenceAttackScore: typeof Schema_Number.Type;
  readonly columnClassification: ColumnClassificationDetails;
};

export const ConfiguredTableAnalysisRulePolicyV1 =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          list: AnalysisRuleList,
        }).annotate({ title: "list" }),
        Schema_Struct({
          aggregation: AnalysisRuleAggregation,
        }).annotate({ title: "aggregation" }),
        Schema_Struct({
          custom: AnalysisRuleCustom,
        }).annotate({ title: "custom" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "ConfiguredTableAnalysisRulePolicyV1" }),
  );

export type ConfiguredTableAnalysisRulePolicyV1 =
  | {
      readonly list: AnalysisRuleList;
    }
  | {
      readonly aggregation: AnalysisRuleAggregation;
    }
  | {
      readonly custom: AnalysisRuleCustom;
    };

export const IntermediateTableAnalysisRulePolicyV1 =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          custom: IntermediateTableAnalysisRuleCustom,
        }).annotate({ title: "custom" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "IntermediateTableAnalysisRulePolicyV1" }),
  );

export type IntermediateTableAnalysisRulePolicyV1 = {
  readonly custom: IntermediateTableAnalysisRuleCustom;
};

export const ConsolidatedPolicyV1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        list: ConsolidatedPolicyList,
      }).annotate({ title: "list" }),
      Schema_Struct({
        aggregation: ConsolidatedPolicyAggregation,
      }).annotate({ title: "aggregation" }),
      Schema_Struct({
        custom: ConsolidatedPolicyCustom,
      }).annotate({ title: "custom" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ConsolidatedPolicyV1" }),
);

export type ConsolidatedPolicyV1 =
  | {
      readonly list: ConsolidatedPolicyList;
    }
  | {
      readonly aggregation: ConsolidatedPolicyAggregation;
    }
  | {
      readonly custom: ConsolidatedPolicyCustom;
    };

export const AnalysisRulePolicyV1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        list: AnalysisRuleList,
      }).annotate({ title: "list" }),
      Schema_Struct({
        aggregation: AnalysisRuleAggregation,
      }).annotate({ title: "aggregation" }),
      Schema_Struct({
        custom: AnalysisRuleCustom,
      }).annotate({ title: "custom" }),
      Schema_Struct({
        idMappingTable: AnalysisRuleIdMappingTable,
      }).annotate({ title: "idMappingTable" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AnalysisRulePolicyV1" }),
);

export type AnalysisRulePolicyV1 =
  | {
      readonly list: AnalysisRuleList;
    }
  | {
      readonly aggregation: AnalysisRuleAggregation;
    }
  | {
      readonly custom: AnalysisRuleCustom;
    }
  | {
      readonly idMappingTable: AnalysisRuleIdMappingTable;
    };

export const CreateCollaborationInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    members: Schema_Array(MemberSpecification).check(Schema_isMinLength(0)),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_5,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ default: "" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(255),
          schemaPattern_6,
        ),
      ),
    ),
    creatorMemberAbilities: Schema_Array(MemberAbility).check(
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
    creatorMLMemberAbilities: Schema_optionalKey(
      optionalRestJsonMember(MLMemberAbilities),
    ),
    creatorDisplayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_5,
    ),
    dataEncryptionMetadata: Schema_optionalKey(
      optionalRestJsonMember(DataEncryptionMetadata),
    ),
    queryLogStatus: CollaborationQueryLogStatus,
    jobLogStatus: Schema_optionalKey(
      optionalRestJsonMember(CollaborationJobLogStatus),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    creatorPaymentConfiguration: Schema_optionalKey(
      optionalRestJsonMember(PaymentConfiguration),
    ),
    analyticsEngine: Schema_optionalKey(
      optionalRestJsonMember(AnalyticsEngine),
    ),
    autoApprovedChangeRequestTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AutoApprovedChangeType).check(
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    allowedResultRegions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(SupportedS3Region).check(
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    isMetricsEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }),
);

export type CreateCollaborationInput = {
  readonly members: ReadonlyArray<MemberSpecification>;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly creatorMemberAbilities: ReadonlyArray<MemberAbility>;
  readonly creatorMLMemberAbilities?: MLMemberAbilities;
  readonly creatorDisplayName: typeof Schema_String.Type;
  readonly dataEncryptionMetadata?: DataEncryptionMetadata;
  readonly queryLogStatus: CollaborationQueryLogStatus;
  readonly jobLogStatus?: CollaborationJobLogStatus;
  readonly tags?: TagMap;
  readonly creatorPaymentConfiguration?: PaymentConfiguration;
  readonly analyticsEngine?: AnalyticsEngine;
  readonly autoApprovedChangeRequestTypes?: ReadonlyArray<AutoApprovedChangeType>;
  readonly allowedResultRegions?: ReadonlyArray<SupportedS3Region>;
  readonly isMetricsEnabled?: typeof Schema_Boolean.Type;
};

export const ListMembersResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(10240)),
      ),
    ),
    memberSummaries: Schema_Array(MemberSummary),
  }),
);

export type ListMembersResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly memberSummaries: ReadonlyArray<MemberSummary>;
};

export const ChangeSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        member: MemberChangeSpecification,
      }).annotate({ title: "member" }),
      Schema_Struct({
        collaboration: CollaborationChangeSpecification,
      }).annotate({ title: "collaboration" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ChangeSpecification" }),
);

export type ChangeSpecification =
  | {
      readonly member: MemberChangeSpecification;
    }
  | {
      readonly collaboration: CollaborationChangeSpecification;
    };

export const CreateConfiguredTableAssociationAnalysisRuleResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      analysisRule: ConfiguredTableAssociationAnalysisRule,
    }),
  );

export type CreateConfiguredTableAssociationAnalysisRuleResponseContent = {
  readonly analysisRule: ConfiguredTableAssociationAnalysisRule;
};

export const GetConfiguredTableAssociationAnalysisRuleResponseContent =
  CreateConfiguredTableAssociationAnalysisRuleResponseContent;

export type GetConfiguredTableAssociationAnalysisRuleResponseContent = {
  readonly analysisRule: ConfiguredTableAssociationAnalysisRule;
};

export const UpdateConfiguredTableAssociationAnalysisRuleResponseContent =
  CreateConfiguredTableAssociationAnalysisRuleResponseContent;

export type UpdateConfiguredTableAssociationAnalysisRuleResponseContent = {
  readonly analysisRule: ConfiguredTableAssociationAnalysisRule;
};

export const CreateIdMappingTableResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      idMappingTable: IdMappingTable,
    }),
  );

export type CreateIdMappingTableResponseContent = {
  readonly idMappingTable: IdMappingTable;
};

export const GetIdMappingTableResponseContent =
  CreateIdMappingTableResponseContent;

export type GetIdMappingTableResponseContent = {
  readonly idMappingTable: IdMappingTable;
};

export const UpdateIdMappingTableResponseContent =
  CreateIdMappingTableResponseContent;

export type UpdateIdMappingTableResponseContent = {
  readonly idMappingTable: IdMappingTable;
};

export const Schema1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    columns: Schema_Array(Column),
    partitionKeys: Schema_Array(Column),
    analysisRuleTypes: Schema_Array(AnalysisRuleType),
    analysisMethod: Schema_optionalKey(optionalRestJsonMember(AnalysisMethod)),
    selectedAnalysisMethods: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SelectedAnalysisMethod)),
    ),
    creatorAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern_11,
    ),
    name: Schema_String.check(Schema_isMaxCodePoints(128), schemaPattern_3),
    collaborationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    collaborationArn: Schema_String.check(
      Schema_isMaxCodePoints(100),
      schemaPattern_14,
    ),
    description: Schema_String.check(
      Schema_isMaxCodePoints(255),
      schemaPattern_4,
    ),
    createTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    type: SchemaType,
    schemaStatusDetails: Schema_Array(SchemaStatusDetail).annotate({
      default: [],
    }),
    resourceArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(200), schemaPattern_15),
      ),
    ),
    schemaTypeProperties: Schema_optionalKey(
      optionalRestJsonMember(SchemaTypeProperties),
    ),
  }).annotate({ identifier: "Schema" }),
);

export type Schema1 = {
  readonly columns: ReadonlyArray<Column>;
  readonly partitionKeys: ReadonlyArray<Column>;
  readonly analysisRuleTypes: ReadonlyArray<AnalysisRuleType>;
  readonly analysisMethod?: AnalysisMethod;
  readonly selectedAnalysisMethods?: ReadonlyArray<SelectedAnalysisMethod>;
  readonly creatorAccountId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly collaborationId: typeof Schema_String.Type;
  readonly collaborationArn: typeof Schema_String.Type;
  readonly description: typeof Schema_String.Type;
  readonly createTime: typeof Schema_Number.Type;
  readonly updateTime: typeof Schema_Number.Type;
  readonly type: SchemaType;
  readonly schemaStatusDetails: ReadonlyArray<SchemaStatusDetail>;
  readonly resourceArn?: typeof Schema_String.Type;
  readonly schemaTypeProperties?: SchemaTypeProperties;
};

export const ListMembershipsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(10240)),
        ),
      ),
      membershipSummaries: Schema_Array(MembershipSummary),
    }),
);

export type ListMembershipsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly membershipSummaries: ReadonlyArray<MembershipSummary>;
};

export const GetAnalysisLogExportResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      analysisLogExport: AnalysisLogExport,
    }),
  );

export type GetAnalysisLogExportResponseContent = {
  readonly analysisLogExport: AnalysisLogExport;
};

export const StartAnalysisLogExportResponseContent =
  GetAnalysisLogExportResponseContent;

export type StartAnalysisLogExportResponseContent = {
  readonly analysisLogExport: AnalysisLogExport;
};

export const CreateConfiguredTableInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_5,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_4),
      ),
    ),
    tableReference: TableReference,
    allowedColumns: Schema_Array(
      Schema_String.check(Schema_isMaxCodePoints(128), schemaPattern_8),
    ).check(Schema_isMinLength(1)),
    analysisMethod: AnalysisMethod,
    selectedAnalysisMethods: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SelectedAnalysisMethod)),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateConfiguredTableInput = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly tableReference: TableReference;
  readonly allowedColumns: ReadonlyArray<typeof Schema_String.Type>;
  readonly analysisMethod: AnalysisMethod;
  readonly selectedAnalysisMethods?: ReadonlyArray<SelectedAnalysisMethod>;
  readonly tags?: TagMap;
};

export const UpdateConfiguredTableInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    configuredTableIdentifier: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_5,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_4),
      ),
    ),
    tableReference: Schema_optionalKey(optionalRestJsonMember(TableReference)),
    allowedColumns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(Schema_isMaxCodePoints(128), schemaPattern_8),
        ).check(Schema_isMinLength(1)),
      ),
    ),
    analysisMethod: Schema_optionalKey(optionalRestJsonMember(AnalysisMethod)),
    selectedAnalysisMethods: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SelectedAnalysisMethod)),
    ),
  }),
);

export type UpdateConfiguredTableInput = {
  readonly configuredTableIdentifier: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly tableReference?: TableReference;
  readonly allowedColumns?: ReadonlyArray<typeof Schema_String.Type>;
  readonly analysisMethod?: AnalysisMethod;
  readonly selectedAnalysisMethods?: ReadonlyArray<SelectedAnalysisMethod>;
};

export const ConfiguredTable = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    arn: Schema_String.check(Schema_isMaxCodePoints(100), schemaPattern_19),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_5,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_4),
      ),
    ),
    tableReference: TableReference,
    tableType: Schema_optionalKey(optionalRestJsonMember(TableReferenceType)),
    createTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    analysisRuleTypes: Schema_Array(ConfiguredTableAnalysisRuleType),
    analysisMethod: AnalysisMethod,
    allowedColumns: Schema_Array(
      Schema_String.check(Schema_isMaxCodePoints(128), schemaPattern_8),
    ).check(Schema_isMinLength(1)),
    selectedAnalysisMethods: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SelectedAnalysisMethod)),
    ),
  }).annotate({ identifier: "ConfiguredTable" }),
);

export type ConfiguredTable = {
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly tableReference: TableReference;
  readonly tableType?: TableReferenceType;
  readonly createTime: typeof Schema_Number.Type;
  readonly updateTime: typeof Schema_Number.Type;
  readonly analysisRuleTypes: ReadonlyArray<ConfiguredTableAnalysisRuleType>;
  readonly analysisMethod: AnalysisMethod;
  readonly allowedColumns: ReadonlyArray<typeof Schema_String.Type>;
  readonly selectedAnalysisMethods?: ReadonlyArray<SelectedAnalysisMethod>;
};

export const IntermediateTableActiveVersion = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      versionId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      analysisId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      analysisType: PopulateIntermediateTableAnalysisType,
      kmsKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_10,
          ),
        ),
      ),
      parameters: Schema_optionalKey(optionalRestJsonMember(ParameterMap)),
      inheritedConstraints: IntermediateTableInheritedConstraints,
      expirationTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "IntermediateTableActiveVersion" }),
);

export type IntermediateTableActiveVersion = {
  readonly versionId: typeof Schema_String.Type;
  readonly analysisId: typeof Schema_String.Type;
  readonly analysisType: PopulateIntermediateTableAnalysisType;
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly parameters?: ParameterMap;
  readonly inheritedConstraints: IntermediateTableInheritedConstraints;
  readonly expirationTime?: typeof Schema_Number.Type;
};

export const ProtectedQueryOutputConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          s3: ProtectedQueryS3OutputConfiguration,
        }).annotate({ title: "s3" }),
        Schema_Struct({
          member: ProtectedQueryMemberOutputConfiguration,
        }).annotate({ title: "member" }),
        Schema_Struct({
          distribute: ProtectedQueryDistributeOutputConfiguration,
        }).annotate({ title: "distribute" }),
        Schema_Struct({
          intermediateTable: IntermediateTableOutputConfiguration,
        }).annotate({ title: "intermediateTable" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "ProtectedQueryOutputConfiguration" }),
  );

export type ProtectedQueryOutputConfiguration =
  | {
      readonly s3: ProtectedQueryS3OutputConfiguration;
    }
  | {
      readonly member: ProtectedQueryMemberOutputConfiguration;
    }
  | {
      readonly distribute: ProtectedQueryDistributeOutputConfiguration;
    }
  | {
      readonly intermediateTable: IntermediateTableOutputConfiguration;
    };

export const CreateMembershipInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    collaborationIdentifier: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    queryLogStatus: MembershipQueryLogStatus,
    jobLogStatus: Schema_optionalKey(
      optionalRestJsonMember(MembershipJobLogStatus),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    defaultResultConfiguration: Schema_optionalKey(
      optionalRestJsonMember(MembershipProtectedQueryResultConfiguration),
    ),
    defaultJobResultConfiguration: Schema_optionalKey(
      optionalRestJsonMember(MembershipProtectedJobResultConfiguration),
    ),
    paymentConfiguration: Schema_optionalKey(
      optionalRestJsonMember(MembershipPaymentConfiguration),
    ),
    isMetricsEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }),
);

export type CreateMembershipInput = {
  readonly collaborationIdentifier: typeof Schema_String.Type;
  readonly queryLogStatus: MembershipQueryLogStatus;
  readonly jobLogStatus?: MembershipJobLogStatus;
  readonly tags?: TagMap;
  readonly defaultResultConfiguration?: MembershipProtectedQueryResultConfiguration;
  readonly defaultJobResultConfiguration?: MembershipProtectedJobResultConfiguration;
  readonly paymentConfiguration?: MembershipPaymentConfiguration;
  readonly isMetricsEnabled?: typeof Schema_Boolean.Type;
};

export const UpdateMembershipInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    membershipIdentifier: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    queryLogStatus: Schema_optionalKey(
      optionalRestJsonMember(MembershipQueryLogStatus),
    ),
    jobLogStatus: Schema_optionalKey(
      optionalRestJsonMember(MembershipJobLogStatus),
    ),
    defaultResultConfiguration: Schema_optionalKey(
      optionalRestJsonMember(MembershipProtectedQueryResultConfiguration),
    ),
    defaultJobResultConfiguration: Schema_optionalKey(
      optionalRestJsonMember(MembershipProtectedJobResultConfiguration),
    ),
    membershipPaymentConfiguration: Schema_optionalKey(
      optionalRestJsonMember(UpdateMembershipPaymentConfiguration),
    ),
  }),
);

export type UpdateMembershipInput = {
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly queryLogStatus?: MembershipQueryLogStatus;
  readonly jobLogStatus?: MembershipJobLogStatus;
  readonly defaultResultConfiguration?: MembershipProtectedQueryResultConfiguration;
  readonly defaultJobResultConfiguration?: MembershipProtectedJobResultConfiguration;
  readonly membershipPaymentConfiguration?: UpdateMembershipPaymentConfiguration;
};

export const Membership = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    arn: Schema_String.check(Schema_isMaxCodePoints(100), schemaPattern_17),
    collaborationArn: Schema_String.check(
      Schema_isMaxCodePoints(100),
      schemaPattern_14,
    ),
    collaborationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    collaborationCreatorAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern_11,
    ),
    collaborationCreatorDisplayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_5,
    ),
    collaborationName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_5,
    ),
    createTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    status: MembershipStatus,
    memberAbilities: Schema_Array(MemberAbility).check(
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
    mlMemberAbilities: Schema_optionalKey(
      optionalRestJsonMember(MLMemberAbilities),
    ),
    queryLogStatus: MembershipQueryLogStatus,
    jobLogStatus: Schema_optionalKey(
      optionalRestJsonMember(MembershipJobLogStatus),
    ),
    defaultResultConfiguration: Schema_optionalKey(
      optionalRestJsonMember(MembershipProtectedQueryResultConfiguration),
    ),
    defaultJobResultConfiguration: Schema_optionalKey(
      optionalRestJsonMember(MembershipProtectedJobResultConfiguration),
    ),
    paymentConfiguration: MembershipPaymentConfiguration,
    isMetricsEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "Membership" }),
);

export type Membership = {
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly collaborationArn: typeof Schema_String.Type;
  readonly collaborationId: typeof Schema_String.Type;
  readonly collaborationCreatorAccountId: typeof Schema_String.Type;
  readonly collaborationCreatorDisplayName: typeof Schema_String.Type;
  readonly collaborationName: typeof Schema_String.Type;
  readonly createTime: typeof Schema_Number.Type;
  readonly updateTime: typeof Schema_Number.Type;
  readonly status: MembershipStatus;
  readonly memberAbilities: ReadonlyArray<MemberAbility>;
  readonly mlMemberAbilities?: MLMemberAbilities;
  readonly queryLogStatus: MembershipQueryLogStatus;
  readonly jobLogStatus?: MembershipJobLogStatus;
  readonly defaultResultConfiguration?: MembershipProtectedQueryResultConfiguration;
  readonly defaultJobResultConfiguration?: MembershipProtectedJobResultConfiguration;
  readonly paymentConfiguration: MembershipPaymentConfiguration;
  readonly isMetricsEnabled?: typeof Schema_Boolean.Type;
};

export const CreatePrivacyBudgetTemplateInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      autoRefresh: Schema_optionalKey(
        optionalRestJsonMember(PrivacyBudgetTemplateAutoRefresh),
      ),
      privacyBudgetType: PrivacyBudgetType,
      parameters: PrivacyBudgetTemplateParametersInput,
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreatePrivacyBudgetTemplateInput = {
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly autoRefresh?: PrivacyBudgetTemplateAutoRefresh;
  readonly privacyBudgetType: PrivacyBudgetType;
  readonly parameters: PrivacyBudgetTemplateParametersInput;
  readonly tags?: TagMap;
};

export const UpdatePrivacyBudgetTemplateInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      privacyBudgetTemplateIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      privacyBudgetType: PrivacyBudgetType,
      parameters: Schema_optionalKey(
        optionalRestJsonMember(PrivacyBudgetTemplateUpdateParameters),
      ),
    }),
  );

export type UpdatePrivacyBudgetTemplateInput = {
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly privacyBudgetTemplateIdentifier: typeof Schema_String.Type;
  readonly privacyBudgetType: PrivacyBudgetType;
  readonly parameters?: PrivacyBudgetTemplateUpdateParameters;
};

export const PrivacyBudgetTemplate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    arn: Schema_String.check(Schema_isMaxCodePoints(100), schemaPattern_26),
    membershipId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    membershipArn: Schema_String.check(
      Schema_isMaxCodePoints(100),
      schemaPattern_17,
    ),
    collaborationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    collaborationArn: Schema_String.check(
      Schema_isMaxCodePoints(100),
      schemaPattern_14,
    ),
    createTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    privacyBudgetType: PrivacyBudgetType,
    autoRefresh: PrivacyBudgetTemplateAutoRefresh,
    parameters: PrivacyBudgetTemplateParametersOutput,
  }).annotate({ identifier: "PrivacyBudgetTemplate" }),
);

export type PrivacyBudgetTemplate = {
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly membershipId: typeof Schema_String.Type;
  readonly membershipArn: typeof Schema_String.Type;
  readonly collaborationId: typeof Schema_String.Type;
  readonly collaborationArn: typeof Schema_String.Type;
  readonly createTime: typeof Schema_Number.Type;
  readonly updateTime: typeof Schema_Number.Type;
  readonly privacyBudgetType: PrivacyBudgetType;
  readonly autoRefresh: PrivacyBudgetTemplateAutoRefresh;
  readonly parameters: PrivacyBudgetTemplateParametersOutput;
};

export const CollaborationPrivacyBudgetTemplate =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      arn: Schema_String.check(Schema_isMaxCodePoints(100), schemaPattern_26),
      collaborationId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      collaborationArn: Schema_String.check(
        Schema_isMaxCodePoints(100),
        schemaPattern_14,
      ),
      creatorAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_11,
      ),
      createTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updateTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      privacyBudgetType: PrivacyBudgetType,
      autoRefresh: PrivacyBudgetTemplateAutoRefresh,
      parameters: PrivacyBudgetTemplateParametersOutput,
    }).annotate({ identifier: "CollaborationPrivacyBudgetTemplate" }),
  );

export type CollaborationPrivacyBudgetTemplate = {
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly collaborationId: typeof Schema_String.Type;
  readonly collaborationArn: typeof Schema_String.Type;
  readonly creatorAccountId: typeof Schema_String.Type;
  readonly createTime: typeof Schema_Number.Type;
  readonly updateTime: typeof Schema_Number.Type;
  readonly privacyBudgetType: PrivacyBudgetType;
  readonly autoRefresh: PrivacyBudgetTemplateAutoRefresh;
  readonly parameters: PrivacyBudgetTemplateParametersOutput;
};

export const PreviewPrivacyImpactResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      privacyImpact: PrivacyImpact,
    }),
  );

export type PreviewPrivacyImpactResponseContent = {
  readonly privacyImpact: PrivacyImpact;
};

export const CollaborationPrivacyBudgetSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      privacyBudgetTemplateId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      privacyBudgetTemplateArn: Schema_String.check(
        Schema_isMaxCodePoints(100),
        schemaPattern_26,
      ),
      collaborationId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      collaborationArn: Schema_String.check(
        Schema_isMaxCodePoints(100),
        schemaPattern_14,
      ),
      creatorAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_11,
      ),
      type: PrivacyBudgetType,
      createTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updateTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      budget: PrivacyBudget,
    }).annotate({ identifier: "CollaborationPrivacyBudgetSummary" }),
  );

export type CollaborationPrivacyBudgetSummary = {
  readonly id: typeof Schema_String.Type;
  readonly privacyBudgetTemplateId: typeof Schema_String.Type;
  readonly privacyBudgetTemplateArn: typeof Schema_String.Type;
  readonly collaborationId: typeof Schema_String.Type;
  readonly collaborationArn: typeof Schema_String.Type;
  readonly creatorAccountId: typeof Schema_String.Type;
  readonly type: PrivacyBudgetType;
  readonly createTime: typeof Schema_Number.Type;
  readonly updateTime: typeof Schema_Number.Type;
  readonly budget: PrivacyBudget;
};

export const PrivacyBudgetSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    privacyBudgetTemplateId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    privacyBudgetTemplateArn: Schema_String.check(
      Schema_isMaxCodePoints(100),
      schemaPattern_26,
    ),
    membershipId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    membershipArn: Schema_String.check(
      Schema_isMaxCodePoints(100),
      schemaPattern_17,
    ),
    collaborationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    collaborationArn: Schema_String.check(
      Schema_isMaxCodePoints(100),
      schemaPattern_14,
    ),
    type: PrivacyBudgetType,
    createTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    budget: PrivacyBudget,
  }).annotate({ identifier: "PrivacyBudgetSummary" }),
);

export type PrivacyBudgetSummary = {
  readonly id: typeof Schema_String.Type;
  readonly privacyBudgetTemplateId: typeof Schema_String.Type;
  readonly privacyBudgetTemplateArn: typeof Schema_String.Type;
  readonly membershipId: typeof Schema_String.Type;
  readonly membershipArn: typeof Schema_String.Type;
  readonly collaborationId: typeof Schema_String.Type;
  readonly collaborationArn: typeof Schema_String.Type;
  readonly type: PrivacyBudgetType;
  readonly createTime: typeof Schema_Number.Type;
  readonly updateTime: typeof Schema_Number.Type;
  readonly budget: PrivacyBudget;
};

export const ListProtectedJobsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(10240)),
        ),
      ),
      protectedJobs: Schema_Array(ProtectedJobSummary),
    }),
  );

export type ListProtectedJobsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly protectedJobs: ReadonlyArray<ProtectedJobSummary>;
};

export const ListProtectedQueriesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(10240)),
        ),
      ),
      protectedQueries: Schema_Array(ProtectedQuerySummary),
    }),
  );

export type ListProtectedQueriesResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly protectedQueries: ReadonlyArray<ProtectedQuerySummary>;
};

export const PopulateIntermediateTableInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      intermediateTableIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      parameters: Schema_optionalKey(optionalRestJsonMember(ParameterMap)),
      computeConfiguration: Schema_optionalKey(
        optionalRestJsonMember(IntermediateTableComputeConfiguration),
      ),
      analysisPayerAccountId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_11,
          ),
        ),
      ),
    }),
);

export type PopulateIntermediateTableInput = {
  readonly intermediateTableIdentifier: typeof Schema_String.Type;
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly parameters?: ParameterMap;
  readonly computeConfiguration?: IntermediateTableComputeConfiguration;
  readonly analysisPayerAccountId?: typeof Schema_String.Type;
};

export const StartProtectedJobInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: ProtectedJobType,
    membershipIdentifier: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    jobParameters: ProtectedJobParameters,
    resultConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ProtectedJobResultConfigurationInput),
    ),
    computeConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ProtectedJobComputeConfiguration),
    ),
    jobComputePayerAccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_11,
        ),
      ),
    ),
  }),
);

export type StartProtectedJobInput = {
  readonly type: ProtectedJobType;
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly jobParameters: ProtectedJobParameters;
  readonly resultConfiguration?: ProtectedJobResultConfigurationInput;
  readonly computeConfiguration?: ProtectedJobComputeConfiguration;
  readonly jobComputePayerAccountId?: typeof Schema_String.Type;
};

export const ProtectedJob = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    membershipId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    membershipArn: Schema_String.check(
      Schema_isMaxCodePoints(100),
      schemaPattern_17,
    ),
    createTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    jobParameters: Schema_optionalKey(
      optionalRestJsonMember(ProtectedJobParameters),
    ),
    status: ProtectedJobStatus,
    resultConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ProtectedJobResultConfigurationOutput),
    ),
    statistics: Schema_optionalKey(
      optionalRestJsonMember(ProtectedJobStatistics),
    ),
    result: Schema_optionalKey(optionalRestJsonMember(ProtectedJobResult)),
    error: Schema_optionalKey(optionalRestJsonMember(ProtectedJobError)),
    computeConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ProtectedJobComputeConfiguration),
    ),
    jobComputePayerAccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_11,
        ),
      ),
    ),
  }).annotate({ identifier: "ProtectedJob" }),
);

export type ProtectedJob = {
  readonly id: typeof Schema_String.Type;
  readonly membershipId: typeof Schema_String.Type;
  readonly membershipArn: typeof Schema_String.Type;
  readonly createTime: typeof Schema_Number.Type;
  readonly jobParameters?: ProtectedJobParameters;
  readonly status: ProtectedJobStatus;
  readonly resultConfiguration?: ProtectedJobResultConfigurationOutput;
  readonly statistics?: ProtectedJobStatistics;
  readonly result?: ProtectedJobResult;
  readonly error?: ProtectedJobError;
  readonly computeConfiguration?: ProtectedJobComputeConfiguration;
  readonly jobComputePayerAccountId?: typeof Schema_String.Type;
};

export const SyntheticDataParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        mlSyntheticDataParameters: MLSyntheticDataParameters,
      }).annotate({ title: "mlSyntheticDataParameters" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SyntheticDataParameters" }),
);

export type SyntheticDataParameters = {
  readonly mlSyntheticDataParameters: MLSyntheticDataParameters;
};

export const ConfiguredTableAnalysisRulePolicy =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          v1: ConfiguredTableAnalysisRulePolicyV1,
        }).annotate({ title: "v1" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "ConfiguredTableAnalysisRulePolicy" }),
  );

export type ConfiguredTableAnalysisRulePolicy = {
  readonly v1: ConfiguredTableAnalysisRulePolicyV1;
};

export const IntermediateTableAnalysisRulePolicy =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          v1: IntermediateTableAnalysisRulePolicyV1,
        }).annotate({ title: "v1" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "IntermediateTableAnalysisRulePolicy" }),
  );

export type IntermediateTableAnalysisRulePolicy = {
  readonly v1: IntermediateTableAnalysisRulePolicyV1;
};

export const ConsolidatedPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        v1: ConsolidatedPolicyV1,
      }).annotate({ title: "v1" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ConsolidatedPolicy" }),
);

export type ConsolidatedPolicy = {
  readonly v1: ConsolidatedPolicyV1;
};

export const AnalysisRulePolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        v1: AnalysisRulePolicyV1,
      }).annotate({ title: "v1" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AnalysisRulePolicy" }),
);

export type AnalysisRulePolicy = {
  readonly v1: AnalysisRulePolicyV1;
};

export const ChangeInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    specificationType: ChangeSpecificationType,
    specification: ChangeSpecification,
  }).annotate({ identifier: "ChangeInput" }),
);

export type ChangeInput = {
  readonly specificationType: ChangeSpecificationType;
  readonly specification: ChangeSpecification;
};

export const Change = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    specificationType: ChangeSpecificationType,
    specification: ChangeSpecification,
    types: Schema_Array(ChangeType).check(
      Schema_isMinLength(1),
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
  }).annotate({ identifier: "Change" }),
);

export type Change = {
  readonly specificationType: ChangeSpecificationType;
  readonly specification: ChangeSpecification;
  readonly types: ReadonlyArray<ChangeType>;
};

export const BatchGetSchemaResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      schemas: Schema_Array(Schema1).check(Schema_isMaxLength(25)),
      errors: Schema_Array(BatchGetSchemaError).check(Schema_isMaxLength(25)),
    }),
);

export type BatchGetSchemaResponseContent = {
  readonly schemas: ReadonlyArray<Schema1>;
  readonly errors: ReadonlyArray<BatchGetSchemaError>;
};

export const GetSchemaResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    schema: Schema1,
  }),
);

export type GetSchemaResponseContent = {
  readonly schema: Schema1;
};

export const CreateConfiguredTableResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      configuredTable: ConfiguredTable,
    }),
  );

export type CreateConfiguredTableResponseContent = {
  readonly configuredTable: ConfiguredTable;
};

export const GetConfiguredTableResponseContent =
  CreateConfiguredTableResponseContent;

export type GetConfiguredTableResponseContent = {
  readonly configuredTable: ConfiguredTable;
};

export const UpdateConfiguredTableResponseContent =
  CreateConfiguredTableResponseContent;

export type UpdateConfiguredTableResponseContent = {
  readonly configuredTable: ConfiguredTable;
};

export const IntermediateTable = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    arn: Schema_String.check(Schema_isMaxCodePoints(256), schemaPattern_25),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_5,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_4),
      ),
    ),
    membershipArn: Schema_String.check(
      Schema_isMaxCodePoints(100),
      schemaPattern_17,
    ),
    membershipId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    collaborationArn: Schema_String.check(
      Schema_isMaxCodePoints(100),
      schemaPattern_14,
    ),
    collaborationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    childResources: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ChildResource)),
    ),
    createTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    status: IntermediateTableStatus,
    statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    kmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_10,
        ),
      ),
    ),
    populationAnalysisConfiguration: PopulationAnalysisConfiguration,
    retentionInDays: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    tableDependencies: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(IntermediateTableDependency)),
    ),
    intermediateTableVersion: Schema_optionalKey(
      optionalRestJsonMember(IntermediateTableActiveVersion),
    ),
    analysisRuleTypes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(IntermediateTableAnalysisRuleType)),
    ),
    schema: Schema_optionalKey(optionalRestJsonMember(IntermediateTableSchema)),
  }).annotate({ identifier: "IntermediateTable" }),
);

export type IntermediateTable = {
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly membershipArn: typeof Schema_String.Type;
  readonly membershipId: typeof Schema_String.Type;
  readonly collaborationArn: typeof Schema_String.Type;
  readonly collaborationId: typeof Schema_String.Type;
  readonly childResources?: ReadonlyArray<ChildResource>;
  readonly createTime: typeof Schema_Number.Type;
  readonly updateTime: typeof Schema_Number.Type;
  readonly status: IntermediateTableStatus;
  readonly statusReason?: typeof Schema_String.Type;
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly populationAnalysisConfiguration: PopulationAnalysisConfiguration;
  readonly retentionInDays?: typeof Schema_Number.Type;
  readonly tableDependencies?: ReadonlyArray<IntermediateTableDependency>;
  readonly intermediateTableVersion?: IntermediateTableActiveVersion;
  readonly analysisRuleTypes?: ReadonlyArray<IntermediateTableAnalysisRuleType>;
  readonly schema?: IntermediateTableSchema;
};

export const ProtectedQueryResultConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      outputConfiguration: ProtectedQueryOutputConfiguration,
    }).annotate({ identifier: "ProtectedQueryResultConfiguration" }),
  );

export type ProtectedQueryResultConfiguration = {
  readonly outputConfiguration: ProtectedQueryOutputConfiguration;
};

export const CreateMembershipResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      membership: Membership,
    }),
);

export type CreateMembershipResponseContent = {
  readonly membership: Membership;
};

export const GetMembershipResponseContent = CreateMembershipResponseContent;

export type GetMembershipResponseContent = {
  readonly membership: Membership;
};

export const UpdateMembershipResponseContent = CreateMembershipResponseContent;

export type UpdateMembershipResponseContent = {
  readonly membership: Membership;
};

export const CreatePrivacyBudgetTemplateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      privacyBudgetTemplate: PrivacyBudgetTemplate,
    }),
  );

export type CreatePrivacyBudgetTemplateResponseContent = {
  readonly privacyBudgetTemplate: PrivacyBudgetTemplate;
};

export const GetPrivacyBudgetTemplateResponseContent =
  CreatePrivacyBudgetTemplateResponseContent;

export type GetPrivacyBudgetTemplateResponseContent = {
  readonly privacyBudgetTemplate: PrivacyBudgetTemplate;
};

export const UpdatePrivacyBudgetTemplateResponseContent =
  CreatePrivacyBudgetTemplateResponseContent;

export type UpdatePrivacyBudgetTemplateResponseContent = {
  readonly privacyBudgetTemplate: PrivacyBudgetTemplate;
};

export const GetCollaborationPrivacyBudgetTemplateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      collaborationPrivacyBudgetTemplate: CollaborationPrivacyBudgetTemplate,
    }),
  );

export type GetCollaborationPrivacyBudgetTemplateResponseContent = {
  readonly collaborationPrivacyBudgetTemplate: CollaborationPrivacyBudgetTemplate;
};

export const ListCollaborationPrivacyBudgetsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      collaborationPrivacyBudgetSummaries: Schema_Array(
        CollaborationPrivacyBudgetSummary,
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(10240)),
        ),
      ),
    }),
  );

export type ListCollaborationPrivacyBudgetsResponseContent = {
  readonly collaborationPrivacyBudgetSummaries: ReadonlyArray<CollaborationPrivacyBudgetSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListPrivacyBudgetsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      privacyBudgetSummaries: Schema_Array(PrivacyBudgetSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(10240)),
        ),
      ),
    }),
  );

export type ListPrivacyBudgetsResponseContent = {
  readonly privacyBudgetSummaries: ReadonlyArray<PrivacyBudgetSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const GetProtectedJobResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      protectedJob: ProtectedJob,
    }),
);

export type GetProtectedJobResponseContent = {
  readonly protectedJob: ProtectedJob;
};

export const StartProtectedJobResponseContent = GetProtectedJobResponseContent;

export type StartProtectedJobResponseContent = {
  readonly protectedJob: ProtectedJob;
};

export const UpdateProtectedJobResponseContent = GetProtectedJobResponseContent;

export type UpdateProtectedJobResponseContent = {
  readonly protectedJob: ProtectedJob;
};

export const CreateAnalysisTemplateInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_4),
        ),
      ),
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      name: Schema_String.check(Schema_isMaxCodePoints(128), schemaPattern_3),
      format: AnalysisFormat,
      source: AnalysisSource,
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      analysisParameters: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(AnalysisParameter).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(50),
          ),
        ),
      ),
      schema: Schema_optionalKey(optionalRestJsonMember(AnalysisSchema)),
      errorMessageConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ErrorMessageConfiguration),
      ),
      syntheticDataParameters: Schema_optionalKey(
        optionalRestJsonMember(SyntheticDataParameters),
      ),
    }),
);

export type CreateAnalysisTemplateInput = {
  readonly description?: typeof Schema_String.Type;
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly format: AnalysisFormat;
  readonly source: AnalysisSource;
  readonly tags?: TagMap;
  readonly analysisParameters?: ReadonlyArray<AnalysisParameter>;
  readonly schema?: AnalysisSchema;
  readonly errorMessageConfiguration?: ErrorMessageConfiguration;
  readonly syntheticDataParameters?: SyntheticDataParameters;
};

export const CollaborationAnalysisTemplate = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      arn: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(200),
        schemaPattern_2,
      ),
      collaborationId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      collaborationArn: Schema_String.check(
        Schema_isMaxCodePoints(100),
        schemaPattern_14,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_4),
        ),
      ),
      creatorAccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_11,
      ),
      name: Schema_String.check(Schema_isMaxCodePoints(128), schemaPattern_3),
      createTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updateTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      schema: AnalysisSchema,
      format: AnalysisFormat,
      source: Schema_optionalKey(optionalRestJsonMember(AnalysisSource)),
      sourceMetadata: Schema_optionalKey(
        optionalRestJsonMember(AnalysisSourceMetadata),
      ),
      analysisParameters: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(AnalysisParameter).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(50),
          ),
        ),
      ),
      validations: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(AnalysisTemplateValidationStatusDetail),
        ),
      ),
      errorMessageConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ErrorMessageConfiguration),
      ),
      syntheticDataParameters: Schema_optionalKey(
        optionalRestJsonMember(SyntheticDataParameters),
      ),
    }).annotate({ identifier: "CollaborationAnalysisTemplate" }),
);

export type CollaborationAnalysisTemplate = {
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly collaborationId: typeof Schema_String.Type;
  readonly collaborationArn: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly creatorAccountId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly createTime: typeof Schema_Number.Type;
  readonly updateTime: typeof Schema_Number.Type;
  readonly schema: AnalysisSchema;
  readonly format: AnalysisFormat;
  readonly source?: AnalysisSource;
  readonly sourceMetadata?: AnalysisSourceMetadata;
  readonly analysisParameters?: ReadonlyArray<AnalysisParameter>;
  readonly validations?: ReadonlyArray<AnalysisTemplateValidationStatusDetail>;
  readonly errorMessageConfiguration?: ErrorMessageConfiguration;
  readonly syntheticDataParameters?: SyntheticDataParameters;
};

export const AnalysisTemplate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    arn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(200),
      schemaPattern_2,
    ),
    collaborationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    collaborationArn: Schema_String.check(
      Schema_isMaxCodePoints(100),
      schemaPattern_14,
    ),
    membershipId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    membershipArn: Schema_String.check(
      Schema_isMaxCodePoints(100),
      schemaPattern_17,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(255), schemaPattern_4),
      ),
    ),
    name: Schema_String.check(Schema_isMaxCodePoints(128), schemaPattern_3),
    createTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    schema: AnalysisSchema,
    format: AnalysisFormat,
    source: AnalysisSource,
    sourceMetadata: Schema_optionalKey(
      optionalRestJsonMember(AnalysisSourceMetadata),
    ),
    analysisParameters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AnalysisParameter).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
        ),
      ),
    ),
    validations: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AnalysisTemplateValidationStatusDetail),
      ),
    ),
    errorMessageConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ErrorMessageConfiguration),
    ),
    syntheticDataParameters: Schema_optionalKey(
      optionalRestJsonMember(SyntheticDataParameters),
    ),
  }).annotate({ identifier: "AnalysisTemplate" }),
);

export type AnalysisTemplate = {
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly collaborationId: typeof Schema_String.Type;
  readonly collaborationArn: typeof Schema_String.Type;
  readonly membershipId: typeof Schema_String.Type;
  readonly membershipArn: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly createTime: typeof Schema_Number.Type;
  readonly updateTime: typeof Schema_Number.Type;
  readonly schema: AnalysisSchema;
  readonly format: AnalysisFormat;
  readonly source: AnalysisSource;
  readonly sourceMetadata?: AnalysisSourceMetadata;
  readonly analysisParameters?: ReadonlyArray<AnalysisParameter>;
  readonly validations?: ReadonlyArray<AnalysisTemplateValidationStatusDetail>;
  readonly errorMessageConfiguration?: ErrorMessageConfiguration;
  readonly syntheticDataParameters?: SyntheticDataParameters;
};

export const CreateConfiguredTableAnalysisRuleInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      configuredTableIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      analysisRuleType: ConfiguredTableAnalysisRuleType,
      analysisRulePolicy: ConfiguredTableAnalysisRulePolicy,
    }),
  );

export type CreateConfiguredTableAnalysisRuleInput = {
  readonly configuredTableIdentifier: typeof Schema_String.Type;
  readonly analysisRuleType: ConfiguredTableAnalysisRuleType;
  readonly analysisRulePolicy: ConfiguredTableAnalysisRulePolicy;
};

export const UpdateConfiguredTableAnalysisRuleInput =
  CreateConfiguredTableAnalysisRuleInput;

export type UpdateConfiguredTableAnalysisRuleInput = {
  readonly configuredTableIdentifier: typeof Schema_String.Type;
  readonly analysisRuleType: ConfiguredTableAnalysisRuleType;
  readonly analysisRulePolicy: ConfiguredTableAnalysisRulePolicy;
};

export const ConfiguredTableAnalysisRule = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      configuredTableId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      configuredTableArn: Schema_String.check(
        Schema_isMaxCodePoints(100),
        schemaPattern_19,
      ),
      policy: ConfiguredTableAnalysisRulePolicy,
      type: ConfiguredTableAnalysisRuleType,
      createTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updateTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }).annotate({ identifier: "ConfiguredTableAnalysisRule" }),
);

export type ConfiguredTableAnalysisRule = {
  readonly configuredTableId: typeof Schema_String.Type;
  readonly configuredTableArn: typeof Schema_String.Type;
  readonly policy: ConfiguredTableAnalysisRulePolicy;
  readonly type: ConfiguredTableAnalysisRuleType;
  readonly createTime: typeof Schema_Number.Type;
  readonly updateTime: typeof Schema_Number.Type;
};

export const CreateIntermediateTableAnalysisRuleInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      membershipIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      intermediateTableIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      analysisRuleType: IntermediateTableAnalysisRuleType,
      analysisRulePolicy: IntermediateTableAnalysisRulePolicy,
    }),
  );

export type CreateIntermediateTableAnalysisRuleInput = {
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly intermediateTableIdentifier: typeof Schema_String.Type;
  readonly analysisRuleType: IntermediateTableAnalysisRuleType;
  readonly analysisRulePolicy: IntermediateTableAnalysisRulePolicy;
};

export const UpdateIntermediateTableAnalysisRuleInput =
  CreateIntermediateTableAnalysisRuleInput;

export type UpdateIntermediateTableAnalysisRuleInput = {
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly intermediateTableIdentifier: typeof Schema_String.Type;
  readonly analysisRuleType: IntermediateTableAnalysisRuleType;
  readonly analysisRulePolicy: IntermediateTableAnalysisRulePolicy;
};

export const IntermediateTableAnalysisRule = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      intermediateTableIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      intermediateTableArn: Schema_String.check(
        Schema_isMaxCodePoints(256),
        schemaPattern_25,
      ),
      analysisRulePolicy: IntermediateTableAnalysisRulePolicy,
      analysisRuleType: IntermediateTableAnalysisRuleType,
      createTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updateTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }).annotate({ identifier: "IntermediateTableAnalysisRule" }),
);

export type IntermediateTableAnalysisRule = {
  readonly intermediateTableIdentifier: typeof Schema_String.Type;
  readonly intermediateTableArn: typeof Schema_String.Type;
  readonly analysisRulePolicy: IntermediateTableAnalysisRulePolicy;
  readonly analysisRuleType: IntermediateTableAnalysisRuleType;
  readonly createTime: typeof Schema_Number.Type;
  readonly updateTime: typeof Schema_Number.Type;
};

export const AnalysisRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    collaborationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    type: AnalysisRuleType,
    name: Schema_String.check(Schema_isMaxCodePoints(128), schemaPattern_3),
    createTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    policy: AnalysisRulePolicy,
    collaborationPolicy: Schema_optionalKey(
      optionalRestJsonMember(ConfiguredTableAssociationAnalysisRulePolicy),
    ),
    consolidatedPolicy: Schema_optionalKey(
      optionalRestJsonMember(ConsolidatedPolicy),
    ),
  }).annotate({ identifier: "AnalysisRule" }),
);

export type AnalysisRule = {
  readonly collaborationId: typeof Schema_String.Type;
  readonly type: AnalysisRuleType;
  readonly name: typeof Schema_String.Type;
  readonly createTime: typeof Schema_Number.Type;
  readonly updateTime: typeof Schema_Number.Type;
  readonly policy: AnalysisRulePolicy;
  readonly collaborationPolicy?: ConfiguredTableAssociationAnalysisRulePolicy;
  readonly consolidatedPolicy?: ConsolidatedPolicy;
};

export const CreateCollaborationChangeRequestInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      collaborationIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      changes: Schema_Array(ChangeInput).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
        Schema_isUnique().annotate({ expected: "an array with unique items" }),
      ),
    }),
  );

export type CreateCollaborationChangeRequestInput = {
  readonly collaborationIdentifier: typeof Schema_String.Type;
  readonly changes: ReadonlyArray<ChangeInput>;
};

export const CollaborationChangeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    collaborationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    createTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    status: ChangeRequestStatus,
    isAutoApproved: Schema_Boolean,
    changes: Schema_Array(Change).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
    approvals: Schema_optionalKey(optionalRestJsonMember(ApprovalStatuses)),
  }).annotate({ identifier: "CollaborationChangeRequest" }),
);

export type CollaborationChangeRequest = {
  readonly id: typeof Schema_String.Type;
  readonly collaborationId: typeof Schema_String.Type;
  readonly createTime: typeof Schema_Number.Type;
  readonly updateTime: typeof Schema_Number.Type;
  readonly status: ChangeRequestStatus;
  readonly isAutoApproved: typeof Schema_Boolean.Type;
  readonly changes: ReadonlyArray<Change>;
  readonly approvals?: ApprovalStatuses;
};

export const CollaborationChangeRequestSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      collaborationId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      createTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updateTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      status: ChangeRequestStatus,
      isAutoApproved: Schema_Boolean,
      changes: Schema_Array(Change).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
        Schema_isUnique().annotate({ expected: "an array with unique items" }),
      ),
      approvals: Schema_optionalKey(optionalRestJsonMember(ApprovalStatuses)),
    }).annotate({ identifier: "CollaborationChangeRequestSummary" }),
  );

export type CollaborationChangeRequestSummary = {
  readonly id: typeof Schema_String.Type;
  readonly collaborationId: typeof Schema_String.Type;
  readonly createTime: typeof Schema_Number.Type;
  readonly updateTime: typeof Schema_Number.Type;
  readonly status: ChangeRequestStatus;
  readonly isAutoApproved: typeof Schema_Boolean.Type;
  readonly changes: ReadonlyArray<Change>;
  readonly approvals?: ApprovalStatuses;
};

export const CreateIntermediateTableResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      intermediateTable: IntermediateTable,
    }),
  );

export type CreateIntermediateTableResponseContent = {
  readonly intermediateTable: IntermediateTable;
};

export const GetIntermediateTableResponseContent =
  CreateIntermediateTableResponseContent;

export type GetIntermediateTableResponseContent = {
  readonly intermediateTable: IntermediateTable;
};

export const UpdateIntermediateTableResponseContent =
  CreateIntermediateTableResponseContent;

export type UpdateIntermediateTableResponseContent = {
  readonly intermediateTable: IntermediateTable;
};

export const StartProtectedQueryInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: ProtectedQueryType,
    membershipIdentifier: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    sqlParameters: ProtectedQuerySQLParameters,
    resultConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ProtectedQueryResultConfiguration),
    ),
    computeConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ComputeConfiguration),
    ),
    queryComputePayerAccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_11,
        ),
      ),
    ),
  }),
);

export type StartProtectedQueryInput = {
  readonly type: ProtectedQueryType;
  readonly membershipIdentifier: typeof Schema_String.Type;
  readonly sqlParameters: ProtectedQuerySQLParameters;
  readonly resultConfiguration?: ProtectedQueryResultConfiguration;
  readonly computeConfiguration?: ComputeConfiguration;
  readonly queryComputePayerAccountId?: typeof Schema_String.Type;
};

export const ProtectedQuery = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    membershipId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    membershipArn: Schema_String.check(
      Schema_isMaxCodePoints(100),
      schemaPattern_17,
    ),
    createTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    sqlParameters: Schema_optionalKey(
      optionalRestJsonMember(ProtectedQuerySQLParameters),
    ),
    status: ProtectedQueryStatus,
    resultConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ProtectedQueryResultConfiguration),
    ),
    statistics: Schema_optionalKey(
      optionalRestJsonMember(ProtectedQueryStatistics),
    ),
    result: Schema_optionalKey(optionalRestJsonMember(ProtectedQueryResult)),
    error: Schema_optionalKey(optionalRestJsonMember(ProtectedQueryError)),
    differentialPrivacy: Schema_optionalKey(
      optionalRestJsonMember(DifferentialPrivacyParameters),
    ),
    computeConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ComputeConfiguration),
    ),
    queryComputePayerAccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_11,
        ),
      ),
    ),
  }).annotate({ identifier: "ProtectedQuery" }),
);

export type ProtectedQuery = {
  readonly id: typeof Schema_String.Type;
  readonly membershipId: typeof Schema_String.Type;
  readonly membershipArn: typeof Schema_String.Type;
  readonly createTime: typeof Schema_Number.Type;
  readonly sqlParameters?: ProtectedQuerySQLParameters;
  readonly status: ProtectedQueryStatus;
  readonly resultConfiguration?: ProtectedQueryResultConfiguration;
  readonly statistics?: ProtectedQueryStatistics;
  readonly result?: ProtectedQueryResult;
  readonly error?: ProtectedQueryError;
  readonly differentialPrivacy?: DifferentialPrivacyParameters;
  readonly computeConfiguration?: ComputeConfiguration;
  readonly queryComputePayerAccountId?: typeof Schema_String.Type;
};

export const BatchGetCollaborationAnalysisTemplateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      collaborationAnalysisTemplates: Schema_Array(
        CollaborationAnalysisTemplate,
      ).check(Schema_isMaxLength(10)),
      errors: Schema_Array(BatchGetCollaborationAnalysisTemplateError).check(
        Schema_isMaxLength(10),
      ),
    }),
  );

export type BatchGetCollaborationAnalysisTemplateResponseContent = {
  readonly collaborationAnalysisTemplates: ReadonlyArray<CollaborationAnalysisTemplate>;
  readonly errors: ReadonlyArray<BatchGetCollaborationAnalysisTemplateError>;
};

export const GetCollaborationAnalysisTemplateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      collaborationAnalysisTemplate: CollaborationAnalysisTemplate,
    }),
  );

export type GetCollaborationAnalysisTemplateResponseContent = {
  readonly collaborationAnalysisTemplate: CollaborationAnalysisTemplate;
};

export const CreateAnalysisTemplateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      analysisTemplate: AnalysisTemplate,
    }),
  );

export type CreateAnalysisTemplateResponseContent = {
  readonly analysisTemplate: AnalysisTemplate;
};

export const GetAnalysisTemplateResponseContent =
  CreateAnalysisTemplateResponseContent;

export type GetAnalysisTemplateResponseContent = {
  readonly analysisTemplate: AnalysisTemplate;
};

export const UpdateAnalysisTemplateResponseContent =
  CreateAnalysisTemplateResponseContent;

export type UpdateAnalysisTemplateResponseContent = {
  readonly analysisTemplate: AnalysisTemplate;
};

export const CreateConfiguredTableAnalysisRuleResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      analysisRule: ConfiguredTableAnalysisRule,
    }),
  );

export type CreateConfiguredTableAnalysisRuleResponseContent = {
  readonly analysisRule: ConfiguredTableAnalysisRule;
};

export const GetConfiguredTableAnalysisRuleResponseContent =
  CreateConfiguredTableAnalysisRuleResponseContent;

export type GetConfiguredTableAnalysisRuleResponseContent = {
  readonly analysisRule: ConfiguredTableAnalysisRule;
};

export const UpdateConfiguredTableAnalysisRuleResponseContent =
  CreateConfiguredTableAnalysisRuleResponseContent;

export type UpdateConfiguredTableAnalysisRuleResponseContent = {
  readonly analysisRule: ConfiguredTableAnalysisRule;
};

export const CreateIntermediateTableAnalysisRuleResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      analysisRule: IntermediateTableAnalysisRule,
    }),
  );

export type CreateIntermediateTableAnalysisRuleResponseContent = {
  readonly analysisRule: IntermediateTableAnalysisRule;
};

export const GetIntermediateTableAnalysisRuleResponseContent =
  CreateIntermediateTableAnalysisRuleResponseContent;

export type GetIntermediateTableAnalysisRuleResponseContent = {
  readonly analysisRule: IntermediateTableAnalysisRule;
};

export const UpdateIntermediateTableAnalysisRuleResponseContent =
  CreateIntermediateTableAnalysisRuleResponseContent;

export type UpdateIntermediateTableAnalysisRuleResponseContent = {
  readonly analysisRule: IntermediateTableAnalysisRule;
};

export const BatchGetSchemaAnalysisRuleResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      analysisRules: Schema_Array(AnalysisRule).check(Schema_isMaxLength(25)),
      errors: Schema_Array(BatchGetSchemaAnalysisRuleError).check(
        Schema_isMaxLength(25),
      ),
    }),
  );

export type BatchGetSchemaAnalysisRuleResponseContent = {
  readonly analysisRules: ReadonlyArray<AnalysisRule>;
  readonly errors: ReadonlyArray<BatchGetSchemaAnalysisRuleError>;
};

export const GetSchemaAnalysisRuleResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      analysisRule: AnalysisRule,
    }),
  );

export type GetSchemaAnalysisRuleResponseContent = {
  readonly analysisRule: AnalysisRule;
};

export const CreateCollaborationChangeRequestResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      collaborationChangeRequest: CollaborationChangeRequest,
    }),
  );

export type CreateCollaborationChangeRequestResponseContent = {
  readonly collaborationChangeRequest: CollaborationChangeRequest;
};

export const GetCollaborationChangeRequestResponseContent =
  CreateCollaborationChangeRequestResponseContent;

export type GetCollaborationChangeRequestResponseContent = {
  readonly collaborationChangeRequest: CollaborationChangeRequest;
};

export const UpdateCollaborationChangeRequestResponseContent =
  CreateCollaborationChangeRequestResponseContent;

export type UpdateCollaborationChangeRequestResponseContent = {
  readonly collaborationChangeRequest: CollaborationChangeRequest;
};

export const ListCollaborationChangeRequestsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      collaborationChangeRequestSummaries: Schema_Array(
        CollaborationChangeRequestSummary,
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(10240)),
        ),
      ),
    }),
  );

export type ListCollaborationChangeRequestsResponseContent = {
  readonly collaborationChangeRequestSummaries: ReadonlyArray<CollaborationChangeRequestSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const GetProtectedQueryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      protectedQuery: ProtectedQuery,
    }),
  );

export type GetProtectedQueryResponseContent = {
  readonly protectedQuery: ProtectedQuery;
};

export const StartProtectedQueryResponseContent =
  GetProtectedQueryResponseContent;

export type StartProtectedQueryResponseContent = {
  readonly protectedQuery: ProtectedQuery;
};

export const UpdateProtectedQueryResponseContent =
  GetProtectedQueryResponseContent;

export type UpdateProtectedQueryResponseContent = {
  readonly protectedQuery: ProtectedQuery;
};
