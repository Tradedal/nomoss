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
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[!-~]{1,128}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-]+:continuum:[a-z0-9-]+:[0-9]{12}:collectors\\/[a-z0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-]+:iam::[0-9]{12}:role\\/[a-zA-Z0-9_+=,.@/-]+$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-]+:continuum:[a-z0-9-]+:[0-9]{12}:environments\\/[a-z0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[!-~]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-]+:continuum:[a-z0-9-]+:[0-9]{12}:environments\\/[a-z0-9]+\\/code-findings\\/[a-z0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9 _.\\-]{0,254}$", "u"),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-]+:continuum:[a-z0-9-]+:[0-9]{12}:integrations\\/[a-z0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-]+:continuum:[a-z0-9-]+:[0-9]{12}:environments\\/[a-z0-9]+\\/code-issues\\/[a-z0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-]+:config:[a-z0-9-]+:[0-9]{12}:config(uration)?-recorder\\/[a-zA-Z0-9_/-]+$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-]+:continuum:[a-z0-9-]+:[0-9]{12}:[a-z-]+\\/[a-z0-9]+(\\/[a-z-]+\\/[a-z0-9]+)*$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9_-]+$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w+=,.@:\\/-]+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,127}$", "u"),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9]([a-zA-Z0-9\\-]*[a-zA-Z0-9])?$", "u"),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^https:\\/\\/\\S+$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[A-Za-z0-9][A-Za-z0-9._\\-]*(\\/[A-Za-z0-9][A-Za-z0-9._\\-]*)*$",
      "u",
    ),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-z0-9][a-z0-9.\\-]{1,61}[a-z0-9]$", "u"),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-f]{64}$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^P([0-9]+Y([0-9]+M)?([0-9]+D)?(T([0-9]+H([0-9]+M)?([0-9]+S)?|[0-9]+M([0-9]+S)?|[0-9]+S))?|[0-9]+M([0-9]+D)?(T([0-9]+H([0-9]+M)?([0-9]+S)?|[0-9]+M([0-9]+S)?|[0-9]+S))?|[0-9]+D(T([0-9]+H([0-9]+M)?([0-9]+S)?|[0-9]+M([0-9]+S)?|[0-9]+S))?|T([0-9]+H([0-9]+M)?([0-9]+S)?|[0-9]+M([0-9]+S)?|[0-9]+S))$",
      "u",
    ),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^https:\\/\\/", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.*\\/$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9_\\-\\.]+\\/[a-zA-Z0-9_\\-\\.]+$", "u"),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([a-zA-Z0-9]([a-zA-Z0-9\\-]{0,61}[a-zA-Z0-9])?\\.)+[a-zA-Z]{2,}$",
      "u",
    ),
  ),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-fA-F0-9]{40}$", "u")),
);

export const AssociateCollectorInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    environmentId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    collectorArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_3,
    ),
    collectorDataAccessRoleArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_4,
    ),
  }),
);

export type AssociateCollectorInput = typeof AssociateCollectorInput.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const CreateCodeFindingInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    environmentId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    ocsfDocument: Schema_Json.annotate({ expected: "JSON value" }),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_6,
        ),
      ),
    ),
  }),
);

export type CreateCodeFindingInput = typeof CreateCodeFindingInput.Type;

export const CreateCodeScanInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    environmentId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type CreateCodeScanInput = typeof CreateCodeScanInput.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_String,
      quotaCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      serviceCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const CreateIntegrationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      integrationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      integrationArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern_9,
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type CreateIntegrationResponseContent =
  typeof CreateIntegrationResponseContent.Type;

export const DeleteCollectorInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    collectorId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
  }),
);

export type DeleteCollectorInput = typeof DeleteCollectorInput.Type;

export const DeleteEnvironmentInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    environmentId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
  }),
);

export type DeleteEnvironmentInput = typeof DeleteEnvironmentInput.Type;

export const DeleteIntegrationInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    integrationId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
  }),
);

export type DeleteIntegrationInput = typeof DeleteIntegrationInput.Type;

export const DisassociateCollectorInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    environmentId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    collectorArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_3,
    ),
  }),
);

export type DisassociateCollectorInput = typeof DisassociateCollectorInput.Type;

export const GetCodeFindingInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    environmentId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    findingId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
  }),
);

export type GetCodeFindingInput = typeof GetCodeFindingInput.Type;

export const GetCodeIssueInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    environmentId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    issueId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
  }),
);

export type GetCodeIssueInput = typeof GetCodeIssueInput.Type;

export const GetCodeIssueArtifactInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    environmentId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    issueId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    artifactId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
  }),
);

export type GetCodeIssueArtifactInput = typeof GetCodeIssueArtifactInput.Type;

export const GetCodeScanInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    environmentId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    scanRunId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
  }),
);

export type GetCodeScanInput = typeof GetCodeScanInput.Type;

export const GetCollectorInput = DeleteCollectorInput;

export type GetCollectorInput = typeof GetCollectorInput.Type;

export const GetCollectorDataAccessAuthorizationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_12,
      ),
      collectorId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      environmentArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1011),
            schemaPattern_5,
          ),
        ),
      ),
    }),
  );

export type GetCollectorDataAccessAuthorizationInput =
  typeof GetCollectorDataAccessAuthorizationInput.Type;

export const GetEnvironmentInput = DeleteEnvironmentInput;

export type GetEnvironmentInput = typeof GetEnvironmentInput.Type;

export const GetIntegrationInput = DeleteIntegrationInput;

export type GetIntegrationInput = typeof GetIntegrationInput.Type;

export const GetResourcePolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_13,
    ),
  }),
);

export type GetResourcePolicyInput = typeof GetResourcePolicyInput.Type;

export const GetResourcePolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern_13,
      ),
      policy: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(131072),
      ),
      revisionId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
      ),
    }),
  );

export type GetResourcePolicyResponseContent =
  typeof GetResourcePolicyResponseContent.Type;

export const ListAssociatedCollectorsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      environmentId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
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

export type ListAssociatedCollectorsInput =
  typeof ListAssociatedCollectorsInput.Type;

export const ListAssociatedEnvironmentsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      collectorId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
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

export type ListAssociatedEnvironmentsInput =
  typeof ListAssociatedEnvironmentsInput.Type;

export const ListCodeFindingsInput = ListAssociatedCollectorsInput;

export type ListCodeFindingsInput = typeof ListCodeFindingsInput.Type;

export const ListCodeIssuesInput = ListAssociatedCollectorsInput;

export type ListCodeIssuesInput = typeof ListCodeIssuesInput.Type;

export const ListCodeScansInput = ListAssociatedCollectorsInput;

export type ListCodeScansInput = typeof ListCodeScansInput.Type;

export const ListCollectorsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Never),
);

export type ListCollectorsInput = typeof ListCollectorsInput.Type;

export const ListEnvironmentsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }),
);

export type ListEnvironmentsInput = typeof ListEnvironmentsInput.Type;

export const ListIntegrationsInput = ListEnvironmentsInput;

export type ListIntegrationsInput = typeof ListIntegrationsInput.Type;

export const PutResourcePolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_13,
    ),
    policy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(131072),
        ),
      ),
    ),
    expectedRevisionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
  }),
);

export type PutResourcePolicyInput = typeof PutResourcePolicyInput.Type;

export const PutResourcePolicyResponseContent =
  GetResourcePolicyResponseContent;

export type PutResourcePolicyResponseContent =
  typeof PutResourcePolicyResponseContent.Type;

export const AssociatedCollector = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    collectorId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    collectorArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_3,
    ),
  }).annotate({ identifier: "AssociatedCollector" }),
);

export type AssociatedCollector = typeof AssociatedCollector.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    path: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const FindingStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FindingStatus" }),
);

export type FindingStatus = typeof FindingStatus.Type;

export const CollectorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CollectorType" }),
);

export type CollectorType = typeof CollectorType.Type;

export const KubernetesClusterRoleConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      roleArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern_4,
      ),
      externalId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(1224),
            schemaPattern_15,
          ),
        ),
      ),
    }).annotate({ identifier: "KubernetesClusterRoleConfiguration" }),
  );

export type KubernetesClusterRoleConfiguration =
  typeof KubernetesClusterRoleConfiguration.Type;

export const CollectorStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CollectorStatus" }),
);

export type CollectorStatus = typeof CollectorStatus.Type;

export const EnvironmentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EnvironmentStatus" }),
);

export type EnvironmentStatus = typeof EnvironmentStatus.Type;

export const FindingType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FindingType" }),
);

export type FindingType = typeof FindingType.Type;

export const FindingSeverityId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FindingSeverityId" }),
);

export type FindingSeverityId = typeof FindingSeverityId.Type;

export const AffectedPackage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
    ),
    version: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    fixedInVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    packageManager: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
  }).annotate({ identifier: "AffectedPackage" }),
);

export type AffectedPackage = typeof AffectedPackage.Type;

export const FindingOcsfClass = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FindingOcsfClass" }),
);

export type FindingOcsfClass = typeof FindingOcsfClass.Type;

export const FindingResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    uid: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
    type: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
    region: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
  }).annotate({ identifier: "FindingResource" }),
);

export type FindingResource = typeof FindingResource.Type;

export const FindingDiscardReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FindingDiscardReason" }),
);

export type FindingDiscardReason = typeof FindingDiscardReason.Type;

export const IssueSeverity = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IssueSeverity" }),
);

export type IssueSeverity = typeof IssueSeverity.Type;

export const IssueStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IssueStatus" }),
);

export type IssueStatus = typeof IssueStatus.Type;

export const IssuePhase = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IssuePhase" }),
);

export type IssuePhase = typeof IssuePhase.Type;

export const IssueStatusReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IssueStatusReason" }),
);

export type IssueStatusReason = typeof IssueStatusReason.Type;

export const IssueEvidenceAvailability = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IssueEvidenceAvailability" }),
);

export type IssueEvidenceAvailability = typeof IssueEvidenceAvailability.Type;

export const IssueArtifactType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IssueArtifactType" }),
);

export type IssueArtifactType = typeof IssueArtifactType.Type;

export const IssueArtifactProducerSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      agent: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_16,
      ),
    }).annotate({ identifier: "IssueArtifactProducerSummary" }),
);

export type IssueArtifactProducerSummary =
  typeof IssueArtifactProducerSummary.Type;

export const IntegrationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IntegrationType" }),
);

export type IntegrationType = typeof IntegrationType.Type;

export const IntegrationAuthorizationProviderType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "IntegrationAuthorizationProviderType",
    }),
  );

export type IntegrationAuthorizationProviderType =
  typeof IntegrationAuthorizationProviderType.Type;

export const OAuthCodeChallengeMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OAuthCodeChallengeMethod" }),
);

export type OAuthCodeChallengeMethod = typeof OAuthCodeChallengeMethod.Type;

export const ScanStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScanStatus" }),
);

export type ScanStatus = typeof ScanStatus.Type;

export const ScanOrigin = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScanOrigin" }),
);

export type ScanOrigin = typeof ScanOrigin.Type;

export const ScanFailureStage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScanFailureStage" }),
);

export type ScanFailureStage = typeof ScanFailureStage.Type;

export const S3Configuration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucket: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
      schemaPattern_20,
    ),
    roleArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_4,
    ),
    externalId: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(1224),
      schemaPattern_15,
    ),
  }).annotate({ identifier: "S3Configuration" }),
);

export type S3Configuration = typeof S3Configuration.Type;

export const FindingVerdict = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FindingVerdict" }),
);

export type FindingVerdict = typeof FindingVerdict.Type;

export const FindingBlockingReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FindingBlockingReason" }),
);

export type FindingBlockingReason = typeof FindingBlockingReason.Type;

export const FindingSeverityAdjustment = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FindingSeverityAdjustment" }),
);

export type FindingSeverityAdjustment = typeof FindingSeverityAdjustment.Type;

export const FindingEvidence = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    file: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    line: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    snippet: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(32768),
        ),
      ),
    ),
  }).annotate({ identifier: "FindingEvidence" }),
);

export type FindingEvidence = typeof FindingEvidence.Type;

export const FindingLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    filePath: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    startLine: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    endLine: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "FindingLocation" }),
);

export type FindingLocation = typeof FindingLocation.Type;

export const FindingComplianceCheck = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    uid: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(65536),
        ),
      ),
    ),
  }).annotate({ identifier: "FindingComplianceCheck" }),
);

export type FindingComplianceCheck = typeof FindingComplianceCheck.Type;

export const IssuePatchDeliveryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IssuePatchDeliveryStatus" }),
);

export type IssuePatchDeliveryStatus = typeof IssuePatchDeliveryStatus.Type;

export const DeliveryReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeliveryReason" }),
);

export type DeliveryReason = typeof DeliveryReason.Type;

export const GitHubDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    organizationName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(39),
          schemaPattern_17,
        ),
      ),
    ),
  }).annotate({ identifier: "GitHubDetails" }),
);

export type GitHubDetails = typeof GitHubDetails.Type;

export const S3Details = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucket: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
      schemaPattern_20,
    ),
    roleArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_4,
    ),
  }).annotate({ identifier: "S3Details" }),
);

export type S3Details = typeof S3Details.Type;

export const RemoveKubernetesClusterRole = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Schema_Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "RemoveKubernetesClusterRole" }),
);

export type RemoveKubernetesClusterRole =
  typeof RemoveKubernetesClusterRole.Type;

export const UpdateS3Configuration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    roleArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_4,
    ),
    externalId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(1224),
          schemaPattern_15,
        ),
      ),
    ),
  }).annotate({ identifier: "UpdateS3Configuration" }),
);

export type UpdateS3Configuration = typeof UpdateS3Configuration.Type;

export const GitHubAuthorizationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      authorizationCode: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
      ),
      state: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
      ),
      redirectUrl: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(9),
            Schema_isMaxCodePoints(2083),
            schemaPattern_24,
          ),
        ),
      ),
    }).annotate({ identifier: "GitHubAuthorizationConfiguration" }),
  );

export type GitHubAuthorizationConfiguration =
  typeof GitHubAuthorizationConfiguration.Type;

export const GitLabTargetType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GitLabTargetType" }),
);

export type GitLabTargetType = typeof GitLabTargetType.Type;

export const ExploitabilityVerdict = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExploitabilityVerdict" }),
);

export type ExploitabilityVerdict = typeof ExploitabilityVerdict.Type;

export const ValidationTerminalStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationTerminalStatus" }),
);

export type ValidationTerminalStatus = typeof ValidationTerminalStatus.Type;

export const PatchFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PatchFormat" }),
);

export type PatchFormat = typeof PatchFormat.Type;

export const CollectorDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    collectorDataAccessRoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
          schemaPattern_4,
        ),
      ),
    ),
  }).annotate({ identifier: "CollectorDetails" }),
);

export type CollectorDetails = typeof CollectorDetails.Type;

export const GitLabTokenRotation = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GitLabTokenRotation" }),
);

export type GitLabTokenRotation = typeof GitLabTokenRotation.Type;

export const EnvironmentS3IntegrationSource = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      integrationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      codePrefix: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern_25,
          ),
        ),
      ),
      contextPrefix: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern_25,
          ),
        ),
      ),
    }).annotate({ identifier: "EnvironmentS3IntegrationSource" }),
);

export type EnvironmentS3IntegrationSource =
  typeof EnvironmentS3IntegrationSource.Type;

export const EnvironmentRepositorySource = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      integrationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      repository: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_26,
      ),
      defaultBranch: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
    }).annotate({ identifier: "EnvironmentRepositorySource" }),
);

export type EnvironmentRepositorySource =
  typeof EnvironmentRepositorySource.Type;

export const EnvironmentNetworkConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      allowedDomains: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(253),
              schemaPattern_27,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
        ),
      ),
    }).annotate({ identifier: "EnvironmentNetworkConfiguration" }),
);

export type EnvironmentNetworkConfiguration =
  typeof EnvironmentNetworkConfiguration.Type;

export const PatchCreationPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PatchCreationPolicy" }),
);

export type PatchCreationPolicy = typeof PatchCreationPolicy.Type;

export const FlowVerdictValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FlowVerdictValue" }),
);

export type FlowVerdictValue = typeof FlowVerdictValue.Type;

export const ArtifactHttpMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ArtifactHttpMethod" }),
);

export type ArtifactHttpMethod = typeof ArtifactHttpMethod.Type;

export const ArtifactHeaders = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(8192)),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(1024)),
    ).annotate({
      identifier: "ArtifactHeaders",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ArtifactHeaders = typeof ArtifactHeaders.Type;

export const ExploitEffect = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExploitEffect" }),
);

export type ExploitEffect = typeof ExploitEffect.Type;

export const ValidationProofOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    consoleOutput: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(131072),
    ),
  }).annotate({ identifier: "ValidationProofOutput" }),
);

export type ValidationProofOutput = typeof ValidationProofOutput.Type;

export const ReasoningStep = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    step: Schema_Number.check(Schema_isFinite()),
    claim: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(8192),
    ),
    source: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    confidence: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ReasoningStep" }),
);

export type ReasoningStep = typeof ReasoningStep.Type;

export const SignalDimension = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SignalDimension" }),
);

export type SignalDimension = typeof SignalDimension.Type;

export const SignalStrength = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SignalStrength" }),
);

export type SignalStrength = typeof SignalStrength.Type;

export const SignalConfidenceReasoning = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    summary: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(8192),
    ),
    factors: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
      ),
    ),
  }).annotate({ identifier: "SignalConfidenceReasoning" }),
);

export type SignalConfidenceReasoning = typeof SignalConfidenceReasoning.Type;

export const DeliveryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeliveryStatus" }),
);

export type DeliveryStatus = typeof DeliveryStatus.Type;

export const ValidationProofMaterial = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    content: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(131072),
    ),
  }).annotate({ identifier: "ValidationProofMaterial" }),
);

export type ValidationProofMaterial = typeof ValidationProofMaterial.Type;

export const SignalBand = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SignalBand" }),
);

export type SignalBand = typeof SignalBand.Type;

export const ValidationConfidenceTier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationConfidenceTier" }),
);

export type ValidationConfidenceTier = typeof ValidationConfidenceTier.Type;

export const S3Target = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucket: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
      schemaPattern_20,
    ),
    key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    version: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }).annotate({ identifier: "S3Target" }),
);

export type S3Target = typeof S3Target.Type;

export const GitHubTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    owner: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    repository: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    pullRequestNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    headSha: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(40),
          Schema_isMaxCodePoints(40),
          schemaPattern_28,
        ),
      ),
    ),
  }).annotate({ identifier: "GitHubTarget" }),
);

export type GitHubTarget = typeof GitHubTarget.Type;

export const SignalBasis = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SignalBasis" }),
);

export type SignalBasis = typeof SignalBasis.Type;

export const SignalAccessLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SignalAccessLevel" }),
);

export type SignalAccessLevel = typeof SignalAccessLevel.Type;

export const SignalAttackerGains = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SignalAttackerGains" }),
);

export type SignalAttackerGains = typeof SignalAttackerGains.Type;

export const SignalBlastRadius = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SignalBlastRadius" }),
);

export type SignalBlastRadius = typeof SignalBlastRadius.Type;

export const SignalTargetValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SignalTargetValue" }),
);

export type SignalTargetValue = typeof SignalTargetValue.Type;

export const AssociateCollectorResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      environmentId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      environmentArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern_5,
      ),
      associatedCollector: AssociatedCollector,
    }),
  );

export type AssociateCollectorResponseContent =
  typeof AssociateCollectorResponseContent.Type;

export const ListAssociatedCollectorsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      associatedCollectors: Schema_Array(AssociatedCollector).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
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

export type ListAssociatedCollectorsResponseContent =
  typeof ListAssociatedCollectorsResponseContent.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    fieldList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const CreateCodeFindingResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      findingId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      findingArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern_7,
      ),
      title: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
      ),
      status: FindingStatus,
      createdAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type CreateCodeFindingResponseContent =
  typeof CreateCodeFindingResponseContent.Type;

export const CreateCollectorInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_optionalKey(optionalRestJsonMember(CollectorType)),
    k8ClusterRole: Schema_optionalKey(
      optionalRestJsonMember(KubernetesClusterRoleConfiguration),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type CreateCollectorInput = typeof CreateCollectorInput.Type;

export const CreateCollectorResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      collectorId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      collectorArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern_3,
      ),
      type: CollectorType,
      status: CollectorStatus,
      createdAt: Schema_String.annotate({ format: "date-time" }),
    }),
);

export type CreateCollectorResponseContent =
  typeof CreateCollectorResponseContent.Type;

export const GetCollectorResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      collectorId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      collectorArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern_3,
      ),
      type: CollectorType,
      status: CollectorStatus,
      configRecorderArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1011),
            schemaPattern_11,
          ),
        ),
      ),
      k8ClusterRole: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1011),
            schemaPattern_4,
          ),
        ),
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
    }),
);

export type GetCollectorResponseContent =
  typeof GetCollectorResponseContent.Type;

export const UpdateCollectorResponseContent = GetCollectorResponseContent;

export type UpdateCollectorResponseContent =
  typeof UpdateCollectorResponseContent.Type;

export const CollectorSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    collectorId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    collectorArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_3,
    ),
    type: CollectorType,
    status: CollectorStatus,
    createdAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "CollectorSummary" }),
);

export type CollectorSummary = typeof CollectorSummary.Type;

export const CreateEnvironmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      environmentId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      environmentArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern_5,
      ),
      status: EnvironmentStatus,
      createdAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type CreateEnvironmentResponseContent =
  typeof CreateEnvironmentResponseContent.Type;

export const AssociatedEnvironment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    environmentId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    environmentArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_5,
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_8,
    ),
    status: EnvironmentStatus,
    createdAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "AssociatedEnvironment" }),
);

export type AssociatedEnvironment = typeof AssociatedEnvironment.Type;

export const EnvironmentListEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    environmentId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    environmentArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_5,
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_8,
    ),
    status: EnvironmentStatus,
    createdAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "EnvironmentListEntry" }),
);

export type EnvironmentListEntry = typeof EnvironmentListEntry.Type;

export const FindingSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    findingId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    findingArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_7,
    ),
    environmentId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    source: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    sourceFindingId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    reportedAt: Schema_String.annotate({ format: "date-time" }),
    status: FindingStatus,
    statusUpdatedAt: Schema_String.annotate({ format: "date-time" }),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    scanRunId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    statusMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    discardReason: Schema_optionalKey(
      optionalRestJsonMember(FindingDiscardReason),
    ),
    discardReasoning: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    duplicateOfIssueId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    createdIssueId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    completedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    type: FindingType,
    title: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
    severity: FindingSeverityId,
    category: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
    filePath: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
  }).annotate({ identifier: "FindingSummary" }),
);

export type FindingSummary = typeof FindingSummary.Type;

export const IssueSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    issueId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    issueArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_10,
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    severity: Schema_optionalKey(optionalRestJsonMember(IssueSeverity)),
    confidence: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    status: IssueStatus,
    phase: Schema_optionalKey(optionalRestJsonMember(IssuePhase)),
    statusReason: Schema_optionalKey(optionalRestJsonMember(IssueStatusReason)),
    statusMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    statusUpdatedAt: Schema_String.annotate({ format: "date-time" }),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "IssueSummary" }),
);

export type IssueSummary = typeof IssueSummary.Type;

export const ListCodeIssueArtifactsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      environmentId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      issueId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      artifactType: Schema_optionalKey(
        optionalRestJsonMember(IssueArtifactType),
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

export type ListCodeIssueArtifactsInput =
  typeof ListCodeIssueArtifactsInput.Type;

export const IssueArtifactItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    artifactId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    artifactType: IssueArtifactType,
    mediaType: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(255),
    ),
    producer: IssueArtifactProducerSummary,
    contentSizeBytes: Schema_Number.check(Schema_isFinite()),
    createdAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "IssueArtifactItem" }),
);

export type IssueArtifactItem = typeof IssueArtifactItem.Type;

export const StartIntegrationAuthorizationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      providerType: IntegrationAuthorizationProviderType,
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
    }),
  );

export type StartIntegrationAuthorizationInput =
  typeof StartIntegrationAuthorizationInput.Type;

export const StartIntegrationAuthorizationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      state: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
      ),
      codeChallenge: Schema_String.check(
        Schema_isMinCodePoints(43),
        Schema_isMaxCodePoints(128),
        schemaPattern_14,
      ),
      codeChallengeMethod: OAuthCodeChallengeMethod,
      expiresAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type StartIntegrationAuthorizationResponseContent =
  typeof StartIntegrationAuthorizationResponseContent.Type;

export const CodeScanSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scanRunId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    status: ScanStatus,
    origin: ScanOrigin,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    completedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    failureMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    failureStage: Schema_optionalKey(optionalRestJsonMember(ScanFailureStage)),
  }).annotate({ identifier: "CodeScanSummary" }),
);

export type CodeScanSummary = typeof CodeScanSummary.Type;

export const CodeScanData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scanRunId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    status: ScanStatus,
    origin: ScanOrigin,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    completedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    failureMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    failureStage: Schema_optionalKey(optionalRestJsonMember(ScanFailureStage)),
  }).annotate({ identifier: "CodeScanData" }),
);

export type CodeScanData = typeof CodeScanData.Type;

export const FindingValidation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    verdict: FindingVerdict,
    blockingReason: Schema_optionalKey(
      optionalRestJsonMember(FindingBlockingReason),
    ),
    confidence: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    rationale: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(65536),
        ),
      ),
    ),
    severityAdjustment: Schema_optionalKey(
      optionalRestJsonMember(FindingSeverityAdjustment),
    ),
    mitigatingControls: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(8192),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(256)),
      ),
    ),
    preconditions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(8192),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(256)),
      ),
    ),
    evidence: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(FindingEvidence).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(64),
        ),
      ),
    ),
  }).annotate({ identifier: "FindingValidation" }),
);

export type FindingValidation = typeof FindingValidation.Type;

export const FindingVulnerability = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    title: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(65536),
        ),
      ),
    ),
    cweId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    cweCaption: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
    additionalCweIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(64)),
      ),
    ),
    cveId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    cvssBaseScore: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    fixCoverage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
    fixCoverageId: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    locations: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(FindingLocation).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(64),
        ),
      ),
    ),
    remediation: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(65536),
        ),
      ),
    ),
    remediationReferences: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(8192),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(256)),
      ),
    ),
    code: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(32768),
        ),
      ),
    ),
    details: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(65536),
        ),
      ),
    ),
    affectedPackages: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AffectedPackage).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(256),
        ),
      ),
    ),
  }).annotate({ identifier: "FindingVulnerability" }),
);

export type FindingVulnerability = typeof FindingVulnerability.Type;

export const FindingPosture = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    application: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
    applicationUid: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
    applicationVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
    control: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(65536),
        ),
      ),
    ),
    standards: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(8192),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(256)),
      ),
    ),
    requirements: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(8192),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(256)),
      ),
    ),
    checks: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(FindingComplianceCheck).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(256),
        ),
      ),
    ),
    status: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
    statusId: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    remediation: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(65536),
        ),
      ),
    ),
    remediationReferences: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(8192),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(256)),
      ),
    ),
  }).annotate({ identifier: "FindingPosture" }),
);

export type FindingPosture = typeof FindingPosture.Type;

export const IssuePatchDelivery = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: IssuePatchDeliveryStatus,
    patchCount: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    succeededCount: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    failedCount: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    failureReasons: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(DeliveryReason).check(
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "IssuePatchDelivery" }),
);

export type IssuePatchDelivery = typeof IssuePatchDelivery.Type;

export const KubernetesClusterRoleUpdate = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          set: KubernetesClusterRoleConfiguration,
        }).annotate({ title: "set" }),
        Schema_Struct({
          remove: RemoveKubernetesClusterRole,
        }).annotate({ title: "remove" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "KubernetesClusterRoleUpdate" }),
);

export type KubernetesClusterRoleUpdate =
  typeof KubernetesClusterRoleUpdate.Type;

export const UpdateProviderConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          s3: UpdateS3Configuration,
        }).annotate({ title: "s3" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "UpdateProviderConfiguration" }),
);

export type UpdateProviderConfiguration =
  typeof UpdateProviderConfiguration.Type;

export const GitHubConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    authorization: GitHubAuthorizationConfiguration,
    organizationName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(39),
          schemaPattern_17,
        ),
      ),
    ),
  }).annotate({ identifier: "GitHubConfiguration" }),
);

export type GitHubConfiguration = typeof GitHubConfiguration.Type;

export const GitLabConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instanceUrl: Schema_String.check(
      Schema_isMinCodePoints(9),
      Schema_isMaxCodePoints(2083),
      schemaPattern_18,
    ),
    targetType: GitLabTargetType,
    targetPath: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_19,
    ),
    accessToken: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
    ),
  }).annotate({ identifier: "GitLabConfiguration" }),
);

export type GitLabConfiguration = typeof GitLabConfiguration.Type;

export const RemediationProposalBody = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    patch: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(5242880),
    ),
    format: Schema_optionalKey(optionalRestJsonMember(PatchFormat)),
    filename: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    patchSha256: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(64),
          Schema_isMaxCodePoints(64),
          schemaPattern_21,
        ),
      ),
    ),
  }).annotate({ identifier: "RemediationProposalBody" }),
);

export type RemediationProposalBody = typeof RemediationProposalBody.Type;

export const GitLabDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instanceUrl: Schema_String.check(
      Schema_isMinCodePoints(9),
      Schema_isMaxCodePoints(2083),
      schemaPattern_18,
    ),
    targetType: GitLabTargetType,
    targetPath: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_19,
    ),
    tokenRotation: GitLabTokenRotation,
    expiresAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "GitLabDetails" }),
);

export type GitLabDetails = typeof GitLabDetails.Type;

export const EnvironmentSourceConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      s3Sources: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(EnvironmentS3IntegrationSource).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(1),
          ),
        ),
      ),
      repositorySources: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(EnvironmentRepositorySource).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(100),
          ),
        ),
      ),
    }).annotate({ identifier: "EnvironmentSourceConfiguration" }),
);

export type EnvironmentSourceConfiguration =
  typeof EnvironmentSourceConfiguration.Type;

export const EnvironmentConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    network: Schema_optionalKey(
      optionalRestJsonMember(EnvironmentNetworkConfiguration),
    ),
    scanFrequency: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(64),
          schemaPattern_23,
        ),
      ),
    ),
    patchCreationPolicy: Schema_optionalKey(
      optionalRestJsonMember(PatchCreationPolicy),
    ),
  }).annotate({ identifier: "EnvironmentConfiguration" }),
);

export type EnvironmentConfiguration = typeof EnvironmentConfiguration.Type;

export const FlowVerdict = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    flowId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    verdict: FlowVerdictValue,
    confidence: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    evidence: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
      ),
    ),
  }).annotate({ identifier: "FlowVerdict" }),
);

export type FlowVerdict = typeof FlowVerdict.Type;

export const ValidationExploitArtifact = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    payload: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(8192),
    ),
    targetUrl: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    httpMethod: ArtifactHttpMethod,
    headers: Schema_optionalKey(optionalRestJsonMember(ArtifactHeaders)),
    responseStatus: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    responseSnippet: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(16384),
        ),
      ),
    ),
    effect: ExploitEffect,
  }).annotate({ identifier: "ValidationExploitArtifact" }),
);

export type ValidationExploitArtifact = typeof ValidationExploitArtifact.Type;

export const ValidationSourceAnalysis = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    summary: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(16384),
    ),
    inferredEffect: Schema_optionalKey(optionalRestJsonMember(ExploitEffect)),
  }).annotate({ identifier: "ValidationSourceAnalysis" }),
);

export type ValidationSourceAnalysis = typeof ValidationSourceAnalysis.Type;

export const ValidationProofCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    proofCode: Schema_Array(ValidationProofMaterial).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(64),
    ),
  }).annotate({ identifier: "ValidationProofCode" }),
);

export type ValidationProofCode = typeof ValidationProofCode.Type;

export const SignalComputation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    likelihoodBand: Schema_optionalKey(optionalRestJsonMember(SignalBand)),
    impactBand: Schema_optionalKey(optionalRestJsonMember(SignalBand)),
    barriers: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "SignalComputation" }),
);

export type SignalComputation = typeof SignalComputation.Type;

export const SignalExploitability = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    verdict: Schema_optionalKey(optionalRestJsonMember(ExploitabilityVerdict)),
    reachedCrownJewels: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    highestLayerReached: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    confidenceTier: Schema_optionalKey(
      optionalRestJsonMember(ValidationConfidenceTier),
    ),
    scriptable: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    sourceValidationArtifactId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "SignalExploitability" }),
);

export type SignalExploitability = typeof SignalExploitability.Type;

export const DestinationTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        s3: S3Target,
      }).annotate({ title: "s3" }),
      Schema_Struct({
        github: GitHubTarget,
      }).annotate({ title: "github" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "DestinationTarget" }),
);

export type DestinationTarget = typeof DestinationTarget.Type;

export const SignalPrecondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    value: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    basis: Schema_optionalKey(optionalRestJsonMember(SignalBasis)),
    reason: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8192),
        ),
      ),
    ),
    missingInfo: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8192),
        ),
      ),
    ),
  }).annotate({ identifier: "SignalPrecondition" }),
);

export type SignalPrecondition = typeof SignalPrecondition.Type;

export const SignalAccessPrecondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    value: Schema_optionalKey(optionalRestJsonMember(SignalAccessLevel)),
    basis: Schema_optionalKey(optionalRestJsonMember(SignalBasis)),
    reason: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8192),
        ),
      ),
    ),
    missingInfo: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8192),
        ),
      ),
    ),
  }).annotate({ identifier: "SignalAccessPrecondition" }),
);

export type SignalAccessPrecondition = typeof SignalAccessPrecondition.Type;

export const SignalAttackerGainsDimension = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      value: Schema_optionalKey(optionalRestJsonMember(SignalAttackerGains)),
      basis: Schema_optionalKey(optionalRestJsonMember(SignalBasis)),
      reason: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(8192),
          ),
        ),
      ),
      missingInfo: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(8192),
          ),
        ),
      ),
    }).annotate({ identifier: "SignalAttackerGainsDimension" }),
);

export type SignalAttackerGainsDimension =
  typeof SignalAttackerGainsDimension.Type;

export const SignalBlastRadiusDimension = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    value: Schema_optionalKey(optionalRestJsonMember(SignalBlastRadius)),
    basis: Schema_optionalKey(optionalRestJsonMember(SignalBasis)),
    reason: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8192),
        ),
      ),
    ),
    missingInfo: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8192),
        ),
      ),
    ),
  }).annotate({ identifier: "SignalBlastRadiusDimension" }),
);

export type SignalBlastRadiusDimension = typeof SignalBlastRadiusDimension.Type;

export const SignalTargetValueDimension = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    value: Schema_optionalKey(optionalRestJsonMember(SignalTargetValue)),
    basis: Schema_optionalKey(optionalRestJsonMember(SignalBasis)),
    reason: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8192),
        ),
      ),
    ),
    missingInfo: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8192),
        ),
      ),
    ),
  }).annotate({ identifier: "SignalTargetValueDimension" }),
);

export type SignalTargetValueDimension = typeof SignalTargetValueDimension.Type;

export const ListCollectorsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      items: Schema_Array(CollectorSummary).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(1),
      ),
    }),
);

export type ListCollectorsResponseContent =
  typeof ListCollectorsResponseContent.Type;

export const ListAssociatedEnvironmentsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      associatedEnvironments: Schema_Array(AssociatedEnvironment).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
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

export type ListAssociatedEnvironmentsResponseContent =
  typeof ListAssociatedEnvironmentsResponseContent.Type;

export const ListEnvironmentsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      items: Schema_Array(EnvironmentListEntry),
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

export type ListEnvironmentsResponseContent =
  typeof ListEnvironmentsResponseContent.Type;

export const ListCodeFindingsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      items: Schema_Array(FindingSummary),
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

export type ListCodeFindingsResponseContent =
  typeof ListCodeFindingsResponseContent.Type;

export const ListCodeIssuesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      items: Schema_Array(IssueSummary),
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

export type ListCodeIssuesResponseContent =
  typeof ListCodeIssuesResponseContent.Type;

export const ListCodeIssueArtifactsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_Array(IssueArtifactItem),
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

export type ListCodeIssueArtifactsResponseContent =
  typeof ListCodeIssueArtifactsResponseContent.Type;

export const CreateCodeScanResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      scan: CodeScanSummary,
    }),
);

export type CreateCodeScanResponseContent =
  typeof CreateCodeScanResponseContent.Type;

export const ListCodeScansResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      scans: Schema_Array(CodeScanSummary),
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

export type ListCodeScansResponseContent =
  typeof ListCodeScansResponseContent.Type;

export const GetCodeScanResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scan: CodeScanData,
  }),
);

export type GetCodeScanResponseContent = typeof GetCodeScanResponseContent.Type;

export const GetCodeFindingResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      type: FindingType,
      title: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
      ),
      severity: FindingSeverityId,
      summary: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65536),
          ),
        ),
      ),
      detailedDescription: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65536),
          ),
        ),
      ),
      category: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
          ),
        ),
      ),
      subCategory: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
          ),
        ),
      ),
      cweIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(64),
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(64)),
        ),
      ),
      owaspCategory: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
          ),
        ),
      ),
      mitigation: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65536),
          ),
        ),
      ),
      filePath: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      lineNumber: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      cveId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      cvssBaseScore: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      affectedPackages: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(AffectedPackage).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(256),
          ),
        ),
      ),
      vulnerableCode: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(32768),
          ),
        ),
      ),
      relevantInputs: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(8192),
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(256)),
        ),
      ),
      stepsToReproduce: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(8192),
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(256)),
        ),
      ),
      validation: Schema_optionalKey(optionalRestJsonMember(FindingValidation)),
      endLine: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      mitreTechniques: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(8192),
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(256)),
        ),
      ),
      remediationReferences: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(8192),
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(256)),
        ),
      ),
      ocsfClass: Schema_optionalKey(optionalRestJsonMember(FindingOcsfClass)),
      ocsfSchemaVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
          ),
        ),
      ),
      productName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
          ),
        ),
      ),
      productVendorName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
          ),
        ),
      ),
      productVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
          ),
        ),
      ),
      sourceStatus: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
          ),
        ),
      ),
      sourceStatusId: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      firstSeenAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      findingTypes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(8192),
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(256)),
        ),
      ),
      vulnerabilities: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(FindingVulnerability).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(256),
          ),
        ),
      ),
      resources: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(FindingResource).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(256),
          ),
        ),
      ),
      posture: Schema_optionalKey(optionalRestJsonMember(FindingPosture)),
      findingId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      findingArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern_7,
      ),
      environmentId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      source: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      sourceFindingId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
      ),
      reportedAt: Schema_String.annotate({ format: "date-time" }),
      status: FindingStatus,
      statusUpdatedAt: Schema_String.annotate({ format: "date-time" }),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      scanRunId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      statusMessage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      discardReason: Schema_optionalKey(
        optionalRestJsonMember(FindingDiscardReason),
      ),
      discardReasoning: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      duplicateOfIssueId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      createdIssueId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      completedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
);

export type GetCodeFindingResponseContent =
  typeof GetCodeFindingResponseContent.Type;

export const GetCodeIssueResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      issueId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      issueArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern_10,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      synopsis: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(4096),
      ),
      severity: Schema_optionalKey(optionalRestJsonMember(IssueSeverity)),
      confidence: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      severityReasoning: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      summary: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      findingIds: Schema_Array(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
      status: IssueStatus,
      phase: Schema_optionalKey(optionalRestJsonMember(IssuePhase)),
      statusReason: Schema_optionalKey(
        optionalRestJsonMember(IssueStatusReason),
      ),
      statusMessage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      statusUpdatedAt: Schema_String.annotate({ format: "date-time" }),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      evidenceAvailability: Schema_optionalKey(
        optionalRestJsonMember(IssueEvidenceAvailability),
      ),
      patchDelivery: Schema_optionalKey(
        optionalRestJsonMember(IssuePatchDelivery),
      ),
    }),
);

export type GetCodeIssueResponseContent =
  typeof GetCodeIssueResponseContent.Type;

export const UpdateCollectorInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    collectorId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    k8ClusterRole: Schema_optionalKey(
      optionalRestJsonMember(KubernetesClusterRoleUpdate),
    ),
  }),
);

export type UpdateCollectorInput = typeof UpdateCollectorInput.Type;

export const UpdateIntegrationInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    integrationId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    providerConfiguration: UpdateProviderConfiguration,
  }),
);

export type UpdateIntegrationInput = typeof UpdateIntegrationInput.Type;

export const ProviderConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        github: GitHubConfiguration,
      }).annotate({ title: "github" }),
      Schema_Struct({
        gitlab: GitLabConfiguration,
      }).annotate({ title: "gitlab" }),
      Schema_Struct({
        s3: S3Configuration,
      }).annotate({ title: "s3" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ProviderConfiguration" }),
);

export type ProviderConfiguration = typeof ProviderConfiguration.Type;

export const ProviderDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        github: GitHubDetails,
      }).annotate({ title: "github" }),
      Schema_Struct({
        gitlab: GitLabDetails,
      }).annotate({ title: "gitlab" }),
      Schema_Struct({
        s3: S3Details,
      }).annotate({ title: "s3" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ProviderDetails" }),
);

export type ProviderDetails = typeof ProviderDetails.Type;

export const CreateCodeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceConfiguration: Schema_optionalKey(
      optionalRestJsonMember(EnvironmentSourceConfiguration),
    ),
    environmentConfiguration: Schema_optionalKey(
      optionalRestJsonMember(EnvironmentConfiguration),
    ),
  }).annotate({ identifier: "CreateCodeConfiguration" }),
);

export type CreateCodeConfiguration = typeof CreateCodeConfiguration.Type;

export const CodeConfigurationDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    collectorDetails: Schema_optionalKey(
      optionalRestJsonMember(CollectorDetails),
    ),
    sourceConfiguration: Schema_optionalKey(
      optionalRestJsonMember(EnvironmentSourceConfiguration),
    ),
    environmentConfiguration: Schema_optionalKey(
      optionalRestJsonMember(EnvironmentConfiguration),
    ),
    latestScan: Schema_optionalKey(optionalRestJsonMember(CodeScanSummary)),
  }).annotate({ identifier: "CodeConfigurationDetails" }),
);

export type CodeConfigurationDetails = typeof CodeConfigurationDetails.Type;

export const UpdateCodeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceConfiguration: Schema_optionalKey(
      optionalRestJsonMember(EnvironmentSourceConfiguration),
    ),
    environmentConfiguration: Schema_optionalKey(
      optionalRestJsonMember(EnvironmentConfiguration),
    ),
  }).annotate({ identifier: "UpdateCodeConfiguration" }),
);

export type UpdateCodeConfiguration = typeof UpdateCodeConfiguration.Type;

export const PerFindingResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    findingId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    exploitable: ExploitabilityVerdict,
    confidence: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    flowVerdicts: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(FlowVerdict).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(50),
        ),
      ),
    ),
    reasoningChain: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ReasoningStep).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(50),
        ),
      ),
    ),
    exploitArtifact: Schema_optionalKey(
      optionalRestJsonMember(ValidationExploitArtifact),
    ),
  }).annotate({ identifier: "PerFindingResult" }),
);

export type PerFindingResult = typeof PerFindingResult.Type;

export const ValidationExecutedProof = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    code: ValidationProofCode,
    output: Schema_optionalKey(optionalRestJsonMember(ValidationProofOutput)),
    observedEffect: Schema_optionalKey(optionalRestJsonMember(ExploitEffect)),
  }).annotate({ identifier: "ValidationExecutedProof" }),
);

export type ValidationExecutedProof = typeof ValidationExecutedProof.Type;

export const PatchDelivery = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: DeliveryStatus,
    target: Schema_optionalKey(optionalRestJsonMember(DestinationTarget)),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "PatchDelivery" }),
);

export type PatchDelivery = typeof PatchDelivery.Type;

export const SignalPreconditions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    reachableFromAttacker: Schema_optionalKey(
      optionalRestJsonMember(SignalPrecondition),
    ),
    configurationNeeded: Schema_optionalKey(
      optionalRestJsonMember(SignalPrecondition),
    ),
    accessLevel: Schema_optionalKey(
      optionalRestJsonMember(SignalAccessPrecondition),
    ),
    userInteractionRequired: Schema_optionalKey(
      optionalRestJsonMember(SignalPrecondition),
    ),
  }).annotate({ identifier: "SignalPreconditions" }),
);

export type SignalPreconditions = typeof SignalPreconditions.Type;

export const SignalImpactDimensions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    attackerGains: Schema_optionalKey(
      optionalRestJsonMember(SignalAttackerGainsDimension),
    ),
    blastRadius: Schema_optionalKey(
      optionalRestJsonMember(SignalBlastRadiusDimension),
    ),
    targetValue: Schema_optionalKey(
      optionalRestJsonMember(SignalTargetValueDimension),
    ),
  }).annotate({ identifier: "SignalImpactDimensions" }),
);

export type SignalImpactDimensions = typeof SignalImpactDimensions.Type;

export const CreateIntegrationInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_6,
        ),
      ),
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    providerConfiguration: ProviderConfiguration,
  }),
);

export type CreateIntegrationInput = typeof CreateIntegrationInput.Type;

export const GetIntegrationResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      integrationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      integrationArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern_9,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      integrationType: IntegrationType,
      providerDetails: ProviderDetails,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
    }),
);

export type GetIntegrationResponseContent =
  typeof GetIntegrationResponseContent.Type;

export const UpdateIntegrationResponseContent = GetIntegrationResponseContent;

export type UpdateIntegrationResponseContent =
  typeof UpdateIntegrationResponseContent.Type;

export const IntegrationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    integrationId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    integrationArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_9,
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    integrationType: IntegrationType,
    providerDetails: ProviderDetails,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "IntegrationSummary" }),
);

export type IntegrationSummary = typeof IntegrationSummary.Type;

export const CreateEnvironmentConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      codeConfiguration: Schema_optionalKey(
        optionalRestJsonMember(CreateCodeConfiguration),
      ),
    }).annotate({ identifier: "CreateEnvironmentConfiguration" }),
);

export type CreateEnvironmentConfiguration =
  typeof CreateEnvironmentConfiguration.Type;

export const EnvironmentConfigurationDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      codeConfiguration: Schema_optionalKey(
        optionalRestJsonMember(CodeConfigurationDetails),
      ),
    }).annotate({ identifier: "EnvironmentConfigurationDetails" }),
);

export type EnvironmentConfigurationDetails =
  typeof EnvironmentConfigurationDetails.Type;

export const UpdateEnvironmentConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      codeConfiguration: Schema_optionalKey(
        optionalRestJsonMember(UpdateCodeConfiguration),
      ),
    }).annotate({ identifier: "UpdateEnvironmentConfiguration" }),
);

export type UpdateEnvironmentConfiguration =
  typeof UpdateEnvironmentConfiguration.Type;

export const ValidationEvidenceBody = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    exploitable: ExploitabilityVerdict,
    terminalStatus: Schema_optionalKey(
      optionalRestJsonMember(ValidationTerminalStatus),
    ),
    flowVerdicts: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(FlowVerdict).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(50),
        ),
      ),
    ),
    attackFlowsConfirmed: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
      ),
    ),
    exploitArtifact: Schema_optionalKey(
      optionalRestJsonMember(ValidationExploitArtifact),
    ),
    executedProof: Schema_optionalKey(
      optionalRestJsonMember(ValidationExecutedProof),
    ),
    sourceAnalysis: Schema_optionalKey(
      optionalRestJsonMember(ValidationSourceAnalysis),
    ),
    perFindingResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(PerFindingResult).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(50),
        ),
      ),
    ),
  }).annotate({ identifier: "ValidationEvidenceBody" }),
);

export type ValidationEvidenceBody = typeof ValidationEvidenceBody.Type;

export const PatchBody = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    patch: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(5242880),
    ),
    format: Schema_optionalKey(optionalRestJsonMember(PatchFormat)),
    repositoryName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_22,
        ),
      ),
    ),
    patchSha256: Schema_String.check(
      Schema_isMinCodePoints(64),
      Schema_isMaxCodePoints(64),
      schemaPattern_21,
    ),
    sizeBytes: Schema_Number.check(Schema_isFinite()),
    delivery: Schema_optionalKey(optionalRestJsonMember(PatchDelivery)),
  }).annotate({ identifier: "PatchBody" }),
);

export type PatchBody = typeof PatchBody.Type;

export const PrevalidationSignal = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    subjectRef: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    dimension: Schema_optionalKey(optionalRestJsonMember(SignalDimension)),
    signalStrength: Schema_optionalKey(optionalRestJsonMember(SignalStrength)),
    conclusion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8192),
        ),
      ),
    ),
    producerId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_16,
        ),
      ),
    ),
    producerVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    confidence: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    confidenceReasoning: Schema_optionalKey(
      optionalRestJsonMember(SignalConfidenceReasoning),
    ),
    computed: Schema_optionalKey(optionalRestJsonMember(SignalComputation)),
    preconditions: Schema_optionalKey(
      optionalRestJsonMember(SignalPreconditions),
    ),
    impactDimensions: Schema_optionalKey(
      optionalRestJsonMember(SignalImpactDimensions),
    ),
    exploitability: Schema_optionalKey(
      optionalRestJsonMember(SignalExploitability),
    ),
  }).annotate({ identifier: "PrevalidationSignal" }),
);

export type PrevalidationSignal = typeof PrevalidationSignal.Type;

export const ListIntegrationsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      items: Schema_Array(IntegrationSummary),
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

export type ListIntegrationsResponseContent =
  typeof ListIntegrationsResponseContent.Type;

export const CreateEnvironmentInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_8,
    ),
    configuration: Schema_optionalKey(
      optionalRestJsonMember(CreateEnvironmentConfiguration),
    ),
  }),
);

export type CreateEnvironmentInput = typeof CreateEnvironmentInput.Type;

export const GetEnvironmentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      environmentId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      environmentArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern_5,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_8,
      ),
      status: EnvironmentStatus,
      statusMessage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      statusUpdatedAt: Schema_String.annotate({ format: "date-time" }),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
      configuration: EnvironmentConfigurationDetails,
    }),
);

export type GetEnvironmentResponseContent =
  typeof GetEnvironmentResponseContent.Type;

export const UpdateEnvironmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      environmentId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      environmentArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern_5,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_8,
      ),
      status: EnvironmentStatus,
      statusMessage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      statusUpdatedAt: Schema_String.annotate({ format: "date-time" }),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      configuration: EnvironmentConfigurationDetails,
    }),
  );

export type UpdateEnvironmentResponseContent =
  typeof UpdateEnvironmentResponseContent.Type;

export const UpdateEnvironmentInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    environmentId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_8,
        ),
      ),
    ),
    configuration: Schema_optionalKey(
      optionalRestJsonMember(UpdateEnvironmentConfiguration),
    ),
  }),
);

export type UpdateEnvironmentInput = typeof UpdateEnvironmentInput.Type;

export const PrevalidationSignalsBody = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    producedBy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_16,
        ),
      ),
    ),
    signals: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(PrevalidationSignal).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(50),
        ),
      ),
    ),
  }).annotate({ identifier: "PrevalidationSignalsBody" }),
);

export type PrevalidationSignalsBody = typeof PrevalidationSignalsBody.Type;

export const IssueArtifactBody = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        validationEvidence: ValidationEvidenceBody,
      }).annotate({ title: "validationEvidence" }),
      Schema_Struct({
        prevalidationSignals: PrevalidationSignalsBody,
      }).annotate({ title: "prevalidationSignals" }),
      Schema_Struct({
        remediationProposal: RemediationProposalBody,
      }).annotate({ title: "remediationProposal" }),
      Schema_Struct({
        patch: PatchBody,
      }).annotate({ title: "patch" }),
      Schema_Struct({
        raw: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(5242880),
        ),
      }).annotate({ title: "raw" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "IssueArtifactBody" }),
);

export type IssueArtifactBody = typeof IssueArtifactBody.Type;

export const GetCodeIssueArtifactResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      artifactId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      artifactType: IssueArtifactType,
      mediaType: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(255),
      ),
      body: IssueArtifactBody,
      metadata: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Json.annotate({ expected: "JSON value" }),
        ),
      ),
      producer: IssueArtifactProducerSummary,
      createdAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type GetCodeIssueArtifactResponseContent =
  typeof GetCodeIssueArtifactResponseContent.Type;
