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
  AddArtifactInput,
  AddArtifactResponseContent,
  BatchCreateSecurityRequirementsInput,
  BatchCreateSecurityRequirementsResponseContent,
  BatchDeleteCodeReviewsInput,
  BatchDeleteCodeReviewsResponseContent,
  BatchDeletePentestsInput,
  BatchDeletePentestsResponseContent,
  BatchDeleteSecurityRequirementsInput,
  BatchDeleteSecurityRequirementsResponseContent,
  BatchDeleteThreatModelsInput,
  BatchDeleteThreatModelsResponseContent,
  BatchDisassociateFindingIssueInput,
  BatchDisassociateFindingIssueResponseContent,
  BatchExportFindingsInput,
  BatchExportFindingsResponseContent,
  BatchGetAgentSpacesInput,
  BatchGetAgentSpacesResponseContent,
  BatchGetArtifactMetadataInput,
  BatchGetArtifactMetadataResponseContent,
  BatchGetCodeReviewJobsInput,
  BatchGetCodeReviewJobsResponseContent,
  BatchGetCodeReviewJobTasksInput,
  BatchGetCodeReviewJobTasksResponseContent,
  BatchGetCodeReviewsInput,
  BatchGetCodeReviewsResponseContent,
  BatchGetFindingsInput,
  BatchGetFindingsResponseContent,
  BatchGetPentestJobsInput,
  BatchGetPentestJobsResponseContent,
  BatchGetPentestJobTasksInput,
  BatchGetPentestJobTasksResponseContent,
  BatchGetPentestsInput,
  BatchGetPentestsResponseContent,
  BatchGetSecurityRequirementsInput,
  BatchGetSecurityRequirementsResponseContent,
  BatchGetTargetDomainsInput,
  BatchGetTargetDomainsResponseContent,
  BatchGetThreatModelJobsInput,
  BatchGetThreatModelJobsResponseContent,
  BatchGetThreatModelJobTasksInput,
  BatchGetThreatModelJobTasksResponseContent,
  BatchGetThreatModelsInput,
  BatchGetThreatModelsResponseContent,
  BatchGetThreatsInput,
  BatchGetThreatsResponseContent,
  BatchUpdateSecurityRequirementsInput,
  BatchUpdateSecurityRequirementsResponseContent,
  ConflictException,
  CreateAgentSpaceInput,
  CreateAgentSpaceResponseContent,
  CreateApplicationRequest,
  CreateApplicationResponseContent,
  CreateCodeReviewInput,
  CreateCodeReviewResponseContent,
  CreateIntegrationInput,
  CreateIntegrationResponseContent,
  CreateMembershipRequest,
  CreatePentestInput,
  CreatePentestResponseContent,
  CreatePrivateConnectionInput,
  CreatePrivateConnectionResponseContent,
  CreateSecurityRequirementPackInput,
  CreateSecurityRequirementPackResponseContent,
  CreateTargetDomainInput,
  CreateTargetDomainResponseContent,
  CreateThreatInput,
  CreateThreatModelInput,
  CreateThreatModelResponseContent,
  CreateThreatResponseContent,
  DeleteAgentSpaceInput,
  DeleteAgentSpaceResponseContent,
  DeleteApplicationRequest,
  DeleteArtifactInput,
  DeleteIntegrationInput,
  DeleteMembershipRequest,
  DeletePrivateConnectionInput,
  DeletePrivateConnectionResponseContent,
  DeleteSecurityRequirementPackInput,
  DeleteTargetDomainInput,
  DeleteTargetDomainResponseContent,
  DescribePrivateConnectionInput,
  DescribePrivateConnectionResponseContent,
  GetApplicationRequest,
  GetApplicationResponseContent,
  GetArtifactInput,
  GetArtifactResponseContent,
  GetIntegrationInput,
  GetIntegrationResponseContent,
  GetSecurityRequirementPackInput,
  GetSecurityRequirementPackResponseContent,
  ImportSecurityRequirementsInput,
  ImportSecurityRequirementsResponseContent,
  InitiateProviderRegistrationInput,
  InitiateProviderRegistrationResponseContent,
  InternalServerException,
  ListActorMessagesInput,
  ListActorMessagesResponseContent,
  ListAgentSpacesInput,
  ListAgentSpacesResponseContent,
  ListApplicationsRequest,
  ListApplicationsResponseContent,
  ListArtifactsInput,
  ListArtifactsResponseContent,
  ListCodeReviewJobsForCodeReviewInput,
  ListCodeReviewJobsForCodeReviewResponseContent,
  ListCodeReviewJobTasksInput,
  ListCodeReviewJobTasksResponseContent,
  ListCodeReviewsInput,
  ListCodeReviewsResponseContent,
  ListDiscoveredEndpointsInput,
  ListDiscoveredEndpointsResponseContent,
  ListFindingsInput,
  ListFindingsResponseContent,
  ListIntegratedResourcesInput,
  ListIntegratedResourcesResponseContent,
  ListIntegrationsInput,
  ListIntegrationsResponseContent,
  ListMembershipsRequest,
  ListMembershipsResponseContent,
  ListPentestJobsForPentestInput,
  ListPentestJobsForPentestResponseContent,
  ListPentestJobTasksInput,
  ListPentestJobTasksResponseContent,
  ListPentestsInput,
  ListPentestsResponseContent,
  ListPrivateConnectionsInput,
  ListPrivateConnectionsResponseContent,
  ListSecurityRequirementPacksInput,
  ListSecurityRequirementPacksResponseContent,
  ListSecurityRequirementsInput,
  ListSecurityRequirementsResponseContent,
  ListTagsForResourceInput,
  ListTagsForResourceResponseContent,
  ListTargetDomainsInput,
  ListTargetDomainsResponseContent,
  ListThreatModelJobsInput,
  ListThreatModelJobsResponseContent,
  ListThreatModelJobTasksInput,
  ListThreatModelJobTasksResponseContent,
  ListThreatModelsInput,
  ListThreatModelsResponseContent,
  ListThreatsInput,
  ListThreatsResponseContent,
  ResourceNotFoundException,
  ResumePentestJobInput,
  ResumePentestJobResponseContent,
  ServiceQuotaExceededException,
  StartCodeRemediationInput,
  StartCodeReviewJobInput,
  StartCodeReviewJobResponseContent,
  StartPentestJobInput,
  StartPentestJobResponseContent,
  StartThreatModelJobInput,
  StartThreatModelJobResponseContent,
  StopCodeReviewJobInput,
  StopPentestJobInput,
  StopThreatModelJobInput,
  TagResourceInput,
  ThrottlingException,
  UntagResourceInput,
  UpdateAgentSpaceInput,
  UpdateAgentSpaceResponseContent,
  UpdateApplicationRequest,
  UpdateApplicationResponseContent,
  UpdateCodeReviewInput,
  UpdateCodeReviewResponseContent,
  UpdateFindingInput,
  UpdateIntegratedResourcesInput,
  UpdateIntegrationInput,
  UpdateIntegrationResponseContent,
  UpdatePentestInput,
  UpdatePentestResponseContent,
  UpdatePrivateConnectionCertificateInput,
  UpdatePrivateConnectionCertificateResponseContent,
  UpdateSecurityRequirementPackInput,
  UpdateSecurityRequirementPackResponseContent,
  UpdateTargetDomainInput,
  UpdateTargetDomainResponseContent,
  UpdateThreatInput,
  UpdateThreatModelInput,
  UpdateThreatModelResponseContent,
  UpdateThreatResponseContent,
  ValidationException,
  VerifyTargetDomainInput,
  VerifyTargetDomainResponseContent,
} from "./schemas.js";

export const securityAgentService: AwsServiceDefinition = {
  service: "com.amazonaws.securityagent#SecurityAgent",
  version: "2025-09-06",
  protocol: "restJson1",
  signingName: "securityagent",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://securityagent.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://securityagent.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://securityagent.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://securityagent.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://securityagent.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://securityagent.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://securityagent-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://securityagent-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://securityagent-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://securityagent-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://securityagent-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://securityagent-fips.{region}.api.amazonwebservices.eu",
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

const securityAgentErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const securityAgentErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: InternalServerException,
};

const securityAgentErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const securityAgentErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const securityAgentErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const securityAgentErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const securityAgentErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const addArtifactOperation = () =>
  ({
    name: "AddArtifact",
    method: "POST",
    path: "/AddArtifact",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: AddArtifactInput.mapFields(
        pick(["artifactType", "fileName", "artifactContent", "agentSpaceId"]),
      ),
    },
    input: AddArtifactInput,
    output: AddArtifactResponseContent,
    errors: [
      securityAgentErrorAccessDeniedException,
      securityAgentErrorInternalServerException,
      securityAgentErrorResourceNotFoundException,
      securityAgentErrorThrottlingException,
      securityAgentErrorValidationException,
    ],
  }) as const;

const batchCreateSecurityRequirementsOperation = () =>
  ({
    name: "BatchCreateSecurityRequirements",
    method: "POST",
    path: "/BatchCreateSecurityRequirements",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: BatchCreateSecurityRequirementsInput.mapFields(
        pick(["packId", "securityRequirements"]),
      ),
    },
    input: BatchCreateSecurityRequirementsInput,
    output: BatchCreateSecurityRequirementsResponseContent,
    errors: [
      securityAgentErrorAccessDeniedException,
      securityAgentErrorConflictException,
      securityAgentErrorInternalServerException,
      securityAgentErrorResourceNotFoundException,
      securityAgentErrorServiceQuotaExceededException,
      securityAgentErrorThrottlingException,
      securityAgentErrorValidationException,
    ],
  }) as const;

const batchDeleteCodeReviewsOperation = () =>
  ({
    name: "BatchDeleteCodeReviews",
    method: "POST",
    path: "/BatchDeleteCodeReviews",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchDeleteCodeReviewsInput.mapFields(
        pick(["codeReviewIds", "agentSpaceId"]),
      ),
    },
    input: BatchDeleteCodeReviewsInput,
    output: BatchDeleteCodeReviewsResponseContent,
    errors: [],
  }) as const;

const batchDeletePentestsOperation = () =>
  ({
    name: "BatchDeletePentests",
    method: "POST",
    path: "/BatchDeletePentests",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchDeletePentestsInput.mapFields(
        pick(["pentestIds", "agentSpaceId"]),
      ),
    },
    input: BatchDeletePentestsInput,
    output: BatchDeletePentestsResponseContent,
    errors: [],
  }) as const;

const batchDeleteSecurityRequirementsOperation = () =>
  ({
    name: "BatchDeleteSecurityRequirements",
    method: "POST",
    path: "/BatchDeleteSecurityRequirements",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchDeleteSecurityRequirementsInput.mapFields(
        pick(["packId", "securityRequirementNames"]),
      ),
    },
    input: BatchDeleteSecurityRequirementsInput,
    output: BatchDeleteSecurityRequirementsResponseContent,
    errors: [
      securityAgentErrorAccessDeniedException,
      securityAgentErrorConflictException,
      securityAgentErrorInternalServerException,
      securityAgentErrorResourceNotFoundException,
      securityAgentErrorThrottlingException,
      securityAgentErrorValidationException,
    ],
  }) as const;

const batchDeleteThreatModelsOperation = () =>
  ({
    name: "BatchDeleteThreatModels",
    method: "POST",
    path: "/BatchDeleteThreatModels",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchDeleteThreatModelsInput.mapFields(
        pick(["threatModelIds", "agentSpaceId"]),
      ),
    },
    input: BatchDeleteThreatModelsInput,
    output: BatchDeleteThreatModelsResponseContent,
    errors: [],
  }) as const;

const batchDisassociateFindingIssueOperation = () =>
  ({
    name: "BatchDisassociateFindingIssue",
    method: "POST",
    path: "/BatchDisassociateFindingIssue",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchDisassociateFindingIssueInput.mapFields(
        pick(["findingIds", "pentestJobId", "codeReviewJobId", "agentSpaceId"]),
      ),
    },
    input: BatchDisassociateFindingIssueInput,
    output: BatchDisassociateFindingIssueResponseContent,
    errors: [
      securityAgentErrorAccessDeniedException,
      securityAgentErrorConflictException,
      securityAgentErrorInternalServerException,
      securityAgentErrorResourceNotFoundException,
      securityAgentErrorServiceQuotaExceededException,
      securityAgentErrorThrottlingException,
      securityAgentErrorValidationException,
    ],
  }) as const;

const batchExportFindingsOperation = () =>
  ({
    name: "BatchExportFindings",
    method: "POST",
    path: "/BatchExportFindings",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchExportFindingsInput.mapFields(
        pick([
          "findingIds",
          "pentestJobId",
          "codeReviewJobId",
          "agentSpaceId",
          "issueDestination",
        ]),
      ),
    },
    input: BatchExportFindingsInput,
    output: BatchExportFindingsResponseContent,
    errors: [
      securityAgentErrorAccessDeniedException,
      securityAgentErrorConflictException,
      securityAgentErrorInternalServerException,
      securityAgentErrorResourceNotFoundException,
      securityAgentErrorServiceQuotaExceededException,
      securityAgentErrorThrottlingException,
      securityAgentErrorValidationException,
    ],
  }) as const;

const batchGetAgentSpacesOperation = () =>
  ({
    name: "BatchGetAgentSpaces",
    method: "POST",
    path: "/BatchGetAgentSpaces",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchGetAgentSpacesInput.mapFields(pick(["agentSpaceIds"])),
    },
    input: BatchGetAgentSpacesInput,
    output: BatchGetAgentSpacesResponseContent,
    errors: [],
  }) as const;

const batchGetArtifactMetadataOperation = () =>
  ({
    name: "BatchGetArtifactMetadata",
    method: "POST",
    path: "/BatchGetArtifactMetadata",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchGetArtifactMetadataInput.mapFields(
        pick(["artifactIds", "agentSpaceId"]),
      ),
    },
    input: BatchGetArtifactMetadataInput,
    output: BatchGetArtifactMetadataResponseContent,
    errors: [
      securityAgentErrorAccessDeniedException,
      securityAgentErrorInternalServerException,
      securityAgentErrorResourceNotFoundException,
      securityAgentErrorThrottlingException,
      securityAgentErrorValidationException,
    ],
  }) as const;

const batchGetCodeReviewJobTasksOperation = () =>
  ({
    name: "BatchGetCodeReviewJobTasks",
    method: "POST",
    path: "/BatchGetCodeReviewJobTasks",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchGetCodeReviewJobTasksInput.mapFields(
        pick(["agentSpaceId", "codeReviewJobTaskIds"]),
      ),
    },
    input: BatchGetCodeReviewJobTasksInput,
    output: BatchGetCodeReviewJobTasksResponseContent,
    errors: [],
  }) as const;

const batchGetCodeReviewJobsOperation = () =>
  ({
    name: "BatchGetCodeReviewJobs",
    method: "POST",
    path: "/BatchGetCodeReviewJobs",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchGetCodeReviewJobsInput.mapFields(
        pick(["codeReviewJobIds", "agentSpaceId"]),
      ),
    },
    input: BatchGetCodeReviewJobsInput,
    output: BatchGetCodeReviewJobsResponseContent,
    errors: [],
  }) as const;

const batchGetCodeReviewsOperation = () =>
  ({
    name: "BatchGetCodeReviews",
    method: "POST",
    path: "/BatchGetCodeReviews",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchGetCodeReviewsInput.mapFields(
        pick(["codeReviewIds", "agentSpaceId"]),
      ),
    },
    input: BatchGetCodeReviewsInput,
    output: BatchGetCodeReviewsResponseContent,
    errors: [],
  }) as const;

const batchGetFindingsOperation = () =>
  ({
    name: "BatchGetFindings",
    method: "POST",
    path: "/BatchGetFindings",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchGetFindingsInput.mapFields(
        pick(["findingIds", "agentSpaceId"]),
      ),
    },
    input: BatchGetFindingsInput,
    output: BatchGetFindingsResponseContent,
    errors: [],
  }) as const;

const batchGetPentestJobTasksOperation = () =>
  ({
    name: "BatchGetPentestJobTasks",
    method: "POST",
    path: "/BatchGetPentestJobTasks",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchGetPentestJobTasksInput.mapFields(
        pick(["agentSpaceId", "taskIds"]),
      ),
    },
    input: BatchGetPentestJobTasksInput,
    output: BatchGetPentestJobTasksResponseContent,
    errors: [],
  }) as const;

const batchGetPentestJobsOperation = () =>
  ({
    name: "BatchGetPentestJobs",
    method: "POST",
    path: "/BatchGetPentestJobs",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchGetPentestJobsInput.mapFields(
        pick(["pentestJobIds", "agentSpaceId"]),
      ),
    },
    input: BatchGetPentestJobsInput,
    output: BatchGetPentestJobsResponseContent,
    errors: [],
  }) as const;

const batchGetPentestsOperation = () =>
  ({
    name: "BatchGetPentests",
    method: "POST",
    path: "/BatchGetPentests",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchGetPentestsInput.mapFields(
        pick(["pentestIds", "agentSpaceId"]),
      ),
    },
    input: BatchGetPentestsInput,
    output: BatchGetPentestsResponseContent,
    errors: [],
  }) as const;

const batchGetSecurityRequirementsOperation = () =>
  ({
    name: "BatchGetSecurityRequirements",
    method: "POST",
    path: "/BatchGetSecurityRequirements",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchGetSecurityRequirementsInput.mapFields(
        pick(["packId", "securityRequirementNames"]),
      ),
    },
    input: BatchGetSecurityRequirementsInput,
    output: BatchGetSecurityRequirementsResponseContent,
    errors: [
      securityAgentErrorAccessDeniedException,
      securityAgentErrorInternalServerException,
      securityAgentErrorResourceNotFoundException,
      securityAgentErrorThrottlingException,
      securityAgentErrorValidationException,
    ],
  }) as const;

const batchGetTargetDomainsOperation = () =>
  ({
    name: "BatchGetTargetDomains",
    method: "POST",
    path: "/BatchGetTargetDomains",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchGetTargetDomainsInput.mapFields(pick(["targetDomainIds"])),
    },
    input: BatchGetTargetDomainsInput,
    output: BatchGetTargetDomainsResponseContent,
    errors: [],
  }) as const;

const batchGetThreatModelJobTasksOperation = () =>
  ({
    name: "BatchGetThreatModelJobTasks",
    method: "POST",
    path: "/BatchGetThreatModelJobTasks",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchGetThreatModelJobTasksInput.mapFields(
        pick(["threatModelJobTaskIds", "agentSpaceId"]),
      ),
    },
    input: BatchGetThreatModelJobTasksInput,
    output: BatchGetThreatModelJobTasksResponseContent,
    errors: [],
  }) as const;

const batchGetThreatModelJobsOperation = () =>
  ({
    name: "BatchGetThreatModelJobs",
    method: "POST",
    path: "/BatchGetThreatModelJobs",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchGetThreatModelJobsInput.mapFields(
        pick(["threatModelJobIds", "agentSpaceId"]),
      ),
    },
    input: BatchGetThreatModelJobsInput,
    output: BatchGetThreatModelJobsResponseContent,
    errors: [],
  }) as const;

const batchGetThreatModelsOperation = () =>
  ({
    name: "BatchGetThreatModels",
    method: "POST",
    path: "/BatchGetThreatModels",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchGetThreatModelsInput.mapFields(
        pick(["threatModelIds", "agentSpaceId"]),
      ),
    },
    input: BatchGetThreatModelsInput,
    output: BatchGetThreatModelsResponseContent,
    errors: [],
  }) as const;

const batchGetThreatsOperation = () =>
  ({
    name: "BatchGetThreats",
    method: "POST",
    path: "/BatchGetThreats",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchGetThreatsInput.mapFields(
        pick(["threatIds", "agentSpaceId"]),
      ),
    },
    input: BatchGetThreatsInput,
    output: BatchGetThreatsResponseContent,
    errors: [],
  }) as const;

const batchUpdateSecurityRequirementsOperation = () =>
  ({
    name: "BatchUpdateSecurityRequirements",
    method: "POST",
    path: "/BatchUpdateSecurityRequirements",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchUpdateSecurityRequirementsInput.mapFields(
        pick(["packId", "securityRequirements"]),
      ),
    },
    input: BatchUpdateSecurityRequirementsInput,
    output: BatchUpdateSecurityRequirementsResponseContent,
    errors: [
      securityAgentErrorAccessDeniedException,
      securityAgentErrorConflictException,
      securityAgentErrorInternalServerException,
      securityAgentErrorResourceNotFoundException,
      securityAgentErrorThrottlingException,
      securityAgentErrorValidationException,
    ],
  }) as const;

const createAgentSpaceOperation = () =>
  ({
    name: "CreateAgentSpace",
    method: "POST",
    path: "/CreateAgentSpace",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateAgentSpaceInput.mapFields(
        pick([
          "targetDomainIds",
          "awsResources",
          "codeReviewSettings",
          "name",
          "description",
          "kmsKeyId",
          "tags",
        ]),
      ),
    },
    input: CreateAgentSpaceInput,
    output: CreateAgentSpaceResponseContent,
    errors: [],
  }) as const;

const createApplicationOperation = () =>
  ({
    name: "CreateApplication",
    method: "POST",
    path: "/CreateApplication",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateApplicationRequest.mapFields(
        pick(["defaultKmsKeyId", "roleArn", "idcInstanceArn", "tags"]),
      ),
    },
    input: CreateApplicationRequest,
    output: CreateApplicationResponseContent,
    errors: [],
  }) as const;

const createCodeReviewOperation = () =>
  ({
    name: "CreateCodeReview",
    method: "POST",
    path: "/CreateCodeReview",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateCodeReviewInput.mapFields(
        pick([
          "logConfig",
          "assets",
          "serviceRole",
          "codeRemediationStrategy",
          "reportFilters",
          "reportDestination",
          "agentSpaceId",
          "maxTaskHours",
          "title",
          "validationMode",
        ]),
      ),
    },
    input: CreateCodeReviewInput,
    output: CreateCodeReviewResponseContent,
    errors: [],
  }) as const;

const createIntegrationOperation = () =>
  ({
    name: "CreateIntegration",
    method: "POST",
    path: "/CreateIntegration",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: CreateIntegrationInput.mapFields(
        pick([
          "input",
          "privateConnectionName",
          "integrationDisplayName",
          "provider",
          "kmsKeyId",
          "tags",
        ]),
      ),
    },
    input: CreateIntegrationInput,
    output: CreateIntegrationResponseContent,
    errors: [
      securityAgentErrorAccessDeniedException,
      securityAgentErrorConflictException,
      securityAgentErrorInternalServerException,
      securityAgentErrorResourceNotFoundException,
      securityAgentErrorThrottlingException,
      securityAgentErrorValidationException,
    ],
  }) as const;

const createMembershipOperation = () =>
  ({
    name: "CreateMembership",
    method: "POST",
    path: "/CreateMembership",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateMembershipRequest.mapFields(
        pick([
          "agentSpaceId",
          "membershipId",
          "memberType",
          "applicationId",
          "config",
        ]),
      ),
    },
    input: CreateMembershipRequest,
    output: Empty(200),
    errors: [],
  }) as const;

const createPentestOperation = () =>
  ({
    name: "CreatePentest",
    method: "POST",
    path: "/CreatePentest",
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
          "reportFilters",
          "maxTaskHours",
          "title",
          "assets",
          "vpcConfig",
          "reportDestination",
          "cleanUpStrategy",
          "agentSpaceId",
          "testScope",
          "cicdConfiguration",
          "networkTrafficConfig",
        ]),
      ),
    },
    input: CreatePentestInput,
    output: CreatePentestResponseContent,
    errors: [],
  }) as const;

const createPrivateConnectionOperation = () =>
  ({
    name: "CreatePrivateConnection",
    method: "POST",
    path: "/CreatePrivateConnection",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: CreatePrivateConnectionInput.mapFields(
        pick(["mode", "privateConnectionName", "tags"]),
      ),
    },
    input: CreatePrivateConnectionInput,
    output: CreatePrivateConnectionResponseContent,
    errors: [
      securityAgentErrorAccessDeniedException,
      securityAgentErrorConflictException,
      securityAgentErrorInternalServerException,
      securityAgentErrorResourceNotFoundException,
      securityAgentErrorThrottlingException,
      securityAgentErrorValidationException,
    ],
  }) as const;

const createSecurityRequirementPackOperation = () =>
  ({
    name: "CreateSecurityRequirementPack",
    method: "POST",
    path: "/CreateSecurityRequirementPack",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: CreateSecurityRequirementPackInput.mapFields(
        pick(["name", "description", "kmsKeyId", "status", "tags"]),
      ),
    },
    input: CreateSecurityRequirementPackInput,
    output: CreateSecurityRequirementPackResponseContent,
    errors: [
      securityAgentErrorAccessDeniedException,
      securityAgentErrorConflictException,
      securityAgentErrorInternalServerException,
      securityAgentErrorServiceQuotaExceededException,
      securityAgentErrorThrottlingException,
      securityAgentErrorValidationException,
    ],
  }) as const;

const createTargetDomainOperation = () =>
  ({
    name: "CreateTargetDomain",
    method: "POST",
    path: "/CreateTargetDomain",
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
    errors: [],
  }) as const;

const createThreatOperation = () =>
  ({
    name: "CreateThreat",
    method: "POST",
    path: "/CreateThreat",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateThreatInput.mapFields(
        pick([
          "severity",
          "threatSource",
          "threatJobId",
          "comments",
          "threatAction",
          "evidence",
          "threatImpact",
          "impactedGoal",
          "recommendation",
          "title",
          "stride",
          "impactedAssets",
          "prerequisites",
          "anchor",
          "statement",
          "agentSpaceId",
        ]),
      ),
    },
    input: CreateThreatInput,
    output: CreateThreatResponseContent,
    errors: [],
  }) as const;

const createThreatModelOperation = () =>
  ({
    name: "CreateThreatModel",
    method: "POST",
    path: "/CreateThreatModel",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateThreatModelInput.mapFields(
        pick([
          "logConfig",
          "assets",
          "serviceRole",
          "reportDestination",
          "description",
          "agentSpaceId",
          "scopeDocs",
          "title",
        ]),
      ),
    },
    input: CreateThreatModelInput,
    output: CreateThreatModelResponseContent,
    errors: [],
  }) as const;

const deleteAgentSpaceOperation = () =>
  ({
    name: "DeleteAgentSpace",
    method: "POST",
    path: "/DeleteAgentSpace",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DeleteAgentSpaceInput.mapFields(pick(["agentSpaceId"])),
    },
    input: DeleteAgentSpaceInput,
    output: DeleteAgentSpaceResponseContent,
    errors: [],
  }) as const;

const deleteApplicationOperation = () =>
  ({
    name: "DeleteApplication",
    method: "POST",
    path: "/DeleteApplication",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DeleteApplicationRequest.mapFields(pick(["applicationId"])),
    },
    input: DeleteApplicationRequest,
    output: Empty(200),
    errors: [],
  }) as const;

const deleteArtifactOperation = () =>
  ({
    name: "DeleteArtifact",
    method: "POST",
    path: "/DeleteArtifact",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DeleteArtifactInput.mapFields(
        pick(["agentSpaceId", "artifactId"]),
      ),
    },
    input: DeleteArtifactInput,
    output: Empty(200),
    errors: [
      securityAgentErrorAccessDeniedException,
      securityAgentErrorInternalServerException,
      securityAgentErrorResourceNotFoundException,
      securityAgentErrorThrottlingException,
      securityAgentErrorValidationException,
    ],
  }) as const;

const deleteIntegrationOperation = () =>
  ({
    name: "DeleteIntegration",
    method: "POST",
    path: "/DeleteIntegration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DeleteIntegrationInput.mapFields(pick(["integrationId"])),
    },
    input: DeleteIntegrationInput,
    output: Empty(200),
    errors: [
      securityAgentErrorAccessDeniedException,
      securityAgentErrorConflictException,
      securityAgentErrorInternalServerException,
      securityAgentErrorResourceNotFoundException,
      securityAgentErrorThrottlingException,
      securityAgentErrorValidationException,
    ],
  }) as const;

const deleteMembershipOperation = () =>
  ({
    name: "DeleteMembership",
    method: "POST",
    path: "/DeleteMembership",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DeleteMembershipRequest.mapFields(
        pick(["agentSpaceId", "membershipId", "memberType", "applicationId"]),
      ),
    },
    input: DeleteMembershipRequest,
    output: Empty(200),
    errors: [],
  }) as const;

const deletePrivateConnectionOperation = () =>
  ({
    name: "DeletePrivateConnection",
    method: "POST",
    path: "/DeletePrivateConnection",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DeletePrivateConnectionInput.mapFields(
        pick(["privateConnectionName"]),
      ),
    },
    input: DeletePrivateConnectionInput,
    output: DeletePrivateConnectionResponseContent,
    errors: [
      securityAgentErrorAccessDeniedException,
      securityAgentErrorConflictException,
      securityAgentErrorInternalServerException,
      securityAgentErrorResourceNotFoundException,
      securityAgentErrorThrottlingException,
      securityAgentErrorValidationException,
    ],
  }) as const;

const deleteSecurityRequirementPackOperation = () =>
  ({
    name: "DeleteSecurityRequirementPack",
    method: "POST",
    path: "/DeleteSecurityRequirementPack",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DeleteSecurityRequirementPackInput.mapFields(pick(["packId"])),
    },
    input: DeleteSecurityRequirementPackInput,
    output: Empty(200),
    errors: [
      securityAgentErrorAccessDeniedException,
      securityAgentErrorConflictException,
      securityAgentErrorInternalServerException,
      securityAgentErrorResourceNotFoundException,
      securityAgentErrorThrottlingException,
      securityAgentErrorValidationException,
    ],
  }) as const;

const deleteTargetDomainOperation = () =>
  ({
    name: "DeleteTargetDomain",
    method: "POST",
    path: "/DeleteTargetDomain",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DeleteTargetDomainInput.mapFields(pick(["targetDomainId"])),
    },
    input: DeleteTargetDomainInput,
    output: DeleteTargetDomainResponseContent,
    errors: [],
  }) as const;

const describePrivateConnectionOperation = () =>
  ({
    name: "DescribePrivateConnection",
    method: "POST",
    path: "/DescribePrivateConnection",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DescribePrivateConnectionInput.mapFields(
        pick(["privateConnectionName"]),
      ),
    },
    input: DescribePrivateConnectionInput,
    output: DescribePrivateConnectionResponseContent,
    errors: [
      securityAgentErrorAccessDeniedException,
      securityAgentErrorInternalServerException,
      securityAgentErrorResourceNotFoundException,
      securityAgentErrorThrottlingException,
      securityAgentErrorValidationException,
    ],
  }) as const;

const getApplicationOperation = () =>
  ({
    name: "GetApplication",
    method: "POST",
    path: "/GetApplication",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetApplicationRequest.mapFields(pick(["applicationId"])),
    },
    input: GetApplicationRequest,
    output: GetApplicationResponseContent,
    errors: [],
  }) as const;

const getArtifactOperation = () =>
  ({
    name: "GetArtifact",
    method: "POST",
    path: "/GetArtifact",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetArtifactInput.mapFields(pick(["agentSpaceId", "artifactId"])),
    },
    input: GetArtifactInput,
    output: GetArtifactResponseContent,
    errors: [
      securityAgentErrorAccessDeniedException,
      securityAgentErrorInternalServerException,
      securityAgentErrorResourceNotFoundException,
      securityAgentErrorThrottlingException,
      securityAgentErrorValidationException,
    ],
  }) as const;

const getIntegrationOperation = () =>
  ({
    name: "GetIntegration",
    method: "POST",
    path: "/GetIntegration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetIntegrationInput.mapFields(pick(["integrationId"])),
    },
    input: GetIntegrationInput,
    output: GetIntegrationResponseContent,
    errors: [
      securityAgentErrorAccessDeniedException,
      securityAgentErrorInternalServerException,
      securityAgentErrorResourceNotFoundException,
      securityAgentErrorThrottlingException,
      securityAgentErrorValidationException,
    ],
  }) as const;

const getSecurityRequirementPackOperation = () =>
  ({
    name: "GetSecurityRequirementPack",
    method: "POST",
    path: "/GetSecurityRequirementPack",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetSecurityRequirementPackInput.mapFields(pick(["packId"])),
    },
    input: GetSecurityRequirementPackInput,
    output: GetSecurityRequirementPackResponseContent,
    errors: [
      securityAgentErrorAccessDeniedException,
      securityAgentErrorInternalServerException,
      securityAgentErrorResourceNotFoundException,
      securityAgentErrorThrottlingException,
      securityAgentErrorValidationException,
    ],
  }) as const;

const importSecurityRequirementsOperation = () =>
  ({
    name: "ImportSecurityRequirements",
    method: "POST",
    path: "/ImportSecurityRequirements",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: ImportSecurityRequirementsInput.mapFields(
        pick(["packId", "input"]),
      ),
    },
    input: ImportSecurityRequirementsInput,
    output: ImportSecurityRequirementsResponseContent,
    errors: [
      securityAgentErrorAccessDeniedException,
      securityAgentErrorConflictException,
      securityAgentErrorInternalServerException,
      securityAgentErrorResourceNotFoundException,
      securityAgentErrorServiceQuotaExceededException,
      securityAgentErrorThrottlingException,
      securityAgentErrorValidationException,
    ],
  }) as const;

const initiateProviderRegistrationOperation = () =>
  ({
    name: "InitiateProviderRegistration",
    method: "POST",
    path: "/oauth2/provider/register",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: InitiateProviderRegistrationInput.mapFields(
        pick([
          "clientId",
          "organizationName",
          "provider",
          "clientSecret",
          "targetUrl",
        ]),
      ),
    },
    input: InitiateProviderRegistrationInput,
    output: InitiateProviderRegistrationResponseContent,
    errors: [
      securityAgentErrorAccessDeniedException,
      securityAgentErrorConflictException,
      securityAgentErrorInternalServerException,
      securityAgentErrorResourceNotFoundException,
      securityAgentErrorThrottlingException,
      securityAgentErrorValidationException,
    ],
  }) as const;

const listActorMessagesOperation = () =>
  ({
    name: "ListActorMessages",
    method: "POST",
    path: "/ListActorMessages",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListActorMessagesInput.mapFields(
        pick([
          "maxResults",
          "nextToken",
          "agentSpaceId",
          "pentestId",
          "actorIdentifier",
        ]),
      ),
    },
    input: ListActorMessagesInput,
    output: ListActorMessagesResponseContent,
    errors: [],
  }) as const;

const listAgentSpacesOperation = () =>
  ({
    name: "ListAgentSpaces",
    method: "POST",
    path: "/ListAgentSpaces",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListAgentSpacesInput.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListAgentSpacesInput,
    output: ListAgentSpacesResponseContent,
    errors: [],
  }) as const;

const listApplicationsOperation = () =>
  ({
    name: "ListApplications",
    method: "POST",
    path: "/ListApplications",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListApplicationsRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListApplicationsRequest,
    output: ListApplicationsResponseContent,
    errors: [],
  }) as const;

const listArtifactsOperation = () =>
  ({
    name: "ListArtifacts",
    method: "POST",
    path: "/ListArtifacts",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListArtifactsInput.mapFields(
        pick(["nextToken", "maxResults", "agentSpaceId"]),
      ),
    },
    input: ListArtifactsInput,
    output: ListArtifactsResponseContent,
    errors: [
      securityAgentErrorAccessDeniedException,
      securityAgentErrorInternalServerException,
      securityAgentErrorResourceNotFoundException,
      securityAgentErrorThrottlingException,
      securityAgentErrorValidationException,
    ],
  }) as const;

const listCodeReviewJobTasksOperation = () =>
  ({
    name: "ListCodeReviewJobTasks",
    method: "POST",
    path: "/ListCodeReviewJobTasks",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListCodeReviewJobTasksInput.mapFields(
        pick([
          "codeReviewJobId",
          "stepName",
          "maxResults",
          "nextToken",
          "agentSpaceId",
          "categoryName",
        ]),
      ),
    },
    input: ListCodeReviewJobTasksInput,
    output: ListCodeReviewJobTasksResponseContent,
    errors: [],
  }) as const;

const listCodeReviewJobsForCodeReviewOperation = () =>
  ({
    name: "ListCodeReviewJobsForCodeReview",
    method: "POST",
    path: "/ListCodeReviewJobsForCodeReview",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListCodeReviewJobsForCodeReviewInput.mapFields(
        pick(["codeReviewId", "maxResults", "nextToken", "agentSpaceId"]),
      ),
    },
    input: ListCodeReviewJobsForCodeReviewInput,
    output: ListCodeReviewJobsForCodeReviewResponseContent,
    errors: [],
  }) as const;

const listCodeReviewsOperation = () =>
  ({
    name: "ListCodeReviews",
    method: "POST",
    path: "/ListCodeReviews",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListCodeReviewsInput.mapFields(
        pick(["maxResults", "nextToken", "agentSpaceId"]),
      ),
    },
    input: ListCodeReviewsInput,
    output: ListCodeReviewsResponseContent,
    errors: [],
  }) as const;

const listDiscoveredEndpointsOperation = () =>
  ({
    name: "ListDiscoveredEndpoints",
    method: "POST",
    path: "/ListDiscoveredEndpoints",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListDiscoveredEndpointsInput.mapFields(
        pick([
          "pentestJobId",
          "maxResults",
          "prefix",
          "nextToken",
          "agentSpaceId",
        ]),
      ),
    },
    input: ListDiscoveredEndpointsInput,
    output: ListDiscoveredEndpointsResponseContent,
    errors: [],
  }) as const;

const listFindingsOperation = () =>
  ({
    name: "ListFindings",
    method: "POST",
    path: "/ListFindings",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListFindingsInput.mapFields(
        pick([
          "pentestJobId",
          "riskLevel",
          "codeReviewJobId",
          "riskType",
          "maxResults",
          "nextToken",
          "confidence",
          "name",
          "agentSpaceId",
          "status",
        ]),
      ),
    },
    input: ListFindingsInput,
    output: ListFindingsResponseContent,
    errors: [],
  }) as const;

const listIntegratedResourcesOperation = () =>
  ({
    name: "ListIntegratedResources",
    method: "POST",
    path: "/ListIntegratedResources",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListIntegratedResourcesInput.mapFields(
        pick([
          "nextToken",
          "maxResults",
          "integrationId",
          "agentSpaceId",
          "resourceType",
        ]),
      ),
    },
    input: ListIntegratedResourcesInput,
    output: ListIntegratedResourcesResponseContent,
    errors: [
      securityAgentErrorAccessDeniedException,
      securityAgentErrorInternalServerException,
      securityAgentErrorResourceNotFoundException,
      securityAgentErrorThrottlingException,
      securityAgentErrorValidationException,
    ],
  }) as const;

const listIntegrationsOperation = () =>
  ({
    name: "ListIntegrations",
    method: "POST",
    path: "/ListIntegrations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListIntegrationsInput.mapFields(
        pick(["filter", "nextToken", "maxResults"]),
      ),
    },
    input: ListIntegrationsInput,
    output: ListIntegrationsResponseContent,
    errors: [
      securityAgentErrorAccessDeniedException,
      securityAgentErrorInternalServerException,
      securityAgentErrorResourceNotFoundException,
      securityAgentErrorThrottlingException,
      securityAgentErrorValidationException,
    ],
  }) as const;

const listMembershipsOperation = () =>
  ({
    name: "ListMemberships",
    method: "POST",
    path: "/ListMemberships",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListMembershipsRequest.mapFields(
        pick([
          "maxResults",
          "nextToken",
          "agentSpaceId",
          "memberType",
          "applicationId",
        ]),
      ),
    },
    input: ListMembershipsRequest,
    output: ListMembershipsResponseContent,
    errors: [],
  }) as const;

const listPentestJobTasksOperation = () =>
  ({
    name: "ListPentestJobTasks",
    method: "POST",
    path: "/ListPentestJobTasks",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListPentestJobTasksInput.mapFields(
        pick([
          "pentestJobId",
          "stepName",
          "maxResults",
          "nextToken",
          "agentSpaceId",
          "categoryName",
        ]),
      ),
    },
    input: ListPentestJobTasksInput,
    output: ListPentestJobTasksResponseContent,
    errors: [],
  }) as const;

const listPentestJobsForPentestOperation = () =>
  ({
    name: "ListPentestJobsForPentest",
    method: "POST",
    path: "/ListPentestJobsForPentest",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListPentestJobsForPentestInput.mapFields(
        pick([
          "maxResults",
          "nextToken",
          "pentestId",
          "agentSpaceId",
          "jobType",
        ]),
      ),
    },
    input: ListPentestJobsForPentestInput,
    output: ListPentestJobsForPentestResponseContent,
    errors: [],
  }) as const;

const listPentestsOperation = () =>
  ({
    name: "ListPentests",
    method: "POST",
    path: "/ListPentests",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListPentestsInput.mapFields(
        pick(["maxResults", "nextToken", "agentSpaceId"]),
      ),
    },
    input: ListPentestsInput,
    output: ListPentestsResponseContent,
    errors: [],
  }) as const;

const listPrivateConnectionsOperation = () =>
  ({
    name: "ListPrivateConnections",
    method: "POST",
    path: "/ListPrivateConnections",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListPrivateConnectionsInput.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListPrivateConnectionsInput,
    output: ListPrivateConnectionsResponseContent,
    errors: [
      securityAgentErrorAccessDeniedException,
      securityAgentErrorInternalServerException,
      securityAgentErrorThrottlingException,
      securityAgentErrorValidationException,
    ],
  }) as const;

const listSecurityRequirementPacksOperation = () =>
  ({
    name: "ListSecurityRequirementPacks",
    method: "POST",
    path: "/ListSecurityRequirementPacks",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListSecurityRequirementPacksInput.mapFields(
        pick(["filter", "nextToken", "maxResults"]),
      ),
    },
    input: ListSecurityRequirementPacksInput,
    output: ListSecurityRequirementPacksResponseContent,
    errors: [
      securityAgentErrorAccessDeniedException,
      securityAgentErrorInternalServerException,
      securityAgentErrorThrottlingException,
      securityAgentErrorValidationException,
    ],
  }) as const;

const listSecurityRequirementsOperation = () =>
  ({
    name: "ListSecurityRequirements",
    method: "POST",
    path: "/ListSecurityRequirements",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListSecurityRequirementsInput.mapFields(
        pick(["packId", "nextToken", "maxResults"]),
      ),
    },
    input: ListSecurityRequirementsInput,
    output: ListSecurityRequirementsResponseContent,
    errors: [
      securityAgentErrorAccessDeniedException,
      securityAgentErrorInternalServerException,
      securityAgentErrorResourceNotFoundException,
      securityAgentErrorThrottlingException,
      securityAgentErrorValidationException,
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
    errors: [],
  }) as const;

const listTargetDomainsOperation = () =>
  ({
    name: "ListTargetDomains",
    method: "POST",
    path: "/ListTargetDomains",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListTargetDomainsInput.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListTargetDomainsInput,
    output: ListTargetDomainsResponseContent,
    errors: [],
  }) as const;

const listThreatModelJobTasksOperation = () =>
  ({
    name: "ListThreatModelJobTasks",
    method: "POST",
    path: "/ListThreatModelJobTasks",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListThreatModelJobTasksInput.mapFields(
        pick(["maxResults", "nextToken", "threatModelJobId", "agentSpaceId"]),
      ),
    },
    input: ListThreatModelJobTasksInput,
    output: ListThreatModelJobTasksResponseContent,
    errors: [],
  }) as const;

const listThreatModelJobsOperation = () =>
  ({
    name: "ListThreatModelJobs",
    method: "POST",
    path: "/ListThreatModelJobs",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListThreatModelJobsInput.mapFields(
        pick(["maxResults", "threatModelId", "nextToken", "agentSpaceId"]),
      ),
    },
    input: ListThreatModelJobsInput,
    output: ListThreatModelJobsResponseContent,
    errors: [],
  }) as const;

const listThreatModelsOperation = () =>
  ({
    name: "ListThreatModels",
    method: "POST",
    path: "/ListThreatModels",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListThreatModelsInput.mapFields(
        pick(["maxResults", "nextToken", "agentSpaceId"]),
      ),
    },
    input: ListThreatModelsInput,
    output: ListThreatModelsResponseContent,
    errors: [],
  }) as const;

const listThreatsOperation = () =>
  ({
    name: "ListThreats",
    method: "POST",
    path: "/ListThreats",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListThreatsInput.mapFields(
        pick(["threatJobId", "nextToken", "maxResults", "agentSpaceId"]),
      ),
    },
    input: ListThreatsInput,
    output: ListThreatsResponseContent,
    errors: [],
  }) as const;

const resumePentestJobOperation = () =>
  ({
    name: "ResumePentestJob",
    method: "POST",
    path: "/ResumePentestJob",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ResumePentestJobInput.mapFields(
        pick([
          "actors",
          "pentestJobId",
          "copyConfigFromPentest",
          "vpcConfig",
          "agentSpaceId",
          "maxTaskHours",
          "networkTrafficConfig",
        ]),
      ),
    },
    input: ResumePentestJobInput,
    output: ResumePentestJobResponseContent,
    errors: [],
  }) as const;

const startCodeRemediationOperation = () =>
  ({
    name: "StartCodeRemediation",
    method: "POST",
    path: "/StartCodeRemediation",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: StartCodeRemediationInput.mapFields(
        pick(["findingIds", "pentestJobId", "codeReviewJobId", "agentSpaceId"]),
      ),
    },
    input: StartCodeRemediationInput,
    output: Empty(200),
    errors: [],
  }) as const;

const startCodeReviewJobOperation = () =>
  ({
    name: "StartCodeReviewJob",
    method: "POST",
    path: "/StartCodeReviewJob",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: StartCodeReviewJobInput.mapFields(
        pick(["codeReviewId", "agentSpaceId", "diffSource"]),
      ),
    },
    input: StartCodeReviewJobInput,
    output: StartCodeReviewJobResponseContent,
    errors: [],
  }) as const;

const startPentestJobOperation = () =>
  ({
    name: "StartPentestJob",
    method: "POST",
    path: "/StartPentestJob",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: StartPentestJobInput.mapFields(
        pick([
          "selectedFindingIds",
          "agentSpaceId",
          "pentestId",
          "jobType",
          "scopeChanges",
        ]),
      ),
    },
    input: StartPentestJobInput,
    output: StartPentestJobResponseContent,
    errors: [],
  }) as const;

const startThreatModelJobOperation = () =>
  ({
    name: "StartThreatModelJob",
    method: "POST",
    path: "/StartThreatModelJob",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: StartThreatModelJobInput.mapFields(
        pick(["threatModelId", "agentSpaceId"]),
      ),
    },
    input: StartThreatModelJobInput,
    output: StartThreatModelJobResponseContent,
    errors: [],
  }) as const;

const stopCodeReviewJobOperation = () =>
  ({
    name: "StopCodeReviewJob",
    method: "POST",
    path: "/StopCodeReviewJob",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: StopCodeReviewJobInput.mapFields(
        pick(["codeReviewJobId", "agentSpaceId"]),
      ),
    },
    input: StopCodeReviewJobInput,
    output: Empty(200),
    errors: [],
  }) as const;

const stopPentestJobOperation = () =>
  ({
    name: "StopPentestJob",
    method: "POST",
    path: "/StopPentestJob",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: StopPentestJobInput.mapFields(
        pick(["pentestJobId", "agentSpaceId", "pause"]),
      ),
    },
    input: StopPentestJobInput,
    output: Empty(200),
    errors: [],
  }) as const;

const stopThreatModelJobOperation = () =>
  ({
    name: "StopThreatModelJob",
    method: "POST",
    path: "/StopThreatModelJob",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: StopThreatModelJobInput.mapFields(
        pick(["threatModelJobId", "agentSpaceId"]),
      ),
    },
    input: StopThreatModelJobInput,
    output: Empty(200),
    errors: [],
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
    errors: [],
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
    errors: [],
  }) as const;

const updateAgentSpaceOperation = () =>
  ({
    name: "UpdateAgentSpace",
    method: "POST",
    path: "/UpdateAgentSpace",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateAgentSpaceInput.mapFields(
        pick([
          "targetDomainIds",
          "awsResources",
          "codeReviewSettings",
          "name",
          "description",
          "agentSpaceId",
        ]),
      ),
    },
    input: UpdateAgentSpaceInput,
    output: UpdateAgentSpaceResponseContent,
    errors: [],
  }) as const;

const updateApplicationOperation = () =>
  ({
    name: "UpdateApplication",
    method: "POST",
    path: "/UpdateApplication",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateApplicationRequest.mapFields(
        pick(["defaultKmsKeyId", "roleArn", "applicationId"]),
      ),
    },
    input: UpdateApplicationRequest,
    output: UpdateApplicationResponseContent,
    errors: [],
  }) as const;

const updateCodeReviewOperation = () =>
  ({
    name: "UpdateCodeReview",
    method: "POST",
    path: "/UpdateCodeReview",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateCodeReviewInput.mapFields(
        pick([
          "logConfig",
          "assets",
          "codeReviewId",
          "serviceRole",
          "codeRemediationStrategy",
          "reportFilters",
          "reportDestination",
          "agentSpaceId",
          "maxTaskHours",
          "title",
          "validationMode",
        ]),
      ),
    },
    input: UpdateCodeReviewInput,
    output: UpdateCodeReviewResponseContent,
    errors: [],
  }) as const;

const updateFindingOperation = () =>
  ({
    name: "UpdateFinding",
    method: "POST",
    path: "/UpdateFinding",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateFindingInput.mapFields(
        pick([
          "riskLevel",
          "riskType",
          "reasoning",
          "customerNote",
          "findingId",
          "name",
          "description",
          "agentSpaceId",
          "riskScore",
          "attackScript",
          "status",
        ]),
      ),
    },
    input: UpdateFindingInput,
    output: Empty(200),
    errors: [],
  }) as const;

const updateIntegratedResourcesOperation = () =>
  ({
    name: "UpdateIntegratedResources",
    method: "POST",
    path: "/UpdateIntegratedResources",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateIntegratedResourcesInput.mapFields(
        pick(["integrationId", "agentSpaceId", "items"]),
      ),
    },
    input: UpdateIntegratedResourcesInput,
    output: Empty(200),
    errors: [
      securityAgentErrorAccessDeniedException,
      securityAgentErrorConflictException,
      securityAgentErrorInternalServerException,
      securityAgentErrorResourceNotFoundException,
      securityAgentErrorThrottlingException,
      securityAgentErrorValidationException,
    ],
  }) as const;

const updateIntegrationOperation = () =>
  ({
    name: "UpdateIntegration",
    method: "POST",
    path: "/UpdateIntegration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateIntegrationInput.mapFields(
        pick(["webhookAction", "integrationId"]),
      ),
    },
    input: UpdateIntegrationInput,
    output: UpdateIntegrationResponseContent,
    errors: [
      securityAgentErrorAccessDeniedException,
      securityAgentErrorConflictException,
      securityAgentErrorInternalServerException,
      securityAgentErrorResourceNotFoundException,
      securityAgentErrorThrottlingException,
      securityAgentErrorValidationException,
    ],
  }) as const;

const updatePentestOperation = () =>
  ({
    name: "UpdatePentest",
    method: "POST",
    path: "/UpdatePentest",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdatePentestInput.mapFields(
        pick([
          "logConfig",
          "excludeRiskTypes",
          "serviceRole",
          "codeRemediationStrategy",
          "disableManagedSkills",
          "reportFilters",
          "pentestId",
          "maxTaskHours",
          "title",
          "assets",
          "vpcConfig",
          "reportDestination",
          "cleanUpStrategy",
          "agentSpaceId",
          "testScope",
          "cicdConfiguration",
          "networkTrafficConfig",
        ]),
      ),
    },
    input: UpdatePentestInput,
    output: UpdatePentestResponseContent,
    errors: [],
  }) as const;

const updatePrivateConnectionCertificateOperation = () =>
  ({
    name: "UpdatePrivateConnectionCertificate",
    method: "POST",
    path: "/UpdatePrivateConnectionCertificate",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdatePrivateConnectionCertificateInput.mapFields(
        pick(["privateConnectionName", "certificate"]),
      ),
    },
    input: UpdatePrivateConnectionCertificateInput,
    output: UpdatePrivateConnectionCertificateResponseContent,
    errors: [
      securityAgentErrorAccessDeniedException,
      securityAgentErrorConflictException,
      securityAgentErrorInternalServerException,
      securityAgentErrorResourceNotFoundException,
      securityAgentErrorThrottlingException,
      securityAgentErrorValidationException,
    ],
  }) as const;

const updateSecurityRequirementPackOperation = () =>
  ({
    name: "UpdateSecurityRequirementPack",
    method: "POST",
    path: "/UpdateSecurityRequirementPack",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateSecurityRequirementPackInput.mapFields(
        pick(["packId", "name", "description", "status"]),
      ),
    },
    input: UpdateSecurityRequirementPackInput,
    output: UpdateSecurityRequirementPackResponseContent,
    errors: [
      securityAgentErrorAccessDeniedException,
      securityAgentErrorConflictException,
      securityAgentErrorInternalServerException,
      securityAgentErrorResourceNotFoundException,
      securityAgentErrorThrottlingException,
      securityAgentErrorValidationException,
    ],
  }) as const;

const updateTargetDomainOperation = () =>
  ({
    name: "UpdateTargetDomain",
    method: "POST",
    path: "/UpdateTargetDomain",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateTargetDomainInput.mapFields(
        pick(["targetDomainId", "verificationMethod"]),
      ),
    },
    input: UpdateTargetDomainInput,
    output: UpdateTargetDomainResponseContent,
    errors: [],
  }) as const;

const updateThreatOperation = () =>
  ({
    name: "UpdateThreat",
    method: "POST",
    path: "/UpdateThreat",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateThreatInput.mapFields(
        pick([
          "threatId",
          "severity",
          "threatSource",
          "comments",
          "threatAction",
          "evidence",
          "threatImpact",
          "impactedGoal",
          "recommendation",
          "title",
          "impactedAssets",
          "prerequisites",
          "anchor",
          "statement",
          "agentSpaceId",
          "status",
        ]),
      ),
    },
    input: UpdateThreatInput,
    output: UpdateThreatResponseContent,
    errors: [],
  }) as const;

const updateThreatModelOperation = () =>
  ({
    name: "UpdateThreatModel",
    method: "POST",
    path: "/UpdateThreatModel",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateThreatModelInput.mapFields(
        pick([
          "logConfig",
          "assets",
          "serviceRole",
          "threatModelId",
          "reportDestination",
          "description",
          "agentSpaceId",
          "scopeDocs",
          "title",
        ]),
      ),
    },
    input: UpdateThreatModelInput,
    output: UpdateThreatModelResponseContent,
    errors: [],
  }) as const;

const verifyTargetDomainOperation = () =>
  ({
    name: "VerifyTargetDomain",
    method: "POST",
    path: "/VerifyTargetDomain",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: VerifyTargetDomainInput.mapFields(pick(["targetDomainId"])),
    },
    input: VerifyTargetDomainInput,
    output: VerifyTargetDomainResponseContent,
    errors: [],
  }) as const;

/** Uploads an artifact to an agent space. Artifacts provide additional context for security testing, such as architecture diagrams, API specifications, or configuration files. */
export const makeAddArtifact = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(addArtifactOperation()),
  );

/** Batch creates security requirements in a customer managed pack. */
export const makeBatchCreateSecurityRequirements = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(
      batchCreateSecurityRequirementsOperation(),
    ),
  );

/** Deletes one or more code reviews from an agent space. */
export const makeBatchDeleteCodeReviews = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(batchDeleteCodeReviewsOperation()),
  );

/** Deletes one or more pentests from an agent space. */
export const makeBatchDeletePentests = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(batchDeletePentestsOperation()),
  );

/** Batch deletes security requirements from a customer managed pack. */
export const makeBatchDeleteSecurityRequirements = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(
      batchDeleteSecurityRequirementsOperation(),
    ),
  );

/** Deletes one or more threat models from an agent space. */
export const makeBatchDeleteThreatModels = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(batchDeleteThreatModelsOperation()),
  );

/** Disassociates a batch of findings from their linked issues. */
export const makeBatchDisassociateFindingIssue = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(
      batchDisassociateFindingIssueOperation(),
    ),
  );

/** Exports a batch of findings to the connected issue tracker as issues. */
export const makeBatchExportFindings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(batchExportFindingsOperation()),
  );

/** Retrieves information about one or more agent spaces. */
export const makeBatchGetAgentSpaces = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(batchGetAgentSpacesOperation()),
  );

/** Retrieves metadata for one or more artifacts in an agent space. */
export const makeBatchGetArtifactMetadata = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(
      batchGetArtifactMetadataOperation(),
    ),
  );

/** Retrieves information about one or more tasks within a code review job. */
export const makeBatchGetCodeReviewJobTasks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(
      batchGetCodeReviewJobTasksOperation(),
    ),
  );

/** Retrieves information about one or more code review jobs in an agent space. */
export const makeBatchGetCodeReviewJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(batchGetCodeReviewJobsOperation()),
  );

/** Retrieves information about one or more code reviews in an agent space. */
export const makeBatchGetCodeReviews = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(batchGetCodeReviewsOperation()),
  );

/** Retrieves information about one or more security findings in an agent space. */
export const makeBatchGetFindings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(batchGetFindingsOperation()),
  );

/** Retrieves information about one or more tasks within a pentest job. */
export const makeBatchGetPentestJobTasks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(batchGetPentestJobTasksOperation()),
  );

/** Retrieves information about one or more pentest jobs in an agent space. */
export const makeBatchGetPentestJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(batchGetPentestJobsOperation()),
  );

/** Retrieves information about one or more pentests in an agent space. */
export const makeBatchGetPentests = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(batchGetPentestsOperation()),
  );

/** Batch retrieves security requirements from a pack. */
export const makeBatchGetSecurityRequirements = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(
      batchGetSecurityRequirementsOperation(),
    ),
  );

/** Retrieves information about one or more target domains. */
export const makeBatchGetTargetDomains = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(batchGetTargetDomainsOperation()),
  );

/** Retrieves information about one or more tasks within a threat model job. */
export const makeBatchGetThreatModelJobTasks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(
      batchGetThreatModelJobTasksOperation(),
    ),
  );

/** Retrieves information about one or more threat model jobs in an agent space. */
export const makeBatchGetThreatModelJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(batchGetThreatModelJobsOperation()),
  );

/** Retrieves information about one or more threat models in an agent space. */
export const makeBatchGetThreatModels = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(batchGetThreatModelsOperation()),
  );

/** Retrieves information about one or more threats. */
export const makeBatchGetThreats = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(batchGetThreatsOperation()),
  );

/** Batch updates security requirements within a customer managed pack. */
export const makeBatchUpdateSecurityRequirements = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(
      batchUpdateSecurityRequirementsOperation(),
    ),
  );

/** Creates a new agent space. An agent space is a dedicated workspace for securing a specific application. */
export const makeCreateAgentSpace = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(createAgentSpaceOperation()),
  );

/** Creates a new application. An application is the top-level organizational unit that supports IAM Identity Center integration. */
export const makeCreateApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(createApplicationOperation()),
  );

/** Creates a new code review configuration in an agent space. A code review defines the parameters for automated security-focused code analysis. */
export const makeCreateCodeReview = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(createCodeReviewOperation()),
  );

/** Creates a new integration with a third-party provider, such as GitHub, for code review and remediation. */
export const makeCreateIntegration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(createIntegrationOperation()),
  );

/** Creates a new membership, granting a user or group access to an agent space within an application. Success means AWS accepted the request. */
export const makeCreateMembership = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(createMembershipOperation()),
  );

/** Creates a new pentest configuration in an agent space. A pentest defines the security test parameters, including target assets, risk type exclusions, and logging configuration. */
export const makeCreatePentest = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(createPentestOperation()),
  );

/** Creates a private connection for reaching a self-hosted provider instance over private networking using Amazon VPC Lattice. */
export const makeCreatePrivateConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(createPrivateConnectionOperation()),
  );

/** Creates a customer managed security requirement pack. */
export const makeCreateSecurityRequirementPack = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(
      createSecurityRequirementPackOperation(),
    ),
  );

/** Creates a new target domain for penetration testing. A target domain is a web domain that must be registered and verified before it can be tested. */
export const makeCreateTargetDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(createTargetDomainOperation()),
  );

/** Creates a new threat under a threat model job. */
export const makeCreateThreat = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(createThreatOperation()),
  );

/** Creates a new threat model configuration in an agent space. A threat model defines the parameters for automated threat analysis. */
export const makeCreateThreatModel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(createThreatModelOperation()),
  );

/** Deletes an agent space and all of its associated resources, including pentests, findings, and artifacts. */
export const makeDeleteAgentSpace = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(deleteAgentSpaceOperation()),
  );

/** Deletes an application and its associated configuration, including IAM Identity Center settings. Success means AWS accepted the request. */
export const makeDeleteApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(deleteApplicationOperation()),
  );

/** Deletes an artifact from an agent space. Success means AWS accepted the request. */
export const makeDeleteArtifact = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(deleteArtifactOperation()),
  );

/** Deletes an integration with a third-party provider. Success means AWS accepted the request. */
export const makeDeleteIntegration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(deleteIntegrationOperation()),
  );

/** Deletes a membership, revoking a user's or group's access to an agent space. Success means AWS accepted the request. */
export const makeDeleteMembership = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(deleteMembershipOperation()),
  );

/** Deletes a private connection. */
export const makeDeletePrivateConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(deletePrivateConnectionOperation()),
  );

/** Deletes a customer managed security requirement pack and all its associated security requirements. Success means AWS accepted the request. */
export const makeDeleteSecurityRequirementPack = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(
      deleteSecurityRequirementPackOperation(),
    ),
  );

/** Deletes a target domain registration. After deletion, the domain can no longer be used for penetration testing. */
export const makeDeleteTargetDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(deleteTargetDomainOperation()),
  );

/** Retrieves the details of a private connection. */
export const makeDescribePrivateConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(
      describePrivateConnectionOperation(),
    ),
  );

/** Retrieves information about an application. */
export const makeGetApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(getApplicationOperation()),
  );

/** Retrieves an artifact from an agent space. */
export const makeGetArtifact = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(getArtifactOperation()),
  );

/** Retrieves information about an integration. */
export const makeGetIntegration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(getIntegrationOperation()),
  );

/** Retrieves information about a security requirement pack. */
export const makeGetSecurityRequirementPack = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(
      getSecurityRequirementPackOperation(),
    ),
  );

/** Imports security requirements from uploaded documents into a customer managed security requirement pack. The import process asynchronously extracts and generates structured security requirements from the provided source files. */
export const makeImportSecurityRequirements = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(
      importSecurityRequirementsOperation(),
    ),
  );

/** Initiates the OAuth registration flow with a third-party provider. Returns a redirect URL and CSRF state token for completing the authorization. */
export const makeInitiateProviderRegistration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(
      initiateProviderRegistrationOperation(),
    ),
  );

/** Returns a paginated list of the email MFA messages received for an actor at its server-generated email address, most recent first. This call returns one page. Use listActorMessagesPages to read subsequent pages. */
export const makeListActorMessages = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(listActorMessagesOperation()),
  );

/** Returns a paginated list of agent space summaries in your account. This call returns one page. Use listAgentSpacesPages to read subsequent pages. */
export const makeListAgentSpaces = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(listAgentSpacesOperation()),
  );

/** Returns a paginated list of application summaries in your account. This call returns one page. Use listApplicationsPages to read subsequent pages. */
export const makeListApplications = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(listApplicationsOperation()),
  );

/** Returns a paginated list of artifact summaries for the specified agent space. This call returns one page. Use listArtifactsPages to read subsequent pages. */
export const makeListArtifacts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(listArtifactsOperation()),
  );

/** Returns a paginated list of task summaries for the specified code review job, optionally filtered by step name or category. This call returns one page. Use listCodeReviewJobTasksPages to read subsequent pages. */
export const makeListCodeReviewJobTasks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(listCodeReviewJobTasksOperation()),
  );

/** Returns a paginated list of code review job summaries for the specified code review configuration. This call returns one page. Use listCodeReviewJobsForCodeReviewPages to read subsequent pages. */
export const makeListCodeReviewJobsForCodeReview = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(
      listCodeReviewJobsForCodeReviewOperation(),
    ),
  );

/** Returns a paginated list of code review summaries for the specified agent space. This call returns one page. Use listCodeReviewsPages to read subsequent pages. */
export const makeListCodeReviews = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(listCodeReviewsOperation()),
  );

/** Returns a paginated list of endpoints discovered during a pentest job execution. This call returns one page. Use listDiscoveredEndpointsPages to read subsequent pages. */
export const makeListDiscoveredEndpoints = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(listDiscoveredEndpointsOperation()),
  );

/** Lists the security findings for a pentest job. This call returns one page. Use listFindingsPages to read subsequent pages. */
export const makeListFindings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(listFindingsOperation()),
  );

/** Lists the integrated resources for an agent space, optionally filtered by integration or resource type. This call returns one page. Use listIntegratedResourcesPages to read subsequent pages. */
export const makeListIntegratedResources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(listIntegratedResourcesOperation()),
  );

/** Lists the integrations in your account, optionally filtered by provider or provider type. This call returns one page. Use listIntegrationsPages to read subsequent pages. */
export const makeListIntegrations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(listIntegrationsOperation()),
  );

/** Returns a paginated list of membership summaries for the specified agent space within an application. This call returns one page. Use listMembershipsPages to read subsequent pages. */
export const makeListMemberships = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(listMembershipsOperation()),
  );

/** Returns a paginated list of task summaries for the specified pentest job, optionally filtered by step name or category. This call returns one page. Use listPentestJobTasksPages to read subsequent pages. */
export const makeListPentestJobTasks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(listPentestJobTasksOperation()),
  );

/** Returns a paginated list of pentest job summaries for the specified pentest configuration. This call returns one page. Use listPentestJobsForPentestPages to read subsequent pages. */
export const makeListPentestJobsForPentest = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(
      listPentestJobsForPentestOperation(),
    ),
  );

/** Returns a paginated list of pentest summaries for the specified agent space. This call returns one page. Use listPentestsPages to read subsequent pages. */
export const makeListPentests = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(listPentestsOperation()),
  );

/** Lists the private connections in your account. This call returns one page. Use listPrivateConnectionsPages to read subsequent pages. */
export const makeListPrivateConnections = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(listPrivateConnectionsOperation()),
  );

/** Lists all security requirement packs in the caller's account. This call returns one page. Use listSecurityRequirementPacksPages to read subsequent pages. */
export const makeListSecurityRequirementPacks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(
      listSecurityRequirementPacksOperation(),
    ),
  );

/** Lists security requirements within a pack. This call returns one page. Use listSecurityRequirementsPages to read subsequent pages. */
export const makeListSecurityRequirements = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(
      listSecurityRequirementsOperation(),
    ),
  );

/** Returns the tags associated with the specified resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(listTagsForResourceOperation()),
  );

/** Returns a paginated list of target domain summaries in your account. This call returns one page. Use listTargetDomainsPages to read subsequent pages. */
export const makeListTargetDomains = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(listTargetDomainsOperation()),
  );

/** Returns a paginated list of task summaries for the specified threat model job. This call returns one page. Use listThreatModelJobTasksPages to read subsequent pages. */
export const makeListThreatModelJobTasks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(listThreatModelJobTasksOperation()),
  );

/** Returns a paginated list of threat model job summaries for the specified threat model. This call returns one page. Use listThreatModelJobsPages to read subsequent pages. */
export const makeListThreatModelJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(listThreatModelJobsOperation()),
  );

/** Returns a paginated list of threat model summaries for the specified agent space. This call returns one page. Use listThreatModelsPages to read subsequent pages. */
export const makeListThreatModels = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(listThreatModelsOperation()),
  );

/** Returns a paginated list of threats for a threat model job. This call returns one page. Use listThreatsPages to read subsequent pages. */
export const makeListThreats = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(listThreatsOperation()),
  );

/** Resumes a stopped or paused pentest job from its last saved checkpoint. The job keeps its pentest job identifier and continues as a new version, keeping the findings and progress from earlier runs. You can resume a job within 7 days of when it was created. */
export const makeResumePentestJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(resumePentestJobOperation()),
  );

/** Initiates code remediation for one or more security findings. This creates pull requests in integrated repositories to fix the identified vulnerabilities. Success means AWS accepted the request. */
export const makeStartCodeRemediation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(startCodeRemediationOperation()),
  );

/** Starts a new code review job for a code review configuration. The job executes the security-focused code analysis defined in the code review. */
export const makeStartCodeReviewJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(startCodeReviewJobOperation()),
  );

/** Starts a new pentest job for a pentest configuration. The job executes the security tests defined in the pentest. */
export const makeStartPentestJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(startPentestJobOperation()),
  );

/** Starts a new threat model job for a threat model configuration. */
export const makeStartThreatModelJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(startThreatModelJobOperation()),
  );

/** Stops a running code review job. The job transitions to a stopping state and then to stopped after cleanup completes. Success means AWS accepted the request. */
export const makeStopCodeReviewJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(stopCodeReviewJobOperation()),
  );

/** Stops a running pentest job. The job transitions to a stopping state and then to stopped after cleanup completes. Success means AWS accepted the request. */
export const makeStopPentestJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(stopPentestJobOperation()),
  );

/** Stops a running threat model job. Success means AWS accepted the request. */
export const makeStopThreatModelJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(stopThreatModelJobOperation()),
  );

/** Adds tags to a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(tagResourceOperation()),
  );

/** Removes tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(untagResourceOperation()),
  );

/** Updates the configuration of an existing agent space, including its name, description, AWS resources, target domains, and code review settings. */
export const makeUpdateAgentSpace = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(updateAgentSpaceOperation()),
  );

/** Updates the configuration of an existing application, including the IAM role and default KMS key. */
export const makeUpdateApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(updateApplicationOperation()),
  );

/** Updates an existing code review configuration. */
export const makeUpdateCodeReview = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(updateCodeReviewOperation()),
  );

/** Updates the status or risk level of a security finding. Success means AWS accepted the request. */
export const makeUpdateFinding = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(updateFindingOperation()),
  );

/** Updates the integrated resources for an agent space, including their capabilities. Success means AWS accepted the request. */
export const makeUpdateIntegratedResources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(
      updateIntegratedResourcesOperation(),
    ),
  );

/** Creates an integration's webhook, or rotates the HMAC signing secret of an existing one. The secret is returned only once, in this response, and cannot be retrieved again. */
export const makeUpdateIntegration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(updateIntegrationOperation()),
  );

/** Updates an existing pentest configuration. */
export const makeUpdatePentest = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(updatePentestOperation()),
  );

/** Updates the certificate associated with a private connection. Certificates can be added or replaced but not removed. */
export const makeUpdatePrivateConnectionCertificate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(
      updatePrivateConnectionCertificateOperation(),
    ),
  );

/** Updates a security requirement pack. For customer managed packs, both metadata and status can be updated. For AWS managed packs, only status can be updated. */
export const makeUpdateSecurityRequirementPack = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(
      updateSecurityRequirementPackOperation(),
    ),
  );

/** Updates the verification method for a target domain. */
export const makeUpdateTargetDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(updateTargetDomainOperation()),
  );

/** Updates a threat. */
export const makeUpdateThreat = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(updateThreatOperation()),
  );

/** Updates an existing threat model configuration. */
export const makeUpdateThreatModel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(updateThreatModelOperation()),
  );

/** Initiates verification of a target domain. This checks whether the domain ownership verification token has been properly configured. */
export const makeVerifyTargetDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(verifyTargetDomainOperation()),
  );

/** The makeSecurityAgentClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSecurityAgentClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(securityAgentService);
  const bindOperationPages = aws.bindOperationPages(securityAgentService);
  const listActorMessagesOperationDefinition = listActorMessagesOperation();
  const listAgentSpacesOperationDefinition = listAgentSpacesOperation();
  const listApplicationsOperationDefinition = listApplicationsOperation();
  const listArtifactsOperationDefinition = listArtifactsOperation();
  const listCodeReviewJobTasksOperationDefinition =
    listCodeReviewJobTasksOperation();
  const listCodeReviewJobsForCodeReviewOperationDefinition =
    listCodeReviewJobsForCodeReviewOperation();
  const listCodeReviewsOperationDefinition = listCodeReviewsOperation();
  const listDiscoveredEndpointsOperationDefinition =
    listDiscoveredEndpointsOperation();
  const listFindingsOperationDefinition = listFindingsOperation();
  const listIntegratedResourcesOperationDefinition =
    listIntegratedResourcesOperation();
  const listIntegrationsOperationDefinition = listIntegrationsOperation();
  const listMembershipsOperationDefinition = listMembershipsOperation();
  const listPentestJobTasksOperationDefinition = listPentestJobTasksOperation();
  const listPentestJobsForPentestOperationDefinition =
    listPentestJobsForPentestOperation();
  const listPentestsOperationDefinition = listPentestsOperation();
  const listPrivateConnectionsOperationDefinition =
    listPrivateConnectionsOperation();
  const listSecurityRequirementPacksOperationDefinition =
    listSecurityRequirementPacksOperation();
  const listSecurityRequirementsOperationDefinition =
    listSecurityRequirementsOperation();
  const listTargetDomainsOperationDefinition = listTargetDomainsOperation();
  const listThreatModelJobTasksOperationDefinition =
    listThreatModelJobTasksOperation();
  const listThreatModelJobsOperationDefinition = listThreatModelJobsOperation();
  const listThreatModelsOperationDefinition = listThreatModelsOperation();
  const listThreatsOperationDefinition = listThreatsOperation();
  return {
    /** Uploads an artifact to an agent space. Artifacts provide additional context for security testing, such as architecture diagrams, API specifications, or configuration files. */
    addArtifact: bindOperation(addArtifactOperation()),
    /** Batch creates security requirements in a customer managed pack. */
    batchCreateSecurityRequirements: bindOperation(
      batchCreateSecurityRequirementsOperation(),
    ),
    /** Deletes one or more code reviews from an agent space. */
    batchDeleteCodeReviews: bindOperation(batchDeleteCodeReviewsOperation()),
    /** Deletes one or more pentests from an agent space. */
    batchDeletePentests: bindOperation(batchDeletePentestsOperation()),
    /** Batch deletes security requirements from a customer managed pack. */
    batchDeleteSecurityRequirements: bindOperation(
      batchDeleteSecurityRequirementsOperation(),
    ),
    /** Deletes one or more threat models from an agent space. */
    batchDeleteThreatModels: bindOperation(batchDeleteThreatModelsOperation()),
    /** Disassociates a batch of findings from their linked issues. */
    batchDisassociateFindingIssue: bindOperation(
      batchDisassociateFindingIssueOperation(),
    ),
    /** Exports a batch of findings to the connected issue tracker as issues. */
    batchExportFindings: bindOperation(batchExportFindingsOperation()),
    /** Retrieves information about one or more agent spaces. */
    batchGetAgentSpaces: bindOperation(batchGetAgentSpacesOperation()),
    /** Retrieves metadata for one or more artifacts in an agent space. */
    batchGetArtifactMetadata: bindOperation(
      batchGetArtifactMetadataOperation(),
    ),
    /** Retrieves information about one or more tasks within a code review job. */
    batchGetCodeReviewJobTasks: bindOperation(
      batchGetCodeReviewJobTasksOperation(),
    ),
    /** Retrieves information about one or more code review jobs in an agent space. */
    batchGetCodeReviewJobs: bindOperation(batchGetCodeReviewJobsOperation()),
    /** Retrieves information about one or more code reviews in an agent space. */
    batchGetCodeReviews: bindOperation(batchGetCodeReviewsOperation()),
    /** Retrieves information about one or more security findings in an agent space. */
    batchGetFindings: bindOperation(batchGetFindingsOperation()),
    /** Retrieves information about one or more tasks within a pentest job. */
    batchGetPentestJobTasks: bindOperation(batchGetPentestJobTasksOperation()),
    /** Retrieves information about one or more pentest jobs in an agent space. */
    batchGetPentestJobs: bindOperation(batchGetPentestJobsOperation()),
    /** Retrieves information about one or more pentests in an agent space. */
    batchGetPentests: bindOperation(batchGetPentestsOperation()),
    /** Batch retrieves security requirements from a pack. */
    batchGetSecurityRequirements: bindOperation(
      batchGetSecurityRequirementsOperation(),
    ),
    /** Retrieves information about one or more target domains. */
    batchGetTargetDomains: bindOperation(batchGetTargetDomainsOperation()),
    /** Retrieves information about one or more tasks within a threat model job. */
    batchGetThreatModelJobTasks: bindOperation(
      batchGetThreatModelJobTasksOperation(),
    ),
    /** Retrieves information about one or more threat model jobs in an agent space. */
    batchGetThreatModelJobs: bindOperation(batchGetThreatModelJobsOperation()),
    /** Retrieves information about one or more threat models in an agent space. */
    batchGetThreatModels: bindOperation(batchGetThreatModelsOperation()),
    /** Retrieves information about one or more threats. */
    batchGetThreats: bindOperation(batchGetThreatsOperation()),
    /** Batch updates security requirements within a customer managed pack. */
    batchUpdateSecurityRequirements: bindOperation(
      batchUpdateSecurityRequirementsOperation(),
    ),
    /** Creates a new agent space. An agent space is a dedicated workspace for securing a specific application. */
    createAgentSpace: bindOperation(createAgentSpaceOperation()),
    /** Creates a new application. An application is the top-level organizational unit that supports IAM Identity Center integration. */
    createApplication: bindOperation(createApplicationOperation()),
    /** Creates a new code review configuration in an agent space. A code review defines the parameters for automated security-focused code analysis. */
    createCodeReview: bindOperation(createCodeReviewOperation()),
    /** Creates a new integration with a third-party provider, such as GitHub, for code review and remediation. */
    createIntegration: bindOperation(createIntegrationOperation()),
    /** Creates a new membership, granting a user or group access to an agent space within an application. Success means AWS accepted the request. */
    createMembership: bindOperation(createMembershipOperation()),
    /** Creates a new pentest configuration in an agent space. A pentest defines the security test parameters, including target assets, risk type exclusions, and logging configuration. */
    createPentest: bindOperation(createPentestOperation()),
    /** Creates a private connection for reaching a self-hosted provider instance over private networking using Amazon VPC Lattice. */
    createPrivateConnection: bindOperation(createPrivateConnectionOperation()),
    /** Creates a customer managed security requirement pack. */
    createSecurityRequirementPack: bindOperation(
      createSecurityRequirementPackOperation(),
    ),
    /** Creates a new target domain for penetration testing. A target domain is a web domain that must be registered and verified before it can be tested. */
    createTargetDomain: bindOperation(createTargetDomainOperation()),
    /** Creates a new threat under a threat model job. */
    createThreat: bindOperation(createThreatOperation()),
    /** Creates a new threat model configuration in an agent space. A threat model defines the parameters for automated threat analysis. */
    createThreatModel: bindOperation(createThreatModelOperation()),
    /** Deletes an agent space and all of its associated resources, including pentests, findings, and artifacts. */
    deleteAgentSpace: bindOperation(deleteAgentSpaceOperation()),
    /** Deletes an application and its associated configuration, including IAM Identity Center settings. Success means AWS accepted the request. */
    deleteApplication: bindOperation(deleteApplicationOperation()),
    /** Deletes an artifact from an agent space. Success means AWS accepted the request. */
    deleteArtifact: bindOperation(deleteArtifactOperation()),
    /** Deletes an integration with a third-party provider. Success means AWS accepted the request. */
    deleteIntegration: bindOperation(deleteIntegrationOperation()),
    /** Deletes a membership, revoking a user's or group's access to an agent space. Success means AWS accepted the request. */
    deleteMembership: bindOperation(deleteMembershipOperation()),
    /** Deletes a private connection. */
    deletePrivateConnection: bindOperation(deletePrivateConnectionOperation()),
    /** Deletes a customer managed security requirement pack and all its associated security requirements. Success means AWS accepted the request. */
    deleteSecurityRequirementPack: bindOperation(
      deleteSecurityRequirementPackOperation(),
    ),
    /** Deletes a target domain registration. After deletion, the domain can no longer be used for penetration testing. */
    deleteTargetDomain: bindOperation(deleteTargetDomainOperation()),
    /** Retrieves the details of a private connection. */
    describePrivateConnection: bindOperation(
      describePrivateConnectionOperation(),
    ),
    /** Retrieves information about an application. */
    getApplication: bindOperation(getApplicationOperation()),
    /** Retrieves an artifact from an agent space. */
    getArtifact: bindOperation(getArtifactOperation()),
    /** Retrieves information about an integration. */
    getIntegration: bindOperation(getIntegrationOperation()),
    /** Retrieves information about a security requirement pack. */
    getSecurityRequirementPack: bindOperation(
      getSecurityRequirementPackOperation(),
    ),
    /** Imports security requirements from uploaded documents into a customer managed security requirement pack. The import process asynchronously extracts and generates structured security requirements from the provided source files. */
    importSecurityRequirements: bindOperation(
      importSecurityRequirementsOperation(),
    ),
    /** Initiates the OAuth registration flow with a third-party provider. Returns a redirect URL and CSRF state token for completing the authorization. */
    initiateProviderRegistration: bindOperation(
      initiateProviderRegistrationOperation(),
    ),
    /** Returns a paginated list of the email MFA messages received for an actor at its server-generated email address, most recent first. This call returns one page. Use listActorMessagesPages to read subsequent pages. */
    listActorMessages: bindOperation(listActorMessagesOperationDefinition),
    /** Returns a paginated list of agent space summaries in your account. This call returns one page. Use listAgentSpacesPages to read subsequent pages. */
    listAgentSpaces: bindOperation(listAgentSpacesOperationDefinition),
    /** Returns a paginated list of application summaries in your account. This call returns one page. Use listApplicationsPages to read subsequent pages. */
    listApplications: bindOperation(listApplicationsOperationDefinition),
    /** Returns a paginated list of artifact summaries for the specified agent space. This call returns one page. Use listArtifactsPages to read subsequent pages. */
    listArtifacts: bindOperation(listArtifactsOperationDefinition),
    /** Returns a paginated list of task summaries for the specified code review job, optionally filtered by step name or category. This call returns one page. Use listCodeReviewJobTasksPages to read subsequent pages. */
    listCodeReviewJobTasks: bindOperation(
      listCodeReviewJobTasksOperationDefinition,
    ),
    /** Returns a paginated list of code review job summaries for the specified code review configuration. This call returns one page. Use listCodeReviewJobsForCodeReviewPages to read subsequent pages. */
    listCodeReviewJobsForCodeReview: bindOperation(
      listCodeReviewJobsForCodeReviewOperationDefinition,
    ),
    /** Returns a paginated list of code review summaries for the specified agent space. This call returns one page. Use listCodeReviewsPages to read subsequent pages. */
    listCodeReviews: bindOperation(listCodeReviewsOperationDefinition),
    /** Returns a paginated list of endpoints discovered during a pentest job execution. This call returns one page. Use listDiscoveredEndpointsPages to read subsequent pages. */
    listDiscoveredEndpoints: bindOperation(
      listDiscoveredEndpointsOperationDefinition,
    ),
    /** Lists the security findings for a pentest job. This call returns one page. Use listFindingsPages to read subsequent pages. */
    listFindings: bindOperation(listFindingsOperationDefinition),
    /** Lists the integrated resources for an agent space, optionally filtered by integration or resource type. This call returns one page. Use listIntegratedResourcesPages to read subsequent pages. */
    listIntegratedResources: bindOperation(
      listIntegratedResourcesOperationDefinition,
    ),
    /** Lists the integrations in your account, optionally filtered by provider or provider type. This call returns one page. Use listIntegrationsPages to read subsequent pages. */
    listIntegrations: bindOperation(listIntegrationsOperationDefinition),
    /** Returns a paginated list of membership summaries for the specified agent space within an application. This call returns one page. Use listMembershipsPages to read subsequent pages. */
    listMemberships: bindOperation(listMembershipsOperationDefinition),
    /** Returns a paginated list of task summaries for the specified pentest job, optionally filtered by step name or category. This call returns one page. Use listPentestJobTasksPages to read subsequent pages. */
    listPentestJobTasks: bindOperation(listPentestJobTasksOperationDefinition),
    /** Returns a paginated list of pentest job summaries for the specified pentest configuration. This call returns one page. Use listPentestJobsForPentestPages to read subsequent pages. */
    listPentestJobsForPentest: bindOperation(
      listPentestJobsForPentestOperationDefinition,
    ),
    /** Returns a paginated list of pentest summaries for the specified agent space. This call returns one page. Use listPentestsPages to read subsequent pages. */
    listPentests: bindOperation(listPentestsOperationDefinition),
    /** Lists the private connections in your account. This call returns one page. Use listPrivateConnectionsPages to read subsequent pages. */
    listPrivateConnections: bindOperation(
      listPrivateConnectionsOperationDefinition,
    ),
    /** Lists all security requirement packs in the caller's account. This call returns one page. Use listSecurityRequirementPacksPages to read subsequent pages. */
    listSecurityRequirementPacks: bindOperation(
      listSecurityRequirementPacksOperationDefinition,
    ),
    /** Lists security requirements within a pack. This call returns one page. Use listSecurityRequirementsPages to read subsequent pages. */
    listSecurityRequirements: bindOperation(
      listSecurityRequirementsOperationDefinition,
    ),
    /** Returns the tags associated with the specified resource. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Returns a paginated list of target domain summaries in your account. This call returns one page. Use listTargetDomainsPages to read subsequent pages. */
    listTargetDomains: bindOperation(listTargetDomainsOperationDefinition),
    /** Returns a paginated list of task summaries for the specified threat model job. This call returns one page. Use listThreatModelJobTasksPages to read subsequent pages. */
    listThreatModelJobTasks: bindOperation(
      listThreatModelJobTasksOperationDefinition,
    ),
    /** Returns a paginated list of threat model job summaries for the specified threat model. This call returns one page. Use listThreatModelJobsPages to read subsequent pages. */
    listThreatModelJobs: bindOperation(listThreatModelJobsOperationDefinition),
    /** Returns a paginated list of threat model summaries for the specified agent space. This call returns one page. Use listThreatModelsPages to read subsequent pages. */
    listThreatModels: bindOperation(listThreatModelsOperationDefinition),
    /** Returns a paginated list of threats for a threat model job. This call returns one page. Use listThreatsPages to read subsequent pages. */
    listThreats: bindOperation(listThreatsOperationDefinition),
    /** Resumes a stopped or paused pentest job from its last saved checkpoint. The job keeps its pentest job identifier and continues as a new version, keeping the findings and progress from earlier runs. You can resume a job within 7 days of when it was created. */
    resumePentestJob: bindOperation(resumePentestJobOperation()),
    /** Initiates code remediation for one or more security findings. This creates pull requests in integrated repositories to fix the identified vulnerabilities. Success means AWS accepted the request. */
    startCodeRemediation: bindOperation(startCodeRemediationOperation()),
    /** Starts a new code review job for a code review configuration. The job executes the security-focused code analysis defined in the code review. */
    startCodeReviewJob: bindOperation(startCodeReviewJobOperation()),
    /** Starts a new pentest job for a pentest configuration. The job executes the security tests defined in the pentest. */
    startPentestJob: bindOperation(startPentestJobOperation()),
    /** Starts a new threat model job for a threat model configuration. */
    startThreatModelJob: bindOperation(startThreatModelJobOperation()),
    /** Stops a running code review job. The job transitions to a stopping state and then to stopped after cleanup completes. Success means AWS accepted the request. */
    stopCodeReviewJob: bindOperation(stopCodeReviewJobOperation()),
    /** Stops a running pentest job. The job transitions to a stopping state and then to stopped after cleanup completes. Success means AWS accepted the request. */
    stopPentestJob: bindOperation(stopPentestJobOperation()),
    /** Stops a running threat model job. Success means AWS accepted the request. */
    stopThreatModelJob: bindOperation(stopThreatModelJobOperation()),
    /** Adds tags to a resource. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Removes tags from a resource. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Updates the configuration of an existing agent space, including its name, description, AWS resources, target domains, and code review settings. */
    updateAgentSpace: bindOperation(updateAgentSpaceOperation()),
    /** Updates the configuration of an existing application, including the IAM role and default KMS key. */
    updateApplication: bindOperation(updateApplicationOperation()),
    /** Updates an existing code review configuration. */
    updateCodeReview: bindOperation(updateCodeReviewOperation()),
    /** Updates the status or risk level of a security finding. Success means AWS accepted the request. */
    updateFinding: bindOperation(updateFindingOperation()),
    /** Updates the integrated resources for an agent space, including their capabilities. Success means AWS accepted the request. */
    updateIntegratedResources: bindOperation(
      updateIntegratedResourcesOperation(),
    ),
    /** Creates an integration's webhook, or rotates the HMAC signing secret of an existing one. The secret is returned only once, in this response, and cannot be retrieved again. */
    updateIntegration: bindOperation(updateIntegrationOperation()),
    /** Updates an existing pentest configuration. */
    updatePentest: bindOperation(updatePentestOperation()),
    /** Updates the certificate associated with a private connection. Certificates can be added or replaced but not removed. */
    updatePrivateConnectionCertificate: bindOperation(
      updatePrivateConnectionCertificateOperation(),
    ),
    /** Updates a security requirement pack. For customer managed packs, both metadata and status can be updated. For AWS managed packs, only status can be updated. */
    updateSecurityRequirementPack: bindOperation(
      updateSecurityRequirementPackOperation(),
    ),
    /** Updates the verification method for a target domain. */
    updateTargetDomain: bindOperation(updateTargetDomainOperation()),
    /** Updates a threat. */
    updateThreat: bindOperation(updateThreatOperation()),
    /** Updates an existing threat model configuration. */
    updateThreatModel: bindOperation(updateThreatModelOperation()),
    /** Initiates verification of a target domain. This checks whether the domain ownership verification token has been properly configured. */
    verifyTargetDomain: bindOperation(verifyTargetDomainOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listActorMessagesPages: bindOperationPages(
      listActorMessagesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAgentSpacesPages: bindOperationPages(
      listAgentSpacesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listApplicationsPages: bindOperationPages(
      listApplicationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listArtifactsPages: bindOperationPages(listArtifactsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCodeReviewJobTasksPages: bindOperationPages(
      listCodeReviewJobTasksOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCodeReviewJobsForCodeReviewPages: bindOperationPages(
      listCodeReviewJobsForCodeReviewOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCodeReviewsPages: bindOperationPages(
      listCodeReviewsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDiscoveredEndpointsPages: bindOperationPages(
      listDiscoveredEndpointsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listFindingsPages: bindOperationPages(listFindingsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listIntegratedResourcesPages: bindOperationPages(
      listIntegratedResourcesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listIntegrationsPages: bindOperationPages(
      listIntegrationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listMembershipsPages: bindOperationPages(
      listMembershipsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPentestJobTasksPages: bindOperationPages(
      listPentestJobTasksOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPentestJobsForPentestPages: bindOperationPages(
      listPentestJobsForPentestOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPentestsPages: bindOperationPages(listPentestsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPrivateConnectionsPages: bindOperationPages(
      listPrivateConnectionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSecurityRequirementPacksPages: bindOperationPages(
      listSecurityRequirementPacksOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSecurityRequirementsPages: bindOperationPages(
      listSecurityRequirementsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTargetDomainsPages: bindOperationPages(
      listTargetDomainsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listThreatModelJobTasksPages: bindOperationPages(
      listThreatModelJobTasksOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listThreatModelJobsPages: bindOperationPages(
      listThreatModelJobsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listThreatModelsPages: bindOperationPages(
      listThreatModelsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listThreatsPages: bindOperationPages(listThreatsOperationDefinition),
  };
});
