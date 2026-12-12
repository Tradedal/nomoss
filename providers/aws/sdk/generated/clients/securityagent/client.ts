import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  AddArtifactInput as Schemas_AddArtifactInput,
  AddArtifactResponseContent as Schemas_AddArtifactResponseContent,
  BatchCreateSecurityRequirementsInput as Schemas_BatchCreateSecurityRequirementsInput,
  BatchCreateSecurityRequirementsResponseContent as Schemas_BatchCreateSecurityRequirementsResponseContent,
  BatchDeleteCodeReviewsInput as Schemas_BatchDeleteCodeReviewsInput,
  BatchDeleteCodeReviewsResponseContent as Schemas_BatchDeleteCodeReviewsResponseContent,
  BatchDeletePentestsInput as Schemas_BatchDeletePentestsInput,
  BatchDeletePentestsResponseContent as Schemas_BatchDeletePentestsResponseContent,
  BatchDeleteSecurityRequirementsInput as Schemas_BatchDeleteSecurityRequirementsInput,
  BatchDeleteSecurityRequirementsResponseContent as Schemas_BatchDeleteSecurityRequirementsResponseContent,
  BatchDeleteThreatModelsInput as Schemas_BatchDeleteThreatModelsInput,
  BatchDeleteThreatModelsResponseContent as Schemas_BatchDeleteThreatModelsResponseContent,
  BatchDisassociateFindingIssueInput as Schemas_BatchDisassociateFindingIssueInput,
  BatchDisassociateFindingIssueResponseContent as Schemas_BatchDisassociateFindingIssueResponseContent,
  BatchExportFindingsInput as Schemas_BatchExportFindingsInput,
  BatchExportFindingsResponseContent as Schemas_BatchExportFindingsResponseContent,
  BatchGetAgentSpacesInput as Schemas_BatchGetAgentSpacesInput,
  BatchGetAgentSpacesResponseContent as Schemas_BatchGetAgentSpacesResponseContent,
  BatchGetArtifactMetadataInput as Schemas_BatchGetArtifactMetadataInput,
  BatchGetArtifactMetadataResponseContent as Schemas_BatchGetArtifactMetadataResponseContent,
  BatchGetCodeReviewJobsInput as Schemas_BatchGetCodeReviewJobsInput,
  BatchGetCodeReviewJobsResponseContent as Schemas_BatchGetCodeReviewJobsResponseContent,
  BatchGetCodeReviewJobTasksInput as Schemas_BatchGetCodeReviewJobTasksInput,
  BatchGetCodeReviewJobTasksResponseContent as Schemas_BatchGetCodeReviewJobTasksResponseContent,
  BatchGetCodeReviewsInput as Schemas_BatchGetCodeReviewsInput,
  BatchGetCodeReviewsResponseContent as Schemas_BatchGetCodeReviewsResponseContent,
  BatchGetFindingsInput as Schemas_BatchGetFindingsInput,
  BatchGetFindingsResponseContent as Schemas_BatchGetFindingsResponseContent,
  BatchGetPentestJobsInput as Schemas_BatchGetPentestJobsInput,
  BatchGetPentestJobsResponseContent as Schemas_BatchGetPentestJobsResponseContent,
  BatchGetPentestJobTasksInput as Schemas_BatchGetPentestJobTasksInput,
  BatchGetPentestJobTasksResponseContent as Schemas_BatchGetPentestJobTasksResponseContent,
  BatchGetPentestsInput as Schemas_BatchGetPentestsInput,
  BatchGetPentestsResponseContent as Schemas_BatchGetPentestsResponseContent,
  BatchGetSecurityRequirementsInput as Schemas_BatchGetSecurityRequirementsInput,
  BatchGetSecurityRequirementsResponseContent as Schemas_BatchGetSecurityRequirementsResponseContent,
  BatchGetTargetDomainsInput as Schemas_BatchGetTargetDomainsInput,
  BatchGetTargetDomainsResponseContent as Schemas_BatchGetTargetDomainsResponseContent,
  BatchGetThreatModelJobsInput as Schemas_BatchGetThreatModelJobsInput,
  BatchGetThreatModelJobsResponseContent as Schemas_BatchGetThreatModelJobsResponseContent,
  BatchGetThreatModelJobTasksInput as Schemas_BatchGetThreatModelJobTasksInput,
  BatchGetThreatModelJobTasksResponseContent as Schemas_BatchGetThreatModelJobTasksResponseContent,
  BatchGetThreatModelsInput as Schemas_BatchGetThreatModelsInput,
  BatchGetThreatModelsResponseContent as Schemas_BatchGetThreatModelsResponseContent,
  BatchGetThreatsInput as Schemas_BatchGetThreatsInput,
  BatchGetThreatsResponseContent as Schemas_BatchGetThreatsResponseContent,
  BatchUpdateSecurityRequirementsInput as Schemas_BatchUpdateSecurityRequirementsInput,
  BatchUpdateSecurityRequirementsResponseContent as Schemas_BatchUpdateSecurityRequirementsResponseContent,
  ConflictException as Schemas_ConflictException,
  CreateAgentSpaceInput as Schemas_CreateAgentSpaceInput,
  CreateAgentSpaceResponseContent as Schemas_CreateAgentSpaceResponseContent,
  CreateApplicationRequest as Schemas_CreateApplicationRequest,
  CreateApplicationResponseContent as Schemas_CreateApplicationResponseContent,
  CreateCodeReviewInput as Schemas_CreateCodeReviewInput,
  CreateCodeReviewResponseContent as Schemas_CreateCodeReviewResponseContent,
  CreateIntegrationInput as Schemas_CreateIntegrationInput,
  CreateIntegrationResponseContent as Schemas_CreateIntegrationResponseContent,
  CreateMembershipRequest as Schemas_CreateMembershipRequest,
  CreatePentestInput as Schemas_CreatePentestInput,
  CreatePentestResponseContent as Schemas_CreatePentestResponseContent,
  CreatePrivateConnectionInput as Schemas_CreatePrivateConnectionInput,
  CreatePrivateConnectionResponseContent as Schemas_CreatePrivateConnectionResponseContent,
  CreateSecurityRequirementPackInput as Schemas_CreateSecurityRequirementPackInput,
  CreateSecurityRequirementPackResponseContent as Schemas_CreateSecurityRequirementPackResponseContent,
  CreateTargetDomainInput as Schemas_CreateTargetDomainInput,
  CreateTargetDomainResponseContent as Schemas_CreateTargetDomainResponseContent,
  CreateThreatInput as Schemas_CreateThreatInput,
  CreateThreatModelInput as Schemas_CreateThreatModelInput,
  CreateThreatModelResponseContent as Schemas_CreateThreatModelResponseContent,
  CreateThreatResponseContent as Schemas_CreateThreatResponseContent,
  DeleteAgentSpaceInput as Schemas_DeleteAgentSpaceInput,
  DeleteAgentSpaceResponseContent as Schemas_DeleteAgentSpaceResponseContent,
  DeleteApplicationRequest as Schemas_DeleteApplicationRequest,
  DeleteArtifactInput as Schemas_DeleteArtifactInput,
  DeleteIntegrationInput as Schemas_DeleteIntegrationInput,
  DeleteMembershipRequest as Schemas_DeleteMembershipRequest,
  DeletePrivateConnectionInput as Schemas_DeletePrivateConnectionInput,
  DeletePrivateConnectionResponseContent as Schemas_DeletePrivateConnectionResponseContent,
  DeleteSecurityRequirementPackInput as Schemas_DeleteSecurityRequirementPackInput,
  DeleteTargetDomainInput as Schemas_DeleteTargetDomainInput,
  DeleteTargetDomainResponseContent as Schemas_DeleteTargetDomainResponseContent,
  DescribePrivateConnectionInput as Schemas_DescribePrivateConnectionInput,
  DescribePrivateConnectionResponseContent as Schemas_DescribePrivateConnectionResponseContent,
  GetApplicationRequest as Schemas_GetApplicationRequest,
  GetApplicationResponseContent as Schemas_GetApplicationResponseContent,
  GetArtifactInput as Schemas_GetArtifactInput,
  GetArtifactResponseContent as Schemas_GetArtifactResponseContent,
  GetIntegrationInput as Schemas_GetIntegrationInput,
  GetIntegrationResponseContent as Schemas_GetIntegrationResponseContent,
  GetSecurityRequirementPackInput as Schemas_GetSecurityRequirementPackInput,
  GetSecurityRequirementPackResponseContent as Schemas_GetSecurityRequirementPackResponseContent,
  ImportSecurityRequirementsInput as Schemas_ImportSecurityRequirementsInput,
  ImportSecurityRequirementsResponseContent as Schemas_ImportSecurityRequirementsResponseContent,
  InitiateProviderRegistrationInput as Schemas_InitiateProviderRegistrationInput,
  InitiateProviderRegistrationResponseContent as Schemas_InitiateProviderRegistrationResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListActorMessagesInput as Schemas_ListActorMessagesInput,
  ListActorMessagesResponseContent as Schemas_ListActorMessagesResponseContent,
  ListAgentSpacesInput as Schemas_ListAgentSpacesInput,
  ListAgentSpacesResponseContent as Schemas_ListAgentSpacesResponseContent,
  ListApplicationsRequest as Schemas_ListApplicationsRequest,
  ListApplicationsResponseContent as Schemas_ListApplicationsResponseContent,
  ListArtifactsInput as Schemas_ListArtifactsInput,
  ListArtifactsResponseContent as Schemas_ListArtifactsResponseContent,
  ListCodeReviewJobsForCodeReviewInput as Schemas_ListCodeReviewJobsForCodeReviewInput,
  ListCodeReviewJobsForCodeReviewResponseContent as Schemas_ListCodeReviewJobsForCodeReviewResponseContent,
  ListCodeReviewJobTasksInput as Schemas_ListCodeReviewJobTasksInput,
  ListCodeReviewJobTasksResponseContent as Schemas_ListCodeReviewJobTasksResponseContent,
  ListCodeReviewsInput as Schemas_ListCodeReviewsInput,
  ListCodeReviewsResponseContent as Schemas_ListCodeReviewsResponseContent,
  ListDiscoveredEndpointsInput as Schemas_ListDiscoveredEndpointsInput,
  ListDiscoveredEndpointsResponseContent as Schemas_ListDiscoveredEndpointsResponseContent,
  ListFindingsInput as Schemas_ListFindingsInput,
  ListFindingsResponseContent as Schemas_ListFindingsResponseContent,
  ListIntegratedResourcesInput as Schemas_ListIntegratedResourcesInput,
  ListIntegratedResourcesResponseContent as Schemas_ListIntegratedResourcesResponseContent,
  ListIntegrationsInput as Schemas_ListIntegrationsInput,
  ListIntegrationsResponseContent as Schemas_ListIntegrationsResponseContent,
  ListMembershipsRequest as Schemas_ListMembershipsRequest,
  ListMembershipsResponseContent as Schemas_ListMembershipsResponseContent,
  ListPentestJobsForPentestInput as Schemas_ListPentestJobsForPentestInput,
  ListPentestJobsForPentestResponseContent as Schemas_ListPentestJobsForPentestResponseContent,
  ListPentestJobTasksInput as Schemas_ListPentestJobTasksInput,
  ListPentestJobTasksResponseContent as Schemas_ListPentestJobTasksResponseContent,
  ListPentestsInput as Schemas_ListPentestsInput,
  ListPentestsResponseContent as Schemas_ListPentestsResponseContent,
  ListPrivateConnectionsInput as Schemas_ListPrivateConnectionsInput,
  ListPrivateConnectionsResponseContent as Schemas_ListPrivateConnectionsResponseContent,
  ListSecurityRequirementPacksInput as Schemas_ListSecurityRequirementPacksInput,
  ListSecurityRequirementPacksResponseContent as Schemas_ListSecurityRequirementPacksResponseContent,
  ListSecurityRequirementsInput as Schemas_ListSecurityRequirementsInput,
  ListSecurityRequirementsResponseContent as Schemas_ListSecurityRequirementsResponseContent,
  ListTagsForResourceInput as Schemas_ListTagsForResourceInput,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ListTargetDomainsInput as Schemas_ListTargetDomainsInput,
  ListTargetDomainsResponseContent as Schemas_ListTargetDomainsResponseContent,
  ListThreatModelJobsInput as Schemas_ListThreatModelJobsInput,
  ListThreatModelJobsResponseContent as Schemas_ListThreatModelJobsResponseContent,
  ListThreatModelJobTasksInput as Schemas_ListThreatModelJobTasksInput,
  ListThreatModelJobTasksResponseContent as Schemas_ListThreatModelJobTasksResponseContent,
  ListThreatModelsInput as Schemas_ListThreatModelsInput,
  ListThreatModelsResponseContent as Schemas_ListThreatModelsResponseContent,
  ListThreatsInput as Schemas_ListThreatsInput,
  ListThreatsResponseContent as Schemas_ListThreatsResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartCodeRemediationInput as Schemas_StartCodeRemediationInput,
  StartCodeReviewJobInput as Schemas_StartCodeReviewJobInput,
  StartCodeReviewJobResponseContent as Schemas_StartCodeReviewJobResponseContent,
  StartPentestJobInput as Schemas_StartPentestJobInput,
  StartPentestJobResponseContent as Schemas_StartPentestJobResponseContent,
  StartThreatModelJobInput as Schemas_StartThreatModelJobInput,
  StartThreatModelJobResponseContent as Schemas_StartThreatModelJobResponseContent,
  StopCodeReviewJobInput as Schemas_StopCodeReviewJobInput,
  StopPentestJobInput as Schemas_StopPentestJobInput,
  StopThreatModelJobInput as Schemas_StopThreatModelJobInput,
  TagResourceInput as Schemas_TagResourceInput,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceInput as Schemas_UntagResourceInput,
  UpdateAgentSpaceInput as Schemas_UpdateAgentSpaceInput,
  UpdateAgentSpaceResponseContent as Schemas_UpdateAgentSpaceResponseContent,
  UpdateApplicationRequest as Schemas_UpdateApplicationRequest,
  UpdateApplicationResponseContent as Schemas_UpdateApplicationResponseContent,
  UpdateCodeReviewInput as Schemas_UpdateCodeReviewInput,
  UpdateCodeReviewResponseContent as Schemas_UpdateCodeReviewResponseContent,
  UpdateFindingInput as Schemas_UpdateFindingInput,
  UpdateIntegratedResourcesInput as Schemas_UpdateIntegratedResourcesInput,
  UpdateIntegrationInput as Schemas_UpdateIntegrationInput,
  UpdateIntegrationResponseContent as Schemas_UpdateIntegrationResponseContent,
  UpdatePentestInput as Schemas_UpdatePentestInput,
  UpdatePentestResponseContent as Schemas_UpdatePentestResponseContent,
  UpdatePrivateConnectionCertificateInput as Schemas_UpdatePrivateConnectionCertificateInput,
  UpdatePrivateConnectionCertificateResponseContent as Schemas_UpdatePrivateConnectionCertificateResponseContent,
  UpdateSecurityRequirementPackInput as Schemas_UpdateSecurityRequirementPackInput,
  UpdateSecurityRequirementPackResponseContent as Schemas_UpdateSecurityRequirementPackResponseContent,
  UpdateTargetDomainInput as Schemas_UpdateTargetDomainInput,
  UpdateTargetDomainResponseContent as Schemas_UpdateTargetDomainResponseContent,
  UpdateThreatInput as Schemas_UpdateThreatInput,
  UpdateThreatModelInput as Schemas_UpdateThreatModelInput,
  UpdateThreatModelResponseContent as Schemas_UpdateThreatModelResponseContent,
  UpdateThreatResponseContent as Schemas_UpdateThreatResponseContent,
  ValidationException as Schemas_ValidationException,
  VerifyTargetDomainInput as Schemas_VerifyTargetDomainInput,
  VerifyTargetDomainResponseContent as Schemas_VerifyTargetDomainResponseContent,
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
  schema: Schemas_AccessDeniedException,
};

const securityAgentErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const securityAgentErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const securityAgentErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const securityAgentErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const securityAgentErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const securityAgentErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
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
      payload: Schemas_AddArtifactInput.mapFields(
        FxStruct_pick([
          "artifactType",
          "fileName",
          "artifactContent",
          "agentSpaceId",
        ]),
      ),
    },
    input: Schemas_AddArtifactInput,
    output: Schemas_AddArtifactResponseContent,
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
      payload: Schemas_BatchCreateSecurityRequirementsInput.mapFields(
        FxStruct_pick(["packId", "securityRequirements"]),
      ),
    },
    input: Schemas_BatchCreateSecurityRequirementsInput,
    output: Schemas_BatchCreateSecurityRequirementsResponseContent,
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
      payload: Schemas_BatchDeleteCodeReviewsInput.mapFields(
        FxStruct_pick(["codeReviewIds", "agentSpaceId"]),
      ),
    },
    input: Schemas_BatchDeleteCodeReviewsInput,
    output: Schemas_BatchDeleteCodeReviewsResponseContent,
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
      payload: Schemas_BatchDeletePentestsInput.mapFields(
        FxStruct_pick(["pentestIds", "agentSpaceId"]),
      ),
    },
    input: Schemas_BatchDeletePentestsInput,
    output: Schemas_BatchDeletePentestsResponseContent,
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
      payload: Schemas_BatchDeleteSecurityRequirementsInput.mapFields(
        FxStruct_pick(["packId", "securityRequirementNames"]),
      ),
    },
    input: Schemas_BatchDeleteSecurityRequirementsInput,
    output: Schemas_BatchDeleteSecurityRequirementsResponseContent,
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
      payload: Schemas_BatchDeleteThreatModelsInput.mapFields(
        FxStruct_pick(["threatModelIds", "agentSpaceId"]),
      ),
    },
    input: Schemas_BatchDeleteThreatModelsInput,
    output: Schemas_BatchDeleteThreatModelsResponseContent,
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
      payload: Schemas_BatchDisassociateFindingIssueInput.mapFields(
        FxStruct_pick([
          "findingIds",
          "pentestJobId",
          "codeReviewJobId",
          "agentSpaceId",
        ]),
      ),
    },
    input: Schemas_BatchDisassociateFindingIssueInput,
    output: Schemas_BatchDisassociateFindingIssueResponseContent,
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
      payload: Schemas_BatchExportFindingsInput.mapFields(
        FxStruct_pick([
          "findingIds",
          "pentestJobId",
          "codeReviewJobId",
          "agentSpaceId",
          "issueDestination",
        ]),
      ),
    },
    input: Schemas_BatchExportFindingsInput,
    output: Schemas_BatchExportFindingsResponseContent,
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
      payload: Schemas_BatchGetAgentSpacesInput.mapFields(
        FxStruct_pick(["agentSpaceIds"]),
      ),
    },
    input: Schemas_BatchGetAgentSpacesInput,
    output: Schemas_BatchGetAgentSpacesResponseContent,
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
      payload: Schemas_BatchGetArtifactMetadataInput.mapFields(
        FxStruct_pick(["artifactIds", "agentSpaceId"]),
      ),
    },
    input: Schemas_BatchGetArtifactMetadataInput,
    output: Schemas_BatchGetArtifactMetadataResponseContent,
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
      payload: Schemas_BatchGetCodeReviewJobTasksInput.mapFields(
        FxStruct_pick(["agentSpaceId", "codeReviewJobTaskIds"]),
      ),
    },
    input: Schemas_BatchGetCodeReviewJobTasksInput,
    output: Schemas_BatchGetCodeReviewJobTasksResponseContent,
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
      payload: Schemas_BatchGetCodeReviewJobsInput.mapFields(
        FxStruct_pick(["codeReviewJobIds", "agentSpaceId"]),
      ),
    },
    input: Schemas_BatchGetCodeReviewJobsInput,
    output: Schemas_BatchGetCodeReviewJobsResponseContent,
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
      payload: Schemas_BatchGetCodeReviewsInput.mapFields(
        FxStruct_pick(["codeReviewIds", "agentSpaceId"]),
      ),
    },
    input: Schemas_BatchGetCodeReviewsInput,
    output: Schemas_BatchGetCodeReviewsResponseContent,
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
      payload: Schemas_BatchGetFindingsInput.mapFields(
        FxStruct_pick(["findingIds", "agentSpaceId"]),
      ),
    },
    input: Schemas_BatchGetFindingsInput,
    output: Schemas_BatchGetFindingsResponseContent,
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
      payload: Schemas_BatchGetPentestJobTasksInput.mapFields(
        FxStruct_pick(["agentSpaceId", "taskIds"]),
      ),
    },
    input: Schemas_BatchGetPentestJobTasksInput,
    output: Schemas_BatchGetPentestJobTasksResponseContent,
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
      payload: Schemas_BatchGetPentestJobsInput.mapFields(
        FxStruct_pick(["pentestJobIds", "agentSpaceId"]),
      ),
    },
    input: Schemas_BatchGetPentestJobsInput,
    output: Schemas_BatchGetPentestJobsResponseContent,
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
      payload: Schemas_BatchGetPentestsInput.mapFields(
        FxStruct_pick(["pentestIds", "agentSpaceId"]),
      ),
    },
    input: Schemas_BatchGetPentestsInput,
    output: Schemas_BatchGetPentestsResponseContent,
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
      payload: Schemas_BatchGetSecurityRequirementsInput.mapFields(
        FxStruct_pick(["packId", "securityRequirementNames"]),
      ),
    },
    input: Schemas_BatchGetSecurityRequirementsInput,
    output: Schemas_BatchGetSecurityRequirementsResponseContent,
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
      payload: Schemas_BatchGetTargetDomainsInput.mapFields(
        FxStruct_pick(["targetDomainIds"]),
      ),
    },
    input: Schemas_BatchGetTargetDomainsInput,
    output: Schemas_BatchGetTargetDomainsResponseContent,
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
      payload: Schemas_BatchGetThreatModelJobTasksInput.mapFields(
        FxStruct_pick(["threatModelJobTaskIds", "agentSpaceId"]),
      ),
    },
    input: Schemas_BatchGetThreatModelJobTasksInput,
    output: Schemas_BatchGetThreatModelJobTasksResponseContent,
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
      payload: Schemas_BatchGetThreatModelJobsInput.mapFields(
        FxStruct_pick(["threatModelJobIds", "agentSpaceId"]),
      ),
    },
    input: Schemas_BatchGetThreatModelJobsInput,
    output: Schemas_BatchGetThreatModelJobsResponseContent,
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
      payload: Schemas_BatchGetThreatModelsInput.mapFields(
        FxStruct_pick(["threatModelIds", "agentSpaceId"]),
      ),
    },
    input: Schemas_BatchGetThreatModelsInput,
    output: Schemas_BatchGetThreatModelsResponseContent,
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
      payload: Schemas_BatchGetThreatsInput.mapFields(
        FxStruct_pick(["threatIds", "agentSpaceId"]),
      ),
    },
    input: Schemas_BatchGetThreatsInput,
    output: Schemas_BatchGetThreatsResponseContent,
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
      payload: Schemas_BatchUpdateSecurityRequirementsInput.mapFields(
        FxStruct_pick(["packId", "securityRequirements"]),
      ),
    },
    input: Schemas_BatchUpdateSecurityRequirementsInput,
    output: Schemas_BatchUpdateSecurityRequirementsResponseContent,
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
      payload: Schemas_CreateAgentSpaceInput.mapFields(
        FxStruct_pick([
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
    input: Schemas_CreateAgentSpaceInput,
    output: Schemas_CreateAgentSpaceResponseContent,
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
      payload: Schemas_CreateApplicationRequest.mapFields(
        FxStruct_pick(["defaultKmsKeyId", "roleArn", "idcInstanceArn", "tags"]),
      ),
    },
    input: Schemas_CreateApplicationRequest,
    output: Schemas_CreateApplicationResponseContent,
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
      payload: Schemas_CreateCodeReviewInput.mapFields(
        FxStruct_pick([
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
    input: Schemas_CreateCodeReviewInput,
    output: Schemas_CreateCodeReviewResponseContent,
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
      payload: Schemas_CreateIntegrationInput.mapFields(
        FxStruct_pick([
          "input",
          "privateConnectionName",
          "integrationDisplayName",
          "provider",
          "kmsKeyId",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateIntegrationInput,
    output: Schemas_CreateIntegrationResponseContent,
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
      payload: Schemas_CreateMembershipRequest.mapFields(
        FxStruct_pick([
          "agentSpaceId",
          "membershipId",
          "memberType",
          "applicationId",
          "config",
        ]),
      ),
    },
    input: Schemas_CreateMembershipRequest,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_CreatePentestInput.mapFields(
        FxStruct_pick([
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
          "agentSpaceId",
          "testScope",
          "cicdConfiguration",
          "networkTrafficConfig",
        ]),
      ),
    },
    input: Schemas_CreatePentestInput,
    output: Schemas_CreatePentestResponseContent,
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
      payload: Schemas_CreatePrivateConnectionInput.mapFields(
        FxStruct_pick(["mode", "privateConnectionName", "tags"]),
      ),
    },
    input: Schemas_CreatePrivateConnectionInput,
    output: Schemas_CreatePrivateConnectionResponseContent,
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
      payload: Schemas_CreateSecurityRequirementPackInput.mapFields(
        FxStruct_pick(["name", "description", "kmsKeyId", "status", "tags"]),
      ),
    },
    input: Schemas_CreateSecurityRequirementPackInput,
    output: Schemas_CreateSecurityRequirementPackResponseContent,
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
      payload: Schemas_CreateTargetDomainInput.mapFields(
        FxStruct_pick(["targetDomainName", "verificationMethod", "tags"]),
      ),
    },
    input: Schemas_CreateTargetDomainInput,
    output: Schemas_CreateTargetDomainResponseContent,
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
      payload: Schemas_CreateThreatInput.mapFields(
        FxStruct_pick([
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
    input: Schemas_CreateThreatInput,
    output: Schemas_CreateThreatResponseContent,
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
      payload: Schemas_CreateThreatModelInput.mapFields(
        FxStruct_pick([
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
    input: Schemas_CreateThreatModelInput,
    output: Schemas_CreateThreatModelResponseContent,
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
      payload: Schemas_DeleteAgentSpaceInput.mapFields(
        FxStruct_pick(["agentSpaceId"]),
      ),
    },
    input: Schemas_DeleteAgentSpaceInput,
    output: Schemas_DeleteAgentSpaceResponseContent,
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
      payload: Schemas_DeleteApplicationRequest.mapFields(
        FxStruct_pick(["applicationId"]),
      ),
    },
    input: Schemas_DeleteApplicationRequest,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_DeleteArtifactInput.mapFields(
        FxStruct_pick(["agentSpaceId", "artifactId"]),
      ),
    },
    input: Schemas_DeleteArtifactInput,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_DeleteIntegrationInput.mapFields(
        FxStruct_pick(["integrationId"]),
      ),
    },
    input: Schemas_DeleteIntegrationInput,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_DeleteMembershipRequest.mapFields(
        FxStruct_pick([
          "agentSpaceId",
          "membershipId",
          "memberType",
          "applicationId",
        ]),
      ),
    },
    input: Schemas_DeleteMembershipRequest,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_DeletePrivateConnectionInput.mapFields(
        FxStruct_pick(["privateConnectionName"]),
      ),
    },
    input: Schemas_DeletePrivateConnectionInput,
    output: Schemas_DeletePrivateConnectionResponseContent,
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
      payload: Schemas_DeleteSecurityRequirementPackInput.mapFields(
        FxStruct_pick(["packId"]),
      ),
    },
    input: Schemas_DeleteSecurityRequirementPackInput,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_DeleteTargetDomainInput.mapFields(
        FxStruct_pick(["targetDomainId"]),
      ),
    },
    input: Schemas_DeleteTargetDomainInput,
    output: Schemas_DeleteTargetDomainResponseContent,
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
      payload: Schemas_DescribePrivateConnectionInput.mapFields(
        FxStruct_pick(["privateConnectionName"]),
      ),
    },
    input: Schemas_DescribePrivateConnectionInput,
    output: Schemas_DescribePrivateConnectionResponseContent,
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
      payload: Schemas_GetApplicationRequest.mapFields(
        FxStruct_pick(["applicationId"]),
      ),
    },
    input: Schemas_GetApplicationRequest,
    output: Schemas_GetApplicationResponseContent,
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
      payload: Schemas_GetArtifactInput.mapFields(
        FxStruct_pick(["agentSpaceId", "artifactId"]),
      ),
    },
    input: Schemas_GetArtifactInput,
    output: Schemas_GetArtifactResponseContent,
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
      payload: Schemas_GetIntegrationInput.mapFields(
        FxStruct_pick(["integrationId"]),
      ),
    },
    input: Schemas_GetIntegrationInput,
    output: Schemas_GetIntegrationResponseContent,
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
      payload: Schemas_GetSecurityRequirementPackInput.mapFields(
        FxStruct_pick(["packId"]),
      ),
    },
    input: Schemas_GetSecurityRequirementPackInput,
    output: Schemas_GetSecurityRequirementPackResponseContent,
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
      payload: Schemas_ImportSecurityRequirementsInput.mapFields(
        FxStruct_pick(["packId", "input"]),
      ),
    },
    input: Schemas_ImportSecurityRequirementsInput,
    output: Schemas_ImportSecurityRequirementsResponseContent,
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
      payload: Schemas_InitiateProviderRegistrationInput.mapFields(
        FxStruct_pick([
          "clientId",
          "organizationName",
          "provider",
          "clientSecret",
          "targetUrl",
        ]),
      ),
    },
    input: Schemas_InitiateProviderRegistrationInput,
    output: Schemas_InitiateProviderRegistrationResponseContent,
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
      payload: Schemas_ListActorMessagesInput.mapFields(
        FxStruct_pick([
          "maxResults",
          "nextToken",
          "agentSpaceId",
          "pentestId",
          "actorIdentifier",
        ]),
      ),
    },
    input: Schemas_ListActorMessagesInput,
    output: Schemas_ListActorMessagesResponseContent,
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
      payload: Schemas_ListAgentSpacesInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListAgentSpacesInput,
    output: Schemas_ListAgentSpacesResponseContent,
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
      payload: Schemas_ListApplicationsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListApplicationsRequest,
    output: Schemas_ListApplicationsResponseContent,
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
      payload: Schemas_ListArtifactsInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "agentSpaceId"]),
      ),
    },
    input: Schemas_ListArtifactsInput,
    output: Schemas_ListArtifactsResponseContent,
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
      payload: Schemas_ListCodeReviewJobTasksInput.mapFields(
        FxStruct_pick([
          "codeReviewJobId",
          "stepName",
          "maxResults",
          "nextToken",
          "agentSpaceId",
          "categoryName",
        ]),
      ),
    },
    input: Schemas_ListCodeReviewJobTasksInput,
    output: Schemas_ListCodeReviewJobTasksResponseContent,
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
      payload: Schemas_ListCodeReviewJobsForCodeReviewInput.mapFields(
        FxStruct_pick([
          "codeReviewId",
          "maxResults",
          "nextToken",
          "agentSpaceId",
        ]),
      ),
    },
    input: Schemas_ListCodeReviewJobsForCodeReviewInput,
    output: Schemas_ListCodeReviewJobsForCodeReviewResponseContent,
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
      payload: Schemas_ListCodeReviewsInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "agentSpaceId"]),
      ),
    },
    input: Schemas_ListCodeReviewsInput,
    output: Schemas_ListCodeReviewsResponseContent,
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
      payload: Schemas_ListDiscoveredEndpointsInput.mapFields(
        FxStruct_pick([
          "pentestJobId",
          "maxResults",
          "prefix",
          "nextToken",
          "agentSpaceId",
        ]),
      ),
    },
    input: Schemas_ListDiscoveredEndpointsInput,
    output: Schemas_ListDiscoveredEndpointsResponseContent,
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
      payload: Schemas_ListFindingsInput.mapFields(
        FxStruct_pick([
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
    input: Schemas_ListFindingsInput,
    output: Schemas_ListFindingsResponseContent,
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
      payload: Schemas_ListIntegratedResourcesInput.mapFields(
        FxStruct_pick([
          "nextToken",
          "maxResults",
          "integrationId",
          "agentSpaceId",
          "resourceType",
        ]),
      ),
    },
    input: Schemas_ListIntegratedResourcesInput,
    output: Schemas_ListIntegratedResourcesResponseContent,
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
      payload: Schemas_ListIntegrationsInput.mapFields(
        FxStruct_pick(["filter", "nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListIntegrationsInput,
    output: Schemas_ListIntegrationsResponseContent,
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
      payload: Schemas_ListMembershipsRequest.mapFields(
        FxStruct_pick([
          "maxResults",
          "nextToken",
          "agentSpaceId",
          "memberType",
          "applicationId",
        ]),
      ),
    },
    input: Schemas_ListMembershipsRequest,
    output: Schemas_ListMembershipsResponseContent,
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
      payload: Schemas_ListPentestJobTasksInput.mapFields(
        FxStruct_pick([
          "pentestJobId",
          "stepName",
          "maxResults",
          "nextToken",
          "agentSpaceId",
          "categoryName",
        ]),
      ),
    },
    input: Schemas_ListPentestJobTasksInput,
    output: Schemas_ListPentestJobTasksResponseContent,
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
      payload: Schemas_ListPentestJobsForPentestInput.mapFields(
        FxStruct_pick([
          "maxResults",
          "nextToken",
          "pentestId",
          "agentSpaceId",
          "jobType",
        ]),
      ),
    },
    input: Schemas_ListPentestJobsForPentestInput,
    output: Schemas_ListPentestJobsForPentestResponseContent,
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
      payload: Schemas_ListPentestsInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "agentSpaceId"]),
      ),
    },
    input: Schemas_ListPentestsInput,
    output: Schemas_ListPentestsResponseContent,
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
      payload: Schemas_ListPrivateConnectionsInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListPrivateConnectionsInput,
    output: Schemas_ListPrivateConnectionsResponseContent,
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
      payload: Schemas_ListSecurityRequirementPacksInput.mapFields(
        FxStruct_pick(["filter", "nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListSecurityRequirementPacksInput,
    output: Schemas_ListSecurityRequirementPacksResponseContent,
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
      payload: Schemas_ListSecurityRequirementsInput.mapFields(
        FxStruct_pick(["packId", "nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListSecurityRequirementsInput,
    output: Schemas_ListSecurityRequirementsResponseContent,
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
      params: Schemas_ListTagsForResourceInput.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceInput,
    output: Schemas_ListTagsForResourceResponseContent,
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
      payload: Schemas_ListTargetDomainsInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListTargetDomainsInput,
    output: Schemas_ListTargetDomainsResponseContent,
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
      payload: Schemas_ListThreatModelJobTasksInput.mapFields(
        FxStruct_pick([
          "maxResults",
          "nextToken",
          "threatModelJobId",
          "agentSpaceId",
        ]),
      ),
    },
    input: Schemas_ListThreatModelJobTasksInput,
    output: Schemas_ListThreatModelJobTasksResponseContent,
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
      payload: Schemas_ListThreatModelJobsInput.mapFields(
        FxStruct_pick([
          "maxResults",
          "threatModelId",
          "nextToken",
          "agentSpaceId",
        ]),
      ),
    },
    input: Schemas_ListThreatModelJobsInput,
    output: Schemas_ListThreatModelJobsResponseContent,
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
      payload: Schemas_ListThreatModelsInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "agentSpaceId"]),
      ),
    },
    input: Schemas_ListThreatModelsInput,
    output: Schemas_ListThreatModelsResponseContent,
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
      payload: Schemas_ListThreatsInput.mapFields(
        FxStruct_pick([
          "threatJobId",
          "nextToken",
          "maxResults",
          "agentSpaceId",
        ]),
      ),
    },
    input: Schemas_ListThreatsInput,
    output: Schemas_ListThreatsResponseContent,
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
      payload: Schemas_StartCodeRemediationInput.mapFields(
        FxStruct_pick([
          "findingIds",
          "pentestJobId",
          "codeReviewJobId",
          "agentSpaceId",
        ]),
      ),
    },
    input: Schemas_StartCodeRemediationInput,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_StartCodeReviewJobInput.mapFields(
        FxStruct_pick(["codeReviewId", "agentSpaceId", "diffSource"]),
      ),
    },
    input: Schemas_StartCodeReviewJobInput,
    output: Schemas_StartCodeReviewJobResponseContent,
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
      payload: Schemas_StartPentestJobInput.mapFields(
        FxStruct_pick([
          "selectedFindingIds",
          "agentSpaceId",
          "pentestId",
          "jobType",
          "scopeChanges",
        ]),
      ),
    },
    input: Schemas_StartPentestJobInput,
    output: Schemas_StartPentestJobResponseContent,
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
      payload: Schemas_StartThreatModelJobInput.mapFields(
        FxStruct_pick(["threatModelId", "agentSpaceId"]),
      ),
    },
    input: Schemas_StartThreatModelJobInput,
    output: Schemas_StartThreatModelJobResponseContent,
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
      payload: Schemas_StopCodeReviewJobInput.mapFields(
        FxStruct_pick(["codeReviewJobId", "agentSpaceId"]),
      ),
    },
    input: Schemas_StopCodeReviewJobInput,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_StopPentestJobInput.mapFields(
        FxStruct_pick(["pentestJobId", "agentSpaceId"]),
      ),
    },
    input: Schemas_StopPentestJobInput,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_StopThreatModelJobInput.mapFields(
        FxStruct_pick(["threatModelJobId", "agentSpaceId"]),
      ),
    },
    input: Schemas_StopThreatModelJobInput,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_TagResourceInput.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_TagResourceInput.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceInput,
    output: HttpApiSchema_Empty(204),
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
      params: Schemas_UntagResourceInput.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      query: Schemas_UntagResourceInput.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceInput,
    output: HttpApiSchema_Empty(204),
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
      payload: Schemas_UpdateAgentSpaceInput.mapFields(
        FxStruct_pick([
          "targetDomainIds",
          "awsResources",
          "codeReviewSettings",
          "name",
          "description",
          "agentSpaceId",
        ]),
      ),
    },
    input: Schemas_UpdateAgentSpaceInput,
    output: Schemas_UpdateAgentSpaceResponseContent,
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
      payload: Schemas_UpdateApplicationRequest.mapFields(
        FxStruct_pick(["defaultKmsKeyId", "roleArn", "applicationId"]),
      ),
    },
    input: Schemas_UpdateApplicationRequest,
    output: Schemas_UpdateApplicationResponseContent,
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
      payload: Schemas_UpdateCodeReviewInput.mapFields(
        FxStruct_pick([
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
    input: Schemas_UpdateCodeReviewInput,
    output: Schemas_UpdateCodeReviewResponseContent,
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
      payload: Schemas_UpdateFindingInput.mapFields(
        FxStruct_pick([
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
    input: Schemas_UpdateFindingInput,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_UpdateIntegratedResourcesInput.mapFields(
        FxStruct_pick(["integrationId", "agentSpaceId", "items"]),
      ),
    },
    input: Schemas_UpdateIntegratedResourcesInput,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_UpdateIntegrationInput.mapFields(
        FxStruct_pick(["webhookAction", "integrationId"]),
      ),
    },
    input: Schemas_UpdateIntegrationInput,
    output: Schemas_UpdateIntegrationResponseContent,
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
      payload: Schemas_UpdatePentestInput.mapFields(
        FxStruct_pick([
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
          "agentSpaceId",
          "testScope",
          "cicdConfiguration",
          "networkTrafficConfig",
        ]),
      ),
    },
    input: Schemas_UpdatePentestInput,
    output: Schemas_UpdatePentestResponseContent,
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
      payload: Schemas_UpdatePrivateConnectionCertificateInput.mapFields(
        FxStruct_pick(["privateConnectionName", "certificate"]),
      ),
    },
    input: Schemas_UpdatePrivateConnectionCertificateInput,
    output: Schemas_UpdatePrivateConnectionCertificateResponseContent,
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
      payload: Schemas_UpdateSecurityRequirementPackInput.mapFields(
        FxStruct_pick(["packId", "name", "description", "status"]),
      ),
    },
    input: Schemas_UpdateSecurityRequirementPackInput,
    output: Schemas_UpdateSecurityRequirementPackResponseContent,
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
      payload: Schemas_UpdateTargetDomainInput.mapFields(
        FxStruct_pick(["targetDomainId", "verificationMethod"]),
      ),
    },
    input: Schemas_UpdateTargetDomainInput,
    output: Schemas_UpdateTargetDomainResponseContent,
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
      payload: Schemas_UpdateThreatInput.mapFields(
        FxStruct_pick([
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
    input: Schemas_UpdateThreatInput,
    output: Schemas_UpdateThreatResponseContent,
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
      payload: Schemas_UpdateThreatModelInput.mapFields(
        FxStruct_pick([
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
    input: Schemas_UpdateThreatModelInput,
    output: Schemas_UpdateThreatModelResponseContent,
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
      payload: Schemas_VerifyTargetDomainInput.mapFields(
        FxStruct_pick(["targetDomainId"]),
      ),
    },
    input: Schemas_VerifyTargetDomainInput,
    output: Schemas_VerifyTargetDomainResponseContent,
    errors: [],
  }) as const;

/** Uploads an artifact to an agent space. Artifacts provide additional context for security testing, such as architecture diagrams, API specifications, or configuration files. */
export const makeAddArtifact = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(addArtifactOperation()),
  );

/** Batch creates security requirements in a customer managed pack. */
export const makeBatchCreateSecurityRequirements = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(
      batchCreateSecurityRequirementsOperation(),
    ),
  );

/** Deletes one or more code reviews from an agent space. */
export const makeBatchDeleteCodeReviews = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(batchDeleteCodeReviewsOperation()),
  );

/** Deletes one or more pentests from an agent space. */
export const makeBatchDeletePentests = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(batchDeletePentestsOperation()),
  );

/** Batch deletes security requirements from a customer managed pack. */
export const makeBatchDeleteSecurityRequirements = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(
      batchDeleteSecurityRequirementsOperation(),
    ),
  );

/** Deletes one or more threat models from an agent space. */
export const makeBatchDeleteThreatModels = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(batchDeleteThreatModelsOperation()),
  );

/** Disassociates a batch of findings from their linked issues. */
export const makeBatchDisassociateFindingIssue = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(
      batchDisassociateFindingIssueOperation(),
    ),
  );

/** Exports a batch of findings to the connected issue tracker as issues. */
export const makeBatchExportFindings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(batchExportFindingsOperation()),
  );

/** Retrieves information about one or more agent spaces. */
export const makeBatchGetAgentSpaces = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(batchGetAgentSpacesOperation()),
  );

/** Retrieves metadata for one or more artifacts in an agent space. */
export const makeBatchGetArtifactMetadata = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(
      batchGetArtifactMetadataOperation(),
    ),
  );

/** Retrieves information about one or more tasks within a code review job. */
export const makeBatchGetCodeReviewJobTasks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(
      batchGetCodeReviewJobTasksOperation(),
    ),
  );

/** Retrieves information about one or more code review jobs in an agent space. */
export const makeBatchGetCodeReviewJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(batchGetCodeReviewJobsOperation()),
  );

/** Retrieves information about one or more code reviews in an agent space. */
export const makeBatchGetCodeReviews = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(batchGetCodeReviewsOperation()),
  );

/** Retrieves information about one or more security findings in an agent space. */
export const makeBatchGetFindings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(batchGetFindingsOperation()),
  );

/** Retrieves information about one or more tasks within a pentest job. */
export const makeBatchGetPentestJobTasks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(batchGetPentestJobTasksOperation()),
  );

/** Retrieves information about one or more pentest jobs in an agent space. */
export const makeBatchGetPentestJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(batchGetPentestJobsOperation()),
  );

/** Retrieves information about one or more pentests in an agent space. */
export const makeBatchGetPentests = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(batchGetPentestsOperation()),
  );

/** Batch retrieves security requirements from a pack. */
export const makeBatchGetSecurityRequirements = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(
      batchGetSecurityRequirementsOperation(),
    ),
  );

/** Retrieves information about one or more target domains. */
export const makeBatchGetTargetDomains = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(batchGetTargetDomainsOperation()),
  );

/** Retrieves information about one or more tasks within a threat model job. */
export const makeBatchGetThreatModelJobTasks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(
      batchGetThreatModelJobTasksOperation(),
    ),
  );

/** Retrieves information about one or more threat model jobs in an agent space. */
export const makeBatchGetThreatModelJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(batchGetThreatModelJobsOperation()),
  );

/** Retrieves information about one or more threat models in an agent space. */
export const makeBatchGetThreatModels = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(batchGetThreatModelsOperation()),
  );

/** Retrieves information about one or more threats. */
export const makeBatchGetThreats = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(batchGetThreatsOperation()),
  );

/** Batch updates security requirements within a customer managed pack. */
export const makeBatchUpdateSecurityRequirements = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(
      batchUpdateSecurityRequirementsOperation(),
    ),
  );

/** Creates a new agent space. An agent space is a dedicated workspace for securing a specific application. */
export const makeCreateAgentSpace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(createAgentSpaceOperation()),
  );

/** Creates a new application. An application is the top-level organizational unit that supports IAM Identity Center integration. */
export const makeCreateApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(createApplicationOperation()),
  );

/** Creates a new code review configuration in an agent space. A code review defines the parameters for automated security-focused code analysis. */
export const makeCreateCodeReview = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(createCodeReviewOperation()),
  );

/** Creates a new integration with a third-party provider, such as GitHub, for code review and remediation. */
export const makeCreateIntegration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(createIntegrationOperation()),
  );

/** Creates a new membership, granting a user access to an agent space within an application. Success means AWS accepted the request. */
export const makeCreateMembership = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(createMembershipOperation()),
  );

/** Creates a new pentest configuration in an agent space. A pentest defines the security test parameters, including target assets, risk type exclusions, and logging configuration. */
export const makeCreatePentest = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(createPentestOperation()),
  );

/** Creates a private connection for reaching a self-hosted provider instance over private networking using Amazon VPC Lattice. */
export const makeCreatePrivateConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(createPrivateConnectionOperation()),
  );

/** Creates a customer managed security requirement pack. */
export const makeCreateSecurityRequirementPack = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(
      createSecurityRequirementPackOperation(),
    ),
  );

/** Creates a new target domain for penetration testing. A target domain is a web domain that must be registered and verified before it can be tested. */
export const makeCreateTargetDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(createTargetDomainOperation()),
  );

/** Creates a new threat under a threat model job. */
export const makeCreateThreat = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(createThreatOperation()),
  );

/** Creates a new threat model configuration in an agent space. A threat model defines the parameters for automated threat analysis. */
export const makeCreateThreatModel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(createThreatModelOperation()),
  );

/** Deletes an agent space and all of its associated resources, including pentests, findings, and artifacts. */
export const makeDeleteAgentSpace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(deleteAgentSpaceOperation()),
  );

/** Deletes an application and its associated configuration, including IAM Identity Center settings. Success means AWS accepted the request. */
export const makeDeleteApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(deleteApplicationOperation()),
  );

/** Deletes an artifact from an agent space. Success means AWS accepted the request. */
export const makeDeleteArtifact = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(deleteArtifactOperation()),
  );

/** Deletes an integration with a third-party provider. Success means AWS accepted the request. */
export const makeDeleteIntegration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(deleteIntegrationOperation()),
  );

/** Deletes a membership, revoking a user's access to an agent space. Success means AWS accepted the request. */
export const makeDeleteMembership = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(deleteMembershipOperation()),
  );

/** Deletes a private connection. */
export const makeDeletePrivateConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(deletePrivateConnectionOperation()),
  );

/** Deletes a customer managed security requirement pack and all its associated security requirements. Success means AWS accepted the request. */
export const makeDeleteSecurityRequirementPack = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(
      deleteSecurityRequirementPackOperation(),
    ),
  );

/** Deletes a target domain registration. After deletion, the domain can no longer be used for penetration testing. */
export const makeDeleteTargetDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(deleteTargetDomainOperation()),
  );

/** Retrieves the details of a private connection. */
export const makeDescribePrivateConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(
      describePrivateConnectionOperation(),
    ),
  );

/** Retrieves information about an application. */
export const makeGetApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(getApplicationOperation()),
  );

/** Retrieves an artifact from an agent space. */
export const makeGetArtifact = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(getArtifactOperation()),
  );

/** Retrieves information about an integration. */
export const makeGetIntegration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(getIntegrationOperation()),
  );

/** Retrieves information about a security requirement pack. */
export const makeGetSecurityRequirementPack = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(
      getSecurityRequirementPackOperation(),
    ),
  );

/** Imports security requirements from uploaded documents into a customer managed security requirement pack. The import process asynchronously extracts and generates structured security requirements from the provided source files. */
export const makeImportSecurityRequirements = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(
      importSecurityRequirementsOperation(),
    ),
  );

/** Initiates the OAuth registration flow with a third-party provider. Returns a redirect URL and CSRF state token for completing the authorization. */
export const makeInitiateProviderRegistration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(
      initiateProviderRegistrationOperation(),
    ),
  );

/** Returns a paginated list of the email MFA messages received for an actor at its server-generated email address, most recent first. This call returns one page. Use listActorMessagesPages to read subsequent pages. */
export const makeListActorMessages = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(listActorMessagesOperation()),
  );

/** Returns a paginated list of agent space summaries in your account. This call returns one page. Use listAgentSpacesPages to read subsequent pages. */
export const makeListAgentSpaces = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(listAgentSpacesOperation()),
  );

/** Returns a paginated list of application summaries in your account. This call returns one page. Use listApplicationsPages to read subsequent pages. */
export const makeListApplications = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(listApplicationsOperation()),
  );

/** Returns a paginated list of artifact summaries for the specified agent space. This call returns one page. Use listArtifactsPages to read subsequent pages. */
export const makeListArtifacts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(listArtifactsOperation()),
  );

/** Returns a paginated list of task summaries for the specified code review job, optionally filtered by step name or category. This call returns one page. Use listCodeReviewJobTasksPages to read subsequent pages. */
export const makeListCodeReviewJobTasks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(listCodeReviewJobTasksOperation()),
  );

/** Returns a paginated list of code review job summaries for the specified code review configuration. This call returns one page. Use listCodeReviewJobsForCodeReviewPages to read subsequent pages. */
export const makeListCodeReviewJobsForCodeReview = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(
      listCodeReviewJobsForCodeReviewOperation(),
    ),
  );

/** Returns a paginated list of code review summaries for the specified agent space. This call returns one page. Use listCodeReviewsPages to read subsequent pages. */
export const makeListCodeReviews = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(listCodeReviewsOperation()),
  );

/** Returns a paginated list of endpoints discovered during a pentest job execution. This call returns one page. Use listDiscoveredEndpointsPages to read subsequent pages. */
export const makeListDiscoveredEndpoints = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(listDiscoveredEndpointsOperation()),
  );

/** Lists the security findings for a pentest job. This call returns one page. Use listFindingsPages to read subsequent pages. */
export const makeListFindings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(listFindingsOperation()),
  );

/** Lists the integrated resources for an agent space, optionally filtered by integration or resource type. This call returns one page. Use listIntegratedResourcesPages to read subsequent pages. */
export const makeListIntegratedResources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(listIntegratedResourcesOperation()),
  );

/** Lists the integrations in your account, optionally filtered by provider or provider type. This call returns one page. Use listIntegrationsPages to read subsequent pages. */
export const makeListIntegrations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(listIntegrationsOperation()),
  );

/** Returns a paginated list of membership summaries for the specified agent space within an application. This call returns one page. Use listMembershipsPages to read subsequent pages. */
export const makeListMemberships = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(listMembershipsOperation()),
  );

/** Returns a paginated list of task summaries for the specified pentest job, optionally filtered by step name or category. This call returns one page. Use listPentestJobTasksPages to read subsequent pages. */
export const makeListPentestJobTasks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(listPentestJobTasksOperation()),
  );

/** Returns a paginated list of pentest job summaries for the specified pentest configuration. This call returns one page. Use listPentestJobsForPentestPages to read subsequent pages. */
export const makeListPentestJobsForPentest = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(
      listPentestJobsForPentestOperation(),
    ),
  );

/** Returns a paginated list of pentest summaries for the specified agent space. This call returns one page. Use listPentestsPages to read subsequent pages. */
export const makeListPentests = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(listPentestsOperation()),
  );

/** Lists the private connections in your account. This call returns one page. Use listPrivateConnectionsPages to read subsequent pages. */
export const makeListPrivateConnections = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(listPrivateConnectionsOperation()),
  );

/** Lists all security requirement packs in the caller's account. This call returns one page. Use listSecurityRequirementPacksPages to read subsequent pages. */
export const makeListSecurityRequirementPacks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(
      listSecurityRequirementPacksOperation(),
    ),
  );

/** Lists security requirements within a pack. This call returns one page. Use listSecurityRequirementsPages to read subsequent pages. */
export const makeListSecurityRequirements = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(
      listSecurityRequirementsOperation(),
    ),
  );

/** Returns the tags associated with the specified resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(listTagsForResourceOperation()),
  );

/** Returns a paginated list of target domain summaries in your account. This call returns one page. Use listTargetDomainsPages to read subsequent pages. */
export const makeListTargetDomains = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(listTargetDomainsOperation()),
  );

/** Returns a paginated list of task summaries for the specified threat model job. This call returns one page. Use listThreatModelJobTasksPages to read subsequent pages. */
export const makeListThreatModelJobTasks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(listThreatModelJobTasksOperation()),
  );

/** Returns a paginated list of threat model job summaries for the specified threat model. This call returns one page. Use listThreatModelJobsPages to read subsequent pages. */
export const makeListThreatModelJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(listThreatModelJobsOperation()),
  );

/** Returns a paginated list of threat model summaries for the specified agent space. This call returns one page. Use listThreatModelsPages to read subsequent pages. */
export const makeListThreatModels = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(listThreatModelsOperation()),
  );

/** Returns a paginated list of threats for a threat model job. This call returns one page. Use listThreatsPages to read subsequent pages. */
export const makeListThreats = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(listThreatsOperation()),
  );

/** Initiates code remediation for one or more security findings. This creates pull requests in integrated repositories to fix the identified vulnerabilities. Success means AWS accepted the request. */
export const makeStartCodeRemediation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(startCodeRemediationOperation()),
  );

/** Starts a new code review job for a code review configuration. The job executes the security-focused code analysis defined in the code review. */
export const makeStartCodeReviewJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(startCodeReviewJobOperation()),
  );

/** Starts a new pentest job for a pentest configuration. The job executes the security tests defined in the pentest. */
export const makeStartPentestJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(startPentestJobOperation()),
  );

/** Starts a new threat model job for a threat model configuration. */
export const makeStartThreatModelJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(startThreatModelJobOperation()),
  );

/** Stops a running code review job. The job transitions to a stopping state and then to stopped after cleanup completes. Success means AWS accepted the request. */
export const makeStopCodeReviewJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(stopCodeReviewJobOperation()),
  );

/** Stops a running pentest job. The job transitions to a stopping state and then to stopped after cleanup completes. Success means AWS accepted the request. */
export const makeStopPentestJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(stopPentestJobOperation()),
  );

/** Stops a running threat model job. Success means AWS accepted the request. */
export const makeStopThreatModelJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(stopThreatModelJobOperation()),
  );

/** Adds tags to a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(tagResourceOperation()),
  );

/** Removes tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(untagResourceOperation()),
  );

/** Updates the configuration of an existing agent space, including its name, description, AWS resources, target domains, and code review settings. */
export const makeUpdateAgentSpace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(updateAgentSpaceOperation()),
  );

/** Updates the configuration of an existing application, including the IAM role and default KMS key. */
export const makeUpdateApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(updateApplicationOperation()),
  );

/** Updates an existing code review configuration. */
export const makeUpdateCodeReview = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(updateCodeReviewOperation()),
  );

/** Updates the status or risk level of a security finding. Success means AWS accepted the request. */
export const makeUpdateFinding = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(updateFindingOperation()),
  );

/** Updates the integrated resources for an agent space, including their capabilities. Success means AWS accepted the request. */
export const makeUpdateIntegratedResources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(
      updateIntegratedResourcesOperation(),
    ),
  );

/** Creates an integration's webhook, or rotates the HMAC signing secret of an existing one. The secret is returned only once, in this response, and cannot be retrieved again. */
export const makeUpdateIntegration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(updateIntegrationOperation()),
  );

/** Updates an existing pentest configuration. */
export const makeUpdatePentest = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(updatePentestOperation()),
  );

/** Updates the certificate associated with a private connection. Certificates can be added or replaced but not removed. */
export const makeUpdatePrivateConnectionCertificate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(
      updatePrivateConnectionCertificateOperation(),
    ),
  );

/** Updates a security requirement pack. For customer managed packs, both metadata and status can be updated. For AWS managed packs, only status can be updated. */
export const makeUpdateSecurityRequirementPack = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(
      updateSecurityRequirementPackOperation(),
    ),
  );

/** Updates the verification method for a target domain. */
export const makeUpdateTargetDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(updateTargetDomainOperation()),
  );

/** Updates a threat. */
export const makeUpdateThreat = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(updateThreatOperation()),
  );

/** Updates an existing threat model configuration. */
export const makeUpdateThreatModel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(updateThreatModelOperation()),
  );

/** Initiates verification of a target domain. This checks whether the domain ownership verification token has been properly configured. */
export const makeVerifyTargetDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityAgentService)(verifyTargetDomainOperation()),
  );

/** The makeSecurityAgentClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSecurityAgentClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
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
    const listPentestJobTasksOperationDefinition =
      listPentestJobTasksOperation();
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
    const listThreatModelJobsOperationDefinition =
      listThreatModelJobsOperation();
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
      batchDeleteThreatModels: bindOperation(
        batchDeleteThreatModelsOperation(),
      ),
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
      batchGetPentestJobTasks: bindOperation(
        batchGetPentestJobTasksOperation(),
      ),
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
      batchGetThreatModelJobs: bindOperation(
        batchGetThreatModelJobsOperation(),
      ),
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
      /** Creates a new membership, granting a user access to an agent space within an application. Success means AWS accepted the request. */
      createMembership: bindOperation(createMembershipOperation()),
      /** Creates a new pentest configuration in an agent space. A pentest defines the security test parameters, including target assets, risk type exclusions, and logging configuration. */
      createPentest: bindOperation(createPentestOperation()),
      /** Creates a private connection for reaching a self-hosted provider instance over private networking using Amazon VPC Lattice. */
      createPrivateConnection: bindOperation(
        createPrivateConnectionOperation(),
      ),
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
      /** Deletes a membership, revoking a user's access to an agent space. Success means AWS accepted the request. */
      deleteMembership: bindOperation(deleteMembershipOperation()),
      /** Deletes a private connection. */
      deletePrivateConnection: bindOperation(
        deletePrivateConnectionOperation(),
      ),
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
      listPentestJobTasks: bindOperation(
        listPentestJobTasksOperationDefinition,
      ),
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
      listThreatModelJobs: bindOperation(
        listThreatModelJobsOperationDefinition,
      ),
      /** Returns a paginated list of threat model summaries for the specified agent space. This call returns one page. Use listThreatModelsPages to read subsequent pages. */
      listThreatModels: bindOperation(listThreatModelsOperationDefinition),
      /** Returns a paginated list of threats for a threat model job. This call returns one page. Use listThreatsPages to read subsequent pages. */
      listThreats: bindOperation(listThreatsOperationDefinition),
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
  },
);
