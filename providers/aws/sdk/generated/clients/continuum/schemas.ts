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
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[!-~]{1,128}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-]+:continuum:[a-z0-9-]+:[0-9]{12}:collectors\\/[a-z0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-]+:iam::[0-9]{12}:role\\/[a-zA-Z0-9_+=,.@/-]+$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-]+:continuum:[a-z0-9-]+:[0-9]{12}:environments\\/[a-z0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[!-~]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-]+:continuum:[a-z0-9-]+:[0-9]{12}:environments\\/[a-z0-9]+\\/code-findings\\/[a-z0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9 _.\\-]{0,254}$", "u"),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9-]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-]+:continuum:[a-z0-9-]+:[0-9]{12}:integrations\\/[a-z0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^pkg:[a-z][a-z0-9-\\.]+\\/.*$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov):iam::[0-9]{12}:role\\/(service-role\\/)?[a-zA-Z0-9+=,.@_/-]{1,64}$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]*:continuum:[a-z0-9-]+:[0-9]{12}:supply-chain-policy\\/[a-z0-9]{1,64}$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]*:continuum:[a-z0-9-]+:[0-9]{12}:supply-chain-policy-exception\\/[a-z0-9]{1,64}$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-]+:continuum:[a-z0-9-]+:[0-9]{12}:environments\\/[a-z0-9]+\\/code-issues\\/[a-z0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-]+:config:[a-z0-9-]+:[0-9]{12}:config(uration)?-recorder\\/[a-zA-Z0-9_/-]+$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-]+:continuum:[a-z0-9-]+:[0-9]{12}:[a-z-]+\\/[a-z0-9]+(\\/[a-z-]+\\/[a-z0-9]+)*$",
      "u",
    ),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]*:continuum:[a-z0-9-]+:[0-9]{12}:supply-chain-managed-policy\\/[a-z0-9]{1,64}$",
      "u",
    ),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-z0-9-]+(\\.[a-z0-9-]+)*\\.amazonaws\\.com$",
      "u",
    ),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z]+)*:continuum:[a-z0-9-]+:[0-9]{12}:[a-z][a-z-]*\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9_-]+$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w+=,.@:\\/-]+$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9_.-]*$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]*:continuum:[a-z0-9-]+:[0-9]{12}:(supply-chain-policy|supply-chain-managed-policy)\\/[a-z0-9]{1,64}$",
      "u",
    ),
  ),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u")),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-fA-F0-9]{40}$", "u")),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,127}$", "u")),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9\\-_]*$", "u")),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9._-]+$", "u")),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^ptd-[a-z0-9][a-z0-9-]*$", "u")),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9]([a-zA-Z0-9\\-]*[a-zA-Z0-9])?$", "u"),
  ),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^https:\\/\\/\\S+$", "u")),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[A-Za-z0-9][A-Za-z0-9._\\-]*(\\/[A-Za-z0-9][A-Za-z0-9._\\-]*)*$",
      "u",
    ),
  ),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9][a-z0-9.\\-]{1,61}[a-z0-9]$", "u")),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z][a-z0-9-]*$", "u")),
);

const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-f]{64}$", "u")),
);

const schemaPattern_38 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^P([0-9]+Y([0-9]+M)?([0-9]+D)?(T([0-9]+H([0-9]+M)?([0-9]+S)?|[0-9]+M([0-9]+S)?|[0-9]+S))?|[0-9]+M([0-9]+D)?(T([0-9]+H([0-9]+M)?([0-9]+S)?|[0-9]+M([0-9]+S)?|[0-9]+S))?|[0-9]+D(T([0-9]+H([0-9]+M)?([0-9]+S)?|[0-9]+M([0-9]+S)?|[0-9]+S))?|T([0-9]+H([0-9]+M)?([0-9]+S)?|[0-9]+M([0-9]+S)?|[0-9]+S))$",
      "u",
    ),
  ),
);

const schemaPattern_39 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-]+:logs:[a-z0-9-]+:[0-9]{12}:log-group:[a-zA-Z0-9_/.\\-]{1,512}(:\\*)?$",
      "u",
    ),
  ),
);

const schemaPattern_40 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-]+:s3:::[a-z0-9][a-z0-9.\\-]{1,61}[a-z0-9](\\/[!-~]*)?$",
      "u",
    ),
  ),
);

const schemaPattern_41 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-]+:secretsmanager:[a-z0-9-]+:[0-9]{12}:secret:[a-zA-Z0-9/_+=.@\\-]+$",
      "u",
    ),
  ),
);

const schemaPattern_42 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-]+:lambda:[a-z0-9-]+:[0-9]{12}:function:[a-zA-Z0-9\\-_]{1,64}(:[a-zA-Z0-9\\-_]+)?$",
      "u",
    ),
  ),
);

const schemaPattern_43 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^https:\\/\\/(.*)$", "u")),
);

const schemaPattern_44 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9/._-]+$", "u")),
);

const schemaPattern_45 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^https:\\/\\/[a-zA-Z0-9]([a-zA-Z0-9.-]*[a-zA-Z0-9])?(?::[0-9]{1,5})?(\\/[a-zA-Z0-9._-]+)?\\/?$",
      "u",
    ),
  ),
);

const schemaPattern_46 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.*\\/$", "u")),
);

const schemaPattern_47 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9_\\-\\.]+(\\/[a-zA-Z0-9_\\-\\.]+)+$",
      "u",
    ),
  ),
);

const schemaPattern_48 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([a-zA-Z0-9]([a-zA-Z0-9\\-]{0,61}[a-zA-Z0-9])?\\.)+[a-zA-Z]{2,}$",
      "u",
    ),
  ),
);

const schemaPattern_49 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-]+:ec2:[a-z0-9-]+:[0-9]{12}:vpc\\/vpc-[a-z0-9]{8,17}$",
      "u",
    ),
  ),
);

const schemaPattern_50 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-]+:ec2:[a-z0-9-]+:[0-9]{12}:security-group\\/sg-[a-z0-9]{8,17}$",
      "u",
    ),
  ),
);

const schemaPattern_51 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-]+:ec2:[a-z0-9-]+:[0-9]{12}:subnet\\/subnet-[a-z0-9]{8,17}$",
      "u",
    ),
  ),
);

const schemaPattern_52 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\s\\S]*\\S[\\s\\S]*$", "u")),
);

const schemaPattern_53 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z][A-Za-z0-9_]*$", "u")),
);

const schemaPattern_54 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^https:\\/\\/[^\\s]+$", "u")),
);

export const AssociateCollectorInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    environmentId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    collectorArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_3,
    ),
    collectorDataAccessRoleArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_4,
    ),
  }),
);

export type AssociateCollectorInput = typeof AssociateCollectorInput.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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

export const BatchDeletePentestsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pentestIds: Schema_Array(Schema_String),
    environmentId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
  }),
);

export type BatchDeletePentestsInput = typeof BatchDeletePentestsInput.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      message: Schema_String,
      quotaCode: optionalKey(optionalRestJsonMember(Schema_String)),
      serviceCode: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const BatchGetPentestFindingsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      environmentId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      findingIds: Schema_Array(Schema_String),
    }),
);

export type BatchGetPentestFindingsInput =
  typeof BatchGetPentestFindingsInput.Type;

export const BatchGetPentestJobTasksInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      environmentId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      taskIds: Schema_Array(Schema_String),
    }),
);

export type BatchGetPentestJobTasksInput =
  typeof BatchGetPentestJobTasksInput.Type;

export const BatchGetPentestJobsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pentestJobIds: Schema_Array(Schema_String),
    environmentId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
  }),
);

export type BatchGetPentestJobsInput = typeof BatchGetPentestJobsInput.Type;

export const BatchGetPentestThreatModelRunsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      pentestThreatModelRunIds: Schema_Array(Schema_String),
      environmentId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
    }),
  );

export type BatchGetPentestThreatModelRunsInput =
  typeof BatchGetPentestThreatModelRunsInput.Type;

export const BatchGetPentestThreatsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      threatIds: Schema_Array(Schema_String),
      environmentId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
    }),
);

export type BatchGetPentestThreatsInput =
  typeof BatchGetPentestThreatsInput.Type;

export const BatchGetPentestsInput = BatchDeletePentestsInput;

export type BatchGetPentestsInput = typeof BatchGetPentestsInput.Type;

export const BatchGetTargetDomainsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    targetDomainIds: Schema_Array(Schema_String),
  }),
);

export type BatchGetTargetDomainsInput = typeof BatchGetTargetDomainsInput.Type;

export const CreateCodeFindingInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    environmentId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    ocsfDocument: Json.annotate({ expected: "JSON value" }),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_6,
        ),
      ),
    ),
  }),
);

export type CreateCodeFindingInput = typeof CreateCodeFindingInput.Type;

export const CreateCodeScanInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    environmentId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type CreateCodeScanInput = typeof CreateCodeScanInput.Type;

export const CreatePackageDecisionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      purl: Schema_String.check(
        isMinCodePoints(7),
        isMaxCodePoints(4096),
        schemaPattern_11,
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_6,
          ),
        ),
      ),
    }),
);

export type CreatePackageDecisionRequest =
  typeof CreatePackageDecisionRequest.Type;

export const DeleteCollectorInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    collectorId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
  }),
);

export type DeleteCollectorInput = typeof DeleteCollectorInput.Type;

export const DeleteEnvironmentInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    environmentId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
  }),
);

export type DeleteEnvironmentInput = typeof DeleteEnvironmentInput.Type;

export const DeleteIntegrationInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    integrationId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_9,
    ),
  }),
);

export type DeleteIntegrationInput = typeof DeleteIntegrationInput.Type;

export const DeleteSupplyChainPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
    }),
);

export type DeleteSupplyChainPolicyRequest =
  typeof DeleteSupplyChainPolicyRequest.Type;

export const DeleteSupplyChainPolicyExceptionRequest =
  DeleteSupplyChainPolicyRequest;

export type DeleteSupplyChainPolicyExceptionRequest =
  typeof DeleteSupplyChainPolicyExceptionRequest.Type;

export const DeleteTargetDomainInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    targetDomainId: Schema_String,
  }),
);

export type DeleteTargetDomainInput = typeof DeleteTargetDomainInput.Type;

export const DeleteTargetDomainResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      targetDomainId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DeleteTargetDomainResponseContent =
  typeof DeleteTargetDomainResponseContent.Type;

export const DisassociateCollectorInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    environmentId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    collectorArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_3,
    ),
  }),
);

export type DisassociateCollectorInput = typeof DisassociateCollectorInput.Type;

export const GetCodeFindingInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    environmentId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    findingId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
  }),
);

export type GetCodeFindingInput = typeof GetCodeFindingInput.Type;

export const GetCodeIssueInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    environmentId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    issueId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
  }),
);

export type GetCodeIssueInput = typeof GetCodeIssueInput.Type;

export const GetCodeIssueArtifactInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    environmentId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    issueId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    artifactId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
  }),
);

export type GetCodeIssueArtifactInput = typeof GetCodeIssueArtifactInput.Type;

export const GetCodeScanInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    environmentId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    scanRunId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
  }),
);

export type GetCodeScanInput = typeof GetCodeScanInput.Type;

export const GetCollectorInput = DeleteCollectorInput;

export type GetCollectorInput = typeof GetCollectorInput.Type;

export const GetCollectorDataAccessAuthorizationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      accountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern_17,
      ),
      collectorId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      environmentArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1011),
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

export const GetPackageDecisionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    decisionId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
  }),
);

export type GetPackageDecisionRequest = typeof GetPackageDecisionRequest.Type;

export const GetResourcePolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_18,
    ),
  }),
);

export type GetResourcePolicyInput = typeof GetResourcePolicyInput.Type;

export const GetResourcePolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      arn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_18,
      ),
      policy: Schema_String.annotate({ format: "password" }).check(
        isMinCodePoints(0),
        isMaxCodePoints(131072),
      ),
      revisionId: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    }),
  );

export type GetResourcePolicyResponseContent =
  typeof GetResourcePolicyResponseContent.Type;

export const GetSupplyChainManagedPolicyRequest =
  DeleteSupplyChainPolicyRequest;

export type GetSupplyChainManagedPolicyRequest =
  typeof GetSupplyChainManagedPolicyRequest.Type;

export const GetSupplyChainPolicyRequest = DeleteSupplyChainPolicyRequest;

export type GetSupplyChainPolicyRequest =
  typeof GetSupplyChainPolicyRequest.Type;

export const GetSupplyChainPolicyExceptionRequest =
  DeleteSupplyChainPolicyRequest;

export type GetSupplyChainPolicyExceptionRequest =
  typeof GetSupplyChainPolicyExceptionRequest.Type;

export const GetVulnerabilityRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vulnerabilityId: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
  }),
);

export type GetVulnerabilityRequest = typeof GetVulnerabilityRequest.Type;

export const ListAssociatedCollectorsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      environmentId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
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
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
);

export type ListAssociatedCollectorsInput =
  typeof ListAssociatedCollectorsInput.Type;

export const ListAssociatedEnvironmentsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      collectorId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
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
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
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
  Schema_Record(Schema_String, Never),
);

export type ListCollectorsInput = typeof ListCollectorsInput.Type;

export const ListDecisionEvidenceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      decisionId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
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
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
);

export type ListDecisionEvidenceRequest =
  typeof ListDecisionEvidenceRequest.Type;

export const ListEnvironmentsInput = /* @__PURE__ */ initializeSchema(() =>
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
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
  }),
);

export type ListEnvironmentsInput = typeof ListEnvironmentsInput.Type;

export const ListIntegrationsInput = ListEnvironmentsInput;

export type ListIntegrationsInput = typeof ListIntegrationsInput.Type;

export const ListPackageDecisionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      completedAfter: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      completedBefore: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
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
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
);

export type ListPackageDecisionsRequest =
  typeof ListPackageDecisionsRequest.Type;

export const ListPentestActorMessagesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      environmentId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      pentestId: Schema_String,
      actorIdentifier: Schema_String,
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
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
);

export type ListPentestActorMessagesInput =
  typeof ListPentestActorMessagesInput.Type;

export const ListPentestDiscoveredEndpointsInput =
  /* @__PURE__ */ initializeSchema(() =>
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
      pentestJobId: Schema_String,
      environmentId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      prefix: optionalKey(optionalRestJsonMember(Schema_String)),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListPentestDiscoveredEndpointsInput =
  typeof ListPentestDiscoveredEndpointsInput.Type;

export const ListPentestThreatModelRunsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      pentestId: Schema_String,
      environmentId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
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
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
);

export type ListPentestThreatModelRunsInput =
  typeof ListPentestThreatModelRunsInput.Type;

export const ListPentestThreatsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pentestThreatModelRunId: Schema_String,
    environmentId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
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

export type ListPentestThreatsInput = typeof ListPentestThreatsInput.Type;

export const ListPentestsInput = /* @__PURE__ */ initializeSchema(() =>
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
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    environmentId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
  }),
);

export type ListPentestsInput = typeof ListPentestsInput.Type;

export const ListSupplyChainPolicyExceptionsRequest = ListEnvironmentsInput;

export type ListSupplyChainPolicyExceptionsRequest =
  typeof ListSupplyChainPolicyExceptionsRequest.Type;

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_21,
    ),
  }),
);

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const ListTargetDomainsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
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

export type ListTargetDomainsInput = typeof ListTargetDomainsInput.Type;

export const PutResourcePolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_18,
    ),
    policy: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(131072),
        ),
      ),
    ),
    expectedRevisionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
  }),
);

export type PutResourcePolicyInput = typeof PutResourcePolicyInput.Type;

export const PutResourcePolicyResponseContent =
  GetResourcePolicyResponseContent;

export type PutResourcePolicyResponseContent =
  typeof PutResourcePolicyResponseContent.Type;

export const StartPentestCodeRemediationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      environmentId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      pentestJobId: Schema_String,
      findingIds: Schema_Array(Schema_String),
    }),
  );

export type StartPentestCodeRemediationInput =
  typeof StartPentestCodeRemediationInput.Type;

export const StartPentestThreatModelRunInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      environmentId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      pentestId: Schema_String,
    }),
);

export type StartPentestThreatModelRunInput =
  typeof StartPentestThreatModelRunInput.Type;

export const StopPentestJobInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    environmentId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    pentestJobId: Schema_String,
  }),
);

export type StopPentestJobInput = typeof StopPentestJobInput.Type;

export const StopPentestThreatModelRunInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      environmentId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      pentestThreatModelRunId: Schema_String,
    }),
);

export type StopPentestThreatModelRunInput =
  typeof StopPentestThreatModelRunInput.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_21,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).check(isMinLength(1), isMaxLength(50)),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const VerifyTargetDomainInput = DeleteTargetDomainInput;

export type VerifyTargetDomainInput = typeof VerifyTargetDomainInput.Type;

export const AssociatedCollector = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    collectorId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    collectorArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_3,
    ),
  }).annotate({ identifier: "AssociatedCollector" }),
);

export type AssociatedCollector = typeof AssociatedCollector.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    path: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const DeletePentestFailure = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pentestId: optionalKey(optionalRestJsonMember(Schema_String)),
    reason: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DeletePentestFailure" }),
);

export type DeletePentestFailure = typeof DeletePentestFailure.Type;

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
    Struct({
      roleArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_4,
      ),
      externalId: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(2),
            isMaxCodePoints(1224),
            schemaPattern_23,
          ),
        ),
      ),
    }).annotate({ identifier: "KubernetesClusterRoleConfiguration" }),
  );

export type KubernetesClusterRoleConfiguration =
  typeof KubernetesClusterRoleConfiguration.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
  ).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(53).annotate({
      expected: "a value with at most 53 entries",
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

export const CollectorStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CollectorStatus" }),
);

export type CollectorStatus = typeof CollectorStatus.Type;

export const EnvironmentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EnvironmentStatus" }),
);

export type EnvironmentStatus = typeof EnvironmentStatus.Type;

export const PackageAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PackageAction" }),
);

export type PackageAction = typeof PackageAction.Type;

export const EnforcementMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EnforcementMode" }),
);

export type EnforcementMode = typeof EnforcementMode.Type;

export const DecisionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DecisionReason" }),
);

export type DecisionReason = typeof DecisionReason.Type;

export const PentestRiskType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PentestRiskType" }),
);

export type PentestRiskType = typeof PentestRiskType.Type;

export const PentestCloudWatchLog = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    logGroup: optionalKey(optionalRestJsonMember(Schema_String)),
    logStream: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "PentestCloudWatchLog" }),
);

export type PentestCloudWatchLog = typeof PentestCloudWatchLog.Type;

export const PentestCodeRemediationStrategy = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "PentestCodeRemediationStrategy" }),
);

export type PentestCodeRemediationStrategy =
  typeof PentestCodeRemediationStrategy.Type;

export const PentestThreatModelingStrategy = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "PentestThreatModelingStrategy" }),
);

export type PentestThreatModelingStrategy =
  typeof PentestThreatModelingStrategy.Type;

export const PentestCleanUpStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PentestCleanUpStrategy" }),
);

export type PentestCleanUpStrategy = typeof PentestCleanUpStrategy.Type;

export const PentestSkillType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PentestSkillType" }),
);

export type PentestSkillType = typeof PentestSkillType.Type;

export const PentestVpcConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vpcArn: optionalKey(optionalRestJsonMember(Schema_String)),
    securityGroupArns: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    subnetArns: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "PentestVpcConfig" }),
);

export type PentestVpcConfig = typeof PentestVpcConfig.Type;

export const ExceptionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExceptionStatus" }),
);

export type ExceptionStatus = typeof ExceptionStatus.Type;

export const DomainVerificationMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DomainVerificationMethod" }),
);

export type DomainVerificationMethod = typeof DomainVerificationMethod.Type;

export const TargetDomainStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TargetDomainStatus" }),
);

export type TargetDomainStatus = typeof TargetDomainStatus.Type;

export const FindingType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FindingType" }),
);

export type FindingType = typeof FindingType.Type;

export const FindingSeverityId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FindingSeverityId" }),
);

export type FindingSeverityId = typeof FindingSeverityId.Type;

export const AffectedPackage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
    version: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    fixedInVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    packageManager: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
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
  Struct({
    uid: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
    type: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
    region: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
  }).annotate({ identifier: "FindingResource" }),
);

export type FindingResource = typeof FindingResource.Type;

export const FindingDiscardReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FindingDiscardReason" }),
);

export type FindingDiscardReason = typeof FindingDiscardReason.Type;

export const NotPursuedReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NotPursuedReason" }),
);

export type NotPursuedReason = typeof NotPursuedReason.Type;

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
    Struct({
      agent: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_28,
      ),
    }).annotate({ identifier: "IssueArtifactProducerSummary" }),
);

export type IssueArtifactProducerSummary =
  typeof IssueArtifactProducerSummary.Type;

export const IntegrationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IntegrationType" }),
);

export type IntegrationType = typeof IntegrationType.Type;

export const VulnerabilitySeverity = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VulnerabilitySeverity" }),
);

export type VulnerabilitySeverity = typeof VulnerabilitySeverity.Type;

export const VulnerabilityAnalysisState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VulnerabilityAnalysisState" }),
);

export type VulnerabilityAnalysisState = typeof VulnerabilityAnalysisState.Type;

export const PentestActorMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sender: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    subject: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    body: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    receivedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "PentestActorMessage" }),
);

export type PentestActorMessage = typeof PentestActorMessage.Type;

export const PentestDiscoveredEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    uri: Schema_String,
    pentestJobId: Schema_String,
    taskId: Schema_String,
    environmentId: Schema_String,
    evidence: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    operation: optionalKey(optionalRestJsonMember(Schema_String)),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "PentestDiscoveredEndpoint" }),
);

export type PentestDiscoveredEndpoint = typeof PentestDiscoveredEndpoint.Type;

export const PentestRiskLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PentestRiskLevel" }),
);

export type PentestRiskLevel = typeof PentestRiskLevel.Type;

export const PentestFindingStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PentestFindingStatus" }),
);

export type PentestFindingStatus = typeof PentestFindingStatus.Type;

export const PentestConfidenceLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PentestConfidenceLevel" }),
);

export type PentestConfidenceLevel = typeof PentestConfidenceLevel.Type;

export const PentestResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PentestResourceType" }),
);

export type PentestResourceType = typeof PentestResourceType.Type;

export const PentestStepName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PentestStepName" }),
);

export type PentestStepName = typeof PentestStepName.Type;

export const PentestJobType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PentestJobType" }),
);

export type PentestJobType = typeof PentestJobType.Type;

export const PentestSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pentestId: Schema_String,
    environmentId: Schema_String,
    title: Schema_String,
    createdAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "PentestSummary" }),
);

export type PentestSummary = typeof PentestSummary.Type;

export const SupplyChainPolicyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SupplyChainPolicyType" }),
);

export type SupplyChainPolicyType = typeof SupplyChainPolicyType.Type;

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

export const PentestJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PentestJobStatus" }),
);

export type PentestJobStatus = typeof PentestJobStatus.Type;

export const PentestFindingValidationStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "PentestFindingValidationStatus" }),
);

export type PentestFindingValidationStatus =
  typeof PentestFindingValidationStatus.Type;

export const PentestCategory = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    isPrimary: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "PentestCategory" }),
);

export type PentestCategory = typeof PentestCategory.Type;

export const PentestTaskExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PentestTaskExecutionStatus" }),
);

export type PentestTaskExecutionStatus = typeof PentestTaskExecutionStatus.Type;

export const PentestEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    uri: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "PentestEndpoint" }),
);

export type PentestEndpoint = typeof PentestEndpoint.Type;

export const PentestDocumentInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    s3Location: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "PentestDocumentInfo" }),
);

export type PentestDocumentInfo = typeof PentestDocumentInfo.Type;

export const PentestSourceCodeRepository = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      s3Location: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "PentestSourceCodeRepository" }),
);

export type PentestSourceCodeRepository =
  typeof PentestSourceCodeRepository.Type;

export const PentestClientCertificate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern_29,
    ),
    secretArn: Schema_String,
    origins: Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(10)),
  }).annotate({ identifier: "PentestClientCertificate" }),
);

export type PentestClientCertificate = typeof PentestClientCertificate.Type;

export const PentestIntegratedRepository = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      integrationId: Schema_String,
      providerResourceId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(200),
        schemaPattern_30,
      ),
      branch: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "PentestIntegratedRepository" }),
);

export type PentestIntegratedRepository =
  typeof PentestIntegratedRepository.Type;

export const PentestThreatSeverity = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PentestThreatSeverity" }),
);

export type PentestThreatSeverity = typeof PentestThreatSeverity.Type;

export const PentestThreatStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PentestThreatStatus" }),
);

export type PentestThreatStatus = typeof PentestThreatStatus.Type;

export const PentestThreatAnchorShape = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    kind: optionalKey(optionalRestJsonMember(Schema_String)),
    id: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "PentestThreatAnchorShape" }),
);

export type PentestThreatAnchorShape = typeof PentestThreatAnchorShape.Type;

export const PentestThreatEvidenceShape = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    packageId: optionalKey(optionalRestJsonMember(Schema_String)),
    path: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "PentestThreatEvidenceShape" }),
);

export type PentestThreatEvidenceShape = typeof PentestThreatEvidenceShape.Type;

export const StrideCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StrideCategory" }),
);

export type StrideCategory = typeof StrideCategory.Type;

export const PentestThreatActor = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PentestThreatActor" }),
);

export type PentestThreatActor = typeof PentestThreatActor.Type;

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
  Struct({
    bucket: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(63),
      schemaPattern_35,
    ),
    roleArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_4,
    ),
    externalId: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(2),
      isMaxCodePoints(1224),
      schemaPattern_23,
    ),
  }).annotate({ identifier: "S3Configuration" }),
);

export type S3Configuration = typeof S3Configuration.Type;

export const PentestCustomHeader = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    value: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "PentestCustomHeader" }),
);

export type PentestCustomHeader = typeof PentestCustomHeader.Type;

export const PackageIdentity = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ecosystem: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_36,
    ),
    name: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
    version: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    versionRange: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
  }).annotate({ identifier: "PackageIdentity" }),
);

export type PackageIdentity = typeof PackageIdentity.Type;

export const TargetDomainHttpVerification = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      token: optionalKey(optionalRestJsonMember(Schema_String)),
      routePath: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "TargetDomainHttpVerification" }),
);

export type TargetDomainHttpVerification =
  typeof TargetDomainHttpVerification.Type;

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
  Struct({
    file: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
    ),
    line: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    snippet: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(32768)),
      ),
    ),
  }).annotate({ identifier: "FindingEvidence" }),
);

export type FindingEvidence = typeof FindingEvidence.Type;

export const FindingLocation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    filePath: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
    ),
    startLine: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    endLine: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "FindingLocation" }),
);

export type FindingLocation = typeof FindingLocation.Type;

export const FindingComplianceCheck = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    uid: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(65536)),
      ),
    ),
  }).annotate({ identifier: "FindingComplianceCheck" }),
);

export type FindingComplianceCheck = typeof FindingComplianceCheck.Type;

export const CodeSourceRepositoryProvider = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "CodeSourceRepositoryProvider" }),
);

export type CodeSourceRepositoryProvider =
  typeof CodeSourceRepositoryProvider.Type;

export const IssuePatchDeliveryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IssuePatchDeliveryStatus" }),
);

export type IssuePatchDeliveryStatus = typeof IssuePatchDeliveryStatus.Type;

export const DeliveryReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeliveryReason" }),
);

export type DeliveryReason = typeof DeliveryReason.Type;

export const GitHubDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    organizationName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(39),
          schemaPattern_32,
        ),
      ),
    ),
  }).annotate({ identifier: "GitHubDetails" }),
);

export type GitHubDetails = typeof GitHubDetails.Type;

export const S3Details = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bucket: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(63),
      schemaPattern_35,
    ),
    roleArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_4,
    ),
  }).annotate({ identifier: "S3Details" }),
);

export type S3Details = typeof S3Details.Type;

export const MandatoryBaselineEvidence = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    baselineArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_19,
    ),
    vulnerabilityIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ).check(isMinLength(1), isMaxLength(1024)),
      ),
    ),
  }).annotate({ identifier: "MandatoryBaselineEvidence" }),
);

export type MandatoryBaselineEvidence = typeof MandatoryBaselineEvidence.Type;

export const PolicyExceptionEvidence = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    exceptionArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_14,
    ),
    policyArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_25,
    ),
    ruleIds: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).check(isMinLength(1), isMaxLength(100)),
  }).annotate({ identifier: "PolicyExceptionEvidence" }),
);

export type PolicyExceptionEvidence = typeof PolicyExceptionEvidence.Type;

export const RemoveKubernetesClusterRole = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "RemoveKubernetesClusterRole" }),
);

export type RemoveKubernetesClusterRole =
  typeof RemoveKubernetesClusterRole.Type;

export const UpdateS3Configuration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    roleArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_4,
    ),
    externalId: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(2),
          isMaxCodePoints(1224),
          schemaPattern_23,
        ),
      ),
    ),
  }).annotate({ identifier: "UpdateS3Configuration" }),
);

export type UpdateS3Configuration = typeof UpdateS3Configuration.Type;

export const PentestCodeRemediationTaskStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "PentestCodeRemediationTaskStatus" }),
  );

export type PentestCodeRemediationTaskStatus =
  typeof PentestCodeRemediationTaskStatus.Type;

export const PentestVerificationScriptEnvVar = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: optionalKey(optionalRestJsonMember(Schema_String)),
      value: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
    }).annotate({ identifier: "PentestVerificationScriptEnvVar" }),
);

export type PentestVerificationScriptEnvVar =
  typeof PentestVerificationScriptEnvVar.Type;

export const PentestLogType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PentestLogType" }),
);

export type PentestLogType = typeof PentestLogType.Type;

export const PentestContextType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PentestContextType" }),
);

export type PentestContextType = typeof PentestContextType.Type;

export const PentestCaCertificateSource = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        inlinePem: Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(16384),
        ),
      }).annotate({ title: "inlinePem" }),
      Struct({
        s3Location: Schema_String,
      }).annotate({ title: "s3Location" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "PentestCaCertificateSource" }),
);

export type PentestCaCertificateSource = typeof PentestCaCertificateSource.Type;

export const PentestStepStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PentestStepStatus" }),
);

export type PentestStepStatus = typeof PentestStepStatus.Type;

export const PentestErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PentestErrorCode" }),
);

export type PentestErrorCode = typeof PentestErrorCode.Type;

export const GitHubAuthorizationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      authorizationCode: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(512),
      ),
      state: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(1024),
      ),
      redirectUrl: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(9),
            isMaxCodePoints(2083),
            schemaPattern_43,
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

export const PentestNetworkTrafficRuleEffect = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "PentestNetworkTrafficRuleEffect" }),
);

export type PentestNetworkTrafficRuleEffect =
  typeof PentestNetworkTrafficRuleEffect.Type;

export const PentestNetworkTrafficRuleType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "PentestNetworkTrafficRuleType" }),
);

export type PentestNetworkTrafficRuleType =
  typeof PentestNetworkTrafficRuleType.Type;

export const PolicyEnforcementMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PolicyEnforcementMode" }),
);

export type PolicyEnforcementMode = typeof PolicyEnforcementMode.Type;

export const TargetDomainDnsRecordType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TargetDomainDnsRecordType" }),
);

export type TargetDomainDnsRecordType = typeof TargetDomainDnsRecordType.Type;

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
  Struct({
    collectorDataAccessRoleArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1011),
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

export const PentestGitHubResourceCapabilities =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      remediateCode: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({ identifier: "PentestGitHubResourceCapabilities" }),
  );

export type PentestGitHubResourceCapabilities =
  typeof PentestGitHubResourceCapabilities.Type;

export const PentestGitLabResourceCapabilities =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      remediateCode: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({ identifier: "PentestGitLabResourceCapabilities" }),
  );

export type PentestGitLabResourceCapabilities =
  typeof PentestGitLabResourceCapabilities.Type;

export const PentestGitHubRepositoryResource = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(100),
        schemaPattern_30,
      ),
      providerResourceId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(200),
            schemaPattern_30,
          ),
        ),
      ),
      owner: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(40),
        schemaPattern_30,
      ),
    }).annotate({ identifier: "PentestGitHubRepositoryResource" }),
);

export type PentestGitHubRepositoryResource =
  typeof PentestGitHubRepositoryResource.Type;

export const PentestGitLabRepositoryResource = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(100),
        schemaPattern_30,
      ),
      providerResourceId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(200),
            schemaPattern_30,
          ),
        ),
      ),
      namespace: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_44,
      ),
    }).annotate({ identifier: "PentestGitLabRepositoryResource" }),
);

export type PentestGitLabRepositoryResource =
  typeof PentestGitLabRepositoryResource.Type;

export const PentestCodeRemediationJobStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "PentestCodeRemediationJobStatus" }),
);

export type PentestCodeRemediationJobStatus =
  typeof PentestCodeRemediationJobStatus.Type;

export const PentestAuthenticationProviderType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "PentestAuthenticationProviderType" }),
  );

export type PentestAuthenticationProviderType =
  typeof PentestAuthenticationProviderType.Type;

export const EnvironmentS3IntegrationSource = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      integrationId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_9,
      ),
      codePrefix: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1024),
            schemaPattern_46,
          ),
        ),
      ),
      contextPrefix: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1024),
            schemaPattern_46,
          ),
        ),
      ),
    }).annotate({ identifier: "EnvironmentS3IntegrationSource" }),
);

export type EnvironmentS3IntegrationSource =
  typeof EnvironmentS3IntegrationSource.Type;

export const EnvironmentRepositorySource = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      integrationId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_9,
      ),
      repository: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_47,
      ),
      defaultBranch: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
    }).annotate({ identifier: "EnvironmentRepositorySource" }),
);

export type EnvironmentRepositorySource =
  typeof EnvironmentRepositorySource.Type;

export const EnvironmentNetworkConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      allowedDomains: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(253),
              schemaPattern_48,
            ),
          ).check(isMinLength(1), isMaxLength(50)),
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

export const FocusMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FocusMode" }),
);

export type FocusMode = typeof FocusMode.Type;

export const IssueBudget = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxIssuesPerScan: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(1000).annotate({
        expected: "a value less than or equal to 1000",
      }),
    ),
  }).annotate({ identifier: "IssueBudget" }),
);

export type IssueBudget = typeof IssueBudget.Type;

export const PentestVpc = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vpcArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_49,
    ),
    securityGroupArns: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_50,
      ),
    ).check(
      isMinLength(1),
      isMaxLength(5),
      isUnique().annotate({ expected: "an array with unique items" }),
    ),
    subnetArns: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_51,
      ),
    ).check(
      isMinLength(1),
      isMaxLength(16),
      isUnique().annotate({ expected: "an array with unique items" }),
    ),
  }).annotate({ identifier: "PentestVpc" }),
);

export type PentestVpc = typeof PentestVpc.Type;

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
    Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
  ).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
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
  Struct({
    consoleOutput: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(131072),
    ),
  }).annotate({ identifier: "ValidationProofOutput" }),
);

export type ValidationProofOutput = typeof ValidationProofOutput.Type;

export const ValidationProofSetting = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    testBoundary: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(4096),
      schemaPattern_52,
    ),
    conditions: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_52,
      ),
    ).check(isMinLength(0), isMaxLength(32)),
    substitutions: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_52,
      ),
    ).check(isMinLength(0), isMaxLength(32)),
  }).annotate({ identifier: "ValidationProofSetting" }),
);

export type ValidationProofSetting = typeof ValidationProofSetting.Type;

export const ValidationSourceReference = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nodeId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_53,
    ),
    path: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    startLine: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    endLine: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    excerpt: Schema_String.check(isMinLength(1), isMaxCodePoints(16384)),
  }).annotate({ identifier: "ValidationSourceReference" }),
);

export type ValidationSourceReference = typeof ValidationSourceReference.Type;

export const ReasoningStep = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    step: Schema_Number.check(Schema_isFinite()),
    claim: Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
    source: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    confidence: optionalKey(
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
  Struct({
    summary: Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
    factors: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ).check(isMinLength(1), isMaxLength(50)),
      ),
    ),
  }).annotate({ identifier: "SignalConfidenceReasoning" }),
);

export type SignalConfidenceReasoning = typeof SignalConfidenceReasoning.Type;

export const DeliveryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeliveryStatus" }),
);

export type DeliveryStatus = typeof DeliveryStatus.Type;

export const PentestRepositoryAccessType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "PentestRepositoryAccessType" }),
);

export type PentestRepositoryAccessType =
  typeof PentestRepositoryAccessType.Type;

export const Signal = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Signal" }),
);

export type Signal = typeof Signal.Type;

export const Operator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Operator" }),
);

export type Operator = typeof Operator.Type;

export const ValidationProofMaterial = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    content: Schema_String.check(isMinLength(1), isMaxCodePoints(131072)),
    path: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
  }).annotate({ identifier: "ValidationProofMaterial" }),
);

export type ValidationProofMaterial = typeof ValidationProofMaterial.Type;

export const ValidationProofResultChange = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ValidationProofResultChange" }),
);

export type ValidationProofResultChange =
  typeof ValidationProofResultChange.Type;

export const SignalBand = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SignalBand" }),
);

export type SignalBand = typeof SignalBand.Type;

export const ValidationConfidenceTier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationConfidenceTier" }),
);

export type ValidationConfidenceTier = typeof ValidationConfidenceTier.Type;

export const S3Target = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bucket: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(63),
      schemaPattern_35,
    ),
    key: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    version: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
  }).annotate({ identifier: "S3Target" }),
);

export type S3Target = typeof S3Target.Type;

export const GitHubTarget = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    owner: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    repository: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    pullRequestNumber: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    headSha: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(40),
          isMaxCodePoints(40),
          schemaPattern_27,
        ),
      ),
    ),
  }).annotate({ identifier: "GitHubTarget" }),
);

export type GitHubTarget = typeof GitHubTarget.Type;

export const GitLabTarget = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    projectPath: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_34,
    ),
    mergeRequestNumber: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    mergeRequestUri: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(8192),
          schemaPattern_54,
        ),
      ),
    ),
    headSha: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(40),
          isMaxCodePoints(40),
          schemaPattern_27,
        ),
      ),
    ),
  }).annotate({ identifier: "GitLabTarget" }),
);

export type GitLabTarget = typeof GitLabTarget.Type;

export const DeliveredChangeRequestState = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "DeliveredChangeRequestState" }),
);

export type DeliveredChangeRequestState =
  typeof DeliveredChangeRequestState.Type;

export const InspectorSeverity = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InspectorSeverity" }),
);

export type InspectorSeverity = typeof InspectorSeverity.Type;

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
    Struct({
      environmentId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      environmentArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_5,
      ),
      associatedCollector: AssociatedCollector,
    }),
  );

export type AssociateCollectorResponseContent =
  typeof AssociateCollectorResponseContent.Type;

export const ListAssociatedCollectorsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      associatedCollectors: Schema_Array(AssociatedCollector).check(
        isMinLength(0),
        isMaxLength(100),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListAssociatedCollectorsResponseContent =
  typeof ListAssociatedCollectorsResponseContent.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    fieldList: optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const CreateCodeFindingResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      findingId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      findingArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_7,
      ),
      title: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      status: FindingStatus,
      createdAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type CreateCodeFindingResponseContent =
  typeof CreateCodeFindingResponseContent.Type;

export const CreateCollectorInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: optionalKey(optionalRestJsonMember(CollectorType)),
    k8ClusterRole: optionalKey(
      optionalRestJsonMember(KubernetesClusterRoleConfiguration),
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateCollectorInput = typeof CreateCollectorInput.Type;

export const CreateIntegrationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      integrationId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_9,
      ),
      integrationArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_10,
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      kmsKeyId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateIntegrationResponseContent =
  typeof CreateIntegrationResponseContent.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_21,
    ),
    tags: TagMap,
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const CreateCollectorResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      collectorId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      collectorArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_3,
      ),
      type: CollectorType,
      status: CollectorStatus,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateCollectorResponseContent =
  typeof CreateCollectorResponseContent.Type;

export const GetCollectorResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      collectorId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      collectorArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_3,
      ),
      type: CollectorType,
      status: CollectorStatus,
      configRecorderArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1011),
            schemaPattern_16,
          ),
        ),
      ),
      k8ClusterRole: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1011),
            schemaPattern_4,
          ),
        ),
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type GetCollectorResponseContent =
  typeof GetCollectorResponseContent.Type;

export const UpdateCollectorResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      collectorId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      collectorArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_3,
      ),
      type: CollectorType,
      status: CollectorStatus,
      configRecorderArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1011),
            schemaPattern_16,
          ),
        ),
      ),
      k8ClusterRole: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1011),
            schemaPattern_4,
          ),
        ),
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
    }),
);

export type UpdateCollectorResponseContent =
  typeof UpdateCollectorResponseContent.Type;

export const CollectorSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    collectorId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    collectorArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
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
    Struct({
      environmentId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      environmentArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_5,
      ),
      status: EnvironmentStatus,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateEnvironmentResponseContent =
  typeof CreateEnvironmentResponseContent.Type;

export const AssociatedEnvironment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    environmentId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    environmentArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_5,
    ),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_8,
    ),
    status: EnvironmentStatus,
    createdAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "AssociatedEnvironment" }),
);

export type AssociatedEnvironment = typeof AssociatedEnvironment.Type;

export const EnvironmentListEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    environmentId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    environmentArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_5,
    ),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_8,
    ),
    status: EnvironmentStatus,
    createdAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "EnvironmentListEntry" }),
);

export type EnvironmentListEntry = typeof EnvironmentListEntry.Type;

export const PolicyRuleMatchEvidence = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    policyArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_13,
    ),
    ruleId: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    enforcementMode: EnforcementMode,
  }).annotate({ identifier: "PolicyRuleMatchEvidence" }),
);

export type PolicyRuleMatchEvidence = typeof PolicyRuleMatchEvidence.Type;

export const CreatePackageDecisionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      decisionId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      canonicalPurl: Schema_String.check(
        isMinCodePoints(7),
        isMaxCodePoints(4096),
        schemaPattern_11,
      ),
      evaluatedAction: PackageAction,
      enforcementAction: PackageAction,
      enforcementMode: EnforcementMode,
      reason: DecisionReason,
    }),
  );

export type CreatePackageDecisionResponseContent =
  typeof CreatePackageDecisionResponseContent.Type;

export const GetPackageDecisionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      decisionId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      evaluatedAt: Schema_String.annotate({ format: "date-time" }),
      completedAt: Schema_String.annotate({ format: "date-time" }),
      canonicalPurl: Schema_String.check(
        isMinCodePoints(7),
        isMaxCodePoints(4096),
        schemaPattern_11,
      ),
      evaluatedAction: PackageAction,
      enforcementAction: PackageAction,
      enforcementMode: EnforcementMode,
      reason: DecisionReason,
    }),
  );

export type GetPackageDecisionResponseContent =
  typeof GetPackageDecisionResponseContent.Type;

export const PackageDecisionSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    decisionId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    evaluatedAt: Schema_String.annotate({ format: "date-time" }),
    completedAt: Schema_String.annotate({ format: "date-time" }),
    canonicalPurl: Schema_String.check(
      isMinCodePoints(7),
      isMaxCodePoints(4096),
      schemaPattern_11,
    ),
    evaluatedAction: PackageAction,
    enforcementAction: PackageAction,
    enforcementMode: EnforcementMode,
    reason: DecisionReason,
  }).annotate({ identifier: "PackageDecisionSummary" }),
);

export type PackageDecisionSummary = typeof PackageDecisionSummary.Type;

export const PolicyExceptionSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
    arn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_14,
    ),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_24,
    ),
    policyArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_25,
    ),
    ruleIds: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).check(isMinLength(1), isMaxLength(100)),
    status: ExceptionStatus,
    expiresAt: Schema_String.annotate({ format: "date-time" }),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "PolicyExceptionSummary" }),
);

export type PolicyExceptionSummary = typeof PolicyExceptionSummary.Type;

export const CreateTargetDomainInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    targetDomainName: Schema_String,
    verificationMethod: DomainVerificationMethod,
    tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateTargetDomainInput = typeof CreateTargetDomainInput.Type;

export const UpdateTargetDomainInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    targetDomainId: Schema_String,
    verificationMethod: DomainVerificationMethod,
  }),
);

export type UpdateTargetDomainInput = typeof UpdateTargetDomainInput.Type;

export const VerifyTargetDomainResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      targetDomainId: optionalKey(optionalRestJsonMember(Schema_String)),
      domainName: optionalKey(optionalRestJsonMember(Schema_String)),
      createdAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      updatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      verifiedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      status: optionalKey(optionalRestJsonMember(TargetDomainStatus)),
      verificationStatusReason: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type VerifyTargetDomainResponseContent =
  typeof VerifyTargetDomainResponseContent.Type;

export const TargetDomainSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    targetDomainId: Schema_String,
    domainName: Schema_String,
    verificationStatus: optionalKey(optionalRestJsonMember(TargetDomainStatus)),
  }).annotate({ identifier: "TargetDomainSummary" }),
);

export type TargetDomainSummary = typeof TargetDomainSummary.Type;

export const ListCodeIssueArtifactsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      environmentId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      issueId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      artifactType: optionalKey(optionalRestJsonMember(IssueArtifactType)),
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
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
);

export type ListCodeIssueArtifactsInput =
  typeof ListCodeIssueArtifactsInput.Type;

export const IssueArtifactItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    artifactId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    artifactType: IssueArtifactType,
    mediaType: Schema_String.check(isMinCodePoints(3), isMaxCodePoints(255)),
    producer: IssueArtifactProducerSummary,
    contentSizeBytes: Schema_Number.check(Schema_isFinite()),
    createdAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "IssueArtifactItem" }),
);

export type IssueArtifactItem = typeof IssueArtifactItem.Type;

export const GetVulnerabilityResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      malicious: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      severity: optionalKey(optionalRestJsonMember(VulnerabilitySeverity)),
      analysisState: optionalKey(
        optionalRestJsonMember(VulnerabilityAnalysisState),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(10000)),
        ),
      ),
      cwes: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_Number.check(
              Schema_isFinite(),
              isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
            ),
          ).check(isMaxLength(100)),
        ),
      ),
      advisoryUrls: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
          ).check(isMaxLength(100)),
        ),
      ),
    }),
);

export type GetVulnerabilityResponseContent =
  typeof GetVulnerabilityResponseContent.Type;

export const ListPentestActorMessagesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      messages: optionalKey(
        optionalRestJsonMember(Schema_Array(PentestActorMessage)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListPentestActorMessagesResponseContent =
  typeof ListPentestActorMessagesResponseContent.Type;

export const ListPentestDiscoveredEndpointsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      discoveredEndpoints: optionalKey(
        optionalRestJsonMember(Schema_Array(PentestDiscoveredEndpoint)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListPentestDiscoveredEndpointsResponseContent =
  typeof ListPentestDiscoveredEndpointsResponseContent.Type;

export const UpdatePentestFindingInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    findingId: Schema_String,
    environmentId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    riskLevel: optionalKey(optionalRestJsonMember(PentestRiskLevel)),
    status: optionalKey(optionalRestJsonMember(PentestFindingStatus)),
    customerNote: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    description: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    riskType: optionalKey(optionalRestJsonMember(Schema_String)),
    riskScore: optionalKey(optionalRestJsonMember(Schema_String)),
    attackScript: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    reasoning: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
  }),
);

export type UpdatePentestFindingInput = typeof UpdatePentestFindingInput.Type;

export const ListPentestFindingsInput = /* @__PURE__ */ initializeSchema(() =>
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
    pentestJobId: optionalKey(optionalRestJsonMember(Schema_String)),
    environmentId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    riskLevel: optionalKey(optionalRestJsonMember(PentestRiskLevel)),
    status: optionalKey(optionalRestJsonMember(PentestFindingStatus)),
    confidence: optionalKey(optionalRestJsonMember(PentestConfidenceLevel)),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    riskType: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListPentestFindingsInput = typeof ListPentestFindingsInput.Type;

export const ListPentestIntegratedResourcesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      environmentId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      integrationId: optionalKey(optionalRestJsonMember(Schema_String)),
      resourceType: optionalKey(optionalRestJsonMember(PentestResourceType)),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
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

export type ListPentestIntegratedResourcesInput =
  typeof ListPentestIntegratedResourcesInput.Type;

export const ListPentestJobTasksInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    environmentId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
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
    pentestJobId: Schema_String,
    stepName: optionalKey(optionalRestJsonMember(PentestStepName)),
    categoryName: optionalKey(optionalRestJsonMember(Schema_String)),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
  }),
);

export type ListPentestJobTasksInput = typeof ListPentestJobTasksInput.Type;

export const ListPentestJobsInput = /* @__PURE__ */ initializeSchema(() =>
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
    pentestId: Schema_String,
    environmentId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    jobType: optionalKey(optionalRestJsonMember(PentestJobType)),
  }),
);

export type ListPentestJobsInput = typeof ListPentestJobsInput.Type;

export const StartPentestJobInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    environmentId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    pentestId: Schema_String,
    jobType: optionalKey(optionalRestJsonMember(PentestJobType)),
    selectedFindingIds: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }),
);

export type StartPentestJobInput = typeof StartPentestJobInput.Type;

export const ListPentestsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      pentestSummaries: optionalKey(
        optionalRestJsonMember(Schema_Array(PentestSummary)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
);

export type ListPentestsResponseContent =
  typeof ListPentestsResponseContent.Type;

export const ListSupplyChainPoliciesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      policyType: optionalKey(optionalRestJsonMember(SupplyChainPolicyType)),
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
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
);

export type ListSupplyChainPoliciesRequest =
  typeof ListSupplyChainPoliciesRequest.Type;

export const PolicySummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
    policyType: SupplyChainPolicyType,
    arn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_13,
    ),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_24,
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "PolicySummary" }),
);

export type PolicySummary = typeof PolicySummary.Type;

export const ManagedPolicySummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
    policyType: SupplyChainPolicyType,
    arn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_19,
    ),
    managedBy: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_20,
    ),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_24,
    ),
  }).annotate({ identifier: "ManagedPolicySummary" }),
);

export type ManagedPolicySummary = typeof ManagedPolicySummary.Type;

export const StartIntegrationAuthorizationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      providerType: IntegrationAuthorizationProviderType,
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
    }),
  );

export type StartIntegrationAuthorizationInput =
  typeof StartIntegrationAuthorizationInput.Type;

export const StartIntegrationAuthorizationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      state: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(1024),
      ),
      codeChallenge: Schema_String.check(
        isMinCodePoints(43),
        isMaxCodePoints(128),
        schemaPattern_22,
      ),
      codeChallengeMethod: OAuthCodeChallengeMethod,
      expiresAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type StartIntegrationAuthorizationResponseContent =
  typeof StartIntegrationAuthorizationResponseContent.Type;

export const StartPentestJobResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      title: optionalKey(optionalRestJsonMember(Schema_String)),
      status: optionalKey(optionalRestJsonMember(PentestJobStatus)),
      createdAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      updatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      pentestId: optionalKey(optionalRestJsonMember(Schema_String)),
      pentestJobId: optionalKey(optionalRestJsonMember(Schema_String)),
      environmentId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type StartPentestJobResponseContent =
  typeof StartPentestJobResponseContent.Type;

export const StartPentestThreatModelRunResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      pentestThreatModelRunId: Schema_String,
      pentestId: optionalKey(optionalRestJsonMember(Schema_String)),
      environmentId: optionalKey(optionalRestJsonMember(Schema_String)),
      title: optionalKey(optionalRestJsonMember(Schema_String)),
      status: optionalKey(optionalRestJsonMember(PentestJobStatus)),
      createdAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      updatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
  );

export type StartPentestThreatModelRunResponseContent =
  typeof StartPentestThreatModelRunResponseContent.Type;

export const PentestJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pentestJobId: Schema_String,
    pentestId: Schema_String,
    title: optionalKey(optionalRestJsonMember(Schema_String)),
    status: optionalKey(optionalRestJsonMember(PentestJobStatus)),
    createdAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    jobType: optionalKey(optionalRestJsonMember(PentestJobType)),
  }).annotate({ identifier: "PentestJobSummary" }),
);

export type PentestJobSummary = typeof PentestJobSummary.Type;

export const PentestThreatModelRunSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      pentestThreatModelRunId: Schema_String,
      pentestId: Schema_String,
      environmentId: optionalKey(optionalRestJsonMember(Schema_String)),
      title: optionalKey(optionalRestJsonMember(Schema_String)),
      status: optionalKey(optionalRestJsonMember(PentestJobStatus)),
      createdAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      updatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }).annotate({ identifier: "PentestThreatModelRunSummary" }),
);

export type PentestThreatModelRunSummary =
  typeof PentestThreatModelRunSummary.Type;

export const PentestFindingSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    findingId: Schema_String,
    environmentId: Schema_String,
    pentestId: optionalKey(optionalRestJsonMember(Schema_String)),
    pentestJobId: optionalKey(optionalRestJsonMember(Schema_String)),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    status: optionalKey(optionalRestJsonMember(PentestFindingStatus)),
    riskType: optionalKey(optionalRestJsonMember(Schema_String)),
    riskLevel: optionalKey(optionalRestJsonMember(PentestRiskLevel)),
    confidence: optionalKey(optionalRestJsonMember(PentestConfidenceLevel)),
    createdAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    validationStatus: optionalKey(
      optionalRestJsonMember(PentestFindingValidationStatus),
    ),
  }).annotate({ identifier: "PentestFindingSummary" }),
);

export type PentestFindingSummary = typeof PentestFindingSummary.Type;

export const PentestTaskSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    taskId: Schema_String,
    pentestId: optionalKey(optionalRestJsonMember(Schema_String)),
    pentestJobId: optionalKey(optionalRestJsonMember(Schema_String)),
    environmentId: optionalKey(optionalRestJsonMember(Schema_String)),
    title: optionalKey(optionalRestJsonMember(Schema_String)),
    riskType: optionalKey(optionalRestJsonMember(PentestRiskType)),
    executionStatus: optionalKey(
      optionalRestJsonMember(PentestTaskExecutionStatus),
    ),
    createdAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    taskHours: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "PentestTaskSummary" }),
);

export type PentestTaskSummary = typeof PentestTaskSummary.Type;

export const PentestThreat = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    threatId: optionalKey(optionalRestJsonMember(Schema_String)),
    pentestThreatModelRunId: optionalKey(optionalRestJsonMember(Schema_String)),
    title: optionalKey(optionalRestJsonMember(Schema_String)),
    statement: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    severity: optionalKey(optionalRestJsonMember(PentestThreatSeverity)),
    status: optionalKey(optionalRestJsonMember(PentestThreatStatus)),
    threatSource: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    prerequisites: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    threatAction: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    threatImpact: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    impactedAssets: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).annotate({ format: "password" }),
      ),
    ),
    anchor: optionalKey(optionalRestJsonMember(PentestThreatAnchorShape)),
    evidence: optionalKey(
      optionalRestJsonMember(Schema_Array(PentestThreatEvidenceShape)),
    ),
    stride: optionalKey(optionalRestJsonMember(Schema_Array(StrideCategory))),
    recommendation: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    createdBy: optionalKey(optionalRestJsonMember(PentestThreatActor)),
    createdAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "PentestThreat" }),
);

export type PentestThreat = typeof PentestThreat.Type;

export const PentestThreatSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    threatId: optionalKey(optionalRestJsonMember(Schema_String)),
    pentestThreatModelRunId: optionalKey(optionalRestJsonMember(Schema_String)),
    title: optionalKey(optionalRestJsonMember(Schema_String)),
    statement: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    severity: optionalKey(optionalRestJsonMember(PentestThreatSeverity)),
    status: optionalKey(optionalRestJsonMember(PentestThreatStatus)),
    stride: optionalKey(optionalRestJsonMember(Schema_Array(StrideCategory))),
    createdBy: optionalKey(optionalRestJsonMember(PentestThreatActor)),
    createdAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "PentestThreatSummary" }),
);

export type PentestThreatSummary = typeof PentestThreatSummary.Type;

export const CodeScanSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scanRunId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    status: ScanStatus,
    origin: ScanOrigin,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    completedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    failureMessage: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    failureStage: optionalKey(optionalRestJsonMember(ScanFailureStage)),
  }).annotate({ identifier: "CodeScanSummary" }),
);

export type CodeScanSummary = typeof CodeScanSummary.Type;

export const CodeScanData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scanRunId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    status: ScanStatus,
    origin: ScanOrigin,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    completedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    failureMessage: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    failureStage: optionalKey(optionalRestJsonMember(ScanFailureStage)),
  }).annotate({ identifier: "CodeScanData" }),
);

export type CodeScanData = typeof CodeScanData.Type;

export const SupplyChainPolicyException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_24,
    ),
    policyArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_25,
    ),
    ruleIds: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).check(isMinLength(1), isMaxLength(100)),
    package: PackageIdentity,
    justification: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    expiresAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "SupplyChainPolicyException" }),
);

export type SupplyChainPolicyException = typeof SupplyChainPolicyException.Type;

export const FindingValidation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    verdict: FindingVerdict,
    blockingReason: optionalKey(optionalRestJsonMember(FindingBlockingReason)),
    confidence: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    rationale: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(65536)),
      ),
    ),
    severityAdjustment: optionalKey(
      optionalRestJsonMember(FindingSeverityAdjustment),
    ),
    mitigatingControls: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ).check(isMinLength(0), isMaxLength(256)),
      ),
    ),
    preconditions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ).check(isMinLength(0), isMaxLength(256)),
      ),
    ),
    evidence: optionalKey(
      optionalRestJsonMember(
        Schema_Array(FindingEvidence).check(isMinLength(0), isMaxLength(64)),
      ),
    ),
  }).annotate({ identifier: "FindingValidation" }),
);

export type FindingValidation = typeof FindingValidation.Type;

export const FindingVulnerability = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    title: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(65536)),
      ),
    ),
    cweId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    cweCaption: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
    additionalCweIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        ).check(isMinLength(0), isMaxLength(64)),
      ),
    ),
    cveId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    cvssBaseScore: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    fixCoverage: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
    fixCoverageId: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    locations: optionalKey(
      optionalRestJsonMember(
        Schema_Array(FindingLocation).check(isMinLength(0), isMaxLength(64)),
      ),
    ),
    remediation: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(65536)),
      ),
    ),
    remediationReferences: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ).check(isMinLength(0), isMaxLength(256)),
      ),
    ),
    code: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(32768)),
      ),
    ),
    details: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(65536)),
      ),
    ),
    affectedPackages: optionalKey(
      optionalRestJsonMember(
        Schema_Array(AffectedPackage).check(isMinLength(0), isMaxLength(256)),
      ),
    ),
  }).annotate({ identifier: "FindingVulnerability" }),
);

export type FindingVulnerability = typeof FindingVulnerability.Type;

export const FindingPosture = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    application: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
    applicationUid: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
    applicationVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
    control: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(65536)),
      ),
    ),
    standards: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ).check(isMinLength(0), isMaxLength(256)),
      ),
    ),
    requirements: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ).check(isMinLength(0), isMaxLength(256)),
      ),
    ),
    checks: optionalKey(
      optionalRestJsonMember(
        Schema_Array(FindingComplianceCheck).check(
          isMinLength(0),
          isMaxLength(256),
        ),
      ),
    ),
    status: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
    statusId: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    remediation: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(65536)),
      ),
    ),
    remediationReferences: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ).check(isMinLength(0), isMaxLength(256)),
      ),
    ),
  }).annotate({ identifier: "FindingPosture" }),
);

export type FindingPosture = typeof FindingPosture.Type;

export const CodeSourceRepository = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    integrationId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_9,
    ),
    provider: CodeSourceRepositoryProvider,
    repository: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    workspaceName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_26,
    ),
    commitSha: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(40),
          isMaxCodePoints(40),
          schemaPattern_27,
        ),
      ),
    ),
    branch: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
  }).annotate({ identifier: "CodeSourceRepository" }),
);

export type CodeSourceRepository = typeof CodeSourceRepository.Type;

export const IssuePatchDelivery = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: IssuePatchDeliveryStatus,
    patchCount: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    succeededCount: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    failedCount: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    failureReasons: optionalKey(
      optionalRestJsonMember(
        Schema_Array(DeliveryReason).check(
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    skippedReasons: optionalKey(
      optionalRestJsonMember(
        Schema_Array(DeliveryReason).check(
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
  }).annotate({ identifier: "IssuePatchDelivery" }),
);

export type IssuePatchDelivery = typeof IssuePatchDelivery.Type;

export const KubernetesClusterRoleUpdate = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          set: KubernetesClusterRoleConfiguration,
        }).annotate({ title: "set" }),
        Struct({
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
    Union(
      [
        Struct({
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

export const PentestVerificationScript = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scriptType: optionalKey(optionalRestJsonMember(Schema_String)),
    scriptUrl: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    instructions: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    envVars: optionalKey(
      optionalRestJsonMember(Schema_Array(PentestVerificationScriptEnvVar)),
    ),
  }).annotate({ identifier: "PentestVerificationScript" }),
);

export type PentestVerificationScript = typeof PentestVerificationScript.Type;

export const PentestLogLocation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    logType: optionalKey(optionalRestJsonMember(PentestLogType)),
    cloudWatchLog: optionalKey(optionalRestJsonMember(PentestCloudWatchLog)),
  }).annotate({ identifier: "PentestLogLocation" }),
);

export type PentestLogLocation = typeof PentestLogLocation.Type;

export const PentestExecutionContext = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    contextType: optionalKey(optionalRestJsonMember(PentestContextType)),
    context: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    timestamp: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "PentestExecutionContext" }),
);

export type PentestExecutionContext = typeof PentestExecutionContext.Type;

export const PentestTrustedCaCertificate = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      source: PentestCaCertificateSource,
    }).annotate({
      identifier: "PentestTrustedCaCertificate",
      format: "password",
    }),
);

export type PentestTrustedCaCertificate =
  typeof PentestTrustedCaCertificate.Type;

export const PentestStep = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(optionalRestJsonMember(PentestStepName)),
    status: optionalKey(optionalRestJsonMember(PentestStepStatus)),
    createdAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "PentestStep" }),
);

export type PentestStep = typeof PentestStep.Type;

export const PentestErrorInformation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    code: optionalKey(optionalRestJsonMember(PentestErrorCode)),
    message: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "PentestErrorInformation" }),
);

export type PentestErrorInformation = typeof PentestErrorInformation.Type;

export const GitHubConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    authorization: optionalKey(
      optionalRestJsonMember(GitHubAuthorizationConfiguration),
    ),
    organizationName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(39),
          schemaPattern_32,
        ),
      ),
    ),
    accessToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(4096),
        ),
      ),
    ),
  }).annotate({ identifier: "GitHubConfiguration" }),
);

export type GitHubConfiguration = typeof GitHubConfiguration.Type;

export const GitLabConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    instanceUrl: Schema_String.check(
      isMinCodePoints(9),
      isMaxCodePoints(2083),
      schemaPattern_33,
    ),
    targetType: GitLabTargetType,
    targetPath: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_34,
    ),
    accessToken: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(512),
    ),
  }).annotate({ identifier: "GitLabConfiguration" }),
);

export type GitLabConfiguration = typeof GitLabConfiguration.Type;

export const PentestNetworkTrafficRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    effect: optionalKey(
      optionalRestJsonMember(PentestNetworkTrafficRuleEffect),
    ),
    pattern: optionalKey(optionalRestJsonMember(Schema_String)),
    networkTrafficRuleType: optionalKey(
      optionalRestJsonMember(PentestNetworkTrafficRuleType),
    ),
  }).annotate({ identifier: "PentestNetworkTrafficRule" }),
);

export type PentestNetworkTrafficRule = typeof PentestNetworkTrafficRule.Type;

export const TargetDomainDnsVerification = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      token: optionalKey(optionalRestJsonMember(Schema_String)),
      dnsRecordName: optionalKey(optionalRestJsonMember(Schema_String)),
      dnsRecordType: optionalKey(
        optionalRestJsonMember(TargetDomainDnsRecordType),
      ),
    }).annotate({ identifier: "TargetDomainDnsVerification" }),
);

export type TargetDomainDnsVerification =
  typeof TargetDomainDnsVerification.Type;

export const RemediationProposalBody = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    patch: Schema_String.check(isMinLength(1), isMaxCodePoints(5242880)),
    format: optionalKey(optionalRestJsonMember(PatchFormat)),
    filename: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    patchSha256: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(64),
          isMaxCodePoints(64),
          schemaPattern_37,
        ),
      ),
    ),
  }).annotate({ identifier: "RemediationProposalBody" }),
);

export type RemediationProposalBody = typeof RemediationProposalBody.Type;

export const GitLabDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    instanceUrl: Schema_String.check(
      isMinCodePoints(9),
      isMaxCodePoints(2083),
      schemaPattern_33,
    ),
    targetType: GitLabTargetType,
    targetPath: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_34,
    ),
    tokenRotation: GitLabTokenRotation,
    expiresAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "GitLabDetails" }),
);

export type GitLabDetails = typeof GitLabDetails.Type;

export const PentestProviderResourceCapabilities =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          github: PentestGitHubResourceCapabilities,
        }).annotate({ title: "github" }),
        Struct({
          gitlab: PentestGitLabResourceCapabilities,
        }).annotate({ title: "gitlab" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "PentestProviderResourceCapabilities" }),
  );

export type PentestProviderResourceCapabilities =
  typeof PentestProviderResourceCapabilities.Type;

export const PentestIntegratedResource = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        githubRepository: PentestGitHubRepositoryResource,
      }).annotate({ title: "githubRepository" }),
      Struct({
        gitlabRepository: PentestGitLabRepositoryResource,
      }).annotate({ title: "gitlabRepository" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "PentestIntegratedResource" }),
);

export type PentestIntegratedResource = typeof PentestIntegratedResource.Type;

export const PentestCodeRemediationTaskDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      repoName: optionalKey(optionalRestJsonMember(Schema_String)),
      codeDiffLink: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      pullRequestLink: optionalKey(optionalRestJsonMember(Schema_String)),
      status: optionalKey(
        optionalRestJsonMember(PentestCodeRemediationJobStatus),
      ),
      statusCode: optionalKey(optionalRestJsonMember(Schema_String)),
      statusReason: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "PentestCodeRemediationTaskDetails" }),
  );

export type PentestCodeRemediationTaskDetails =
  typeof PentestCodeRemediationTaskDetails.Type;

export const PentestAuthentication = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    providerType: optionalKey(
      optionalRestJsonMember(PentestAuthenticationProviderType),
    ),
    value: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "PentestAuthentication" }),
);

export type PentestAuthentication = typeof PentestAuthentication.Type;

export const EnvironmentSourceConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      s3Sources: optionalKey(
        optionalRestJsonMember(
          Schema_Array(EnvironmentS3IntegrationSource).check(
            isMinLength(1),
            isMaxLength(1),
          ),
        ),
      ),
      repositorySources: optionalKey(
        optionalRestJsonMember(
          Schema_Array(EnvironmentRepositorySource).check(
            isMinLength(1),
            isMaxLength(100),
          ),
        ),
      ),
    }).annotate({ identifier: "EnvironmentSourceConfiguration" }),
);

export type EnvironmentSourceConfiguration =
  typeof EnvironmentSourceConfiguration.Type;

export const EnvironmentConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    network: optionalKey(
      optionalRestJsonMember(EnvironmentNetworkConfiguration),
    ),
    scanFrequency: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(64),
          schemaPattern_38,
        ),
      ),
    ),
    patchCreationPolicy: optionalKey(
      optionalRestJsonMember(PatchCreationPolicy),
    ),
    focusMode: optionalKey(optionalRestJsonMember(FocusMode)),
    issueBudget: optionalKey(optionalRestJsonMember(IssueBudget)),
  }).annotate({ identifier: "EnvironmentConfiguration" }),
);

export type EnvironmentConfiguration = typeof EnvironmentConfiguration.Type;

export const PentestAwsResources = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vpcs: optionalKey(
      optionalRestJsonMember(
        Schema_Array(PentestVpc).check(
          isMinLength(0),
          isMaxLength(5),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    logGroups: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1024),
            schemaPattern_39,
          ),
        ).check(
          isMinLength(0),
          isMaxLength(10),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    s3Buckets: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_40,
          ),
        ).check(
          isMinLength(0),
          isMaxLength(10),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    secretArns: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1024),
            schemaPattern_41,
          ),
        ).check(
          isMinLength(0),
          isMaxLength(100),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    lambdaFunctionArns: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_42,
          ),
        ).check(
          isMinLength(0),
          isMaxLength(100),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    iamRoles: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1024),
            schemaPattern_12,
          ),
        ).check(
          isMinLength(0),
          isMaxLength(5),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
  }).annotate({ identifier: "PentestAwsResources" }),
);

export type PentestAwsResources = typeof PentestAwsResources.Type;

export const FlowVerdict = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    flowId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    verdict: FlowVerdictValue,
    confidence: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    evidence: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ).check(isMinLength(1), isMaxLength(50)),
      ),
    ),
  }).annotate({ identifier: "FlowVerdict" }),
);

export type FlowVerdict = typeof FlowVerdict.Type;

export const ValidationExploitArtifact = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    payload: Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
    targetUrl: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    httpMethod: ArtifactHttpMethod,
    headers: optionalKey(optionalRestJsonMember(ArtifactHeaders)),
    responseStatus: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    responseSnippet: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(16384)),
      ),
    ),
    effect: ExploitEffect,
  }).annotate({ identifier: "ValidationExploitArtifact" }),
);

export type ValidationExploitArtifact = typeof ValidationExploitArtifact.Type;

export const ValidationSourceAnalysis = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    summary: Schema_String.check(isMinLength(1), isMaxCodePoints(16384)),
    inferredEffect: optionalKey(optionalRestJsonMember(ExploitEffect)),
    diagram: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(16384)),
      ),
    ),
    references: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ValidationSourceReference).check(
          isMinLength(1),
          isMaxLength(64),
        ),
      ),
    ),
  }).annotate({ identifier: "ValidationSourceAnalysis" }),
);

export type ValidationSourceAnalysis = typeof ValidationSourceAnalysis.Type;

export const PentestGitHubRepositoryMetadata = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(100),
        schemaPattern_30,
      ),
      providerResourceId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(200),
        schemaPattern_30,
      ),
      owner: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(40),
        schemaPattern_30,
      ),
      reference: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(244),
            schemaPattern_44,
          ),
        ),
      ),
      instanceUrl: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(8),
            isMaxCodePoints(2048),
            schemaPattern_45,
          ),
        ),
      ),
      accessType: optionalKey(
        optionalRestJsonMember(PentestRepositoryAccessType),
      ),
    }).annotate({ identifier: "PentestGitHubRepositoryMetadata" }),
);

export type PentestGitHubRepositoryMetadata =
  typeof PentestGitHubRepositoryMetadata.Type;

export const PentestGitLabRepositoryMetadata = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(100),
        schemaPattern_30,
      ),
      providerResourceId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(200),
        schemaPattern_30,
      ),
      namespace: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_44,
      ),
      reference: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(244),
            schemaPattern_44,
          ),
        ),
      ),
      instanceUrl: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(8),
            isMaxCodePoints(2048),
            schemaPattern_45,
          ),
        ),
      ),
      accessType: optionalKey(
        optionalRestJsonMember(PentestRepositoryAccessType),
      ),
    }).annotate({ identifier: "PentestGitLabRepositoryMetadata" }),
);

export type PentestGitLabRepositoryMetadata =
  typeof PentestGitLabRepositoryMetadata.Type;

export const ValidationProofCode = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    proofCode: Schema_Array(ValidationProofMaterial).check(
      isMinLength(1),
      isMaxLength(64),
    ),
    command: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(131072),
          schemaPattern_52,
        ),
      ),
    ),
    workingDirectory: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
  }).annotate({ identifier: "ValidationProofCode" }),
);

export type ValidationProofCode = typeof ValidationProofCode.Type;

export const ValidationProofResultMaterial = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      path: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      change: ValidationProofResultChange,
      before: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(131072)),
        ),
      ),
      after: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(131072)),
        ),
      ),
    }).annotate({ identifier: "ValidationProofResultMaterial" }),
);

export type ValidationProofResultMaterial =
  typeof ValidationProofResultMaterial.Type;

export const SignalComputation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    likelihoodBand: optionalKey(optionalRestJsonMember(SignalBand)),
    impactBand: optionalKey(optionalRestJsonMember(SignalBand)),
    barriers: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "SignalComputation" }),
);

export type SignalComputation = typeof SignalComputation.Type;

export const SignalExploitability = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    verdict: optionalKey(optionalRestJsonMember(ExploitabilityVerdict)),
    reachedCrownJewels: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    highestLayerReached: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    confidenceTier: optionalKey(
      optionalRestJsonMember(ValidationConfidenceTier),
    ),
    scriptable: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    sourceValidationArtifactId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
  }).annotate({ identifier: "SignalExploitability" }),
);

export type SignalExploitability = typeof SignalExploitability.Type;

export const DestinationTarget = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        s3: S3Target,
      }).annotate({ title: "s3" }),
      Struct({
        github: GitHubTarget,
      }).annotate({ title: "github" }),
      Struct({
        gitlab: GitLabTarget,
      }).annotate({ title: "gitlab" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "DestinationTarget" }),
);

export type DestinationTarget = typeof DestinationTarget.Type;

export const DeliveredChangeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    state: DeliveredChangeRequestState,
    mergedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    closedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    checkedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "DeliveredChangeRequest" }),
);

export type DeliveredChangeRequest = typeof DeliveredChangeRequest.Type;

export const ConditionValue = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        packageIdentity: PackageIdentity,
      }).annotate({ title: "packageIdentity" }),
      Struct({
        severity: InspectorSeverity,
      }).annotate({ title: "severity" }),
      Struct({
        stringValue: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      }).annotate({ title: "stringValue" }),
      Struct({
        stringSet: Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ).check(
          isMinLength(1),
          isMaxLength(20),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      }).annotate({ title: "stringSet" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ConditionValue" }),
);

export type ConditionValue = typeof ConditionValue.Type;

export const SignalPrecondition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    value: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    basis: optionalKey(optionalRestJsonMember(SignalBasis)),
    reason: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      ),
    ),
    missingInfo: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      ),
    ),
  }).annotate({ identifier: "SignalPrecondition" }),
);

export type SignalPrecondition = typeof SignalPrecondition.Type;

export const SignalAccessPrecondition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    value: optionalKey(optionalRestJsonMember(SignalAccessLevel)),
    basis: optionalKey(optionalRestJsonMember(SignalBasis)),
    reason: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      ),
    ),
    missingInfo: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      ),
    ),
  }).annotate({ identifier: "SignalAccessPrecondition" }),
);

export type SignalAccessPrecondition = typeof SignalAccessPrecondition.Type;

export const SignalAttackerGainsDimension = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      value: optionalKey(optionalRestJsonMember(SignalAttackerGains)),
      basis: optionalKey(optionalRestJsonMember(SignalBasis)),
      reason: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
      missingInfo: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
        ),
      ),
    }).annotate({ identifier: "SignalAttackerGainsDimension" }),
);

export type SignalAttackerGainsDimension =
  typeof SignalAttackerGainsDimension.Type;

export const SignalBlastRadiusDimension = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    value: optionalKey(optionalRestJsonMember(SignalBlastRadius)),
    basis: optionalKey(optionalRestJsonMember(SignalBasis)),
    reason: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      ),
    ),
    missingInfo: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      ),
    ),
  }).annotate({ identifier: "SignalBlastRadiusDimension" }),
);

export type SignalBlastRadiusDimension = typeof SignalBlastRadiusDimension.Type;

export const SignalTargetValueDimension = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    value: optionalKey(optionalRestJsonMember(SignalTargetValue)),
    basis: optionalKey(optionalRestJsonMember(SignalBasis)),
    reason: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      ),
    ),
    missingInfo: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      ),
    ),
  }).annotate({ identifier: "SignalTargetValueDimension" }),
);

export type SignalTargetValueDimension = typeof SignalTargetValueDimension.Type;

export const ListCollectorsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      items: Schema_Array(CollectorSummary).check(
        isMinLength(0),
        isMaxLength(1),
      ),
    }),
);

export type ListCollectorsResponseContent =
  typeof ListCollectorsResponseContent.Type;

export const ListAssociatedEnvironmentsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      associatedEnvironments: Schema_Array(AssociatedEnvironment).check(
        isMinLength(0),
        isMaxLength(100),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListAssociatedEnvironmentsResponseContent =
  typeof ListAssociatedEnvironmentsResponseContent.Type;

export const ListEnvironmentsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      items: Schema_Array(EnvironmentListEntry),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
);

export type ListEnvironmentsResponseContent =
  typeof ListEnvironmentsResponseContent.Type;

export const DecisionEvidence = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        mandatoryBaseline: MandatoryBaselineEvidence,
      }).annotate({ title: "mandatoryBaseline" }),
      Struct({
        policyRuleMatch: PolicyRuleMatchEvidence,
      }).annotate({ title: "policyRuleMatch" }),
      Struct({
        policyException: PolicyExceptionEvidence,
      }).annotate({ title: "policyException" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "DecisionEvidence" }),
);

export type DecisionEvidence = typeof DecisionEvidence.Type;

export const ListPackageDecisionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      decisions: Schema_Array(PackageDecisionSummary).check(isMaxLength(100)),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListPackageDecisionsResponseContent =
  typeof ListPackageDecisionsResponseContent.Type;

export const ListSupplyChainPolicyExceptionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      exceptions: Schema_Array(PolicyExceptionSummary).check(isMaxLength(100)),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListSupplyChainPolicyExceptionsResponseContent =
  typeof ListSupplyChainPolicyExceptionsResponseContent.Type;

export const ListTargetDomainsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      targetDomainSummaries: optionalKey(
        optionalRestJsonMember(Schema_Array(TargetDomainSummary)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListTargetDomainsResponseContent =
  typeof ListTargetDomainsResponseContent.Type;

export const ListCodeIssueArtifactsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: Schema_Array(IssueArtifactItem),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListCodeIssueArtifactsResponseContent =
  typeof ListCodeIssueArtifactsResponseContent.Type;

export const PolicyListEntry = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        policy: PolicySummary,
      }).annotate({ title: "policy" }),
      Struct({
        managedPolicy: ManagedPolicySummary,
      }).annotate({ title: "managedPolicy" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "PolicyListEntry" }),
);

export type PolicyListEntry = typeof PolicyListEntry.Type;

export const ListPentestJobsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      pentestJobSummaries: optionalKey(
        optionalRestJsonMember(Schema_Array(PentestJobSummary)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
);

export type ListPentestJobsResponseContent =
  typeof ListPentestJobsResponseContent.Type;

export const ListPentestThreatModelRunsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      pentestThreatModelRunSummaries: Schema_Array(
        PentestThreatModelRunSummary,
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListPentestThreatModelRunsResponseContent =
  typeof ListPentestThreatModelRunsResponseContent.Type;

export const ListPentestFindingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      findingsSummaries: optionalKey(
        optionalRestJsonMember(Schema_Array(PentestFindingSummary)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListPentestFindingsResponseContent =
  typeof ListPentestFindingsResponseContent.Type;

export const ListPentestJobTasksResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      taskSummaries: optionalKey(
        optionalRestJsonMember(Schema_Array(PentestTaskSummary)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListPentestJobTasksResponseContent =
  typeof ListPentestJobTasksResponseContent.Type;

export const BatchGetPentestThreatsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      threats: Schema_Array(PentestThreat),
      notFound: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }),
  );

export type BatchGetPentestThreatsResponseContent =
  typeof BatchGetPentestThreatsResponseContent.Type;

export const ListPentestThreatsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      threats: Schema_Array(PentestThreatSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListPentestThreatsResponseContent =
  typeof ListPentestThreatsResponseContent.Type;

export const CreateCodeScanResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      scan: CodeScanSummary,
    }),
);

export type CreateCodeScanResponseContent =
  typeof CreateCodeScanResponseContent.Type;

export const ListCodeScansResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      scans: Schema_Array(CodeScanSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
);

export type ListCodeScansResponseContent =
  typeof ListCodeScansResponseContent.Type;

export const GetCodeScanResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scan: CodeScanData,
  }),
);

export type GetCodeScanResponseContent = typeof GetCodeScanResponseContent.Type;

export const CreateSupplyChainPolicyExceptionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      exception: SupplyChainPolicyException,
      tags: optionalKey(optionalRestJsonMember(TagMap)),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_6,
          ),
        ),
      ),
    }),
  );

export type CreateSupplyChainPolicyExceptionRequest =
  typeof CreateSupplyChainPolicyExceptionRequest.Type;

export const CreateSupplyChainPolicyExceptionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      arn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_14,
      ),
      exception: SupplyChainPolicyException,
      status: ExceptionStatus,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateSupplyChainPolicyExceptionResponseContent =
  typeof CreateSupplyChainPolicyExceptionResponseContent.Type;

export const GetSupplyChainPolicyExceptionResponseContent =
  CreateSupplyChainPolicyExceptionResponseContent;

export type GetSupplyChainPolicyExceptionResponseContent =
  typeof GetSupplyChainPolicyExceptionResponseContent.Type;

export const UpdateSupplyChainPolicyExceptionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      exception: SupplyChainPolicyException,
    }),
  );

export type UpdateSupplyChainPolicyExceptionRequest =
  typeof UpdateSupplyChainPolicyExceptionRequest.Type;

export const UpdateSupplyChainPolicyExceptionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      arn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_14,
      ),
      exception: SupplyChainPolicyException,
      status: ExceptionStatus,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type UpdateSupplyChainPolicyExceptionResponseContent =
  typeof UpdateSupplyChainPolicyExceptionResponseContent.Type;

export const GetCodeFindingResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      type: FindingType,
      title: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      severity: FindingSeverityId,
      summary: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(65536)),
        ),
      ),
      detailedDescription: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(65536)),
        ),
      ),
      category: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        ),
      ),
      subCategory: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        ),
      ),
      cweIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
          ).check(isMinLength(0), isMaxLength(64)),
        ),
      ),
      owaspCategory: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        ),
      ),
      mitigation: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(65536)),
        ),
      ),
      filePath: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
        ),
      ),
      lineNumber: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      cveId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        ),
      ),
      cvssBaseScore: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      affectedPackages: optionalKey(
        optionalRestJsonMember(
          Schema_Array(AffectedPackage).check(isMinLength(0), isMaxLength(256)),
        ),
      ),
      vulnerableCode: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(32768)),
        ),
      ),
      relevantInputs: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
          ).check(isMinLength(0), isMaxLength(256)),
        ),
      ),
      stepsToReproduce: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
          ).check(isMinLength(0), isMaxLength(256)),
        ),
      ),
      validation: optionalKey(optionalRestJsonMember(FindingValidation)),
      endLine: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      mitreTechniques: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
          ).check(isMinLength(0), isMaxLength(256)),
        ),
      ),
      remediationReferences: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
          ).check(isMinLength(0), isMaxLength(256)),
        ),
      ),
      ocsfClass: optionalKey(optionalRestJsonMember(FindingOcsfClass)),
      ocsfSchemaVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        ),
      ),
      productName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        ),
      ),
      productVendorName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        ),
      ),
      productVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        ),
      ),
      sourceStatus: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        ),
      ),
      sourceStatusId: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      firstSeenAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      findingTypes: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
          ).check(isMinLength(0), isMaxLength(256)),
        ),
      ),
      vulnerabilities: optionalKey(
        optionalRestJsonMember(
          Schema_Array(FindingVulnerability).check(
            isMinLength(0),
            isMaxLength(256),
          ),
        ),
      ),
      resources: optionalKey(
        optionalRestJsonMember(
          Schema_Array(FindingResource).check(isMinLength(0), isMaxLength(256)),
        ),
      ),
      posture: optionalKey(optionalRestJsonMember(FindingPosture)),
      findingId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      findingArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_7,
      ),
      environmentId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      source: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      sourceFindingId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
      ),
      reportedAt: Schema_String.annotate({ format: "date-time" }),
      status: FindingStatus,
      statusUpdatedAt: Schema_String.annotate({ format: "date-time" }),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      scanRunId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      statusMessage: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      discardReason: optionalKey(optionalRestJsonMember(FindingDiscardReason)),
      discardReasoning: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      duplicateOfIssueId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      createdIssueId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      completedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      sourceRepository: optionalKey(
        optionalRestJsonMember(CodeSourceRepository),
      ),
      notPursuedReason: optionalKey(optionalRestJsonMember(NotPursuedReason)),
    }),
);

export type GetCodeFindingResponseContent =
  typeof GetCodeFindingResponseContent.Type;

export const FindingSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    findingId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    findingArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_7,
    ),
    environmentId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    source: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    sourceFindingId: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    reportedAt: Schema_String.annotate({ format: "date-time" }),
    status: FindingStatus,
    statusUpdatedAt: Schema_String.annotate({ format: "date-time" }),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    scanRunId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
    statusMessage: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    discardReason: optionalKey(optionalRestJsonMember(FindingDiscardReason)),
    discardReasoning: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    duplicateOfIssueId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
    createdIssueId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
    completedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    sourceRepository: optionalKey(optionalRestJsonMember(CodeSourceRepository)),
    type: FindingType,
    title: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    severity: FindingSeverityId,
    category: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
    filePath: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
    ),
    notPursuedReason: optionalKey(optionalRestJsonMember(NotPursuedReason)),
  }).annotate({ identifier: "FindingSummary" }),
);

export type FindingSummary = typeof FindingSummary.Type;

export const IssueSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sourceRepository: optionalKey(optionalRestJsonMember(CodeSourceRepository)),
    issueId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    issueArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_15,
    ),
    name: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    severity: optionalKey(optionalRestJsonMember(IssueSeverity)),
    confidence: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    status: IssueStatus,
    phase: optionalKey(optionalRestJsonMember(IssuePhase)),
    statusReason: optionalKey(optionalRestJsonMember(IssueStatusReason)),
    statusMessage: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    statusUpdatedAt: Schema_String.annotate({ format: "date-time" }),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "IssueSummary" }),
);

export type IssueSummary = typeof IssueSummary.Type;

export const GetCodeIssueResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      sourceRepository: optionalKey(
        optionalRestJsonMember(CodeSourceRepository),
      ),
      issueId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      issueArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_15,
      ),
      name: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      synopsis: Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      severity: optionalKey(optionalRestJsonMember(IssueSeverity)),
      confidence: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      severityReasoning: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
        ),
      ),
      summary: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
      findingIds: Schema_Array(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ).check(isMinLength(1), isMaxLength(50)),
      status: IssueStatus,
      phase: optionalKey(optionalRestJsonMember(IssuePhase)),
      statusReason: optionalKey(optionalRestJsonMember(IssueStatusReason)),
      statusMessage: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      statusUpdatedAt: Schema_String.annotate({ format: "date-time" }),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      evidenceAvailability: optionalKey(
        optionalRestJsonMember(IssueEvidenceAvailability),
      ),
      patchDelivery: optionalKey(optionalRestJsonMember(IssuePatchDelivery)),
    }),
);

export type GetCodeIssueResponseContent =
  typeof GetCodeIssueResponseContent.Type;

export const UpdateCollectorInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    collectorId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    k8ClusterRole: optionalKey(
      optionalRestJsonMember(KubernetesClusterRoleUpdate),
    ),
  }),
);

export type UpdateCollectorInput = typeof UpdateCollectorInput.Type;

export const UpdateIntegrationInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    integrationId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_9,
    ),
    providerConfiguration: UpdateProviderConfiguration,
  }),
);

export type UpdateIntegrationInput = typeof UpdateIntegrationInput.Type;

export const PentestTask = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    categories: optionalKey(
      optionalRestJsonMember(Schema_Array(PentestCategory)),
    ),
    taskId: Schema_String,
    environmentId: optionalKey(optionalRestJsonMember(Schema_String)),
    pentestId: optionalKey(optionalRestJsonMember(Schema_String)),
    pentestJobId: optionalKey(optionalRestJsonMember(Schema_String)),
    title: optionalKey(optionalRestJsonMember(Schema_String)),
    description: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    riskType: optionalKey(optionalRestJsonMember(PentestRiskType)),
    createdAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    executionStatus: optionalKey(
      optionalRestJsonMember(PentestTaskExecutionStatus),
    ),
    logsLocation: optionalKey(optionalRestJsonMember(PentestLogLocation)),
    taskHours: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "PentestTask" }),
);

export type PentestTask = typeof PentestTask.Type;

export const PentestThreatModelRun = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pentestThreatModelRunId: optionalKey(optionalRestJsonMember(Schema_String)),
    pentestId: optionalKey(optionalRestJsonMember(Schema_String)),
    environmentId: optionalKey(optionalRestJsonMember(Schema_String)),
    title: optionalKey(optionalRestJsonMember(Schema_String)),
    status: optionalKey(optionalRestJsonMember(PentestJobStatus)),
    createdAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    executionStartTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    executionEndTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    sourceCode: optionalKey(
      optionalRestJsonMember(Schema_Array(PentestSourceCodeRepository)),
    ),
    integratedRepositories: optionalKey(
      optionalRestJsonMember(Schema_Array(PentestIntegratedRepository)),
    ),
    documents: optionalKey(
      optionalRestJsonMember(Schema_Array(PentestDocumentInfo)),
    ),
    errorInformation: optionalKey(
      optionalRestJsonMember(PentestErrorInformation),
    ),
    systemOverview: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "PentestThreatModelRun" }),
);

export type PentestThreatModelRun = typeof PentestThreatModelRun.Type;

export const ProviderConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        github: GitHubConfiguration,
      }).annotate({ title: "github" }),
      Struct({
        gitlab: GitLabConfiguration,
      }).annotate({ title: "gitlab" }),
      Struct({
        s3: S3Configuration,
      }).annotate({ title: "s3" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ProviderConfiguration" }),
);

export type ProviderConfiguration = typeof ProviderConfiguration.Type;

export const PentestNetworkTrafficConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      rules: optionalKey(
        optionalRestJsonMember(Schema_Array(PentestNetworkTrafficRule)),
      ),
      customHeaders: optionalKey(
        optionalRestJsonMember(Schema_Array(PentestCustomHeader)),
      ),
    }).annotate({ identifier: "PentestNetworkTrafficConfig" }),
);

export type PentestNetworkTrafficConfig =
  typeof PentestNetworkTrafficConfig.Type;

export const TargetDomainVerificationDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      method: optionalKey(optionalRestJsonMember(DomainVerificationMethod)),
      dnsTxt: optionalKey(optionalRestJsonMember(TargetDomainDnsVerification)),
      httpRoute: optionalKey(
        optionalRestJsonMember(TargetDomainHttpVerification),
      ),
    }).annotate({ identifier: "TargetDomainVerificationDetails" }),
);

export type TargetDomainVerificationDetails =
  typeof TargetDomainVerificationDetails.Type;

export const ProviderDetails = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        github: GitHubDetails,
      }).annotate({ title: "github" }),
      Struct({
        gitlab: GitLabDetails,
      }).annotate({ title: "gitlab" }),
      Struct({
        s3: S3Details,
      }).annotate({ title: "s3" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ProviderDetails" }),
);

export type ProviderDetails = typeof ProviderDetails.Type;

export const PentestIntegratedResourceInputItem =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      resource: PentestIntegratedResource,
      capabilities: optionalKey(
        optionalRestJsonMember(PentestProviderResourceCapabilities),
      ),
    }).annotate({ identifier: "PentestIntegratedResourceInputItem" }),
  );

export type PentestIntegratedResourceInputItem =
  typeof PentestIntegratedResourceInputItem.Type;

export const PentestCodeRemediationTask = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: PentestCodeRemediationTaskStatus,
    statusReason: optionalKey(optionalRestJsonMember(Schema_String)),
    taskDetails: optionalKey(
      optionalRestJsonMember(Schema_Array(PentestCodeRemediationTaskDetails)),
    ),
  }).annotate({ identifier: "PentestCodeRemediationTask" }),
);

export type PentestCodeRemediationTask = typeof PentestCodeRemediationTask.Type;

export const PentestActor = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identifier: optionalKey(optionalRestJsonMember(Schema_String)),
    uris: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    authentication: optionalKey(optionalRestJsonMember(PentestAuthentication)),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    enableEmailMfa: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    mfaForwardingAddress: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "PentestActor" }),
);

export type PentestActor = typeof PentestActor.Type;

export const CreateCodeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sourceConfiguration: optionalKey(
      optionalRestJsonMember(EnvironmentSourceConfiguration),
    ),
    environmentConfiguration: optionalKey(
      optionalRestJsonMember(EnvironmentConfiguration),
    ),
  }).annotate({ identifier: "CreateCodeConfiguration" }),
);

export type CreateCodeConfiguration = typeof CreateCodeConfiguration.Type;

export const CodeConfigurationDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    collectorDetails: optionalKey(optionalRestJsonMember(CollectorDetails)),
    sourceConfiguration: optionalKey(
      optionalRestJsonMember(EnvironmentSourceConfiguration),
    ),
    environmentConfiguration: optionalKey(
      optionalRestJsonMember(EnvironmentConfiguration),
    ),
    latestScan: optionalKey(optionalRestJsonMember(CodeScanSummary)),
  }).annotate({ identifier: "CodeConfigurationDetails" }),
);

export type CodeConfigurationDetails = typeof CodeConfigurationDetails.Type;

export const UpdateCodeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sourceConfiguration: optionalKey(
      optionalRestJsonMember(EnvironmentSourceConfiguration),
    ),
    environmentConfiguration: optionalKey(
      optionalRestJsonMember(EnvironmentConfiguration),
    ),
  }).annotate({ identifier: "UpdateCodeConfiguration" }),
);

export type UpdateCodeConfiguration = typeof UpdateCodeConfiguration.Type;

export const PentestConfigurationInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    awsResources: optionalKey(optionalRestJsonMember(PentestAwsResources)),
    targetDomainIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_31,
          ),
        ).check(
          isMinLength(0),
          isMaxLength(20),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
  }).annotate({ identifier: "PentestConfigurationInput" }),
);

export type PentestConfigurationInput = typeof PentestConfigurationInput.Type;

export const PentestConfigurationDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      awsResources: optionalKey(optionalRestJsonMember(PentestAwsResources)),
      targetDomainIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(128),
              schemaPattern_31,
            ),
          ).check(
            isMinLength(0),
            isMaxLength(20),
            isUnique().annotate({ expected: "an array with unique items" }),
          ),
        ),
      ),
      updatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }).annotate({ identifier: "PentestConfigurationDetails" }),
);

export type PentestConfigurationDetails =
  typeof PentestConfigurationDetails.Type;

export const PerFindingResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    findingId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    exploitable: ExploitabilityVerdict,
    confidence: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    flowVerdicts: optionalKey(
      optionalRestJsonMember(
        Schema_Array(FlowVerdict).check(isMinLength(1), isMaxLength(50)),
      ),
    ),
    reasoningChain: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ReasoningStep).check(isMinLength(1), isMaxLength(50)),
      ),
    ),
    exploitArtifact: optionalKey(
      optionalRestJsonMember(ValidationExploitArtifact),
    ),
  }).annotate({ identifier: "PerFindingResult" }),
);

export type PerFindingResult = typeof PerFindingResult.Type;

export const PentestIntegratedResourceMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          githubRepository: PentestGitHubRepositoryMetadata,
        }).annotate({ title: "githubRepository" }),
        Struct({
          gitlabRepository: PentestGitLabRepositoryMetadata,
        }).annotate({ title: "gitlabRepository" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "PentestIntegratedResourceMetadata" }),
  );

export type PentestIntegratedResourceMetadata =
  typeof PentestIntegratedResourceMetadata.Type;

export const ValidationExecutedProof = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    code: ValidationProofCode,
    output: optionalKey(optionalRestJsonMember(ValidationProofOutput)),
    observedEffect: optionalKey(optionalRestJsonMember(ExploitEffect)),
    setting: optionalKey(optionalRestJsonMember(ValidationProofSetting)),
    resultMaterials: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ValidationProofResultMaterial).check(
          isMinLength(0),
          isMaxLength(32),
        ),
      ),
    ),
  }).annotate({ identifier: "ValidationExecutedProof" }),
);

export type ValidationExecutedProof = typeof ValidationExecutedProof.Type;

export const PatchDelivery = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: DeliveryStatus,
    target: optionalKey(optionalRestJsonMember(DestinationTarget)),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    changeRequest: optionalKey(optionalRestJsonMember(DeliveredChangeRequest)),
  }).annotate({ identifier: "PatchDelivery" }),
);

export type PatchDelivery = typeof PatchDelivery.Type;

export const Condition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    signal: Signal,
    operator: Operator,
    value: optionalKey(optionalRestJsonMember(ConditionValue)),
  }).annotate({ identifier: "Condition" }),
);

export type Condition = typeof Condition.Type;

export const SignalPreconditions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    reachableFromAttacker: optionalKey(
      optionalRestJsonMember(SignalPrecondition),
    ),
    configurationNeeded: optionalKey(
      optionalRestJsonMember(SignalPrecondition),
    ),
    accessLevel: optionalKey(optionalRestJsonMember(SignalAccessPrecondition)),
    userInteractionRequired: optionalKey(
      optionalRestJsonMember(SignalPrecondition),
    ),
  }).annotate({ identifier: "SignalPreconditions" }),
);

export type SignalPreconditions = typeof SignalPreconditions.Type;

export const SignalImpactDimensions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    attackerGains: optionalKey(
      optionalRestJsonMember(SignalAttackerGainsDimension),
    ),
    blastRadius: optionalKey(
      optionalRestJsonMember(SignalBlastRadiusDimension),
    ),
    targetValue: optionalKey(
      optionalRestJsonMember(SignalTargetValueDimension),
    ),
  }).annotate({ identifier: "SignalImpactDimensions" }),
);

export type SignalImpactDimensions = typeof SignalImpactDimensions.Type;

export const ListDecisionEvidenceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      evidence: Schema_Array(DecisionEvidence).check(isMaxLength(100)),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListDecisionEvidenceResponseContent =
  typeof ListDecisionEvidenceResponseContent.Type;

export const ListSupplyChainPoliciesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      policies: Schema_Array(PolicyListEntry).check(isMaxLength(100)),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListSupplyChainPoliciesResponseContent =
  typeof ListSupplyChainPoliciesResponseContent.Type;

export const ListCodeFindingsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      items: Schema_Array(FindingSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
);

export type ListCodeFindingsResponseContent =
  typeof ListCodeFindingsResponseContent.Type;

export const ListCodeIssuesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      items: Schema_Array(IssueSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
);

export type ListCodeIssuesResponseContent =
  typeof ListCodeIssuesResponseContent.Type;

export const BatchGetPentestJobTasksResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tasks: optionalKey(optionalRestJsonMember(Schema_Array(PentestTask))),
      notFound: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }),
  );

export type BatchGetPentestJobTasksResponseContent =
  typeof BatchGetPentestJobTasksResponseContent.Type;

export const BatchGetPentestThreatModelRunsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      pentestThreatModelRuns: Schema_Array(PentestThreatModelRun),
      notFound: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }),
  );

export type BatchGetPentestThreatModelRunsResponseContent =
  typeof BatchGetPentestThreatModelRunsResponseContent.Type;

export const CreateIntegrationInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_6,
        ),
      ),
    ),
    name: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    providerConfiguration: ProviderConfiguration,
    kmsKeyId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateIntegrationInput = typeof CreateIntegrationInput.Type;

export const CreateTargetDomainResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      targetDomainId: Schema_String,
      domainName: Schema_String,
      verificationStatus: TargetDomainStatus,
      verificationStatusReason: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      verificationDetails: optionalKey(
        optionalRestJsonMember(TargetDomainVerificationDetails),
      ),
      createdAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      verifiedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
  );

export type CreateTargetDomainResponseContent =
  typeof CreateTargetDomainResponseContent.Type;

export const UpdateTargetDomainResponseContent =
  CreateTargetDomainResponseContent;

export type UpdateTargetDomainResponseContent =
  typeof UpdateTargetDomainResponseContent.Type;

export const TargetDomain = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    targetDomainId: Schema_String,
    domainName: Schema_String,
    createdAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    verifiedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    verificationStatus: optionalKey(optionalRestJsonMember(TargetDomainStatus)),
    verificationStatusReason: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    verificationDetails: optionalKey(
      optionalRestJsonMember(TargetDomainVerificationDetails),
    ),
  }).annotate({ identifier: "TargetDomain" }),
);

export type TargetDomain = typeof TargetDomain.Type;

export const GetIntegrationResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      integrationId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_9,
      ),
      integrationArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_10,
      ),
      name: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      integrationType: IntegrationType,
      providerDetails: ProviderDetails,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
      kmsKeyId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type GetIntegrationResponseContent =
  typeof GetIntegrationResponseContent.Type;

export const UpdateIntegrationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      integrationId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_9,
      ),
      integrationArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_10,
      ),
      name: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      integrationType: IntegrationType,
      providerDetails: ProviderDetails,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type UpdateIntegrationResponseContent =
  typeof UpdateIntegrationResponseContent.Type;

export const IntegrationSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    integrationId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_9,
    ),
    integrationArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_10,
    ),
    name: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    integrationType: IntegrationType,
    providerDetails: ProviderDetails,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    kmsKeyId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
  }).annotate({ identifier: "IntegrationSummary" }),
);

export type IntegrationSummary = typeof IntegrationSummary.Type;

export const UpdatePentestIntegratedResourcesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      environmentId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      integrationId: Schema_String,
      items: Schema_Array(PentestIntegratedResourceInputItem),
    }),
  );

export type UpdatePentestIntegratedResourcesInput =
  typeof UpdatePentestIntegratedResourcesInput.Type;

export const PentestFinding = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    environmentId: Schema_String,
    findingId: Schema_String,
    pentestId: optionalKey(optionalRestJsonMember(Schema_String)),
    pentestJobId: optionalKey(optionalRestJsonMember(Schema_String)),
    taskId: optionalKey(optionalRestJsonMember(Schema_String)),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    description: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    status: optionalKey(optionalRestJsonMember(PentestFindingStatus)),
    riskType: optionalKey(optionalRestJsonMember(Schema_String)),
    riskLevel: optionalKey(optionalRestJsonMember(PentestRiskLevel)),
    riskScore: optionalKey(optionalRestJsonMember(Schema_String)),
    reasoning: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    confidence: optionalKey(optionalRestJsonMember(PentestConfidenceLevel)),
    attackScript: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    codeRemediationTask: optionalKey(
      optionalRestJsonMember(PentestCodeRemediationTask),
    ),
    lastUpdatedBy: optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    remediationCode: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    customerNote: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    verificationScript: optionalKey(
      optionalRestJsonMember(PentestVerificationScript),
    ),
    validationStatus: optionalKey(
      optionalRestJsonMember(PentestFindingValidationStatus),
    ),
    alignmentRationale: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    originalFindingId: optionalKey(optionalRestJsonMember(Schema_String)),
    revalidationJobIds: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "PentestFinding" }),
);

export type PentestFinding = typeof PentestFinding.Type;

export const PentestJob = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    endpoints: optionalKey(
      optionalRestJsonMember(Schema_Array(PentestEndpoint)),
    ),
    actors: optionalKey(optionalRestJsonMember(Schema_Array(PentestActor))),
    documents: optionalKey(
      optionalRestJsonMember(Schema_Array(PentestDocumentInfo)),
    ),
    sourceCode: optionalKey(
      optionalRestJsonMember(Schema_Array(PentestSourceCodeRepository)),
    ),
    executionContext: optionalKey(
      optionalRestJsonMember(Schema_Array(PentestExecutionContext)),
    ),
    trustedCaCertificates: optionalKey(
      optionalRestJsonMember(Schema_Array(PentestTrustedCaCertificate)),
    ),
    clientCertificates: optionalKey(
      optionalRestJsonMember(
        Schema_Array(PentestClientCertificate).check(isMaxLength(10)),
      ),
    ),
    steps: optionalKey(optionalRestJsonMember(Schema_Array(PentestStep))),
    pentestJobId: optionalKey(optionalRestJsonMember(Schema_String)),
    pentestId: optionalKey(optionalRestJsonMember(Schema_String)),
    status: optionalKey(optionalRestJsonMember(PentestJobStatus)),
    createdAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    title: optionalKey(optionalRestJsonMember(Schema_String)),
    excludeRiskTypes: optionalKey(
      optionalRestJsonMember(Schema_Array(PentestRiskType)),
    ),
    serviceRole: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
    ),
    logConfig: optionalKey(optionalRestJsonMember(PentestCloudWatchLog)),
    vpcConfig: optionalKey(optionalRestJsonMember(PentestVpcConfig)),
    networkTrafficConfig: optionalKey(
      optionalRestJsonMember(PentestNetworkTrafficConfig),
    ),
    overview: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    errorInformation: optionalKey(
      optionalRestJsonMember(PentestErrorInformation),
    ),
    integratedRepositories: optionalKey(
      optionalRestJsonMember(Schema_Array(PentestIntegratedRepository)),
    ),
    codeRemediationStrategy: optionalKey(
      optionalRestJsonMember(PentestCodeRemediationStrategy),
    ),
    cleanUpStrategy: optionalKey(
      optionalRestJsonMember(PentestCleanUpStrategy),
    ),
    maxTaskHours: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    disableManagedSkills: optionalKey(
      optionalRestJsonMember(Schema_Array(PentestSkillType)),
    ),
    jobType: optionalKey(optionalRestJsonMember(PentestJobType)),
    selectedFindingIds: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    pentestThreatModelRunId: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "PentestJob" }),
);

export type PentestJob = typeof PentestJob.Type;

export const PentestAssets = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    endpoints: optionalKey(
      optionalRestJsonMember(Schema_Array(PentestEndpoint)),
    ),
    actors: optionalKey(optionalRestJsonMember(Schema_Array(PentestActor))),
    documents: optionalKey(
      optionalRestJsonMember(Schema_Array(PentestDocumentInfo)),
    ),
    sourceCode: optionalKey(
      optionalRestJsonMember(Schema_Array(PentestSourceCodeRepository)),
    ),
    integratedRepositories: optionalKey(
      optionalRestJsonMember(Schema_Array(PentestIntegratedRepository)),
    ),
    trustedCaCertificates: optionalKey(
      optionalRestJsonMember(Schema_Array(PentestTrustedCaCertificate)),
    ),
    clientCertificates: optionalKey(
      optionalRestJsonMember(
        Schema_Array(PentestClientCertificate).check(isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "PentestAssets" }),
);

export type PentestAssets = typeof PentestAssets.Type;

export const CreateEnvironmentConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      codeConfiguration: optionalKey(
        optionalRestJsonMember(CreateCodeConfiguration),
      ),
      pentestConfiguration: optionalKey(
        optionalRestJsonMember(PentestConfigurationInput),
      ),
    }).annotate({ identifier: "CreateEnvironmentConfiguration" }),
);

export type CreateEnvironmentConfiguration =
  typeof CreateEnvironmentConfiguration.Type;

export const UpdateEnvironmentConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      codeConfiguration: optionalKey(
        optionalRestJsonMember(UpdateCodeConfiguration),
      ),
      pentestConfiguration: optionalKey(
        optionalRestJsonMember(PentestConfigurationInput),
      ),
    }).annotate({ identifier: "UpdateEnvironmentConfiguration" }),
);

export type UpdateEnvironmentConfiguration =
  typeof UpdateEnvironmentConfiguration.Type;

export const EnvironmentConfigurationDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      codeConfiguration: optionalKey(
        optionalRestJsonMember(CodeConfigurationDetails),
      ),
      pentestConfiguration: optionalKey(
        optionalRestJsonMember(PentestConfigurationDetails),
      ),
    }).annotate({ identifier: "EnvironmentConfigurationDetails" }),
);

export type EnvironmentConfigurationDetails =
  typeof EnvironmentConfigurationDetails.Type;

export const PentestIntegratedResourceSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      integrationId: Schema_String,
      resource: PentestIntegratedResourceMetadata,
      capabilities: optionalKey(
        optionalRestJsonMember(PentestProviderResourceCapabilities),
      ),
    }).annotate({ identifier: "PentestIntegratedResourceSummary" }),
  );

export type PentestIntegratedResourceSummary =
  typeof PentestIntegratedResourceSummary.Type;

export const ValidationEvidenceBody = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    exploitable: ExploitabilityVerdict,
    terminalStatus: optionalKey(
      optionalRestJsonMember(ValidationTerminalStatus),
    ),
    flowVerdicts: optionalKey(
      optionalRestJsonMember(
        Schema_Array(FlowVerdict).check(isMinLength(1), isMaxLength(50)),
      ),
    ),
    attackFlowsConfirmed: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ).check(isMinLength(1), isMaxLength(50)),
      ),
    ),
    exploitArtifact: optionalKey(
      optionalRestJsonMember(ValidationExploitArtifact),
    ),
    executedProof: optionalKey(optionalRestJsonMember(ValidationExecutedProof)),
    sourceAnalysis: optionalKey(
      optionalRestJsonMember(ValidationSourceAnalysis),
    ),
    perFindingResults: optionalKey(
      optionalRestJsonMember(
        Schema_Array(PerFindingResult).check(isMinLength(1), isMaxLength(50)),
      ),
    ),
  }).annotate({ identifier: "ValidationEvidenceBody" }),
);

export type ValidationEvidenceBody = typeof ValidationEvidenceBody.Type;

export const PatchBody = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    patch: Schema_String.check(isMinLength(1), isMaxCodePoints(5242880)),
    format: optionalKey(optionalRestJsonMember(PatchFormat)),
    repositoryName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_26,
        ),
      ),
    ),
    patchSha256: Schema_String.check(
      isMinCodePoints(64),
      isMaxCodePoints(64),
      schemaPattern_37,
    ),
    sizeBytes: Schema_Number.check(Schema_isFinite()),
    delivery: optionalKey(optionalRestJsonMember(PatchDelivery)),
  }).annotate({ identifier: "PatchBody" }),
);

export type PatchBody = typeof PatchBody.Type;

export const DenyWhen = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    allOf: Schema_Array(Condition).check(isMinLength(1), isMaxLength(20)),
  }).annotate({ identifier: "DenyWhen" }),
);

export type DenyWhen = typeof DenyWhen.Type;

export const PrevalidationSignal = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    subjectRef: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    dimension: optionalKey(optionalRestJsonMember(SignalDimension)),
    signalStrength: optionalKey(optionalRestJsonMember(SignalStrength)),
    conclusion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      ),
    ),
    producerId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_28,
        ),
      ),
    ),
    producerVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    confidence: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    confidenceReasoning: optionalKey(
      optionalRestJsonMember(SignalConfidenceReasoning),
    ),
    computed: optionalKey(optionalRestJsonMember(SignalComputation)),
    preconditions: optionalKey(optionalRestJsonMember(SignalPreconditions)),
    impactDimensions: optionalKey(
      optionalRestJsonMember(SignalImpactDimensions),
    ),
    exploitability: optionalKey(optionalRestJsonMember(SignalExploitability)),
  }).annotate({ identifier: "PrevalidationSignal" }),
);

export type PrevalidationSignal = typeof PrevalidationSignal.Type;

export const BatchGetTargetDomainsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      targetDomains: optionalKey(
        optionalRestJsonMember(Schema_Array(TargetDomain)),
      ),
      notFound: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }),
  );

export type BatchGetTargetDomainsResponseContent =
  typeof BatchGetTargetDomainsResponseContent.Type;

export const ListIntegrationsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      items: Schema_Array(IntegrationSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
);

export type ListIntegrationsResponseContent =
  typeof ListIntegrationsResponseContent.Type;

export const BatchGetPentestFindingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      findings: optionalKey(
        optionalRestJsonMember(Schema_Array(PentestFinding)),
      ),
      notFound: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }),
  );

export type BatchGetPentestFindingsResponseContent =
  typeof BatchGetPentestFindingsResponseContent.Type;

export const BatchGetPentestJobsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      pentestJobs: optionalKey(
        optionalRestJsonMember(Schema_Array(PentestJob)),
      ),
      notFound: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }),
  );

export type BatchGetPentestJobsResponseContent =
  typeof BatchGetPentestJobsResponseContent.Type;

export const CreatePentestInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    title: Schema_String,
    assets: optionalKey(optionalRestJsonMember(PentestAssets)),
    excludeRiskTypes: optionalKey(
      optionalRestJsonMember(Schema_Array(PentestRiskType)),
    ),
    serviceRole: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
    ),
    logConfig: optionalKey(optionalRestJsonMember(PentestCloudWatchLog)),
    environmentId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    networkTrafficConfig: optionalKey(
      optionalRestJsonMember(PentestNetworkTrafficConfig),
    ),
    codeRemediationStrategy: optionalKey(
      optionalRestJsonMember(PentestCodeRemediationStrategy),
    ),
    threatModelingStrategy: optionalKey(
      optionalRestJsonMember(PentestThreatModelingStrategy),
    ),
    cleanUpStrategy: optionalKey(
      optionalRestJsonMember(PentestCleanUpStrategy),
    ),
    disableManagedSkills: optionalKey(
      optionalRestJsonMember(Schema_Array(PentestSkillType)),
    ),
    vpcConfig: optionalKey(optionalRestJsonMember(PentestVpcConfig)),
    maxTaskHours: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type CreatePentestInput = typeof CreatePentestInput.Type;

export const CreatePentestResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      pentestId: optionalKey(optionalRestJsonMember(Schema_String)),
      title: optionalKey(optionalRestJsonMember(Schema_String)),
      createdAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      updatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      assets: optionalKey(optionalRestJsonMember(PentestAssets)),
      excludeRiskTypes: optionalKey(
        optionalRestJsonMember(Schema_Array(PentestRiskType)),
      ),
      logConfig: optionalKey(optionalRestJsonMember(PentestCloudWatchLog)),
      serviceRole: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
      environmentId: optionalKey(optionalRestJsonMember(Schema_String)),
      cleanUpStrategy: optionalKey(
        optionalRestJsonMember(PentestCleanUpStrategy),
      ),
      maxTaskHours: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type CreatePentestResponseContent =
  typeof CreatePentestResponseContent.Type;

export const UpdatePentestInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pentestId: Schema_String,
    title: optionalKey(optionalRestJsonMember(Schema_String)),
    assets: optionalKey(optionalRestJsonMember(PentestAssets)),
    excludeRiskTypes: optionalKey(
      optionalRestJsonMember(Schema_Array(PentestRiskType)),
    ),
    serviceRole: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
    ),
    logConfig: optionalKey(optionalRestJsonMember(PentestCloudWatchLog)),
    environmentId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    networkTrafficConfig: optionalKey(
      optionalRestJsonMember(PentestNetworkTrafficConfig),
    ),
    codeRemediationStrategy: optionalKey(
      optionalRestJsonMember(PentestCodeRemediationStrategy),
    ),
    threatModelingStrategy: optionalKey(
      optionalRestJsonMember(PentestThreatModelingStrategy),
    ),
    cleanUpStrategy: optionalKey(
      optionalRestJsonMember(PentestCleanUpStrategy),
    ),
    disableManagedSkills: optionalKey(
      optionalRestJsonMember(Schema_Array(PentestSkillType)),
    ),
    vpcConfig: optionalKey(optionalRestJsonMember(PentestVpcConfig)),
    maxTaskHours: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type UpdatePentestInput = typeof UpdatePentestInput.Type;

export const UpdatePentestResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      pentestId: Schema_String,
      title: optionalKey(optionalRestJsonMember(Schema_String)),
      createdAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      updatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      assets: optionalKey(optionalRestJsonMember(PentestAssets)),
      excludeRiskTypes: optionalKey(
        optionalRestJsonMember(Schema_Array(PentestRiskType)),
      ),
      logConfig: optionalKey(optionalRestJsonMember(PentestCloudWatchLog)),
      environmentId: optionalKey(optionalRestJsonMember(Schema_String)),
      serviceRole: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
      cleanUpStrategy: optionalKey(
        optionalRestJsonMember(PentestCleanUpStrategy),
      ),
      maxTaskHours: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type UpdatePentestResponseContent =
  typeof UpdatePentestResponseContent.Type;

export const Pentest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pentestId: Schema_String,
    title: Schema_String,
    createdAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    assets: PentestAssets,
    excludeRiskTypes: optionalKey(
      optionalRestJsonMember(Schema_Array(PentestRiskType)),
    ),
    serviceRole: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
    ),
    logConfig: optionalKey(optionalRestJsonMember(PentestCloudWatchLog)),
    vpcConfig: optionalKey(optionalRestJsonMember(PentestVpcConfig)),
    environmentId: Schema_String,
    networkTrafficConfig: optionalKey(
      optionalRestJsonMember(PentestNetworkTrafficConfig),
    ),
    codeRemediationStrategy: optionalKey(
      optionalRestJsonMember(PentestCodeRemediationStrategy),
    ),
    threatModelingStrategy: optionalKey(
      optionalRestJsonMember(PentestThreatModelingStrategy),
    ),
    cleanUpStrategy: optionalKey(
      optionalRestJsonMember(PentestCleanUpStrategy),
    ),
    disableManagedSkills: optionalKey(
      optionalRestJsonMember(Schema_Array(PentestSkillType)),
    ),
    maxTaskHours: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "Pentest" }),
);

export type Pentest = typeof Pentest.Type;

export const CreateEnvironmentInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_8,
    ),
    configuration: optionalKey(
      optionalRestJsonMember(CreateEnvironmentConfiguration),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateEnvironmentInput = typeof CreateEnvironmentInput.Type;

export const UpdateEnvironmentInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    environmentId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_8,
        ),
      ),
    ),
    configuration: optionalKey(
      optionalRestJsonMember(UpdateEnvironmentConfiguration),
    ),
  }),
);

export type UpdateEnvironmentInput = typeof UpdateEnvironmentInput.Type;

export const GetEnvironmentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      environmentId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      environmentArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_5,
      ),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_8,
      ),
      status: EnvironmentStatus,
      statusMessage: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      statusUpdatedAt: Schema_String.annotate({ format: "date-time" }),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
      configuration: EnvironmentConfigurationDetails,
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type GetEnvironmentResponseContent =
  typeof GetEnvironmentResponseContent.Type;

export const UpdateEnvironmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      environmentId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      environmentArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_5,
      ),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_8,
      ),
      status: EnvironmentStatus,
      statusMessage: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      statusUpdatedAt: Schema_String.annotate({ format: "date-time" }),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      configuration: EnvironmentConfigurationDetails,
    }),
  );

export type UpdateEnvironmentResponseContent =
  typeof UpdateEnvironmentResponseContent.Type;

export const ListPentestIntegratedResourcesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      integratedResourceSummaries: Schema_Array(
        PentestIntegratedResourceSummary,
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListPentestIntegratedResourcesResponseContent =
  typeof ListPentestIntegratedResourcesResponseContent.Type;

export const Rule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ruleId: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    enforcementMode: PolicyEnforcementMode,
    denyWhen: DenyWhen,
  }).annotate({ identifier: "Rule" }),
);

export type Rule = typeof Rule.Type;

export const PrevalidationSignalsBody = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    producedBy: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_28,
        ),
      ),
    ),
    signals: optionalKey(
      optionalRestJsonMember(
        Schema_Array(PrevalidationSignal).check(
          isMinLength(1),
          isMaxLength(50),
        ),
      ),
    ),
  }).annotate({ identifier: "PrevalidationSignalsBody" }),
);

export type PrevalidationSignalsBody = typeof PrevalidationSignalsBody.Type;

export const BatchDeletePentestsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      deleted: optionalKey(optionalRestJsonMember(Schema_Array(Pentest))),
      failed: optionalKey(
        optionalRestJsonMember(Schema_Array(DeletePentestFailure)),
      ),
    }),
  );

export type BatchDeletePentestsResponseContent =
  typeof BatchDeletePentestsResponseContent.Type;

export const BatchGetPentestsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      pentests: optionalKey(optionalRestJsonMember(Schema_Array(Pentest))),
      notFound: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }),
);

export type BatchGetPentestsResponseContent =
  typeof BatchGetPentestsResponseContent.Type;

export const SupplyChainPolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_24,
    ),
    description: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(1024))),
    ),
    rules: Schema_Array(Rule).check(isMinLength(1), isMaxLength(5)),
  }).annotate({ identifier: "SupplyChainPolicy" }),
);

export type SupplyChainPolicy = typeof SupplyChainPolicy.Type;

export const IssueArtifactBody = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        validationEvidence: ValidationEvidenceBody,
      }).annotate({ title: "validationEvidence" }),
      Struct({
        prevalidationSignals: PrevalidationSignalsBody,
      }).annotate({ title: "prevalidationSignals" }),
      Struct({
        remediationProposal: RemediationProposalBody,
      }).annotate({ title: "remediationProposal" }),
      Struct({
        patch: PatchBody,
      }).annotate({ title: "patch" }),
      Struct({
        raw: Schema_String.check(isMinLength(1), isMaxCodePoints(5242880)),
      }).annotate({ title: "raw" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "IssueArtifactBody" }),
);

export type IssueArtifactBody = typeof IssueArtifactBody.Type;

export const CreateSupplyChainPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      policy: SupplyChainPolicy,
      tags: optionalKey(optionalRestJsonMember(TagMap)),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_6,
          ),
        ),
      ),
    }),
);

export type CreateSupplyChainPolicyRequest =
  typeof CreateSupplyChainPolicyRequest.Type;

export const CreateSupplyChainPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      arn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_13,
      ),
      policy: SupplyChainPolicy,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateSupplyChainPolicyResponseContent =
  typeof CreateSupplyChainPolicyResponseContent.Type;

export const GetSupplyChainManagedPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      arn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_19,
      ),
      managedBy: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_20,
      ),
      policy: SupplyChainPolicy,
    }),
  );

export type GetSupplyChainManagedPolicyResponseContent =
  typeof GetSupplyChainManagedPolicyResponseContent.Type;

export const GetSupplyChainPolicyResponseContent =
  CreateSupplyChainPolicyResponseContent;

export type GetSupplyChainPolicyResponseContent =
  typeof GetSupplyChainPolicyResponseContent.Type;

export const UpdateSupplyChainPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      policy: SupplyChainPolicy,
    }),
);

export type UpdateSupplyChainPolicyRequest =
  typeof UpdateSupplyChainPolicyRequest.Type;

export const UpdateSupplyChainPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      arn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_13,
      ),
      policy: SupplyChainPolicy,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type UpdateSupplyChainPolicyResponseContent =
  typeof UpdateSupplyChainPolicyResponseContent.Type;

export const GetCodeIssueArtifactResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      artifactId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      artifactType: IssueArtifactType,
      mediaType: Schema_String.check(isMinCodePoints(3), isMaxCodePoints(255)),
      body: IssueArtifactBody,
      metadata: optionalKey(
        optionalRestJsonMember(Json.annotate({ expected: "JSON value" })),
      ),
      producer: IssueArtifactProducerSummary,
      createdAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type GetCodeIssueArtifactResponseContent =
  typeof GetCodeIssueArtifactResponseContent.Type;
