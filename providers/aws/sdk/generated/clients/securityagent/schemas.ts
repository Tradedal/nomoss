// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  isUnique as Schema_isUnique,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9\\-_]*$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^https:\\/\\/[a-zA-Z0-9\\-]+\\.atlassian\\.net$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^\\x00-\\x1F\\x7F-\\x9F]+$", "u")),
);

export const AddArtifactResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    artifactId: Schema_String,
  }),
);

export type AddArtifactResponseContent = typeof AddArtifactResponseContent.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    serviceCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    quotaCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const BatchDeleteCodeReviewsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      codeReviewIds: Schema_Array(Schema_String),
      agentSpaceId: Schema_String,
    }),
);

export type BatchDeleteCodeReviewsInput =
  typeof BatchDeleteCodeReviewsInput.Type;

export const BatchDeletePentestsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pentestIds: Schema_Array(Schema_String),
    agentSpaceId: Schema_String,
  }),
);

export type BatchDeletePentestsInput = typeof BatchDeletePentestsInput.Type;

export const BatchDeleteSecurityRequirementsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      packId: Schema_String,
      securityRequirementNames: Schema_Array(Schema_String),
    }),
  );

export type BatchDeleteSecurityRequirementsInput =
  typeof BatchDeleteSecurityRequirementsInput.Type;

export const BatchDeleteThreatModelsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      threatModelIds: Schema_Array(Schema_String),
      agentSpaceId: Schema_String,
    }),
);

export type BatchDeleteThreatModelsInput =
  typeof BatchDeleteThreatModelsInput.Type;

export const BatchDisassociateFindingIssueInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      agentSpaceId: Schema_String,
      pentestJobId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      codeReviewJobId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      findingIds: Schema_Array(Schema_String),
    }),
  );

export type BatchDisassociateFindingIssueInput =
  typeof BatchDisassociateFindingIssueInput.Type;

export const BatchGetAgentSpacesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    agentSpaceIds: Schema_Array(Schema_String),
  }),
);

export type BatchGetAgentSpacesInput = typeof BatchGetAgentSpacesInput.Type;

export const BatchGetArtifactMetadataInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      agentSpaceId: Schema_String,
      artifactIds: Schema_Array(Schema_String),
    }),
);

export type BatchGetArtifactMetadataInput =
  typeof BatchGetArtifactMetadataInput.Type;

export const BatchGetCodeReviewJobTasksInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      agentSpaceId: Schema_String,
      codeReviewJobTaskIds: Schema_Array(Schema_String),
    }),
);

export type BatchGetCodeReviewJobTasksInput =
  typeof BatchGetCodeReviewJobTasksInput.Type;

export const BatchGetCodeReviewJobsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      codeReviewJobIds: Schema_Array(Schema_String),
      agentSpaceId: Schema_String,
    }),
);

export type BatchGetCodeReviewJobsInput =
  typeof BatchGetCodeReviewJobsInput.Type;

export const BatchGetCodeReviewsInput = BatchDeleteCodeReviewsInput;

export type BatchGetCodeReviewsInput = typeof BatchGetCodeReviewsInput.Type;

export const BatchGetFindingsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    findingIds: Schema_Array(Schema_String),
    agentSpaceId: Schema_String,
  }),
);

export type BatchGetFindingsInput = typeof BatchGetFindingsInput.Type;

export const BatchGetPentestJobTasksInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      agentSpaceId: Schema_String,
      taskIds: Schema_Array(Schema_String),
    }),
);

export type BatchGetPentestJobTasksInput =
  typeof BatchGetPentestJobTasksInput.Type;

export const BatchGetPentestJobsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pentestJobIds: Schema_Array(Schema_String),
    agentSpaceId: Schema_String,
  }),
);

export type BatchGetPentestJobsInput = typeof BatchGetPentestJobsInput.Type;

export const BatchGetPentestsInput = BatchDeletePentestsInput;

export type BatchGetPentestsInput = typeof BatchGetPentestsInput.Type;

export const BatchGetSecurityRequirementsInput =
  BatchDeleteSecurityRequirementsInput;

export type BatchGetSecurityRequirementsInput =
  typeof BatchGetSecurityRequirementsInput.Type;

export const BatchGetTargetDomainsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    targetDomainIds: Schema_Array(Schema_String),
  }),
);

export type BatchGetTargetDomainsInput = typeof BatchGetTargetDomainsInput.Type;

export const BatchGetThreatModelJobTasksInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      agentSpaceId: Schema_String,
      threatModelJobTaskIds: Schema_Array(Schema_String),
    }),
  );

export type BatchGetThreatModelJobTasksInput =
  typeof BatchGetThreatModelJobTasksInput.Type;

export const BatchGetThreatModelJobsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      threatModelJobIds: Schema_Array(Schema_String),
      agentSpaceId: Schema_String,
    }),
);

export type BatchGetThreatModelJobsInput =
  typeof BatchGetThreatModelJobsInput.Type;

export const BatchGetThreatModelsInput = BatchDeleteThreatModelsInput;

export type BatchGetThreatModelsInput = typeof BatchGetThreatModelsInput.Type;

export const BatchGetThreatsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    threatIds: Schema_Array(Schema_String),
    agentSpaceId: Schema_String,
  }),
);

export type BatchGetThreatsInput = typeof BatchGetThreatsInput.Type;

export const CreateApplicationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      applicationId: Schema_String,
    }),
  );

export type CreateApplicationResponseContent =
  typeof CreateApplicationResponseContent.Type;

export const CreateIntegrationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      integrationId: Schema_String,
    }),
  );

export type CreateIntegrationResponseContent =
  typeof CreateIntegrationResponseContent.Type;

export const DeleteAgentSpaceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    agentSpaceId: Schema_String,
  }),
);

export type DeleteAgentSpaceInput = typeof DeleteAgentSpaceInput.Type;

export const DeleteAgentSpaceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      agentSpaceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type DeleteAgentSpaceResponseContent =
  typeof DeleteAgentSpaceResponseContent.Type;

export const DeleteApplicationRequest = CreateApplicationResponseContent;

export type DeleteApplicationRequest = typeof DeleteApplicationRequest.Type;

export const DeleteArtifactInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    agentSpaceId: Schema_String,
    artifactId: Schema_String,
  }),
);

export type DeleteArtifactInput = typeof DeleteArtifactInput.Type;

export const DeleteIntegrationInput = CreateIntegrationResponseContent;

export type DeleteIntegrationInput = typeof DeleteIntegrationInput.Type;

export const DeletePrivateConnectionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      privateConnectionName: Schema_String,
    }),
);

export type DeletePrivateConnectionInput =
  typeof DeletePrivateConnectionInput.Type;

export const DeleteSecurityRequirementPackInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      packId: Schema_String,
    }),
  );

export type DeleteSecurityRequirementPackInput =
  typeof DeleteSecurityRequirementPackInput.Type;

export const DeleteTargetDomainInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    targetDomainId: Schema_String,
  }),
);

export type DeleteTargetDomainInput = typeof DeleteTargetDomainInput.Type;

export const DeleteTargetDomainResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      targetDomainId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DeleteTargetDomainResponseContent =
  typeof DeleteTargetDomainResponseContent.Type;

export const DescribePrivateConnectionInput = DeletePrivateConnectionInput;

export type DescribePrivateConnectionInput =
  typeof DescribePrivateConnectionInput.Type;

export const GetApplicationRequest = CreateApplicationResponseContent;

export type GetApplicationRequest = typeof GetApplicationRequest.Type;

export const GetArtifactInput = DeleteArtifactInput;

export type GetArtifactInput = typeof GetArtifactInput.Type;

export const GetIntegrationInput = CreateIntegrationResponseContent;

export type GetIntegrationInput = typeof GetIntegrationInput.Type;

export const GetSecurityRequirementPackInput =
  DeleteSecurityRequirementPackInput;

export type GetSecurityRequirementPackInput =
  typeof GetSecurityRequirementPackInput.Type;

export const InitiateProviderRegistrationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      redirectTo: Schema_String,
      csrfState: Schema_String,
    }),
  );

export type InitiateProviderRegistrationResponseContent =
  typeof InitiateProviderRegistrationResponseContent.Type;

export const ListActorMessagesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    agentSpaceId: Schema_String,
    pentestId: Schema_String,
    actorIdentifier: Schema_String,
  }),
);

export type ListActorMessagesInput = typeof ListActorMessagesInput.Type;

export const ListAgentSpacesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ListAgentSpacesInput = typeof ListAgentSpacesInput.Type;

export const ListApplicationsRequest = ListAgentSpacesInput;

export type ListApplicationsRequest = typeof ListApplicationsRequest.Type;

export const ListArtifactsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    agentSpaceId: Schema_String,
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ListArtifactsInput = typeof ListArtifactsInput.Type;

export const ListCodeReviewJobsForCodeReviewInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      codeReviewId: Schema_String,
      agentSpaceId: Schema_String,
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListCodeReviewJobsForCodeReviewInput =
  typeof ListCodeReviewJobsForCodeReviewInput.Type;

export const ListCodeReviewsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    agentSpaceId: Schema_String,
  }),
);

export type ListCodeReviewsInput = typeof ListCodeReviewsInput.Type;

export const ListDiscoveredEndpointsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      pentestJobId: Schema_String,
      agentSpaceId: Schema_String,
      prefix: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListDiscoveredEndpointsInput =
  typeof ListDiscoveredEndpointsInput.Type;

export const ListPentestsInput = ListCodeReviewsInput;

export type ListPentestsInput = typeof ListPentestsInput.Type;

export const ListPrivateConnectionsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListPrivateConnectionsInput =
  typeof ListPrivateConnectionsInput.Type;

export const ListSecurityRequirementsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      packId: Schema_String,
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type ListSecurityRequirementsInput =
  typeof ListSecurityRequirementsInput.Type;

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
  }),
);

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const ListTargetDomainsInput = ListAgentSpacesInput;

export type ListTargetDomainsInput = typeof ListTargetDomainsInput.Type;

export const ListThreatModelJobTasksInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      agentSpaceId: Schema_String,
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      threatModelJobId: Schema_String,
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListThreatModelJobTasksInput =
  typeof ListThreatModelJobTasksInput.Type;

export const ListThreatModelJobsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    threatModelId: Schema_String,
    agentSpaceId: Schema_String,
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListThreatModelJobsInput = typeof ListThreatModelJobsInput.Type;

export const ListThreatModelsInput = ListCodeReviewsInput;

export type ListThreatModelsInput = typeof ListThreatModelsInput.Type;

export const ListThreatsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    threatJobId: Schema_String,
    agentSpaceId: Schema_String,
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ListThreatsInput = typeof ListThreatsInput.Type;

export const StartCodeRemediationInput = BatchDisassociateFindingIssueInput;

export type StartCodeRemediationInput = typeof StartCodeRemediationInput.Type;

export const StartThreatModelJobInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    agentSpaceId: Schema_String,
    threatModelId: Schema_String,
  }),
);

export type StartThreatModelJobInput = typeof StartThreatModelJobInput.Type;

export const StopCodeReviewJobInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    agentSpaceId: Schema_String,
    codeReviewJobId: Schema_String,
  }),
);

export type StopCodeReviewJobInput = typeof StopCodeReviewJobInput.Type;

export const StopPentestJobInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    agentSpaceId: Schema_String,
    pentestJobId: Schema_String,
  }),
);

export type StopPentestJobInput = typeof StopPentestJobInput.Type;

export const StopThreatModelJobInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    agentSpaceId: Schema_String,
    threatModelJobId: Schema_String,
  }),
);

export type StopThreatModelJobInput = typeof StopThreatModelJobInput.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
    tagKeys: Schema_Array(Schema_String),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const UpdateApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String,
    roleArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    defaultKmsKeyId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type UpdateApplicationRequest = typeof UpdateApplicationRequest.Type;

export const UpdateApplicationResponseContent =
  CreateApplicationResponseContent;

export type UpdateApplicationResponseContent =
  typeof UpdateApplicationResponseContent.Type;

export const UpdateIntegrationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      integrationId: Schema_String,
      webhookUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      secret: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
    }),
  );

export type UpdateIntegrationResponseContent =
  typeof UpdateIntegrationResponseContent.Type;

export const UpdatePrivateConnectionCertificateInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      privateConnectionName: Schema_String,
      certificate: Schema_String.annotate({ format: "password" }),
    }),
  );

export type UpdatePrivateConnectionCertificateInput =
  typeof UpdatePrivateConnectionCertificateInput.Type;

export const VerifyTargetDomainInput = DeleteTargetDomainInput;

export type VerifyTargetDomainInput = typeof VerifyTargetDomainInput.Type;

export const ArtifactType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ArtifactType" }),
);

export type ArtifactType = typeof ArtifactType.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    path: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const CreateSecurityRequirementEntry = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_String,
      description: Schema_String,
      domain: Schema_String,
      evaluation: Schema_String,
      remediation: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "CreateSecurityRequirementEntry" }),
);

export type CreateSecurityRequirementEntry =
  typeof CreateSecurityRequirementEntry.Type;

export const BatchCreateSecurityRequirementResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      packId: Schema_String,
      name: Schema_String,
      description: Schema_String,
      domain: Schema_String,
      evaluation: Schema_String,
      remediation: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
    }).annotate({ identifier: "BatchCreateSecurityRequirementResult" }),
  );

export type BatchCreateSecurityRequirementResult =
  typeof BatchCreateSecurityRequirementResult.Type;

export const BatchSecurityRequirementError = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      securityRequirementName: Schema_String,
      code: Schema_String,
      message: Schema_String,
    }).annotate({ identifier: "BatchSecurityRequirementError" }),
);

export type BatchSecurityRequirementError =
  typeof BatchSecurityRequirementError.Type;

export const DeleteCodeReviewFailure = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    codeReviewId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    reason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DeleteCodeReviewFailure" }),
);

export type DeleteCodeReviewFailure = typeof DeleteCodeReviewFailure.Type;

export const DeletePentestFailure = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pentestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    reason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DeletePentestFailure" }),
);

export type DeletePentestFailure = typeof DeletePentestFailure.Type;

export const DeleteThreatModelFailure = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    threatModelId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    reason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DeleteThreatModelFailure" }),
);

export type DeleteThreatModelFailure = typeof DeleteThreatModelFailure.Type;

export const IssueDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    integrationId: Schema_String,
    projectKey: Schema_String,
  }).annotate({ identifier: "IssueDestination" }),
);

export type IssueDestination = typeof IssueDestination.Type;

export const ArtifactMetadataItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    agentSpaceId: Schema_String,
    artifactId: Schema_String,
    fileName: Schema_String,
    updatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "ArtifactMetadataItem" }),
);

export type ArtifactMetadataItem = typeof ArtifactMetadataItem.Type;

export const BatchGetSecurityRequirementResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      packId: Schema_String,
      name: Schema_String,
      description: Schema_String,
      domain: Schema_String,
      evaluation: Schema_String,
      remediation: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
    }).annotate({ identifier: "BatchGetSecurityRequirementResult" }),
  );

export type BatchGetSecurityRequirementResult =
  typeof BatchGetSecurityRequirementResult.Type;

export const UpdateSecurityRequirementEntry = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_String,
      description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      domain: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      evaluation: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      remediation: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "UpdateSecurityRequirementEntry" }),
);

export type UpdateSecurityRequirementEntry =
  typeof UpdateSecurityRequirementEntry.Type;

export const CodeReviewSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    controlsScanning: Schema_Boolean,
    generalPurposeScanning: Schema_Boolean,
  }).annotate({ identifier: "CodeReviewSettings" }),
);

export type CodeReviewSettings = typeof CodeReviewSettings.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const CloudWatchLog = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    logGroup: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    logStream: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "CloudWatchLog" }),
);

export type CloudWatchLog = typeof CloudWatchLog.Type;

export const CodeRemediationStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CodeRemediationStrategy" }),
);

export type CodeRemediationStrategy = typeof CodeRemediationStrategy.Type;

export const ValidationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationMode" }),
);

export type ValidationMode = typeof ValidationMode.Type;

export const ReportDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    integrationId: Schema_String,
    containerId: Schema_String,
    parentId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    documentId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ReportDestination" }),
);

export type ReportDestination = typeof ReportDestination.Type;

export const Provider = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Provider" }),
);

export type Provider = typeof Provider.Type;

export const MembershipType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MembershipType" }),
);

export type MembershipType = typeof MembershipType.Type;

export const RiskType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RiskType" }),
);

export type RiskType = typeof RiskType.Type;

export const VpcConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vpcArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    securityGroupArns: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    subnetArns: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "VpcConfig" }),
);

export type VpcConfig = typeof VpcConfig.Type;

export const SkillType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SkillType" }),
);

export type SkillType = typeof SkillType.Type;

export const CiCdConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "CiCdConfiguration" }),
);

export type CiCdConfiguration = typeof CiCdConfiguration.Type;

export const PrivateConnectionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PrivateConnectionType" }),
);

export type PrivateConnectionType = typeof PrivateConnectionType.Type;

export const PrivateConnectionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PrivateConnectionStatus" }),
);

export type PrivateConnectionStatus = typeof PrivateConnectionStatus.Type;

export const ResourceConfigDnsResolution = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ResourceConfigDnsResolution" }),
);

export type ResourceConfigDnsResolution =
  typeof ResourceConfigDnsResolution.Type;

export const SecurityRequirementPackStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "SecurityRequirementPackStatus" }),
);

export type SecurityRequirementPackStatus =
  typeof SecurityRequirementPackStatus.Type;

export const DomainVerificationMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DomainVerificationMethod" }),
);

export type DomainVerificationMethod = typeof DomainVerificationMethod.Type;

export const TargetDomainStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TargetDomainStatus" }),
);

export type TargetDomainStatus = typeof TargetDomainStatus.Type;

export const ThreatSeverity = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ThreatSeverity" }),
);

export type ThreatSeverity = typeof ThreatSeverity.Type;

export const StrideCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StrideCategory" }),
);

export type StrideCategory = typeof StrideCategory.Type;

export const ThreatAnchorShape = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    kind: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    packageId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ThreatAnchorShape" }),
);

export type ThreatAnchorShape = typeof ThreatAnchorShape.Type;

export const ThreatEvidenceShape = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    packageId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    path: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ThreatEvidenceShape" }),
);

export type ThreatEvidenceShape = typeof ThreatEvidenceShape.Type;

export const ThreatStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ThreatStatus" }),
);

export type ThreatStatus = typeof ThreatStatus.Type;

export const ThreatActor = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ThreatActor" }),
);

export type ThreatActor = typeof ThreatActor.Type;

export const IdCConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    idcApplicationArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    idcInstanceArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "IdCConfiguration" }),
);

export type IdCConfiguration = typeof IdCConfiguration.Type;

export const ProviderType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProviderType" }),
);

export type ProviderType = typeof ProviderType.Type;

export const ManagementType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ManagementType" }),
);

export type ManagementType = typeof ManagementType.Type;

export const SecurityRequirementPackImportStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "SecurityRequirementPackImportStatus",
    }),
  );

export type SecurityRequirementPackImportStatus =
  typeof SecurityRequirementPackImportStatus.Type;

export const ActorMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sender: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    subject: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    body: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    receivedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "ActorMessage" }),
);

export type ActorMessage = typeof ActorMessage.Type;

export const AgentSpaceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    agentSpaceId: Schema_String,
    name: Schema_String,
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "AgentSpaceSummary" }),
);

export type AgentSpaceSummary = typeof AgentSpaceSummary.Type;

export const ApplicationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String,
    applicationName: Schema_String,
    domain: Schema_String,
    defaultKmsKeyId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ApplicationSummary" }),
);

export type ApplicationSummary = typeof ApplicationSummary.Type;

export const StepName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StepName" }),
);

export type StepName = typeof StepName.Type;

export const CodeReviewSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    codeReviewId: Schema_String,
    agentSpaceId: Schema_String,
    title: Schema_String,
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "CodeReviewSummary" }),
);

export type CodeReviewSummary = typeof CodeReviewSummary.Type;

export const DiscoveredEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    uri: Schema_String,
    pentestJobId: Schema_String,
    taskId: Schema_String,
    agentSpaceId: Schema_String,
    evidence: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    operation: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DiscoveredEndpoint" }),
);

export type DiscoveredEndpoint = typeof DiscoveredEndpoint.Type;

export const RiskLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RiskLevel" }),
);

export type RiskLevel = typeof RiskLevel.Type;

export const FindingStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FindingStatus" }),
);

export type FindingStatus = typeof FindingStatus.Type;

export const ConfidenceLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConfidenceLevel" }),
);

export type ConfidenceLevel = typeof ConfidenceLevel.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const MembershipTypeFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MembershipTypeFilter" }),
);

export type MembershipTypeFilter = typeof MembershipTypeFilter.Type;

export const JobType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobType" }),
);

export type JobType = typeof JobType.Type;

export const PentestSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pentestId: Schema_String,
    agentSpaceId: Schema_String,
    title: Schema_String,
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "PentestSummary" }),
);

export type PentestSummary = typeof PentestSummary.Type;

export const SecurityRequirementSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    packId: Schema_String,
    name: Schema_String,
    description: Schema_String,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "SecurityRequirementSummary" }),
);

export type SecurityRequirementSummary = typeof SecurityRequirementSummary.Type;

export const ThreatModelSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    threatModelId: Schema_String,
    agentSpaceId: Schema_String,
    title: Schema_String,
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "ThreatModelSummary" }),
);

export type ThreatModelSummary = typeof ThreatModelSummary.Type;

export const DiffSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        s3Uri: Schema_String,
      }).annotate({ title: "s3Uri" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "DiffSource" }),
);

export type DiffSource = typeof DiffSource.Type;

export const JobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobStatus" }),
);

export type JobStatus = typeof JobStatus.Type;

export const ScopeChange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    integrationId: Schema_String,
    providerResourceId: Schema_String,
    baseCommitSha: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    headCommitSha: Schema_String,
    triggerRunId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ScopeChange" }),
);

export type ScopeChange = typeof ScopeChange.Type;

export const WebhookAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WebhookAction" }),
);

export type WebhookAction = typeof WebhookAction.Type;

export const CleanUpStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CleanUpStrategy" }),
);

export type CleanUpStrategy = typeof CleanUpStrategy.Type;

export const ErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ErrorCode" }),
);

export type ErrorCode = typeof ErrorCode.Type;

export const Category = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    isPrimary: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "Category" }),
);

export type Category = typeof Category.Type;

export const TaskExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TaskExecutionStatus" }),
);

export type TaskExecutionStatus = typeof TaskExecutionStatus.Type;

export const SourceCodeRepository = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3Location: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SourceCodeRepository" }),
);

export type SourceCodeRepository = typeof SourceCodeRepository.Type;

export const IntegratedRepository = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    integrationId: Schema_String,
    providerResourceId: Schema_String,
    branch: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "IntegratedRepository" }),
);

export type IntegratedRepository = typeof IntegratedRepository.Type;

export const ValidationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationStatus" }),
);

export type ValidationStatus = typeof ValidationStatus.Type;

export const CodeLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    filePath: Schema_String,
    lineStart: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    lineEnd: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    label: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "CodeLocation" }),
);

export type CodeLocation = typeof CodeLocation.Type;

export const Endpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    uri: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Endpoint" }),
);

export type Endpoint = typeof Endpoint.Type;

export const ClientCertificate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
    secretArn: Schema_String,
    origins: Schema_Array(Schema_String).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
  }).annotate({ identifier: "ClientCertificate" }),
);

export type ClientCertificate = typeof ClientCertificate.Type;

export const GitHubIntegrationInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    code: Schema_String,
    state: Schema_String,
    organizationName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    targetUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    installationId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "GitHubIntegrationInput" }),
);

export type GitHubIntegrationInput = typeof GitHubIntegrationInput.Type;

export const BitbucketIntegrationInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    installationId: Schema_String,
    workspace: Schema_String,
    code: Schema_String,
    state: Schema_String,
  }).annotate({ identifier: "BitbucketIntegrationInput" }),
);

export type BitbucketIntegrationInput = typeof BitbucketIntegrationInput.Type;

export const ConfluenceIntegrationInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    installationId: Schema_String,
    code: Schema_String,
    state: Schema_String,
    siteUrl: Schema_String,
  }).annotate({ identifier: "ConfluenceIntegrationInput" }),
);

export type ConfluenceIntegrationInput = typeof ConfluenceIntegrationInput.Type;

export const AzureDevOpsIntegrationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      code: Schema_String,
      state: Schema_String,
      organizationName: Schema_String,
    }).annotate({ identifier: "AzureDevOpsIntegrationInput" }),
);

export type AzureDevOpsIntegrationInput =
  typeof AzureDevOpsIntegrationInput.Type;

export const BitbucketDataCenterIntegrationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      targetUrl: Schema_String,
      code: Schema_String,
      state: Schema_String,
    }).annotate({ identifier: "BitbucketDataCenterIntegrationInput" }),
  );

export type BitbucketDataCenterIntegrationInput =
  typeof BitbucketDataCenterIntegrationInput.Type;

export const JiraIntegrationInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    installationId: Schema_String,
    code: Schema_String,
    state: Schema_String,
    siteUrl: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_2,
    ),
  }).annotate({ identifier: "JiraIntegrationInput" }),
);

export type JiraIntegrationInput = typeof JiraIntegrationInput.Type;

export const CustomHeader = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    value: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "CustomHeader" }),
);

export type CustomHeader = typeof CustomHeader.Type;

export const TestScopeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TestScopeType" }),
);

export type TestScopeType = typeof TestScopeType.Type;

export const SelfManagedInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceConfigurationId: Schema_String,
    certificate: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "SelfManagedInput" }),
);

export type SelfManagedInput = typeof SelfManagedInput.Type;

export const HttpVerification = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    token: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    routePath: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "HttpVerification" }),
);

export type HttpVerification = typeof HttpVerification.Type;

export const IntegratedDocument = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    integrationId: Schema_String,
    resourceId: Schema_String,
  }).annotate({ identifier: "IntegratedDocument" }),
);

export type IntegratedDocument = typeof IntegratedDocument.Type;

export const LogType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LogType" }),
);

export type LogType = typeof LogType.Type;

export const StepStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StepStatus" }),
);

export type StepStatus = typeof StepStatus.Type;

export const ContextType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContextType" }),
);

export type ContextType = typeof ContextType.Type;

export const CodeRemediationTaskStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CodeRemediationTaskStatus" }),
);

export type CodeRemediationTaskStatus = typeof CodeRemediationTaskStatus.Type;

export const CodeRemediationTaskDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    repoName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    codeDiffLink: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    pullRequestLink: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "CodeRemediationTaskDetails" }),
);

export type CodeRemediationTaskDetails = typeof CodeRemediationTaskDetails.Type;

export const VerificationScriptEnvVar = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    value: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "VerificationScriptEnvVar" }),
);

export type VerificationScriptEnvVar = typeof VerificationScriptEnvVar.Type;

export const CaCertificateSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        inlinePem: Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8192),
        ),
      }).annotate({ title: "inlinePem" }),
      Schema_Struct({
        artifactId: Schema_String,
      }).annotate({ title: "artifactId" }),
      Schema_Struct({
        s3Location: Schema_String,
      }).annotate({ title: "s3Location" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "CaCertificateSource" }),
);

export type CaCertificateSource = typeof CaCertificateSource.Type;

export const ScopeDecision = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScopeDecision" }),
);

export type ScopeDecision = typeof ScopeDecision.Type;

export const GitLabTokenType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GitLabTokenType" }),
);

export type GitLabTokenType = typeof GitLabTokenType.Type;

export const UserRole = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UserRole" }),
);

export type UserRole = typeof UserRole.Type;

export const NetworkTrafficRuleEffect = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NetworkTrafficRuleEffect" }),
);

export type NetworkTrafficRuleEffect = typeof NetworkTrafficRuleEffect.Type;

export const NetworkTrafficRuleType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NetworkTrafficRuleType" }),
);

export type NetworkTrafficRuleType = typeof NetworkTrafficRuleType.Type;

export const IpAddressType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IpAddressType" }),
);

export type IpAddressType = typeof IpAddressType.Type;

export const DNSRecordType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DNSRecordType" }),
);

export type DNSRecordType = typeof DNSRecordType.Type;

export const SecurityRequirementArtifactFormat =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "SecurityRequirementArtifactFormat" }),
  );

export type SecurityRequirementArtifactFormat =
  typeof SecurityRequirementArtifactFormat.Type;

export const ConfluenceDocumentMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    providerResourceId: Schema_String,
    spaceKey: Schema_String,
    pageId: Schema_String,
    title: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    spaceTitle: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ConfluenceDocumentMetadata" }),
);

export type ConfluenceDocumentMetadata = typeof ConfluenceDocumentMetadata.Type;

export const JiraProjectMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    providerResourceId: Schema_String,
    projectKey: Schema_String,
    projectId: Schema_String,
    projectName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
  }).annotate({ identifier: "JiraProjectMetadata" }),
);

export type JiraProjectMetadata = typeof JiraProjectMetadata.Type;

export const ConfluenceResourceCapabilities = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      fetchDocument: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      createDocument: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      updateDocument: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }).annotate({ identifier: "ConfluenceResourceCapabilities" }),
);

export type ConfluenceResourceCapabilities =
  typeof ConfluenceResourceCapabilities.Type;

export const JiraResourceCapabilities = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    createIssue: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    commentIssue: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "JiraResourceCapabilities" }),
);

export type JiraResourceCapabilities = typeof JiraResourceCapabilities.Type;

export const UserMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    username: Schema_String,
    email: Schema_String,
  }).annotate({ identifier: "UserMetadata" }),
);

export type UserMetadata = typeof UserMetadata.Type;

export const GitHubRepositoryResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    owner: Schema_String,
  }).annotate({ identifier: "GitHubRepositoryResource" }),
);

export type GitHubRepositoryResource = typeof GitHubRepositoryResource.Type;

export const GitLabRepositoryResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    namespace: Schema_String,
  }).annotate({ identifier: "GitLabRepositoryResource" }),
);

export type GitLabRepositoryResource = typeof GitLabRepositoryResource.Type;

export const BitbucketRepositoryResource = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_String,
      workspace: Schema_String,
    }).annotate({ identifier: "BitbucketRepositoryResource" }),
);

export type BitbucketRepositoryResource =
  typeof BitbucketRepositoryResource.Type;

export const ConfluenceDocumentResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    spaceKey: Schema_String,
    pageId: Schema_String,
    title: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    spaceTitle: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ConfluenceDocumentResource" }),
);

export type ConfluenceDocumentResource = typeof ConfluenceDocumentResource.Type;

export const AzureDevOpsRepositoryResource = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_String,
      organization: Schema_String,
      project: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "AzureDevOpsRepositoryResource" }),
);

export type AzureDevOpsRepositoryResource =
  typeof AzureDevOpsRepositoryResource.Type;

export const JiraProjectResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    projectKey: Schema_String,
    projectId: Schema_String,
    projectName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
  }).annotate({ identifier: "JiraProjectResource" }),
);

export type JiraProjectResource = typeof JiraProjectResource.Type;

export const AuthenticationProviderType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AuthenticationProviderType" }),
);

export type AuthenticationProviderType = typeof AuthenticationProviderType.Type;

export const AccessType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AccessType" }),
);

export type AccessType = typeof AccessType.Type;

export const TriggerEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TriggerEvent" }),
);

export type TriggerEvent = typeof TriggerEvent.Type;

export const TriggerFilterType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TriggerFilterType" }),
);

export type TriggerFilterType = typeof TriggerFilterType.Type;

export const TriggerFilterMatchMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TriggerFilterMatchMode" }),
);

export type TriggerFilterMatchMode = typeof TriggerFilterMatchMode.Type;

export const AddArtifactInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    agentSpaceId: Schema_String,
    artifactContent: Schema_String,
    artifactType: ArtifactType,
    fileName: Schema_String,
  }),
);

export type AddArtifactInput = typeof AddArtifactInput.Type;

export const Artifact = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    contents: Schema_String,
    type: ArtifactType,
  }).annotate({ identifier: "Artifact" }),
);

export type Artifact = typeof Artifact.Type;

export const ArtifactSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    artifactId: Schema_String,
    fileName: Schema_String,
    artifactType: ArtifactType,
  }).annotate({ identifier: "ArtifactSummary" }),
);

export type ArtifactSummary = typeof ArtifactSummary.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    fieldList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const BatchCreateSecurityRequirementsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      packId: Schema_String,
      securityRequirements: Schema_Array(CreateSecurityRequirementEntry),
    }),
  );

export type BatchCreateSecurityRequirementsInput =
  typeof BatchCreateSecurityRequirementsInput.Type;

export const BatchCreateSecurityRequirementsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      securityRequirements: Schema_Array(BatchCreateSecurityRequirementResult),
      errors: Schema_Array(BatchSecurityRequirementError),
    }),
  );

export type BatchCreateSecurityRequirementsResponseContent =
  typeof BatchCreateSecurityRequirementsResponseContent.Type;

export const BatchDeleteSecurityRequirementsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      deletedSecurityRequirementNames: Schema_Array(Schema_String),
      errors: Schema_Array(BatchSecurityRequirementError),
    }),
  );

export type BatchDeleteSecurityRequirementsResponseContent =
  typeof BatchDeleteSecurityRequirementsResponseContent.Type;

export const BatchUpdateSecurityRequirementsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      updatedSecurityRequirementNames: Schema_Array(Schema_String),
      errors: Schema_Array(BatchSecurityRequirementError),
    }),
  );

export type BatchUpdateSecurityRequirementsResponseContent =
  typeof BatchUpdateSecurityRequirementsResponseContent.Type;

export const BatchDeleteCodeReviewsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      deleted: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      failed: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DeleteCodeReviewFailure)),
      ),
    }),
  );

export type BatchDeleteCodeReviewsResponseContent =
  typeof BatchDeleteCodeReviewsResponseContent.Type;

export const BatchDeleteThreatModelsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      deleted: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      failed: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DeleteThreatModelFailure)),
      ),
    }),
  );

export type BatchDeleteThreatModelsResponseContent =
  typeof BatchDeleteThreatModelsResponseContent.Type;

export const BatchExportFindingsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    agentSpaceId: Schema_String,
    pentestJobId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    codeReviewJobId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    issueDestination: IssueDestination,
    findingIds: Schema_Array(Schema_String),
  }),
);

export type BatchExportFindingsInput = typeof BatchExportFindingsInput.Type;

export const BatchGetArtifactMetadataResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      artifactMetadataList: Schema_Array(ArtifactMetadataItem),
    }),
  );

export type BatchGetArtifactMetadataResponseContent =
  typeof BatchGetArtifactMetadataResponseContent.Type;

export const BatchGetSecurityRequirementsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      securityRequirements: Schema_Array(BatchGetSecurityRequirementResult),
      errors: Schema_Array(BatchSecurityRequirementError),
    }),
  );

export type BatchGetSecurityRequirementsResponseContent =
  typeof BatchGetSecurityRequirementsResponseContent.Type;

export const BatchUpdateSecurityRequirementsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      packId: Schema_String,
      securityRequirements: Schema_Array(UpdateSecurityRequirementEntry),
    }),
  );

export type BatchUpdateSecurityRequirementsInput =
  typeof BatchUpdateSecurityRequirementsInput.Type;

export const CreateApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    idcInstanceArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    roleArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    defaultKmsKeyId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateApplicationRequest = typeof CreateApplicationRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
    tags: TagMap,
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const InitiateProviderRegistrationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      provider: Provider,
      targetUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      organizationName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      clientId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      clientSecret: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
    }),
  );

export type InitiateProviderRegistrationInput =
  typeof InitiateProviderRegistrationInput.Type;

export const LinkedIssue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    provider: Schema_optionalKey(optionalRestJsonMember(Provider)),
    integrationId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    projectKey: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    issueKey: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    issueId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    issueUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    siteUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "LinkedIssue" }),
);

export type LinkedIssue = typeof LinkedIssue.Type;

export const DeleteMembershipRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String,
    agentSpaceId: Schema_String,
    membershipId: Schema_String,
    memberType: Schema_optionalKey(optionalRestJsonMember(MembershipType)),
  }),
);

export type DeleteMembershipRequest = typeof DeleteMembershipRequest.Type;

export const AWSResources = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vpcs: Schema_optionalKey(optionalRestJsonMember(Schema_Array(VpcConfig))),
    logGroups: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    s3Buckets: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    secretArns: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    lambdaFunctionArns: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    iamRoles: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "AWSResources" }),
);

export type AWSResources = typeof AWSResources.Type;

export const CreatePrivateConnectionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_String,
      type: PrivateConnectionType,
      status: PrivateConnectionStatus,
      resourceGatewayId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      hostAddress: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      vpcId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      resourceConfigurationId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      certificateExpiryTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      dnsResolution: Schema_optionalKey(
        optionalRestJsonMember(ResourceConfigDnsResolution),
      ),
      failureMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreatePrivateConnectionResponseContent =
  typeof CreatePrivateConnectionResponseContent.Type;

export const DeletePrivateConnectionResponseContent =
  CreatePrivateConnectionResponseContent;

export type DeletePrivateConnectionResponseContent =
  typeof DeletePrivateConnectionResponseContent.Type;

export const DescribePrivateConnectionResponseContent =
  CreatePrivateConnectionResponseContent;

export type DescribePrivateConnectionResponseContent =
  typeof DescribePrivateConnectionResponseContent.Type;

export const UpdatePrivateConnectionCertificateResponseContent =
  CreatePrivateConnectionResponseContent;

export type UpdatePrivateConnectionCertificateResponseContent =
  typeof UpdatePrivateConnectionCertificateResponseContent.Type;

export const PrivateConnectionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    type: PrivateConnectionType,
    status: PrivateConnectionStatus,
    resourceGatewayId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    hostAddress: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    vpcId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    resourceConfigurationId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    certificateExpiryTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    dnsResolution: Schema_optionalKey(
      optionalRestJsonMember(ResourceConfigDnsResolution),
    ),
    failureMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "PrivateConnectionSummary" }),
);

export type PrivateConnectionSummary = typeof PrivateConnectionSummary.Type;

export const CreateSecurityRequirementPackInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_String,
      description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      status: Schema_optionalKey(
        optionalRestJsonMember(SecurityRequirementPackStatus),
      ),
      kmsKeyId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateSecurityRequirementPackInput =
  typeof CreateSecurityRequirementPackInput.Type;

export const CreateSecurityRequirementPackResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      packId: Schema_String,
      status: SecurityRequirementPackStatus,
      kmsKeyId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateSecurityRequirementPackResponseContent =
  typeof CreateSecurityRequirementPackResponseContent.Type;

export const UpdateSecurityRequirementPackInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      packId: Schema_String,
      name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      status: Schema_optionalKey(
        optionalRestJsonMember(SecurityRequirementPackStatus),
      ),
    }),
  );

export type UpdateSecurityRequirementPackInput =
  typeof UpdateSecurityRequirementPackInput.Type;

export const UpdateSecurityRequirementPackResponseContent =
  UpdateSecurityRequirementPackInput;

export type UpdateSecurityRequirementPackResponseContent =
  typeof UpdateSecurityRequirementPackResponseContent.Type;

export const CreateTargetDomainInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    targetDomainName: Schema_String,
    verificationMethod: DomainVerificationMethod,
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateTargetDomainInput = typeof CreateTargetDomainInput.Type;

export const UpdateTargetDomainInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    targetDomainId: Schema_String,
    verificationMethod: DomainVerificationMethod,
  }),
);

export type UpdateTargetDomainInput = typeof UpdateTargetDomainInput.Type;

export const VerifyTargetDomainResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      targetDomainId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      domainName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      updatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      verifiedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      status: Schema_optionalKey(optionalRestJsonMember(TargetDomainStatus)),
      verificationStatusReason: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type VerifyTargetDomainResponseContent =
  typeof VerifyTargetDomainResponseContent.Type;

export const TargetDomainSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    targetDomainId: Schema_String,
    domainName: Schema_String,
    verificationStatus: Schema_optionalKey(
      optionalRestJsonMember(TargetDomainStatus),
    ),
  }).annotate({ identifier: "TargetDomainSummary" }),
);

export type TargetDomainSummary = typeof TargetDomainSummary.Type;

export const CreateThreatInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    agentSpaceId: Schema_String,
    threatJobId: Schema_String,
    title: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    statement: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    severity: Schema_optionalKey(optionalRestJsonMember(ThreatSeverity)),
    comments: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    stride: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(StrideCategory)),
    ),
    threatSource: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    prerequisites: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    threatAction: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    threatImpact: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    impactedGoal: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    impactedAssets: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    anchor: Schema_optionalKey(optionalRestJsonMember(ThreatAnchorShape)),
    evidence: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ThreatEvidenceShape)),
    ),
    recommendation: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CreateThreatInput = typeof CreateThreatInput.Type;

export const UpdateThreatInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    threatId: Schema_String,
    agentSpaceId: Schema_String,
    title: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    status: Schema_optionalKey(optionalRestJsonMember(ThreatStatus)),
    comments: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    statement: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    severity: Schema_optionalKey(optionalRestJsonMember(ThreatSeverity)),
    threatSource: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    prerequisites: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    threatAction: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    threatImpact: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    impactedGoal: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    impactedAssets: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    anchor: Schema_optionalKey(optionalRestJsonMember(ThreatAnchorShape)),
    evidence: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ThreatEvidenceShape)),
    ),
    recommendation: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type UpdateThreatInput = typeof UpdateThreatInput.Type;

export const CreateThreatResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      threatId: Schema_String,
      threatJobId: Schema_String,
      title: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      statement: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      severity: Schema_optionalKey(optionalRestJsonMember(ThreatSeverity)),
      status: Schema_optionalKey(optionalRestJsonMember(ThreatStatus)),
      comments: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      stride: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(StrideCategory)),
      ),
      threatSource: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      prerequisites: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      threatAction: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      threatImpact: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      impactedGoal: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      impactedAssets: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      anchor: Schema_optionalKey(optionalRestJsonMember(ThreatAnchorShape)),
      evidence: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ThreatEvidenceShape)),
      ),
      recommendation: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      createdBy: Schema_optionalKey(optionalRestJsonMember(ThreatActor)),
      updatedBy: Schema_optionalKey(optionalRestJsonMember(ThreatActor)),
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      updatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
);

export type CreateThreatResponseContent =
  typeof CreateThreatResponseContent.Type;

export const UpdateThreatResponseContent = CreateThreatResponseContent;

export type UpdateThreatResponseContent =
  typeof UpdateThreatResponseContent.Type;

export const Threat = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    threatId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    threatJobId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    title: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    statement: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    severity: Schema_optionalKey(optionalRestJsonMember(ThreatSeverity)),
    status: Schema_optionalKey(optionalRestJsonMember(ThreatStatus)),
    comments: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    threatSource: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    prerequisites: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    threatAction: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    threatImpact: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    impactedGoal: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    impactedAssets: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    anchor: Schema_optionalKey(optionalRestJsonMember(ThreatAnchorShape)),
    evidence: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ThreatEvidenceShape)),
    ),
    stride: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(StrideCategory)),
    ),
    recommendation: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    createdBy: Schema_optionalKey(optionalRestJsonMember(ThreatActor)),
    updatedBy: Schema_optionalKey(optionalRestJsonMember(ThreatActor)),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "Threat" }),
);

export type Threat = typeof Threat.Type;

export const ThreatSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    threatId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    threatJobId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    title: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    statement: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    severity: Schema_optionalKey(optionalRestJsonMember(ThreatSeverity)),
    status: Schema_optionalKey(optionalRestJsonMember(ThreatStatus)),
    stride: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(StrideCategory)),
    ),
    createdBy: Schema_optionalKey(optionalRestJsonMember(ThreatActor)),
    updatedBy: Schema_optionalKey(optionalRestJsonMember(ThreatActor)),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "ThreatSummary" }),
);

export type ThreatSummary = typeof ThreatSummary.Type;

export const GetApplicationResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      applicationId: Schema_String,
      domain: Schema_String,
      applicationName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      idcConfiguration: Schema_optionalKey(
        optionalRestJsonMember(IdCConfiguration),
      ),
      roleArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      defaultKmsKeyId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
);

export type GetApplicationResponseContent =
  typeof GetApplicationResponseContent.Type;

export const GetIntegrationResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      integrationId: Schema_String,
      installationId: Schema_String,
      provider: Provider,
      providerType: ProviderType,
      displayName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      kmsKeyId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      targetUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      siteUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      webhookUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      privateConnectionName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
);

export type GetIntegrationResponseContent =
  typeof GetIntegrationResponseContent.Type;

export const IntegrationFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        provider: Provider,
      }).annotate({ title: "provider" }),
      Schema_Struct({
        providerType: ProviderType,
      }).annotate({ title: "providerType" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "IntegrationFilter" }),
);

export type IntegrationFilter = typeof IntegrationFilter.Type;

export const IntegrationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    integrationId: Schema_String,
    installationId: Schema_String,
    provider: Provider,
    providerType: ProviderType,
    displayName: Schema_String,
    targetUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    webhookUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    privateConnectionName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "IntegrationSummary" }),
);

export type IntegrationSummary = typeof IntegrationSummary.Type;

export const ListSecurityRequirementPackFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      managementType: Schema_optionalKey(
        optionalRestJsonMember(ManagementType),
      ),
      status: Schema_optionalKey(
        optionalRestJsonMember(SecurityRequirementPackStatus),
      ),
    }).annotate({ identifier: "ListSecurityRequirementPackFilter" }),
  );

export type ListSecurityRequirementPackFilter =
  typeof ListSecurityRequirementPackFilter.Type;

export const SecurityRequirementPackSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      packId: Schema_String,
      name: Schema_String,
      description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      vendorName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      managementType: ManagementType,
      status: SecurityRequirementPackStatus,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
    }).annotate({ identifier: "SecurityRequirementPackSummary" }),
);

export type SecurityRequirementPackSummary =
  typeof SecurityRequirementPackSummary.Type;

export const GetSecurityRequirementPackResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      packId: Schema_String,
      name: Schema_String,
      description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      vendorName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      managementType: ManagementType,
      status: SecurityRequirementPackStatus,
      importStatus: Schema_optionalKey(
        optionalRestJsonMember(SecurityRequirementPackImportStatus),
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
      kmsKeyId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetSecurityRequirementPackResponseContent =
  typeof GetSecurityRequirementPackResponseContent.Type;

export const ImportSecurityRequirementsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      packId: Schema_String,
      importStatus: SecurityRequirementPackImportStatus,
    }),
  );

export type ImportSecurityRequirementsResponseContent =
  typeof ImportSecurityRequirementsResponseContent.Type;

export const ListActorMessagesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      messages: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ActorMessage)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListActorMessagesResponseContent =
  typeof ListActorMessagesResponseContent.Type;

export const ListAgentSpacesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      agentSpaceSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AgentSpaceSummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListAgentSpacesResponseContent =
  typeof ListAgentSpacesResponseContent.Type;

export const ListApplicationsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      applicationSummaries: Schema_Array(ApplicationSummary),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListApplicationsResponseContent =
  typeof ListApplicationsResponseContent.Type;

export const ListCodeReviewJobTasksInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      agentSpaceId: Schema_String,
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      codeReviewJobId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      stepName: Schema_optionalKey(optionalRestJsonMember(StepName)),
      categoryName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListCodeReviewJobTasksInput =
  typeof ListCodeReviewJobTasksInput.Type;

export const ListPentestJobTasksInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    agentSpaceId: Schema_String,
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    pentestJobId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    stepName: Schema_optionalKey(optionalRestJsonMember(StepName)),
    categoryName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListPentestJobTasksInput = typeof ListPentestJobTasksInput.Type;

export const ListCodeReviewsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      codeReviewSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(CodeReviewSummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListCodeReviewsResponseContent =
  typeof ListCodeReviewsResponseContent.Type;

export const ListDiscoveredEndpointsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      discoveredEndpoints: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DiscoveredEndpoint)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListDiscoveredEndpointsResponseContent =
  typeof ListDiscoveredEndpointsResponseContent.Type;

export const UpdateFindingInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    findingId: Schema_String,
    agentSpaceId: Schema_String,
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    riskType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    riskLevel: Schema_optionalKey(optionalRestJsonMember(RiskLevel)),
    riskScore: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    attackScript: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    reasoning: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    status: Schema_optionalKey(optionalRestJsonMember(FindingStatus)),
    customerNote: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type UpdateFindingInput = typeof UpdateFindingInput.Type;

export const ListFindingsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    pentestJobId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    codeReviewJobId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    agentSpaceId: Schema_String,
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    riskType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    riskLevel: Schema_optionalKey(optionalRestJsonMember(RiskLevel)),
    status: Schema_optionalKey(optionalRestJsonMember(FindingStatus)),
    confidence: Schema_optionalKey(optionalRestJsonMember(ConfidenceLevel)),
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListFindingsInput = typeof ListFindingsInput.Type;

export const ListIntegratedResourcesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      agentSpaceId: Schema_String,
      integrationId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      resourceType: Schema_optionalKey(optionalRestJsonMember(ResourceType)),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type ListIntegratedResourcesInput =
  typeof ListIntegratedResourcesInput.Type;

export const ListMembershipsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String,
    agentSpaceId: Schema_String,
    memberType: Schema_optionalKey(
      optionalRestJsonMember(MembershipTypeFilter),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListMembershipsRequest = typeof ListMembershipsRequest.Type;

export const ListPentestJobsForPentestInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      pentestId: Schema_String,
      agentSpaceId: Schema_String,
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      jobType: Schema_optionalKey(optionalRestJsonMember(JobType)),
    }),
);

export type ListPentestJobsForPentestInput =
  typeof ListPentestJobsForPentestInput.Type;

export const ListPentestsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      pentestSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PentestSummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListPentestsResponseContent =
  typeof ListPentestsResponseContent.Type;

export const ListSecurityRequirementsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      securityRequirementSummaries: Schema_Array(SecurityRequirementSummary),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListSecurityRequirementsResponseContent =
  typeof ListSecurityRequirementsResponseContent.Type;

export const ListThreatModelsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      threatModelSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ThreatModelSummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListThreatModelsResponseContent =
  typeof ListThreatModelsResponseContent.Type;

export const StartCodeReviewJobInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    agentSpaceId: Schema_String,
    codeReviewId: Schema_String,
    diffSource: Schema_optionalKey(optionalRestJsonMember(DiffSource)),
  }),
);

export type StartCodeReviewJobInput = typeof StartCodeReviewJobInput.Type;

export const StartCodeReviewJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      title: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      status: Schema_optionalKey(optionalRestJsonMember(JobStatus)),
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      updatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      codeReviewId: Schema_String,
      codeReviewJobId: Schema_String,
      agentSpaceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type StartCodeReviewJobResponseContent =
  typeof StartCodeReviewJobResponseContent.Type;

export const StartPentestJobResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      title: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      status: Schema_optionalKey(optionalRestJsonMember(JobStatus)),
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      updatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      pentestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      pentestJobId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      agentSpaceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type StartPentestJobResponseContent =
  typeof StartPentestJobResponseContent.Type;

export const StartThreatModelJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      title: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      status: Schema_optionalKey(optionalRestJsonMember(JobStatus)),
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      updatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      threatModelId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      threatModelJobId: Schema_String,
      agentSpaceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type StartThreatModelJobResponseContent =
  typeof StartThreatModelJobResponseContent.Type;

export const CodeReviewJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    codeReviewJobId: Schema_String,
    codeReviewId: Schema_String,
    title: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    status: Schema_optionalKey(optionalRestJsonMember(JobStatus)),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "CodeReviewJobSummary" }),
);

export type CodeReviewJobSummary = typeof CodeReviewJobSummary.Type;

export const PentestJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pentestJobId: Schema_String,
    pentestId: Schema_String,
    title: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    status: Schema_optionalKey(optionalRestJsonMember(JobStatus)),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    jobType: Schema_optionalKey(optionalRestJsonMember(JobType)),
    reportUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "PentestJobSummary" }),
);

export type PentestJobSummary = typeof PentestJobSummary.Type;

export const ThreatModelJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    threatModelJobId: Schema_String,
    threatModelId: Schema_String,
    agentSpaceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    title: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    status: Schema_optionalKey(optionalRestJsonMember(JobStatus)),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "ThreatModelJobSummary" }),
);

export type ThreatModelJobSummary = typeof ThreatModelJobSummary.Type;

export const StartPentestJobInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    agentSpaceId: Schema_String,
    pentestId: Schema_String,
    jobType: Schema_optionalKey(optionalRestJsonMember(JobType)),
    selectedFindingIds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    scopeChanges: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ScopeChange)),
    ),
  }),
);

export type StartPentestJobInput = typeof StartPentestJobInput.Type;

export const UpdateIntegrationInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    integrationId: Schema_String,
    webhookAction: WebhookAction,
  }),
);

export type UpdateIntegrationInput = typeof UpdateIntegrationInput.Type;

export const BatchDisassociateFindingIssueError =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      findingId: Schema_String,
      code: ErrorCode,
      message: Schema_String.check(Schema_isMaxCodePoints(300)),
    }).annotate({ identifier: "BatchDisassociateFindingIssueError" }),
  );

export type BatchDisassociateFindingIssueError =
  typeof BatchDisassociateFindingIssueError.Type;

export const BatchExportFindingError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    findingId: Schema_String,
    code: ErrorCode,
    message: Schema_String.check(Schema_isMaxCodePoints(300)),
  }).annotate({ identifier: "BatchExportFindingError" }),
);

export type BatchExportFindingError = typeof BatchExportFindingError.Type;

export const ErrorInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    code: Schema_optionalKey(optionalRestJsonMember(ErrorCode)),
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ErrorInformation" }),
);

export type ErrorInformation = typeof ErrorInformation.Type;

export const ReportFilters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    riskLevels: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(RiskLevel).check(Schema_isMaxLength(50)),
      ),
    ),
    confidenceLevels: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ConfidenceLevel).check(Schema_isMaxLength(50)),
      ),
    ),
    statuses: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(FindingStatus).check(Schema_isMaxLength(50)),
      ),
    ),
    riskTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(RiskType).check(Schema_isMaxLength(50)),
      ),
    ),
    findingTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ).check(Schema_isMaxLength(50)),
      ),
    ),
    taskStatuses: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(TaskExecutionStatus).check(Schema_isMaxLength(50)),
      ),
    ),
    annotationNotes: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    complianceReport: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "ReportFilters" }),
);

export type ReportFilters = typeof ReportFilters.Type;

export const CodeReviewJobTaskSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    taskId: Schema_String,
    codeReviewId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    codeReviewJobId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    agentSpaceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    title: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    riskType: Schema_optionalKey(optionalRestJsonMember(RiskType)),
    executionStatus: Schema_optionalKey(
      optionalRestJsonMember(TaskExecutionStatus),
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "CodeReviewJobTaskSummary" }),
);

export type CodeReviewJobTaskSummary = typeof CodeReviewJobTaskSummary.Type;

export const TaskSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    taskId: Schema_String,
    pentestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    pentestJobId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    agentSpaceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    title: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    riskType: Schema_optionalKey(optionalRestJsonMember(RiskType)),
    executionStatus: Schema_optionalKey(
      optionalRestJsonMember(TaskExecutionStatus),
    ),
    taskHours: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "TaskSummary" }),
);

export type TaskSummary = typeof TaskSummary.Type;

export const ThreatModelJobTaskSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    taskId: Schema_String,
    threatModelId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    threatModelJobId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    agentSpaceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    title: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    executionStatus: Schema_optionalKey(
      optionalRestJsonMember(TaskExecutionStatus),
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "ThreatModelJobTaskSummary" }),
);

export type ThreatModelJobTaskSummary = typeof ThreatModelJobTaskSummary.Type;

export const FindingSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    findingId: Schema_String,
    agentSpaceId: Schema_String,
    pentestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    pentestJobId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    codeReviewId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    codeReviewJobId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    status: Schema_optionalKey(optionalRestJsonMember(FindingStatus)),
    riskType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    riskLevel: Schema_optionalKey(optionalRestJsonMember(RiskLevel)),
    confidence: Schema_optionalKey(optionalRestJsonMember(ConfidenceLevel)),
    validationStatus: Schema_optionalKey(
      optionalRestJsonMember(ValidationStatus),
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "FindingSummary" }),
);

export type FindingSummary = typeof FindingSummary.Type;

export const TestScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: TestScopeType,
  }).annotate({ identifier: "TestScope" }),
);

export type TestScope = typeof TestScope.Type;

export const DocumentInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3Location: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    artifactId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    integratedDocument: Schema_optionalKey(
      optionalRestJsonMember(IntegratedDocument),
    ),
  }).annotate({ identifier: "DocumentInfo" }),
);

export type DocumentInfo = typeof DocumentInfo.Type;

export const LogLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    logType: Schema_optionalKey(optionalRestJsonMember(LogType)),
    cloudWatchLog: Schema_optionalKey(optionalRestJsonMember(CloudWatchLog)),
  }).annotate({ identifier: "LogLocation" }),
);

export type LogLocation = typeof LogLocation.Type;

export const Step = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(StepName)),
    status: Schema_optionalKey(optionalRestJsonMember(StepStatus)),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "Step" }),
);

export type Step = typeof Step.Type;

export const ExecutionContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    contextType: Schema_optionalKey(optionalRestJsonMember(ContextType)),
    context: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    timestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "ExecutionContext" }),
);

export type ExecutionContext = typeof ExecutionContext.Type;

export const CodeRemediationTask = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: CodeRemediationTaskStatus,
    statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    taskDetails: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(CodeRemediationTaskDetails)),
    ),
  }).annotate({ identifier: "CodeRemediationTask" }),
);

export type CodeRemediationTask = typeof CodeRemediationTask.Type;

export const VerificationScript = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scriptType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    scriptUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    instructions: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    envVars: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(VerificationScriptEnvVar)),
    ),
  }).annotate({ identifier: "VerificationScript" }),
);

export type VerificationScript = typeof VerificationScript.Type;

export const TrustedCaCertificate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    source: CaCertificateSource,
  }).annotate({ identifier: "TrustedCaCertificate", format: "password" }),
);

export type TrustedCaCertificate = typeof TrustedCaCertificate.Type;

export const ScopeResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    decision: ScopeDecision,
    reason: Schema_String,
  }).annotate({ identifier: "ScopeResult" }),
);

export type ScopeResult = typeof ScopeResult.Type;

export const GitLabIntegrationInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accessToken: Schema_String.annotate({ format: "password" }),
    targetUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    tokenType: GitLabTokenType,
    groupId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "GitLabIntegrationInput" }),
);

export type GitLabIntegrationInput = typeof GitLabIntegrationInput.Type;

export const UserConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    role: Schema_optionalKey(optionalRestJsonMember(UserRole)),
  }).annotate({ identifier: "UserConfig" }),
);

export type UserConfig = typeof UserConfig.Type;

export const NetworkTrafficRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    effect: Schema_optionalKey(
      optionalRestJsonMember(NetworkTrafficRuleEffect),
    ),
    pattern: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    networkTrafficRuleType: Schema_optionalKey(
      optionalRestJsonMember(NetworkTrafficRuleType),
    ),
  }).annotate({ identifier: "NetworkTrafficRule" }),
);

export type NetworkTrafficRule = typeof NetworkTrafficRule.Type;

export const ServiceManagedInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    hostAddress: Schema_String,
    vpcId: Schema_String,
    subnetIds: Schema_Array(Schema_String),
    securityGroupIds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    ipAddressType: Schema_optionalKey(optionalRestJsonMember(IpAddressType)),
    ipv4AddressesPerEni: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    portRanges: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    certificate: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    dnsResolution: Schema_optionalKey(
      optionalRestJsonMember(ResourceConfigDnsResolution),
    ),
  }).annotate({ identifier: "ServiceManagedInput" }),
);

export type ServiceManagedInput = typeof ServiceManagedInput.Type;

export const DnsVerification = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    token: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    dnsRecordName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    dnsRecordType: Schema_optionalKey(optionalRestJsonMember(DNSRecordType)),
  }).annotate({ identifier: "DnsVerification" }),
);

export type DnsVerification = typeof DnsVerification.Type;

export const SecurityRequirementArtifact = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_String,
      format: SecurityRequirementArtifactFormat,
      content: Schema_String,
    }).annotate({ identifier: "SecurityRequirementArtifact" }),
);

export type SecurityRequirementArtifact =
  typeof SecurityRequirementArtifact.Type;

export const MemberMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        user: UserMetadata,
      }).annotate({ title: "user" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "MemberMetadata" }),
);

export type MemberMetadata = typeof MemberMetadata.Type;

export const IntegratedResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        githubRepository: GitHubRepositoryResource,
      }).annotate({ title: "githubRepository" }),
      Schema_Struct({
        gitlabRepository: GitLabRepositoryResource,
      }).annotate({ title: "gitlabRepository" }),
      Schema_Struct({
        bitbucketRepository: BitbucketRepositoryResource,
      }).annotate({ title: "bitbucketRepository" }),
      Schema_Struct({
        confluenceDocument: ConfluenceDocumentResource,
      }).annotate({ title: "confluenceDocument" }),
      Schema_Struct({
        azureDevOpsRepository: AzureDevOpsRepositoryResource,
      }).annotate({ title: "azureDevOpsRepository" }),
      Schema_Struct({
        jiraProject: JiraProjectResource,
      }).annotate({ title: "jiraProject" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "IntegratedResource" }),
);

export type IntegratedResource = typeof IntegratedResource.Type;

export const Authentication = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    providerType: Schema_optionalKey(
      optionalRestJsonMember(AuthenticationProviderType),
    ),
    value: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Authentication" }),
);

export type Authentication = typeof Authentication.Type;

export const GitHubRepositoryMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    providerResourceId: Schema_String,
    owner: Schema_String,
    accessType: Schema_optionalKey(optionalRestJsonMember(AccessType)),
  }).annotate({ identifier: "GitHubRepositoryMetadata" }),
);

export type GitHubRepositoryMetadata = typeof GitHubRepositoryMetadata.Type;

export const GitLabRepositoryMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    providerResourceId: Schema_String,
    namespace: Schema_String,
    accessType: Schema_optionalKey(optionalRestJsonMember(AccessType)),
  }).annotate({ identifier: "GitLabRepositoryMetadata" }),
);

export type GitLabRepositoryMetadata = typeof GitLabRepositoryMetadata.Type;

export const BitbucketRepositoryMetadata = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_String,
      providerResourceId: Schema_String,
      workspace: Schema_String,
      accessType: Schema_optionalKey(optionalRestJsonMember(AccessType)),
    }).annotate({ identifier: "BitbucketRepositoryMetadata" }),
);

export type BitbucketRepositoryMetadata =
  typeof BitbucketRepositoryMetadata.Type;

export const AzureDevOpsRepositoryMetadata = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_String,
      providerResourceId: Schema_String,
      organization: Schema_String,
      project: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      projectId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      accessType: Schema_optionalKey(optionalRestJsonMember(AccessType)),
    }).annotate({ identifier: "AzureDevOpsRepositoryMetadata" }),
);

export type AzureDevOpsRepositoryMetadata =
  typeof AzureDevOpsRepositoryMetadata.Type;

export const TriggerFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: TriggerFilterType,
    patterns: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(20)),
    matchMode: Schema_optionalKey(
      optionalRestJsonMember(TriggerFilterMatchMode),
    ),
  }).annotate({ identifier: "TriggerFilter" }),
);

export type TriggerFilter = typeof TriggerFilter.Type;

export const GetArtifactResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    agentSpaceId: Schema_String,
    artifactId: Schema_String,
    artifact: Artifact,
    fileName: Schema_String,
    updatedAt: Schema_String.annotate({ format: "date-time" }),
  }),
);

export type GetArtifactResponseContent = typeof GetArtifactResponseContent.Type;

export const ListArtifactsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      artifactSummaries: Schema_Array(ArtifactSummary),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListArtifactsResponseContent =
  typeof ListArtifactsResponseContent.Type;

export const BatchExportFindingResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    findingId: Schema_String,
    linkedIssue: LinkedIssue,
  }).annotate({ identifier: "BatchExportFindingResult" }),
);

export type BatchExportFindingResult = typeof BatchExportFindingResult.Type;

export const CreateAgentSpaceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    awsResources: Schema_optionalKey(optionalRestJsonMember(AWSResources)),
    targetDomainIds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    codeReviewSettings: Schema_optionalKey(
      optionalRestJsonMember(CodeReviewSettings),
    ),
    kmsKeyId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateAgentSpaceInput = typeof CreateAgentSpaceInput.Type;

export const CreateAgentSpaceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      agentSpaceId: Schema_String,
      name: Schema_String,
      description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      awsResources: Schema_optionalKey(optionalRestJsonMember(AWSResources)),
      targetDomainIds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      codeReviewSettings: Schema_optionalKey(
        optionalRestJsonMember(CodeReviewSettings),
      ),
      kmsKeyId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      updatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
);

export type CreateAgentSpaceResponseContent =
  typeof CreateAgentSpaceResponseContent.Type;

export const UpdateAgentSpaceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    agentSpaceId: Schema_String,
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    awsResources: Schema_optionalKey(optionalRestJsonMember(AWSResources)),
    targetDomainIds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    codeReviewSettings: Schema_optionalKey(
      optionalRestJsonMember(CodeReviewSettings),
    ),
  }),
);

export type UpdateAgentSpaceInput = typeof UpdateAgentSpaceInput.Type;

export const UpdateAgentSpaceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      agentSpaceId: Schema_String,
      name: Schema_String,
      description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      awsResources: Schema_optionalKey(optionalRestJsonMember(AWSResources)),
      targetDomainIds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      codeReviewSettings: Schema_optionalKey(
        optionalRestJsonMember(CodeReviewSettings),
      ),
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      updatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
);

export type UpdateAgentSpaceResponseContent =
  typeof UpdateAgentSpaceResponseContent.Type;

export const AgentSpace = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    agentSpaceId: Schema_String,
    name: Schema_String,
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    awsResources: Schema_optionalKey(optionalRestJsonMember(AWSResources)),
    targetDomainIds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    codeReviewSettings: Schema_optionalKey(
      optionalRestJsonMember(CodeReviewSettings),
    ),
    kmsKeyId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "AgentSpace" }),
);

export type AgentSpace = typeof AgentSpace.Type;

export const ListPrivateConnectionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      privateConnections: Schema_Array(PrivateConnectionSummary),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListPrivateConnectionsResponseContent =
  typeof ListPrivateConnectionsResponseContent.Type;

export const ListTargetDomainsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      targetDomainSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(TargetDomainSummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListTargetDomainsResponseContent =
  typeof ListTargetDomainsResponseContent.Type;

export const BatchGetThreatsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      threats: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Threat))),
      notFound: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }),
);

export type BatchGetThreatsResponseContent =
  typeof BatchGetThreatsResponseContent.Type;

export const ListThreatsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    threats: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ThreatSummary)),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListThreatsResponseContent = typeof ListThreatsResponseContent.Type;

export const ListIntegrationsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    filter: Schema_optionalKey(optionalRestJsonMember(IntegrationFilter)),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ListIntegrationsInput = typeof ListIntegrationsInput.Type;

export const ListIntegrationsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      integrationSummaries: Schema_Array(IntegrationSummary),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListIntegrationsResponseContent =
  typeof ListIntegrationsResponseContent.Type;

export const ListSecurityRequirementPacksInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      filter: Schema_optionalKey(
        optionalRestJsonMember(ListSecurityRequirementPackFilter),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type ListSecurityRequirementPacksInput =
  typeof ListSecurityRequirementPacksInput.Type;

export const ListSecurityRequirementPacksResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      securityRequirementPackSummaries: Schema_Array(
        SecurityRequirementPackSummary,
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListSecurityRequirementPacksResponseContent =
  typeof ListSecurityRequirementPacksResponseContent.Type;

export const ListCodeReviewJobsForCodeReviewResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      codeReviewJobSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(CodeReviewJobSummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListCodeReviewJobsForCodeReviewResponseContent =
  typeof ListCodeReviewJobsForCodeReviewResponseContent.Type;

export const ListPentestJobsForPentestResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      pentestJobSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PentestJobSummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListPentestJobsForPentestResponseContent =
  typeof ListPentestJobsForPentestResponseContent.Type;

export const ListThreatModelJobsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      threatModelJobSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ThreatModelJobSummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListThreatModelJobsResponseContent =
  typeof ListThreatModelJobsResponseContent.Type;

export const BatchDisassociateFindingIssueResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      errors: Schema_Array(BatchDisassociateFindingIssueError),
    }),
  );

export type BatchDisassociateFindingIssueResponseContent =
  typeof BatchDisassociateFindingIssueResponseContent.Type;

export const ListCodeReviewJobTasksResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      codeReviewJobTaskSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(CodeReviewJobTaskSummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListCodeReviewJobTasksResponseContent =
  typeof ListCodeReviewJobTasksResponseContent.Type;

export const ListPentestJobTasksResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      taskSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(TaskSummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListPentestJobTasksResponseContent =
  typeof ListPentestJobTasksResponseContent.Type;

export const ListThreatModelJobTasksResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      threatModelJobTaskSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ThreatModelJobTaskSummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListThreatModelJobTasksResponseContent =
  typeof ListThreatModelJobTasksResponseContent.Type;

export const ListFindingsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      findingsSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(FindingSummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListFindingsResponseContent =
  typeof ListFindingsResponseContent.Type;

export const ThreatModelJob = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    threatModelJobId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    threatModelId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    agentSpaceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    title: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    status: Schema_optionalKey(optionalRestJsonMember(JobStatus)),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    executionStartTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    executionEndTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    sourceCode: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SourceCodeRepository)),
    ),
    integratedRepositories: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(IntegratedRepository)),
    ),
    documents: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(DocumentInfo)),
    ),
    scopeDocs: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(DocumentInfo)),
    ),
    errorInformation: Schema_optionalKey(
      optionalRestJsonMember(ErrorInformation),
    ),
    systemOverview: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    reportDestination: Schema_optionalKey(
      optionalRestJsonMember(ReportDestination),
    ),
  }).annotate({ identifier: "ThreatModelJob" }),
);

export type ThreatModelJob = typeof ThreatModelJob.Type;

export const CodeReviewJobTask = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    taskId: Schema_String,
    codeReviewId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    codeReviewJobId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    agentSpaceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    title: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    categories: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Category)),
    ),
    riskType: Schema_optionalKey(optionalRestJsonMember(RiskType)),
    executionStatus: Schema_optionalKey(
      optionalRestJsonMember(TaskExecutionStatus),
    ),
    logsLocation: Schema_optionalKey(optionalRestJsonMember(LogLocation)),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "CodeReviewJobTask" }),
);

export type CodeReviewJobTask = typeof CodeReviewJobTask.Type;

export const Task = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    taskId: Schema_String,
    pentestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    pentestJobId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    agentSpaceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    title: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    categories: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Category)),
    ),
    riskType: Schema_optionalKey(optionalRestJsonMember(RiskType)),
    targetEndpoint: Schema_optionalKey(optionalRestJsonMember(Endpoint)),
    executionStatus: Schema_optionalKey(
      optionalRestJsonMember(TaskExecutionStatus),
    ),
    logsLocation: Schema_optionalKey(optionalRestJsonMember(LogLocation)),
    taskHours: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "Task" }),
);

export type Task = typeof Task.Type;

export const ThreatModelJobTask = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    taskId: Schema_String,
    threatModelId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    threatModelJobId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    agentSpaceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    title: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    executionStatus: Schema_optionalKey(
      optionalRestJsonMember(TaskExecutionStatus),
    ),
    logsLocation: Schema_optionalKey(optionalRestJsonMember(LogLocation)),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "ThreatModelJobTask" }),
);

export type ThreatModelJobTask = typeof ThreatModelJobTask.Type;

export const CodeReviewJob = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    codeReviewJobId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    codeReviewId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    title: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    overview: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    status: Schema_optionalKey(optionalRestJsonMember(JobStatus)),
    documents: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(DocumentInfo)),
    ),
    sourceCode: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SourceCodeRepository)),
    ),
    steps: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Step))),
    executionContext: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ExecutionContext)),
    ),
    serviceRole: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    logConfig: Schema_optionalKey(optionalRestJsonMember(CloudWatchLog)),
    errorInformation: Schema_optionalKey(
      optionalRestJsonMember(ErrorInformation),
    ),
    integratedRepositories: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(IntegratedRepository)),
    ),
    codeRemediationStrategy: Schema_optionalKey(
      optionalRestJsonMember(CodeRemediationStrategy),
    ),
    maxTaskHours: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    reportDestination: Schema_optionalKey(
      optionalRestJsonMember(ReportDestination),
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "CodeReviewJob" }),
);

export type CodeReviewJob = typeof CodeReviewJob.Type;

export const Finding = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    findingId: Schema_String,
    agentSpaceId: Schema_String,
    pentestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    pentestJobId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    codeReviewId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    codeReviewJobId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    taskId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    status: Schema_optionalKey(optionalRestJsonMember(FindingStatus)),
    riskType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    riskLevel: Schema_optionalKey(optionalRestJsonMember(RiskLevel)),
    riskScore: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    reasoning: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    confidence: Schema_optionalKey(optionalRestJsonMember(ConfidenceLevel)),
    validationStatus: Schema_optionalKey(
      optionalRestJsonMember(ValidationStatus),
    ),
    attackScript: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    remediationCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    codeRemediationTask: Schema_optionalKey(
      optionalRestJsonMember(CodeRemediationTask),
    ),
    lastUpdatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    customerNote: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    codeLocations: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(CodeLocation)),
    ),
    verificationScript: Schema_optionalKey(
      optionalRestJsonMember(VerificationScript),
    ),
    alignmentRationale: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    revalidationJobIds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    originalFindingId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    linkedIssue: Schema_optionalKey(optionalRestJsonMember(LinkedIssue)),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "Finding" }),
);

export type Finding = typeof Finding.Type;

export const ProviderInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        github: GitHubIntegrationInput,
      }).annotate({ title: "github" }),
      Schema_Struct({
        gitlab: GitLabIntegrationInput,
      }).annotate({ title: "gitlab" }),
      Schema_Struct({
        bitbucket: BitbucketIntegrationInput,
      }).annotate({ title: "bitbucket" }),
      Schema_Struct({
        confluence: ConfluenceIntegrationInput,
      }).annotate({ title: "confluence" }),
      Schema_Struct({
        azureDevOps: AzureDevOpsIntegrationInput,
      }).annotate({ title: "azureDevOps" }),
      Schema_Struct({
        bitbucketDataCenter: BitbucketDataCenterIntegrationInput,
      }).annotate({ title: "bitbucketDataCenter" }),
      Schema_Struct({
        jira: JiraIntegrationInput,
      }).annotate({ title: "jira" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ProviderInput" }),
);

export type ProviderInput = typeof ProviderInput.Type;

export const MembershipConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        user: UserConfig,
      }).annotate({ title: "user" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "MembershipConfig" }),
);

export type MembershipConfig = typeof MembershipConfig.Type;

export const NetworkTrafficConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    rules: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(NetworkTrafficRule)),
    ),
    customHeaders: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(CustomHeader)),
    ),
  }).annotate({ identifier: "NetworkTrafficConfig" }),
);

export type NetworkTrafficConfig = typeof NetworkTrafficConfig.Type;

export const PrivateConnectionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        serviceManaged: ServiceManagedInput,
      }).annotate({ title: "serviceManaged" }),
      Schema_Struct({
        selfManaged: SelfManagedInput,
      }).annotate({ title: "selfManaged" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "PrivateConnectionMode" }),
);

export type PrivateConnectionMode = typeof PrivateConnectionMode.Type;

export const VerificationDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    method: Schema_optionalKey(
      optionalRestJsonMember(DomainVerificationMethod),
    ),
    dnsTxt: Schema_optionalKey(optionalRestJsonMember(DnsVerification)),
    httpRoute: Schema_optionalKey(optionalRestJsonMember(HttpVerification)),
  }).annotate({ identifier: "VerificationDetails" }),
);

export type VerificationDetails = typeof VerificationDetails.Type;

export const ImportSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        documents: Schema_Array(SecurityRequirementArtifact),
      }).annotate({ title: "documents" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ImportSource" }),
);

export type ImportSource = typeof ImportSource.Type;

export const Actor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    identifier: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    uris: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    authentication: Schema_optionalKey(optionalRestJsonMember(Authentication)),
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    enableEmailMfa: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    mfaForwardingAddress: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "Actor" }),
);

export type Actor = typeof Actor.Type;

export const IntegratedResourceMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        githubRepository: GitHubRepositoryMetadata,
      }).annotate({ title: "githubRepository" }),
      Schema_Struct({
        gitlabRepository: GitLabRepositoryMetadata,
      }).annotate({ title: "gitlabRepository" }),
      Schema_Struct({
        bitbucketRepository: BitbucketRepositoryMetadata,
      }).annotate({ title: "bitbucketRepository" }),
      Schema_Struct({
        confluenceDocument: ConfluenceDocumentMetadata,
      }).annotate({ title: "confluenceDocument" }),
      Schema_Struct({
        azureDevOpsRepository: AzureDevOpsRepositoryMetadata,
      }).annotate({ title: "azureDevOpsRepository" }),
      Schema_Struct({
        jiraProject: JiraProjectMetadata,
      }).annotate({ title: "jiraProject" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "IntegratedResourceMetadata" }),
);

export type IntegratedResourceMetadata = typeof IntegratedResourceMetadata.Type;

export const TriggerFilterGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    events: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(TriggerEvent).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    filters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(TriggerFilter).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(5),
        ),
      ),
    ),
  }).annotate({ identifier: "TriggerFilterGroup" }),
);

export type TriggerFilterGroup = typeof TriggerFilterGroup.Type;

export const BatchExportFindingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      results: Schema_Array(BatchExportFindingResult),
      errors: Schema_Array(BatchExportFindingError),
    }),
  );

export type BatchExportFindingsResponseContent =
  typeof BatchExportFindingsResponseContent.Type;

export const BatchGetAgentSpacesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      agentSpaces: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AgentSpace)),
      ),
      notFound: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }),
  );

export type BatchGetAgentSpacesResponseContent =
  typeof BatchGetAgentSpacesResponseContent.Type;

export const BatchGetThreatModelJobsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      threatModelJobs: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ThreatModelJob)),
      ),
      notFound: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }),
  );

export type BatchGetThreatModelJobsResponseContent =
  typeof BatchGetThreatModelJobsResponseContent.Type;

export const BatchGetCodeReviewJobTasksResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      codeReviewJobTasks: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(CodeReviewJobTask)),
      ),
      notFound: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }),
  );

export type BatchGetCodeReviewJobTasksResponseContent =
  typeof BatchGetCodeReviewJobTasksResponseContent.Type;

export const BatchGetPentestJobTasksResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tasks: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Task))),
      notFound: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }),
  );

export type BatchGetPentestJobTasksResponseContent =
  typeof BatchGetPentestJobTasksResponseContent.Type;

export const BatchGetThreatModelJobTasksResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      threatModelJobTasks: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ThreatModelJobTask)),
      ),
      notFound: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }),
  );

export type BatchGetThreatModelJobTasksResponseContent =
  typeof BatchGetThreatModelJobTasksResponseContent.Type;

export const BatchGetCodeReviewJobsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      codeReviewJobs: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(CodeReviewJob)),
      ),
      notFound: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }),
  );

export type BatchGetCodeReviewJobsResponseContent =
  typeof BatchGetCodeReviewJobsResponseContent.Type;

export const BatchGetFindingsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      findings: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Finding)),
      ),
      notFound: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }),
);

export type BatchGetFindingsResponseContent =
  typeof BatchGetFindingsResponseContent.Type;

export const CreateIntegrationInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    provider: Provider,
    input: ProviderInput,
    integrationDisplayName: Schema_String,
    kmsKeyId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    privateConnectionName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }),
);

export type CreateIntegrationInput = typeof CreateIntegrationInput.Type;

export const CreateMembershipRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String,
    agentSpaceId: Schema_String,
    membershipId: Schema_String,
    memberType: MembershipType,
    config: Schema_optionalKey(optionalRestJsonMember(MembershipConfig)),
  }),
);

export type CreateMembershipRequest = typeof CreateMembershipRequest.Type;

export const MembershipSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    membershipId: Schema_String,
    applicationId: Schema_String,
    agentSpaceId: Schema_String,
    memberType: MembershipType,
    config: Schema_optionalKey(optionalRestJsonMember(MembershipConfig)),
    metadata: Schema_optionalKey(optionalRestJsonMember(MemberMetadata)),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    createdBy: Schema_String,
    updatedBy: Schema_String,
  }).annotate({ identifier: "MembershipSummary" }),
);

export type MembershipSummary = typeof MembershipSummary.Type;

export const CreatePrivateConnectionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      privateConnectionName: Schema_String,
      mode: PrivateConnectionMode,
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreatePrivateConnectionInput =
  typeof CreatePrivateConnectionInput.Type;

export const CreateTargetDomainResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      targetDomainId: Schema_String,
      domainName: Schema_String,
      verificationStatus: TargetDomainStatus,
      verificationStatusReason: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      verificationDetails: Schema_optionalKey(
        optionalRestJsonMember(VerificationDetails),
      ),
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      verifiedAt: Schema_optionalKey(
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
  Schema_Struct({
    targetDomainId: Schema_String,
    domainName: Schema_String,
    verificationStatus: Schema_optionalKey(
      optionalRestJsonMember(TargetDomainStatus),
    ),
    verificationStatusReason: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    verificationDetails: Schema_optionalKey(
      optionalRestJsonMember(VerificationDetails),
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    verifiedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "TargetDomain" }),
);

export type TargetDomain = typeof TargetDomain.Type;

export const ImportSecurityRequirementsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      packId: Schema_String,
      input: ImportSource,
    }),
);

export type ImportSecurityRequirementsInput =
  typeof ImportSecurityRequirementsInput.Type;

export const PentestJob = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pentestJobId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    pentestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    title: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    overview: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    status: Schema_optionalKey(optionalRestJsonMember(JobStatus)),
    endpoints: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Endpoint)),
    ),
    actors: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Actor))),
    documents: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(DocumentInfo)),
    ),
    sourceCode: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SourceCodeRepository)),
    ),
    excludePaths: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Endpoint)),
    ),
    allowedDomains: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Endpoint)),
    ),
    excludeRiskTypes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(RiskType)),
    ),
    steps: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Step))),
    executionContext: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ExecutionContext)),
    ),
    serviceRole: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    logConfig: Schema_optionalKey(optionalRestJsonMember(CloudWatchLog)),
    vpcConfig: Schema_optionalKey(optionalRestJsonMember(VpcConfig)),
    networkTrafficConfig: Schema_optionalKey(
      optionalRestJsonMember(NetworkTrafficConfig),
    ),
    errorInformation: Schema_optionalKey(
      optionalRestJsonMember(ErrorInformation),
    ),
    integratedRepositories: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(IntegratedRepository)),
    ),
    trustedCaCertificates: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(TrustedCaCertificate)),
    ),
    clientCertificates: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ClientCertificate).check(Schema_isMaxLength(10)),
      ),
    ),
    codeRemediationStrategy: Schema_optionalKey(
      optionalRestJsonMember(CodeRemediationStrategy),
    ),
    cleanUpStrategy: Schema_optionalKey(
      optionalRestJsonMember(CleanUpStrategy),
    ),
    disableManagedSkills: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SkillType)),
    ),
    maxTaskHours: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    jobType: Schema_optionalKey(optionalRestJsonMember(JobType)),
    selectedFindingIds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    reportDestination: Schema_optionalKey(
      optionalRestJsonMember(ReportDestination),
    ),
    reportUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    scopeResult: Schema_optionalKey(optionalRestJsonMember(ScopeResult)),
    scopeChanges: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ScopeChange)),
    ),
    cicdConfiguration: Schema_optionalKey(
      optionalRestJsonMember(CiCdConfiguration),
    ),
    testScope: Schema_optionalKey(optionalRestJsonMember(TestScope)),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "PentestJob" }),
);

export type PentestJob = typeof PentestJob.Type;

export const Assets = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    endpoints: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Endpoint)),
    ),
    actors: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Actor))),
    documents: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(DocumentInfo)),
    ),
    sourceCode: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SourceCodeRepository)),
    ),
    integratedRepositories: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(IntegratedRepository)),
    ),
    trustedCaCertificates: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(TrustedCaCertificate)),
    ),
    clientCertificates: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ClientCertificate).check(Schema_isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "Assets" }),
);

export type Assets = typeof Assets.Type;

export const GitHubResourceCapabilities = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    triggerFilterGroups: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(TriggerFilterGroup).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(5),
        ),
      ),
    ),
    leaveComments: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    remediateCode: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "GitHubResourceCapabilities" }),
);

export type GitHubResourceCapabilities = typeof GitHubResourceCapabilities.Type;

export const GitLabResourceCapabilities = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    triggerFilterGroups: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(TriggerFilterGroup).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(5),
        ),
      ),
    ),
    leaveComments: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    remediateCode: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "GitLabResourceCapabilities" }),
);

export type GitLabResourceCapabilities = typeof GitLabResourceCapabilities.Type;

export const BitbucketResourceCapabilities = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      triggerFilterGroups: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(TriggerFilterGroup).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(5),
          ),
        ),
      ),
      leaveComments: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      remediateCode: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({ identifier: "BitbucketResourceCapabilities" }),
);

export type BitbucketResourceCapabilities =
  typeof BitbucketResourceCapabilities.Type;

export const AzureDevOpsResourceCapabilities = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      triggerFilterGroups: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(TriggerFilterGroup).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(5),
          ),
        ),
      ),
      leaveComments: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      remediateCode: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({ identifier: "AzureDevOpsResourceCapabilities" }),
);

export type AzureDevOpsResourceCapabilities =
  typeof AzureDevOpsResourceCapabilities.Type;

export const ListMembershipsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      membershipSummaries: Schema_Array(MembershipSummary),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListMembershipsResponseContent =
  typeof ListMembershipsResponseContent.Type;

export const BatchGetTargetDomainsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      targetDomains: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(TargetDomain)),
      ),
      notFound: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }),
  );

export type BatchGetTargetDomainsResponseContent =
  typeof BatchGetTargetDomainsResponseContent.Type;

export const BatchGetPentestJobsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      pentestJobs: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PentestJob)),
      ),
      notFound: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }),
  );

export type BatchGetPentestJobsResponseContent =
  typeof BatchGetPentestJobsResponseContent.Type;

export const CreateCodeReviewInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    title: Schema_String,
    agentSpaceId: Schema_String,
    assets: Assets,
    serviceRole: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    logConfig: Schema_optionalKey(optionalRestJsonMember(CloudWatchLog)),
    codeRemediationStrategy: Schema_optionalKey(
      optionalRestJsonMember(CodeRemediationStrategy),
    ),
    validationMode: Schema_optionalKey(optionalRestJsonMember(ValidationMode)),
    maxTaskHours: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    reportDestination: Schema_optionalKey(
      optionalRestJsonMember(ReportDestination),
    ),
    reportFilters: Schema_optionalKey(optionalRestJsonMember(ReportFilters)),
  }),
);

export type CreateCodeReviewInput = typeof CreateCodeReviewInput.Type;

export const CreateCodeReviewResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      codeReviewId: Schema_String,
      title: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      updatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      assets: Schema_optionalKey(optionalRestJsonMember(Assets)),
      serviceRole: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      logConfig: Schema_optionalKey(optionalRestJsonMember(CloudWatchLog)),
      agentSpaceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      codeRemediationStrategy: Schema_optionalKey(
        optionalRestJsonMember(CodeRemediationStrategy),
      ),
      validationMode: Schema_optionalKey(
        optionalRestJsonMember(ValidationMode),
      ),
      maxTaskHours: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      reportDestination: Schema_optionalKey(
        optionalRestJsonMember(ReportDestination),
      ),
      reportFilters: Schema_optionalKey(optionalRestJsonMember(ReportFilters)),
    }),
);

export type CreateCodeReviewResponseContent =
  typeof CreateCodeReviewResponseContent.Type;

export const CreatePentestInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    title: Schema_String,
    agentSpaceId: Schema_String,
    assets: Schema_optionalKey(optionalRestJsonMember(Assets)),
    excludeRiskTypes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(RiskType)),
    ),
    serviceRole: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    logConfig: Schema_optionalKey(optionalRestJsonMember(CloudWatchLog)),
    vpcConfig: Schema_optionalKey(optionalRestJsonMember(VpcConfig)),
    networkTrafficConfig: Schema_optionalKey(
      optionalRestJsonMember(NetworkTrafficConfig),
    ),
    codeRemediationStrategy: Schema_optionalKey(
      optionalRestJsonMember(CodeRemediationStrategy),
    ),
    disableManagedSkills: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SkillType)),
    ),
    maxTaskHours: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    reportDestination: Schema_optionalKey(
      optionalRestJsonMember(ReportDestination),
    ),
    reportFilters: Schema_optionalKey(optionalRestJsonMember(ReportFilters)),
    cicdConfiguration: Schema_optionalKey(
      optionalRestJsonMember(CiCdConfiguration),
    ),
    testScope: Schema_optionalKey(optionalRestJsonMember(TestScope)),
  }),
);

export type CreatePentestInput = typeof CreatePentestInput.Type;

export const CreatePentestResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      pentestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      title: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      updatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      assets: Schema_optionalKey(optionalRestJsonMember(Assets)),
      excludeRiskTypes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(RiskType)),
      ),
      serviceRole: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      logConfig: Schema_optionalKey(optionalRestJsonMember(CloudWatchLog)),
      agentSpaceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      reportDestination: Schema_optionalKey(
        optionalRestJsonMember(ReportDestination),
      ),
      reportFilters: Schema_optionalKey(optionalRestJsonMember(ReportFilters)),
      cicdConfiguration: Schema_optionalKey(
        optionalRestJsonMember(CiCdConfiguration),
      ),
      testScope: Schema_optionalKey(optionalRestJsonMember(TestScope)),
    }),
);

export type CreatePentestResponseContent =
  typeof CreatePentestResponseContent.Type;

export const CreateThreatModelInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    title: Schema_String,
    agentSpaceId: Schema_String,
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    assets: Schema_optionalKey(optionalRestJsonMember(Assets)),
    scopeDocs: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(DocumentInfo)),
    ),
    serviceRole: Schema_String,
    logConfig: Schema_optionalKey(optionalRestJsonMember(CloudWatchLog)),
    reportDestination: Schema_optionalKey(
      optionalRestJsonMember(ReportDestination),
    ),
  }),
);

export type CreateThreatModelInput = typeof CreateThreatModelInput.Type;

export const CreateThreatModelResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      threatModelId: Schema_String,
      title: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      agentSpaceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      assets: Schema_optionalKey(optionalRestJsonMember(Assets)),
      scopeDocs: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DocumentInfo)),
      ),
      serviceRole: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      logConfig: Schema_optionalKey(optionalRestJsonMember(CloudWatchLog)),
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      updatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      reportDestination: Schema_optionalKey(
        optionalRestJsonMember(ReportDestination),
      ),
    }),
  );

export type CreateThreatModelResponseContent =
  typeof CreateThreatModelResponseContent.Type;

export const UpdateCodeReviewInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    codeReviewId: Schema_String,
    agentSpaceId: Schema_String,
    title: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    assets: Schema_optionalKey(optionalRestJsonMember(Assets)),
    serviceRole: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    logConfig: Schema_optionalKey(optionalRestJsonMember(CloudWatchLog)),
    codeRemediationStrategy: Schema_optionalKey(
      optionalRestJsonMember(CodeRemediationStrategy),
    ),
    validationMode: Schema_optionalKey(optionalRestJsonMember(ValidationMode)),
    maxTaskHours: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    reportDestination: Schema_optionalKey(
      optionalRestJsonMember(ReportDestination),
    ),
    reportFilters: Schema_optionalKey(optionalRestJsonMember(ReportFilters)),
  }),
);

export type UpdateCodeReviewInput = typeof UpdateCodeReviewInput.Type;

export const UpdateCodeReviewResponseContent = CreateCodeReviewResponseContent;

export type UpdateCodeReviewResponseContent =
  typeof UpdateCodeReviewResponseContent.Type;

export const UpdatePentestInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pentestId: Schema_String,
    agentSpaceId: Schema_String,
    title: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    assets: Schema_optionalKey(optionalRestJsonMember(Assets)),
    excludeRiskTypes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(RiskType)),
    ),
    serviceRole: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    logConfig: Schema_optionalKey(optionalRestJsonMember(CloudWatchLog)),
    vpcConfig: Schema_optionalKey(optionalRestJsonMember(VpcConfig)),
    networkTrafficConfig: Schema_optionalKey(
      optionalRestJsonMember(NetworkTrafficConfig),
    ),
    codeRemediationStrategy: Schema_optionalKey(
      optionalRestJsonMember(CodeRemediationStrategy),
    ),
    disableManagedSkills: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SkillType)),
    ),
    maxTaskHours: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    reportDestination: Schema_optionalKey(
      optionalRestJsonMember(ReportDestination),
    ),
    reportFilters: Schema_optionalKey(optionalRestJsonMember(ReportFilters)),
    cicdConfiguration: Schema_optionalKey(
      optionalRestJsonMember(CiCdConfiguration),
    ),
    testScope: Schema_optionalKey(optionalRestJsonMember(TestScope)),
  }),
);

export type UpdatePentestInput = typeof UpdatePentestInput.Type;

export const UpdatePentestResponseContent = CreatePentestResponseContent;

export type UpdatePentestResponseContent =
  typeof UpdatePentestResponseContent.Type;

export const UpdateThreatModelInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    threatModelId: Schema_String,
    agentSpaceId: Schema_String,
    title: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    assets: Schema_optionalKey(optionalRestJsonMember(Assets)),
    scopeDocs: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(DocumentInfo)),
    ),
    serviceRole: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    logConfig: Schema_optionalKey(optionalRestJsonMember(CloudWatchLog)),
    reportDestination: Schema_optionalKey(
      optionalRestJsonMember(ReportDestination),
    ),
  }),
);

export type UpdateThreatModelInput = typeof UpdateThreatModelInput.Type;

export const UpdateThreatModelResponseContent =
  CreateThreatModelResponseContent;

export type UpdateThreatModelResponseContent =
  typeof UpdateThreatModelResponseContent.Type;

export const Pentest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pentestId: Schema_String,
    agentSpaceId: Schema_String,
    title: Schema_String,
    assets: Assets,
    excludeRiskTypes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(RiskType)),
    ),
    serviceRole: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    logConfig: Schema_optionalKey(optionalRestJsonMember(CloudWatchLog)),
    vpcConfig: Schema_optionalKey(optionalRestJsonMember(VpcConfig)),
    networkTrafficConfig: Schema_optionalKey(
      optionalRestJsonMember(NetworkTrafficConfig),
    ),
    codeRemediationStrategy: Schema_optionalKey(
      optionalRestJsonMember(CodeRemediationStrategy),
    ),
    cleanUpStrategy: Schema_optionalKey(
      optionalRestJsonMember(CleanUpStrategy),
    ),
    disableManagedSkills: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SkillType)),
    ),
    maxTaskHours: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    reportDestination: Schema_optionalKey(
      optionalRestJsonMember(ReportDestination),
    ),
    reportFilters: Schema_optionalKey(optionalRestJsonMember(ReportFilters)),
    cicdConfiguration: Schema_optionalKey(
      optionalRestJsonMember(CiCdConfiguration),
    ),
    testScope: Schema_optionalKey(optionalRestJsonMember(TestScope)),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "Pentest" }),
);

export type Pentest = typeof Pentest.Type;

export const CodeReview = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    codeReviewId: Schema_String,
    agentSpaceId: Schema_String,
    title: Schema_String,
    assets: Assets,
    serviceRole: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    logConfig: Schema_optionalKey(optionalRestJsonMember(CloudWatchLog)),
    codeRemediationStrategy: Schema_optionalKey(
      optionalRestJsonMember(CodeRemediationStrategy),
    ),
    validationMode: Schema_optionalKey(optionalRestJsonMember(ValidationMode)),
    maxTaskHours: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    reportDestination: Schema_optionalKey(
      optionalRestJsonMember(ReportDestination),
    ),
    reportFilters: Schema_optionalKey(optionalRestJsonMember(ReportFilters)),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "CodeReview" }),
);

export type CodeReview = typeof CodeReview.Type;

export const ThreatModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    threatModelId: Schema_String,
    agentSpaceId: Schema_String,
    title: Schema_String,
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    assets: Assets,
    scopeDocs: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(DocumentInfo)),
    ),
    serviceRole: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    logConfig: Schema_optionalKey(optionalRestJsonMember(CloudWatchLog)),
    reportDestination: Schema_optionalKey(
      optionalRestJsonMember(ReportDestination),
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "ThreatModel" }),
);

export type ThreatModel = typeof ThreatModel.Type;

export const ProviderResourceCapabilities = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          github: GitHubResourceCapabilities,
        }).annotate({ title: "github" }),
        Schema_Struct({
          gitlab: GitLabResourceCapabilities,
        }).annotate({ title: "gitlab" }),
        Schema_Struct({
          bitbucket: BitbucketResourceCapabilities,
        }).annotate({ title: "bitbucket" }),
        Schema_Struct({
          confluence: ConfluenceResourceCapabilities,
        }).annotate({ title: "confluence" }),
        Schema_Struct({
          azureDevOps: AzureDevOpsResourceCapabilities,
        }).annotate({ title: "azureDevOps" }),
        Schema_Struct({
          jira: JiraResourceCapabilities,
        }).annotate({ title: "jira" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "ProviderResourceCapabilities" }),
);

export type ProviderResourceCapabilities =
  typeof ProviderResourceCapabilities.Type;

export const BatchDeletePentestsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      deleted: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Pentest)),
      ),
      failed: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DeletePentestFailure)),
      ),
    }),
  );

export type BatchDeletePentestsResponseContent =
  typeof BatchDeletePentestsResponseContent.Type;

export const BatchGetPentestsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      pentests: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Pentest)),
      ),
      notFound: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }),
);

export type BatchGetPentestsResponseContent =
  typeof BatchGetPentestsResponseContent.Type;

export const BatchGetCodeReviewsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      codeReviews: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(CodeReview)),
      ),
      notFound: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }),
  );

export type BatchGetCodeReviewsResponseContent =
  typeof BatchGetCodeReviewsResponseContent.Type;

export const BatchGetThreatModelsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      threatModels: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ThreatModel)),
      ),
      notFound: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }),
  );

export type BatchGetThreatModelsResponseContent =
  typeof BatchGetThreatModelsResponseContent.Type;

export const IntegratedResourceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    integrationId: Schema_String,
    resource: IntegratedResourceMetadata,
    capabilities: Schema_optionalKey(
      optionalRestJsonMember(ProviderResourceCapabilities),
    ),
  }).annotate({ identifier: "IntegratedResourceSummary" }),
);

export type IntegratedResourceSummary = typeof IntegratedResourceSummary.Type;

export const IntegratedResourceInputItem = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      resource: IntegratedResource,
      capabilities: Schema_optionalKey(
        optionalRestJsonMember(ProviderResourceCapabilities),
      ),
    }).annotate({ identifier: "IntegratedResourceInputItem" }),
);

export type IntegratedResourceInputItem =
  typeof IntegratedResourceInputItem.Type;

export const ListIntegratedResourcesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      integratedResourceSummaries: Schema_Array(IntegratedResourceSummary),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListIntegratedResourcesResponseContent =
  typeof ListIntegratedResourcesResponseContent.Type;

export const UpdateIntegratedResourcesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      agentSpaceId: Schema_String,
      integrationId: Schema_String,
      items: Schema_Array(IntegratedResourceInputItem),
    }),
);

export type UpdateIntegratedResourcesInput =
  typeof UpdateIntegratedResourcesInput.Type;
