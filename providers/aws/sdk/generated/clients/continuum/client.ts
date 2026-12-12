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
  AssociateCollectorInput as Schemas_AssociateCollectorInput,
  AssociateCollectorResponseContent as Schemas_AssociateCollectorResponseContent,
  ConflictException as Schemas_ConflictException,
  CreateCodeFindingInput as Schemas_CreateCodeFindingInput,
  CreateCodeFindingResponseContent as Schemas_CreateCodeFindingResponseContent,
  CreateCodeScanInput as Schemas_CreateCodeScanInput,
  CreateCodeScanResponseContent as Schemas_CreateCodeScanResponseContent,
  CreateCollectorInput as Schemas_CreateCollectorInput,
  CreateCollectorResponseContent as Schemas_CreateCollectorResponseContent,
  CreateEnvironmentInput as Schemas_CreateEnvironmentInput,
  CreateEnvironmentResponseContent as Schemas_CreateEnvironmentResponseContent,
  CreateIntegrationInput as Schemas_CreateIntegrationInput,
  CreateIntegrationResponseContent as Schemas_CreateIntegrationResponseContent,
  DeleteCollectorInput as Schemas_DeleteCollectorInput,
  DeleteEnvironmentInput as Schemas_DeleteEnvironmentInput,
  DeleteIntegrationInput as Schemas_DeleteIntegrationInput,
  DisassociateCollectorInput as Schemas_DisassociateCollectorInput,
  GetCodeFindingInput as Schemas_GetCodeFindingInput,
  GetCodeFindingResponseContent as Schemas_GetCodeFindingResponseContent,
  GetCodeIssueArtifactInput as Schemas_GetCodeIssueArtifactInput,
  GetCodeIssueArtifactResponseContent as Schemas_GetCodeIssueArtifactResponseContent,
  GetCodeIssueInput as Schemas_GetCodeIssueInput,
  GetCodeIssueResponseContent as Schemas_GetCodeIssueResponseContent,
  GetCodeScanInput as Schemas_GetCodeScanInput,
  GetCodeScanResponseContent as Schemas_GetCodeScanResponseContent,
  GetCollectorDataAccessAuthorizationInput as Schemas_GetCollectorDataAccessAuthorizationInput,
  GetCollectorInput as Schemas_GetCollectorInput,
  GetCollectorResponseContent as Schemas_GetCollectorResponseContent,
  GetEnvironmentInput as Schemas_GetEnvironmentInput,
  GetEnvironmentResponseContent as Schemas_GetEnvironmentResponseContent,
  GetIntegrationInput as Schemas_GetIntegrationInput,
  GetIntegrationResponseContent as Schemas_GetIntegrationResponseContent,
  GetResourcePolicyInput as Schemas_GetResourcePolicyInput,
  GetResourcePolicyResponseContent as Schemas_GetResourcePolicyResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListAssociatedCollectorsInput as Schemas_ListAssociatedCollectorsInput,
  ListAssociatedCollectorsResponseContent as Schemas_ListAssociatedCollectorsResponseContent,
  ListAssociatedEnvironmentsInput as Schemas_ListAssociatedEnvironmentsInput,
  ListAssociatedEnvironmentsResponseContent as Schemas_ListAssociatedEnvironmentsResponseContent,
  ListCodeFindingsInput as Schemas_ListCodeFindingsInput,
  ListCodeFindingsResponseContent as Schemas_ListCodeFindingsResponseContent,
  ListCodeIssueArtifactsInput as Schemas_ListCodeIssueArtifactsInput,
  ListCodeIssueArtifactsResponseContent as Schemas_ListCodeIssueArtifactsResponseContent,
  ListCodeIssuesInput as Schemas_ListCodeIssuesInput,
  ListCodeIssuesResponseContent as Schemas_ListCodeIssuesResponseContent,
  ListCodeScansInput as Schemas_ListCodeScansInput,
  ListCodeScansResponseContent as Schemas_ListCodeScansResponseContent,
  ListCollectorsInput as Schemas_ListCollectorsInput,
  ListCollectorsResponseContent as Schemas_ListCollectorsResponseContent,
  ListEnvironmentsInput as Schemas_ListEnvironmentsInput,
  ListEnvironmentsResponseContent as Schemas_ListEnvironmentsResponseContent,
  ListIntegrationsInput as Schemas_ListIntegrationsInput,
  ListIntegrationsResponseContent as Schemas_ListIntegrationsResponseContent,
  PutResourcePolicyInput as Schemas_PutResourcePolicyInput,
  PutResourcePolicyResponseContent as Schemas_PutResourcePolicyResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartIntegrationAuthorizationInput as Schemas_StartIntegrationAuthorizationInput,
  StartIntegrationAuthorizationResponseContent as Schemas_StartIntegrationAuthorizationResponseContent,
  ThrottlingException as Schemas_ThrottlingException,
  UpdateCollectorInput as Schemas_UpdateCollectorInput,
  UpdateCollectorResponseContent as Schemas_UpdateCollectorResponseContent,
  UpdateEnvironmentInput as Schemas_UpdateEnvironmentInput,
  UpdateEnvironmentResponseContent as Schemas_UpdateEnvironmentResponseContent,
  UpdateIntegrationInput as Schemas_UpdateIntegrationInput,
  UpdateIntegrationResponseContent as Schemas_UpdateIntegrationResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const continuumService: AwsServiceDefinition = {
  service: "com.amazonaws.continuum#ContinuumControlPlane",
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
  schema: Schemas_AccessDeniedException,
};

const continuumErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const continuumErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const continuumErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const continuumErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_ThrottlingException,
};

const continuumErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const continuumErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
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
      params: Schemas_AssociateCollectorInput.mapFields(
        FxStruct_pick(["environmentId"]),
      ),
      payload: Schemas_AssociateCollectorInput.mapFields(
        FxStruct_pick([
          "clientToken",
          "collectorArn",
          "collectorDataAccessRoleArn",
        ]),
      ),
    },
    input: Schemas_AssociateCollectorInput,
    output: Schemas_AssociateCollectorResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorConflictException,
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
      params: Schemas_CreateCodeFindingInput.mapFields(
        FxStruct_pick(["environmentId"]),
      ),
      payload: Schemas_CreateCodeFindingInput.mapFields(
        FxStruct_pick(["ocsfDocument", "clientToken"]),
      ),
    },
    input: Schemas_CreateCodeFindingInput,
    output: Schemas_CreateCodeFindingResponseContent,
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
      params: Schemas_CreateCodeScanInput.mapFields(
        FxStruct_pick(["environmentId"]),
      ),
      payload: Schemas_CreateCodeScanInput.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
    },
    input: Schemas_CreateCodeScanInput,
    output: Schemas_CreateCodeScanResponseContent,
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
      payload: Schemas_CreateCollectorInput.mapFields(
        FxStruct_pick(["k8ClusterRole", "clientToken", "type"]),
      ),
    },
    input: Schemas_CreateCollectorInput,
    output: Schemas_CreateCollectorResponseContent,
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
      payload: Schemas_CreateEnvironmentInput.mapFields(
        FxStruct_pick(["configuration", "name"]),
      ),
    },
    input: Schemas_CreateEnvironmentInput,
    output: Schemas_CreateEnvironmentResponseContent,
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
      payload: Schemas_CreateIntegrationInput.mapFields(
        FxStruct_pick(["clientToken", "name", "providerConfiguration"]),
      ),
    },
    input: Schemas_CreateIntegrationInput,
    output: Schemas_CreateIntegrationResponseContent,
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
      params: Schemas_DeleteCollectorInput.mapFields(
        FxStruct_pick(["collectorId"]),
      ),
    },
    input: Schemas_DeleteCollectorInput,
    output: HttpApiSchema_Empty(204),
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
      params: Schemas_DeleteEnvironmentInput.mapFields(
        FxStruct_pick(["environmentId"]),
      ),
    },
    input: Schemas_DeleteEnvironmentInput,
    output: HttpApiSchema_Empty(204),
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
      params: Schemas_DeleteIntegrationInput.mapFields(
        FxStruct_pick(["integrationId"]),
      ),
    },
    input: Schemas_DeleteIntegrationInput,
    output: HttpApiSchema_Empty(204),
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
      params: Schemas_DisassociateCollectorInput.mapFields(
        FxStruct_pick(["environmentId"]),
      ),
      payload: Schemas_DisassociateCollectorInput.mapFields(
        FxStruct_pick(["collectorArn"]),
      ),
    },
    input: Schemas_DisassociateCollectorInput,
    output: HttpApiSchema_Empty(204),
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
      params: Schemas_GetCodeFindingInput.mapFields(
        FxStruct_pick(["environmentId", "findingId"]),
      ),
    },
    input: Schemas_GetCodeFindingInput,
    output: Schemas_GetCodeFindingResponseContent,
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
      params: Schemas_GetCodeIssueInput.mapFields(
        FxStruct_pick(["issueId", "environmentId"]),
      ),
    },
    input: Schemas_GetCodeIssueInput,
    output: Schemas_GetCodeIssueResponseContent,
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
      params: Schemas_GetCodeIssueArtifactInput.mapFields(
        FxStruct_pick(["issueId", "environmentId", "artifactId"]),
      ),
    },
    input: Schemas_GetCodeIssueArtifactInput,
    output: Schemas_GetCodeIssueArtifactResponseContent,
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
      params: Schemas_GetCodeScanInput.mapFields(
        FxStruct_pick(["environmentId", "scanRunId"]),
      ),
    },
    input: Schemas_GetCodeScanInput,
    output: Schemas_GetCodeScanResponseContent,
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
      params: Schemas_GetCollectorInput.mapFields(
        FxStruct_pick(["collectorId"]),
      ),
    },
    input: Schemas_GetCollectorInput,
    output: Schemas_GetCollectorResponseContent,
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
      params: Schemas_GetCollectorDataAccessAuthorizationInput.mapFields(
        FxStruct_pick(["collectorId"]),
      ),
      query: Schemas_GetCollectorDataAccessAuthorizationInput.mapFields(
        FxStruct_pick(["accountId", "environmentArn"]),
      ),
    },
    input: Schemas_GetCollectorDataAccessAuthorizationInput,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_GetEnvironmentInput.mapFields(
        FxStruct_pick(["environmentId"]),
      ),
    },
    input: Schemas_GetEnvironmentInput,
    output: Schemas_GetEnvironmentResponseContent,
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
      params: Schemas_GetIntegrationInput.mapFields(
        FxStruct_pick(["integrationId"]),
      ),
    },
    input: Schemas_GetIntegrationInput,
    output: Schemas_GetIntegrationResponseContent,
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
      query: Schemas_GetResourcePolicyInput.mapFields(FxStruct_pick(["arn"])),
    },
    input: Schemas_GetResourcePolicyInput,
    output: Schemas_GetResourcePolicyResponseContent,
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
      params: Schemas_ListAssociatedCollectorsInput.mapFields(
        FxStruct_pick(["environmentId"]),
      ),
      query: Schemas_ListAssociatedCollectorsInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListAssociatedCollectorsInput,
    output: Schemas_ListAssociatedCollectorsResponseContent,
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
      params: Schemas_ListAssociatedEnvironmentsInput.mapFields(
        FxStruct_pick(["collectorId"]),
      ),
      query: Schemas_ListAssociatedEnvironmentsInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListAssociatedEnvironmentsInput,
    output: Schemas_ListAssociatedEnvironmentsResponseContent,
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
      params: Schemas_ListCodeFindingsInput.mapFields(
        FxStruct_pick(["environmentId"]),
      ),
      query: Schemas_ListCodeFindingsInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListCodeFindingsInput,
    output: Schemas_ListCodeFindingsResponseContent,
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
      params: Schemas_ListCodeIssueArtifactsInput.mapFields(
        FxStruct_pick(["issueId", "environmentId"]),
      ),
      query: Schemas_ListCodeIssueArtifactsInput.mapFields(
        FxStruct_pick(["artifactType", "maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListCodeIssueArtifactsInput,
    output: Schemas_ListCodeIssueArtifactsResponseContent,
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
      params: Schemas_ListCodeIssuesInput.mapFields(
        FxStruct_pick(["environmentId"]),
      ),
      query: Schemas_ListCodeIssuesInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListCodeIssuesInput,
    output: Schemas_ListCodeIssuesResponseContent,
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
      params: Schemas_ListCodeScansInput.mapFields(
        FxStruct_pick(["environmentId"]),
      ),
      query: Schemas_ListCodeScansInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListCodeScansInput,
    output: Schemas_ListCodeScansResponseContent,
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
    input: Schemas_ListCollectorsInput,
    output: Schemas_ListCollectorsResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorInternalServerException,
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
      query: Schemas_ListEnvironmentsInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListEnvironmentsInput,
    output: Schemas_ListEnvironmentsResponseContent,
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
      query: Schemas_ListIntegrationsInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListIntegrationsInput,
    output: Schemas_ListIntegrationsResponseContent,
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
      payload: Schemas_PutResourcePolicyInput.mapFields(
        FxStruct_pick(["expectedRevisionId", "arn", "policy"]),
      ),
    },
    input: Schemas_PutResourcePolicyInput,
    output: Schemas_PutResourcePolicyResponseContent,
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
      payload: Schemas_StartIntegrationAuthorizationInput.mapFields(
        FxStruct_pick(["name", "providerType"]),
      ),
    },
    input: Schemas_StartIntegrationAuthorizationInput,
    output: Schemas_StartIntegrationAuthorizationResponseContent,
    errors: [
      continuumErrorAccessDeniedException,
      continuumErrorConflictException,
      continuumErrorInternalServerException,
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
      params: Schemas_UpdateCollectorInput.mapFields(
        FxStruct_pick(["collectorId"]),
      ),
      payload: Schemas_UpdateCollectorInput.mapFields(
        FxStruct_pick(["k8ClusterRole", "name"]),
      ),
    },
    input: Schemas_UpdateCollectorInput,
    output: Schemas_UpdateCollectorResponseContent,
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
      params: Schemas_UpdateEnvironmentInput.mapFields(
        FxStruct_pick(["environmentId"]),
      ),
      payload: Schemas_UpdateEnvironmentInput.mapFields(
        FxStruct_pick(["configuration", "name"]),
      ),
    },
    input: Schemas_UpdateEnvironmentInput,
    output: Schemas_UpdateEnvironmentResponseContent,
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
      params: Schemas_UpdateIntegrationInput.mapFields(
        FxStruct_pick(["integrationId"]),
      ),
      payload: Schemas_UpdateIntegrationInput.mapFields(
        FxStruct_pick(["providerConfiguration"]),
      ),
    },
    input: Schemas_UpdateIntegrationInput,
    output: Schemas_UpdateIntegrationResponseContent,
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
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(associateCollectorOperation()),
  );

/** Ingests a customer-supplied security finding into an environment. Continuum validates the document synchronously against the required overlay fields for the declared format; invalid documents are rejected with a ValidationException. The maximum accepted document size is 256 KB. The environment must have a source configured, and the finding must identify a code location so Continuum can tie it to a repository in the environment's build. Continuum assigns a findingId and stores the verbatim document. When no successful build yet contains the finding's repository, the finding stays SUBMITTED until the next successful build; if that build does not contain it either, the finding is DISCARDED with discardReason SOURCE_REPO_NOT_FOUND. */
export const makeCreateCodeFinding = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(createCodeFindingOperation()),
  );

/** Creates an explicit scan request for one environment. CP creates durable work before any queue delivery occurs. Retrying a request that succeeded, with the same clientToken on the same environment, returns the original scan instead of starting another one. Token handling is not yet atomic: requests with the same token that run at the same time, or a retry after a request that failed partway through, can leave an additional scan, which may end in the FAILED state with a message that it was superseded. Deleting the environment makes its tokens unusable; a later request with one of them returns ResourceNotFoundException. Each environment can have a limited number of scans in progress at the same time. Once that limit is enforced, a request that would exceed it returns ServiceQuotaExceededException; wait for a scan to finish (ListCodeScans shows each scan's status), then retry. */
export const makeCreateCodeScan = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(createCodeScanOperation()),
  );

/** Creates the Collector for the caller's account. Provisions an AWS Config service-linked recorder using the caller's federated access session and begins recording infrastructure changes. */
export const makeCreateCollector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(createCollectorOperation()),
  );

/** Creates an environment and starts its validation and any requested provisioning. Storage provisioning and dependency checks may continue after the initial 201 response; use GetEnvironment to observe completion. */
export const makeCreateEnvironment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(createEnvironmentOperation()),
  );

/** Creates a new integration with an external source provider. Repeating an identical request with the same clientToken returns the original integrationId, integrationArn, and createdAt. Token records are retained for eight hours after success or terminal failure, including after the integration is deleted; replaying a deleted integration's token does not recreate it. An identical request with a retained terminal failure returns the recorded error. Reusing a token with different parameters returns ValidationException. A fresh token starts a new create attempt; if the name is already owned by another integration, ConflictException includes that integration's identifier. An attempt still in progress may return ThrottlingException with retryAfterSeconds set to 1; retry with the same token and identical parameters. GitHub authorization codes are single use. Retry an unresolved attempt with its original token and unchanged parameters first. If the service reports a terminal failure, an expired attempt, or a successful token exchange whose integration could not be saved, restart GitHub authorization with a fresh token and authorization code. The service does not checkpoint provider results for recovery by another request. */
export const makeCreateIntegration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(createIntegrationOperation()),
  );

/** Deletes the Collector for the caller's account. The Collector first enters PENDING_DELETION, then the service removes its schedule, AWS Config service-linked recorder, versioned S3 bucket, KMS key, and persisted record. Success means AWS accepted the request. */
export const makeDeleteCollector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(deleteCollectorOperation()),
  );

/** Deletes an environment and its associated resources. Success means AWS accepted the request. */
export const makeDeleteEnvironment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(deleteEnvironmentOperation()),
  );

/** Deletes an integration and releases its name and account quota. Its retained CreateIntegration token receipt can still replay the original result without recreating the integration. Shared provider registrations are retained: deleting one integration does not remove provider access used by another integration. A fresh GitHub CreateIntegration attempt requires a fresh OAuth authorization code and a new clientToken. Success means AWS accepted the request. */
export const makeDeleteIntegration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(deleteIntegrationOperation()),
  );

/** Removes one Collector association from this Environment, preserving its other associations. The stored Collector data-access role is cleared when no Collector associations remain. The Environment owner must have permission to disassociate. A current Collector access grant is not required, and the Collector does not need to remain active or present, so stale or revoked associations can be cleaned up. Success means AWS accepted the request. */
export const makeDisassociateCollector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(disassociateCollectorOperation()),
  );

/** Retrieves the current state and details of a finding. */
export const makeGetCodeFinding = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(getCodeFindingOperation()),
  );

/** Retrieves the current state and details of an issue. */
export const makeGetCodeIssue = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(getCodeIssueOperation()),
  );

/** Retrieves one immutable artifact attached to an issue, including its content. */
export const makeGetCodeIssueArtifact = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(getCodeIssueArtifactOperation()),
  );

/** Retrieves one customer-visible environment scan. */
export const makeGetCodeScan = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(getCodeScanOperation()),
  );

/** Retrieves the current state of the Collector for the caller's account. */
export const makeGetCollector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(getCollectorOperation()),
  );

/** Authorizes an Environment's access to a Collector's data. Continuum calls this operation with the Environment's Collector data-access role before it reads the Collector's inventory, so grant continuum:GetCollectorDataAccessAuthorization to that role and, for a Collector in another account, in the Collector's resource policy. The operation evaluates the action against the exact Collector ARN and the Collector's current resource policy using IAM and the caller's authenticated request context, with environmentArn as the continuum:EnvironmentArn condition key. A successful request returns HTTP 200 with no response members. If access is not granted, the operation returns AccessDeniedException without disclosing Collector existence, ownership, or the policy layer that denied access. The service does not reinterpret the policy using only an account ID. Success means AWS accepted the request. */
export const makeGetCollectorDataAccessAuthorization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(
      getCollectorDataAccessAuthorizationOperation(),
    ),
  );

/** Retrieves the current state and configuration of an environment. */
export const makeGetEnvironment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(getEnvironmentOperation()),
  );

/** Retrieves information about an integration. */
export const makeGetIntegration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(getIntegrationOperation()),
  );

/** Retrieves the resource policy attached to a Continuum resource. */
export const makeGetResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(getResourcePolicyOperation()),
  );

/** Lists the Collectors currently associated with one Environment in ascending collectorId order. Each entry carries the Collector ARN, so a listed association can be passed straight to DisassociateCollector, including when the Collector belongs to another account. An association recorded before Continuum persisted the ARN is omitted from the response, because without the ARN it cannot be acted on. This call returns one page. Use listAssociatedCollectorsPages to read subsequent pages. */
export const makeListAssociatedCollectors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(listAssociatedCollectorsOperation()),
  );

/** Lists the Environments currently associated with one Collector in lexicographically ascending environmentArn order. The ARN identifies each Environment across accounts within the Collector's Region. This call returns one page. Use listAssociatedEnvironmentsPages to read subsequent pages. */
export const makeListAssociatedEnvironments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(listAssociatedEnvironmentsOperation()),
  );

/** Lists the findings in an environment in descending findingId order. This call returns one page. Use listCodeFindingsPages to read subsequent pages. */
export const makeListCodeFindings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(listCodeFindingsOperation()),
  );

/** Lists the artifacts attached to an issue in descending artifactId order. Content is returned by GetCodeIssueArtifact. This call returns one page. Use listCodeIssueArtifactsPages to read subsequent pages. */
export const makeListCodeIssueArtifacts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(listCodeIssueArtifactsOperation()),
  );

/** Lists the issues in an environment in descending issueId order. This call returns one page. Use listCodeIssuesPages to read subsequent pages. */
export const makeListCodeIssues = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(listCodeIssuesOperation()),
  );

/** Lists customer-visible scans for one environment in descending scanRunId order. This call returns one page. Use listCodeScansPages to read subsequent pages. */
export const makeListCodeScans = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(listCodeScansOperation()),
  );

/** Lists the Collectors owned by the authenticated caller's account, including a Collector whose deletion is in progress. A Collector that is still being created is omitted. The account-scoped Collector quota currently permits at most one result, so no result ordering applies. */
export const makeListCollectors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(listCollectorsOperation()),
  );

/** Lists all environments in your account in descending environmentId order. This complete-inventory operation intentionally has no response filters; see the input documentation for the API standards justification. This call returns one page. Use listEnvironmentsPages to read subsequent pages. */
export const makeListEnvironments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(listEnvironmentsOperation()),
  );

/** Lists the integrations in your account in descending integrationId order. This call returns one page. Use listIntegrationsPages to read subsequent pages. */
export const makeListIntegrations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(listIntegrationsOperation()),
  );

/** Creates or replaces the resource policy attached to a Continuum resource. */
export const makePutResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(putResourcePolicyOperation()),
  );

/** Starts an OAuth authorization for a new integration and returns the values the caller sends to the provider's authorization endpoint. The authorization belongs to the calling AWS account, can be redeemed once by CreateIntegration from that same account, and expires after ten minutes. */
export const makeStartIntegrationAuthorization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(
      startIntegrationAuthorizationOperation(),
    ),
  );

/** Updates the customer-controlled mutable properties of a Collector. Only the name and Kubernetes cluster IAM role can be changed. */
export const makeUpdateCollector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(updateCollectorOperation()),
  );

/** Updates the customer-controlled mutable properties of an environment. Only the name, the environment's S3 integration source and repository selections, its scan frequency, its network policy, and its patch creation policy can be changed. */
export const makeUpdateEnvironment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(updateEnvironmentOperation()),
  );

/** Rotates the credentials used by an Amazon S3 integration. Only S3 integrations can be updated; GitHub integrations cannot be modified. The integration's name, provider type, and bucket remain fixed. The caller must have iam:PassRole permission for the supplied role, including when only the external ID changes. Continuum verifies that the role can be assumed with the requested external ID and can access the existing bucket before saving both credentials atomically. Omitting externalId preserves its current value. Repeating both current credentials leaves updatedAt unchanged, but still requires authorization and access validation. */
export const makeUpdateIntegration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(continuumService)(updateIntegrationOperation()),
  );

/** The makeContinuumClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeContinuumClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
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
    const listEnvironmentsOperationDefinition = listEnvironmentsOperation();
    const listIntegrationsOperationDefinition = listIntegrationsOperation();
    return {
      /** Associates one Collector with this Environment and configures the customer role Continuum uses to authorize access to associated Collector data. The caller must have permission on the Environment and permission to pass the role. Continuum assumes the supplied role and calls GetCollectorDataAccessAuthorization on the requested Collector; only a successful authorization response permits the association. The caller does not need Collector data-access permission. The Environment retains its other Collector associations. Calling again with an existing association is safe and does not create a duplicate. */
      associateCollector: bindOperation(associateCollectorOperation()),
      /** Ingests a customer-supplied security finding into an environment. Continuum validates the document synchronously against the required overlay fields for the declared format; invalid documents are rejected with a ValidationException. The maximum accepted document size is 256 KB. The environment must have a source configured, and the finding must identify a code location so Continuum can tie it to a repository in the environment's build. Continuum assigns a findingId and stores the verbatim document. When no successful build yet contains the finding's repository, the finding stays SUBMITTED until the next successful build; if that build does not contain it either, the finding is DISCARDED with discardReason SOURCE_REPO_NOT_FOUND. */
      createCodeFinding: bindOperation(createCodeFindingOperation()),
      /** Creates an explicit scan request for one environment. CP creates durable work before any queue delivery occurs. Retrying a request that succeeded, with the same clientToken on the same environment, returns the original scan instead of starting another one. Token handling is not yet atomic: requests with the same token that run at the same time, or a retry after a request that failed partway through, can leave an additional scan, which may end in the FAILED state with a message that it was superseded. Deleting the environment makes its tokens unusable; a later request with one of them returns ResourceNotFoundException. Each environment can have a limited number of scans in progress at the same time. Once that limit is enforced, a request that would exceed it returns ServiceQuotaExceededException; wait for a scan to finish (ListCodeScans shows each scan's status), then retry. */
      createCodeScan: bindOperation(createCodeScanOperation()),
      /** Creates the Collector for the caller's account. Provisions an AWS Config service-linked recorder using the caller's federated access session and begins recording infrastructure changes. */
      createCollector: bindOperation(createCollectorOperation()),
      /** Creates an environment and starts its validation and any requested provisioning. Storage provisioning and dependency checks may continue after the initial 201 response; use GetEnvironment to observe completion. */
      createEnvironment: bindOperation(createEnvironmentOperation()),
      /** Creates a new integration with an external source provider. Repeating an identical request with the same clientToken returns the original integrationId, integrationArn, and createdAt. Token records are retained for eight hours after success or terminal failure, including after the integration is deleted; replaying a deleted integration's token does not recreate it. An identical request with a retained terminal failure returns the recorded error. Reusing a token with different parameters returns ValidationException. A fresh token starts a new create attempt; if the name is already owned by another integration, ConflictException includes that integration's identifier. An attempt still in progress may return ThrottlingException with retryAfterSeconds set to 1; retry with the same token and identical parameters. GitHub authorization codes are single use. Retry an unresolved attempt with its original token and unchanged parameters first. If the service reports a terminal failure, an expired attempt, or a successful token exchange whose integration could not be saved, restart GitHub authorization with a fresh token and authorization code. The service does not checkpoint provider results for recovery by another request. */
      createIntegration: bindOperation(createIntegrationOperation()),
      /** Deletes the Collector for the caller's account. The Collector first enters PENDING_DELETION, then the service removes its schedule, AWS Config service-linked recorder, versioned S3 bucket, KMS key, and persisted record. Success means AWS accepted the request. */
      deleteCollector: bindOperation(deleteCollectorOperation()),
      /** Deletes an environment and its associated resources. Success means AWS accepted the request. */
      deleteEnvironment: bindOperation(deleteEnvironmentOperation()),
      /** Deletes an integration and releases its name and account quota. Its retained CreateIntegration token receipt can still replay the original result without recreating the integration. Shared provider registrations are retained: deleting one integration does not remove provider access used by another integration. A fresh GitHub CreateIntegration attempt requires a fresh OAuth authorization code and a new clientToken. Success means AWS accepted the request. */
      deleteIntegration: bindOperation(deleteIntegrationOperation()),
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
      /** Retrieves the resource policy attached to a Continuum resource. */
      getResourcePolicy: bindOperation(getResourcePolicyOperation()),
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
      /** Lists all environments in your account in descending environmentId order. This complete-inventory operation intentionally has no response filters; see the input documentation for the API standards justification. This call returns one page. Use listEnvironmentsPages to read subsequent pages. */
      listEnvironments: bindOperation(listEnvironmentsOperationDefinition),
      /** Lists the integrations in your account in descending integrationId order. This call returns one page. Use listIntegrationsPages to read subsequent pages. */
      listIntegrations: bindOperation(listIntegrationsOperationDefinition),
      /** Creates or replaces the resource policy attached to a Continuum resource. */
      putResourcePolicy: bindOperation(putResourcePolicyOperation()),
      /** Starts an OAuth authorization for a new integration and returns the values the caller sends to the provider's authorization endpoint. The authorization belongs to the calling AWS account, can be redeemed once by CreateIntegration from that same account, and expires after ten minutes. */
      startIntegrationAuthorization: bindOperation(
        startIntegrationAuthorizationOperation(),
      ),
      /** Updates the customer-controlled mutable properties of a Collector. Only the name and Kubernetes cluster IAM role can be changed. */
      updateCollector: bindOperation(updateCollectorOperation()),
      /** Updates the customer-controlled mutable properties of an environment. Only the name, the environment's S3 integration source and repository selections, its scan frequency, its network policy, and its patch creation policy can be changed. */
      updateEnvironment: bindOperation(updateEnvironmentOperation()),
      /** Rotates the credentials used by an Amazon S3 integration. Only S3 integrations can be updated; GitHub integrations cannot be modified. The integration's name, provider type, and bucket remain fixed. The caller must have iam:PassRole permission for the supplied role, including when only the external ID changes. Continuum verifies that the role can be assumed with the requested external ID and can access the existing bucket before saving both credentials atomically. Omitting externalId preserves its current value. Repeating both current credentials leaves updatedAt unchanged, but still requires authorization and access validation. */
      updateIntegration: bindOperation(updateIntegrationOperation()),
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
      listCodeIssuesPages: bindOperationPages(
        listCodeIssuesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCodeScansPages: bindOperationPages(listCodeScansOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEnvironmentsPages: bindOperationPages(
        listEnvironmentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listIntegrationsPages: bindOperationPages(
        listIntegrationsOperationDefinition,
      ),
    };
  },
);
