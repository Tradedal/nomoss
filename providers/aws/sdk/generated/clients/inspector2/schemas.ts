// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  type Codec,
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
  suspend,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*)?:inspector2:[a-z]{2}(-gov)?-[a-z]+-\\d{1}:\\d{12}:finding\\/[a-f0-9]{32}$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("[0-9]{12}", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "\\b[a-f0-9]{8}\\b-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-\\b[a-f0-9]{12}\\b",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-us-gov|-cn)?:inspector2:[a-z]{2}(-gov)?-[a-z]+-[0-9]{1}:[0-9]{12}:owner\\/(o-[a-z0-9]+|[0-9]{12})\\/cis-configuration\\/[0-9a-fA-F-]+$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_$:.]*$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*)?:inspector2:[a-z]{2}(-gov)?-[a-z]+-\\d{1}:\\d{12}:codesecurity-integration\\/[a-f0-9-]{36}$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*)?:inspector2:[a-z]{2}(-gov)?-[a-z]+-\\d{1}:\\d{12}:owner\\/(\\d{12}|o-[a-z0-9]{10,32})\\/codesecurity-configuration\\/[a-f0-9-]{36}$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\p{L}\\p{N}_-]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^\\p{C}]*$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z]+)*:inspector2:[a-z0-9-]+:[0-9]{12}:connector\\/([a-f0-9-]+|aws-service-connector\\/.+\\/[a-f0-9-]+)$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-us-gov|-cn)?:inspector2:[-.a-z0-9]{0,20}:\\d{12}:owner\\/(\\d{12}|o-[a-z0-9]{10,32})\\/cis-scan\\/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "(^arn:.*:ecr:.*:\\d{12}:repository\\/[a-zA-Z0-9._\\/-]+(\\/sha256:[a-z0-9]{64})?$)|(^i-([a-z0-9]{8}|[a-z0-9]{17}|\\\\*)$|(^arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}(-gov)?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_\\.]+(:(\\$LATEST|[a-zA-Z0-9-_]+))?$)|(^arn:(aws[a-zA-Z-]*)?:inspector2:[a-z]{2}(-gov)?-[a-z]+-\\d{1}:\\d{12}:codesecurity-integration\\/[a-f0-9-]{36}\\/project-[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$))|(^\\/subscriptions\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}\\/resourcegroups\\/[a-z0-9_\\-\\.()]+\\/providers\\/(microsoft\\.compute\\/virtualmachines\\/[a-z0-9_\\-]+|microsoft\\.web\\/sites\\/[a-z0-9_\\-]+|microsoft\\.containerregistry\\/registries\\/[a-z0-9_\\-]+(\\/repositories\\/[a-z0-9_\\-\\/]+\\/images?\\/sha256:[a-f0-9]{64})?)$)",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^https:\\/\\/[-a-zA-Z0-9()@:%_+.~#?&//=]{1,1024}$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(?:(?:\\/(?:\\.[-\\w]+|[-\\w]+(?:[. ][-\\w]+)*))+\\/?|[A-Za-z]:\\\\(?:[-\\w]+(?:[. ][-\\w]+)*\\\\)*[-\\w]+(?:[. ][-\\w]+)*)$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-(us-gov|cn))?:kms:([a-z0-9][-.a-z0-9]{0,62})?:[0-9]{12}?:key\\/(([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})|(mrk-[0-9a-zA-Z]{32}))$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9]+$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:([^:]+):config:([^:]+):([^:]+):connector\\/([^/]+)\\/([^/]+)\\/([^/:\\s]+)$",
      "u",
    ),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\S]+$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\d{12}|ALL_ACCOUNTS|SELF$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-gov|-cn)?:inspector2:[-.a-z0-9]{0,20}:\\d{12}:owner\\/\\d{12}\\/cis-finding\\/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:.*:ecr:.*:\\d{12}:repository\\/[a-zA-Z0-9._\\/-]+(\\/sha256:[a-z0-9]{64})?$",
      "u",
    ),
  ),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(?:-[a-z0-9-]+)?:(?:ecs|eks):[a-z0-9-]+:[0-9]{12}:cluster\\/[a-zA-Z0-9_-]+$",
      "u",
    ),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^vpc-([a-z0-9]{8}|[a-z0-9]{17}|\\*)$", "u")),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^vpce-[0-9a-f]{8}([0-9a-f]{9})?$", "u")),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[\\w]+)*:(codestar-connections|codeconnections):.+:[0-9]{12}:host\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^subnet-([a-z0-9]{8}|[a-z0-9]{17}|\\*)$", "u"),
  ),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^sg-([a-z0-9]{8}|[a-z0-9]{17}|\\*)$", "u")),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^project-[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\d{12}|o-[a-z0-9]{10,32}$", "u")),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("(^\\d{12}$)|(^o-[a-z0-9]{10,32}$)", "u")),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u")),
);

const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(ALL|[a-z][a-z0-9-]*)$", "u")),
);

const schemaPattern_38 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(\\d{12}|[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}|[a-z][a-z0-9-]{4,28}[a-z0-9])$",
      "u",
    ),
  ),
);

const schemaPattern_39 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(o-[a-z0-9]{10,32}|[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}|[0-9]{6,30})$",
      "u",
    ),
  ),
);

const schemaPattern_40 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([a-z]{2}(-[a-z]+)+-\\d+|[a-z][a-z0-9]+|[a-z]+-[a-z]+[0-9]+(-[a-z])?)$",
      "u",
    ),
  ),
);

const schemaPattern_41 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(aws(-[a-z]+)*|Azure[A-Za-z]+)$", "u")),
);

const schemaPattern_42 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^CVE-[12][0-9]{3}-[0-9]{1,10}$", "u")),
);

const schemaPattern_43 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\p{L}\\p{Z}\\p{N}_.:/=\\-@]*$", "u")),
);

const schemaPattern_44 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^ami-([a-z0-9]{8}|[a-z0-9]{17}|\\*)$", "u")),
);

const schemaPattern_45 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\\d{12}:layer:[a-zA-Z0-9-_]+:[0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_46 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9_-]+$", "u")),
);

const schemaPattern_47 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$", "u")),
);

const schemaPattern_48 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_49 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^([a-z][a-z0-9-]{4,28}[a-z0-9]|[0-9]{6,30})$", "u"),
  ),
);

const schemaPattern_50 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([a-f0-9]{40})$", "u")),
);

const schemaPattern_51 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^sha256:[a-z0-9]{64}$", "u")),
);

const schemaPattern_52 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9._~+/-]+$", "u")),
);

const schemaPattern_53 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$",
      "u",
    ),
  ),
);

const schemaPattern_54 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9-_\\.]+(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
      "u",
    ),
  ),
);

const schemaPattern_55 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(\\$LATEST|[0-9]+)$", "u")),
);

const schemaPattern_56 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*)?:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
      "u",
    ),
  ),
);

const schemaPattern_57 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^ami-[0-9a-f]{8,17}$", "u")),
);

const schemaPattern_58 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^i-[0-9a-f]{8,17}$", "u")),
);

export const AssociateMemberRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
  }),
);

export type AssociateMemberRequest = {
  readonly accountId: typeof Schema_String.Type;
};

export const AssociateMemberResponseContent = AssociateMemberRequest;

export type AssociateMemberResponseContent = {
  readonly accountId: typeof Schema_String.Type;
};

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = {
  readonly message: typeof Schema_String.Type;
};

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    retryAfterSeconds: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type InternalServerException = {
  readonly message: typeof Schema_String.Type;
  readonly retryAfterSeconds?: typeof Schema_Number.Type;
};

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      message: Schema_String,
      resourceId: Schema_String,
    }),
);

export type ServiceQuotaExceededException = {
  readonly message: typeof Schema_String.Type;
  readonly resourceId: typeof Schema_String.Type;
};

export const ThrottlingException = InternalServerException;

export type ThrottlingException = {
  readonly message: typeof Schema_String.Type;
  readonly retryAfterSeconds?: typeof Schema_Number.Type;
};

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    resourceId: Schema_String,
    resourceType: Schema_String,
  }),
);

export type ConflictException = {
  readonly message: typeof Schema_String.Type;
  readonly resourceId: typeof Schema_String.Type;
  readonly resourceType: typeof Schema_String.Type;
};

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = {
  readonly message: typeof Schema_String.Type;
};

export const BatchGetAccountStatusRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      accountIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(12),
              isMaxCodePoints(12),
              schemaPattern,
            ),
          ).check(
            isMinLength(0),
            isMaxLength(100),
            isUnique().annotate({ expected: "an array with unique items" }),
          ),
        ),
      ),
    }),
);

export type BatchGetAccountStatusRequest = {
  readonly accountIds?: ReadonlyArray<typeof Schema_String.Type>;
};

export const BatchGetCodeSnippetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    findingArns: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(100),
        schemaPattern_2,
      ),
    ).check(isMinLength(1), isMaxLength(10)),
  }),
);

export type BatchGetCodeSnippetRequest = {
  readonly findingArns: ReadonlyArray<typeof Schema_String.Type>;
};

export const BatchGetFindingDetailsRequest = BatchGetCodeSnippetRequest;

export type BatchGetFindingDetailsRequest = {
  readonly findingArns: ReadonlyArray<typeof Schema_String.Type>;
};

export const BatchGetFreeTrialInfoRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      accountIds: Schema_Array(Schema_String.check(schemaPattern_3)).check(
        isMinLength(1),
        isMaxLength(100),
      ),
    }),
);

export type BatchGetFreeTrialInfoRequest = {
  readonly accountIds: ReadonlyArray<typeof Schema_String.Type>;
};

export const BatchGetMemberEc2DeepInspectionStatusRequest =
  BatchGetAccountStatusRequest;

export type BatchGetMemberEc2DeepInspectionStatusRequest = {
  readonly accountIds?: ReadonlyArray<typeof Schema_String.Type>;
};

export const CancelFindingsReportRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      reportId: Schema_String.check(schemaPattern_4),
    }),
);

export type CancelFindingsReportRequest = {
  readonly reportId: typeof Schema_String.Type;
};

export const CancelFindingsReportResponseContent = CancelFindingsReportRequest;

export type CancelFindingsReportResponseContent = {
  readonly reportId: typeof Schema_String.Type;
};

export const CancelSbomExportRequest = CancelFindingsReportRequest;

export type CancelSbomExportRequest = {
  readonly reportId: typeof Schema_String.Type;
};

export const CancelSbomExportResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      reportId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
      ),
    }),
);

export type CancelSbomExportResponseContent = {
  readonly reportId?: typeof Schema_String.Type;
};

export const CreateCisScanConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      scanConfigurationArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
      ),
    }),
  );

export type CreateCisScanConfigurationResponseContent = {
  readonly scanConfigurationArn?: typeof Schema_String.Type;
};

export const CreateCodeSecurityScanConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      scanConfigurationArn: Schema_String.check(schemaPattern_8),
    }),
  );

export type CreateCodeSecurityScanConfigurationResponseContent = {
  readonly scanConfigurationArn: typeof Schema_String.Type;
};

export const CreateConnectorResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      connectorArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_11,
      ),
    }),
);

export type CreateConnectorResponseContent = {
  readonly connectorArn: typeof Schema_String.Type;
};

export const CreateFilterResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      arn: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    }),
);

export type CreateFilterResponseContent = {
  readonly arn: typeof Schema_String.Type;
};

export const BadRequestException = AccessDeniedException;

export type BadRequestException = {
  readonly message: typeof Schema_String.Type;
};

export const CreateFindingsReportResponseContent =
  CancelSbomExportResponseContent;

export type CreateFindingsReportResponseContent = {
  readonly reportId?: typeof Schema_String.Type;
};

export const CreateSbomExportResponseContent = CancelSbomExportResponseContent;

export type CreateSbomExportResponseContent = {
  readonly reportId?: typeof Schema_String.Type;
};

export const DeleteCisScanConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      scanConfigurationArn: Schema_String.check(schemaPattern_5),
    }),
  );

export type DeleteCisScanConfigurationRequest = {
  readonly scanConfigurationArn: typeof Schema_String.Type;
};

export const DeleteCisScanConfigurationResponseContent =
  DeleteCisScanConfigurationRequest;

export type DeleteCisScanConfigurationResponseContent = {
  readonly scanConfigurationArn: typeof Schema_String.Type;
};

export const DeleteCodeSecurityIntegrationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      integrationArn: Schema_String.check(schemaPattern_7),
    }),
  );

export type DeleteCodeSecurityIntegrationRequest = {
  readonly integrationArn: typeof Schema_String.Type;
};

export const DeleteCodeSecurityIntegrationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      integrationArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
    }),
  );

export type DeleteCodeSecurityIntegrationResponseContent = {
  readonly integrationArn?: typeof Schema_String.Type;
};

export const DeleteCodeSecurityScanConfigurationRequest =
  CreateCodeSecurityScanConfigurationResponseContent;

export type DeleteCodeSecurityScanConfigurationRequest = {
  readonly scanConfigurationArn: typeof Schema_String.Type;
};

export const DeleteCodeSecurityScanConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      scanConfigurationArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
      ),
    }),
  );

export type DeleteCodeSecurityScanConfigurationResponseContent = {
  readonly scanConfigurationArn?: typeof Schema_String.Type;
};

export const DeleteConnectorRequest = CreateConnectorResponseContent;

export type DeleteConnectorRequest = {
  readonly connectorArn: typeof Schema_String.Type;
};

export const DeleteFilterRequest = CreateFilterResponseContent;

export type DeleteFilterRequest = {
  readonly arn: typeof Schema_String.Type;
};

export const DeleteFilterResponseContent = CreateFilterResponseContent;

export type DeleteFilterResponseContent = {
  readonly arn: typeof Schema_String.Type;
};

export const DescribeOrganizationConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, Json.annotate({ expected: "JSON value" })),
  );

export type DescribeOrganizationConfigurationRequest = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const DisableDelegatedAdminAccountRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      delegatedAdminAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
    }),
  );

export type DisableDelegatedAdminAccountRequest = {
  readonly delegatedAdminAccountId: typeof Schema_String.Type;
};

export const DisableDelegatedAdminAccountResponseContent =
  DisableDelegatedAdminAccountRequest;

export type DisableDelegatedAdminAccountResponseContent = {
  readonly delegatedAdminAccountId: typeof Schema_String.Type;
};

export const DisassociateMemberRequest = AssociateMemberRequest;

export type DisassociateMemberRequest = {
  readonly accountId: typeof Schema_String.Type;
};

export const DisassociateMemberResponseContent = AssociateMemberRequest;

export type DisassociateMemberResponseContent = {
  readonly accountId: typeof Schema_String.Type;
};

export const EnableDelegatedAdminAccountRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      delegatedAdminAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        ),
      ),
    }),
  );

export type EnableDelegatedAdminAccountRequest = {
  readonly delegatedAdminAccountId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const EnableDelegatedAdminAccountResponseContent =
  DisableDelegatedAdminAccountRequest;

export type EnableDelegatedAdminAccountResponseContent = {
  readonly delegatedAdminAccountId: typeof Schema_String.Type;
};

export const GetCisScanReportRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scanArn: Schema_String.check(schemaPattern_12),
    targetAccounts: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern,
          ),
        ).check(isMinLength(0), isMaxLength(1)),
      ),
    ),
    reportFormat: optionalKey(
      optionalRestJsonMember(
        suspend((): Codec<CisReportFormat> => CisReportFormat).annotate({
          default: "PDF",
        }),
      ),
    ),
  }),
);

export type GetCisScanReportRequest = {
  readonly scanArn: typeof Schema_String.Type;
  readonly targetAccounts?: ReadonlyArray<typeof Schema_String.Type>;
  readonly reportFormat?: CisReportFormat;
};

export const GetCodeSecurityScanConfigurationRequest =
  CreateCodeSecurityScanConfigurationResponseContent;

export type GetCodeSecurityScanConfigurationRequest = {
  readonly scanConfigurationArn: typeof Schema_String.Type;
};

export const GetConfigurationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern,
        ),
      ),
    ),
  }),
);

export type GetConfigurationRequest = {
  readonly accountId?: typeof Schema_String.Type;
};

export const GetDelegatedAdminAccountRequest =
  DescribeOrganizationConfigurationRequest;

export type GetDelegatedAdminAccountRequest = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const GetEc2DeepInspectionConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() => Schema_Record(Schema_String, Never));

export type GetEc2DeepInspectionConfigurationRequest = Readonly<
  Record<typeof Schema_String.Type, typeof Never.Type>
>;

export const GetEncryptionKeyResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      kmsKeyId: Schema_String.check(schemaPattern_17),
    }),
);

export type GetEncryptionKeyResponseContent = {
  readonly kmsKeyId: typeof Schema_String.Type;
};

export const GetFindingsReportStatusRequest = CancelSbomExportResponseContent;

export type GetFindingsReportStatusRequest = {
  readonly reportId?: typeof Schema_String.Type;
};

export const GetMemberRequest = AssociateMemberRequest;

export type GetMemberRequest = {
  readonly accountId: typeof Schema_String.Type;
};

export const GetSbomExportRequest = CancelFindingsReportRequest;

export type GetSbomExportRequest = {
  readonly reportId: typeof Schema_String.Type;
};

export const ListCodeSecurityIntegrationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      maxResults: optionalKey(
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

export type ListCodeSecurityIntegrationsRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListCodeSecurityScanConfigurationAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      scanConfigurationArn: Schema_String.check(schemaPattern_8),
      nextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(1000000))),
      ),
      maxResults: optionalKey(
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

export type ListCodeSecurityScanConfigurationAssociationsRequest = {
  readonly scanConfigurationArn: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListCodeSecurityScanConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(1000000))),
      ),
      maxResults: optionalKey(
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

export type ListCodeSecurityScanConfigurationsRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListConnectorScanConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      awsConfigConnectorArns: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(512),
              schemaPattern_19,
            ),
          ).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
      maxResults: optionalKey(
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
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(1024),
          ),
        ),
      ),
    }),
  );

export type ListConnectorScanConfigurationsRequest = {
  readonly awsConfigConnectorArns?: ReadonlyArray<typeof Schema_String.Type>;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListDelegatedAdminAccountsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(5).annotate({
              expected: "a value less than or equal to 5",
            }),
          ),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(1000000))),
      ),
    }),
  );

export type ListDelegatedAdminAccountsRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListMembersRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    onlyAssociated: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    maxResults: optionalKey(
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
    nextToken: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(1000000))),
    ),
  }),
);

export type ListMembersRequest = {
  readonly onlyAssociated?: typeof Schema_Boolean.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(isMinLength(1), isMaxCodePoints(1011)),
  }),
);

export type ListTagsForResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
};

export const ListUsageTotalsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    accountIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_3)).check(
          isMinLength(1),
          isMaxLength(7000),
        ),
      ),
    ),
  }),
);

export type ListUsageTotalsRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly accountIds?: ReadonlyArray<typeof Schema_String.Type>;
};

export const SendCisSessionHealthRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      scanJobId: Schema_String.check(schemaPattern_15),
      sessionToken: Schema_String.check(schemaPattern_15),
    }),
);

export type SendCisSessionHealthRequest = {
  readonly scanJobId: typeof Schema_String.Type;
  readonly sessionToken: typeof Schema_String.Type;
};

export const StartOnDemandScanResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      scanId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_18,
      ),
    }),
  );

export type StartOnDemandScanResponseContent = {
  readonly scanId: typeof Schema_String.Type;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(isMinLength(1), isMaxCodePoints(1011)),
    tagKeys: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_21,
      ),
    ).check(isMinLength(0), isMaxLength(50)),
  }),
);

export type UntagResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tagKeys: ReadonlyArray<typeof Schema_String.Type>;
};

export const UpdateCisScanConfigurationResponseContent =
  DeleteCisScanConfigurationRequest;

export type UpdateCisScanConfigurationResponseContent = {
  readonly scanConfigurationArn: typeof Schema_String.Type;
};

export const UpdateCodeSecurityScanConfigurationResponseContent =
  DeleteCodeSecurityScanConfigurationResponseContent;

export type UpdateCodeSecurityScanConfigurationResponseContent = {
  readonly scanConfigurationArn?: typeof Schema_String.Type;
};

export const UpdateConnectorResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      connectorArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_11,
          ),
        ),
      ),
    }),
);

export type UpdateConnectorResponseContent = {
  readonly connectorArn?: typeof Schema_String.Type;
};

export const UpdateEc2DeepInspectionConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      activateDeepInspection: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      packagePaths: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(512),
              schemaPattern_16,
            ),
          ).check(isMaxLength(5)),
        ),
      ),
    }),
  );

export type UpdateEc2DeepInspectionConfigurationRequest = {
  readonly activateDeepInspection?: typeof Schema_Boolean.Type;
  readonly packagePaths?: ReadonlyArray<typeof Schema_String.Type>;
};

export const UpdateFilterResponseContent = CreateFilterResponseContent;

export type UpdateFilterResponseContent = {
  readonly arn: typeof Schema_String.Type;
};

export const UpdateOrgEc2DeepInspectionConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      orgPackagePaths: Schema_Array(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_16,
        ),
      ).check(isMaxLength(5)),
    }),
  );

export type UpdateOrgEc2DeepInspectionConfigurationRequest = {
  readonly orgPackagePaths: ReadonlyArray<typeof Schema_String.Type>;
};

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof Schema_String.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = {
  readonly name: typeof Schema_String.Type;
  readonly message: typeof Schema_String.Type;
};

export const MemberAccountEc2DeepInspectionStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      accountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      activateDeepInspection: Schema_Boolean,
    }).annotate({ identifier: "MemberAccountEc2DeepInspectionStatus" }),
  );

export type MemberAccountEc2DeepInspectionStatus = {
  readonly accountId: typeof Schema_String.Type;
  readonly activateDeepInspection: typeof Schema_Boolean.Type;
};

export const CisSecurityLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CisSecurityLevel" }),
);

export type CisSecurityLevel = typeof Schema_String.Type;

export const CisTagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String.check(isMaxCodePoints(256))).check(
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).annotate({
      identifier: "CisTagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type CisTagMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const IntegrationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IntegrationType" }),
);

export type IntegrationType = typeof Schema_String.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String.check(isMaxCodePoints(256))).check(
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const IntegrationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IntegrationStatus" }),
);

export type IntegrationStatus = typeof Schema_String.Type;

export const ConfigurationLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConfigurationLevel" }),
);

export type ConfigurationLevel = typeof Schema_String.Type;

export const ConnectorCloudProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConnectorCloudProvider" }),
);

export type ConnectorCloudProvider = typeof Schema_String.Type;

export const ConnectorTagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
  ).check(
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_23,
      ),
    ).annotate({
      identifier: "ConnectorTagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ConnectorTagMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const FilterAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FilterAction" }),
);

export type FilterAction = typeof Schema_String.Type;

export const ReportFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReportFormat" }),
);

export type ReportFormat = typeof Schema_String.Type;

export const Destination = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bucketName: Schema_String,
    keyPrefix: optionalKey(optionalRestJsonMember(Schema_String)),
    kmsKeyArn: Schema_String,
    expectedBucketOwner: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "Destination" }),
);

export type Destination = {
  readonly bucketName: typeof Schema_String.Type;
  readonly keyPrefix?: typeof Schema_String.Type;
  readonly kmsKeyArn: typeof Schema_String.Type;
  readonly expectedBucketOwner?: typeof Schema_String.Type;
};

export const SbomReportFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SbomReportFormat" }),
);

export type SbomReportFormat = typeof Schema_String.Type;

export const AutoEnable = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ec2: Schema_Boolean,
    ecr: Schema_Boolean,
    lambda: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    lambdaCode: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    codeRepository: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    ami: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "AutoEnable" }),
);

export type AutoEnable = {
  readonly ec2: typeof Schema_Boolean.Type;
  readonly ecr: typeof Schema_Boolean.Type;
  readonly lambda?: typeof Schema_Boolean.Type;
  readonly lambdaCode?: typeof Schema_Boolean.Type;
  readonly codeRepository?: typeof Schema_Boolean.Type;
  readonly ami?: typeof Schema_Boolean.Type;
};

export const ResourceScanType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceScanType" }),
);

export type ResourceScanType = typeof Schema_String.Type;

export const CisReportFormat: Codec<CisReportFormat> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "CisReportFormat" }),
  );

export type CisReportFormat = typeof Schema_String.Type;

export const CisReportStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CisReportStatus" }),
);

export type CisReportStatus = typeof Schema_String.Type;

export const CisScanResultDetailsSortBy: Codec<CisScanResultDetailsSortBy> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "CisScanResultDetailsSortBy" }),
  );

export type CisScanResultDetailsSortBy = typeof Schema_String.Type;

export const CisSortOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CisSortOrder" }),
);

export type CisSortOrder = typeof Schema_String.Type;

export const ClusterForImageFilterCriteria = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      resourceId: Schema_String.check(schemaPattern_25),
    }).annotate({ identifier: "ClusterForImageFilterCriteria" }),
);

export type ClusterForImageFilterCriteria = {
  readonly resourceId: typeof Schema_String.Type;
};

export const CodeSecurityIntegrationVpcConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      vpcId: Schema_String.check(schemaPattern_27),
      vpcEndpointId: Schema_String.check(schemaPattern_28),
      codeConnectionsHostArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_29)),
      ),
      subnetIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_30)).check(
            isMaxLength(16),
          ),
        ),
      ),
      securityGroups: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_31)).check(
            isMaxLength(5),
          ),
        ),
      ),
      tlsCertificate: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(16384),
            schemaPattern_32,
          ),
        ),
      ),
    }).annotate({ identifier: "CodeSecurityIntegrationVpcConfiguration" }),
  );

export type CodeSecurityIntegrationVpcConfiguration = {
  readonly vpcId: typeof Schema_String.Type;
  readonly vpcEndpointId: typeof Schema_String.Type;
  readonly codeConnectionsHostArn?: typeof Schema_String.Type;
  readonly subnetIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly securityGroups?: ReadonlyArray<typeof Schema_String.Type>;
  readonly tlsCertificate?: typeof Schema_String.Type;
};

export const CodeSecurityResource = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        projectId: Schema_String.check(schemaPattern_33),
      }).annotate({ title: "projectId" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "CodeSecurityResource" }),
);

export type CodeSecurityResource = {
  readonly projectId: typeof Schema_String.Type;
};

export const CodeScanStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CodeScanStatus" }),
);

export type CodeScanStatus = typeof Schema_String.Type;

export const Ec2DeepInspectionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Ec2DeepInspectionStatus" }),
);

export type Ec2DeepInspectionStatus = typeof Schema_String.Type;

export const ScanType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScanType" }),
);

export type ScanType = typeof Schema_String.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof Schema_String.Type;

export const ExternalReportStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExternalReportStatus" }),
);

export type ExternalReportStatus = typeof Schema_String.Type;

export const ReportingErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReportingErrorCode" }),
);

export type ReportingErrorCode = typeof Schema_String.Type;

export const OnDemandResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OnDemandResourceType" }),
);

export type OnDemandResourceType = typeof Schema_String.Type;

export const OnDemandScanStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OnDemandScanStatus" }),
);

export type OnDemandScanStatus = typeof Schema_String.Type;

export const OnDemandScanStatusReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OnDemandScanStatusReason" }),
);

export type OnDemandScanStatusReason = typeof Schema_String.Type;

export const Service = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Service" }),
);

export type Service = typeof Schema_String.Type;

export const CisScanConfigurationsSortBy: Codec<CisScanConfigurationsSortBy> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "CisScanConfigurationsSortBy" }),
  );

export type CisScanConfigurationsSortBy = typeof Schema_String.Type;

export const CisScanResultsAggregatedByChecksSortBy: Codec<CisScanResultsAggregatedByChecksSortBy> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "CisScanResultsAggregatedByChecksSortBy",
    }),
  );

export type CisScanResultsAggregatedByChecksSortBy = typeof Schema_String.Type;

export const CisScanResultsAggregatedByTargetResourceSortBy: Codec<CisScanResultsAggregatedByTargetResourceSortBy> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "CisScanResultsAggregatedByTargetResourceSortBy",
    }),
  );

export type CisScanResultsAggregatedByTargetResourceSortBy =
  typeof Schema_String.Type;

export const ListCisScansDetailLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ListCisScansDetailLevel" }),
);

export type ListCisScansDetailLevel = typeof Schema_String.Type;

export const ListCisScansSortBy: Codec<ListCisScansSortBy> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "ListCisScansSortBy" }),
  );

export type ListCisScansSortBy = typeof Schema_String.Type;

export const GroupKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GroupKey" }),
);

export type GroupKey = typeof Schema_String.Type;

export const AggregationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AggregationType" }),
);

export type AggregationType = typeof Schema_String.Type;

export const SearchVulnerabilitiesFilterCriteria =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      vulnerabilityIds: Schema_Array(
        Schema_String.check(schemaPattern_42),
      ).check(isMinLength(1), isMaxLength(1)),
    }).annotate({ identifier: "SearchVulnerabilitiesFilterCriteria" }),
  );

export type SearchVulnerabilitiesFilterCriteria = {
  readonly vulnerabilityIds: ReadonlyArray<typeof Schema_String.Type>;
};

export const StartCisSessionMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sessionToken: Schema_String.check(schemaPattern_15),
  }).annotate({ identifier: "StartCisSessionMessage" }),
);

export type StartCisSessionMessage = {
  readonly sessionToken: typeof Schema_String.Type;
};

export const AssociationResultStatusCode = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "AssociationResultStatusCode" }),
);

export type AssociationResultStatusCode = typeof Schema_String.Type;

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Status" }),
);

export type Status = typeof Schema_String.Type;

export const ErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ErrorCode" }),
);

export type ErrorCode = typeof Schema_String.Type;

export const CodeLine = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    content: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(240)),
    lineNumber: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "CodeLine" }),
);

export type CodeLine = {
  readonly content: typeof Schema_String.Type;
  readonly lineNumber: typeof Schema_Number.Type;
};

export const SuggestedFix = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
      ),
    ),
    code: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2500)),
      ),
    ),
  }).annotate({ identifier: "SuggestedFix" }),
);

export type SuggestedFix = {
  readonly description?: typeof Schema_String.Type;
  readonly code?: typeof Schema_String.Type;
};

export const CodeSnippetErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CodeSnippetErrorCode" }),
);

export type CodeSnippetErrorCode = typeof Schema_String.Type;

export const CisaData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dateAdded: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    dateDue: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    action: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinCodePoints(0))),
    ),
  }).annotate({ identifier: "CisaData" }),
);

export type CisaData = {
  readonly dateAdded?: typeof Schema_Number.Type;
  readonly dateDue?: typeof Schema_Number.Type;
  readonly action?: typeof Schema_String.Type;
};

export const Evidence = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    evidenceRule: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinCodePoints(0))),
    ),
    evidenceDetail: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinCodePoints(0))),
    ),
    severity: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinCodePoints(0))),
    ),
  }).annotate({ identifier: "Evidence" }),
);

export type Evidence = {
  readonly evidenceRule?: typeof Schema_String.Type;
  readonly evidenceDetail?: typeof Schema_String.Type;
  readonly severity?: typeof Schema_String.Type;
};

export const ExploitObserved = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    lastSeen: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    firstSeen: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ExploitObserved" }),
);

export type ExploitObserved = {
  readonly lastSeen?: typeof Schema_Number.Type;
  readonly firstSeen?: typeof Schema_Number.Type;
};

export const FindingDetailsErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FindingDetailsErrorCode" }),
);

export type FindingDetailsErrorCode = typeof Schema_String.Type;

export const FreeTrialInfoErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FreeTrialInfoErrorCode" }),
);

export type FreeTrialInfoErrorCode = typeof Schema_String.Type;

export const OneTimeSchedule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "OneTimeSchedule" }),
);

export type OneTimeSchedule = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const TargetResourceTags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    ).check(isMinLength(1), isMaxLength(5)),
  ).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(5).annotate({ expected: "a value with at most 5 entries" }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_43,
      ),
    ).annotate({
      identifier: "TargetResourceTags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TargetResourceTags = Readonly<
  Record<typeof Schema_String.Type, ReadonlyArray<typeof Schema_String.Type>>
>;

export const RuleSetCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RuleSetCategory" }),
);

export type RuleSetCategory = typeof Schema_String.Type;

export const ProjectSelectionScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProjectSelectionScope" }),
);

export type ProjectSelectionScope = typeof Schema_String.Type;

export const DateFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    startInclusive: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    endInclusive: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "DateFilter" }),
);

export type DateFilter = {
  readonly startInclusive?: typeof Schema_Number.Type;
  readonly endInclusive?: typeof Schema_Number.Type;
};

export const NumberFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    upperInclusive: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lowerInclusive: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "NumberFilter" }),
);

export type NumberFilter = {
  readonly upperInclusive?: typeof Schema_Number.Type;
  readonly lowerInclusive?: typeof Schema_Number.Type;
};

export const PortRangeFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    beginInclusive: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
    ),
    endInclusive: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "PortRangeFilter" }),
);

export type PortRangeFilter = {
  readonly beginInclusive?: typeof Schema_Number.Type;
  readonly endInclusive?: typeof Schema_Number.Type;
};

export const CisFindingStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CisFindingStatus" }),
);

export type CisFindingStatus = typeof Schema_String.Type;

export const AmiScanDuration = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AmiScanDuration" }),
);

export type AmiScanDuration = typeof Schema_String.Type;

export const AmiConfigurationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AmiConfigurationStatus" }),
);

export type AmiConfigurationStatus = typeof Schema_String.Type;

export const RelationshipStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RelationshipStatus" }),
);

export type RelationshipStatus = typeof Schema_String.Type;

export const Operation = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Operation" }),
);

export type Operation = typeof Schema_String.Type;

export const CisNumberFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    upperInclusive: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    lowerInclusive: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "CisNumberFilter" }),
);

export type CisNumberFilter = {
  readonly upperInclusive?: typeof Schema_Number.Type;
  readonly lowerInclusive?: typeof Schema_Number.Type;
};

export const StatusCounts = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    failed: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    skipped: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    passed: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "StatusCounts" }),
);

export type StatusCounts = {
  readonly failed?: typeof Schema_Number.Type;
  readonly skipped?: typeof Schema_Number.Type;
  readonly passed?: typeof Schema_Number.Type;
};

export const CisTargetStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CisTargetStatus" }),
);

export type CisTargetStatus = typeof Schema_String.Type;

export const CisTargetStatusReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CisTargetStatusReason" }),
);

export type CisTargetStatusReason = typeof Schema_String.Type;

export const CisDateFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    earliestScanStartTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    latestScanStartTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "CisDateFilter" }),
);

export type CisDateFilter = {
  readonly earliestScanStartTime?: typeof Schema_Number.Type;
  readonly latestScanStartTime?: typeof Schema_Number.Type;
};

export const CisScanStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CisScanStatus" }),
);

export type CisScanStatus = typeof Schema_String.Type;

export const PeriodicScanFrequency = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PeriodicScanFrequency" }),
);

export type PeriodicScanFrequency = typeof Schema_String.Type;

export const ContinuousIntegrationScanEvent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "ContinuousIntegrationScanEvent" }),
);

export type ContinuousIntegrationScanEvent = typeof Schema_String.Type;

export const EnablementStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EnablementStatus" }),
);

export type EnablementStatus = typeof Schema_String.Type;

export const CoverageDateFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    startInclusive: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    endInclusive: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "CoverageDateFilter" }),
);

export type CoverageDateFilter = {
  readonly startInclusive?: typeof Schema_Number.Type;
  readonly endInclusive?: typeof Schema_Number.Type;
};

export const CoverageNumberFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    upperInclusive: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    lowerInclusive: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "CoverageNumberFilter" }),
);

export type CoverageNumberFilter = {
  readonly upperInclusive?: typeof Schema_Number.Type;
  readonly lowerInclusive?: typeof Schema_Number.Type;
};

export const CoverageResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CoverageResourceType" }),
);

export type CoverageResourceType = typeof Schema_String.Type;

export const ScanMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScanMode" }),
);

export type ScanMode = typeof Schema_String.Type;

export const Provider = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Provider" }),
);

export type Provider = typeof Schema_String.Type;

export const DelegatedAdminStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DelegatedAdminStatus" }),
);

export type DelegatedAdminStatus = typeof Schema_String.Type;

export const StringComparison = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StringComparison" }),
);

export type StringComparison = typeof Schema_String.Type;

export const SortField = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SortField" }),
);

export type SortField = typeof Schema_String.Type;

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SortOrder" }),
);

export type SortOrder = typeof Schema_String.Type;

export const FindingType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FindingType" }),
);

export type FindingType = typeof Schema_String.Type;

export const Severity = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Severity" }),
);

export type Severity = typeof Schema_String.Type;

export const FindingStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FindingStatus" }),
);

export type FindingStatus = typeof Schema_String.Type;

export const FixAvailable = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FixAvailable" }),
);

export type FixAvailable = typeof Schema_String.Type;

export const ExploitAvailable = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExploitAvailable" }),
);

export type ExploitAvailable = typeof Schema_String.Type;

export const ExploitabilityDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    lastKnownExploitAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ExploitabilityDetails" }),
);

export type ExploitabilityDetails = {
  readonly lastKnownExploitAt?: typeof Schema_Number.Type;
};

export const EpssDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    score: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1).annotate({
            expected: "a value less than or equal to 1",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "EpssDetails" }),
);

export type EpssDetails = {
  readonly score?: typeof Schema_Number.Type;
};

export const VulnerabilitySource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VulnerabilitySource" }),
);

export type VulnerabilitySource = typeof Schema_String.Type;

export const AtigData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    firstSeen: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastSeen: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    targets: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(50)),
        ).check(isMinLength(0)),
      ),
    ),
    ttps: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(30)),
        ).check(isMinLength(0)),
      ),
    ),
  }).annotate({ identifier: "AtigData" }),
);

export type AtigData = {
  readonly firstSeen?: typeof Schema_Number.Type;
  readonly lastSeen?: typeof Schema_Number.Type;
  readonly targets?: ReadonlyArray<typeof Schema_String.Type>;
  readonly ttps?: ReadonlyArray<typeof Schema_String.Type>;
};

export const Cvss4 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    baseScore: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
    scoringVector: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinCodePoints(0))),
    ),
  }).annotate({ identifier: "Cvss4" }),
);

export type Cvss4 = {
  readonly baseScore?: typeof Schema_Number.Type;
  readonly scoringVector?: typeof Schema_String.Type;
};

export const Cvss3 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    baseScore: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
    scoringVector: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinCodePoints(0))),
    ),
  }).annotate({ identifier: "Cvss3" }),
);

export type Cvss3 = {
  readonly baseScore?: typeof Schema_Number.Type;
  readonly scoringVector?: typeof Schema_String.Type;
};

export const Cvss2 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    baseScore: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
    scoringVector: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinCodePoints(0))),
    ),
  }).annotate({ identifier: "Cvss2" }),
);

export type Cvss2 = {
  readonly baseScore?: typeof Schema_Number.Type;
  readonly scoringVector?: typeof Schema_String.Type;
};

export const Epss = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    score: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
  }).annotate({ identifier: "Epss" }),
);

export type Epss = {
  readonly score?: typeof Schema_Number.Type;
};

export const CisRuleStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CisRuleStatus" }),
);

export type CisRuleStatus = typeof Schema_String.Type;

export const StopCisSessionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StopCisSessionStatus" }),
);

export type StopCisSessionStatus = typeof Schema_String.Type;

export const StopCisMessageProgress = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    totalChecks: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(65536).annotate({
            expected: "a value less than or equal to 65536",
          }),
        ),
      ),
    ),
    successfulChecks: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(65536).annotate({
            expected: "a value less than or equal to 65536",
          }),
        ),
      ),
    ),
    failedChecks: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(65536).annotate({
            expected: "a value less than or equal to 65536",
          }),
        ),
      ),
    ),
    notEvaluatedChecks: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(65536).annotate({
            expected: "a value less than or equal to 65536",
          }),
        ),
      ),
    ),
    unknownChecks: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(65536).annotate({
            expected: "a value less than or equal to 65536",
          }),
        ),
      ),
    ),
    notApplicableChecks: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(65536).annotate({
            expected: "a value less than or equal to 65536",
          }),
        ),
      ),
    ),
    informationalChecks: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(65536).annotate({
            expected: "a value less than or equal to 65536",
          }),
        ),
      ),
    ),
    errorChecks: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(65536).annotate({
            expected: "a value less than or equal to 65536",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "StopCisMessageProgress" }),
);

export type StopCisMessageProgress = {
  readonly totalChecks?: typeof Schema_Number.Type;
  readonly successfulChecks?: typeof Schema_Number.Type;
  readonly failedChecks?: typeof Schema_Number.Type;
  readonly notEvaluatedChecks?: typeof Schema_Number.Type;
  readonly unknownChecks?: typeof Schema_Number.Type;
  readonly notApplicableChecks?: typeof Schema_Number.Type;
  readonly informationalChecks?: typeof Schema_Number.Type;
  readonly errorChecks?: typeof Schema_Number.Type;
};

export const ComputePlatform = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vendor: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(16))),
    ),
    product: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(32))),
    ),
    version: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(8))),
    ),
  }).annotate({ identifier: "ComputePlatform" }),
);

export type ComputePlatform = {
  readonly vendor?: typeof Schema_String.Type;
  readonly product?: typeof Schema_String.Type;
  readonly version?: typeof Schema_String.Type;
};

export const UpdateGitLabSelfManagedIntegrationDetail =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      authCode: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(1024),
      ),
      stateToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(1024),
            schemaPattern_46,
          ),
        ),
      ),
    }).annotate({ identifier: "UpdateGitLabSelfManagedIntegrationDetail" }),
  );

export type UpdateGitLabSelfManagedIntegrationDetail = {
  readonly authCode: typeof Schema_String.Type;
  readonly stateToken?: typeof Schema_String.Type;
};

export const UpdateGitHubIntegrationDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      code: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(1024),
      ),
      installationId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
      ),
      stateToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(1024),
            schemaPattern_46,
          ),
        ),
      ),
    }).annotate({ identifier: "UpdateGitHubIntegrationDetail" }),
);

export type UpdateGitHubIntegrationDetail = {
  readonly code: typeof Schema_String.Type;
  readonly installationId: typeof Schema_String.Type;
  readonly stateToken?: typeof Schema_String.Type;
};

export const EcrRescanDuration = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EcrRescanDuration" }),
);

export type EcrRescanDuration = typeof Schema_String.Type;

export const EcrPullDateRescanDuration = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EcrPullDateRescanDuration" }),
);

export type EcrPullDateRescanDuration = typeof Schema_String.Type;

export const EcrPullDateRescanMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EcrPullDateRescanMode" }),
);

export type EcrPullDateRescanMode = typeof Schema_String.Type;

export const Ec2ScanMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Ec2ScanMode" }),
);

export type Ec2ScanMode = typeof Schema_String.Type;

export const InheritanceMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InheritanceMode" }),
);

export type InheritanceMode = typeof Schema_String.Type;

export const FreeTrialType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FreeTrialType" }),
);

export type FreeTrialType = typeof Schema_String.Type;

export const FreeTrialStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FreeTrialStatus" }),
);

export type FreeTrialStatus = typeof Schema_String.Type;

export const CloudProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CloudProvider" }),
);

export type CloudProvider = typeof Schema_String.Type;

export const Time = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    timeOfDay: Schema_String.check(schemaPattern_47),
    timezone: Schema_String.check(isMinLength(1), isMaxCodePoints(50)),
  }).annotate({ identifier: "Time" }),
);

export type Time = {
  readonly timeOfDay: typeof Schema_String.Type;
  readonly timezone: typeof Schema_String.Type;
};

export const Day = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Day" }),
);

export type Day = typeof Schema_String.Type;

export const MapComparison = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MapComparison" }),
);

export type MapComparison = typeof Schema_String.Type;

export const ResourceStringComparison = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceStringComparison" }),
);

export type ResourceStringComparison = typeof Schema_String.Type;

export const ResourceMapComparison = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceMapComparison" }),
);

export type ResourceMapComparison = typeof Schema_String.Type;

export const CisFindingStatusComparison = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CisFindingStatusComparison" }),
);

export type CisFindingStatusComparison = typeof Schema_String.Type;

export const CisStringComparison = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CisStringComparison" }),
);

export type CisStringComparison = typeof Schema_String.Type;

export const CisSecurityLevelComparison = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CisSecurityLevelComparison" }),
);

export type CisSecurityLevelComparison = typeof Schema_String.Type;

export const EcrRescanDurationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EcrRescanDurationStatus" }),
);

export type EcrRescanDurationStatus = typeof Schema_String.Type;

export const Ec2ScanModeStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Ec2ScanModeStatus" }),
);

export type Ec2ScanModeStatus = typeof Schema_String.Type;

export const VMScannerStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VMScannerStatus" }),
);

export type VMScannerStatus = typeof Schema_String.Type;

export const AmiScanMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AmiScanMode" }),
);

export type AmiScanMode = typeof Schema_String.Type;

export const AmiTagFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    value: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(256))),
    ),
  }).annotate({ identifier: "AmiTagFilter" }),
);

export type AmiTagFilter = {
  readonly key: typeof Schema_String.Type;
  readonly value?: typeof Schema_String.Type;
};

export const TagComparison = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TagComparison" }),
);

export type TagComparison = typeof Schema_String.Type;

export const CisResultStatusComparison = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CisResultStatusComparison" }),
);

export type CisResultStatusComparison = typeof Schema_String.Type;

export const CisResultStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CisResultStatus" }),
);

export type CisResultStatus = typeof Schema_String.Type;

export const CisTargetStatusComparison = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CisTargetStatusComparison" }),
);

export type CisTargetStatusComparison = typeof Schema_String.Type;

export const CisScanStatusComparison = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CisScanStatusComparison" }),
);

export type CisScanStatusComparison = typeof Schema_String.Type;

export const ConnectorArnComparison = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConnectorArnComparison" }),
);

export type ConnectorArnComparison = typeof Schema_String.Type;

export const AwsConfigConnectorArnComparison = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "AwsConfigConnectorArnComparison" }),
);

export type AwsConfigConnectorArnComparison = typeof Schema_String.Type;

export const ConnectorTypeComparison = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConnectorTypeComparison" }),
);

export type ConnectorTypeComparison = typeof Schema_String.Type;

export const ConnectorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConnectorType" }),
);

export type ConnectorType = typeof Schema_String.Type;

export const ProviderComparison = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProviderComparison" }),
);

export type ProviderComparison = typeof Schema_String.Type;

export const ConnectorHealthStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConnectorHealthStatus" }),
);

export type ConnectorHealthStatus = typeof Schema_String.Type;

export const CoverageStringComparison = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CoverageStringComparison" }),
);

export type CoverageStringComparison = typeof Schema_String.Type;

export const CoverageMapComparison = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CoverageMapComparison" }),
);

export type CoverageMapComparison = typeof Schema_String.Type;

export const ScanStatusCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScanStatusCode" }),
);

export type ScanStatusCode = typeof Schema_String.Type;

export const ScanStatusReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScanStatusReason" }),
);

export type ScanStatusReason = typeof Schema_String.Type;

export const EcrContainerImageMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tags: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    imagePulledAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastInUseAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    inUseCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "EcrContainerImageMetadata" }),
);

export type EcrContainerImageMetadata = {
  readonly tags?: ReadonlyArray<typeof Schema_String.Type>;
  readonly imagePulledAt?: typeof Schema_Number.Type;
  readonly lastInUseAt?: typeof Schema_Number.Type;
  readonly inUseCount?: typeof Schema_Number.Type;
};

export const ContainerImageMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    imageTags: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    imagePulledAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastInUseAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    inUseCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ContainerImageMetadata" }),
);

export type ContainerImageMetadata = {
  readonly imageTags?: ReadonlyArray<typeof Schema_String.Type>;
  readonly imagePulledAt?: typeof Schema_Number.Type;
  readonly lastInUseAt?: typeof Schema_Number.Type;
  readonly inUseCount?: typeof Schema_Number.Type;
};

export const ContainerRepositoryMetadata = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: optionalKey(optionalRestJsonMember(Schema_String)),
      scanFrequency: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "ContainerRepositoryMetadata" }),
);

export type ContainerRepositoryMetadata = {
  readonly name?: typeof Schema_String.Type;
  readonly scanFrequency?: typeof Schema_String.Type;
};

export const ContainerRegistryMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ContainerRegistryMetadata" }),
);

export type ContainerRegistryMetadata = {
  readonly name?: typeof Schema_String.Type;
};

export const AggregationFindingType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AggregationFindingType" }),
);

export type AggregationFindingType = typeof Schema_String.Type;

export const AggregationResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AggregationResourceType" }),
);

export type AggregationResourceType = typeof Schema_String.Type;

export const AccountSortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AccountSortBy" }),
);

export type AccountSortBy = typeof Schema_String.Type;

export const AmiSortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AmiSortBy" }),
);

export type AmiSortBy = typeof Schema_String.Type;

export const ScanSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScanSource" }),
);

export type ScanSource = typeof Schema_String.Type;

export const AwsEcrContainerSortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AwsEcrContainerSortBy" }),
);

export type AwsEcrContainerSortBy = typeof Schema_String.Type;

export const Ec2InstanceSortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Ec2InstanceSortBy" }),
);

export type Ec2InstanceSortBy = typeof Schema_String.Type;

export const FindingTypeSortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FindingTypeSortBy" }),
);

export type FindingTypeSortBy = typeof Schema_String.Type;

export const ImageLayerSortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ImageLayerSortBy" }),
);

export type ImageLayerSortBy = typeof Schema_String.Type;

export const PackageSortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PackageSortBy" }),
);

export type PackageSortBy = typeof Schema_String.Type;

export const RepositorySortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RepositorySortBy" }),
);

export type RepositorySortBy = typeof Schema_String.Type;

export const TitleSortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TitleSortBy" }),
);

export type TitleSortBy = typeof Schema_String.Type;

export const LambdaLayerSortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LambdaLayerSortBy" }),
);

export type LambdaLayerSortBy = typeof Schema_String.Type;

export const LambdaFunctionSortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LambdaFunctionSortBy" }),
);

export type LambdaFunctionSortBy = typeof Schema_String.Type;

export const CodeRepositorySortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CodeRepositorySortBy" }),
);

export type CodeRepositorySortBy = typeof Schema_String.Type;

export const VmInstanceSortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VmInstanceSortBy" }),
);

export type VmInstanceSortBy = typeof Schema_String.Type;

export const ContainerImageSortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContainerImageSortBy" }),
);

export type ContainerImageSortBy = typeof Schema_String.Type;

export const ServerlessFunctionSortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ServerlessFunctionSortBy" }),
);

export type ServerlessFunctionSortBy = typeof Schema_String.Type;

export const SeverityCounts = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    all: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    medium: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    high: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    critical: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    low: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    informational: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    untriaged: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "SeverityCounts" }),
);

export type SeverityCounts = {
  readonly all?: typeof Schema_Number.Type;
  readonly medium?: typeof Schema_Number.Type;
  readonly high?: typeof Schema_Number.Type;
  readonly critical?: typeof Schema_Number.Type;
  readonly low?: typeof Schema_Number.Type;
  readonly informational?: typeof Schema_Number.Type;
  readonly untriaged?: typeof Schema_Number.Type;
};

export const Recommendation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    text: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    Url: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
  }).annotate({ identifier: "Recommendation" }),
);

export type Recommendation = {
  readonly text?: typeof Schema_String.Type;
  readonly Url?: typeof Schema_String.Type;
};

export const PortRange = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    begin: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
    end: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
  }).annotate({ identifier: "PortRange" }),
);

export type PortRange = {
  readonly begin: typeof Schema_Number.Type;
  readonly end: typeof Schema_Number.Type;
};

export const NetworkProtocol = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NetworkProtocol" }),
);

export type NetworkProtocol = typeof Schema_String.Type;

export const CvssScore = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    baseScore: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    scoringVector: Schema_String.check(isMinLength(1)),
    version: Schema_String.check(isMinLength(1)),
    source: Schema_String.check(isMinLength(1)),
  }).annotate({ identifier: "CvssScore" }),
);

export type CvssScore = {
  readonly baseScore: typeof Schema_Number.Type;
  readonly scoringVector: typeof Schema_String.Type;
  readonly version: typeof Schema_String.Type;
  readonly source: typeof Schema_String.Type;
};

export const CodeFilePath = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fileName: Schema_String.check(isMinLength(1)),
    filePath: Schema_String.check(isMinLength(1)),
    startLine: Schema_Number.check(Schema_isFinite()),
    endLine: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "CodeFilePath" }),
);

export type CodeFilePath = {
  readonly fileName: typeof Schema_String.Type;
  readonly filePath: typeof Schema_String.Type;
  readonly startLine: typeof Schema_Number.Type;
  readonly endLine: typeof Schema_Number.Type;
};

export const UsageType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UsageType" }),
);

export type UsageType = typeof Schema_String.Type;

export const Currency = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Currency" }),
);

export type Currency = typeof Schema_String.Type;

export const UpdateGitHubEnterpriseServerAppInstallationDetail =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      code: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(1024),
      ),
      installationId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
      ),
      stateToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(1024),
            schemaPattern_46,
          ),
        ),
      ),
    }).annotate({
      identifier: "UpdateGitHubEnterpriseServerAppInstallationDetail",
    }),
  );

export type UpdateGitHubEnterpriseServerAppInstallationDetail = {
  readonly code: typeof Schema_String.Type;
  readonly installationId: typeof Schema_String.Type;
  readonly stateToken?: typeof Schema_String.Type;
};

export const GitHubEnterpriseServerAppRegistrationDetail =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      manifestCode: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_52,
      ),
    }).annotate({ identifier: "GitHubEnterpriseServerAppRegistrationDetail" }),
  );

export type GitHubEnterpriseServerAppRegistrationDetail = {
  readonly manifestCode: typeof Schema_String.Type;
};

export const ContainerImageRescanDuration = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ContainerImageRescanDuration" }),
);

export type ContainerImageRescanDuration = typeof Schema_String.Type;

export const ContainerImagePullDateRescanDuration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "ContainerImagePullDateRescanDuration",
    }),
  );

export type ContainerImagePullDateRescanDuration = typeof Schema_String.Type;

export const RuntimeReachabilityComparison = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "RuntimeReachabilityComparison" }),
);

export type RuntimeReachabilityComparison = typeof Schema_String.Type;

export const RuntimeReachability = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RuntimeReachability" }),
);

export type RuntimeReachability = typeof Schema_String.Type;

export const RuntimeReachabilityReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RuntimeReachabilityReason" }),
);

export type RuntimeReachabilityReason = typeof Schema_String.Type;

export const PurlQualifierKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PurlQualifierKey" }),
);

export type PurlQualifierKey = typeof Schema_String.Type;

export const AwsEcsMetadataDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    detailsGroup: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    taskDefinitionArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
    ),
  }).annotate({ identifier: "AwsEcsMetadataDetails" }),
);

export type AwsEcsMetadataDetails = {
  readonly detailsGroup: typeof Schema_String.Type;
  readonly taskDefinitionArn: typeof Schema_String.Type;
};

export const ScopeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScopeType" }),
);

export type ScopeType = typeof Schema_String.Type;

export const ScopeState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScopeState" }),
);

export type ScopeState = typeof Schema_String.Type;

export const EcrScanFrequency = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EcrScanFrequency" }),
);

export type EcrScanFrequency = typeof Schema_String.Type;

export const Ec2Platform = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Ec2Platform" }),
);

export type Ec2Platform = typeof Schema_String.Type;

export const Runtime = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Runtime" }),
);

export type Runtime = typeof Schema_String.Type;

export const VmPlatform = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VmPlatform" }),
);

export type VmPlatform = typeof Schema_String.Type;

export const MachineImagePlatform = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MachineImagePlatform" }),
);

export type MachineImagePlatform = typeof Schema_String.Type;

export const AwsEc2InstanceDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    imageId: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    ipV4Addresses: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(7),
            isMaxCodePoints(15),
            schemaPattern_53,
          ),
        ),
      ),
    ),
    ipV6Addresses: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMinLength(1), isMaxCodePoints(47))),
      ),
    ),
    keyName: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    iamInstanceProfileArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    vpcId: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    subnetId: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    launchedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    platform: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
  }).annotate({ identifier: "AwsEc2InstanceDetails" }),
);

export type AwsEc2InstanceDetails = {
  readonly type?: typeof Schema_String.Type;
  readonly imageId?: typeof Schema_String.Type;
  readonly ipV4Addresses?: ReadonlyArray<typeof Schema_String.Type>;
  readonly ipV6Addresses?: ReadonlyArray<typeof Schema_String.Type>;
  readonly keyName?: typeof Schema_String.Type;
  readonly iamInstanceProfileArn?: typeof Schema_String.Type;
  readonly vpcId?: typeof Schema_String.Type;
  readonly subnetId?: typeof Schema_String.Type;
  readonly launchedAt?: typeof Schema_Number.Type;
  readonly platform?: typeof Schema_String.Type;
};

export const AwsEcrContainerImageDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      repositoryName: Schema_String.check(isMinLength(1)),
      imageTags: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(isMinLength(1))),
        ),
      ),
      pushedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      author: optionalKey(optionalRestJsonMember(Schema_String)),
      architecture: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMinLength(1))),
      ),
      imageHash: Schema_String.check(
        isMinCodePoints(71),
        isMaxCodePoints(71),
        schemaPattern_51,
      ),
      registry: Schema_String.check(isMinLength(1)),
      platform: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      lastInUseAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      inUseCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "AwsEcrContainerImageDetails" }),
);

export type AwsEcrContainerImageDetails = {
  readonly repositoryName: typeof Schema_String.Type;
  readonly imageTags?: ReadonlyArray<typeof Schema_String.Type>;
  readonly pushedAt?: typeof Schema_Number.Type;
  readonly author?: typeof Schema_String.Type;
  readonly architecture?: typeof Schema_String.Type;
  readonly imageHash: typeof Schema_String.Type;
  readonly registry: typeof Schema_String.Type;
  readonly platform?: typeof Schema_String.Type;
  readonly lastInUseAt?: typeof Schema_Number.Type;
  readonly inUseCount?: typeof Schema_Number.Type;
};

export const Vm = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    vmName: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    vmImageReference: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    ipV4Addresses: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(7),
            isMaxCodePoints(15),
            schemaPattern_53,
          ),
        ),
      ),
    ),
    ipV6Addresses: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMinLength(1), isMaxCodePoints(47))),
      ),
    ),
    networkId: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    subnetIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMinLength(1))).check(
          isMaxLength(16),
        ),
      ),
    ),
    securityGroupIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMinLength(1))).check(isMaxLength(5)),
      ),
    ),
    launchedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    platform: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    executionRole: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    keyName: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
  }).annotate({ identifier: "Vm" }),
);

export type Vm = {
  readonly type?: typeof Schema_String.Type;
  readonly vmName?: typeof Schema_String.Type;
  readonly vmImageReference?: typeof Schema_String.Type;
  readonly ipV4Addresses?: ReadonlyArray<typeof Schema_String.Type>;
  readonly ipV6Addresses?: ReadonlyArray<typeof Schema_String.Type>;
  readonly networkId?: typeof Schema_String.Type;
  readonly subnetIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly securityGroupIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly launchedAt?: typeof Schema_Number.Type;
  readonly platform?: typeof Schema_String.Type;
  readonly executionRole?: typeof Schema_String.Type;
  readonly keyName?: typeof Schema_String.Type;
};

export const Image = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    repositoryName: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    registry: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    imageTags: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String.check(isMinLength(1)))),
    ),
    imageDigest: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    pushedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    architecture: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    author: optionalKey(optionalRestJsonMember(Schema_String)),
    inUseCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    lastInUseAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    platform: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
  }).annotate({ identifier: "Image" }),
);

export type Image = {
  readonly repositoryName?: typeof Schema_String.Type;
  readonly registry?: typeof Schema_String.Type;
  readonly imageTags?: ReadonlyArray<typeof Schema_String.Type>;
  readonly imageDigest?: typeof Schema_String.Type;
  readonly pushedAt?: typeof Schema_Number.Type;
  readonly architecture?: typeof Schema_String.Type;
  readonly author?: typeof Schema_String.Type;
  readonly inUseCount?: typeof Schema_Number.Type;
  readonly lastInUseAt?: typeof Schema_Number.Type;
  readonly platform?: typeof Schema_String.Type;
};

export const CvssScoreAdjustment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    metric: Schema_String.check(isMinLength(1)),
    reason: Schema_String.check(isMinLength(1)),
  }).annotate({ identifier: "CvssScoreAdjustment" }),
);

export type CvssScoreAdjustment = {
  readonly metric: typeof Schema_String.Type;
  readonly reason: typeof Schema_String.Type;
};

export const Step = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    componentId: Schema_String,
    componentType: Schema_String,
    componentArn: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Step" }),
);

export type Step = {
  readonly componentId: typeof Schema_String.Type;
  readonly componentType: typeof Schema_String.Type;
  readonly componentArn?: typeof Schema_String.Type;
};

export const PackageManager = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PackageManager" }),
);

export type PackageManager = typeof Schema_String.Type;

export const AwsEksWorkloadInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    type: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
  }).annotate({ identifier: "AwsEksWorkloadInfo" }),
);

export type AwsEksWorkloadInfo = {
  readonly name: typeof Schema_String.Type;
  readonly type: typeof Schema_String.Type;
};

export const LambdaVpcConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    subnetIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_30)).check(
          isMaxLength(16),
        ),
      ),
    ),
    securityGroupIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_31)).check(
          isMaxLength(5),
        ),
      ),
    ),
    vpcId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_27)),
    ),
  }).annotate({ identifier: "LambdaVpcConfig" }),
);

export type LambdaVpcConfig = {
  readonly subnetIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly securityGroupIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly vpcId?: typeof Schema_String.Type;
};

export const PackageType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PackageType" }),
);

export type PackageType = typeof Schema_String.Type;

export const Architecture = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Architecture" }),
);

export type Architecture = typeof Schema_String.Type;

export const CodeRepositoryProviderType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CodeRepositoryProviderType" }),
);

export type CodeRepositoryProviderType = typeof Schema_String.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    reason: ValidationExceptionReason,
    fields: optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = {
  readonly message: typeof Schema_String.Type;
  readonly reason: ValidationExceptionReason;
  readonly fields?: ReadonlyArray<ValidationExceptionField>;
};

export const BatchUpdateMemberEc2DeepInspectionStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      accountIds: Schema_Array(MemberAccountEc2DeepInspectionStatus).check(
        isMinLength(0),
        isMaxLength(100),
      ),
    }),
  );

export type BatchUpdateMemberEc2DeepInspectionStatusRequest = {
  readonly accountIds: ReadonlyArray<MemberAccountEc2DeepInspectionStatus>;
};

export const GetCodeSecurityIntegrationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      integrationArn: Schema_String.check(schemaPattern_7),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type GetCodeSecurityIntegrationRequest = {
  readonly integrationArn: typeof Schema_String.Type;
  readonly tags?: TagMap;
};

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent = {
  readonly tags?: TagMap;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(isMinLength(1), isMaxCodePoints(1011)),
    tags: TagMap,
  }),
);

export type TagResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tags: TagMap;
};

export const ServerlessFunctionMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serverlessFunctionName: optionalKey(optionalRestJsonMember(Schema_String)),
    runtime: optionalKey(optionalRestJsonMember(Schema_String)),
    functionTags: optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "ServerlessFunctionMetadata" }),
);

export type ServerlessFunctionMetadata = {
  readonly serverlessFunctionName?: typeof Schema_String.Type;
  readonly runtime?: typeof Schema_String.Type;
  readonly functionTags?: TagMap;
};

export const CreateCodeSecurityIntegrationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      integrationArn: Schema_String.check(schemaPattern_7),
      status: IntegrationStatus,
      authorizationUrl: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
    }),
  );

export type CreateCodeSecurityIntegrationResponseContent = {
  readonly integrationArn: typeof Schema_String.Type;
  readonly status: IntegrationStatus;
  readonly authorizationUrl?: typeof Schema_String.Type;
};

export const UpdateCodeSecurityIntegrationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      integrationArn: Schema_String.check(schemaPattern_7),
      status: IntegrationStatus,
    }),
  );

export type UpdateCodeSecurityIntegrationResponseContent = {
  readonly integrationArn: typeof Schema_String.Type;
  readonly status: IntegrationStatus;
};

export const CodeSecurityIntegrationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      integrationArn: Schema_String.check(schemaPattern_7),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(60),
        schemaPattern_6,
      ),
      type: IntegrationType,
      status: IntegrationStatus,
      statusReason: Schema_String,
      createdOn: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      lastUpdateOn: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }).annotate({ identifier: "CodeSecurityIntegrationSummary" }),
);

export type CodeSecurityIntegrationSummary = {
  readonly integrationArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly type: IntegrationType;
  readonly status: IntegrationStatus;
  readonly statusReason: typeof Schema_String.Type;
  readonly createdOn: typeof Schema_Number.Type;
  readonly lastUpdateOn: typeof Schema_Number.Type;
};

export const ListFiltersRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arns: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMinLength(1), isMaxCodePoints(128))),
      ),
    ),
    action: optionalKey(optionalRestJsonMember(FilterAction)),
    nextToken: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(1000000))),
    ),
    maxResults: optionalKey(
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

export type ListFiltersRequest = {
  readonly arns?: ReadonlyArray<typeof Schema_String.Type>;
  readonly action?: FilterAction;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const DescribeOrganizationConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      autoEnable: optionalKey(optionalRestJsonMember(AutoEnable)),
      maxAccountLimitReached: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }),
  );

export type DescribeOrganizationConfigurationResponseContent = {
  readonly autoEnable?: AutoEnable;
  readonly maxAccountLimitReached?: typeof Schema_Boolean.Type;
};

export const UpdateOrganizationConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      autoEnable: AutoEnable,
    }),
  );

export type UpdateOrganizationConfigurationRequest = {
  readonly autoEnable: AutoEnable;
};

export const UpdateOrganizationConfigurationResponseContent =
  UpdateOrganizationConfigurationRequest;

export type UpdateOrganizationConfigurationResponseContent = {
  readonly autoEnable: AutoEnable;
};

export const DisableRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern,
          ),
        ).check(
          isMinLength(0),
          isMaxLength(100),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    resourceTypes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourceScanType).check(isMinLength(0), isMaxLength(6)),
      ),
    ),
  }),
);

export type DisableRequest = {
  readonly accountIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly resourceTypes?: ReadonlyArray<ResourceScanType>;
};

export const EnableRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern,
          ),
        ).check(
          isMinLength(0),
          isMaxLength(100),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    resourceTypes: Schema_Array(ResourceScanType).check(
      isMinLength(1),
      isMaxLength(6),
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
  }),
);

export type EnableRequest = {
  readonly accountIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly resourceTypes: ReadonlyArray<ResourceScanType>;
  readonly clientToken?: typeof Schema_String.Type;
};

export const GetCisScanReportResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      url: optionalKey(optionalRestJsonMember(Schema_String)),
      status: optionalKey(optionalRestJsonMember(CisReportStatus)),
    }),
);

export type GetCisScanReportResponseContent = {
  readonly url?: typeof Schema_String.Type;
  readonly status?: CisReportStatus;
};

export const GetClustersForImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    filter: ClusterForImageFilterCriteria,
    maxResults: optionalKey(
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
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(3000)),
      ),
    ),
  }),
);

export type GetClustersForImageRequest = {
  readonly filter: ClusterForImageFilterCriteria;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const GetCodeSecurityIntegrationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      integrationArn: Schema_String.check(schemaPattern_7),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(60),
        schemaPattern_6,
      ),
      type: IntegrationType,
      status: IntegrationStatus,
      statusReason: Schema_String,
      createdOn: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      lastUpdateOn: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      authorizationUrl: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      vpcConfiguration: optionalKey(
        optionalRestJsonMember(CodeSecurityIntegrationVpcConfiguration),
      ),
      instanceUrl: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            schemaPattern_14,
          ),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type GetCodeSecurityIntegrationResponseContent = {
  readonly integrationArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly type: IntegrationType;
  readonly status: IntegrationStatus;
  readonly statusReason: typeof Schema_String.Type;
  readonly createdOn: typeof Schema_Number.Type;
  readonly lastUpdateOn: typeof Schema_Number.Type;
  readonly authorizationUrl?: typeof Schema_String.Type;
  readonly vpcConfiguration?: CodeSecurityIntegrationVpcConfiguration;
  readonly instanceUrl?: typeof Schema_String.Type;
  readonly tags?: TagMap;
};

export const CreateGitLabSelfManagedIntegrationDetail =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      instanceUrl: Schema_String.annotate({ format: "password" }).check(
        schemaPattern_14,
      ),
      accessToken: Schema_String.annotate({ format: "password" }),
      vpcConfiguration: optionalKey(
        optionalRestJsonMember(CodeSecurityIntegrationVpcConfiguration),
      ),
    }).annotate({ identifier: "CreateGitLabSelfManagedIntegrationDetail" }),
  );

export type CreateGitLabSelfManagedIntegrationDetail = {
  readonly instanceUrl: typeof Schema_String.Type;
  readonly accessToken: typeof Schema_String.Type;
  readonly vpcConfiguration?: CodeSecurityIntegrationVpcConfiguration;
};

export const CreateGitHubEnterpriseIntegrationDetail =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      instanceUrl: Schema_String.annotate({ format: "password" }).check(
        schemaPattern_14,
      ),
      vpcConfiguration: optionalKey(
        optionalRestJsonMember(CodeSecurityIntegrationVpcConfiguration),
      ),
    }).annotate({ identifier: "CreateGitHubEnterpriseIntegrationDetail" }),
  );

export type CreateGitHubEnterpriseIntegrationDetail = {
  readonly instanceUrl: typeof Schema_String.Type;
  readonly vpcConfiguration?: CodeSecurityIntegrationVpcConfiguration;
};

export const GetCodeSecurityScanRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resource: CodeSecurityResource,
    scanId: Schema_String.check(schemaPattern_15),
  }),
);

export type GetCodeSecurityScanRequest = {
  readonly resource: CodeSecurityResource;
  readonly scanId: typeof Schema_String.Type;
};

export const StartCodeSecurityScanRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_20,
          ),
        ),
      ),
      resource: CodeSecurityResource,
    }),
);

export type StartCodeSecurityScanRequest = {
  readonly clientToken?: typeof Schema_String.Type;
  readonly resource: CodeSecurityResource;
};

export const AssociateConfigurationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      scanConfigurationArn: Schema_String.check(schemaPattern_8),
      resource: CodeSecurityResource,
    }).annotate({ identifier: "AssociateConfigurationRequest" }),
);

export type AssociateConfigurationRequest = {
  readonly scanConfigurationArn: typeof Schema_String.Type;
  readonly resource: CodeSecurityResource;
};

export const SuccessfulAssociationResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      scanConfigurationArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
      ),
      resource: optionalKey(optionalRestJsonMember(CodeSecurityResource)),
    }).annotate({ identifier: "SuccessfulAssociationResult" }),
);

export type SuccessfulAssociationResult = {
  readonly scanConfigurationArn?: typeof Schema_String.Type;
  readonly resource?: CodeSecurityResource;
};

export const DisassociateConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      scanConfigurationArn: Schema_String.check(schemaPattern_8),
      resource: CodeSecurityResource,
    }).annotate({ identifier: "DisassociateConfigurationRequest" }),
  );

export type DisassociateConfigurationRequest = {
  readonly scanConfigurationArn: typeof Schema_String.Type;
  readonly resource: CodeSecurityResource;
};

export const CodeSecurityScanConfigurationAssociationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      resource: optionalKey(optionalRestJsonMember(CodeSecurityResource)),
    }).annotate({
      identifier: "CodeSecurityScanConfigurationAssociationSummary",
    }),
  );

export type CodeSecurityScanConfigurationAssociationSummary = {
  readonly resource?: CodeSecurityResource;
};

export const GetCodeSecurityScanResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      scanId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_15)),
      ),
      resource: optionalKey(optionalRestJsonMember(CodeSecurityResource)),
      accountId: optionalKey(optionalRestJsonMember(Schema_String)),
      status: optionalKey(optionalRestJsonMember(CodeScanStatus)),
      statusReason: optionalKey(optionalRestJsonMember(Schema_String)),
      createdAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      updatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastCommitId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetCodeSecurityScanResponseContent = {
  readonly scanId?: typeof Schema_String.Type;
  readonly resource?: CodeSecurityResource;
  readonly accountId?: typeof Schema_String.Type;
  readonly status?: CodeScanStatus;
  readonly statusReason?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
  readonly lastCommitId?: typeof Schema_String.Type;
};

export const StartCodeSecurityScanResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      scanId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_15)),
      ),
      status: optionalKey(optionalRestJsonMember(CodeScanStatus)),
    }),
  );

export type StartCodeSecurityScanResponseContent = {
  readonly scanId?: typeof Schema_String.Type;
  readonly status?: CodeScanStatus;
};

export const GetEc2DeepInspectionConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      packagePaths: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(512),
              schemaPattern_16,
            ),
          ).check(isMaxLength(5)),
        ),
      ),
      orgPackagePaths: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(512),
              schemaPattern_16,
            ),
          ).check(isMaxLength(5)),
        ),
      ),
      status: optionalKey(optionalRestJsonMember(Ec2DeepInspectionStatus)),
      errorMessage: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMinLength(1))),
      ),
    }),
  );

export type GetEc2DeepInspectionConfigurationResponseContent = {
  readonly packagePaths?: ReadonlyArray<typeof Schema_String.Type>;
  readonly orgPackagePaths?: ReadonlyArray<typeof Schema_String.Type>;
  readonly status?: Ec2DeepInspectionStatus;
  readonly errorMessage?: typeof Schema_String.Type;
};

export const UpdateEc2DeepInspectionConfigurationResponseContent =
  GetEc2DeepInspectionConfigurationResponseContent;

export type UpdateEc2DeepInspectionConfigurationResponseContent = {
  readonly packagePaths?: ReadonlyArray<typeof Schema_String.Type>;
  readonly orgPackagePaths?: ReadonlyArray<typeof Schema_String.Type>;
  readonly status?: Ec2DeepInspectionStatus;
  readonly errorMessage?: typeof Schema_String.Type;
};

export const MemberAccountEc2DeepInspectionStatusState =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      accountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      status: optionalKey(optionalRestJsonMember(Ec2DeepInspectionStatus)),
      errorMessage: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMinLength(1))),
      ),
    }).annotate({ identifier: "MemberAccountEc2DeepInspectionStatusState" }),
  );

export type MemberAccountEc2DeepInspectionStatusState = {
  readonly accountId: typeof Schema_String.Type;
  readonly status?: Ec2DeepInspectionStatus;
  readonly errorMessage?: typeof Schema_String.Type;
};

export const GetEncryptionKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scanType: ScanType,
    resourceType: ResourceType,
  }),
);

export type GetEncryptionKeyRequest = {
  readonly scanType: ScanType;
  readonly resourceType: ResourceType;
};

export const ResetEncryptionKeyRequest = GetEncryptionKeyRequest;

export type ResetEncryptionKeyRequest = {
  readonly scanType: ScanType;
  readonly resourceType: ResourceType;
};

export const UpdateEncryptionKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    kmsKeyId: Schema_String.check(schemaPattern_17),
    scanType: ScanType,
    resourceType: ResourceType,
  }),
);

export type UpdateEncryptionKeyRequest = {
  readonly kmsKeyId: typeof Schema_String.Type;
  readonly scanType: ScanType;
  readonly resourceType: ResourceType;
};

export const GetOnDemandScanStatusRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      resourceId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(1024),
        schemaPattern_13,
      ),
      scanId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_18,
      ),
      resourceType: OnDemandResourceType,
    }),
);

export type GetOnDemandScanStatusRequest = {
  readonly resourceId: typeof Schema_String.Type;
  readonly scanId: typeof Schema_String.Type;
  readonly resourceType: OnDemandResourceType;
};

export const ListOnDemandScansRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(1024),
      schemaPattern_13,
    ),
    resourceType: OnDemandResourceType,
    maxResults: optionalKey(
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
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1000000)),
      ),
    ),
  }),
);

export type ListOnDemandScansRequest = {
  readonly resourceId: typeof Schema_String.Type;
  readonly resourceType: OnDemandResourceType;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const StartOnDemandScanRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(1024),
      schemaPattern_13,
    ),
    resourceType: OnDemandResourceType,
    clientToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type StartOnDemandScanRequest = {
  readonly resourceId: typeof Schema_String.Type;
  readonly resourceType: OnDemandResourceType;
  readonly clientToken?: typeof Schema_String.Type;
};

export const GetOnDemandScanStatusResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      scanId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_18,
      ),
      resourceId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(1024),
        schemaPattern_13,
      ),
      resourceType: OnDemandResourceType,
      scanStatus: OnDemandScanStatus,
      scanStatusReason: optionalKey(
        optionalRestJsonMember(OnDemandScanStatusReason),
      ),
      startedAt: Schema_String.annotate({ format: "date-time" }),
      completedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
  );

export type GetOnDemandScanStatusResponseContent = {
  readonly scanId: typeof Schema_String.Type;
  readonly resourceId: typeof Schema_String.Type;
  readonly resourceType: OnDemandResourceType;
  readonly scanStatus: OnDemandScanStatus;
  readonly scanStatusReason?: OnDemandScanStatusReason;
  readonly startedAt: typeof Schema_String.Type;
  readonly completedAt?: typeof Schema_String.Type;
};

export const OnDemandScan = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scanId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_18,
    ),
    resourceId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(1024),
      schemaPattern_13,
    ),
    resourceType: OnDemandResourceType,
    scanStatus: OnDemandScanStatus,
    scanStatusReason: optionalKey(
      optionalRestJsonMember(OnDemandScanStatusReason),
    ),
    startedAt: Schema_String.annotate({ format: "date-time" }),
    completedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "OnDemandScan" }),
);

export type OnDemandScan = {
  readonly scanId: typeof Schema_String.Type;
  readonly resourceId: typeof Schema_String.Type;
  readonly resourceType: OnDemandResourceType;
  readonly scanStatus: OnDemandScanStatus;
  readonly scanStatusReason?: OnDemandScanStatusReason;
  readonly startedAt: typeof Schema_String.Type;
  readonly completedAt?: typeof Schema_String.Type;
};

export const ListAccountPermissionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      service: optionalKey(optionalRestJsonMember(Service)),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(1024).annotate({
              expected: "a value less than or equal to 1024",
            }),
          ),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(1000000))),
      ),
    }),
);

export type ListAccountPermissionsRequest = {
  readonly service?: Service;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const Counts = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    count: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    groupKey: optionalKey(optionalRestJsonMember(GroupKey)),
  }).annotate({ identifier: "Counts" }),
);

export type Counts = {
  readonly count?: typeof Schema_Number.Type;
  readonly groupKey?: GroupKey;
};

export const SearchVulnerabilitiesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      filterCriteria: SearchVulnerabilitiesFilterCriteria,
      nextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(1000000))),
      ),
    }),
);

export type SearchVulnerabilitiesRequest = {
  readonly filterCriteria: SearchVulnerabilitiesFilterCriteria;
  readonly nextToken?: typeof Schema_String.Type;
};

export const StartCisSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scanJobId: Schema_String.check(schemaPattern_15),
    message: StartCisSessionMessage,
  }),
);

export type StartCisSessionRequest = {
  readonly scanJobId: typeof Schema_String.Type;
  readonly message: StartCisSessionMessage;
};

export const FailedAssociationResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scanConfigurationArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
    ),
    resource: optionalKey(optionalRestJsonMember(CodeSecurityResource)),
    statusCode: optionalKey(
      optionalRestJsonMember(AssociationResultStatusCode),
    ),
    statusMessage: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
  }).annotate({ identifier: "FailedAssociationResult" }),
);

export type FailedAssociationResult = {
  readonly scanConfigurationArn?: typeof Schema_String.Type;
  readonly resource?: CodeSecurityResource;
  readonly statusCode?: AssociationResultStatusCode;
  readonly statusMessage?: typeof Schema_String.Type;
};

export const FailedMemberAccountEc2DeepInspectionStatusState =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      accountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      ec2ScanStatus: optionalKey(optionalRestJsonMember(Status)),
      errorMessage: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMinLength(1))),
      ),
    }).annotate({
      identifier: "FailedMemberAccountEc2DeepInspectionStatusState",
    }),
  );

export type FailedMemberAccountEc2DeepInspectionStatusState = {
  readonly accountId: typeof Schema_String.Type;
  readonly ec2ScanStatus?: Status;
  readonly errorMessage?: typeof Schema_String.Type;
};

export const ResourceStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ec2: Status,
    ecr: Status,
    lambda: optionalKey(optionalRestJsonMember(Status)),
    lambdaCode: optionalKey(optionalRestJsonMember(Status)),
    codeRepository: optionalKey(optionalRestJsonMember(Status)),
    ami: optionalKey(optionalRestJsonMember(Status)),
  }).annotate({ identifier: "ResourceStatus" }),
);

export type ResourceStatus = {
  readonly ec2: Status;
  readonly ecr: Status;
  readonly lambda?: Status;
  readonly lambdaCode?: Status;
  readonly codeRepository?: Status;
  readonly ami?: Status;
};

export const State = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: Status,
    errorCode: ErrorCode,
    errorMessage: Schema_String.check(isMinLength(1)),
  }).annotate({ identifier: "State" }),
);

export type State = {
  readonly status: Status;
  readonly errorCode: ErrorCode;
  readonly errorMessage: typeof Schema_String.Type;
};

export const CodeSnippetResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    findingArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(100),
          schemaPattern_2,
        ),
      ),
    ),
    startLine: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    endLine: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    codeSnippet: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CodeLine).check(isMinLength(1), isMaxLength(20)),
      ),
    ),
    suggestedFixes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(SuggestedFix).check(isMinLength(1), isMaxLength(5)),
      ),
    ),
  }).annotate({ identifier: "CodeSnippetResult" }),
);

export type CodeSnippetResult = {
  readonly findingArn?: typeof Schema_String.Type;
  readonly startLine?: typeof Schema_Number.Type;
  readonly endLine?: typeof Schema_Number.Type;
  readonly codeSnippet?: ReadonlyArray<CodeLine>;
  readonly suggestedFixes?: ReadonlyArray<SuggestedFix>;
};

export const CodeSnippetError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    findingArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern_2,
    ),
    errorCode: CodeSnippetErrorCode,
    errorMessage: Schema_String.check(isMinLength(1)),
  }).annotate({ identifier: "CodeSnippetError" }),
);

export type CodeSnippetError = {
  readonly findingArn: typeof Schema_String.Type;
  readonly errorCode: CodeSnippetErrorCode;
  readonly errorMessage: typeof Schema_String.Type;
};

export const FindingDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    findingArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(100),
          schemaPattern_2,
        ),
      ),
    ),
    cisaData: optionalKey(optionalRestJsonMember(CisaData)),
    riskScore: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    evidences: optionalKey(optionalRestJsonMember(Schema_Array(Evidence))),
    ttps: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(30)),
        ).check(isMinLength(0)),
      ),
    ),
    tools: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMinCodePoints(0))),
      ),
    ),
    exploitObserved: optionalKey(optionalRestJsonMember(ExploitObserved)),
    referenceUrls: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMinCodePoints(0))).check(
          isMinLength(0),
          isMaxLength(100),
        ),
      ),
    ),
    cwes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMinCodePoints(0))).check(
          isMinLength(0),
        ),
      ),
    ),
    epssScore: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "FindingDetail" }),
);

export type FindingDetail = {
  readonly findingArn?: typeof Schema_String.Type;
  readonly cisaData?: CisaData;
  readonly riskScore?: typeof Schema_Number.Type;
  readonly evidences?: ReadonlyArray<Evidence>;
  readonly ttps?: ReadonlyArray<typeof Schema_String.Type>;
  readonly tools?: ReadonlyArray<typeof Schema_String.Type>;
  readonly exploitObserved?: ExploitObserved;
  readonly referenceUrls?: ReadonlyArray<typeof Schema_String.Type>;
  readonly cwes?: ReadonlyArray<typeof Schema_String.Type>;
  readonly epssScore?: typeof Schema_Number.Type;
};

export const FindingDetailsError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    findingArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern_2,
    ),
    errorCode: FindingDetailsErrorCode,
    errorMessage: Schema_String.check(isMinLength(1)),
  }).annotate({ identifier: "FindingDetailsError" }),
);

export type FindingDetailsError = {
  readonly findingArn: typeof Schema_String.Type;
  readonly errorCode: FindingDetailsErrorCode;
  readonly errorMessage: typeof Schema_String.Type;
};

export const FreeTrialInfoError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: Schema_String.check(schemaPattern_3),
    code: FreeTrialInfoErrorCode,
    message: Schema_String,
  }).annotate({ identifier: "FreeTrialInfoError" }),
);

export type FreeTrialInfoError = {
  readonly accountId: typeof Schema_String.Type;
  readonly code: FreeTrialInfoErrorCode;
  readonly message: typeof Schema_String.Type;
};

export const CreateCisTargets = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountIds: Schema_Array(Schema_String.check(schemaPattern_22)).check(
      isMinLength(1),
      isMaxLength(10000),
      isUnique().annotate({ expected: "an array with unique items" }),
    ),
    targetResourceTags: TargetResourceTags,
  }).annotate({ identifier: "CreateCisTargets" }),
);

export type CreateCisTargets = {
  readonly accountIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly targetResourceTags: TargetResourceTags;
};

export const UpdateCisTargets = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_22)).check(
          isMinLength(1),
          isMaxLength(10000),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    targetResourceTags: optionalKey(optionalRestJsonMember(TargetResourceTags)),
  }).annotate({ identifier: "UpdateCisTargets" }),
);

export type UpdateCisTargets = {
  readonly accountIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly targetResourceTags?: TargetResourceTags;
};

export const CisTargets = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern,
          ),
        ).check(
          isMinLength(1),
          isMaxLength(10000),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    targetResourceTags: optionalKey(optionalRestJsonMember(TargetResourceTags)),
  }).annotate({ identifier: "CisTargets" }),
);

export type CisTargets = {
  readonly accountIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly targetResourceTags?: TargetResourceTags;
};

export const ProjectPeriodicScanConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      frequencyExpression: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      ruleSetCategories: optionalKey(
        optionalRestJsonMember(
          Schema_Array(RuleSetCategory).check(isMinLength(1), isMaxLength(3)),
        ),
      ),
    }).annotate({ identifier: "ProjectPeriodicScanConfiguration" }),
  );

export type ProjectPeriodicScanConfiguration = {
  readonly frequencyExpression?: typeof Schema_String.Type;
  readonly ruleSetCategories?: ReadonlyArray<RuleSetCategory>;
};

export const ScopeSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    projectSelectionScope: optionalKey(
      optionalRestJsonMember(ProjectSelectionScope),
    ),
  }).annotate({ identifier: "ScopeSettings" }),
);

export type ScopeSettings = {
  readonly projectSelectionScope?: ProjectSelectionScope;
};

export const CisScanResultDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scanArn: Schema_String.check(schemaPattern_12),
    accountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern,
        ),
      ),
    ),
    targetResourceId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(10),
          isMaxCodePoints(1024),
          schemaPattern_13,
        ),
      ),
    ),
    platform: optionalKey(optionalRestJsonMember(Schema_String)),
    status: optionalKey(optionalRestJsonMember(CisFindingStatus)),
    statusReason: optionalKey(optionalRestJsonMember(Schema_String)),
    checkId: optionalKey(optionalRestJsonMember(Schema_String)),
    title: optionalKey(optionalRestJsonMember(Schema_String)),
    checkDescription: optionalKey(optionalRestJsonMember(Schema_String)),
    remediation: optionalKey(optionalRestJsonMember(Schema_String)),
    level: optionalKey(optionalRestJsonMember(CisSecurityLevel)),
    findingArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_24)),
    ),
  }).annotate({ identifier: "CisScanResultDetails" }),
);

export type CisScanResultDetails = {
  readonly scanArn: typeof Schema_String.Type;
  readonly accountId?: typeof Schema_String.Type;
  readonly targetResourceId?: typeof Schema_String.Type;
  readonly platform?: typeof Schema_String.Type;
  readonly status?: CisFindingStatus;
  readonly statusReason?: typeof Schema_String.Type;
  readonly checkId?: typeof Schema_String.Type;
  readonly title?: typeof Schema_String.Type;
  readonly checkDescription?: typeof Schema_String.Type;
  readonly remediation?: typeof Schema_String.Type;
  readonly level?: CisSecurityLevel;
  readonly findingArn?: typeof Schema_String.Type;
};

export const DelegatedAdmin = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern,
        ),
      ),
    ),
    relationshipStatus: optionalKey(optionalRestJsonMember(RelationshipStatus)),
  }).annotate({ identifier: "DelegatedAdmin" }),
);

export type DelegatedAdmin = {
  readonly accountId?: typeof Schema_String.Type;
  readonly relationshipStatus?: RelationshipStatus;
};

export const Member = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern,
        ),
      ),
    ),
    relationshipStatus: optionalKey(optionalRestJsonMember(RelationshipStatus)),
    delegatedAdminAccountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern,
        ),
      ),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "Member" }),
);

export type Member = {
  readonly accountId?: typeof Schema_String.Type;
  readonly relationshipStatus?: RelationshipStatus;
  readonly delegatedAdminAccountId?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
};

export const Permission = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    service: Service,
    operation: Operation,
  }).annotate({ identifier: "Permission" }),
);

export type Permission = {
  readonly service: Service;
  readonly operation: Operation;
};

export const CisCheckAggregation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scanArn: Schema_String.check(schemaPattern_12),
    checkId: optionalKey(optionalRestJsonMember(Schema_String)),
    title: optionalKey(optionalRestJsonMember(Schema_String)),
    checkDescription: optionalKey(optionalRestJsonMember(Schema_String)),
    level: optionalKey(optionalRestJsonMember(CisSecurityLevel)),
    accountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern,
        ),
      ),
    ),
    statusCounts: optionalKey(optionalRestJsonMember(StatusCounts)),
    platform: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "CisCheckAggregation" }),
);

export type CisCheckAggregation = {
  readonly scanArn: typeof Schema_String.Type;
  readonly checkId?: typeof Schema_String.Type;
  readonly title?: typeof Schema_String.Type;
  readonly checkDescription?: typeof Schema_String.Type;
  readonly level?: CisSecurityLevel;
  readonly accountId?: typeof Schema_String.Type;
  readonly statusCounts?: StatusCounts;
  readonly platform?: typeof Schema_String.Type;
};

export const CisTargetResourceAggregation = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      scanArn: Schema_String.check(schemaPattern_12),
      targetResourceId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(10),
            isMaxCodePoints(1024),
            schemaPattern_13,
          ),
        ),
      ),
      accountId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern,
          ),
        ),
      ),
      targetResourceTags: optionalKey(
        optionalRestJsonMember(TargetResourceTags),
      ),
      statusCounts: optionalKey(optionalRestJsonMember(StatusCounts)),
      platform: optionalKey(optionalRestJsonMember(Schema_String)),
      targetStatus: optionalKey(optionalRestJsonMember(CisTargetStatus)),
      targetStatusReason: optionalKey(
        optionalRestJsonMember(CisTargetStatusReason),
      ),
    }).annotate({ identifier: "CisTargetResourceAggregation" }),
);

export type CisTargetResourceAggregation = {
  readonly scanArn: typeof Schema_String.Type;
  readonly targetResourceId?: typeof Schema_String.Type;
  readonly accountId?: typeof Schema_String.Type;
  readonly targetResourceTags?: TargetResourceTags;
  readonly statusCounts?: StatusCounts;
  readonly platform?: typeof Schema_String.Type;
  readonly targetStatus?: CisTargetStatus;
  readonly targetStatusReason?: CisTargetStatusReason;
};

export const PeriodicScanConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    frequency: optionalKey(optionalRestJsonMember(PeriodicScanFrequency)),
    frequencyExpression: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
  }).annotate({ identifier: "PeriodicScanConfiguration" }),
);

export type PeriodicScanConfiguration = {
  readonly frequency?: PeriodicScanFrequency;
  readonly frequencyExpression?: typeof Schema_String.Type;
};

export const ContinuousIntegrationScanConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      supportedEvents: Schema_Array(ContinuousIntegrationScanEvent).check(
        isMinLength(1),
        isMaxLength(2),
      ),
    }).annotate({ identifier: "ContinuousIntegrationScanConfiguration" }),
  );

export type ContinuousIntegrationScanConfiguration = {
  readonly supportedEvents: ReadonlyArray<ContinuousIntegrationScanEvent>;
};

export const ProjectContinuousIntegrationScanConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      supportedEvent: optionalKey(
        optionalRestJsonMember(ContinuousIntegrationScanEvent),
      ),
      ruleSetCategories: optionalKey(
        optionalRestJsonMember(
          Schema_Array(RuleSetCategory).check(isMinLength(1), isMaxLength(3)),
        ),
      ),
    }).annotate({
      identifier: "ProjectContinuousIntegrationScanConfiguration",
    }),
  );

export type ProjectContinuousIntegrationScanConfiguration = {
  readonly supportedEvent?: ContinuousIntegrationScanEvent;
  readonly ruleSetCategories?: ReadonlyArray<RuleSetCategory>;
};

export const DelegatedAdminAccount = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern,
        ),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(DelegatedAdminStatus)),
  }).annotate({ identifier: "DelegatedAdminAccount" }),
);

export type DelegatedAdminAccount = {
  readonly accountId?: typeof Schema_String.Type;
  readonly status?: DelegatedAdminStatus;
};

export const StringFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    comparison: StringComparison,
    value: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
  }).annotate({ identifier: "StringFilter" }),
);

export type StringFilter = {
  readonly comparison: StringComparison;
  readonly value: typeof Schema_String.Type;
};

export const SortCriteria = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    field: SortField,
    sortOrder: SortOrder,
  }).annotate({ identifier: "SortCriteria" }),
);

export type SortCriteria = {
  readonly field: SortField;
  readonly sortOrder: SortOrder;
};

export const Vulnerability = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(isMinLength(1)),
    cwes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMinCodePoints(0))).check(
          isMinLength(0),
        ),
      ),
    ),
    cisaData: optionalKey(optionalRestJsonMember(CisaData)),
    source: optionalKey(optionalRestJsonMember(VulnerabilitySource)),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    atigData: optionalKey(optionalRestJsonMember(AtigData)),
    vendorSeverity: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    cvss4: optionalKey(optionalRestJsonMember(Cvss4)),
    cvss3: optionalKey(optionalRestJsonMember(Cvss3)),
    relatedVulnerabilities: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMinCodePoints(0))).check(
          isMinLength(0),
          isMaxLength(100),
        ),
      ),
    ),
    cvss2: optionalKey(optionalRestJsonMember(Cvss2)),
    vendorCreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    vendorUpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    sourceUrl: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinCodePoints(0))),
    ),
    referenceUrls: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMinCodePoints(0))).check(
          isMinLength(0),
          isMaxLength(100),
        ),
      ),
    ),
    exploitObserved: optionalKey(optionalRestJsonMember(ExploitObserved)),
    detectionPlatforms: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMinLength(1))).check(
          isMinLength(0),
          isMaxLength(100),
        ),
      ),
    ),
    epss: optionalKey(optionalRestJsonMember(Epss)),
  }).annotate({ identifier: "Vulnerability" }),
);

export type Vulnerability = {
  readonly id: typeof Schema_String.Type;
  readonly cwes?: ReadonlyArray<typeof Schema_String.Type>;
  readonly cisaData?: CisaData;
  readonly source?: VulnerabilitySource;
  readonly description?: typeof Schema_String.Type;
  readonly atigData?: AtigData;
  readonly vendorSeverity?: typeof Schema_String.Type;
  readonly cvss4?: Cvss4;
  readonly cvss3?: Cvss3;
  readonly relatedVulnerabilities?: ReadonlyArray<typeof Schema_String.Type>;
  readonly cvss2?: Cvss2;
  readonly vendorCreatedAt?: typeof Schema_Number.Type;
  readonly vendorUpdatedAt?: typeof Schema_Number.Type;
  readonly sourceUrl?: typeof Schema_String.Type;
  readonly referenceUrls?: ReadonlyArray<typeof Schema_String.Type>;
  readonly exploitObserved?: ExploitObserved;
  readonly detectionPlatforms?: ReadonlyArray<typeof Schema_String.Type>;
  readonly epss?: Epss;
};

export const CisSessionMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ruleId: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    status: CisRuleStatus,
    cisRuleDetails: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(1000),
    ),
  }).annotate({ identifier: "CisSessionMessage" }),
);

export type CisSessionMessage = {
  readonly ruleId: typeof Schema_String.Type;
  readonly status: CisRuleStatus;
  readonly cisRuleDetails: typeof Schema_String.Type;
};

export const StopCisSessionMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: StopCisSessionStatus,
    reason: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(1024))),
    ),
    progress: StopCisMessageProgress,
    computePlatform: optionalKey(optionalRestJsonMember(ComputePlatform)),
    benchmarkVersion: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(8))),
    ),
    benchmarkProfile: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(128))),
    ),
  }).annotate({ identifier: "StopCisSessionMessage" }),
);

export type StopCisSessionMessage = {
  readonly status: StopCisSessionStatus;
  readonly reason?: typeof Schema_String.Type;
  readonly progress: StopCisMessageProgress;
  readonly computePlatform?: ComputePlatform;
  readonly benchmarkVersion?: typeof Schema_String.Type;
  readonly benchmarkProfile?: typeof Schema_String.Type;
};

export const EcrConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    rescanDuration: EcrRescanDuration,
    pullDateRescanDuration: optionalKey(
      optionalRestJsonMember(EcrPullDateRescanDuration),
    ),
    pullDateRescanMode: optionalKey(
      optionalRestJsonMember(EcrPullDateRescanMode),
    ),
  }).annotate({ identifier: "EcrConfiguration" }),
);

export type EcrConfiguration = {
  readonly rescanDuration: EcrRescanDuration;
  readonly pullDateRescanDuration?: EcrPullDateRescanDuration;
  readonly pullDateRescanMode?: EcrPullDateRescanMode;
};

export const Ec2Configuration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scanMode: Ec2ScanMode,
    activateVMScanner: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "Ec2Configuration" }),
);

export type Ec2Configuration = {
  readonly scanMode: Ec2ScanMode;
  readonly activateVMScanner?: typeof Schema_Boolean.Type;
};

export const UpdateConfigurationInheritance = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ec2Configuration: optionalKey(optionalRestJsonMember(InheritanceMode)),
      ecrConfiguration: optionalKey(optionalRestJsonMember(InheritanceMode)),
      amiConfiguration: optionalKey(optionalRestJsonMember(InheritanceMode)),
    }).annotate({ identifier: "UpdateConfigurationInheritance" }),
);

export type UpdateConfigurationInheritance = {
  readonly ec2Configuration?: InheritanceMode;
  readonly ecrConfiguration?: InheritanceMode;
  readonly amiConfiguration?: InheritanceMode;
};

export const FreeTrialInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: FreeTrialType,
    start: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    end: Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    status: FreeTrialStatus,
    cloudProvider: optionalKey(optionalRestJsonMember(CloudProvider)),
  }).annotate({ identifier: "FreeTrialInfo" }),
);

export type FreeTrialInfo = {
  readonly type: FreeTrialType;
  readonly start: typeof Schema_Number.Type;
  readonly end: typeof Schema_Number.Type;
  readonly status: FreeTrialStatus;
  readonly cloudProvider?: CloudProvider;
};

export const DailySchedule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    startTime: Time,
  }).annotate({ identifier: "DailySchedule" }),
);

export type DailySchedule = {
  readonly startTime: Time;
};

export const WeeklySchedule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    startTime: Time,
    days: Schema_Array(Day).check(
      isMinLength(1),
      isMaxLength(7),
      isUnique().annotate({ expected: "an array with unique items" }),
    ),
  }).annotate({ identifier: "WeeklySchedule" }),
);

export type WeeklySchedule = {
  readonly startTime: Time;
  readonly days: ReadonlyArray<Day>;
};

export const MonthlySchedule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    startTime: Time,
    day: Day,
  }).annotate({ identifier: "MonthlySchedule" }),
);

export type MonthlySchedule = {
  readonly startTime: Time;
  readonly day: Day;
};

export const MapFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    comparison: MapComparison,
    key: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    value: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(256))),
    ),
  }).annotate({ identifier: "MapFilter" }),
);

export type MapFilter = {
  readonly comparison: MapComparison;
  readonly key: typeof Schema_String.Type;
  readonly value?: typeof Schema_String.Type;
};

export const ResourceStringFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    comparison: ResourceStringComparison,
    value: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
  }).annotate({ identifier: "ResourceStringFilter" }),
);

export type ResourceStringFilter = {
  readonly comparison: ResourceStringComparison;
  readonly value: typeof Schema_String.Type;
};

export const ResourceMapFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    comparison: ResourceMapComparison,
    key: Schema_String.check(isMinLength(1)),
    value: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
  }).annotate({ identifier: "ResourceMapFilter" }),
);

export type ResourceMapFilter = {
  readonly comparison: ResourceMapComparison;
  readonly key: typeof Schema_String.Type;
  readonly value?: typeof Schema_String.Type;
};

export const CisFindingStatusFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    comparison: CisFindingStatusComparison,
    value: CisFindingStatus,
  }).annotate({ identifier: "CisFindingStatusFilter" }),
);

export type CisFindingStatusFilter = {
  readonly comparison: CisFindingStatusComparison;
  readonly value: CisFindingStatus;
};

export const CisStringFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    comparison: CisStringComparison,
    value: Schema_String,
  }).annotate({ identifier: "CisStringFilter" }),
);

export type CisStringFilter = {
  readonly comparison: CisStringComparison;
  readonly value: typeof Schema_String.Type;
};

export const CisSecurityLevelFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    comparison: CisSecurityLevelComparison,
    value: CisSecurityLevel,
  }).annotate({ identifier: "CisSecurityLevelFilter" }),
);

export type CisSecurityLevelFilter = {
  readonly comparison: CisSecurityLevelComparison;
  readonly value: CisSecurityLevel;
};

export const EcrRescanDurationState = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    rescanDuration: optionalKey(optionalRestJsonMember(EcrRescanDuration)),
    status: optionalKey(optionalRestJsonMember(EcrRescanDurationStatus)),
    updatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    pullDateRescanDuration: optionalKey(
      optionalRestJsonMember(EcrPullDateRescanDuration),
    ),
    pullDateRescanMode: optionalKey(
      optionalRestJsonMember(EcrPullDateRescanMode),
    ),
  }).annotate({ identifier: "EcrRescanDurationState" }),
);

export type EcrRescanDurationState = {
  readonly rescanDuration?: EcrRescanDuration;
  readonly status?: EcrRescanDurationStatus;
  readonly updatedAt?: typeof Schema_Number.Type;
  readonly pullDateRescanDuration?: EcrPullDateRescanDuration;
  readonly pullDateRescanMode?: EcrPullDateRescanMode;
};

export const Ec2ScanModeState = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scanMode: optionalKey(optionalRestJsonMember(Ec2ScanMode)),
    scanModeStatus: optionalKey(optionalRestJsonMember(Ec2ScanModeStatus)),
  }).annotate({ identifier: "Ec2ScanModeState" }),
);

export type Ec2ScanModeState = {
  readonly scanMode?: Ec2ScanMode;
  readonly scanModeStatus?: Ec2ScanModeStatus;
};

export const VMScannerState = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    activated: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    activatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(VMScannerStatus)),
  }).annotate({ identifier: "VMScannerState" }),
);

export type VMScannerState = {
  readonly activated?: typeof Schema_Boolean.Type;
  readonly activatedAt?: typeof Schema_Number.Type;
  readonly status?: VMScannerStatus;
};

export const AmiScanModeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scanMode: AmiScanMode,
    tags: optionalKey(
      optionalRestJsonMember(Schema_Array(AmiTagFilter).check(isMaxLength(1))),
    ),
    excludeCopiedAmis: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    excludeBackupDlmAmis: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "AmiScanModeConfiguration" }),
);

export type AmiScanModeConfiguration = {
  readonly scanMode: AmiScanMode;
  readonly tags?: ReadonlyArray<AmiTagFilter>;
  readonly excludeCopiedAmis?: typeof Schema_Boolean.Type;
  readonly excludeBackupDlmAmis?: typeof Schema_Boolean.Type;
};

export const TagFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    comparison: TagComparison,
    key: Schema_String.check(isMinLength(1)),
    value: Schema_String.check(isMinLength(1)),
  }).annotate({ identifier: "TagFilter" }),
);

export type TagFilter = {
  readonly comparison: TagComparison;
  readonly key: typeof Schema_String.Type;
  readonly value: typeof Schema_String.Type;
};

export const CisResultStatusFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    comparison: CisResultStatusComparison,
    value: CisResultStatus,
  }).annotate({ identifier: "CisResultStatusFilter" }),
);

export type CisResultStatusFilter = {
  readonly comparison: CisResultStatusComparison;
  readonly value: CisResultStatus;
};

export const CisTargetStatusFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    comparison: CisTargetStatusComparison,
    value: CisTargetStatus,
  }).annotate({ identifier: "CisTargetStatusFilter" }),
);

export type CisTargetStatusFilter = {
  readonly comparison: CisTargetStatusComparison;
  readonly value: CisTargetStatus;
};

export const CisTargetStatusReasonFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      comparison: CisTargetStatusComparison,
      value: CisTargetStatusReason,
    }).annotate({ identifier: "CisTargetStatusReasonFilter" }),
);

export type CisTargetStatusReasonFilter = {
  readonly comparison: CisTargetStatusComparison;
  readonly value: CisTargetStatusReason;
};

export const CisScanStatusFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    comparison: CisScanStatusComparison,
    value: CisScanStatus,
  }).annotate({ identifier: "CisScanStatusFilter" }),
);

export type CisScanStatusFilter = {
  readonly comparison: CisScanStatusComparison;
  readonly value: CisScanStatus;
};

export const ConnectorArnFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    comparison: ConnectorArnComparison,
    value: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_11,
    ),
  }).annotate({ identifier: "ConnectorArnFilter" }),
);

export type ConnectorArnFilter = {
  readonly comparison: ConnectorArnComparison;
  readonly value: typeof Schema_String.Type;
};

export const AwsConfigConnectorArnFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      comparison: AwsConfigConnectorArnComparison,
      value: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_19,
      ),
    }).annotate({ identifier: "AwsConfigConnectorArnFilter" }),
);

export type AwsConfigConnectorArnFilter = {
  readonly comparison: AwsConfigConnectorArnComparison;
  readonly value: typeof Schema_String.Type;
};

export const ConnectorTypeFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    comparison: ConnectorTypeComparison,
    value: ConnectorType,
  }).annotate({ identifier: "ConnectorTypeFilter" }),
);

export type ConnectorTypeFilter = {
  readonly comparison: ConnectorTypeComparison;
  readonly value: ConnectorType;
};

export const ProviderFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    comparison: ProviderComparison,
    value: ConnectorCloudProvider,
  }).annotate({ identifier: "ProviderFilter" }),
);

export type ProviderFilter = {
  readonly comparison: ProviderComparison;
  readonly value: ConnectorCloudProvider;
};

export const ConnectorHealth = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    connectorStatus: ConnectorHealthStatus,
    lastCheckedAt: Schema_String.annotate({ format: "date-time" }),
    message: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ConnectorHealth" }),
);

export type ConnectorHealth = {
  readonly connectorStatus: ConnectorHealthStatus;
  readonly lastCheckedAt: typeof Schema_String.Type;
  readonly message?: typeof Schema_String.Type;
};

export const CoverageStringFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    comparison: CoverageStringComparison,
    value: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
  }).annotate({ identifier: "CoverageStringFilter" }),
);

export type CoverageStringFilter = {
  readonly comparison: CoverageStringComparison;
  readonly value: typeof Schema_String.Type;
};

export const CoverageMapFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    comparison: CoverageMapComparison,
    key: Schema_String.check(isMinLength(1)),
    value: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
  }).annotate({ identifier: "CoverageMapFilter" }),
);

export type CoverageMapFilter = {
  readonly comparison: CoverageMapComparison;
  readonly key: typeof Schema_String.Type;
  readonly value?: typeof Schema_String.Type;
};

export const ScanStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    statusCode: ScanStatusCode,
    reason: ScanStatusReason,
  }).annotate({ identifier: "ScanStatus" }),
);

export type ScanStatus = {
  readonly statusCode: ScanStatusCode;
  readonly reason: ScanStatusReason;
};

export const AccountAggregation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    findingType: optionalKey(optionalRestJsonMember(AggregationFindingType)),
    resourceType: optionalKey(optionalRestJsonMember(AggregationResourceType)),
    sortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
    sortBy: optionalKey(optionalRestJsonMember(AccountSortBy)),
  }).annotate({ identifier: "AccountAggregation" }),
);

export type AccountAggregation = {
  readonly findingType?: AggregationFindingType;
  readonly resourceType?: AggregationResourceType;
  readonly sortOrder?: SortOrder;
  readonly sortBy?: AccountSortBy;
};

export const FindingTypeAggregation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    findingType: optionalKey(optionalRestJsonMember(AggregationFindingType)),
    resourceType: optionalKey(optionalRestJsonMember(AggregationResourceType)),
    sortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
    sortBy: optionalKey(optionalRestJsonMember(FindingTypeSortBy)),
  }).annotate({ identifier: "FindingTypeAggregation" }),
);

export type FindingTypeAggregation = {
  readonly findingType?: AggregationFindingType;
  readonly resourceType?: AggregationResourceType;
  readonly sortOrder?: SortOrder;
  readonly sortBy?: FindingTypeSortBy;
};

export const AccountAggregationResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern,
        ),
      ),
    ),
    severityCounts: optionalKey(optionalRestJsonMember(SeverityCounts)),
    exploitAvailableCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    fixAvailableCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "AccountAggregationResponse" }),
);

export type AccountAggregationResponse = {
  readonly accountId?: typeof Schema_String.Type;
  readonly severityCounts?: SeverityCounts;
  readonly exploitAvailableCount?: typeof Schema_Number.Type;
  readonly fixAvailableCount?: typeof Schema_Number.Type;
};

export const AmiAggregationResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ami: Schema_String.check(schemaPattern_44),
    accountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern,
        ),
      ),
    ),
    cloudProvider: optionalKey(optionalRestJsonMember(Provider)),
    cloudPartition: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_41,
        ),
      ),
    ),
    cloudRegion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_40,
        ),
      ),
    ),
    cloudOrgId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(6),
          isMaxCodePoints(36),
          schemaPattern_39,
        ),
      ),
    ),
    cloudAccountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(6),
          isMaxCodePoints(36),
          schemaPattern_38,
        ),
      ),
    ),
    severityCounts: optionalKey(optionalRestJsonMember(SeverityCounts)),
    affectedInstances: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    scanSource: optionalKey(optionalRestJsonMember(ScanSource)),
  }).annotate({ identifier: "AmiAggregationResponse" }),
);

export type AmiAggregationResponse = {
  readonly ami: typeof Schema_String.Type;
  readonly accountId?: typeof Schema_String.Type;
  readonly cloudProvider?: Provider;
  readonly cloudPartition?: typeof Schema_String.Type;
  readonly cloudRegion?: typeof Schema_String.Type;
  readonly cloudOrgId?: typeof Schema_String.Type;
  readonly cloudAccountId?: typeof Schema_String.Type;
  readonly severityCounts?: SeverityCounts;
  readonly affectedInstances?: typeof Schema_Number.Type;
  readonly scanSource?: ScanSource;
};

export const AwsEcrContainerAggregationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      resourceId: Schema_String.check(isMinLength(1)),
      imageSha: optionalKey(optionalRestJsonMember(Schema_String)),
      repository: optionalKey(optionalRestJsonMember(Schema_String)),
      architecture: optionalKey(optionalRestJsonMember(Schema_String)),
      imageTags: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(isMinLength(1))),
        ),
      ),
      accountId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern,
          ),
        ),
      ),
      severityCounts: optionalKey(optionalRestJsonMember(SeverityCounts)),
      lastInUseAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      inUseCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "AwsEcrContainerAggregationResponse" }),
  );

export type AwsEcrContainerAggregationResponse = {
  readonly resourceId: typeof Schema_String.Type;
  readonly imageSha?: typeof Schema_String.Type;
  readonly repository?: typeof Schema_String.Type;
  readonly architecture?: typeof Schema_String.Type;
  readonly imageTags?: ReadonlyArray<typeof Schema_String.Type>;
  readonly accountId?: typeof Schema_String.Type;
  readonly severityCounts?: SeverityCounts;
  readonly lastInUseAt?: typeof Schema_Number.Type;
  readonly inUseCount?: typeof Schema_Number.Type;
};

export const Ec2InstanceAggregationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      instanceId: Schema_String.check(isMinLength(1)),
      ami: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_44)),
      ),
      operatingSystem: optionalKey(optionalRestJsonMember(Schema_String)),
      instanceTags: optionalKey(optionalRestJsonMember(TagMap)),
      accountId: optionalKey(optionalRestJsonMember(Schema_String)),
      severityCounts: optionalKey(optionalRestJsonMember(SeverityCounts)),
      networkFindings: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "Ec2InstanceAggregationResponse" }),
);

export type Ec2InstanceAggregationResponse = {
  readonly instanceId: typeof Schema_String.Type;
  readonly ami?: typeof Schema_String.Type;
  readonly operatingSystem?: typeof Schema_String.Type;
  readonly instanceTags?: TagMap;
  readonly accountId?: typeof Schema_String.Type;
  readonly severityCounts?: SeverityCounts;
  readonly networkFindings?: typeof Schema_Number.Type;
};

export const FindingTypeAggregationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      accountId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern,
          ),
        ),
      ),
      severityCounts: optionalKey(optionalRestJsonMember(SeverityCounts)),
      exploitAvailableCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      fixAvailableCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      cloudProvider: optionalKey(optionalRestJsonMember(Schema_String)),
      cloudAccountId: optionalKey(optionalRestJsonMember(Schema_String)),
      cloudOrgId: optionalKey(optionalRestJsonMember(Schema_String)),
      cloudRegion: optionalKey(optionalRestJsonMember(Schema_String)),
      cloudPartition: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "FindingTypeAggregationResponse" }),
);

export type FindingTypeAggregationResponse = {
  readonly accountId?: typeof Schema_String.Type;
  readonly severityCounts?: SeverityCounts;
  readonly exploitAvailableCount?: typeof Schema_Number.Type;
  readonly fixAvailableCount?: typeof Schema_Number.Type;
  readonly cloudProvider?: typeof Schema_String.Type;
  readonly cloudAccountId?: typeof Schema_String.Type;
  readonly cloudOrgId?: typeof Schema_String.Type;
  readonly cloudRegion?: typeof Schema_String.Type;
  readonly cloudPartition?: typeof Schema_String.Type;
};

export const ImageLayerAggregationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      repository: Schema_String.check(isMinLength(1)),
      resourceId: Schema_String.check(isMinLength(1)),
      layerHash: Schema_String.check(isMinLength(1)),
      accountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      cloudProvider: optionalKey(optionalRestJsonMember(Schema_String)),
      cloudAccountId: optionalKey(optionalRestJsonMember(Schema_String)),
      cloudOrgId: optionalKey(optionalRestJsonMember(Schema_String)),
      cloudRegion: optionalKey(optionalRestJsonMember(Schema_String)),
      cloudPartition: optionalKey(optionalRestJsonMember(Schema_String)),
      severityCounts: optionalKey(optionalRestJsonMember(SeverityCounts)),
    }).annotate({ identifier: "ImageLayerAggregationResponse" }),
);

export type ImageLayerAggregationResponse = {
  readonly repository: typeof Schema_String.Type;
  readonly resourceId: typeof Schema_String.Type;
  readonly layerHash: typeof Schema_String.Type;
  readonly accountId: typeof Schema_String.Type;
  readonly cloudProvider?: typeof Schema_String.Type;
  readonly cloudAccountId?: typeof Schema_String.Type;
  readonly cloudOrgId?: typeof Schema_String.Type;
  readonly cloudRegion?: typeof Schema_String.Type;
  readonly cloudPartition?: typeof Schema_String.Type;
  readonly severityCounts?: SeverityCounts;
};

export const PackageAggregationResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    packageName: Schema_String.check(isMinLength(1)),
    accountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern,
        ),
      ),
    ),
    severityCounts: optionalKey(optionalRestJsonMember(SeverityCounts)),
  }).annotate({ identifier: "PackageAggregationResponse" }),
);

export type PackageAggregationResponse = {
  readonly packageName: typeof Schema_String.Type;
  readonly accountId?: typeof Schema_String.Type;
  readonly severityCounts?: SeverityCounts;
};

export const RepositoryAggregationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      repository: Schema_String.check(isMinLength(1)),
      accountId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern,
          ),
        ),
      ),
      cloudProvider: optionalKey(optionalRestJsonMember(Provider)),
      cloudPartition: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_41,
          ),
        ),
      ),
      cloudRegion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_40,
          ),
        ),
      ),
      cloudOrgId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(6),
            isMaxCodePoints(36),
            schemaPattern_39,
          ),
        ),
      ),
      cloudAccountId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(6),
            isMaxCodePoints(36),
            schemaPattern_38,
          ),
        ),
      ),
      severityCounts: optionalKey(optionalRestJsonMember(SeverityCounts)),
      affectedImages: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "RepositoryAggregationResponse" }),
);

export type RepositoryAggregationResponse = {
  readonly repository: typeof Schema_String.Type;
  readonly accountId?: typeof Schema_String.Type;
  readonly cloudProvider?: Provider;
  readonly cloudPartition?: typeof Schema_String.Type;
  readonly cloudRegion?: typeof Schema_String.Type;
  readonly cloudOrgId?: typeof Schema_String.Type;
  readonly cloudAccountId?: typeof Schema_String.Type;
  readonly severityCounts?: SeverityCounts;
  readonly affectedImages?: typeof Schema_Number.Type;
};

export const TitleAggregationResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    title: Schema_String.check(isMinLength(1)),
    vulnerabilityId: optionalKey(optionalRestJsonMember(Schema_String)),
    accountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern,
        ),
      ),
    ),
    severityCounts: optionalKey(optionalRestJsonMember(SeverityCounts)),
  }).annotate({ identifier: "TitleAggregationResponse" }),
);

export type TitleAggregationResponse = {
  readonly title: typeof Schema_String.Type;
  readonly vulnerabilityId?: typeof Schema_String.Type;
  readonly accountId?: typeof Schema_String.Type;
  readonly severityCounts?: SeverityCounts;
};

export const LambdaLayerAggregationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      functionName: Schema_String.check(isMinLength(1)),
      resourceId: Schema_String.check(isMinLength(1)),
      layerArn: Schema_String.check(isMinLength(1)),
      accountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      severityCounts: optionalKey(optionalRestJsonMember(SeverityCounts)),
    }).annotate({ identifier: "LambdaLayerAggregationResponse" }),
);

export type LambdaLayerAggregationResponse = {
  readonly functionName: typeof Schema_String.Type;
  readonly resourceId: typeof Schema_String.Type;
  readonly layerArn: typeof Schema_String.Type;
  readonly accountId: typeof Schema_String.Type;
  readonly severityCounts?: SeverityCounts;
};

export const LambdaFunctionAggregationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      resourceId: Schema_String.check(isMinLength(1)),
      functionName: optionalKey(optionalRestJsonMember(Schema_String)),
      runtime: optionalKey(optionalRestJsonMember(Schema_String)),
      lambdaTags: optionalKey(optionalRestJsonMember(TagMap)),
      accountId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern,
          ),
        ),
      ),
      severityCounts: optionalKey(optionalRestJsonMember(SeverityCounts)),
      lastModifiedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "LambdaFunctionAggregationResponse" }),
  );

export type LambdaFunctionAggregationResponse = {
  readonly resourceId: typeof Schema_String.Type;
  readonly functionName?: typeof Schema_String.Type;
  readonly runtime?: typeof Schema_String.Type;
  readonly lambdaTags?: TagMap;
  readonly accountId?: typeof Schema_String.Type;
  readonly severityCounts?: SeverityCounts;
  readonly lastModifiedAt?: typeof Schema_Number.Type;
};

export const CodeRepositoryAggregationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      projectNames: Schema_String,
      providerType: optionalKey(optionalRestJsonMember(Schema_String)),
      severityCounts: optionalKey(optionalRestJsonMember(SeverityCounts)),
      exploitAvailableActiveFindingsCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      fixAvailableActiveFindingsCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      accountId: optionalKey(optionalRestJsonMember(Schema_String)),
      resourceId: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "CodeRepositoryAggregationResponse" }),
  );

export type CodeRepositoryAggregationResponse = {
  readonly projectNames: typeof Schema_String.Type;
  readonly providerType?: typeof Schema_String.Type;
  readonly severityCounts?: SeverityCounts;
  readonly exploitAvailableActiveFindingsCount?: typeof Schema_Number.Type;
  readonly fixAvailableActiveFindingsCount?: typeof Schema_Number.Type;
  readonly accountId?: typeof Schema_String.Type;
  readonly resourceId?: typeof Schema_String.Type;
};

export const VmInstanceAggregationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      resourceId: Schema_String.check(isMinLength(1)),
      cloudProvider: optionalKey(optionalRestJsonMember(Provider)),
      cloudAccountId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(6),
            isMaxCodePoints(36),
            schemaPattern_38,
          ),
        ),
      ),
      cloudPartition: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_41,
          ),
        ),
      ),
      cloudRegion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_40,
          ),
        ),
      ),
      cloudOrgId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(6),
            isMaxCodePoints(36),
            schemaPattern_39,
          ),
        ),
      ),
      vmImageReference: optionalKey(optionalRestJsonMember(Schema_String)),
      operatingSystem: optionalKey(optionalRestJsonMember(Schema_String)),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
      accountId: optionalKey(optionalRestJsonMember(Schema_String)),
      severityCounts: optionalKey(optionalRestJsonMember(SeverityCounts)),
      networkFindings: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      exploitAvailableActiveFindingsCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      fixAvailableActiveFindingsCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "VmInstanceAggregationResponse" }),
);

export type VmInstanceAggregationResponse = {
  readonly resourceId: typeof Schema_String.Type;
  readonly cloudProvider?: Provider;
  readonly cloudAccountId?: typeof Schema_String.Type;
  readonly cloudPartition?: typeof Schema_String.Type;
  readonly cloudRegion?: typeof Schema_String.Type;
  readonly cloudOrgId?: typeof Schema_String.Type;
  readonly vmImageReference?: typeof Schema_String.Type;
  readonly operatingSystem?: typeof Schema_String.Type;
  readonly tags?: TagMap;
  readonly accountId?: typeof Schema_String.Type;
  readonly severityCounts?: SeverityCounts;
  readonly networkFindings?: typeof Schema_Number.Type;
  readonly exploitAvailableActiveFindingsCount?: typeof Schema_Number.Type;
  readonly fixAvailableActiveFindingsCount?: typeof Schema_Number.Type;
};

export const ContainerImageAggregationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      resourceId: Schema_String.check(isMinLength(1)),
      cloudProvider: optionalKey(optionalRestJsonMember(Provider)),
      cloudAccountId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(6),
            isMaxCodePoints(36),
            schemaPattern_38,
          ),
        ),
      ),
      cloudPartition: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_41,
          ),
        ),
      ),
      cloudRegion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_40,
          ),
        ),
      ),
      cloudOrgId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(6),
            isMaxCodePoints(36),
            schemaPattern_39,
          ),
        ),
      ),
      imageDigest: optionalKey(optionalRestJsonMember(Schema_String)),
      repository: optionalKey(optionalRestJsonMember(Schema_String)),
      registry: optionalKey(optionalRestJsonMember(Schema_String)),
      architecture: optionalKey(optionalRestJsonMember(Schema_String)),
      imageTags: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(isMinLength(1))),
        ),
      ),
      accountId: optionalKey(optionalRestJsonMember(Schema_String)),
      severityCounts: optionalKey(optionalRestJsonMember(SeverityCounts)),
      lastInUseAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      inUseCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      exploitAvailableActiveFindingsCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      fixAvailableActiveFindingsCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "ContainerImageAggregationResponse" }),
  );

export type ContainerImageAggregationResponse = {
  readonly resourceId: typeof Schema_String.Type;
  readonly cloudProvider?: Provider;
  readonly cloudAccountId?: typeof Schema_String.Type;
  readonly cloudPartition?: typeof Schema_String.Type;
  readonly cloudRegion?: typeof Schema_String.Type;
  readonly cloudOrgId?: typeof Schema_String.Type;
  readonly imageDigest?: typeof Schema_String.Type;
  readonly repository?: typeof Schema_String.Type;
  readonly registry?: typeof Schema_String.Type;
  readonly architecture?: typeof Schema_String.Type;
  readonly imageTags?: ReadonlyArray<typeof Schema_String.Type>;
  readonly accountId?: typeof Schema_String.Type;
  readonly severityCounts?: SeverityCounts;
  readonly lastInUseAt?: typeof Schema_Number.Type;
  readonly inUseCount?: typeof Schema_Number.Type;
  readonly exploitAvailableActiveFindingsCount?: typeof Schema_Number.Type;
  readonly fixAvailableActiveFindingsCount?: typeof Schema_Number.Type;
};

export const ServerlessFunctionAggregationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      resourceId: Schema_String.check(isMinLength(1)),
      cloudProvider: optionalKey(optionalRestJsonMember(Provider)),
      cloudAccountId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(6),
            isMaxCodePoints(36),
            schemaPattern_38,
          ),
        ),
      ),
      cloudPartition: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_41,
          ),
        ),
      ),
      cloudRegion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_40,
          ),
        ),
      ),
      cloudOrgId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(6),
            isMaxCodePoints(36),
            schemaPattern_39,
          ),
        ),
      ),
      functionName: optionalKey(optionalRestJsonMember(Schema_String)),
      runtime: optionalKey(optionalRestJsonMember(Schema_String)),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
      accountId: optionalKey(optionalRestJsonMember(Schema_String)),
      severityCounts: optionalKey(optionalRestJsonMember(SeverityCounts)),
      lastModifiedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      exploitAvailableActiveFindingsCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      fixAvailableActiveFindingsCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "ServerlessFunctionAggregationResponse" }),
  );

export type ServerlessFunctionAggregationResponse = {
  readonly resourceId: typeof Schema_String.Type;
  readonly cloudProvider?: Provider;
  readonly cloudAccountId?: typeof Schema_String.Type;
  readonly cloudPartition?: typeof Schema_String.Type;
  readonly cloudRegion?: typeof Schema_String.Type;
  readonly cloudOrgId?: typeof Schema_String.Type;
  readonly functionName?: typeof Schema_String.Type;
  readonly runtime?: typeof Schema_String.Type;
  readonly tags?: TagMap;
  readonly accountId?: typeof Schema_String.Type;
  readonly severityCounts?: SeverityCounts;
  readonly lastModifiedAt?: typeof Schema_Number.Type;
  readonly exploitAvailableActiveFindingsCount?: typeof Schema_Number.Type;
  readonly fixAvailableActiveFindingsCount?: typeof Schema_Number.Type;
};

export const Remediation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    recommendation: optionalKey(optionalRestJsonMember(Recommendation)),
  }).annotate({ identifier: "Remediation" }),
);

export type Remediation = {
  readonly recommendation?: Recommendation;
};

export const CodeVulnerabilityDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    filePath: CodeFilePath,
    detectorTags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMinLength(1))).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    ),
    referenceUrls: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMinLength(1))).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    ),
    ruleId: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    sourceLambdaLayerArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_45)),
    ),
    detectorId: Schema_String.check(isMinLength(1)),
    detectorName: Schema_String.check(isMinLength(1)),
    cwes: Schema_Array(Schema_String.check(isMinLength(1))).check(
      isMinLength(1),
      isMaxLength(10),
    ),
  }).annotate({ identifier: "CodeVulnerabilityDetails" }),
);

export type CodeVulnerabilityDetails = {
  readonly filePath: CodeFilePath;
  readonly detectorTags?: ReadonlyArray<typeof Schema_String.Type>;
  readonly referenceUrls?: ReadonlyArray<typeof Schema_String.Type>;
  readonly ruleId?: typeof Schema_String.Type;
  readonly sourceLambdaLayerArn?: typeof Schema_String.Type;
  readonly detectorId: typeof Schema_String.Type;
  readonly detectorName: typeof Schema_String.Type;
  readonly cwes: ReadonlyArray<typeof Schema_String.Type>;
};

export const Usage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: optionalKey(optionalRestJsonMember(UsageType)),
    total: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    estimatedMonthlyCost: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    currency: optionalKey(optionalRestJsonMember(Currency)),
    cloudProvider: optionalKey(optionalRestJsonMember(CloudProvider)),
  }).annotate({ identifier: "Usage" }),
);

export type Usage = {
  readonly type?: UsageType;
  readonly total?: typeof Schema_Number.Type;
  readonly estimatedMonthlyCost?: typeof Schema_Number.Type;
  readonly currency?: Currency;
  readonly cloudProvider?: CloudProvider;
};

export const UpdateGitHubEnterpriseServerIntegrationDetail =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          appInstallation: UpdateGitHubEnterpriseServerAppInstallationDetail,
        }).annotate({ title: "appInstallation" }),
        Struct({
          appRegistration: GitHubEnterpriseServerAppRegistrationDetail,
        }).annotate({ title: "appRegistration" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "UpdateGitHubEnterpriseServerIntegrationDetail" }),
  );

export type UpdateGitHubEnterpriseServerIntegrationDetail =
  | {
      readonly appInstallation: UpdateGitHubEnterpriseServerAppInstallationDetail;
    }
  | {
      readonly appRegistration: GitHubEnterpriseServerAppRegistrationDetail;
    };

export const ConnectorContainerImageScanConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      pushDuration: optionalKey(
        optionalRestJsonMember(ContainerImageRescanDuration),
      ),
      pullDuration: optionalKey(
        optionalRestJsonMember(ContainerImagePullDateRescanDuration),
      ),
    }).annotate({ identifier: "ConnectorContainerImageScanConfiguration" }),
  );

export type ConnectorContainerImageScanConfiguration = {
  readonly pushDuration?: ContainerImageRescanDuration;
  readonly pullDuration?: ContainerImagePullDateRescanDuration;
};

export const RuntimeReachabilityFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    comparison: RuntimeReachabilityComparison,
    value: RuntimeReachability,
  }).annotate({ identifier: "RuntimeReachabilityFilter" }),
);

export type RuntimeReachabilityFilter = {
  readonly comparison: RuntimeReachabilityComparison;
  readonly value: RuntimeReachability;
};

export const RuntimeReachabilityReasonFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      comparison: RuntimeReachabilityComparison,
      value: RuntimeReachabilityReason,
    }).annotate({ identifier: "RuntimeReachabilityReasonFilter" }),
);

export type RuntimeReachabilityReasonFilter = {
  readonly comparison: RuntimeReachabilityComparison;
  readonly value: RuntimeReachabilityReason;
};

export const PurlQualifierFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    comparison: MapComparison,
    key: PurlQualifierKey,
    value: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(256))),
    ),
  }).annotate({ identifier: "PurlQualifierFilter" }),
);

export type PurlQualifierFilter = {
  readonly comparison: MapComparison;
  readonly key: PurlQualifierKey;
  readonly value?: typeof Schema_String.Type;
};

export const ScopeConfigurationInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scopeType: ScopeType,
    scopeValues: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_48,
          ),
        ).check(isMaxLength(100)),
      ),
    ),
  }).annotate({ identifier: "ScopeConfigurationInput" }),
);

export type ScopeConfigurationInput = {
  readonly scopeType: ScopeType;
  readonly scopeValues?: ReadonlyArray<typeof Schema_String.Type>;
};

export const GcpCapabilityScopeInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scopeType: ScopeType,
    scopeValues: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(6),
            isMaxCodePoints(30),
            schemaPattern_49,
          ),
        ).check(isMaxLength(100)),
      ),
    ),
  }).annotate({ identifier: "GcpCapabilityScopeInput" }),
);

export type GcpCapabilityScopeInput = {
  readonly scopeType: ScopeType;
  readonly scopeValues?: ReadonlyArray<typeof Schema_String.Type>;
};

export const ScopeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scopeType: ScopeType,
    scopeValues: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_48,
          ),
        ).check(isMaxLength(100)),
      ),
    ),
    state: optionalKey(optionalRestJsonMember(ScopeState)),
    stateReason: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ScopeConfiguration" }),
);

export type ScopeConfiguration = {
  readonly scopeType: ScopeType;
  readonly scopeValues?: ReadonlyArray<typeof Schema_String.Type>;
  readonly state?: ScopeState;
  readonly stateReason?: typeof Schema_String.Type;
};

export const GcpCapabilityScope = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scopeType: ScopeType,
    scopeValues: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(6),
            isMaxCodePoints(30),
            schemaPattern_49,
          ),
        ).check(isMaxLength(100)),
      ),
    ),
    state: optionalKey(optionalRestJsonMember(ScopeState)),
    stateReason: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "GcpCapabilityScope" }),
);

export type GcpCapabilityScope = {
  readonly scopeType: ScopeType;
  readonly scopeValues?: ReadonlyArray<typeof Schema_String.Type>;
  readonly state?: ScopeState;
  readonly stateReason?: typeof Schema_String.Type;
};

export const EcrRepositoryMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    scanFrequency: optionalKey(optionalRestJsonMember(EcrScanFrequency)),
  }).annotate({ identifier: "EcrRepositoryMetadata" }),
);

export type EcrRepositoryMetadata = {
  readonly name?: typeof Schema_String.Type;
  readonly scanFrequency?: EcrScanFrequency;
};

export const Ec2Metadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    amiId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_44)),
    ),
    platform: optionalKey(optionalRestJsonMember(Ec2Platform)),
  }).annotate({ identifier: "Ec2Metadata" }),
);

export type Ec2Metadata = {
  readonly tags?: TagMap;
  readonly amiId?: typeof Schema_String.Type;
  readonly platform?: Ec2Platform;
};

export const LambdaFunctionMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    functionTags: optionalKey(optionalRestJsonMember(TagMap)),
    layers: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(5)),
      ),
    ),
    functionName: optionalKey(optionalRestJsonMember(Schema_String)),
    runtime: optionalKey(optionalRestJsonMember(Runtime)),
  }).annotate({ identifier: "LambdaFunctionMetadata" }),
);

export type LambdaFunctionMetadata = {
  readonly functionTags?: TagMap;
  readonly layers?: ReadonlyArray<typeof Schema_String.Type>;
  readonly functionName?: typeof Schema_String.Type;
  readonly runtime?: Runtime;
};

export const VmInstanceMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    platform: optionalKey(optionalRestJsonMember(VmPlatform)),
    inventoryHash: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    ),
    vmImageReference: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
  }).annotate({ identifier: "VmInstanceMetadata" }),
);

export type VmInstanceMetadata = {
  readonly tags?: TagMap;
  readonly platform?: VmPlatform;
  readonly inventoryHash?: typeof Schema_String.Type;
  readonly vmImageReference?: typeof Schema_String.Type;
};

export const MachineImageMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    platform: optionalKey(optionalRestJsonMember(MachineImagePlatform)),
  }).annotate({ identifier: "MachineImageMetadata" }),
);

export type MachineImageMetadata = {
  readonly tags?: TagMap;
  readonly platform?: MachineImagePlatform;
};

export const CvssScoreDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scoreSource: Schema_String.check(isMinLength(1)),
    cvssSource: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    version: Schema_String.check(isMinLength(1)),
    score: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    scoringVector: Schema_String.check(isMinLength(1)),
    adjustments: optionalKey(
      optionalRestJsonMember(Schema_Array(CvssScoreAdjustment)),
    ),
  }).annotate({ identifier: "CvssScoreDetails" }),
);

export type CvssScoreDetails = {
  readonly scoreSource: typeof Schema_String.Type;
  readonly cvssSource?: typeof Schema_String.Type;
  readonly version: typeof Schema_String.Type;
  readonly score: typeof Schema_Number.Type;
  readonly scoringVector: typeof Schema_String.Type;
  readonly adjustments?: ReadonlyArray<CvssScoreAdjustment>;
};

export const NetworkPath = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    steps: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Step).check(isMinLength(1), isMaxLength(30)),
      ),
    ),
  }).annotate({ identifier: "NetworkPath" }),
);

export type NetworkPath = {
  readonly steps?: ReadonlyArray<Step>;
};

export const VulnerablePackage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    version: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    sourceLayerHash: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(71),
          isMaxCodePoints(71),
          schemaPattern_51,
        ),
      ),
    ),
    epoch: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    release: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    arch: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    packageManager: optionalKey(optionalRestJsonMember(PackageManager)),
    filePath: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    fixedInVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    remediation: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    sourceLambdaLayerArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_45)),
    ),
    runtimeReachability: optionalKey(
      optionalRestJsonMember(RuntimeReachability),
    ),
    runtimeReachabilityReason: optionalKey(
      optionalRestJsonMember(RuntimeReachabilityReason),
    ),
    purl: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
  }).annotate({ identifier: "VulnerablePackage" }),
);

export type VulnerablePackage = {
  readonly name: typeof Schema_String.Type;
  readonly version: typeof Schema_String.Type;
  readonly sourceLayerHash?: typeof Schema_String.Type;
  readonly epoch?: typeof Schema_Number.Type;
  readonly release?: typeof Schema_String.Type;
  readonly arch?: typeof Schema_String.Type;
  readonly packageManager?: PackageManager;
  readonly filePath?: typeof Schema_String.Type;
  readonly fixedInVersion?: typeof Schema_String.Type;
  readonly remediation?: typeof Schema_String.Type;
  readonly sourceLambdaLayerArn?: typeof Schema_String.Type;
  readonly runtimeReachability?: RuntimeReachability;
  readonly runtimeReachabilityReason?: RuntimeReachabilityReason;
  readonly purl?: typeof Schema_String.Type;
};

export const AwsEksMetadataDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    namespace: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    workloadInfoList: optionalKey(
      optionalRestJsonMember(
        Schema_Array(AwsEksWorkloadInfo).check(isMaxLength(100)),
      ),
    ),
  }).annotate({ identifier: "AwsEksMetadataDetails" }),
);

export type AwsEksMetadataDetails = {
  readonly namespace?: typeof Schema_String.Type;
  readonly workloadInfoList?: ReadonlyArray<AwsEksWorkloadInfo>;
};

export const AwsLambdaFunctionDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    functionName: Schema_String.check(schemaPattern_54),
    runtime: Runtime,
    codeSha256: Schema_String.check(isMinLength(1)),
    version: Schema_String.check(schemaPattern_55),
    executionRoleArn: Schema_String.check(schemaPattern_56),
    layers: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_45)).check(
          isMinLength(1),
          isMaxLength(5),
        ),
      ),
    ),
    vpcConfig: optionalKey(optionalRestJsonMember(LambdaVpcConfig)),
    packageType: optionalKey(optionalRestJsonMember(PackageType)),
    architectures: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Architecture).check(isMinLength(1), isMaxLength(1)),
      ),
    ),
    lastModifiedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "AwsLambdaFunctionDetails" }),
);

export type AwsLambdaFunctionDetails = {
  readonly functionName: typeof Schema_String.Type;
  readonly runtime: Runtime;
  readonly codeSha256: typeof Schema_String.Type;
  readonly version: typeof Schema_String.Type;
  readonly executionRoleArn: typeof Schema_String.Type;
  readonly layers?: ReadonlyArray<typeof Schema_String.Type>;
  readonly vpcConfig?: LambdaVpcConfig;
  readonly packageType?: PackageType;
  readonly architectures?: ReadonlyArray<Architecture>;
  readonly lastModifiedAt?: typeof Schema_Number.Type;
};

export const MachineImageDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    machineImageId: Schema_String.check(isMinLength(1), schemaPattern_57),
    name: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    ownerAccountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(6),
          isMaxCodePoints(36),
          schemaPattern_38,
        ),
      ),
    ),
    platform: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    architecture: optionalKey(optionalRestJsonMember(Architecture)),
    creationDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    state: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    isPublic: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    rootDeviceType: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    virtualizationType: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    sourceResourceId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), schemaPattern_58),
      ),
    ),
  }).annotate({ identifier: "MachineImageDetails" }),
);

export type MachineImageDetails = {
  readonly machineImageId: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly ownerAccountId?: typeof Schema_String.Type;
  readonly platform?: typeof Schema_String.Type;
  readonly architecture?: Architecture;
  readonly creationDate?: typeof Schema_Number.Type;
  readonly state?: typeof Schema_String.Type;
  readonly isPublic?: typeof Schema_Boolean.Type;
  readonly rootDeviceType?: typeof Schema_String.Type;
  readonly virtualizationType?: typeof Schema_String.Type;
  readonly sourceResourceId?: typeof Schema_String.Type;
};

export const ServerlessFunction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serverlessFunctionName: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    runtime: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    version: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    codeDigest: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    lastModifiedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    networkId: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    subnetIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMinLength(1))).check(
          isMaxLength(16),
        ),
      ),
    ),
    securityGroupIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMinLength(1))).check(isMaxLength(5)),
      ),
    ),
    executionRole: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    packageType: optionalKey(optionalRestJsonMember(PackageType)),
    architectures: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Architecture).check(isMinLength(1), isMaxLength(1)),
      ),
    ),
    layers: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_45)),
      ),
    ),
  }).annotate({ identifier: "ServerlessFunction" }),
);

export type ServerlessFunction = {
  readonly serverlessFunctionName?: typeof Schema_String.Type;
  readonly runtime?: typeof Schema_String.Type;
  readonly version?: typeof Schema_String.Type;
  readonly codeDigest?: typeof Schema_String.Type;
  readonly lastModifiedAt?: typeof Schema_Number.Type;
  readonly networkId?: typeof Schema_String.Type;
  readonly subnetIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly securityGroupIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly executionRole?: typeof Schema_String.Type;
  readonly packageType?: PackageType;
  readonly architectures?: ReadonlyArray<Architecture>;
  readonly layers?: ReadonlyArray<typeof Schema_String.Type>;
};

export const CodeRepositoryDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    projectName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
    integrationArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
    providerType: optionalKey(
      optionalRestJsonMember(CodeRepositoryProviderType),
    ),
  }).annotate({ identifier: "CodeRepositoryDetails" }),
);

export type CodeRepositoryDetails = {
  readonly projectName?: typeof Schema_String.Type;
  readonly integrationArn?: typeof Schema_String.Type;
  readonly providerType?: CodeRepositoryProviderType;
};

export const ListCodeSecurityIntegrationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      integrations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(CodeSecurityIntegrationSummary).check(
            isMinLength(0),
            isMaxLength(100),
            isUnique().annotate({ expected: "an array with unique items" }),
          ),
        ),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListCodeSecurityIntegrationsResponseContent = {
  readonly integrations?: ReadonlyArray<CodeSecurityIntegrationSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const CreateIntegrationDetail = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        gitlabSelfManaged: CreateGitLabSelfManagedIntegrationDetail,
      }).annotate({ title: "gitlabSelfManaged" }),
      Struct({
        githubEnterprise: CreateGitHubEnterpriseIntegrationDetail,
      }).annotate({ title: "githubEnterprise" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "CreateIntegrationDetail" }),
);

export type CreateIntegrationDetail =
  | {
      readonly gitlabSelfManaged: CreateGitLabSelfManagedIntegrationDetail;
    }
  | {
      readonly githubEnterprise: CreateGitHubEnterpriseIntegrationDetail;
    };

export const BatchAssociateCodeSecurityScanConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      associateConfigurationRequests: Schema_Array(
        AssociateConfigurationRequest,
      ).check(isMinLength(1), isMaxLength(25)),
    }),
  );

export type BatchAssociateCodeSecurityScanConfigurationRequest = {
  readonly associateConfigurationRequests: ReadonlyArray<AssociateConfigurationRequest>;
};

export const BatchDisassociateCodeSecurityScanConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      disassociateConfigurationRequests: Schema_Array(
        DisassociateConfigurationRequest,
      ).check(isMinLength(1), isMaxLength(25)),
    }),
  );

export type BatchDisassociateCodeSecurityScanConfigurationRequest = {
  readonly disassociateConfigurationRequests: ReadonlyArray<DisassociateConfigurationRequest>;
};

export const ListCodeSecurityScanConfigurationAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      associations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(CodeSecurityScanConfigurationAssociationSummary),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(1000000))),
      ),
    }),
  );

export type ListCodeSecurityScanConfigurationAssociationsResponseContent = {
  readonly associations?: ReadonlyArray<CodeSecurityScanConfigurationAssociationSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListOnDemandScansResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: Schema_Array(OnDemandScan),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1000000)),
        ),
      ),
    }),
  );

export type ListOnDemandScansResponseContent = {
  readonly items: ReadonlyArray<OnDemandScan>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListCoverageStatisticsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      countsByGroup: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Counts).check(isMinLength(1), isMaxLength(5)),
        ),
      ),
      totalCounts: Schema_Number.check(Schema_isFinite()),
      nextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(1000000))),
      ),
    }),
  );

export type ListCoverageStatisticsResponseContent = {
  readonly countsByGroup?: ReadonlyArray<Counts>;
  readonly totalCounts: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const BatchAssociateCodeSecurityScanConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      failedAssociations: optionalKey(
        optionalRestJsonMember(Schema_Array(FailedAssociationResult)),
      ),
      successfulAssociations: optionalKey(
        optionalRestJsonMember(Schema_Array(SuccessfulAssociationResult)),
      ),
    }),
  );

export type BatchAssociateCodeSecurityScanConfigurationResponseContent = {
  readonly failedAssociations?: ReadonlyArray<FailedAssociationResult>;
  readonly successfulAssociations?: ReadonlyArray<SuccessfulAssociationResult>;
};

export const BatchDisassociateCodeSecurityScanConfigurationResponseContent =
  BatchAssociateCodeSecurityScanConfigurationResponseContent;

export type BatchDisassociateCodeSecurityScanConfigurationResponseContent = {
  readonly failedAssociations?: ReadonlyArray<FailedAssociationResult>;
  readonly successfulAssociations?: ReadonlyArray<SuccessfulAssociationResult>;
};

export const BatchGetMemberEc2DeepInspectionStatusResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      accountIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(MemberAccountEc2DeepInspectionStatusState).check(
            isMinLength(0),
            isMaxLength(100),
          ),
        ),
      ),
      failedAccountIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(FailedMemberAccountEc2DeepInspectionStatusState).check(
            isMinLength(0),
            isMaxLength(100),
          ),
        ),
      ),
    }),
  );

export type BatchGetMemberEc2DeepInspectionStatusResponseContent = {
  readonly accountIds?: ReadonlyArray<MemberAccountEc2DeepInspectionStatusState>;
  readonly failedAccountIds?: ReadonlyArray<FailedMemberAccountEc2DeepInspectionStatusState>;
};

export const BatchUpdateMemberEc2DeepInspectionStatusResponseContent =
  BatchGetMemberEc2DeepInspectionStatusResponseContent;

export type BatchUpdateMemberEc2DeepInspectionStatusResponseContent = {
  readonly accountIds?: ReadonlyArray<MemberAccountEc2DeepInspectionStatusState>;
  readonly failedAccountIds?: ReadonlyArray<FailedMemberAccountEc2DeepInspectionStatusState>;
};

export const FailedAccount = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    status: optionalKey(optionalRestJsonMember(Status)),
    resourceStatus: optionalKey(optionalRestJsonMember(ResourceStatus)),
    errorCode: ErrorCode,
    errorMessage: Schema_String.check(isMinLength(1)),
  }).annotate({ identifier: "FailedAccount" }),
);

export type FailedAccount = {
  readonly accountId: typeof Schema_String.Type;
  readonly status?: Status;
  readonly resourceStatus?: ResourceStatus;
  readonly errorCode: ErrorCode;
  readonly errorMessage: typeof Schema_String.Type;
};

export const Account = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    status: Status,
    resourceStatus: ResourceStatus,
  }).annotate({ identifier: "Account" }),
);

export type Account = {
  readonly accountId: typeof Schema_String.Type;
  readonly status: Status;
  readonly resourceStatus: ResourceStatus;
};

export const ResourceState = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ec2: State,
    ecr: State,
    lambda: optionalKey(optionalRestJsonMember(State)),
    lambdaCode: optionalKey(optionalRestJsonMember(State)),
    codeRepository: optionalKey(optionalRestJsonMember(State)),
    ami: optionalKey(optionalRestJsonMember(State)),
  }).annotate({ identifier: "ResourceState" }),
);

export type ResourceState = {
  readonly ec2: State;
  readonly ecr: State;
  readonly lambda?: State;
  readonly lambdaCode?: State;
  readonly codeRepository?: State;
  readonly ami?: State;
};

export const BatchGetCodeSnippetResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      codeSnippetResults: optionalKey(
        optionalRestJsonMember(Schema_Array(CodeSnippetResult)),
      ),
      errors: optionalKey(
        optionalRestJsonMember(Schema_Array(CodeSnippetError)),
      ),
    }),
  );

export type BatchGetCodeSnippetResponseContent = {
  readonly codeSnippetResults?: ReadonlyArray<CodeSnippetResult>;
  readonly errors?: ReadonlyArray<CodeSnippetError>;
};

export const BatchGetFindingDetailsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      findingDetails: optionalKey(
        optionalRestJsonMember(
          Schema_Array(FindingDetail).check(isMinLength(0)),
        ),
      ),
      errors: optionalKey(
        optionalRestJsonMember(Schema_Array(FindingDetailsError)),
      ),
    }),
  );

export type BatchGetFindingDetailsResponseContent = {
  readonly findingDetails?: ReadonlyArray<FindingDetail>;
  readonly errors?: ReadonlyArray<FindingDetailsError>;
};

export const CisScan = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scanArn: Schema_String.check(schemaPattern_12),
    scanConfigurationArn: Schema_String.check(schemaPattern_5),
    status: optionalKey(optionalRestJsonMember(CisScanStatus)),
    scanName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    scanDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    failedChecks: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    totalChecks: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    targets: optionalKey(optionalRestJsonMember(CisTargets)),
    scheduledBy: optionalKey(optionalRestJsonMember(Schema_String)),
    securityLevel: optionalKey(optionalRestJsonMember(CisSecurityLevel)),
  }).annotate({ identifier: "CisScan" }),
);

export type CisScan = {
  readonly scanArn: typeof Schema_String.Type;
  readonly scanConfigurationArn: typeof Schema_String.Type;
  readonly status?: CisScanStatus;
  readonly scanName?: typeof Schema_String.Type;
  readonly scanDate?: typeof Schema_Number.Type;
  readonly failedChecks?: typeof Schema_Number.Type;
  readonly totalChecks?: typeof Schema_Number.Type;
  readonly targets?: CisTargets;
  readonly scheduledBy?: typeof Schema_String.Type;
  readonly securityLevel?: CisSecurityLevel;
};

export const CodeSecurityScanConfigurationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      scanConfigurationArn: Schema_String.check(schemaPattern_8),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(60),
        schemaPattern_6,
      ),
      ownerAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(34),
        schemaPattern_35,
      ),
      periodicScanFrequency: optionalKey(
        optionalRestJsonMember(PeriodicScanFrequency),
      ),
      frequencyExpression: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      continuousIntegrationScanSupportedEvents: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ContinuousIntegrationScanEvent).check(
            isMinLength(1),
            isMaxLength(2),
          ),
        ),
      ),
      ruleSetCategories: Schema_Array(RuleSetCategory).check(
        isMinLength(1),
        isMaxLength(3),
      ),
      scopeSettings: optionalKey(optionalRestJsonMember(ScopeSettings)),
    }).annotate({ identifier: "CodeSecurityScanConfigurationSummary" }),
  );

export type CodeSecurityScanConfigurationSummary = {
  readonly scanConfigurationArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly ownerAccountId: typeof Schema_String.Type;
  readonly periodicScanFrequency?: PeriodicScanFrequency;
  readonly frequencyExpression?: typeof Schema_String.Type;
  readonly continuousIntegrationScanSupportedEvents?: ReadonlyArray<ContinuousIntegrationScanEvent>;
  readonly ruleSetCategories: ReadonlyArray<RuleSetCategory>;
  readonly scopeSettings?: ScopeSettings;
};

export const GetCisScanResultDetailsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      scanResultDetails: optionalKey(
        optionalRestJsonMember(
          Schema_Array(CisScanResultDetails).check(
            isMinLength(1),
            isMaxLength(1000),
          ),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(1000000))),
      ),
    }),
  );

export type GetCisScanResultDetailsResponseContent = {
  readonly scanResultDetails?: ReadonlyArray<CisScanResultDetails>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const GetDelegatedAdminAccountResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      delegatedAdmin: optionalKey(optionalRestJsonMember(DelegatedAdmin)),
    }),
  );

export type GetDelegatedAdminAccountResponseContent = {
  readonly delegatedAdmin?: DelegatedAdmin;
};

export const GetMemberResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    member: optionalKey(optionalRestJsonMember(Member)),
  }),
);

export type GetMemberResponseContent = {
  readonly member?: Member;
};

export const ListMembersResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    members: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Member).check(isMinLength(0), isMaxLength(50)),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(1000000))),
    ),
  }),
);

export type ListMembersResponseContent = {
  readonly members?: ReadonlyArray<Member>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListAccountPermissionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      permissions: Schema_Array(Permission).check(
        isMinLength(0),
        isMaxLength(1024),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(1000000))),
      ),
    }),
  );

export type ListAccountPermissionsResponseContent = {
  readonly permissions: ReadonlyArray<Permission>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListCisScanResultsAggregatedByChecksResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      checkAggregations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(CisCheckAggregation).check(
            isMinLength(1),
            isMaxLength(1000),
          ),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(1000000))),
      ),
    }),
  );

export type ListCisScanResultsAggregatedByChecksResponseContent = {
  readonly checkAggregations?: ReadonlyArray<CisCheckAggregation>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListCisScanResultsAggregatedByTargetResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      targetResourceAggregations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(CisTargetResourceAggregation).check(
            isMinLength(1),
            isMaxLength(1000),
          ),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(1000000))),
      ),
    }),
  );

export type ListCisScanResultsAggregatedByTargetResourceResponseContent = {
  readonly targetResourceAggregations?: ReadonlyArray<CisTargetResourceAggregation>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const CodeSecurityScanConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      periodicScanConfiguration: optionalKey(
        optionalRestJsonMember(PeriodicScanConfiguration),
      ),
      continuousIntegrationScanConfiguration: optionalKey(
        optionalRestJsonMember(ContinuousIntegrationScanConfiguration),
      ),
      ruleSetCategories: Schema_Array(RuleSetCategory).check(
        isMinLength(1),
        isMaxLength(3),
      ),
    }).annotate({ identifier: "CodeSecurityScanConfiguration" }),
);

export type CodeSecurityScanConfiguration = {
  readonly periodicScanConfiguration?: PeriodicScanConfiguration;
  readonly continuousIntegrationScanConfiguration?: ContinuousIntegrationScanConfiguration;
  readonly ruleSetCategories: ReadonlyArray<RuleSetCategory>;
};

export const ProjectCodeSecurityScanConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      periodicScanConfigurations: optionalKey(
        optionalRestJsonMember(Schema_Array(ProjectPeriodicScanConfiguration)),
      ),
      continuousIntegrationScanConfigurations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ProjectContinuousIntegrationScanConfiguration),
        ),
      ),
    }).annotate({ identifier: "ProjectCodeSecurityScanConfiguration" }),
  );

export type ProjectCodeSecurityScanConfiguration = {
  readonly periodicScanConfigurations?: ReadonlyArray<ProjectPeriodicScanConfiguration>;
  readonly continuousIntegrationScanConfigurations?: ReadonlyArray<ProjectContinuousIntegrationScanConfiguration>;
};

export const ListDelegatedAdminAccountsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      delegatedAdminAccounts: optionalKey(
        optionalRestJsonMember(
          Schema_Array(DelegatedAdminAccount).check(
            isMinLength(0),
            isMaxLength(5),
          ),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(1000000))),
      ),
    }),
  );

export type ListDelegatedAdminAccountsResponseContent = {
  readonly delegatedAdminAccounts?: ReadonlyArray<DelegatedAdminAccount>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const AmiAggregation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    amis: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    sortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
    sortBy: optionalKey(optionalRestJsonMember(AmiSortBy)),
    scanSources: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ScanSource).check(isMinLength(1), isMaxLength(2)),
      ),
    ),
  }).annotate({ identifier: "AmiAggregation" }),
);

export type AmiAggregation = {
  readonly amis?: ReadonlyArray<StringFilter>;
  readonly sortOrder?: SortOrder;
  readonly sortBy?: AmiSortBy;
  readonly scanSources?: ReadonlyArray<ScanSource>;
};

export const AwsEcrContainerAggregation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    imageShas: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    repositories: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    architectures: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    imageTags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    sortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
    sortBy: optionalKey(optionalRestJsonMember(AwsEcrContainerSortBy)),
    lastInUseAt: optionalKey(
      optionalRestJsonMember(
        Schema_Array(DateFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    inUseCount: optionalKey(
      optionalRestJsonMember(
        Schema_Array(NumberFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "AwsEcrContainerAggregation" }),
);

export type AwsEcrContainerAggregation = {
  readonly resourceIds?: ReadonlyArray<StringFilter>;
  readonly imageShas?: ReadonlyArray<StringFilter>;
  readonly repositories?: ReadonlyArray<StringFilter>;
  readonly architectures?: ReadonlyArray<StringFilter>;
  readonly imageTags?: ReadonlyArray<StringFilter>;
  readonly sortOrder?: SortOrder;
  readonly sortBy?: AwsEcrContainerSortBy;
  readonly lastInUseAt?: ReadonlyArray<DateFilter>;
  readonly inUseCount?: ReadonlyArray<NumberFilter>;
};

export const ImageLayerAggregation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    repositories: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    resourceIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    layerHashes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    cloudProviders: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    cloudAccountIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    cloudOrgIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    cloudRegions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    cloudPartitions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    sortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
    sortBy: optionalKey(optionalRestJsonMember(ImageLayerSortBy)),
  }).annotate({ identifier: "ImageLayerAggregation" }),
);

export type ImageLayerAggregation = {
  readonly repositories?: ReadonlyArray<StringFilter>;
  readonly resourceIds?: ReadonlyArray<StringFilter>;
  readonly layerHashes?: ReadonlyArray<StringFilter>;
  readonly cloudProviders?: ReadonlyArray<StringFilter>;
  readonly cloudAccountIds?: ReadonlyArray<StringFilter>;
  readonly cloudOrgIds?: ReadonlyArray<StringFilter>;
  readonly cloudRegions?: ReadonlyArray<StringFilter>;
  readonly cloudPartitions?: ReadonlyArray<StringFilter>;
  readonly sortOrder?: SortOrder;
  readonly sortBy?: ImageLayerSortBy;
};

export const PackageAggregation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    packageNames: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    sortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
    sortBy: optionalKey(optionalRestJsonMember(PackageSortBy)),
  }).annotate({ identifier: "PackageAggregation" }),
);

export type PackageAggregation = {
  readonly packageNames?: ReadonlyArray<StringFilter>;
  readonly sortOrder?: SortOrder;
  readonly sortBy?: PackageSortBy;
};

export const RepositoryAggregation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    repositories: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    sortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
    sortBy: optionalKey(optionalRestJsonMember(RepositorySortBy)),
  }).annotate({ identifier: "RepositoryAggregation" }),
);

export type RepositoryAggregation = {
  readonly repositories?: ReadonlyArray<StringFilter>;
  readonly sortOrder?: SortOrder;
  readonly sortBy?: RepositorySortBy;
};

export const TitleAggregation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    titles: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    vulnerabilityIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    resourceType: optionalKey(optionalRestJsonMember(AggregationResourceType)),
    findingType: optionalKey(optionalRestJsonMember(AggregationFindingType)),
    sortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
    sortBy: optionalKey(optionalRestJsonMember(TitleSortBy)),
  }).annotate({ identifier: "TitleAggregation" }),
);

export type TitleAggregation = {
  readonly titles?: ReadonlyArray<StringFilter>;
  readonly vulnerabilityIds?: ReadonlyArray<StringFilter>;
  readonly resourceType?: AggregationResourceType;
  readonly findingType?: AggregationFindingType;
  readonly sortOrder?: SortOrder;
  readonly sortBy?: TitleSortBy;
};

export const LambdaLayerAggregation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    functionNames: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    resourceIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    layerArns: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    sortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
    sortBy: optionalKey(optionalRestJsonMember(LambdaLayerSortBy)),
  }).annotate({ identifier: "LambdaLayerAggregation" }),
);

export type LambdaLayerAggregation = {
  readonly functionNames?: ReadonlyArray<StringFilter>;
  readonly resourceIds?: ReadonlyArray<StringFilter>;
  readonly layerArns?: ReadonlyArray<StringFilter>;
  readonly sortOrder?: SortOrder;
  readonly sortBy?: LambdaLayerSortBy;
};

export const CodeRepositoryAggregation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    projectNames: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    providerTypes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    sortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
    sortBy: optionalKey(optionalRestJsonMember(CodeRepositorySortBy)),
    resourceIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "CodeRepositoryAggregation" }),
);

export type CodeRepositoryAggregation = {
  readonly projectNames?: ReadonlyArray<StringFilter>;
  readonly providerTypes?: ReadonlyArray<StringFilter>;
  readonly sortOrder?: SortOrder;
  readonly sortBy?: CodeRepositorySortBy;
  readonly resourceIds?: ReadonlyArray<StringFilter>;
};

export const ContainerImageAggregation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    imageDigests: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    repositories: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    registries: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    architectures: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    imageTags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    cloudProviders: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    cloudPartitions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    cloudRegions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    cloudOrgIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    cloudAccountIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    lastInUseAt: optionalKey(
      optionalRestJsonMember(
        Schema_Array(DateFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    inUseCount: optionalKey(
      optionalRestJsonMember(
        Schema_Array(NumberFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    sortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
    sortBy: optionalKey(optionalRestJsonMember(ContainerImageSortBy)),
  }).annotate({ identifier: "ContainerImageAggregation" }),
);

export type ContainerImageAggregation = {
  readonly resourceIds?: ReadonlyArray<StringFilter>;
  readonly imageDigests?: ReadonlyArray<StringFilter>;
  readonly repositories?: ReadonlyArray<StringFilter>;
  readonly registries?: ReadonlyArray<StringFilter>;
  readonly architectures?: ReadonlyArray<StringFilter>;
  readonly imageTags?: ReadonlyArray<StringFilter>;
  readonly cloudProviders?: ReadonlyArray<StringFilter>;
  readonly cloudPartitions?: ReadonlyArray<StringFilter>;
  readonly cloudRegions?: ReadonlyArray<StringFilter>;
  readonly cloudOrgIds?: ReadonlyArray<StringFilter>;
  readonly cloudAccountIds?: ReadonlyArray<StringFilter>;
  readonly lastInUseAt?: ReadonlyArray<DateFilter>;
  readonly inUseCount?: ReadonlyArray<NumberFilter>;
  readonly sortOrder?: SortOrder;
  readonly sortBy?: ContainerImageSortBy;
};

export const SearchVulnerabilitiesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      vulnerabilities: Schema_Array(Vulnerability).check(
        isMinLength(0),
        isMaxLength(1),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(1000000))),
      ),
    }),
  );

export type SearchVulnerabilitiesResponseContent = {
  readonly vulnerabilities: ReadonlyArray<Vulnerability>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const SendCisSessionTelemetryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      scanJobId: Schema_String.check(schemaPattern_15),
      sessionToken: Schema_String.check(schemaPattern_15),
      messages: Schema_Array(CisSessionMessage).check(
        isMinLength(1),
        isMaxLength(150),
      ),
    }),
);

export type SendCisSessionTelemetryRequest = {
  readonly scanJobId: typeof Schema_String.Type;
  readonly sessionToken: typeof Schema_String.Type;
  readonly messages: ReadonlyArray<CisSessionMessage>;
};

export const StopCisSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scanJobId: Schema_String.check(schemaPattern_15),
    sessionToken: Schema_String.check(schemaPattern_15),
    message: StopCisSessionMessage,
  }),
);

export type StopCisSessionRequest = {
  readonly scanJobId: typeof Schema_String.Type;
  readonly sessionToken: typeof Schema_String.Type;
  readonly message: StopCisSessionMessage;
};

export const FreeTrialAccountInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: Schema_String.check(schemaPattern_3),
    freeTrialInfo: Schema_Array(FreeTrialInfo),
  }).annotate({ identifier: "FreeTrialAccountInfo" }),
);

export type FreeTrialAccountInfo = {
  readonly accountId: typeof Schema_String.Type;
  readonly freeTrialInfo: ReadonlyArray<FreeTrialInfo>;
};

export const Schedule = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        oneTime: OneTimeSchedule,
      }).annotate({ title: "oneTime" }),
      Struct({
        daily: DailySchedule,
      }).annotate({ title: "daily" }),
      Struct({
        weekly: WeeklySchedule,
      }).annotate({ title: "weekly" }),
      Struct({
        monthly: MonthlySchedule,
      }).annotate({ title: "monthly" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Schedule" }),
);

export type Schedule =
  | {
      readonly oneTime: OneTimeSchedule;
    }
  | {
      readonly daily: DailySchedule;
    }
  | {
      readonly weekly: WeeklySchedule;
    }
  | {
      readonly monthly: MonthlySchedule;
    };

export const Ec2InstanceAggregation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    amis: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    operatingSystems: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    instanceIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    instanceTags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(MapFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    sortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
    sortBy: optionalKey(optionalRestJsonMember(Ec2InstanceSortBy)),
  }).annotate({ identifier: "Ec2InstanceAggregation" }),
);

export type Ec2InstanceAggregation = {
  readonly amis?: ReadonlyArray<StringFilter>;
  readonly operatingSystems?: ReadonlyArray<StringFilter>;
  readonly instanceIds?: ReadonlyArray<StringFilter>;
  readonly instanceTags?: ReadonlyArray<MapFilter>;
  readonly sortOrder?: SortOrder;
  readonly sortBy?: Ec2InstanceSortBy;
};

export const LambdaFunctionAggregation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    functionNames: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    runtimes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    functionTags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(MapFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    sortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
    sortBy: optionalKey(optionalRestJsonMember(LambdaFunctionSortBy)),
  }).annotate({ identifier: "LambdaFunctionAggregation" }),
);

export type LambdaFunctionAggregation = {
  readonly resourceIds?: ReadonlyArray<StringFilter>;
  readonly functionNames?: ReadonlyArray<StringFilter>;
  readonly runtimes?: ReadonlyArray<StringFilter>;
  readonly functionTags?: ReadonlyArray<MapFilter>;
  readonly sortOrder?: SortOrder;
  readonly sortBy?: LambdaFunctionSortBy;
};

export const VmInstanceAggregation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    operatingSystems: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    instanceTags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(MapFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    vmImageReferences: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    cloudProviders: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    cloudPartitions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    cloudRegions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    cloudOrgIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    cloudAccountIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    sortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
    sortBy: optionalKey(optionalRestJsonMember(VmInstanceSortBy)),
  }).annotate({ identifier: "VmInstanceAggregation" }),
);

export type VmInstanceAggregation = {
  readonly resourceIds?: ReadonlyArray<StringFilter>;
  readonly operatingSystems?: ReadonlyArray<StringFilter>;
  readonly instanceTags?: ReadonlyArray<MapFilter>;
  readonly vmImageReferences?: ReadonlyArray<StringFilter>;
  readonly cloudProviders?: ReadonlyArray<StringFilter>;
  readonly cloudPartitions?: ReadonlyArray<StringFilter>;
  readonly cloudRegions?: ReadonlyArray<StringFilter>;
  readonly cloudOrgIds?: ReadonlyArray<StringFilter>;
  readonly cloudAccountIds?: ReadonlyArray<StringFilter>;
  readonly sortOrder?: SortOrder;
  readonly sortBy?: VmInstanceSortBy;
};

export const ServerlessFunctionAggregation = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      resourceIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
      functionNames: optionalKey(
        optionalRestJsonMember(
          Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
      runtimes: optionalKey(
        optionalRestJsonMember(
          Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
      functionTags: optionalKey(
        optionalRestJsonMember(
          Schema_Array(MapFilter).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
      cloudProviders: optionalKey(
        optionalRestJsonMember(
          Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
      cloudPartitions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
      cloudRegions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
      cloudOrgIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
      cloudAccountIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
      sortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
      sortBy: optionalKey(optionalRestJsonMember(ServerlessFunctionSortBy)),
    }).annotate({ identifier: "ServerlessFunctionAggregation" }),
);

export type ServerlessFunctionAggregation = {
  readonly resourceIds?: ReadonlyArray<StringFilter>;
  readonly functionNames?: ReadonlyArray<StringFilter>;
  readonly runtimes?: ReadonlyArray<StringFilter>;
  readonly functionTags?: ReadonlyArray<MapFilter>;
  readonly cloudProviders?: ReadonlyArray<StringFilter>;
  readonly cloudPartitions?: ReadonlyArray<StringFilter>;
  readonly cloudRegions?: ReadonlyArray<StringFilter>;
  readonly cloudOrgIds?: ReadonlyArray<StringFilter>;
  readonly cloudAccountIds?: ReadonlyArray<StringFilter>;
  readonly sortOrder?: SortOrder;
  readonly sortBy?: ServerlessFunctionSortBy;
};

export const ResourceFilterCriteria = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourceStringFilter).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    ),
    resourceId: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourceStringFilter).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    ),
    resourceType: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourceStringFilter).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    ),
    ecrRepositoryName: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourceStringFilter).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    ),
    lambdaFunctionName: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourceStringFilter).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    ),
    ecrImageTags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourceStringFilter).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    ),
    ec2InstanceTags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourceMapFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    lambdaFunctionTags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourceMapFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    cloudProvider: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourceStringFilter).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    ),
    cloudProviderAccountId: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourceStringFilter).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    ),
    cloudProviderOrgId: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourceStringFilter).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    ),
    cloudProviderRegion: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourceStringFilter).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    ),
    cloudVmInstanceTags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourceMapFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    cloudContainerImageTags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourceStringFilter).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    ),
    cloudContainerRepositoryName: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourceStringFilter).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    ),
    cloudContainerRegistryName: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourceStringFilter).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    ),
    cloudServerlessFunctionName: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourceStringFilter).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    ),
    cloudServerlessFunctionRuntime: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourceStringFilter).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    ),
    cloudServerlessFunctionTags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourceMapFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "ResourceFilterCriteria" }),
);

export type ResourceFilterCriteria = {
  readonly accountId?: ReadonlyArray<ResourceStringFilter>;
  readonly resourceId?: ReadonlyArray<ResourceStringFilter>;
  readonly resourceType?: ReadonlyArray<ResourceStringFilter>;
  readonly ecrRepositoryName?: ReadonlyArray<ResourceStringFilter>;
  readonly lambdaFunctionName?: ReadonlyArray<ResourceStringFilter>;
  readonly ecrImageTags?: ReadonlyArray<ResourceStringFilter>;
  readonly ec2InstanceTags?: ReadonlyArray<ResourceMapFilter>;
  readonly lambdaFunctionTags?: ReadonlyArray<ResourceMapFilter>;
  readonly cloudProvider?: ReadonlyArray<ResourceStringFilter>;
  readonly cloudProviderAccountId?: ReadonlyArray<ResourceStringFilter>;
  readonly cloudProviderOrgId?: ReadonlyArray<ResourceStringFilter>;
  readonly cloudProviderRegion?: ReadonlyArray<ResourceStringFilter>;
  readonly cloudVmInstanceTags?: ReadonlyArray<ResourceMapFilter>;
  readonly cloudContainerImageTags?: ReadonlyArray<ResourceStringFilter>;
  readonly cloudContainerRepositoryName?: ReadonlyArray<ResourceStringFilter>;
  readonly cloudContainerRegistryName?: ReadonlyArray<ResourceStringFilter>;
  readonly cloudServerlessFunctionName?: ReadonlyArray<ResourceStringFilter>;
  readonly cloudServerlessFunctionRuntime?: ReadonlyArray<ResourceStringFilter>;
  readonly cloudServerlessFunctionTags?: ReadonlyArray<ResourceMapFilter>;
};

export const CisScanResultDetailsFilterCriteria =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      findingStatusFilters: optionalKey(
        optionalRestJsonMember(
          Schema_Array(CisFindingStatusFilter).check(
            isMinLength(1),
            isMaxLength(10),
            isUnique().annotate({ expected: "an array with unique items" }),
          ),
        ),
      ),
      checkIdFilters: optionalKey(
        optionalRestJsonMember(
          Schema_Array(CisStringFilter).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
      titleFilters: optionalKey(
        optionalRestJsonMember(
          Schema_Array(CisStringFilter).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
      securityLevelFilters: optionalKey(
        optionalRestJsonMember(
          Schema_Array(CisSecurityLevelFilter).check(
            isMinLength(1),
            isMaxLength(10),
          ),
        ),
      ),
      findingArnFilters: optionalKey(
        optionalRestJsonMember(
          Schema_Array(CisStringFilter).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
    }).annotate({ identifier: "CisScanResultDetailsFilterCriteria" }),
  );

export type CisScanResultDetailsFilterCriteria = {
  readonly findingStatusFilters?: ReadonlyArray<CisFindingStatusFilter>;
  readonly checkIdFilters?: ReadonlyArray<CisStringFilter>;
  readonly titleFilters?: ReadonlyArray<CisStringFilter>;
  readonly securityLevelFilters?: ReadonlyArray<CisSecurityLevelFilter>;
  readonly findingArnFilters?: ReadonlyArray<CisStringFilter>;
};

export const CisScanResultsAggregatedByChecksFilterCriteria =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      accountIdFilters: optionalKey(
        optionalRestJsonMember(
          Schema_Array(CisStringFilter).check(isMinLength(1), isMaxLength(1)),
        ),
      ),
      checkIdFilters: optionalKey(
        optionalRestJsonMember(
          Schema_Array(CisStringFilter).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
      titleFilters: optionalKey(
        optionalRestJsonMember(
          Schema_Array(CisStringFilter).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
      platformFilters: optionalKey(
        optionalRestJsonMember(
          Schema_Array(CisStringFilter).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
      failedResourcesFilters: optionalKey(
        optionalRestJsonMember(
          Schema_Array(CisNumberFilter).check(
            isMinLength(1),
            isMaxLength(10),
            isUnique().annotate({ expected: "an array with unique items" }),
          ),
        ),
      ),
      securityLevelFilters: optionalKey(
        optionalRestJsonMember(
          Schema_Array(CisSecurityLevelFilter).check(
            isMinLength(1),
            isMaxLength(10),
          ),
        ),
      ),
    }).annotate({
      identifier: "CisScanResultsAggregatedByChecksFilterCriteria",
    }),
  );

export type CisScanResultsAggregatedByChecksFilterCriteria = {
  readonly accountIdFilters?: ReadonlyArray<CisStringFilter>;
  readonly checkIdFilters?: ReadonlyArray<CisStringFilter>;
  readonly titleFilters?: ReadonlyArray<CisStringFilter>;
  readonly platformFilters?: ReadonlyArray<CisStringFilter>;
  readonly failedResourcesFilters?: ReadonlyArray<CisNumberFilter>;
  readonly securityLevelFilters?: ReadonlyArray<CisSecurityLevelFilter>;
};

export const EcrConfigurationState = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    rescanDurationState: optionalKey(
      optionalRestJsonMember(EcrRescanDurationState),
    ),
  }).annotate({ identifier: "EcrConfigurationState" }),
);

export type EcrConfigurationState = {
  readonly rescanDurationState?: EcrRescanDurationState;
};

export const Ec2ConfigurationState = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scanModeState: optionalKey(optionalRestJsonMember(Ec2ScanModeState)),
    vmScannerState: optionalKey(optionalRestJsonMember(VMScannerState)),
  }).annotate({ identifier: "Ec2ConfigurationState" }),
);

export type Ec2ConfigurationState = {
  readonly scanModeState?: Ec2ScanModeState;
  readonly vmScannerState?: VMScannerState;
};

export const AmiConfigurationState = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    lastLaunchedWithin: optionalKey(optionalRestJsonMember(AmiScanDuration)),
    createdWithin: optionalKey(optionalRestJsonMember(AmiScanDuration)),
    scanModeConfiguration: optionalKey(
      optionalRestJsonMember(AmiScanModeConfiguration),
    ),
    status: optionalKey(optionalRestJsonMember(AmiConfigurationStatus)),
    updatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "AmiConfigurationState" }),
);

export type AmiConfigurationState = {
  readonly lastLaunchedWithin?: AmiScanDuration;
  readonly createdWithin?: AmiScanDuration;
  readonly scanModeConfiguration?: AmiScanModeConfiguration;
  readonly status?: AmiConfigurationStatus;
  readonly updatedAt?: typeof Schema_Number.Type;
};

export const AmiConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    lastLaunchedWithin: optionalKey(optionalRestJsonMember(AmiScanDuration)),
    createdWithin: optionalKey(optionalRestJsonMember(AmiScanDuration)),
    scanModeConfiguration: AmiScanModeConfiguration,
  }).annotate({ identifier: "AmiConfiguration" }),
);

export type AmiConfiguration = {
  readonly lastLaunchedWithin?: AmiScanDuration;
  readonly createdWithin?: AmiScanDuration;
  readonly scanModeConfiguration: AmiScanModeConfiguration;
};

export const ListCisScanConfigurationsFilterCriteria =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      scanNameFilters: optionalKey(
        optionalRestJsonMember(
          Schema_Array(CisStringFilter).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
      targetResourceTagFilters: optionalKey(
        optionalRestJsonMember(
          Schema_Array(TagFilter).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
      scanConfigurationArnFilters: optionalKey(
        optionalRestJsonMember(
          Schema_Array(CisStringFilter).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
    }).annotate({ identifier: "ListCisScanConfigurationsFilterCriteria" }),
  );

export type ListCisScanConfigurationsFilterCriteria = {
  readonly scanNameFilters?: ReadonlyArray<CisStringFilter>;
  readonly targetResourceTagFilters?: ReadonlyArray<TagFilter>;
  readonly scanConfigurationArnFilters?: ReadonlyArray<CisStringFilter>;
};

export const CisScanResultsAggregatedByTargetResourceFilterCriteria =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      accountIdFilters: optionalKey(
        optionalRestJsonMember(
          Schema_Array(CisStringFilter).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
      statusFilters: optionalKey(
        optionalRestJsonMember(
          Schema_Array(CisResultStatusFilter).check(
            isMinLength(1),
            isMaxLength(10),
          ),
        ),
      ),
      checkIdFilters: optionalKey(
        optionalRestJsonMember(
          Schema_Array(CisStringFilter).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
      targetResourceIdFilters: optionalKey(
        optionalRestJsonMember(
          Schema_Array(CisStringFilter).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
      targetResourceTagFilters: optionalKey(
        optionalRestJsonMember(
          Schema_Array(TagFilter).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
      platformFilters: optionalKey(
        optionalRestJsonMember(
          Schema_Array(CisStringFilter).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
      targetStatusFilters: optionalKey(
        optionalRestJsonMember(
          Schema_Array(CisTargetStatusFilter).check(
            isMinLength(1),
            isMaxLength(10),
          ),
        ),
      ),
      targetStatusReasonFilters: optionalKey(
        optionalRestJsonMember(
          Schema_Array(CisTargetStatusReasonFilter).check(
            isMinLength(1),
            isMaxLength(10),
          ),
        ),
      ),
      failedChecksFilters: optionalKey(
        optionalRestJsonMember(
          Schema_Array(CisNumberFilter).check(
            isMinLength(1),
            isMaxLength(10),
            isUnique().annotate({ expected: "an array with unique items" }),
          ),
        ),
      ),
    }).annotate({
      identifier: "CisScanResultsAggregatedByTargetResourceFilterCriteria",
    }),
  );

export type CisScanResultsAggregatedByTargetResourceFilterCriteria = {
  readonly accountIdFilters?: ReadonlyArray<CisStringFilter>;
  readonly statusFilters?: ReadonlyArray<CisResultStatusFilter>;
  readonly checkIdFilters?: ReadonlyArray<CisStringFilter>;
  readonly targetResourceIdFilters?: ReadonlyArray<CisStringFilter>;
  readonly targetResourceTagFilters?: ReadonlyArray<TagFilter>;
  readonly platformFilters?: ReadonlyArray<CisStringFilter>;
  readonly targetStatusFilters?: ReadonlyArray<CisTargetStatusFilter>;
  readonly targetStatusReasonFilters?: ReadonlyArray<CisTargetStatusReasonFilter>;
  readonly failedChecksFilters?: ReadonlyArray<CisNumberFilter>;
};

export const ListCisScansFilterCriteria = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scanNameFilters: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CisStringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    targetResourceTagFilters: optionalKey(
      optionalRestJsonMember(
        Schema_Array(TagFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    targetResourceIdFilters: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CisStringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    scanStatusFilters: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CisScanStatusFilter).check(
          isMinLength(1),
          isMaxLength(10),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    scanAtFilters: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CisDateFilter).check(isMinLength(1), isMaxLength(1)),
      ),
    ),
    scanConfigurationArnFilters: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CisStringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    scanArnFilters: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CisStringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    scheduledByFilters: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CisStringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    failedChecksFilters: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CisNumberFilter).check(
          isMinLength(1),
          isMaxLength(10),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    targetAccountIdFilters: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CisStringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "ListCisScansFilterCriteria" }),
);

export type ListCisScansFilterCriteria = {
  readonly scanNameFilters?: ReadonlyArray<CisStringFilter>;
  readonly targetResourceTagFilters?: ReadonlyArray<TagFilter>;
  readonly targetResourceIdFilters?: ReadonlyArray<CisStringFilter>;
  readonly scanStatusFilters?: ReadonlyArray<CisScanStatusFilter>;
  readonly scanAtFilters?: ReadonlyArray<CisDateFilter>;
  readonly scanConfigurationArnFilters?: ReadonlyArray<CisStringFilter>;
  readonly scanArnFilters?: ReadonlyArray<CisStringFilter>;
  readonly scheduledByFilters?: ReadonlyArray<CisStringFilter>;
  readonly failedChecksFilters?: ReadonlyArray<CisNumberFilter>;
  readonly targetAccountIdFilters?: ReadonlyArray<CisStringFilter>;
};

export const ConnectorFilterCriteria = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    connectorArns: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ConnectorArnFilter).check(isMaxLength(25)),
      ),
    ),
    accounts: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    awsConfigConnectorArns: optionalKey(
      optionalRestJsonMember(
        Schema_Array(AwsConfigConnectorArnFilter).check(isMaxLength(1)),
      ),
    ),
    connectorType: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ConnectorTypeFilter).check(isMaxLength(1)),
      ),
    ),
    provider: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ProviderFilter).check(isMaxLength(1)),
      ),
    ),
  }).annotate({ identifier: "ConnectorFilterCriteria" }),
);

export type ConnectorFilterCriteria = {
  readonly connectorArns?: ReadonlyArray<ConnectorArnFilter>;
  readonly accounts?: ReadonlyArray<StringFilter>;
  readonly awsConfigConnectorArns?: ReadonlyArray<AwsConfigConnectorArnFilter>;
  readonly connectorType?: ReadonlyArray<ConnectorTypeFilter>;
  readonly provider?: ReadonlyArray<ProviderFilter>;
};

export const CoverageFilterCriteria = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scanStatusCode: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CoverageStringFilter).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    ),
    scanStatusReason: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CoverageStringFilter).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    ),
    accountId: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CoverageStringFilter).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    ),
    resourceId: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CoverageStringFilter).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    ),
    resourceType: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CoverageStringFilter).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    ),
    scanType: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CoverageStringFilter).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    ),
    ecrRepositoryName: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CoverageStringFilter).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    ),
    ecrImageTags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CoverageStringFilter).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    ),
    ec2InstanceTags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CoverageMapFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    lambdaFunctionName: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CoverageStringFilter).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    ),
    lambdaFunctionTags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CoverageMapFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    lambdaFunctionRuntime: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CoverageStringFilter).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    ),
    machineImageTags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CoverageMapFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    lastScannedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CoverageDateFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    scanMode: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CoverageStringFilter).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    ),
    imagePulledAt: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CoverageDateFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    ecrImageLastInUseAt: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CoverageDateFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    ecrImageInUseCount: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CoverageNumberFilter).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    ),
    codeRepositoryProjectName: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CoverageStringFilter).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    ),
    codeRepositoryProviderType: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CoverageStringFilter).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    ),
    codeRepositoryProviderTypeVisibility: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CoverageStringFilter).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    ),
    lastScannedCommitId: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CoverageStringFilter).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    ),
    cloudProvider: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CoverageStringFilter).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    ),
    cloudProviderAccountId: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CoverageStringFilter).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    ),
    cloudProviderRegion: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CoverageStringFilter).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    ),
    cloudVmInstanceTags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CoverageMapFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    cloudContainerImageTags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CoverageStringFilter).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    ),
    cloudContainerRepositoryName: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CoverageStringFilter).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    ),
    cloudContainerRegistryName: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CoverageStringFilter).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    ),
    cloudServerlessFunctionName: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CoverageStringFilter).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    ),
    cloudServerlessFunctionRuntime: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CoverageStringFilter).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    ),
    cloudServerlessFunctionTags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CoverageMapFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    cloudProviderOrgId: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CoverageStringFilter).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    ),
  }).annotate({ identifier: "CoverageFilterCriteria" }),
);

export type CoverageFilterCriteria = {
  readonly scanStatusCode?: ReadonlyArray<CoverageStringFilter>;
  readonly scanStatusReason?: ReadonlyArray<CoverageStringFilter>;
  readonly accountId?: ReadonlyArray<CoverageStringFilter>;
  readonly resourceId?: ReadonlyArray<CoverageStringFilter>;
  readonly resourceType?: ReadonlyArray<CoverageStringFilter>;
  readonly scanType?: ReadonlyArray<CoverageStringFilter>;
  readonly ecrRepositoryName?: ReadonlyArray<CoverageStringFilter>;
  readonly ecrImageTags?: ReadonlyArray<CoverageStringFilter>;
  readonly ec2InstanceTags?: ReadonlyArray<CoverageMapFilter>;
  readonly lambdaFunctionName?: ReadonlyArray<CoverageStringFilter>;
  readonly lambdaFunctionTags?: ReadonlyArray<CoverageMapFilter>;
  readonly lambdaFunctionRuntime?: ReadonlyArray<CoverageStringFilter>;
  readonly machineImageTags?: ReadonlyArray<CoverageMapFilter>;
  readonly lastScannedAt?: ReadonlyArray<CoverageDateFilter>;
  readonly scanMode?: ReadonlyArray<CoverageStringFilter>;
  readonly imagePulledAt?: ReadonlyArray<CoverageDateFilter>;
  readonly ecrImageLastInUseAt?: ReadonlyArray<CoverageDateFilter>;
  readonly ecrImageInUseCount?: ReadonlyArray<CoverageNumberFilter>;
  readonly codeRepositoryProjectName?: ReadonlyArray<CoverageStringFilter>;
  readonly codeRepositoryProviderType?: ReadonlyArray<CoverageStringFilter>;
  readonly codeRepositoryProviderTypeVisibility?: ReadonlyArray<CoverageStringFilter>;
  readonly lastScannedCommitId?: ReadonlyArray<CoverageStringFilter>;
  readonly cloudProvider?: ReadonlyArray<CoverageStringFilter>;
  readonly cloudProviderAccountId?: ReadonlyArray<CoverageStringFilter>;
  readonly cloudProviderRegion?: ReadonlyArray<CoverageStringFilter>;
  readonly cloudVmInstanceTags?: ReadonlyArray<CoverageMapFilter>;
  readonly cloudContainerImageTags?: ReadonlyArray<CoverageStringFilter>;
  readonly cloudContainerRepositoryName?: ReadonlyArray<CoverageStringFilter>;
  readonly cloudContainerRegistryName?: ReadonlyArray<CoverageStringFilter>;
  readonly cloudServerlessFunctionName?: ReadonlyArray<CoverageStringFilter>;
  readonly cloudServerlessFunctionRuntime?: ReadonlyArray<CoverageStringFilter>;
  readonly cloudServerlessFunctionTags?: ReadonlyArray<CoverageMapFilter>;
  readonly cloudProviderOrgId?: ReadonlyArray<CoverageStringFilter>;
};

export const CodeRepositoryOnDemandScan = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    lastScannedCommitId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(40), schemaPattern_50),
      ),
    ),
    lastScanAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    scanStatus: optionalKey(optionalRestJsonMember(ScanStatus)),
  }).annotate({ identifier: "CodeRepositoryOnDemandScan" }),
);

export type CodeRepositoryOnDemandScan = {
  readonly lastScannedCommitId?: typeof Schema_String.Type;
  readonly lastScanAt?: typeof Schema_Number.Type;
  readonly scanStatus?: ScanStatus;
};

export const AggregationResponse = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        accountAggregation: AccountAggregationResponse,
      }).annotate({ title: "accountAggregation" }),
      Struct({
        amiAggregation: AmiAggregationResponse,
      }).annotate({ title: "amiAggregation" }),
      Struct({
        awsEcrContainerAggregation: AwsEcrContainerAggregationResponse,
      }).annotate({ title: "awsEcrContainerAggregation" }),
      Struct({
        ec2InstanceAggregation: Ec2InstanceAggregationResponse,
      }).annotate({ title: "ec2InstanceAggregation" }),
      Struct({
        findingTypeAggregation: FindingTypeAggregationResponse,
      }).annotate({ title: "findingTypeAggregation" }),
      Struct({
        imageLayerAggregation: ImageLayerAggregationResponse,
      }).annotate({ title: "imageLayerAggregation" }),
      Struct({
        packageAggregation: PackageAggregationResponse,
      }).annotate({ title: "packageAggregation" }),
      Struct({
        repositoryAggregation: RepositoryAggregationResponse,
      }).annotate({ title: "repositoryAggregation" }),
      Struct({
        titleAggregation: TitleAggregationResponse,
      }).annotate({ title: "titleAggregation" }),
      Struct({
        lambdaLayerAggregation: LambdaLayerAggregationResponse,
      }).annotate({ title: "lambdaLayerAggregation" }),
      Struct({
        lambdaFunctionAggregation: LambdaFunctionAggregationResponse,
      }).annotate({ title: "lambdaFunctionAggregation" }),
      Struct({
        codeRepositoryAggregation: CodeRepositoryAggregationResponse,
      }).annotate({ title: "codeRepositoryAggregation" }),
      Struct({
        vmInstanceAggregation: VmInstanceAggregationResponse,
      }).annotate({ title: "vmInstanceAggregation" }),
      Struct({
        containerImageAggregation: ContainerImageAggregationResponse,
      }).annotate({ title: "containerImageAggregation" }),
      Struct({
        serverlessFunctionAggregation: ServerlessFunctionAggregationResponse,
      }).annotate({ title: "serverlessFunctionAggregation" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AggregationResponse" }),
);

export type AggregationResponse =
  | {
      readonly accountAggregation: AccountAggregationResponse;
    }
  | {
      readonly amiAggregation: AmiAggregationResponse;
    }
  | {
      readonly awsEcrContainerAggregation: AwsEcrContainerAggregationResponse;
    }
  | {
      readonly ec2InstanceAggregation: Ec2InstanceAggregationResponse;
    }
  | {
      readonly findingTypeAggregation: FindingTypeAggregationResponse;
    }
  | {
      readonly imageLayerAggregation: ImageLayerAggregationResponse;
    }
  | {
      readonly packageAggregation: PackageAggregationResponse;
    }
  | {
      readonly repositoryAggregation: RepositoryAggregationResponse;
    }
  | {
      readonly titleAggregation: TitleAggregationResponse;
    }
  | {
      readonly lambdaLayerAggregation: LambdaLayerAggregationResponse;
    }
  | {
      readonly lambdaFunctionAggregation: LambdaFunctionAggregationResponse;
    }
  | {
      readonly codeRepositoryAggregation: CodeRepositoryAggregationResponse;
    }
  | {
      readonly vmInstanceAggregation: VmInstanceAggregationResponse;
    }
  | {
      readonly containerImageAggregation: ContainerImageAggregationResponse;
    }
  | {
      readonly serverlessFunctionAggregation: ServerlessFunctionAggregationResponse;
    };

export const UsageTotal = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    usage: optionalKey(optionalRestJsonMember(Schema_Array(Usage))),
  }).annotate({ identifier: "UsageTotal" }),
);

export type UsageTotal = {
  readonly accountId?: typeof Schema_String.Type;
  readonly usage?: ReadonlyArray<Usage>;
};

export const UpdateIntegrationDetails = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        gitlabSelfManaged: UpdateGitLabSelfManagedIntegrationDetail,
      }).annotate({ title: "gitlabSelfManaged" }),
      Struct({
        github: UpdateGitHubIntegrationDetail,
      }).annotate({ title: "github" }),
      Struct({
        githubEnterpriseServer: UpdateGitHubEnterpriseServerIntegrationDetail,
      }).annotate({ title: "githubEnterpriseServer" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "UpdateIntegrationDetails" }),
);

export type UpdateIntegrationDetails =
  | {
      readonly gitlabSelfManaged: UpdateGitLabSelfManagedIntegrationDetail;
    }
  | {
      readonly github: UpdateGitHubIntegrationDetail;
    }
  | {
      readonly githubEnterpriseServer: UpdateGitHubEnterpriseServerIntegrationDetail;
    };

export const ConnectorScanConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    containerImageScanning: optionalKey(
      optionalRestJsonMember(ConnectorContainerImageScanConfiguration),
    ),
  }).annotate({ identifier: "ConnectorScanConfiguration" }),
);

export type ConnectorScanConfiguration = {
  readonly containerImageScanning?: ConnectorContainerImageScanConfiguration;
};

export const PackageFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(optionalRestJsonMember(StringFilter)),
    version: optionalKey(optionalRestJsonMember(StringFilter)),
    epoch: optionalKey(optionalRestJsonMember(NumberFilter)),
    release: optionalKey(optionalRestJsonMember(StringFilter)),
    architecture: optionalKey(optionalRestJsonMember(StringFilter)),
    sourceLayerHash: optionalKey(optionalRestJsonMember(StringFilter)),
    sourceLambdaLayerArn: optionalKey(optionalRestJsonMember(StringFilter)),
    filePath: optionalKey(optionalRestJsonMember(StringFilter)),
    runtimeReachability: optionalKey(
      optionalRestJsonMember(RuntimeReachabilityFilter),
    ),
    runtimeReachabilityReason: optionalKey(
      optionalRestJsonMember(RuntimeReachabilityReasonFilter),
    ),
    purlQualifier: optionalKey(optionalRestJsonMember(PurlQualifierFilter)),
  }).annotate({ identifier: "PackageFilter" }),
);

export type PackageFilter = {
  readonly name?: StringFilter;
  readonly version?: StringFilter;
  readonly epoch?: NumberFilter;
  readonly release?: StringFilter;
  readonly architecture?: StringFilter;
  readonly sourceLayerHash?: StringFilter;
  readonly sourceLambdaLayerArn?: StringFilter;
  readonly filePath?: StringFilter;
  readonly runtimeReachability?: RuntimeReachabilityFilter;
  readonly runtimeReachabilityReason?: RuntimeReachabilityReasonFilter;
  readonly purlQualifier?: PurlQualifierFilter;
};

export const AzureScopeConfigurationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      vmScanning: optionalKey(optionalRestJsonMember(ScopeConfigurationInput)),
      containerImageScanning: optionalKey(
        optionalRestJsonMember(ScopeConfigurationInput),
      ),
      serverlessScanning: optionalKey(
        optionalRestJsonMember(ScopeConfigurationInput),
      ),
    }).annotate({ identifier: "AzureScopeConfigurationInput" }),
);

export type AzureScopeConfigurationInput = {
  readonly vmScanning?: ScopeConfigurationInput;
  readonly containerImageScanning?: ScopeConfigurationInput;
  readonly serverlessScanning?: ScopeConfigurationInput;
};

export const GcpScopeConfigurationInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vmScanning: optionalKey(optionalRestJsonMember(GcpCapabilityScopeInput)),
    containerImageScanning: optionalKey(
      optionalRestJsonMember(GcpCapabilityScopeInput),
    ),
    serverlessScanning: optionalKey(
      optionalRestJsonMember(GcpCapabilityScopeInput),
    ),
  }).annotate({ identifier: "GcpScopeConfigurationInput" }),
);

export type GcpScopeConfigurationInput = {
  readonly vmScanning?: GcpCapabilityScopeInput;
  readonly containerImageScanning?: GcpCapabilityScopeInput;
  readonly serverlessScanning?: GcpCapabilityScopeInput;
};

export const AzureScopeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vmScanning: optionalKey(optionalRestJsonMember(ScopeConfiguration)),
    containerImageScanning: optionalKey(
      optionalRestJsonMember(ScopeConfiguration),
    ),
    serverlessScanning: optionalKey(optionalRestJsonMember(ScopeConfiguration)),
  }).annotate({ identifier: "AzureScopeConfiguration" }),
);

export type AzureScopeConfiguration = {
  readonly vmScanning?: ScopeConfiguration;
  readonly containerImageScanning?: ScopeConfiguration;
  readonly serverlessScanning?: ScopeConfiguration;
};

export const GcpScopeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vmScanning: optionalKey(optionalRestJsonMember(GcpCapabilityScope)),
    containerImageScanning: optionalKey(
      optionalRestJsonMember(GcpCapabilityScope),
    ),
    serverlessScanning: optionalKey(optionalRestJsonMember(GcpCapabilityScope)),
  }).annotate({ identifier: "GcpScopeConfiguration" }),
);

export type GcpScopeConfiguration = {
  readonly vmScanning?: GcpCapabilityScope;
  readonly containerImageScanning?: GcpCapabilityScope;
  readonly serverlessScanning?: GcpCapabilityScope;
};

export const InspectorScoreDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    adjustedCvss: optionalKey(optionalRestJsonMember(CvssScoreDetails)),
  }).annotate({ identifier: "InspectorScoreDetails" }),
);

export type InspectorScoreDetails = {
  readonly adjustedCvss?: CvssScoreDetails;
};

export const NetworkReachabilityDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    openPortRange: PortRange,
    protocol: NetworkProtocol,
    networkPath: NetworkPath,
  }).annotate({ identifier: "NetworkReachabilityDetails" }),
);

export type NetworkReachabilityDetails = {
  readonly openPortRange: PortRange;
  readonly protocol: NetworkProtocol;
  readonly networkPath: NetworkPath;
};

export const PackageVulnerabilityDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      vulnerabilityId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
      ),
      vulnerablePackages: optionalKey(
        optionalRestJsonMember(Schema_Array(VulnerablePackage)),
      ),
      source: Schema_String.check(isMinLength(1)),
      cvss: optionalKey(optionalRestJsonMember(Schema_Array(CvssScore))),
      relatedVulnerabilities: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
          ),
        ),
      ),
      sourceUrl: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMinLength(1))),
      ),
      vendorSeverity: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMinLength(1))),
      ),
      vendorCreatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      vendorUpdatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      referenceUrls: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(isMinLength(1))),
        ),
      ),
    }).annotate({ identifier: "PackageVulnerabilityDetails" }),
);

export type PackageVulnerabilityDetails = {
  readonly vulnerabilityId: typeof Schema_String.Type;
  readonly vulnerablePackages?: ReadonlyArray<VulnerablePackage>;
  readonly source: typeof Schema_String.Type;
  readonly cvss?: ReadonlyArray<CvssScore>;
  readonly relatedVulnerabilities?: ReadonlyArray<typeof Schema_String.Type>;
  readonly sourceUrl?: typeof Schema_String.Type;
  readonly vendorSeverity?: typeof Schema_String.Type;
  readonly vendorCreatedAt?: typeof Schema_Number.Type;
  readonly vendorUpdatedAt?: typeof Schema_Number.Type;
  readonly referenceUrls?: ReadonlyArray<typeof Schema_String.Type>;
};

export const ClusterMetadata = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        awsEcsMetadataDetails: AwsEcsMetadataDetails,
      }).annotate({ title: "awsEcsMetadataDetails" }),
      Struct({
        awsEksMetadataDetails: AwsEksMetadataDetails,
      }).annotate({ title: "awsEksMetadataDetails" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ClusterMetadata" }),
);

export type ClusterMetadata =
  | {
      readonly awsEcsMetadataDetails: AwsEcsMetadataDetails;
    }
  | {
      readonly awsEksMetadataDetails: AwsEksMetadataDetails;
    };

export const ResourceDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    awsEc2Instance: optionalKey(optionalRestJsonMember(AwsEc2InstanceDetails)),
    awsEcrContainerImage: optionalKey(
      optionalRestJsonMember(AwsEcrContainerImageDetails),
    ),
    awsLambdaFunction: optionalKey(
      optionalRestJsonMember(AwsLambdaFunctionDetails),
    ),
    codeRepository: optionalKey(optionalRestJsonMember(CodeRepositoryDetails)),
    machineImage: optionalKey(optionalRestJsonMember(MachineImageDetails)),
    vm: optionalKey(optionalRestJsonMember(Vm)),
    image: optionalKey(optionalRestJsonMember(Image)),
    serverlessFunction: optionalKey(optionalRestJsonMember(ServerlessFunction)),
  }).annotate({ identifier: "ResourceDetails" }),
);

export type ResourceDetails = {
  readonly awsEc2Instance?: AwsEc2InstanceDetails;
  readonly awsEcrContainerImage?: AwsEcrContainerImageDetails;
  readonly awsLambdaFunction?: AwsLambdaFunctionDetails;
  readonly codeRepository?: CodeRepositoryDetails;
  readonly machineImage?: MachineImageDetails;
  readonly vm?: Vm;
  readonly image?: Image;
  readonly serverlessFunction?: ServerlessFunction;
};

export const CreateCodeSecurityIntegrationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(60),
        schemaPattern_6,
      ),
      type: IntegrationType,
      details: optionalKey(optionalRestJsonMember(CreateIntegrationDetail)),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateCodeSecurityIntegrationRequest = {
  readonly name: typeof Schema_String.Type;
  readonly type: IntegrationType;
  readonly details?: CreateIntegrationDetail;
  readonly tags?: TagMap;
};

export const DisableResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accounts: Schema_Array(Account),
    failedAccounts: optionalKey(
      optionalRestJsonMember(
        Schema_Array(FailedAccount).check(isMinLength(0), isMaxLength(100)),
      ),
    ),
  }),
);

export type DisableResponseContent = {
  readonly accounts: ReadonlyArray<Account>;
  readonly failedAccounts?: ReadonlyArray<FailedAccount>;
};

export const EnableResponseContent = DisableResponseContent;

export type EnableResponseContent = {
  readonly accounts: ReadonlyArray<Account>;
  readonly failedAccounts?: ReadonlyArray<FailedAccount>;
};

export const AccountState = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    state: State,
    resourceState: ResourceState,
  }).annotate({ identifier: "AccountState" }),
);

export type AccountState = {
  readonly accountId: typeof Schema_String.Type;
  readonly state: State;
  readonly resourceState: ResourceState;
};

export const ListCisScansResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      scans: optionalKey(
        optionalRestJsonMember(Schema_Array(CisScan).check(isMaxLength(50))),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(1000000))),
      ),
    }),
);

export type ListCisScansResponseContent = {
  readonly scans?: ReadonlyArray<CisScan>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListCodeSecurityScanConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      configurations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(CodeSecurityScanConfigurationSummary),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(1000000))),
      ),
    }),
  );

export type ListCodeSecurityScanConfigurationsResponseContent = {
  readonly configurations?: ReadonlyArray<CodeSecurityScanConfigurationSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const CreateCodeSecurityScanConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(60),
        schemaPattern_6,
      ),
      level: ConfigurationLevel,
      configuration: CodeSecurityScanConfiguration,
      scopeSettings: optionalKey(optionalRestJsonMember(ScopeSettings)),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateCodeSecurityScanConfigurationRequest = {
  readonly name: typeof Schema_String.Type;
  readonly level: ConfigurationLevel;
  readonly configuration: CodeSecurityScanConfiguration;
  readonly scopeSettings?: ScopeSettings;
  readonly tags?: TagMap;
};

export const GetCodeSecurityScanConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      scanConfigurationArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(60),
            schemaPattern_6,
          ),
        ),
      ),
      configuration: optionalKey(
        optionalRestJsonMember(CodeSecurityScanConfiguration),
      ),
      level: optionalKey(optionalRestJsonMember(ConfigurationLevel)),
      scopeSettings: optionalKey(optionalRestJsonMember(ScopeSettings)),
      createdAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastUpdatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type GetCodeSecurityScanConfigurationResponseContent = {
  readonly scanConfigurationArn?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly configuration?: CodeSecurityScanConfiguration;
  readonly level?: ConfigurationLevel;
  readonly scopeSettings?: ScopeSettings;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly lastUpdatedAt?: typeof Schema_Number.Type;
  readonly tags?: TagMap;
};

export const UpdateCodeSecurityScanConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      scanConfigurationArn: Schema_String.check(schemaPattern_8),
      configuration: CodeSecurityScanConfiguration,
    }),
  );

export type UpdateCodeSecurityScanConfigurationRequest = {
  readonly scanConfigurationArn: typeof Schema_String.Type;
  readonly configuration: CodeSecurityScanConfiguration;
};

export const BatchGetFreeTrialInfoResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      accounts: Schema_Array(FreeTrialAccountInfo),
      failedAccounts: Schema_Array(FreeTrialInfoError),
    }),
  );

export type BatchGetFreeTrialInfoResponseContent = {
  readonly accounts: ReadonlyArray<FreeTrialAccountInfo>;
  readonly failedAccounts: ReadonlyArray<FreeTrialInfoError>;
};

export const CreateCisScanConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      scanName: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      securityLevel: CisSecurityLevel,
      schedule: Schedule,
      targets: CreateCisTargets,
      tags: optionalKey(optionalRestJsonMember(CisTagMap)),
    }),
  );

export type CreateCisScanConfigurationRequest = {
  readonly scanName: typeof Schema_String.Type;
  readonly securityLevel: CisSecurityLevel;
  readonly schedule: Schedule;
  readonly targets: CreateCisTargets;
  readonly tags?: CisTagMap;
};

export const UpdateCisScanConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      scanConfigurationArn: Schema_String.check(schemaPattern_5),
      scanName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
      securityLevel: optionalKey(optionalRestJsonMember(CisSecurityLevel)),
      schedule: optionalKey(optionalRestJsonMember(Schedule)),
      targets: optionalKey(optionalRestJsonMember(UpdateCisTargets)),
    }),
  );

export type UpdateCisScanConfigurationRequest = {
  readonly scanConfigurationArn: typeof Schema_String.Type;
  readonly scanName?: typeof Schema_String.Type;
  readonly securityLevel?: CisSecurityLevel;
  readonly schedule?: Schedule;
  readonly targets?: UpdateCisTargets;
};

export const CisScanConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scanConfigurationArn: Schema_String.check(schemaPattern_5),
    ownerId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_34)),
    ),
    scanName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    securityLevel: optionalKey(optionalRestJsonMember(CisSecurityLevel)),
    schedule: optionalKey(optionalRestJsonMember(Schedule)),
    targets: optionalKey(optionalRestJsonMember(CisTargets)),
    tags: optionalKey(optionalRestJsonMember(CisTagMap)),
  }).annotate({ identifier: "CisScanConfiguration" }),
);

export type CisScanConfiguration = {
  readonly scanConfigurationArn: typeof Schema_String.Type;
  readonly ownerId?: typeof Schema_String.Type;
  readonly scanName?: typeof Schema_String.Type;
  readonly securityLevel?: CisSecurityLevel;
  readonly schedule?: Schedule;
  readonly targets?: CisTargets;
  readonly tags?: CisTagMap;
};

export const AggregationRequest = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        accountAggregation: AccountAggregation,
      }).annotate({ title: "accountAggregation" }),
      Struct({
        amiAggregation: AmiAggregation,
      }).annotate({ title: "amiAggregation" }),
      Struct({
        awsEcrContainerAggregation: AwsEcrContainerAggregation,
      }).annotate({ title: "awsEcrContainerAggregation" }),
      Struct({
        ec2InstanceAggregation: Ec2InstanceAggregation,
      }).annotate({ title: "ec2InstanceAggregation" }),
      Struct({
        findingTypeAggregation: FindingTypeAggregation,
      }).annotate({ title: "findingTypeAggregation" }),
      Struct({
        imageLayerAggregation: ImageLayerAggregation,
      }).annotate({ title: "imageLayerAggregation" }),
      Struct({
        packageAggregation: PackageAggregation,
      }).annotate({ title: "packageAggregation" }),
      Struct({
        repositoryAggregation: RepositoryAggregation,
      }).annotate({ title: "repositoryAggregation" }),
      Struct({
        titleAggregation: TitleAggregation,
      }).annotate({ title: "titleAggregation" }),
      Struct({
        lambdaLayerAggregation: LambdaLayerAggregation,
      }).annotate({ title: "lambdaLayerAggregation" }),
      Struct({
        lambdaFunctionAggregation: LambdaFunctionAggregation,
      }).annotate({ title: "lambdaFunctionAggregation" }),
      Struct({
        codeRepositoryAggregation: CodeRepositoryAggregation,
      }).annotate({ title: "codeRepositoryAggregation" }),
      Struct({
        vmInstanceAggregation: VmInstanceAggregation,
      }).annotate({ title: "vmInstanceAggregation" }),
      Struct({
        containerImageAggregation: ContainerImageAggregation,
      }).annotate({ title: "containerImageAggregation" }),
      Struct({
        serverlessFunctionAggregation: ServerlessFunctionAggregation,
      }).annotate({ title: "serverlessFunctionAggregation" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AggregationRequest" }),
);

export type AggregationRequest =
  | {
      readonly accountAggregation: AccountAggregation;
    }
  | {
      readonly amiAggregation: AmiAggregation;
    }
  | {
      readonly awsEcrContainerAggregation: AwsEcrContainerAggregation;
    }
  | {
      readonly ec2InstanceAggregation: Ec2InstanceAggregation;
    }
  | {
      readonly findingTypeAggregation: FindingTypeAggregation;
    }
  | {
      readonly imageLayerAggregation: ImageLayerAggregation;
    }
  | {
      readonly packageAggregation: PackageAggregation;
    }
  | {
      readonly repositoryAggregation: RepositoryAggregation;
    }
  | {
      readonly titleAggregation: TitleAggregation;
    }
  | {
      readonly lambdaLayerAggregation: LambdaLayerAggregation;
    }
  | {
      readonly lambdaFunctionAggregation: LambdaFunctionAggregation;
    }
  | {
      readonly codeRepositoryAggregation: CodeRepositoryAggregation;
    }
  | {
      readonly vmInstanceAggregation: VmInstanceAggregation;
    }
  | {
      readonly containerImageAggregation: ContainerImageAggregation;
    }
  | {
      readonly serverlessFunctionAggregation: ServerlessFunctionAggregation;
    };

export const CreateSbomExportRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceFilterCriteria: optionalKey(
      optionalRestJsonMember(ResourceFilterCriteria),
    ),
    reportFormat: SbomReportFormat,
    s3Destination: Destination,
  }),
);

export type CreateSbomExportRequest = {
  readonly resourceFilterCriteria?: ResourceFilterCriteria;
  readonly reportFormat: SbomReportFormat;
  readonly s3Destination: Destination;
};

export const GetSbomExportResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      reportId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
      ),
      format: optionalKey(optionalRestJsonMember(SbomReportFormat)),
      status: optionalKey(optionalRestJsonMember(ExternalReportStatus)),
      errorCode: optionalKey(optionalRestJsonMember(ReportingErrorCode)),
      errorMessage: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMinLength(1))),
      ),
      s3Destination: optionalKey(optionalRestJsonMember(Destination)),
      filterCriteria: optionalKey(
        optionalRestJsonMember(ResourceFilterCriteria),
      ),
    }),
);

export type GetSbomExportResponseContent = {
  readonly reportId?: typeof Schema_String.Type;
  readonly format?: SbomReportFormat;
  readonly status?: ExternalReportStatus;
  readonly errorCode?: ReportingErrorCode;
  readonly errorMessage?: typeof Schema_String.Type;
  readonly s3Destination?: Destination;
  readonly filterCriteria?: ResourceFilterCriteria;
};

export const GetCisScanResultDetailsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      scanArn: Schema_String.check(schemaPattern_12),
      targetResourceId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(1024),
        schemaPattern_13,
      ),
      accountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      filterCriteria: optionalKey(
        optionalRestJsonMember(CisScanResultDetailsFilterCriteria),
      ),
      sortBy: optionalKey(
        optionalRestJsonMember(
          suspend(
            (): Codec<CisScanResultDetailsSortBy> => CisScanResultDetailsSortBy,
          ).annotate({ default: "CHECK_ID" }),
        ),
      ),
      sortOrder: optionalKey(optionalRestJsonMember(CisSortOrder)),
      nextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(1000000))),
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 300 }).check(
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
    }),
);

export type GetCisScanResultDetailsRequest = {
  readonly scanArn: typeof Schema_String.Type;
  readonly targetResourceId: typeof Schema_String.Type;
  readonly accountId: typeof Schema_String.Type;
  readonly filterCriteria?: CisScanResultDetailsFilterCriteria;
  readonly sortBy?: CisScanResultDetailsSortBy;
  readonly sortOrder?: CisSortOrder;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListCisScanResultsAggregatedByChecksRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      scanArn: Schema_String.check(schemaPattern_12),
      filterCriteria: optionalKey(
        optionalRestJsonMember(CisScanResultsAggregatedByChecksFilterCriteria),
      ),
      sortBy: optionalKey(
        optionalRestJsonMember(
          suspend(
            (): Codec<CisScanResultsAggregatedByChecksSortBy> =>
              CisScanResultsAggregatedByChecksSortBy,
          ).annotate({ default: "FAILED_COUNTS" }),
        ),
      ),
      sortOrder: optionalKey(optionalRestJsonMember(CisSortOrder)),
      nextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(1000000))),
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 100 }).check(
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

export type ListCisScanResultsAggregatedByChecksRequest = {
  readonly scanArn: typeof Schema_String.Type;
  readonly filterCriteria?: CisScanResultsAggregatedByChecksFilterCriteria;
  readonly sortBy?: CisScanResultsAggregatedByChecksSortBy;
  readonly sortOrder?: CisSortOrder;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const GetConfigurationResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ecrConfiguration: optionalKey(
        optionalRestJsonMember(EcrConfigurationState),
      ),
      ec2Configuration: optionalKey(
        optionalRestJsonMember(Ec2ConfigurationState),
      ),
      amiConfiguration: optionalKey(
        optionalRestJsonMember(AmiConfigurationState),
      ),
    }),
);

export type GetConfigurationResponseContent = {
  readonly ecrConfiguration?: EcrConfigurationState;
  readonly ec2Configuration?: Ec2ConfigurationState;
  readonly amiConfiguration?: AmiConfigurationState;
};

export const UpdateConfigurationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern,
        ),
      ),
    ),
    ecrConfiguration: optionalKey(optionalRestJsonMember(EcrConfiguration)),
    ec2Configuration: optionalKey(optionalRestJsonMember(Ec2Configuration)),
    amiConfiguration: optionalKey(optionalRestJsonMember(AmiConfiguration)),
    updateConfigurationInheritance: optionalKey(
      optionalRestJsonMember(UpdateConfigurationInheritance),
    ),
  }),
);

export type UpdateConfigurationRequest = {
  readonly accountId?: typeof Schema_String.Type;
  readonly ecrConfiguration?: EcrConfiguration;
  readonly ec2Configuration?: Ec2Configuration;
  readonly amiConfiguration?: AmiConfiguration;
  readonly updateConfigurationInheritance?: UpdateConfigurationInheritance;
};

export const ListCisScanConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      filterCriteria: optionalKey(
        optionalRestJsonMember(ListCisScanConfigurationsFilterCriteria),
      ),
      sortBy: optionalKey(
        optionalRestJsonMember(
          suspend(
            (): Codec<CisScanConfigurationsSortBy> =>
              CisScanConfigurationsSortBy,
          ).annotate({ default: "SCAN_NAME" }),
        ),
      ),
      sortOrder: optionalKey(optionalRestJsonMember(CisSortOrder)),
      nextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(1000000))),
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 100 }).check(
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

export type ListCisScanConfigurationsRequest = {
  readonly filterCriteria?: ListCisScanConfigurationsFilterCriteria;
  readonly sortBy?: CisScanConfigurationsSortBy;
  readonly sortOrder?: CisSortOrder;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListCisScanResultsAggregatedByTargetResourceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      scanArn: Schema_String.check(schemaPattern_12),
      filterCriteria: optionalKey(
        optionalRestJsonMember(
          CisScanResultsAggregatedByTargetResourceFilterCriteria,
        ),
      ),
      sortBy: optionalKey(
        optionalRestJsonMember(
          suspend(
            (): Codec<CisScanResultsAggregatedByTargetResourceSortBy> =>
              CisScanResultsAggregatedByTargetResourceSortBy,
          ).annotate({ default: "FAILED_COUNTS" }),
        ),
      ),
      sortOrder: optionalKey(optionalRestJsonMember(CisSortOrder)),
      nextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(1000000))),
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 100 }).check(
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

export type ListCisScanResultsAggregatedByTargetResourceRequest = {
  readonly scanArn: typeof Schema_String.Type;
  readonly filterCriteria?: CisScanResultsAggregatedByTargetResourceFilterCriteria;
  readonly sortBy?: CisScanResultsAggregatedByTargetResourceSortBy;
  readonly sortOrder?: CisSortOrder;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListCisScansRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    filterCriteria: optionalKey(
      optionalRestJsonMember(ListCisScansFilterCriteria),
    ),
    detailLevel: optionalKey(optionalRestJsonMember(ListCisScansDetailLevel)),
    sortBy: optionalKey(
      optionalRestJsonMember(
        suspend((): Codec<ListCisScansSortBy> => ListCisScansSortBy).annotate({
          default: "SCAN_START_DATE",
        }),
      ),
    ),
    sortOrder: optionalKey(optionalRestJsonMember(CisSortOrder)),
    nextToken: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(1000000))),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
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

export type ListCisScansRequest = {
  readonly filterCriteria?: ListCisScansFilterCriteria;
  readonly detailLevel?: ListCisScansDetailLevel;
  readonly sortBy?: ListCisScansSortBy;
  readonly sortOrder?: CisSortOrder;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListConnectorsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxResults: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(1024),
        ),
      ),
    ),
    filterCriteria: optionalKey(
      optionalRestJsonMember(ConnectorFilterCriteria),
    ),
  }),
);

export type ListConnectorsRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly filterCriteria?: ConnectorFilterCriteria;
};

export const ListCoverageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(200).annotate({
            expected: "a value less than or equal to 200",
          }),
        ),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(1000000))),
    ),
    filterCriteria: optionalKey(optionalRestJsonMember(CoverageFilterCriteria)),
  }),
);

export type ListCoverageRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly filterCriteria?: CoverageFilterCriteria;
};

export const ListCoverageStatisticsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      filterCriteria: optionalKey(
        optionalRestJsonMember(CoverageFilterCriteria),
      ),
      groupBy: optionalKey(optionalRestJsonMember(GroupKey)),
      nextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(1000000))),
      ),
    }),
);

export type ListCoverageStatisticsRequest = {
  readonly filterCriteria?: CoverageFilterCriteria;
  readonly groupBy?: GroupKey;
  readonly nextToken?: typeof Schema_String.Type;
};

export const CodeRepositoryMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    projectName: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
    integrationArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
    providerType: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
    providerTypeVisibility: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(300),
    ),
    lastScannedCommitId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(40), schemaPattern_50),
      ),
    ),
    scanConfiguration: optionalKey(
      optionalRestJsonMember(ProjectCodeSecurityScanConfiguration),
    ),
    onDemandScan: optionalKey(
      optionalRestJsonMember(CodeRepositoryOnDemandScan),
    ),
  }).annotate({ identifier: "CodeRepositoryMetadata" }),
);

export type CodeRepositoryMetadata = {
  readonly projectName: typeof Schema_String.Type;
  readonly integrationArn?: typeof Schema_String.Type;
  readonly providerType: typeof Schema_String.Type;
  readonly providerTypeVisibility: typeof Schema_String.Type;
  readonly lastScannedCommitId?: typeof Schema_String.Type;
  readonly scanConfiguration?: ProjectCodeSecurityScanConfiguration;
  readonly onDemandScan?: CodeRepositoryOnDemandScan;
};

export const ListFindingAggregationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      aggregationType: AggregationType,
      responses: optionalKey(
        optionalRestJsonMember(Schema_Array(AggregationResponse)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(1000000))),
      ),
    }),
  );

export type ListFindingAggregationsResponseContent = {
  readonly aggregationType: AggregationType;
  readonly responses?: ReadonlyArray<AggregationResponse>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListUsageTotalsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMinLength(1))),
      ),
      totals: optionalKey(optionalRestJsonMember(Schema_Array(UsageTotal))),
    }),
);

export type ListUsageTotalsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly totals?: ReadonlyArray<UsageTotal>;
};

export const UpdateCodeSecurityIntegrationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      integrationArn: Schema_String.check(schemaPattern_7),
      details: UpdateIntegrationDetails,
    }),
  );

export type UpdateCodeSecurityIntegrationRequest = {
  readonly integrationArn: typeof Schema_String.Type;
  readonly details: UpdateIntegrationDetails;
};

export const UpdateConnectorScanConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      awsConfigConnectorArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_19,
      ),
      scanConfiguration: ConnectorScanConfiguration,
    }),
  );

export type UpdateConnectorScanConfigurationRequest = {
  readonly awsConfigConnectorArn: typeof Schema_String.Type;
  readonly scanConfiguration: ConnectorScanConfiguration;
};

export const ConnectorScanConfigurationItem = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      awsConfigConnectorArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_19,
      ),
      connectorArns: Schema_Array(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_11,
        ),
      ),
      scanConfiguration: ConnectorScanConfiguration,
    }).annotate({ identifier: "ConnectorScanConfigurationItem" }),
);

export type ConnectorScanConfigurationItem = {
  readonly awsConfigConnectorArn: typeof Schema_String.Type;
  readonly connectorArns: ReadonlyArray<typeof Schema_String.Type>;
  readonly scanConfiguration: ConnectorScanConfiguration;
};

export const FilterCriteria = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    findingArn: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    awsAccountId: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    findingType: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    severity: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    firstObservedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Array(DateFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    lastObservedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Array(DateFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Array(DateFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    findingStatus: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    title: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    inspectorScore: optionalKey(
      optionalRestJsonMember(
        Schema_Array(NumberFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    resourceType: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    resourceId: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    resourceTags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(MapFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    ec2InstanceImageId: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    ec2InstanceVpcId: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    ec2InstanceSubnetId: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    ecrImagePushedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Array(DateFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    ecrImageArchitecture: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    ecrImageRegistry: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    ecrImageRepositoryName: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    ecrImageTags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    ecrImageHash: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    ecrImageLastInUseAt: optionalKey(
      optionalRestJsonMember(
        Schema_Array(DateFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    ecrImageInUseCount: optionalKey(
      optionalRestJsonMember(
        Schema_Array(NumberFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    portRange: optionalKey(
      optionalRestJsonMember(
        Schema_Array(PortRangeFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    networkProtocol: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    componentId: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    componentType: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    vulnerabilityId: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    vulnerabilitySource: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    vendorSeverity: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    vulnerablePackages: optionalKey(
      optionalRestJsonMember(
        Schema_Array(PackageFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    relatedVulnerabilities: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    fixAvailable: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    lambdaFunctionName: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    lambdaFunctionLayers: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    lambdaFunctionRuntime: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    lambdaFunctionLastModifiedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Array(DateFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    lambdaFunctionExecutionRoleArn: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    exploitAvailable: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    codeVulnerabilityDetectorName: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    codeVulnerabilityDetectorTags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    codeVulnerabilityFilePath: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    epssScore: optionalKey(
      optionalRestJsonMember(
        Schema_Array(NumberFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    codeRepositoryProjectName: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    codeRepositoryProviderType: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    machineImageId: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    machineImageName: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    machineImageOwnerAccountId: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    machineImagePlatform: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    cloudProvider: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    cloudProviderRegion: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    cloudProviderAccountId: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    cloudProviderOrgId: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    cloudVmImageReference: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    cloudVmNetworkId: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    cloudVmSubnetIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    cloudImageRepositoryName: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    cloudImageRegistry: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    cloudImageDigest: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    cloudImageTags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    cloudImagePushedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Array(DateFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    cloudImageArchitecture: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    cloudImageLastInUseAt: optionalKey(
      optionalRestJsonMember(
        Schema_Array(DateFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    cloudImageInUseCount: optionalKey(
      optionalRestJsonMember(
        Schema_Array(NumberFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    cloudServerlessFunctionName: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    cloudServerlessFunctionRuntime: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    cloudServerlessFunctionLastModifiedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Array(DateFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    cloudServerlessFunctionExecutionRole: optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "FilterCriteria" }),
);

export type FilterCriteria = {
  readonly findingArn?: ReadonlyArray<StringFilter>;
  readonly awsAccountId?: ReadonlyArray<StringFilter>;
  readonly findingType?: ReadonlyArray<StringFilter>;
  readonly severity?: ReadonlyArray<StringFilter>;
  readonly firstObservedAt?: ReadonlyArray<DateFilter>;
  readonly lastObservedAt?: ReadonlyArray<DateFilter>;
  readonly updatedAt?: ReadonlyArray<DateFilter>;
  readonly findingStatus?: ReadonlyArray<StringFilter>;
  readonly title?: ReadonlyArray<StringFilter>;
  readonly inspectorScore?: ReadonlyArray<NumberFilter>;
  readonly resourceType?: ReadonlyArray<StringFilter>;
  readonly resourceId?: ReadonlyArray<StringFilter>;
  readonly resourceTags?: ReadonlyArray<MapFilter>;
  readonly ec2InstanceImageId?: ReadonlyArray<StringFilter>;
  readonly ec2InstanceVpcId?: ReadonlyArray<StringFilter>;
  readonly ec2InstanceSubnetId?: ReadonlyArray<StringFilter>;
  readonly ecrImagePushedAt?: ReadonlyArray<DateFilter>;
  readonly ecrImageArchitecture?: ReadonlyArray<StringFilter>;
  readonly ecrImageRegistry?: ReadonlyArray<StringFilter>;
  readonly ecrImageRepositoryName?: ReadonlyArray<StringFilter>;
  readonly ecrImageTags?: ReadonlyArray<StringFilter>;
  readonly ecrImageHash?: ReadonlyArray<StringFilter>;
  readonly ecrImageLastInUseAt?: ReadonlyArray<DateFilter>;
  readonly ecrImageInUseCount?: ReadonlyArray<NumberFilter>;
  readonly portRange?: ReadonlyArray<PortRangeFilter>;
  readonly networkProtocol?: ReadonlyArray<StringFilter>;
  readonly componentId?: ReadonlyArray<StringFilter>;
  readonly componentType?: ReadonlyArray<StringFilter>;
  readonly vulnerabilityId?: ReadonlyArray<StringFilter>;
  readonly vulnerabilitySource?: ReadonlyArray<StringFilter>;
  readonly vendorSeverity?: ReadonlyArray<StringFilter>;
  readonly vulnerablePackages?: ReadonlyArray<PackageFilter>;
  readonly relatedVulnerabilities?: ReadonlyArray<StringFilter>;
  readonly fixAvailable?: ReadonlyArray<StringFilter>;
  readonly lambdaFunctionName?: ReadonlyArray<StringFilter>;
  readonly lambdaFunctionLayers?: ReadonlyArray<StringFilter>;
  readonly lambdaFunctionRuntime?: ReadonlyArray<StringFilter>;
  readonly lambdaFunctionLastModifiedAt?: ReadonlyArray<DateFilter>;
  readonly lambdaFunctionExecutionRoleArn?: ReadonlyArray<StringFilter>;
  readonly exploitAvailable?: ReadonlyArray<StringFilter>;
  readonly codeVulnerabilityDetectorName?: ReadonlyArray<StringFilter>;
  readonly codeVulnerabilityDetectorTags?: ReadonlyArray<StringFilter>;
  readonly codeVulnerabilityFilePath?: ReadonlyArray<StringFilter>;
  readonly epssScore?: ReadonlyArray<NumberFilter>;
  readonly codeRepositoryProjectName?: ReadonlyArray<StringFilter>;
  readonly codeRepositoryProviderType?: ReadonlyArray<StringFilter>;
  readonly machineImageId?: ReadonlyArray<StringFilter>;
  readonly machineImageName?: ReadonlyArray<StringFilter>;
  readonly machineImageOwnerAccountId?: ReadonlyArray<StringFilter>;
  readonly machineImagePlatform?: ReadonlyArray<StringFilter>;
  readonly cloudProvider?: ReadonlyArray<StringFilter>;
  readonly cloudProviderRegion?: ReadonlyArray<StringFilter>;
  readonly cloudProviderAccountId?: ReadonlyArray<StringFilter>;
  readonly cloudProviderOrgId?: ReadonlyArray<StringFilter>;
  readonly cloudVmImageReference?: ReadonlyArray<StringFilter>;
  readonly cloudVmNetworkId?: ReadonlyArray<StringFilter>;
  readonly cloudVmSubnetIds?: ReadonlyArray<StringFilter>;
  readonly cloudImageRepositoryName?: ReadonlyArray<StringFilter>;
  readonly cloudImageRegistry?: ReadonlyArray<StringFilter>;
  readonly cloudImageDigest?: ReadonlyArray<StringFilter>;
  readonly cloudImageTags?: ReadonlyArray<StringFilter>;
  readonly cloudImagePushedAt?: ReadonlyArray<DateFilter>;
  readonly cloudImageArchitecture?: ReadonlyArray<StringFilter>;
  readonly cloudImageLastInUseAt?: ReadonlyArray<DateFilter>;
  readonly cloudImageInUseCount?: ReadonlyArray<NumberFilter>;
  readonly cloudServerlessFunctionName?: ReadonlyArray<StringFilter>;
  readonly cloudServerlessFunctionRuntime?: ReadonlyArray<StringFilter>;
  readonly cloudServerlessFunctionLastModifiedAt?: ReadonlyArray<DateFilter>;
  readonly cloudServerlessFunctionExecutionRole?: ReadonlyArray<StringFilter>;
};

export const AzureProviderDetailCreate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    awsConfigConnectorArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_19,
    ),
    scopeConfiguration: AzureScopeConfigurationInput,
    azureRegions: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_36,
      ),
    ).check(isMinLength(1), isMaxLength(100)),
    autoInstallVMScanner: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: true })),
    ),
  }).annotate({ identifier: "AzureProviderDetailCreate" }),
);

export type AzureProviderDetailCreate = {
  readonly awsConfigConnectorArn: typeof Schema_String.Type;
  readonly scopeConfiguration: AzureScopeConfigurationInput;
  readonly azureRegions: ReadonlyArray<typeof Schema_String.Type>;
  readonly autoInstallVMScanner?: typeof Schema_Boolean.Type;
};

export const AzureProviderDetailUpdate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    azureRegions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_36,
          ),
        ).check(isMinLength(1), isMaxLength(100)),
      ),
    ),
    scopeConfiguration: optionalKey(
      optionalRestJsonMember(AzureScopeConfigurationInput),
    ),
    autoInstallVMScanner: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "AzureProviderDetailUpdate" }),
);

export type AzureProviderDetailUpdate = {
  readonly azureRegions?: ReadonlyArray<typeof Schema_String.Type>;
  readonly scopeConfiguration?: AzureScopeConfigurationInput;
  readonly autoInstallVMScanner?: typeof Schema_Boolean.Type;
};

export const GcpProviderDetailCreate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    awsConfigConnectorArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_19,
    ),
    scopeConfiguration: GcpScopeConfigurationInput,
    gcpRegions: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_37,
      ),
    ).check(isMinLength(1), isMaxLength(256)),
    autoInstallVMScanner: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: true })),
    ),
  }).annotate({ identifier: "GcpProviderDetailCreate" }),
);

export type GcpProviderDetailCreate = {
  readonly awsConfigConnectorArn: typeof Schema_String.Type;
  readonly scopeConfiguration: GcpScopeConfigurationInput;
  readonly gcpRegions: ReadonlyArray<typeof Schema_String.Type>;
  readonly autoInstallVMScanner?: typeof Schema_Boolean.Type;
};

export const GcpProviderDetailUpdate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    gcpRegions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_37,
          ),
        ).check(isMinLength(1), isMaxLength(256)),
      ),
    ),
    scopeConfiguration: optionalKey(
      optionalRestJsonMember(GcpScopeConfigurationInput),
    ),
    autoInstallVMScanner: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "GcpProviderDetailUpdate" }),
);

export type GcpProviderDetailUpdate = {
  readonly gcpRegions?: ReadonlyArray<typeof Schema_String.Type>;
  readonly scopeConfiguration?: GcpScopeConfigurationInput;
  readonly autoInstallVMScanner?: typeof Schema_Boolean.Type;
};

export const Connector = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    connectorArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_11,
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(50),
          schemaPattern_9,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(200),
          schemaPattern_10,
        ),
      ),
    ),
    provider: ConnectorCloudProvider,
    enablementStatus: optionalKey(optionalRestJsonMember(EnablementStatus)),
    enablementStatusReason: optionalKey(optionalRestJsonMember(Schema_String)),
    health: optionalKey(optionalRestJsonMember(ConnectorHealth)),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    azureRegions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_36,
          ),
        ).check(isMinLength(1), isMaxLength(100)),
      ),
    ),
    awsConfigConnectorArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_19,
        ),
      ),
    ),
    scopeConfiguration: optionalKey(
      optionalRestJsonMember(AzureScopeConfiguration),
    ),
    tags: optionalKey(optionalRestJsonMember(ConnectorTagMap)),
    autoInstallVMScanner: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    gcpRegions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_37,
          ),
        ).check(isMinLength(1), isMaxLength(256)),
      ),
    ),
    gcpScopeConfiguration: optionalKey(
      optionalRestJsonMember(GcpScopeConfiguration),
    ),
  }).annotate({ identifier: "Connector" }),
);

export type Connector = {
  readonly connectorArn: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly provider: ConnectorCloudProvider;
  readonly enablementStatus?: EnablementStatus;
  readonly enablementStatusReason?: typeof Schema_String.Type;
  readonly health?: ConnectorHealth;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly azureRegions?: ReadonlyArray<typeof Schema_String.Type>;
  readonly awsConfigConnectorArn?: typeof Schema_String.Type;
  readonly scopeConfiguration?: AzureScopeConfiguration;
  readonly tags?: ConnectorTagMap;
  readonly autoInstallVMScanner?: typeof Schema_Boolean.Type;
  readonly gcpRegions?: ReadonlyArray<typeof Schema_String.Type>;
  readonly gcpScopeConfiguration?: GcpScopeConfiguration;
};

export const ClusterDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    lastInUse: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    runningUnitCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    stoppedUnitCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    clusterMetadata: ClusterMetadata,
  }).annotate({ identifier: "ClusterDetails" }),
);

export type ClusterDetails = {
  readonly lastInUse: typeof Schema_Number.Type;
  readonly runningUnitCount?: typeof Schema_Number.Type;
  readonly stoppedUnitCount?: typeof Schema_Number.Type;
  readonly clusterMetadata: ClusterMetadata;
};

export const Resource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: ResourceType,
    id: Schema_String.check(isMinLength(1)),
    partition: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    region: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    details: optionalKey(optionalRestJsonMember(ResourceDetails)),
    provider: optionalKey(optionalRestJsonMember(Provider)),
    providerAccountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(6),
          isMaxCodePoints(36),
          schemaPattern_38,
        ),
      ),
    ),
    providerOrgId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(6),
          isMaxCodePoints(36),
          schemaPattern_39,
        ),
      ),
    ),
  }).annotate({ identifier: "Resource" }),
);

export type Resource = {
  readonly type: ResourceType;
  readonly id: typeof Schema_String.Type;
  readonly partition?: typeof Schema_String.Type;
  readonly region?: typeof Schema_String.Type;
  readonly tags?: TagMap;
  readonly details?: ResourceDetails;
  readonly provider?: Provider;
  readonly providerAccountId?: typeof Schema_String.Type;
  readonly providerOrgId?: typeof Schema_String.Type;
};

export const BatchGetAccountStatusResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      accounts: Schema_Array(AccountState).check(
        isMinLength(0),
        isMaxLength(100),
      ),
      failedAccounts: optionalKey(
        optionalRestJsonMember(
          Schema_Array(FailedAccount).check(isMinLength(0), isMaxLength(100)),
        ),
      ),
    }),
  );

export type BatchGetAccountStatusResponseContent = {
  readonly accounts: ReadonlyArray<AccountState>;
  readonly failedAccounts?: ReadonlyArray<FailedAccount>;
};

export const ListCisScanConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      scanConfigurations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(CisScanConfiguration).check(isMaxLength(100)),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(1000000))),
      ),
    }),
  );

export type ListCisScanConfigurationsResponseContent = {
  readonly scanConfigurations?: ReadonlyArray<CisScanConfiguration>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListFindingAggregationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      aggregationType: AggregationType,
      nextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(1000000))),
      ),
      maxResults: optionalKey(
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
      accountIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
      aggregationRequest: optionalKey(
        optionalRestJsonMember(AggregationRequest),
      ),
    }),
);

export type ListFindingAggregationsRequest = {
  readonly aggregationType: AggregationType;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly accountIds?: ReadonlyArray<StringFilter>;
  readonly aggregationRequest?: AggregationRequest;
};

export const ResourceScanMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ecrRepository: optionalKey(optionalRestJsonMember(EcrRepositoryMetadata)),
    ecrImage: optionalKey(optionalRestJsonMember(EcrContainerImageMetadata)),
    ec2: optionalKey(optionalRestJsonMember(Ec2Metadata)),
    lambdaFunction: optionalKey(optionalRestJsonMember(LambdaFunctionMetadata)),
    codeRepository: optionalKey(optionalRestJsonMember(CodeRepositoryMetadata)),
    vmInstance: optionalKey(optionalRestJsonMember(VmInstanceMetadata)),
    containerImage: optionalKey(optionalRestJsonMember(ContainerImageMetadata)),
    containerRepository: optionalKey(
      optionalRestJsonMember(ContainerRepositoryMetadata),
    ),
    containerRegistry: optionalKey(
      optionalRestJsonMember(ContainerRegistryMetadata),
    ),
    serverlessFunction: optionalKey(
      optionalRestJsonMember(ServerlessFunctionMetadata),
    ),
    machineImage: optionalKey(optionalRestJsonMember(MachineImageMetadata)),
  }).annotate({ identifier: "ResourceScanMetadata" }),
);

export type ResourceScanMetadata = {
  readonly ecrRepository?: EcrRepositoryMetadata;
  readonly ecrImage?: EcrContainerImageMetadata;
  readonly ec2?: Ec2Metadata;
  readonly lambdaFunction?: LambdaFunctionMetadata;
  readonly codeRepository?: CodeRepositoryMetadata;
  readonly vmInstance?: VmInstanceMetadata;
  readonly containerImage?: ContainerImageMetadata;
  readonly containerRepository?: ContainerRepositoryMetadata;
  readonly containerRegistry?: ContainerRegistryMetadata;
  readonly serverlessFunction?: ServerlessFunctionMetadata;
  readonly machineImage?: MachineImageMetadata;
};

export const ListConnectorScanConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      scanConfigurations: Schema_Array(ConnectorScanConfigurationItem),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(1024),
          ),
        ),
      ),
    }),
  );

export type ListConnectorScanConfigurationsResponseContent = {
  readonly scanConfigurations: ReadonlyArray<ConnectorScanConfigurationItem>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const CreateFilterRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    action: FilterAction,
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
    filterCriteria: FilterCriteria,
    name: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    reason: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
  }),
);

export type CreateFilterRequest = {
  readonly action: FilterAction;
  readonly description?: typeof Schema_String.Type;
  readonly filterCriteria: FilterCriteria;
  readonly name: typeof Schema_String.Type;
  readonly tags?: TagMap;
  readonly reason?: typeof Schema_String.Type;
};

export const CreateFindingsReportRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      filterCriteria: optionalKey(optionalRestJsonMember(FilterCriteria)),
      reportFormat: ReportFormat,
      s3Destination: Destination,
    }),
);

export type CreateFindingsReportRequest = {
  readonly filterCriteria?: FilterCriteria;
  readonly reportFormat: ReportFormat;
  readonly s3Destination: Destination;
};

export const GetFindingsReportStatusResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      reportId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
      ),
      status: optionalKey(optionalRestJsonMember(ExternalReportStatus)),
      errorCode: optionalKey(optionalRestJsonMember(ReportingErrorCode)),
      errorMessage: optionalKey(optionalRestJsonMember(Schema_String)),
      destination: optionalKey(optionalRestJsonMember(Destination)),
      filterCriteria: optionalKey(optionalRestJsonMember(FilterCriteria)),
    }),
  );

export type GetFindingsReportStatusResponseContent = {
  readonly reportId?: typeof Schema_String.Type;
  readonly status?: ExternalReportStatus;
  readonly errorCode?: ReportingErrorCode;
  readonly errorMessage?: typeof Schema_String.Type;
  readonly destination?: Destination;
  readonly filterCriteria?: FilterCriteria;
};

export const ListFindingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxResults: optionalKey(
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
    nextToken: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(1000000))),
    ),
    filterCriteria: optionalKey(optionalRestJsonMember(FilterCriteria)),
    sortCriteria: optionalKey(optionalRestJsonMember(SortCriteria)),
  }),
);

export type ListFindingsRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly filterCriteria?: FilterCriteria;
  readonly sortCriteria?: SortCriteria;
};

export const UpdateFilterRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    action: optionalKey(optionalRestJsonMember(FilterAction)),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
    filterCriteria: optionalKey(optionalRestJsonMember(FilterCriteria)),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    filterArn: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    reason: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
  }),
);

export type UpdateFilterRequest = {
  readonly action?: FilterAction;
  readonly description?: typeof Schema_String.Type;
  readonly filterCriteria?: FilterCriteria;
  readonly name?: typeof Schema_String.Type;
  readonly filterArn: typeof Schema_String.Type;
  readonly reason?: typeof Schema_String.Type;
};

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ownerId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(34),
      schemaPattern_35,
    ),
    name: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    criteria: FilterCriteria,
    action: FilterAction,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
    reason: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = {
  readonly arn: typeof Schema_String.Type;
  readonly ownerId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly criteria: FilterCriteria;
  readonly action: FilterAction;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
  readonly description?: typeof Schema_String.Type;
  readonly reason?: typeof Schema_String.Type;
  readonly tags?: TagMap;
};

export const ProviderDetailCreate = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        azure: AzureProviderDetailCreate,
      }).annotate({ title: "azure" }),
      Struct({
        gcp: GcpProviderDetailCreate,
      }).annotate({ title: "gcp" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ProviderDetailCreate" }),
);

export type ProviderDetailCreate =
  | {
      readonly azure: AzureProviderDetailCreate;
    }
  | {
      readonly gcp: GcpProviderDetailCreate;
    };

export const ProviderDetailUpdate = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        azure: AzureProviderDetailUpdate,
      }).annotate({ title: "azure" }),
      Struct({
        gcp: GcpProviderDetailUpdate,
      }).annotate({ title: "gcp" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ProviderDetailUpdate" }),
);

export type ProviderDetailUpdate =
  | {
      readonly azure: AzureProviderDetailUpdate;
    }
  | {
      readonly gcp: GcpProviderDetailUpdate;
    };

export const ListConnectorsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      items: Schema_Array(Connector),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(1024),
          ),
        ),
      ),
    }),
);

export type ListConnectorsResponseContent = {
  readonly items: ReadonlyArray<Connector>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ClusterInformation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_26,
    ),
    clusterDetails: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ClusterDetails).check(isMinLength(1), isMaxLength(100)),
      ),
    ),
  }).annotate({ identifier: "ClusterInformation" }),
);

export type ClusterInformation = {
  readonly clusterArn: typeof Schema_String.Type;
  readonly clusterDetails?: ReadonlyArray<ClusterDetails>;
};

export const Finding = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    findingArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern_2,
    ),
    awsAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    type: FindingType,
    description: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    title: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    remediation: Remediation,
    severity: Severity,
    firstObservedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastObservedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    status: FindingStatus,
    resources: Schema_Array(Resource).check(isMinLength(1), isMaxLength(10)),
    inspectorScore: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    inspectorScoreDetails: optionalKey(
      optionalRestJsonMember(InspectorScoreDetails),
    ),
    networkReachabilityDetails: optionalKey(
      optionalRestJsonMember(NetworkReachabilityDetails),
    ),
    packageVulnerabilityDetails: optionalKey(
      optionalRestJsonMember(PackageVulnerabilityDetails),
    ),
    fixAvailable: optionalKey(optionalRestJsonMember(FixAvailable)),
    exploitAvailable: optionalKey(optionalRestJsonMember(ExploitAvailable)),
    exploitabilityDetails: optionalKey(
      optionalRestJsonMember(ExploitabilityDetails),
    ),
    codeVulnerabilityDetails: optionalKey(
      optionalRestJsonMember(CodeVulnerabilityDetails),
    ),
    epss: optionalKey(optionalRestJsonMember(EpssDetails)),
  }).annotate({ identifier: "Finding" }),
);

export type Finding = {
  readonly findingArn: typeof Schema_String.Type;
  readonly awsAccountId: typeof Schema_String.Type;
  readonly type: FindingType;
  readonly description: typeof Schema_String.Type;
  readonly title?: typeof Schema_String.Type;
  readonly remediation: Remediation;
  readonly severity: Severity;
  readonly firstObservedAt: typeof Schema_Number.Type;
  readonly lastObservedAt: typeof Schema_Number.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
  readonly status: FindingStatus;
  readonly resources: ReadonlyArray<Resource>;
  readonly inspectorScore?: typeof Schema_Number.Type;
  readonly inspectorScoreDetails?: InspectorScoreDetails;
  readonly networkReachabilityDetails?: NetworkReachabilityDetails;
  readonly packageVulnerabilityDetails?: PackageVulnerabilityDetails;
  readonly fixAvailable?: FixAvailable;
  readonly exploitAvailable?: ExploitAvailable;
  readonly exploitabilityDetails?: ExploitabilityDetails;
  readonly codeVulnerabilityDetails?: CodeVulnerabilityDetails;
  readonly epss?: EpssDetails;
};

export const CoveredResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceType: CoverageResourceType,
    resourceId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(1024),
      schemaPattern_13,
    ),
    accountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern,
    ),
    scanType: ScanType,
    scanStatus: optionalKey(optionalRestJsonMember(ScanStatus)),
    resourceMetadata: optionalKey(optionalRestJsonMember(ResourceScanMetadata)),
    lastScannedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    scanMode: optionalKey(optionalRestJsonMember(ScanMode)),
    provider: optionalKey(optionalRestJsonMember(Provider)),
    providerAccountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(6),
          isMaxCodePoints(36),
          schemaPattern_38,
        ),
      ),
    ),
    providerOrgId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(6),
          isMaxCodePoints(36),
          schemaPattern_39,
        ),
      ),
    ),
    providerRegion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_40,
        ),
      ),
    ),
    providerPartition: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_41,
        ),
      ),
    ),
  }).annotate({ identifier: "CoveredResource" }),
);

export type CoveredResource = {
  readonly resourceType: CoverageResourceType;
  readonly resourceId: typeof Schema_String.Type;
  readonly accountId: typeof Schema_String.Type;
  readonly scanType: ScanType;
  readonly scanStatus?: ScanStatus;
  readonly resourceMetadata?: ResourceScanMetadata;
  readonly lastScannedAt?: typeof Schema_Number.Type;
  readonly scanMode?: ScanMode;
  readonly provider?: Provider;
  readonly providerAccountId?: typeof Schema_String.Type;
  readonly providerOrgId?: typeof Schema_String.Type;
  readonly providerRegion?: typeof Schema_String.Type;
  readonly providerPartition?: typeof Schema_String.Type;
};

export const ListFiltersResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    filters: Schema_Array(Filter),
    nextToken: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(1000000))),
    ),
  }),
);

export type ListFiltersResponseContent = {
  readonly filters: ReadonlyArray<Filter>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const CreateConnectorRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clientToken: optionalKey(optionalRestJsonMember(Schema_String)),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(50),
      schemaPattern_9,
    ),
    provider: ConnectorCloudProvider,
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(200),
          schemaPattern_10,
        ),
      ),
    ),
    providerDetail: ProviderDetailCreate,
    tags: optionalKey(optionalRestJsonMember(ConnectorTagMap)),
  }),
);

export type CreateConnectorRequest = {
  readonly clientToken?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly provider: ConnectorCloudProvider;
  readonly description?: typeof Schema_String.Type;
  readonly providerDetail: ProviderDetailCreate;
  readonly tags?: ConnectorTagMap;
};

export const UpdateConnectorRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    connectorArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_11,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(200),
          schemaPattern_10,
        ),
      ),
    ),
    providerDetail: optionalKey(optionalRestJsonMember(ProviderDetailUpdate)),
  }),
);

export type UpdateConnectorRequest = {
  readonly connectorArn: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly providerDetail?: ProviderDetailUpdate;
};

export const GetClustersForImageResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      cluster: Schema_Array(ClusterInformation).check(
        isMinLength(1),
        isMaxLength(100),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(3000)),
        ),
      ),
    }),
  );

export type GetClustersForImageResponseContent = {
  readonly cluster: ReadonlyArray<ClusterInformation>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListFindingsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(1000000))),
      ),
      findings: optionalKey(
        optionalRestJsonMember(Schema_Array(Finding).check(isMaxLength(25))),
      ),
    }),
);

export type ListFindingsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly findings?: ReadonlyArray<Finding>;
};

export const ListCoverageResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(1000000))),
      ),
      coveredResources: optionalKey(
        optionalRestJsonMember(Schema_Array(CoveredResource)),
      ),
    }),
);

export type ListCoverageResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly coveredResources?: ReadonlyArray<CoveredResource>;
};
