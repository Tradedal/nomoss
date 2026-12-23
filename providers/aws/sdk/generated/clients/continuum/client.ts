import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import { pick } from "effect/Struct";
import {
  AccessDeniedException,
  AssociateCollectorInput,
  AssociateCollectorResponseContent,
  BatchDeletePentestsInput,
  BatchDeletePentestsResponseContent,
  BatchGetPentestFindingsInput,
  BatchGetPentestFindingsResponseContent,
  BatchGetPentestJobsInput,
  BatchGetPentestJobsResponseContent,
  BatchGetPentestJobTasksInput,
  BatchGetPentestJobTasksResponseContent,
  BatchGetPentestsInput,
  BatchGetPentestsResponseContent,
  BatchGetPentestThreatModelRunsInput,
  BatchGetPentestThreatModelRunsResponseContent,
  BatchGetPentestThreatsInput,
  BatchGetPentestThreatsResponseContent,
  BatchGetTargetDomainsInput,
  BatchGetTargetDomainsResponseContent,
  ConflictException,
  CreateCodeFindingInput,
  CreateCodeFindingResponseContent,
  CreateCodeScanInput,
  CreateCodeScanResponseContent,
  CreateCollectorInput,
  CreateCollectorResponseContent,
  CreateEnvironmentInput,
  CreateEnvironmentResponseContent,
  CreateIntegrationInput,
  CreateIntegrationResponseContent,
  CreatePackageDecisionRequest,
  CreatePackageDecisionResponseContent,
  CreatePentestInput,
  CreatePentestResponseContent,
  CreateSupplyChainPolicyExceptionRequest,
  CreateSupplyChainPolicyExceptionResponseContent,
  CreateSupplyChainPolicyRequest,
  CreateSupplyChainPolicyResponseContent,
  CreateTargetDomainInput,
  CreateTargetDomainResponseContent,
  DeleteCollectorInput,
  DeleteEnvironmentInput,
  DeleteIntegrationInput,
  DeleteSupplyChainPolicyExceptionRequest,
  DeleteSupplyChainPolicyRequest,
  DeleteTargetDomainInput,
  DeleteTargetDomainResponseContent,
  DisassociateCollectorInput,
  GetCodeFindingInput,
  GetCodeFindingResponseContent,
  GetCodeIssueArtifactInput,
  GetCodeIssueArtifactResponseContent,
  GetCodeIssueInput,
  GetCodeIssueResponseContent,
  GetCodeScanInput,
  GetCodeScanResponseContent,
  GetCollectorDataAccessAuthorizationInput,
  GetCollectorInput,
  GetCollectorResponseContent,
  GetEnvironmentInput,
  GetEnvironmentResponseContent,
  GetIntegrationInput,
  GetIntegrationResponseContent,
  GetPackageDecisionRequest,
  GetPackageDecisionResponseContent,
  GetResourcePolicyInput,
  GetResourcePolicyResponseContent,
  GetSupplyChainManagedPolicyRequest,
  GetSupplyChainManagedPolicyResponseContent,
  GetSupplyChainPolicyExceptionRequest,
  GetSupplyChainPolicyExceptionResponseContent,
  GetSupplyChainPolicyRequest,
  GetSupplyChainPolicyResponseContent,
  GetVulnerabilityRequest,
  GetVulnerabilityResponseContent,
  InternalServerException,
  ListAssociatedCollectorsInput,
  ListAssociatedCollectorsResponseContent,
  ListAssociatedEnvironmentsInput,
  ListAssociatedEnvironmentsResponseContent,
  ListCodeFindingsInput,
  ListCodeFindingsResponseContent,
  ListCodeIssueArtifactsInput,
  ListCodeIssueArtifactsResponseContent,
  ListCodeIssuesInput,
  ListCodeIssuesResponseContent,
  ListCodeScansInput,
  ListCodeScansResponseContent,
  ListCollectorsInput,
  ListCollectorsResponseContent,
  ListDecisionEvidenceRequest,
  ListDecisionEvidenceResponseContent,
  ListEnvironmentsInput,
  ListEnvironmentsResponseContent,
  ListIntegrationsInput,
  ListIntegrationsResponseContent,
  ListPackageDecisionsRequest,
  ListPackageDecisionsResponseContent,
  ListPentestActorMessagesInput,
  ListPentestActorMessagesResponseContent,
  ListPentestDiscoveredEndpointsInput,
  ListPentestDiscoveredEndpointsResponseContent,
  ListPentestFindingsInput,
  ListPentestFindingsResponseContent,
  ListPentestIntegratedResourcesInput,
  ListPentestIntegratedResourcesResponseContent,
  ListPentestJobsInput,
  ListPentestJobsResponseContent,
  ListPentestJobTasksInput,
  ListPentestJobTasksResponseContent,
  ListPentestsInput,
  ListPentestsResponseContent,
  ListPentestThreatModelRunsInput,
  ListPentestThreatModelRunsResponseContent,
  ListPentestThreatsInput,
  ListPentestThreatsResponseContent,
  ListSupplyChainPoliciesRequest,
  ListSupplyChainPoliciesResponseContent,
  ListSupplyChainPolicyExceptionsRequest,
  ListSupplyChainPolicyExceptionsResponseContent,
  ListTagsForResourceInput,
  ListTagsForResourceResponseContent,
  ListTargetDomainsInput,
  ListTargetDomainsResponseContent,
  PutResourcePolicyInput,
  PutResourcePolicyResponseContent,
  ResourceNotFoundException,
  ServiceQuotaExceededException,
  StartIntegrationAuthorizationInput,
  StartIntegrationAuthorizationResponseContent,
  StartPentestCodeRemediationInput,
  StartPentestJobInput,
  StartPentestJobResponseContent,
  StartPentestThreatModelRunInput,
  StartPentestThreatModelRunResponseContent,
  StopPentestJobInput,
  StopPentestThreatModelRunInput,
  TagResourceInput,
  ThrottlingException,
  UntagResourceInput,
  UpdateCollectorInput,
  UpdateCollectorResponseContent,
  UpdateEnvironmentInput,
  UpdateEnvironmentResponseContent,
  UpdateIntegrationInput,
  UpdateIntegrationResponseContent,
  UpdatePentestFindingInput,
  UpdatePentestInput,
  UpdatePentestIntegratedResourcesInput,
  UpdatePentestResponseContent,
  UpdateSupplyChainPolicyExceptionRequest,
  UpdateSupplyChainPolicyExceptionResponseContent,
  UpdateSupplyChainPolicyRequest,
  UpdateSupplyChainPolicyResponseContent,
  UpdateTargetDomainInput,
  UpdateTargetDomainResponseContent,
  ValidationException,
  VerifyTargetDomainInput,
  VerifyTargetDomainResponseContent,
} from "./schemas.js";

export const continuumService: AwsServiceDefinition = {
  service: "com.amazonaws.continuum#Continuum",
  version: "2022-07-26",
  protocol: "restJson1",
  signingName: "continuum",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://continuum.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://continuum.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://continuum.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://continuum.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://continuum.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://continuum.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://continuum-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://continuum-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://continuum-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://continuum-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://continuum-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://continuum-fips.{region}.api.amazonwebservices.eu",
      },
    ],
    dualStack: [],
    fipsDualStack: [],
    custom: [
      {
        locations: [
          "aws",
          "aws-us-gov",
          "aws-cn",
          "aws-iso",
          "aws-iso-b",
          "aws-iso-f",
          "aws-eusc",
        ],
        url: "{url}",
      },
    ],
  },
};

const continuumErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const continuumErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const continuumErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: InternalServerException,
};

const continuumErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const continuumErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: ThrottlingException,
};

const continuumErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const continuumErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const associateCollectorOperation = () =>
  ({
    name: "AssociateCollector",
    method: "POST",
    path: "/environments/:environmentId/collectors",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: AssociateCollectorInput.mapFields(pick(["environmentId"])),
      payload: AssociateCollectorInput.mapFields(
        pick(["clientToken", "collectorArn", "collectorDataAccessRoleArn"]),
      ),
    },
    input: AssociateCollectorInput,
    output: AssociateCollectorResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorConflictException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const batchDeletePentestsOperation = () =>
  ({
    name: "BatchDeletePentests",
    method: "POST",
    path: "/pentests:batch-delete",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchDeletePentestsInput.mapFields(
        pick(["environmentId", "pentestIds"]),
      ),
    },
    input: BatchDeletePentestsInput,
    output: BatchDeletePentestsResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorConflictException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorServiceQuotaExceededException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const batchGetPentestFindingsOperation = () =>
  ({
    name: "BatchGetPentestFindings",
    method: "POST",
    path: "/pentest-findings:batch-get",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchGetPentestFindingsInput.mapFields(
        pick(["findingIds", "environmentId"]),
      ),
    },
    input: BatchGetPentestFindingsInput,
    output: BatchGetPentestFindingsResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const batchGetPentestJobTasksOperation = () =>
  ({
    name: "BatchGetPentestJobTasks",
    method: "POST",
    path: "/pentest-job-tasks:batch-get",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchGetPentestJobTasksInput.mapFields(
        pick(["environmentId", "taskIds"]),
      ),
    },
    input: BatchGetPentestJobTasksInput,
    output: BatchGetPentestJobTasksResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const batchGetPentestJobsOperation = () =>
  ({
    name: "BatchGetPentestJobs",
    method: "POST",
    path: "/pentest-jobs:batch-get",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchGetPentestJobsInput.mapFields(
        pick(["environmentId", "pentestJobIds"]),
      ),
    },
    input: BatchGetPentestJobsInput,
    output: BatchGetPentestJobsResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const batchGetPentestThreatModelRunsOperation = () =>
  ({
    name: "BatchGetPentestThreatModelRuns",
    method: "POST",
    path: "/pentest-threat-model-runs:batch-get",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchGetPentestThreatModelRunsInput.mapFields(
        pick(["pentestThreatModelRunIds", "environmentId"]),
      ),
    },
    input: BatchGetPentestThreatModelRunsInput,
    output: BatchGetPentestThreatModelRunsResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const batchGetPentestThreatsOperation = () =>
  ({
    name: "BatchGetPentestThreats",
    method: "POST",
    path: "/pentest-threats:batch-get",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchGetPentestThreatsInput.mapFields(
        pick(["environmentId", "threatIds"]),
      ),
    },
    input: BatchGetPentestThreatsInput,
    output: BatchGetPentestThreatsResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const batchGetPentestsOperation = () =>
  ({
    name: "BatchGetPentests",
    method: "POST",
    path: "/pentests:batch-get",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchGetPentestsInput.mapFields(
        pick(["environmentId", "pentestIds"]),
      ),
    },
    input: BatchGetPentestsInput,
    output: BatchGetPentestsResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const batchGetTargetDomainsOperation = () =>
  ({
    name: "BatchGetTargetDomains",
    method: "POST",
    path: "/target-domains:batch-get",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchGetTargetDomainsInput.mapFields(pick(["targetDomainIds"])),
    },
    input: BatchGetTargetDomainsInput,
    output: BatchGetTargetDomainsResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const createCodeFindingOperation = () =>
  ({
    name: "CreateCodeFinding",
    method: "POST",
    path: "/environments/:environmentId/code-findings",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: CreateCodeFindingInput.mapFields(pick(["environmentId"])),
      payload: CreateCodeFindingInput.mapFields(
        pick(["ocsfDocument", "clientToken"]),
      ),
    },
    input: CreateCodeFindingInput,
    output: CreateCodeFindingResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorConflictException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const createCodeScanOperation = () =>
  ({
    name: "CreateCodeScan",
    method: "POST",
    path: "/environments/:environmentId/code-scans",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: CreateCodeScanInput.mapFields(pick(["environmentId"])),
      payload: CreateCodeScanInput.mapFields(pick(["clientToken"])),
    },
    input: CreateCodeScanInput,
    output: CreateCodeScanResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorConflictException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorServiceQuotaExceededException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const createCollectorOperation = () =>
  ({
    name: "CreateCollector",
    method: "POST",
    path: "/collectors",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: CreateCollectorInput.mapFields(
        pick(["k8ClusterRole", "clientToken", "type", "tags"]),
      ),
    },
    input: CreateCollectorInput,
    output: CreateCollectorResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorConflictException,
      continuumErrorInternalServerException,
      continuumErrorServiceQuotaExceededException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const createEnvironmentOperation = () =>
  ({
    name: "CreateEnvironment",
    method: "POST",
    path: "/environments",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: CreateEnvironmentInput.mapFields(
        pick(["configuration", "name", "tags"]),
      ),
    },
    input: CreateEnvironmentInput,
    output: CreateEnvironmentResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorConflictException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorServiceQuotaExceededException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const createIntegrationOperation = () =>
  ({
    name: "CreateIntegration",
    method: "POST",
    path: "/integrations",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: CreateIntegrationInput.mapFields(
        pick([
          "clientToken",
          "name",
          "kmsKeyId",
          "providerConfiguration",
          "tags",
        ]),
      ),
    },
    input: CreateIntegrationInput,
    output: CreateIntegrationResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorConflictException,
      continuumErrorInternalServerException,
      continuumErrorServiceQuotaExceededException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const createPackageDecisionOperation = () =>
  ({
    hostPrefix: "data-",
    name: "CreatePackageDecision",
    method: "POST",
    path: "/supplychain/package-decisions",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreatePackageDecisionRequest.mapFields(
        pick(["clientToken", "purl"]),
      ),
    },
    input: CreatePackageDecisionRequest,
    output: CreatePackageDecisionResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorInternalServerException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const createPentestOperation = () =>
  ({
    name: "CreatePentest",
    method: "POST",
    path: "/pentests",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreatePentestInput.mapFields(
        pick([
          "logConfig",
          "excludeRiskTypes",
          "serviceRole",
          "codeRemediationStrategy",
          "disableManagedSkills",
          "maxTaskHours",
          "title",
          "assets",
          "environmentId",
          "vpcConfig",
          "cleanUpStrategy",
          "threatModelingStrategy",
          "networkTrafficConfig",
        ]),
      ),
    },
    input: CreatePentestInput,
    output: CreatePentestResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorConflictException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorServiceQuotaExceededException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const createSupplyChainPolicyOperation = () =>
  ({
    name: "CreateSupplyChainPolicy",
    method: "POST",
    path: "/supplychain/policies",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateSupplyChainPolicyRequest.mapFields(
        pick(["clientToken", "policy", "tags"]),
      ),
    },
    input: CreateSupplyChainPolicyRequest,
    output: CreateSupplyChainPolicyResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorConflictException,
      continuumErrorInternalServerException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const createSupplyChainPolicyExceptionOperation = () =>
  ({
    name: "CreateSupplyChainPolicyException",
    method: "POST",
    path: "/supplychain/policy-exceptions",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateSupplyChainPolicyExceptionRequest.mapFields(
        pick(["exception", "clientToken", "tags"]),
      ),
    },
    input: CreateSupplyChainPolicyExceptionRequest,
    output: CreateSupplyChainPolicyExceptionResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorConflictException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const createTargetDomainOperation = () =>
  ({
    name: "CreateTargetDomain",
    method: "POST",
    path: "/target-domains",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateTargetDomainInput.mapFields(
        pick(["targetDomainName", "verificationMethod", "tags"]),
      ),
    },
    input: CreateTargetDomainInput,
    output: CreateTargetDomainResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorConflictException,
      continuumErrorInternalServerException,
      continuumErrorServiceQuotaExceededException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const deleteCollectorOperation = () =>
  ({
    name: "DeleteCollector",
    method: "DELETE",
    path: "/collectors/:collectorId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DeleteCollectorInput.mapFields(pick(["collectorId"])),
    },
    input: DeleteCollectorInput,
    output: Empty(204),
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorConflictException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const deleteEnvironmentOperation = () =>
  ({
    name: "DeleteEnvironment",
    method: "DELETE",
    path: "/environments/:environmentId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DeleteEnvironmentInput.mapFields(pick(["environmentId"])),
    },
    input: DeleteEnvironmentInput,
    output: Empty(204),
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorConflictException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const deleteIntegrationOperation = () =>
  ({
    name: "DeleteIntegration",
    method: "DELETE",
    path: "/integrations/:integrationId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DeleteIntegrationInput.mapFields(pick(["integrationId"])),
    },
    input: DeleteIntegrationInput,
    output: Empty(204),
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorConflictException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const deleteSupplyChainPolicyOperation = () =>
  ({
    name: "DeleteSupplyChainPolicy",
    method: "DELETE",
    path: "/supplychain/policies/:id",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DeleteSupplyChainPolicyRequest.mapFields(pick(["id"])),
    },
    input: DeleteSupplyChainPolicyRequest,
    output: Empty(204),
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorConflictException,
      continuumErrorInternalServerException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const deleteSupplyChainPolicyExceptionOperation = () =>
  ({
    name: "DeleteSupplyChainPolicyException",
    method: "DELETE",
    path: "/supplychain/policy-exceptions/:id",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DeleteSupplyChainPolicyExceptionRequest.mapFields(pick(["id"])),
    },
    input: DeleteSupplyChainPolicyExceptionRequest,
    output: Empty(204),
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorConflictException,
      continuumErrorInternalServerException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const deleteTargetDomainOperation = () =>
  ({
    name: "DeleteTargetDomain",
    method: "DELETE",
    path: "/target-domains/:targetDomainId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteTargetDomainInput.mapFields(pick(["targetDomainId"])),
    },
    input: DeleteTargetDomainInput,
    output: DeleteTargetDomainResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorConflictException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const disassociateCollectorOperation = () =>
  ({
    name: "DisassociateCollector",
    method: "POST",
    path: "/environments/:environmentId/collectors/disassociate",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DisassociateCollectorInput.mapFields(pick(["environmentId"])),
      payload: DisassociateCollectorInput.mapFields(pick(["collectorArn"])),
    },
    input: DisassociateCollectorInput,
    output: Empty(204),
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorConflictException,
      continuumErrorInternalServerException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const getCodeFindingOperation = () =>
  ({
    name: "GetCodeFinding",
    method: "GET",
    path: "/environments/:environmentId/code-findings/:findingId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetCodeFindingInput.mapFields(
        pick(["environmentId", "findingId"]),
      ),
    },
    input: GetCodeFindingInput,
    output: GetCodeFindingResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const getCodeIssueOperation = () =>
  ({
    name: "GetCodeIssue",
    method: "GET",
    path: "/environments/:environmentId/code-issues/:issueId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetCodeIssueInput.mapFields(pick(["issueId", "environmentId"])),
    },
    input: GetCodeIssueInput,
    output: GetCodeIssueResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const getCodeIssueArtifactOperation = () =>
  ({
    name: "GetCodeIssueArtifact",
    method: "GET",
    path: "/environments/:environmentId/code-issues/:issueId/artifacts/:artifactId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetCodeIssueArtifactInput.mapFields(
        pick(["issueId", "environmentId", "artifactId"]),
      ),
    },
    input: GetCodeIssueArtifactInput,
    output: GetCodeIssueArtifactResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const getCodeScanOperation = () =>
  ({
    name: "GetCodeScan",
    method: "GET",
    path: "/environments/:environmentId/code-scans/:scanRunId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetCodeScanInput.mapFields(pick(["environmentId", "scanRunId"])),
    },
    input: GetCodeScanInput,
    output: GetCodeScanResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const getCollectorOperation = () =>
  ({
    name: "GetCollector",
    method: "GET",
    path: "/collectors/:collectorId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetCollectorInput.mapFields(pick(["collectorId"])),
    },
    input: GetCollectorInput,
    output: GetCollectorResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const getCollectorDataAccessAuthorizationOperation = () =>
  ({
    name: "GetCollectorDataAccessAuthorization",
    method: "GET",
    path: "/collectors/:collectorId/data-access-authorization",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetCollectorDataAccessAuthorizationInput.mapFields(
        pick(["collectorId"]),
      ),
      query: GetCollectorDataAccessAuthorizationInput.mapFields(
        pick(["accountId", "environmentArn"]),
      ),
    },
    input: GetCollectorDataAccessAuthorizationInput,
    output: Empty(200),
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorInternalServerException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const getEnvironmentOperation = () =>
  ({
    name: "GetEnvironment",
    method: "GET",
    path: "/environments/:environmentId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetEnvironmentInput.mapFields(pick(["environmentId"])),
    },
    input: GetEnvironmentInput,
    output: GetEnvironmentResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const getIntegrationOperation = () =>
  ({
    name: "GetIntegration",
    method: "GET",
    path: "/integrations/:integrationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetIntegrationInput.mapFields(pick(["integrationId"])),
    },
    input: GetIntegrationInput,
    output: GetIntegrationResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const getPackageDecisionOperation = () =>
  ({
    hostPrefix: "data-",
    name: "GetPackageDecision",
    method: "GET",
    path: "/supplychain/package-decisions/:decisionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetPackageDecisionRequest.mapFields(pick(["decisionId"])),
    },
    input: GetPackageDecisionRequest,
    output: GetPackageDecisionResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const getResourcePolicyOperation = () =>
  ({
    name: "GetResourcePolicy",
    method: "GET",
    path: "/resourcepolicy",
    rest: {
      status: 200,
    },
    requestFields: {
      query: GetResourcePolicyInput.mapFields(pick(["arn"])),
    },
    input: GetResourcePolicyInput,
    output: GetResourcePolicyResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const getSupplyChainManagedPolicyOperation = () =>
  ({
    name: "GetSupplyChainManagedPolicy",
    method: "GET",
    path: "/supplychain/managed-policies/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetSupplyChainManagedPolicyRequest.mapFields(pick(["id"])),
    },
    input: GetSupplyChainManagedPolicyRequest,
    output: GetSupplyChainManagedPolicyResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const getSupplyChainPolicyOperation = () =>
  ({
    name: "GetSupplyChainPolicy",
    method: "GET",
    path: "/supplychain/policies/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetSupplyChainPolicyRequest.mapFields(pick(["id"])),
    },
    input: GetSupplyChainPolicyRequest,
    output: GetSupplyChainPolicyResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const getSupplyChainPolicyExceptionOperation = () =>
  ({
    name: "GetSupplyChainPolicyException",
    method: "GET",
    path: "/supplychain/policy-exceptions/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetSupplyChainPolicyExceptionRequest.mapFields(pick(["id"])),
    },
    input: GetSupplyChainPolicyExceptionRequest,
    output: GetSupplyChainPolicyExceptionResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const getVulnerabilityOperation = () =>
  ({
    hostPrefix: "data-",
    name: "GetVulnerability",
    method: "GET",
    path: "/supplychain/vulnerabilities/:vulnerabilityId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetVulnerabilityRequest.mapFields(pick(["vulnerabilityId"])),
    },
    input: GetVulnerabilityRequest,
    output: GetVulnerabilityResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const listAssociatedCollectorsOperation = () =>
  ({
    name: "ListAssociatedCollectors",
    method: "GET",
    path: "/environments/:environmentId/collectors",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListAssociatedCollectorsInput.mapFields(pick(["environmentId"])),
      query: ListAssociatedCollectorsInput.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListAssociatedCollectorsInput,
    output: ListAssociatedCollectorsResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const listAssociatedEnvironmentsOperation = () =>
  ({
    name: "ListAssociatedEnvironments",
    method: "GET",
    path: "/collectors/:collectorId/environments",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListAssociatedEnvironmentsInput.mapFields(pick(["collectorId"])),
      query: ListAssociatedEnvironmentsInput.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListAssociatedEnvironmentsInput,
    output: ListAssociatedEnvironmentsResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const listCodeFindingsOperation = () =>
  ({
    name: "ListCodeFindings",
    method: "GET",
    path: "/environments/:environmentId/code-findings",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListCodeFindingsInput.mapFields(pick(["environmentId"])),
      query: ListCodeFindingsInput.mapFields(pick(["maxResults", "nextToken"])),
    },
    input: ListCodeFindingsInput,
    output: ListCodeFindingsResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const listCodeIssueArtifactsOperation = () =>
  ({
    name: "ListCodeIssueArtifacts",
    method: "GET",
    path: "/environments/:environmentId/code-issues/:issueId/artifacts",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListCodeIssueArtifactsInput.mapFields(
        pick(["issueId", "environmentId"]),
      ),
      query: ListCodeIssueArtifactsInput.mapFields(
        pick(["artifactType", "maxResults", "nextToken"]),
      ),
    },
    input: ListCodeIssueArtifactsInput,
    output: ListCodeIssueArtifactsResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const listCodeIssuesOperation = () =>
  ({
    name: "ListCodeIssues",
    method: "GET",
    path: "/environments/:environmentId/code-issues",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListCodeIssuesInput.mapFields(pick(["environmentId"])),
      query: ListCodeIssuesInput.mapFields(pick(["maxResults", "nextToken"])),
    },
    input: ListCodeIssuesInput,
    output: ListCodeIssuesResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const listCodeScansOperation = () =>
  ({
    name: "ListCodeScans",
    method: "GET",
    path: "/environments/:environmentId/code-scans",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListCodeScansInput.mapFields(pick(["environmentId"])),
      query: ListCodeScansInput.mapFields(pick(["maxResults", "nextToken"])),
    },
    input: ListCodeScansInput,
    output: ListCodeScansResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const listCollectorsOperation = () =>
  ({
    name: "ListCollectors",
    method: "GET",
    path: "/collectors",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: ListCollectorsInput,
    output: ListCollectorsResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorInternalServerException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const listDecisionEvidenceOperation = () =>
  ({
    hostPrefix: "data-",
    name: "ListDecisionEvidence",
    method: "GET",
    path: "/supplychain/package-decisions/:decisionId/evidence",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListDecisionEvidenceRequest.mapFields(pick(["decisionId"])),
      query: ListDecisionEvidenceRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListDecisionEvidenceRequest,
    output: ListDecisionEvidenceResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const listEnvironmentsOperation = () =>
  ({
    name: "ListEnvironments",
    method: "GET",
    path: "/environments",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListEnvironmentsInput.mapFields(pick(["maxResults", "nextToken"])),
    },
    input: ListEnvironmentsInput,
    output: ListEnvironmentsResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorInternalServerException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const listIntegrationsOperation = () =>
  ({
    name: "ListIntegrations",
    method: "GET",
    path: "/integrations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListIntegrationsInput.mapFields(pick(["maxResults", "nextToken"])),
    },
    input: ListIntegrationsInput,
    output: ListIntegrationsResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorInternalServerException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const listPackageDecisionsOperation = () =>
  ({
    hostPrefix: "data-",
    name: "ListPackageDecisions",
    method: "GET",
    path: "/supplychain/package-decisions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListPackageDecisionsRequest.mapFields(
        pick(["maxResults", "nextToken", "completedBefore", "completedAfter"]),
      ),
    },
    input: ListPackageDecisionsRequest,
    output: ListPackageDecisionsResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorInternalServerException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const listPentestActorMessagesOperation = () =>
  ({
    name: "ListPentestActorMessages",
    method: "GET",
    path: "/pentests/:pentestId/actor-messages",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListPentestActorMessagesInput.mapFields(pick(["pentestId"])),
      query: ListPentestActorMessagesInput.mapFields(
        pick(["environmentId", "maxResults", "nextToken", "actorIdentifier"]),
      ),
    },
    input: ListPentestActorMessagesInput,
    output: ListPentestActorMessagesResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const listPentestDiscoveredEndpointsOperation = () =>
  ({
    name: "ListPentestDiscoveredEndpoints",
    method: "GET",
    path: "/pentest-discovered-endpoints",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListPentestDiscoveredEndpointsInput.mapFields(
        pick([
          "pentestJobId",
          "environmentId",
          "maxResults",
          "prefix",
          "nextToken",
        ]),
      ),
    },
    input: ListPentestDiscoveredEndpointsInput,
    output: ListPentestDiscoveredEndpointsResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const listPentestFindingsOperation = () =>
  ({
    name: "ListPentestFindings",
    method: "GET",
    path: "/pentest-findings",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListPentestFindingsInput.mapFields(
        pick([
          "pentestJobId",
          "environmentId",
          "riskLevel",
          "riskType",
          "maxResults",
          "nextToken",
          "confidence",
          "name",
          "status",
        ]),
      ),
    },
    input: ListPentestFindingsInput,
    output: ListPentestFindingsResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const listPentestIntegratedResourcesOperation = () =>
  ({
    name: "ListPentestIntegratedResources",
    method: "GET",
    path: "/pentest-integrated-resources",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListPentestIntegratedResourcesInput.mapFields(
        pick([
          "environmentId",
          "nextToken",
          "maxResults",
          "integrationId",
          "resourceType",
        ]),
      ),
    },
    input: ListPentestIntegratedResourcesInput,
    output: ListPentestIntegratedResourcesResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const listPentestJobTasksOperation = () =>
  ({
    name: "ListPentestJobTasks",
    method: "GET",
    path: "/pentest-jobs/:pentestJobId/tasks",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListPentestJobTasksInput.mapFields(pick(["pentestJobId"])),
      query: ListPentestJobTasksInput.mapFields(
        pick([
          "environmentId",
          "stepName",
          "maxResults",
          "nextToken",
          "categoryName",
        ]),
      ),
    },
    input: ListPentestJobTasksInput,
    output: ListPentestJobTasksResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const listPentestJobsOperation = () =>
  ({
    name: "ListPentestJobs",
    method: "GET",
    path: "/pentest-jobs",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListPentestJobsInput.mapFields(
        pick([
          "environmentId",
          "maxResults",
          "nextToken",
          "pentestId",
          "jobType",
        ]),
      ),
    },
    input: ListPentestJobsInput,
    output: ListPentestJobsResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const listPentestThreatModelRunsOperation = () =>
  ({
    name: "ListPentestThreatModelRuns",
    method: "GET",
    path: "/pentest-threat-model-runs",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListPentestThreatModelRunsInput.mapFields(
        pick(["environmentId", "maxResults", "nextToken", "pentestId"]),
      ),
    },
    input: ListPentestThreatModelRunsInput,
    output: ListPentestThreatModelRunsResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const listPentestThreatsOperation = () =>
  ({
    name: "ListPentestThreats",
    method: "GET",
    path: "/pentest-threats",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListPentestThreatsInput.mapFields(
        pick([
          "environmentId",
          "pentestThreatModelRunId",
          "nextToken",
          "maxResults",
        ]),
      ),
    },
    input: ListPentestThreatsInput,
    output: ListPentestThreatsResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const listPentestsOperation = () =>
  ({
    name: "ListPentests",
    method: "GET",
    path: "/pentests",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListPentestsInput.mapFields(
        pick(["environmentId", "maxResults", "nextToken"]),
      ),
    },
    input: ListPentestsInput,
    output: ListPentestsResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const listSupplyChainPoliciesOperation = () =>
  ({
    name: "ListSupplyChainPolicies",
    method: "GET",
    path: "/supplychain/policies",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListSupplyChainPoliciesRequest.mapFields(
        pick(["maxResults", "nextToken", "policyType"]),
      ),
    },
    input: ListSupplyChainPoliciesRequest,
    output: ListSupplyChainPoliciesResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorInternalServerException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const listSupplyChainPolicyExceptionsOperation = () =>
  ({
    name: "ListSupplyChainPolicyExceptions",
    method: "GET",
    path: "/supplychain/policy-exceptions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListSupplyChainPolicyExceptionsRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListSupplyChainPolicyExceptionsRequest,
    output: ListSupplyChainPolicyExceptionsResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorInternalServerException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListTagsForResourceInput.mapFields(pick(["resourceArn"])),
    },
    input: ListTagsForResourceInput,
    output: ListTagsForResourceResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const listTargetDomainsOperation = () =>
  ({
    name: "ListTargetDomains",
    method: "GET",
    path: "/target-domains",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListTargetDomainsInput.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListTargetDomainsInput,
    output: ListTargetDomainsResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorInternalServerException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const putResourcePolicyOperation = () =>
  ({
    name: "PutResourcePolicy",
    method: "PUT",
    path: "/resourcepolicy",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: PutResourcePolicyInput.mapFields(
        pick(["expectedRevisionId", "arn", "policy"]),
      ),
    },
    input: PutResourcePolicyInput,
    output: PutResourcePolicyResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorConflictException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const startIntegrationAuthorizationOperation = () =>
  ({
    name: "StartIntegrationAuthorization",
    method: "POST",
    path: "/integration-authorizations",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: StartIntegrationAuthorizationInput.mapFields(
        pick(["name", "providerType"]),
      ),
    },
    input: StartIntegrationAuthorizationInput,
    output: StartIntegrationAuthorizationResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorConflictException,
      continuumErrorInternalServerException,
      continuumErrorServiceQuotaExceededException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const startPentestCodeRemediationOperation = () =>
  ({
    name: "StartPentestCodeRemediation",
    method: "POST",
    path: "/pentest-code-remediations",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: StartPentestCodeRemediationInput.mapFields(
        pick(["findingIds", "pentestJobId", "environmentId"]),
      ),
    },
    input: StartPentestCodeRemediationInput,
    output: Empty(200),
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorConflictException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorServiceQuotaExceededException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const startPentestJobOperation = () =>
  ({
    name: "StartPentestJob",
    method: "POST",
    path: "/pentests/:pentestId/jobs",
    rest: {
      status: 200,
    },
    requestFields: {
      params: StartPentestJobInput.mapFields(pick(["pentestId"])),
      payload: StartPentestJobInput.mapFields(
        pick(["environmentId", "selectedFindingIds", "jobType"]),
      ),
    },
    input: StartPentestJobInput,
    output: StartPentestJobResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorConflictException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorServiceQuotaExceededException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const startPentestThreatModelRunOperation = () =>
  ({
    name: "StartPentestThreatModelRun",
    method: "POST",
    path: "/pentests/:pentestId/threat-model-runs",
    rest: {
      status: 200,
    },
    requestFields: {
      params: StartPentestThreatModelRunInput.mapFields(pick(["pentestId"])),
      payload: StartPentestThreatModelRunInput.mapFields(
        pick(["environmentId"]),
      ),
    },
    input: StartPentestThreatModelRunInput,
    output: StartPentestThreatModelRunResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorConflictException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorServiceQuotaExceededException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const stopPentestJobOperation = () =>
  ({
    name: "StopPentestJob",
    method: "POST",
    path: "/pentest-jobs/:pentestJobId/stop",
    rest: {
      status: 200,
    },
    requestFields: {
      params: StopPentestJobInput.mapFields(pick(["pentestJobId"])),
      payload: StopPentestJobInput.mapFields(pick(["environmentId"])),
    },
    input: StopPentestJobInput,
    output: Empty(200),
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorConflictException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const stopPentestThreatModelRunOperation = () =>
  ({
    name: "StopPentestThreatModelRun",
    method: "POST",
    path: "/pentest-threat-model-runs/:pentestThreatModelRunId/stop",
    rest: {
      status: 200,
    },
    requestFields: {
      params: StopPentestThreatModelRunInput.mapFields(
        pick(["pentestThreatModelRunId"]),
      ),
      payload: StopPentestThreatModelRunInput.mapFields(
        pick(["environmentId"]),
      ),
    },
    input: StopPentestThreatModelRunInput,
    output: Empty(200),
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorConflictException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:resourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: TagResourceInput.mapFields(pick(["resourceArn"])),
      payload: TagResourceInput.mapFields(pick(["tags"])),
    },
    input: TagResourceInput,
    output: Empty(204),
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:resourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: UntagResourceInput.mapFields(pick(["resourceArn"])),
      query: UntagResourceInput.mapFields(pick(["tagKeys"])),
    },
    input: UntagResourceInput,
    output: Empty(204),
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const updateCollectorOperation = () =>
  ({
    name: "UpdateCollector",
    method: "PATCH",
    path: "/collectors/:collectorId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateCollectorInput.mapFields(pick(["collectorId"])),
      payload: UpdateCollectorInput.mapFields(pick(["k8ClusterRole", "name"])),
    },
    input: UpdateCollectorInput,
    output: UpdateCollectorResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorConflictException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const updateEnvironmentOperation = () =>
  ({
    name: "UpdateEnvironment",
    method: "PATCH",
    path: "/environments/:environmentId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateEnvironmentInput.mapFields(pick(["environmentId"])),
      payload: UpdateEnvironmentInput.mapFields(
        pick(["configuration", "name"]),
      ),
    },
    input: UpdateEnvironmentInput,
    output: UpdateEnvironmentResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorConflictException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const updateIntegrationOperation = () =>
  ({
    name: "UpdateIntegration",
    method: "PATCH",
    path: "/integrations/:integrationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateIntegrationInput.mapFields(pick(["integrationId"])),
      payload: UpdateIntegrationInput.mapFields(
        pick(["providerConfiguration"]),
      ),
    },
    input: UpdateIntegrationInput,
    output: UpdateIntegrationResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorConflictException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const updatePentestOperation = () =>
  ({
    name: "UpdatePentest",
    method: "PATCH",
    path: "/pentests/:pentestId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdatePentestInput.mapFields(pick(["pentestId"])),
      payload: UpdatePentestInput.mapFields(
        pick([
          "logConfig",
          "excludeRiskTypes",
          "serviceRole",
          "codeRemediationStrategy",
          "disableManagedSkills",
          "maxTaskHours",
          "title",
          "assets",
          "environmentId",
          "vpcConfig",
          "cleanUpStrategy",
          "threatModelingStrategy",
          "networkTrafficConfig",
        ]),
      ),
    },
    input: UpdatePentestInput,
    output: UpdatePentestResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorConflictException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const updatePentestFindingOperation = () =>
  ({
    name: "UpdatePentestFinding",
    method: "PATCH",
    path: "/pentest-findings/:findingId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdatePentestFindingInput.mapFields(pick(["findingId"])),
      payload: UpdatePentestFindingInput.mapFields(
        pick([
          "environmentId",
          "riskLevel",
          "riskType",
          "customerNote",
          "reasoning",
          "name",
          "description",
          "riskScore",
          "attackScript",
          "status",
        ]),
      ),
    },
    input: UpdatePentestFindingInput,
    output: Empty(200),
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorConflictException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const updatePentestIntegratedResourcesOperation = () =>
  ({
    name: "UpdatePentestIntegratedResources",
    method: "PATCH",
    path: "/pentest-integrated-resources",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdatePentestIntegratedResourcesInput.mapFields(
        pick(["environmentId", "integrationId", "items"]),
      ),
    },
    input: UpdatePentestIntegratedResourcesInput,
    output: Empty(200),
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorConflictException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const updateSupplyChainPolicyOperation = () =>
  ({
    name: "UpdateSupplyChainPolicy",
    method: "PATCH",
    path: "/supplychain/policies/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateSupplyChainPolicyRequest.mapFields(pick(["id"])),
      payload: UpdateSupplyChainPolicyRequest.mapFields(pick(["policy"])),
    },
    input: UpdateSupplyChainPolicyRequest,
    output: UpdateSupplyChainPolicyResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorConflictException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const updateSupplyChainPolicyExceptionOperation = () =>
  ({
    name: "UpdateSupplyChainPolicyException",
    method: "PATCH",
    path: "/supplychain/policy-exceptions/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateSupplyChainPolicyExceptionRequest.mapFields(pick(["id"])),
      payload: UpdateSupplyChainPolicyExceptionRequest.mapFields(
        pick(["exception"]),
      ),
    },
    input: UpdateSupplyChainPolicyExceptionRequest,
    output: UpdateSupplyChainPolicyExceptionResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorConflictException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const updateTargetDomainOperation = () =>
  ({
    name: "UpdateTargetDomain",
    method: "PATCH",
    path: "/target-domains/:targetDomainId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateTargetDomainInput.mapFields(pick(["targetDomainId"])),
      payload: UpdateTargetDomainInput.mapFields(pick(["verificationMethod"])),
    },
    input: UpdateTargetDomainInput,
    output: UpdateTargetDomainResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorConflictException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

const verifyTargetDomainOperation = () =>
  ({
    name: "VerifyTargetDomain",
    method: "POST",
    path: "/target-domains/verify",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: VerifyTargetDomainInput.mapFields(pick(["targetDomainId"])),
    },
    input: VerifyTargetDomainInput,
    output: VerifyTargetDomainResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorConflictException,
      continuumErrorInternalServerException,
      continuumErrorResourceNotFoundException,
      continuumErrorThrottlingException,
      continuumErrorValidationException,
    ],
  }) as const;

/** Associates one Collector with this Environment and configures the customer role Continuum uses to authorize access to associated Collector data. The caller must have permission on the Environment and permission to pass the role. Continuum assumes the supplied role and calls GetCollectorDataAccessAuthorization on the requested Collector; only a successful authorization response permits the association. The caller does not need Collector data-access permission. The Environment retains its other Collector associations. Calling again with an existing association is safe and does not create a duplicate. */
export const makeAssociateCollector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(associateCollectorOperation()),
  );

/** Deletes multiple penetration tests in a single request. */
export const makeBatchDeletePentests = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(batchDeletePentestsOperation()),
  );

/** Retrieves multiple security testing findings in a single request. */
export const makeBatchGetPentestFindings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(batchGetPentestFindingsOperation()),
  );

/** Retrieves multiple security testing tasks for a pentest job in a single request. */
export const makeBatchGetPentestJobTasks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(batchGetPentestJobTasksOperation()),
  );

/** Retrieves multiple security testing jobs in a single request. */
export const makeBatchGetPentestJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(batchGetPentestJobsOperation()),
  );

/** Retrieves details for one or more pentest threat model runs. */
export const makeBatchGetPentestThreatModelRuns = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(
      batchGetPentestThreatModelRunsOperation(),
    ),
  );

/** Retrieves details for one or more threats. */
export const makeBatchGetPentestThreats = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(batchGetPentestThreatsOperation()),
  );

/** Retrieves multiple penetration tests in a single request. */
export const makeBatchGetPentests = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(batchGetPentestsOperation()),
  );

/** Retrieves multiple target domains in a single request. */
export const makeBatchGetTargetDomains = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(batchGetTargetDomainsOperation()),
  );

/** Ingests a customer-supplied security finding into an environment. Continuum validates the document synchronously against the required overlay fields for the declared format; invalid documents are rejected with a ValidationException. The maximum accepted document size is 256 KB. The environment must have a source configured, and the finding must identify a code location so Continuum can tie it to a repository in the environment's build. Continuum assigns a findingId and stores the verbatim document. When no successful build yet contains the finding's repository, the finding stays SUBMITTED until the next successful build; if that build does not contain it either, the finding is DISCARDED with discardReason SOURCE_REPO_NOT_FOUND. */
export const makeCreateCodeFinding = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(createCodeFindingOperation()),
  );

/** Creates an explicit scan request for one environment. CP creates durable work before any queue delivery occurs. */
export const makeCreateCodeScan = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(createCodeScanOperation()),
  );

/** Creates the Collector for the caller's account. Provisions an AWS Config service-linked recorder using the caller's federated access session and begins recording infrastructure changes. */
export const makeCreateCollector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(createCollectorOperation()),
  );

/** Creates an environment and starts its validation and any requested provisioning. Storage provisioning and dependency checks may continue after the initial 201 response; use GetEnvironment to observe completion. */
export const makeCreateEnvironment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(createEnvironmentOperation()),
  );

/** Creates a new integration with an external source provider. Repeating an identical request with the same clientToken returns the original integrationId, integrationArn, and createdAt. Token records are retained for eight hours after success or terminal failure, including after the integration is deleted; replaying a deleted integration's token does not recreate it. An identical request with a retained terminal failure returns the recorded error. */
export const makeCreateIntegration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(createIntegrationOperation()),
  );

/** Evaluates one package against the service-managed malicious-package baseline and the calling account's policies, and records an immutable decision. Call it before installing a package to learn whether to allow or deny it. */
export const makeCreatePackageDecision = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(createPackageDecisionOperation()),
  );

/** Creates a new penetration test configuration. */
export const makeCreatePentest = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(createPentestOperation()),
  );

/** Creates a Supply Chain policy in the calling account and Region. A policy holds up to five deny rules, which CreatePackageDecision evaluates for every package. */
export const makeCreateSupplyChainPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(createSupplyChainPolicyOperation()),
  );

/** Creates a policy exception that suppresses specific rules of one policy, customer-managed or service-managed, for packages that match a package identity, until the exception expires. An exception never produces an allow decision on its own. */
export const makeCreateSupplyChainPolicyException = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(
      createSupplyChainPolicyExceptionOperation(),
    ),
  );

/** Creates a target domain. */
export const makeCreateTargetDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(createTargetDomainOperation()),
  );

/** Deletes the Collector for the caller's account. The Collector first enters PENDING_DELETION, then the service removes its schedule, AWS Config service-linked recorder, versioned S3 bucket, KMS key, and persisted record. Success means AWS accepted the request. */
export const makeDeleteCollector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(deleteCollectorOperation()),
  );

/** Deletes an environment and its associated resources. Success means AWS accepted the request. */
export const makeDeleteEnvironment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(deleteEnvironmentOperation()),
  );

/** Deletes an integration and releases its name and account quota. Its retained CreateIntegration token receipt can still replay the original result without recreating the integration. Shared provider registrations are retained: deleting one integration does not remove provider access used by another integration. A fresh GitHub CreateIntegration attempt requires a fresh OAuth authorization code and a new clientToken. Success means AWS accepted the request. */
export const makeDeleteIntegration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(deleteIntegrationOperation()),
  );

/** Deletes a policy and every policy exception that references it. Success means AWS accepted the request. */
export const makeDeleteSupplyChainPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(deleteSupplyChainPolicyOperation()),
  );

/** Deletes a policy exception. Subsequent decisions no longer consider this exception. Success means AWS accepted the request. */
export const makeDeleteSupplyChainPolicyException = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(
      deleteSupplyChainPolicyExceptionOperation(),
    ),
  );

/** Deletes a target domain record. */
export const makeDeleteTargetDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(deleteTargetDomainOperation()),
  );

/** Removes one Collector association from this Environment, preserving its other associations. The stored Collector data-access role is cleared when no Collector associations remain. The Environment owner must have permission to disassociate. A current Collector access grant is not required, and the Collector does not need to remain active or present, so stale or revoked associations can be cleaned up. Success means AWS accepted the request. */
export const makeDisassociateCollector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(disassociateCollectorOperation()),
  );

/** Retrieves the current state and details of a finding. */
export const makeGetCodeFinding = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(getCodeFindingOperation()),
  );

/** Retrieves the current state and details of an issue. */
export const makeGetCodeIssue = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(getCodeIssueOperation()),
  );

/** Retrieves one immutable artifact attached to an issue, including its content. */
export const makeGetCodeIssueArtifact = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(getCodeIssueArtifactOperation()),
  );

/** Retrieves one customer-visible environment scan. */
export const makeGetCodeScan = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(getCodeScanOperation()),
  );

/** Retrieves the current state of the Collector for the caller's account. */
export const makeGetCollector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(getCollectorOperation()),
  );

/** Authorizes an Environment's access to a Collector's data. Continuum calls this operation with the Environment's Collector data-access role before it reads the Collector's inventory, so grant continuum:GetCollectorDataAccessAuthorization to that role and, for a Collector in another account, in the Collector's resource policy. The operation evaluates the action against the exact Collector ARN and the Collector's current resource policy using IAM and the caller's authenticated request context, with environmentArn as the continuum:EnvironmentArn condition key. A successful request returns HTTP 200 with no response members. If access is not granted, the operation returns AccessDeniedException without disclosing Collector existence, ownership, or the policy layer that denied access. The service does not reinterpret the policy using only an account ID. Success means AWS accepted the request. */
export const makeGetCollectorDataAccessAuthorization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(
      getCollectorDataAccessAuthorizationOperation(),
    ),
  );

/** Retrieves the current state and configuration of an environment. */
export const makeGetEnvironment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(getEnvironmentOperation()),
  );

/** Retrieves information about an integration. */
export const makeGetIntegration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(getIntegrationOperation()),
  );

/** Returns one package decision owned by the calling account. Never re-evaluates. Use ListDecisionEvidence to read the evidence recorded for the decision. */
export const makeGetPackageDecision = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(getPackageDecisionOperation()),
  );

/** Retrieves the resource policy attached to a Continuum resource. */
export const makeGetResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(getResourcePolicyOperation()),
  );

/** Returns one read-only policy created and managed by an AWS service, such as the malicious-package baseline. You can read a service-managed policy and create policy exceptions for it, but you can't change or delete it. */
export const makeGetSupplyChainManagedPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(getSupplyChainManagedPolicyOperation()),
  );

/** Returns one policy owned by the calling account. The path identifier is the opaque ID returned by CreateSupplyChainPolicy. */
export const makeGetSupplyChainPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(getSupplyChainPolicyOperation()),
  );

/** Returns one policy exception owned by the calling account, with its status computed from expiresAt. The path identifier is the opaque ID returned by CreateSupplyChainPolicyException. */
export const makeGetSupplyChainPolicyException = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(
      getSupplyChainPolicyExceptionOperation(),
    ),
  );

/** Returns metadata for one vulnerability ID, such as an ID from MandatoryBaselineEvidence.vulnerabilityIds. */
export const makeGetVulnerability = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(getVulnerabilityOperation()),
  );

/** Lists the Collectors currently associated with one Environment in ascending collectorId order. Each entry carries the Collector ARN, so a listed association can be passed straight to DisassociateCollector, including when the Collector belongs to another account. An association recorded before Continuum persisted the ARN is omitted from the response, because without the ARN it cannot be acted on. This call returns one page. Use listAssociatedCollectorsPages to read subsequent pages. */
export const makeListAssociatedCollectors = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(listAssociatedCollectorsOperation()),
  );

/** Lists the Environments currently associated with one Collector in lexicographically ascending environmentArn order. The ARN identifies each Environment across accounts within the Collector's Region. This call returns one page. Use listAssociatedEnvironmentsPages to read subsequent pages. */
export const makeListAssociatedEnvironments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(listAssociatedEnvironmentsOperation()),
  );

/** Lists the findings in an environment in descending findingId order. This call returns one page. Use listCodeFindingsPages to read subsequent pages. */
export const makeListCodeFindings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(listCodeFindingsOperation()),
  );

/** Lists the artifacts attached to an issue in descending artifactId order. Content is returned by GetCodeIssueArtifact. This call returns one page. Use listCodeIssueArtifactsPages to read subsequent pages. */
export const makeListCodeIssueArtifacts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(listCodeIssueArtifactsOperation()),
  );

/** Lists the issues in an environment in descending issueId order. This call returns one page. Use listCodeIssuesPages to read subsequent pages. */
export const makeListCodeIssues = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(listCodeIssuesOperation()),
  );

/** Lists customer-visible scans for one environment in descending scanRunId order. This call returns one page. Use listCodeScansPages to read subsequent pages. */
export const makeListCodeScans = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(listCodeScansOperation()),
  );

/** Lists the Collectors owned by the authenticated caller's account, including a Collector whose deletion is in progress. A Collector that is still being created is omitted. The account-scoped Collector quota currently permits at most one result, so no result ordering applies. */
export const makeListCollectors = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(listCollectorsOperation()),
  );

/** Returns the immutable evidence recorded for one decision: which baseline, rules, and policy exceptions applied to the package. Never re-evaluates. This call returns one page. Use listDecisionEvidencePages to read subsequent pages. */
export const makeListDecisionEvidence = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(listDecisionEvidenceOperation()),
  );

/** Lists all environments in your account in descending environmentId order. This call returns one page. Use listEnvironmentsPages to read subsequent pages. */
export const makeListEnvironments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(listEnvironmentsOperation()),
  );

/** Lists the integrations in your account in descending integrationId order. This call returns one page. Use listIntegrationsPages to read subsequent pages. */
export const makeListIntegrations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(listIntegrationsOperation()),
  );

/** Lists the package decisions made for the calling account, newest first by completedAt. Decisions are retained for 45 days. This call returns one page. Use listPackageDecisionsPages to read subsequent pages. */
export const makeListPackageDecisions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(listPackageDecisionsOperation()),
  );

/** Lists the MFA messages received for an actor at its server-generated address. This call returns one page. Use listPentestActorMessagesPages to read subsequent pages. */
export const makeListPentestActorMessages = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(listPentestActorMessagesOperation()),
  );

/** Lists discovered endpoints associated with a pentest job with optional URI prefix filtering. This call returns one page. Use listPentestDiscoveredEndpointsPages to read subsequent pages. */
export const makeListPentestDiscoveredEndpoints = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(
      listPentestDiscoveredEndpointsOperation(),
    ),
  );

/** Lists findings with filtering and pagination support. When filters are applied, the actual number of results returned may be less than the specified limit. This call returns one page. Use listPentestFindingsPages to read subsequent pages. */
export const makeListPentestFindings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(listPentestFindingsOperation()),
  );

/** Lists the integrated resources for an Environment. This call returns one page. Use listPentestIntegratedResourcesPages to read subsequent pages. */
export const makeListPentestIntegratedResources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(
      listPentestIntegratedResourcesOperation(),
    ),
  );

/** Lists tasks associated with a specific pentest job. This call returns one page. Use listPentestJobTasksPages to read subsequent pages. */
export const makeListPentestJobTasks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(listPentestJobTasksOperation()),
  );

/** Lists penetration test jobs associated with a penetration test. This call returns one page. Use listPentestJobsPages to read subsequent pages. */
export const makeListPentestJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(listPentestJobsOperation()),
  );

/** Lists pentest threat model runs for a pentest. This call returns one page. Use listPentestThreatModelRunsPages to read subsequent pages. */
export const makeListPentestThreatModelRuns = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(listPentestThreatModelRunsOperation()),
  );

/** Lists the threats from a pentest threat model run. This call returns one page. Use listPentestThreatsPages to read subsequent pages. */
export const makeListPentestThreats = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(listPentestThreatsOperation()),
  );

/** Lists penetration tests in an Environment. This call returns one page. Use listPentestsPages to read subsequent pages. */
export const makeListPentests = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(listPentestsOperation()),
  );

/** Lists customer-managed and service-managed policies visible to the calling account in the current Region. This call returns one page. Use listSupplyChainPoliciesPages to read subsequent pages. */
export const makeListSupplyChainPolicies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(listSupplyChainPoliciesOperation()),
  );

/** Lists policy exceptions owned by the calling account in the current Region. This call returns one page. Use listSupplyChainPolicyExceptionsPages to read subsequent pages. */
export const makeListSupplyChainPolicyExceptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(
      listSupplyChainPolicyExceptionsOperation(),
    ),
  );

/** Returns the tags on a Continuum resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(listTagsForResourceOperation()),
  );

/** Lists target domains. This call returns one page. Use listTargetDomainsPages to read subsequent pages. */
export const makeListTargetDomains = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(listTargetDomainsOperation()),
  );

/** Creates or replaces the resource policy attached to a Continuum resource. */
export const makePutResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(putResourcePolicyOperation()),
  );

/** Starts an OAuth authorization for a new integration and returns the values the caller sends to the provider's authorization endpoint. The authorization belongs to the calling AWS account, can be redeemed once by CreateIntegration from that same account, and expires after ten minutes. */
export const makeStartIntegrationAuthorization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(
      startIntegrationAuthorizationOperation(),
    ),
  );

/** Start code remediation for the findings. Success means AWS accepted the request. */
export const makeStartPentestCodeRemediation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(startPentestCodeRemediationOperation()),
  );

/** Initiates the execution of a penetration test. */
export const makeStartPentestJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(startPentestJobOperation()),
  );

/** Starts a threat model run for a pentest. */
export const makeStartPentestThreatModelRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(startPentestThreatModelRunOperation()),
  );

/** Stops the execution of a running penetration test. Success means AWS accepted the request. */
export const makeStopPentestJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(stopPentestJobOperation()),
  );

/** Stops a running pentest threat model run. Success means AWS accepted the request. */
export const makeStopPentestThreatModelRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(stopPentestThreatModelRunOperation()),
  );

/** Adds tags to a Continuum resource, or changes the values of tags that it already has. Tags that the request doesn't name stay as they are. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(tagResourceOperation()),
  );

/** Removes tags from a Continuum resource. A key that the resource doesn't have is ignored. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(untagResourceOperation()),
  );

/** Updates the customer-controlled mutable properties of a Collector. Only the name and Kubernetes cluster IAM role can be changed. */
export const makeUpdateCollector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(updateCollectorOperation()),
  );

/** Updates the customer-controlled mutable properties of an environment. Only the name, the environment's S3 integration source and repository selections, its scan frequency, its network policy, and its patch creation policy can be changed. */
export const makeUpdateEnvironment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(updateEnvironmentOperation()),
  );

/** Rotates the credentials used by an Amazon S3 integration. Only S3 integrations can be updated; GitHub integrations cannot be modified. The integration's name, provider type, and bucket remain fixed. */
export const makeUpdateIntegration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(updateIntegrationOperation()),
  );

/** Updates an existing penetration test with new configuration or settings. */
export const makeUpdatePentest = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(updatePentestOperation()),
  );

/** Updates an existing security finding with new details or status. Success means AWS accepted the request. */
export const makeUpdatePentestFinding = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(updatePentestFindingOperation()),
  );

/** Updates the integrated resources for an Environment. Success means AWS accepted the request. */
export const makeUpdatePentestIntegratedResources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(
      updatePentestIntegratedResourcesOperation(),
    ),
  );

/** Updates an existing policy. You can change the description, add rules, and change rules that have no active policy exception. The name can't be changed, existing rules can't be removed, and rules with an active policy exception can't be changed until the exception expires or is deleted. The policy's ID, ARN, and tags don't change. */
export const makeUpdateSupplyChainPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(updateSupplyChainPolicyOperation()),
  );

/** Replaces the mutable fields of an active policy exception: the rules it suppresses, the package it applies to, the justification, and the expiry time. The name and the referenced policy can't be changed, and an expired exception can't be updated. The exception's ID, ARN, and tags don't change. */
export const makeUpdateSupplyChainPolicyException = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(
      updateSupplyChainPolicyExceptionOperation(),
    ),
  );

/** Updates a target domain record. */
export const makeUpdateTargetDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(updateTargetDomainOperation()),
  );

/** Verify ownership for a registered target domain. */
export const makeVerifyTargetDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(verifyTargetDomainOperation()),
  );

/** The makeContinuumClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeContinuumClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(continuumService);
  const bindOperationPages = aws.bindOperationPages(continuumService);
  const listAssociatedCollectorsOperationDefinition =
    listAssociatedCollectorsOperation();
  const listAssociatedEnvironmentsOperationDefinition =
    listAssociatedEnvironmentsOperation();
  const listCodeFindingsOperationDefinition = listCodeFindingsOperation();
  const listCodeIssueArtifactsOperationDefinition =
    listCodeIssueArtifactsOperation();
  const listCodeIssuesOperationDefinition = listCodeIssuesOperation();
  const listCodeScansOperationDefinition = listCodeScansOperation();
  const listDecisionEvidenceOperationDefinition =
    listDecisionEvidenceOperation();
  const listEnvironmentsOperationDefinition = listEnvironmentsOperation();
  const listIntegrationsOperationDefinition = listIntegrationsOperation();
  const listPackageDecisionsOperationDefinition =
    listPackageDecisionsOperation();
  const listPentestActorMessagesOperationDefinition =
    listPentestActorMessagesOperation();
  const listPentestDiscoveredEndpointsOperationDefinition =
    listPentestDiscoveredEndpointsOperation();
  const listPentestFindingsOperationDefinition = listPentestFindingsOperation();
  const listPentestIntegratedResourcesOperationDefinition =
    listPentestIntegratedResourcesOperation();
  const listPentestJobTasksOperationDefinition = listPentestJobTasksOperation();
  const listPentestJobsOperationDefinition = listPentestJobsOperation();
  const listPentestThreatModelRunsOperationDefinition =
    listPentestThreatModelRunsOperation();
  const listPentestThreatsOperationDefinition = listPentestThreatsOperation();
  const listPentestsOperationDefinition = listPentestsOperation();
  const listSupplyChainPoliciesOperationDefinition =
    listSupplyChainPoliciesOperation();
  const listSupplyChainPolicyExceptionsOperationDefinition =
    listSupplyChainPolicyExceptionsOperation();
  const listTargetDomainsOperationDefinition = listTargetDomainsOperation();
  return {
    /** Associates one Collector with this Environment and configures the customer role Continuum uses to authorize access to associated Collector data. The caller must have permission on the Environment and permission to pass the role. Continuum assumes the supplied role and calls GetCollectorDataAccessAuthorization on the requested Collector; only a successful authorization response permits the association. The caller does not need Collector data-access permission. The Environment retains its other Collector associations. Calling again with an existing association is safe and does not create a duplicate. */
    associateCollector: bindOperation(associateCollectorOperation()),
    /** Deletes multiple penetration tests in a single request. */
    batchDeletePentests: bindOperation(batchDeletePentestsOperation()),
    /** Retrieves multiple security testing findings in a single request. */
    batchGetPentestFindings: bindOperation(batchGetPentestFindingsOperation()),
    /** Retrieves multiple security testing tasks for a pentest job in a single request. */
    batchGetPentestJobTasks: bindOperation(batchGetPentestJobTasksOperation()),
    /** Retrieves multiple security testing jobs in a single request. */
    batchGetPentestJobs: bindOperation(batchGetPentestJobsOperation()),
    /** Retrieves details for one or more pentest threat model runs. */
    batchGetPentestThreatModelRuns: bindOperation(
      batchGetPentestThreatModelRunsOperation(),
    ),
    /** Retrieves details for one or more threats. */
    batchGetPentestThreats: bindOperation(batchGetPentestThreatsOperation()),
    /** Retrieves multiple penetration tests in a single request. */
    batchGetPentests: bindOperation(batchGetPentestsOperation()),
    /** Retrieves multiple target domains in a single request. */
    batchGetTargetDomains: bindOperation(batchGetTargetDomainsOperation()),
    /** Ingests a customer-supplied security finding into an environment. Continuum validates the document synchronously against the required overlay fields for the declared format; invalid documents are rejected with a ValidationException. The maximum accepted document size is 256 KB. The environment must have a source configured, and the finding must identify a code location so Continuum can tie it to a repository in the environment's build. Continuum assigns a findingId and stores the verbatim document. When no successful build yet contains the finding's repository, the finding stays SUBMITTED until the next successful build; if that build does not contain it either, the finding is DISCARDED with discardReason SOURCE_REPO_NOT_FOUND. */
    createCodeFinding: bindOperation(createCodeFindingOperation()),
    /** Creates an explicit scan request for one environment. CP creates durable work before any queue delivery occurs. */
    createCodeScan: bindOperation(createCodeScanOperation()),
    /** Creates the Collector for the caller's account. Provisions an AWS Config service-linked recorder using the caller's federated access session and begins recording infrastructure changes. */
    createCollector: bindOperation(createCollectorOperation()),
    /** Creates an environment and starts its validation and any requested provisioning. Storage provisioning and dependency checks may continue after the initial 201 response; use GetEnvironment to observe completion. */
    createEnvironment: bindOperation(createEnvironmentOperation()),
    /** Creates a new integration with an external source provider. Repeating an identical request with the same clientToken returns the original integrationId, integrationArn, and createdAt. Token records are retained for eight hours after success or terminal failure, including after the integration is deleted; replaying a deleted integration's token does not recreate it. An identical request with a retained terminal failure returns the recorded error. */
    createIntegration: bindOperation(createIntegrationOperation()),
    /** Evaluates one package against the service-managed malicious-package baseline and the calling account's policies, and records an immutable decision. Call it before installing a package to learn whether to allow or deny it. */
    createPackageDecision: bindOperation(createPackageDecisionOperation()),
    /** Creates a new penetration test configuration. */
    createPentest: bindOperation(createPentestOperation()),
    /** Creates a Supply Chain policy in the calling account and Region. A policy holds up to five deny rules, which CreatePackageDecision evaluates for every package. */
    createSupplyChainPolicy: bindOperation(createSupplyChainPolicyOperation()),
    /** Creates a policy exception that suppresses specific rules of one policy, customer-managed or service-managed, for packages that match a package identity, until the exception expires. An exception never produces an allow decision on its own. */
    createSupplyChainPolicyException: bindOperation(
      createSupplyChainPolicyExceptionOperation(),
    ),
    /** Creates a target domain. */
    createTargetDomain: bindOperation(createTargetDomainOperation()),
    /** Deletes the Collector for the caller's account. The Collector first enters PENDING_DELETION, then the service removes its schedule, AWS Config service-linked recorder, versioned S3 bucket, KMS key, and persisted record. Success means AWS accepted the request. */
    deleteCollector: bindOperation(deleteCollectorOperation()),
    /** Deletes an environment and its associated resources. Success means AWS accepted the request. */
    deleteEnvironment: bindOperation(deleteEnvironmentOperation()),
    /** Deletes an integration and releases its name and account quota. Its retained CreateIntegration token receipt can still replay the original result without recreating the integration. Shared provider registrations are retained: deleting one integration does not remove provider access used by another integration. A fresh GitHub CreateIntegration attempt requires a fresh OAuth authorization code and a new clientToken. Success means AWS accepted the request. */
    deleteIntegration: bindOperation(deleteIntegrationOperation()),
    /** Deletes a policy and every policy exception that references it. Success means AWS accepted the request. */
    deleteSupplyChainPolicy: bindOperation(deleteSupplyChainPolicyOperation()),
    /** Deletes a policy exception. Subsequent decisions no longer consider this exception. Success means AWS accepted the request. */
    deleteSupplyChainPolicyException: bindOperation(
      deleteSupplyChainPolicyExceptionOperation(),
    ),
    /** Deletes a target domain record. */
    deleteTargetDomain: bindOperation(deleteTargetDomainOperation()),
    /** Removes one Collector association from this Environment, preserving its other associations. The stored Collector data-access role is cleared when no Collector associations remain. The Environment owner must have permission to disassociate. A current Collector access grant is not required, and the Collector does not need to remain active or present, so stale or revoked associations can be cleaned up. Success means AWS accepted the request. */
    disassociateCollector: bindOperation(disassociateCollectorOperation()),
    /** Retrieves the current state and details of a finding. */
    getCodeFinding: bindOperation(getCodeFindingOperation()),
    /** Retrieves the current state and details of an issue. */
    getCodeIssue: bindOperation(getCodeIssueOperation()),
    /** Retrieves one immutable artifact attached to an issue, including its content. */
    getCodeIssueArtifact: bindOperation(getCodeIssueArtifactOperation()),
    /** Retrieves one customer-visible environment scan. */
    getCodeScan: bindOperation(getCodeScanOperation()),
    /** Retrieves the current state of the Collector for the caller's account. */
    getCollector: bindOperation(getCollectorOperation()),
    /** Authorizes an Environment's access to a Collector's data. Continuum calls this operation with the Environment's Collector data-access role before it reads the Collector's inventory, so grant continuum:GetCollectorDataAccessAuthorization to that role and, for a Collector in another account, in the Collector's resource policy. The operation evaluates the action against the exact Collector ARN and the Collector's current resource policy using IAM and the caller's authenticated request context, with environmentArn as the continuum:EnvironmentArn condition key. A successful request returns HTTP 200 with no response members. If access is not granted, the operation returns AccessDeniedException without disclosing Collector existence, ownership, or the policy layer that denied access. The service does not reinterpret the policy using only an account ID. Success means AWS accepted the request. */
    getCollectorDataAccessAuthorization: bindOperation(
      getCollectorDataAccessAuthorizationOperation(),
    ),
    /** Retrieves the current state and configuration of an environment. */
    getEnvironment: bindOperation(getEnvironmentOperation()),
    /** Retrieves information about an integration. */
    getIntegration: bindOperation(getIntegrationOperation()),
    /** Returns one package decision owned by the calling account. Never re-evaluates. Use ListDecisionEvidence to read the evidence recorded for the decision. */
    getPackageDecision: bindOperation(getPackageDecisionOperation()),
    /** Retrieves the resource policy attached to a Continuum resource. */
    getResourcePolicy: bindOperation(getResourcePolicyOperation()),
    /** Returns one read-only policy created and managed by an AWS service, such as the malicious-package baseline. You can read a service-managed policy and create policy exceptions for it, but you can't change or delete it. */
    getSupplyChainManagedPolicy: bindOperation(
      getSupplyChainManagedPolicyOperation(),
    ),
    /** Returns one policy owned by the calling account. The path identifier is the opaque ID returned by CreateSupplyChainPolicy. */
    getSupplyChainPolicy: bindOperation(getSupplyChainPolicyOperation()),
    /** Returns one policy exception owned by the calling account, with its status computed from expiresAt. The path identifier is the opaque ID returned by CreateSupplyChainPolicyException. */
    getSupplyChainPolicyException: bindOperation(
      getSupplyChainPolicyExceptionOperation(),
    ),
    /** Returns metadata for one vulnerability ID, such as an ID from MandatoryBaselineEvidence.vulnerabilityIds. */
    getVulnerability: bindOperation(getVulnerabilityOperation()),
    /** Lists the Collectors currently associated with one Environment in ascending collectorId order. Each entry carries the Collector ARN, so a listed association can be passed straight to DisassociateCollector, including when the Collector belongs to another account. An association recorded before Continuum persisted the ARN is omitted from the response, because without the ARN it cannot be acted on. This call returns one page. Use listAssociatedCollectorsPages to read subsequent pages. */
    listAssociatedCollectors: bindOperation(
      listAssociatedCollectorsOperationDefinition,
    ),
    /** Lists the Environments currently associated with one Collector in lexicographically ascending environmentArn order. The ARN identifies each Environment across accounts within the Collector's Region. This call returns one page. Use listAssociatedEnvironmentsPages to read subsequent pages. */
    listAssociatedEnvironments: bindOperation(
      listAssociatedEnvironmentsOperationDefinition,
    ),
    /** Lists the findings in an environment in descending findingId order. This call returns one page. Use listCodeFindingsPages to read subsequent pages. */
    listCodeFindings: bindOperation(listCodeFindingsOperationDefinition),
    /** Lists the artifacts attached to an issue in descending artifactId order. Content is returned by GetCodeIssueArtifact. This call returns one page. Use listCodeIssueArtifactsPages to read subsequent pages. */
    listCodeIssueArtifacts: bindOperation(
      listCodeIssueArtifactsOperationDefinition,
    ),
    /** Lists the issues in an environment in descending issueId order. This call returns one page. Use listCodeIssuesPages to read subsequent pages. */
    listCodeIssues: bindOperation(listCodeIssuesOperationDefinition),
    /** Lists customer-visible scans for one environment in descending scanRunId order. This call returns one page. Use listCodeScansPages to read subsequent pages. */
    listCodeScans: bindOperation(listCodeScansOperationDefinition),
    /** Lists the Collectors owned by the authenticated caller's account, including a Collector whose deletion is in progress. A Collector that is still being created is omitted. The account-scoped Collector quota currently permits at most one result, so no result ordering applies. */
    listCollectors: bindOperation(listCollectorsOperation()),
    /** Returns the immutable evidence recorded for one decision: which baseline, rules, and policy exceptions applied to the package. Never re-evaluates. This call returns one page. Use listDecisionEvidencePages to read subsequent pages. */
    listDecisionEvidence: bindOperation(
      listDecisionEvidenceOperationDefinition,
    ),
    /** Lists all environments in your account in descending environmentId order. This call returns one page. Use listEnvironmentsPages to read subsequent pages. */
    listEnvironments: bindOperation(listEnvironmentsOperationDefinition),
    /** Lists the integrations in your account in descending integrationId order. This call returns one page. Use listIntegrationsPages to read subsequent pages. */
    listIntegrations: bindOperation(listIntegrationsOperationDefinition),
    /** Lists the package decisions made for the calling account, newest first by completedAt. Decisions are retained for 45 days. This call returns one page. Use listPackageDecisionsPages to read subsequent pages. */
    listPackageDecisions: bindOperation(
      listPackageDecisionsOperationDefinition,
    ),
    /** Lists the MFA messages received for an actor at its server-generated address. This call returns one page. Use listPentestActorMessagesPages to read subsequent pages. */
    listPentestActorMessages: bindOperation(
      listPentestActorMessagesOperationDefinition,
    ),
    /** Lists discovered endpoints associated with a pentest job with optional URI prefix filtering. This call returns one page. Use listPentestDiscoveredEndpointsPages to read subsequent pages. */
    listPentestDiscoveredEndpoints: bindOperation(
      listPentestDiscoveredEndpointsOperationDefinition,
    ),
    /** Lists findings with filtering and pagination support. When filters are applied, the actual number of results returned may be less than the specified limit. This call returns one page. Use listPentestFindingsPages to read subsequent pages. */
    listPentestFindings: bindOperation(listPentestFindingsOperationDefinition),
    /** Lists the integrated resources for an Environment. This call returns one page. Use listPentestIntegratedResourcesPages to read subsequent pages. */
    listPentestIntegratedResources: bindOperation(
      listPentestIntegratedResourcesOperationDefinition,
    ),
    /** Lists tasks associated with a specific pentest job. This call returns one page. Use listPentestJobTasksPages to read subsequent pages. */
    listPentestJobTasks: bindOperation(listPentestJobTasksOperationDefinition),
    /** Lists penetration test jobs associated with a penetration test. This call returns one page. Use listPentestJobsPages to read subsequent pages. */
    listPentestJobs: bindOperation(listPentestJobsOperationDefinition),
    /** Lists pentest threat model runs for a pentest. This call returns one page. Use listPentestThreatModelRunsPages to read subsequent pages. */
    listPentestThreatModelRuns: bindOperation(
      listPentestThreatModelRunsOperationDefinition,
    ),
    /** Lists the threats from a pentest threat model run. This call returns one page. Use listPentestThreatsPages to read subsequent pages. */
    listPentestThreats: bindOperation(listPentestThreatsOperationDefinition),
    /** Lists penetration tests in an Environment. This call returns one page. Use listPentestsPages to read subsequent pages. */
    listPentests: bindOperation(listPentestsOperationDefinition),
    /** Lists customer-managed and service-managed policies visible to the calling account in the current Region. This call returns one page. Use listSupplyChainPoliciesPages to read subsequent pages. */
    listSupplyChainPolicies: bindOperation(
      listSupplyChainPoliciesOperationDefinition,
    ),
    /** Lists policy exceptions owned by the calling account in the current Region. This call returns one page. Use listSupplyChainPolicyExceptionsPages to read subsequent pages. */
    listSupplyChainPolicyExceptions: bindOperation(
      listSupplyChainPolicyExceptionsOperationDefinition,
    ),
    /** Returns the tags on a Continuum resource. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Lists target domains. This call returns one page. Use listTargetDomainsPages to read subsequent pages. */
    listTargetDomains: bindOperation(listTargetDomainsOperationDefinition),
    /** Creates or replaces the resource policy attached to a Continuum resource. */
    putResourcePolicy: bindOperation(putResourcePolicyOperation()),
    /** Starts an OAuth authorization for a new integration and returns the values the caller sends to the provider's authorization endpoint. The authorization belongs to the calling AWS account, can be redeemed once by CreateIntegration from that same account, and expires after ten minutes. */
    startIntegrationAuthorization: bindOperation(
      startIntegrationAuthorizationOperation(),
    ),
    /** Start code remediation for the findings. Success means AWS accepted the request. */
    startPentestCodeRemediation: bindOperation(
      startPentestCodeRemediationOperation(),
    ),
    /** Initiates the execution of a penetration test. */
    startPentestJob: bindOperation(startPentestJobOperation()),
    /** Starts a threat model run for a pentest. */
    startPentestThreatModelRun: bindOperation(
      startPentestThreatModelRunOperation(),
    ),
    /** Stops the execution of a running penetration test. Success means AWS accepted the request. */
    stopPentestJob: bindOperation(stopPentestJobOperation()),
    /** Stops a running pentest threat model run. Success means AWS accepted the request. */
    stopPentestThreatModelRun: bindOperation(
      stopPentestThreatModelRunOperation(),
    ),
    /** Adds tags to a Continuum resource, or changes the values of tags that it already has. Tags that the request doesn't name stay as they are. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Removes tags from a Continuum resource. A key that the resource doesn't have is ignored. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Updates the customer-controlled mutable properties of a Collector. Only the name and Kubernetes cluster IAM role can be changed. */
    updateCollector: bindOperation(updateCollectorOperation()),
    /** Updates the customer-controlled mutable properties of an environment. Only the name, the environment's S3 integration source and repository selections, its scan frequency, its network policy, and its patch creation policy can be changed. */
    updateEnvironment: bindOperation(updateEnvironmentOperation()),
    /** Rotates the credentials used by an Amazon S3 integration. Only S3 integrations can be updated; GitHub integrations cannot be modified. The integration's name, provider type, and bucket remain fixed. */
    updateIntegration: bindOperation(updateIntegrationOperation()),
    /** Updates an existing penetration test with new configuration or settings. */
    updatePentest: bindOperation(updatePentestOperation()),
    /** Updates an existing security finding with new details or status. Success means AWS accepted the request. */
    updatePentestFinding: bindOperation(updatePentestFindingOperation()),
    /** Updates the integrated resources for an Environment. Success means AWS accepted the request. */
    updatePentestIntegratedResources: bindOperation(
      updatePentestIntegratedResourcesOperation(),
    ),
    /** Updates an existing policy. You can change the description, add rules, and change rules that have no active policy exception. The name can't be changed, existing rules can't be removed, and rules with an active policy exception can't be changed until the exception expires or is deleted. The policy's ID, ARN, and tags don't change. */
    updateSupplyChainPolicy: bindOperation(updateSupplyChainPolicyOperation()),
    /** Replaces the mutable fields of an active policy exception: the rules it suppresses, the package it applies to, the justification, and the expiry time. The name and the referenced policy can't be changed, and an expired exception can't be updated. The exception's ID, ARN, and tags don't change. */
    updateSupplyChainPolicyException: bindOperation(
      updateSupplyChainPolicyExceptionOperation(),
    ),
    /** Updates a target domain record. */
    updateTargetDomain: bindOperation(updateTargetDomainOperation()),
    /** Verify ownership for a registered target domain. */
    verifyTargetDomain: bindOperation(verifyTargetDomainOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAssociatedCollectorsPages: bindOperationPages(
      listAssociatedCollectorsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAssociatedEnvironmentsPages: bindOperationPages(
      listAssociatedEnvironmentsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCodeFindingsPages: bindOperationPages(
      listCodeFindingsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCodeIssueArtifactsPages: bindOperationPages(
      listCodeIssueArtifactsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCodeIssuesPages: bindOperationPages(listCodeIssuesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCodeScansPages: bindOperationPages(listCodeScansOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDecisionEvidencePages: bindOperationPages(
      listDecisionEvidenceOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listEnvironmentsPages: bindOperationPages(
      listEnvironmentsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listIntegrationsPages: bindOperationPages(
      listIntegrationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPackageDecisionsPages: bindOperationPages(
      listPackageDecisionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPentestActorMessagesPages: bindOperationPages(
      listPentestActorMessagesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPentestDiscoveredEndpointsPages: bindOperationPages(
      listPentestDiscoveredEndpointsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPentestFindingsPages: bindOperationPages(
      listPentestFindingsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPentestIntegratedResourcesPages: bindOperationPages(
      listPentestIntegratedResourcesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPentestJobTasksPages: bindOperationPages(
      listPentestJobTasksOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPentestJobsPages: bindOperationPages(
      listPentestJobsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPentestThreatModelRunsPages: bindOperationPages(
      listPentestThreatModelRunsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPentestThreatsPages: bindOperationPages(
      listPentestThreatsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPentestsPages: bindOperationPages(listPentestsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSupplyChainPoliciesPages: bindOperationPages(
      listSupplyChainPoliciesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSupplyChainPolicyExceptionsPages: bindOperationPages(
      listSupplyChainPolicyExceptionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTargetDomainsPages: bindOperationPages(
      listTargetDomainsOperationDefinition,
    ),
  };
});
