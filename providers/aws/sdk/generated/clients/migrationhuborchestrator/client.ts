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
  ConflictException as Schemas_ConflictException,
  CreateMigrationWorkflowRequest as Schemas_CreateMigrationWorkflowRequest,
  CreateTemplateRequest as Schemas_CreateTemplateRequest,
  CreateTemplateResponseContent as Schemas_CreateTemplateResponseContent,
  CreateWorkflowResponseContent as Schemas_CreateWorkflowResponseContent,
  CreateWorkflowStepGroupRequest as Schemas_CreateWorkflowStepGroupRequest,
  CreateWorkflowStepGroupResponseContent as Schemas_CreateWorkflowStepGroupResponseContent,
  CreateWorkflowStepRequest as Schemas_CreateWorkflowStepRequest,
  CreateWorkflowStepResponseContent as Schemas_CreateWorkflowStepResponseContent,
  DeleteMigrationWorkflowRequest as Schemas_DeleteMigrationWorkflowRequest,
  DeleteTemplateRequest as Schemas_DeleteTemplateRequest,
  DeleteWorkflowResponseContent as Schemas_DeleteWorkflowResponseContent,
  DeleteWorkflowStepGroupRequest as Schemas_DeleteWorkflowStepGroupRequest,
  DeleteWorkflowStepRequest as Schemas_DeleteWorkflowStepRequest,
  GetMigrationWorkflowRequest as Schemas_GetMigrationWorkflowRequest,
  GetMigrationWorkflowTemplateRequest as Schemas_GetMigrationWorkflowTemplateRequest,
  GetTemplateResponseContent as Schemas_GetTemplateResponseContent,
  GetTemplateStepGroupRequest as Schemas_GetTemplateStepGroupRequest,
  GetTemplateStepGroupResponseContent as Schemas_GetTemplateStepGroupResponseContent,
  GetTemplateStepRequest as Schemas_GetTemplateStepRequest,
  GetTemplateStepResponseContent as Schemas_GetTemplateStepResponseContent,
  GetWorkflowResponseContent as Schemas_GetWorkflowResponseContent,
  GetWorkflowStepGroupRequest as Schemas_GetWorkflowStepGroupRequest,
  GetWorkflowStepGroupResponseContent as Schemas_GetWorkflowStepGroupResponseContent,
  GetWorkflowStepRequest as Schemas_GetWorkflowStepRequest,
  GetWorkflowStepResponseContent as Schemas_GetWorkflowStepResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListMigrationWorkflowsRequest as Schemas_ListMigrationWorkflowsRequest,
  ListMigrationWorkflowTemplatesRequest as Schemas_ListMigrationWorkflowTemplatesRequest,
  ListPluginsRequest as Schemas_ListPluginsRequest,
  ListPluginsResponseContent as Schemas_ListPluginsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ListTemplateStepGroupsRequest as Schemas_ListTemplateStepGroupsRequest,
  ListTemplateStepGroupsResponseContent as Schemas_ListTemplateStepGroupsResponseContent,
  ListTemplateStepsRequest as Schemas_ListTemplateStepsRequest,
  ListTemplateStepsResponseContent as Schemas_ListTemplateStepsResponseContent,
  ListTemplatesResponseContent as Schemas_ListTemplatesResponseContent,
  ListWorkflowStepGroupsRequest as Schemas_ListWorkflowStepGroupsRequest,
  ListWorkflowStepGroupsResponseContent as Schemas_ListWorkflowStepGroupsResponseContent,
  ListWorkflowStepsRequest as Schemas_ListWorkflowStepsRequest,
  ListWorkflowStepsResponseContent as Schemas_ListWorkflowStepsResponseContent,
  ListWorkflowsResponseContent as Schemas_ListWorkflowsResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  RetryWorkflowStepRequest as Schemas_RetryWorkflowStepRequest,
  RetryWorkflowStepResponseContent as Schemas_RetryWorkflowStepResponseContent,
  StartMigrationWorkflowRequest as Schemas_StartMigrationWorkflowRequest,
  StartWorkflowResponseContent as Schemas_StartWorkflowResponseContent,
  StopMigrationWorkflowRequest as Schemas_StopMigrationWorkflowRequest,
  StopWorkflowResponseContent as Schemas_StopWorkflowResponseContent,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateMigrationWorkflowRequest as Schemas_UpdateMigrationWorkflowRequest,
  UpdateTemplateRequest as Schemas_UpdateTemplateRequest,
  UpdateTemplateResponseContent as Schemas_UpdateTemplateResponseContent,
  UpdateWorkflowResponseContent as Schemas_UpdateWorkflowResponseContent,
  UpdateWorkflowStepGroupRequest as Schemas_UpdateWorkflowStepGroupRequest,
  UpdateWorkflowStepGroupResponseContent as Schemas_UpdateWorkflowStepGroupResponseContent,
  UpdateWorkflowStepRequest as Schemas_UpdateWorkflowStepRequest,
  UpdateWorkflowStepResponseContent as Schemas_UpdateWorkflowStepResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const migrationHubOrchestratorService: AwsServiceDefinition = {
  service: "com.amazonaws.migrationhuborchestrator#AWSMigrationHubOrchestrator",
  version: "2021-08-28",
  protocol: "restJson1",
  signingName: "migrationhub-orchestrator",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://migrationhub-orchestrator.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://migrationhub-orchestrator.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://migrationhub-orchestrator.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://migrationhub-orchestrator.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://migrationhub-orchestrator.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://migrationhub-orchestrator.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://migrationhub-orchestrator-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://migrationhub-orchestrator-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://migrationhub-orchestrator-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://migrationhub-orchestrator-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://migrationhub-orchestrator-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://migrationhub-orchestrator-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://migrationhub-orchestrator.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://migrationhub-orchestrator.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://migrationhub-orchestrator.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://migrationhub-orchestrator.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://migrationhub-orchestrator.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://migrationhub-orchestrator.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://migrationhub-orchestrator-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://migrationhub-orchestrator-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://migrationhub-orchestrator-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://migrationhub-orchestrator-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://migrationhub-orchestrator-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://migrationhub-orchestrator-fips.{region}.api.amazonwebservices.eu",
      },
    ],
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

const migrationHubOrchestratorErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: {},
  schema: Schemas_AccessDeniedException,
};

const migrationHubOrchestratorErrorConflictException = {
  name: "ConflictException",
  retryable: {},
  schema: Schemas_ConflictException,
};

const migrationHubOrchestratorErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const migrationHubOrchestratorErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const migrationHubOrchestratorErrorValidationException = {
  name: "ValidationException",
  retryable: {},
  schema: Schemas_ValidationException,
};

const migrationHubOrchestratorErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const createTemplateOperation = () =>
  ({
    name: "CreateTemplate",
    method: "POST",
    path: "/template",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateTemplateRequest.mapFields(
        FxStruct_pick([
          "templateName",
          "clientToken",
          "templateDescription",
          "templateSource",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateTemplateRequest,
    output: Schemas_CreateTemplateResponseContent,
    errors: [
      migrationHubOrchestratorErrorAccessDeniedException,
      migrationHubOrchestratorErrorConflictException,
      migrationHubOrchestratorErrorInternalServerException,
      migrationHubOrchestratorErrorThrottlingException,
      migrationHubOrchestratorErrorValidationException,
    ],
  }) as const;

const createWorkflowOperation = () =>
  ({
    name: "CreateWorkflow",
    method: "POST",
    path: "/migrationworkflow/",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateMigrationWorkflowRequest.mapFields(
        FxStruct_pick([
          "applicationConfigurationId",
          "name",
          "description",
          "stepTargets",
          "templateId",
          "inputParameters",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateMigrationWorkflowRequest,
    output: Schemas_CreateWorkflowResponseContent,
    errors: [
      migrationHubOrchestratorErrorAccessDeniedException,
      migrationHubOrchestratorErrorInternalServerException,
      migrationHubOrchestratorErrorThrottlingException,
      migrationHubOrchestratorErrorValidationException,
    ],
  }) as const;

const createWorkflowStepOperation = () =>
  ({
    name: "CreateWorkflowStep",
    method: "POST",
    path: "/workflowstep",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateWorkflowStepRequest.mapFields(
        FxStruct_pick([
          "outputs",
          "next",
          "stepGroupId",
          "stepActionType",
          "previous",
          "name",
          "description",
          "stepTarget",
          "workflowId",
          "workflowStepAutomationConfiguration",
        ]),
      ),
    },
    input: Schemas_CreateWorkflowStepRequest,
    output: Schemas_CreateWorkflowStepResponseContent,
    errors: [
      migrationHubOrchestratorErrorAccessDeniedException,
      migrationHubOrchestratorErrorInternalServerException,
      migrationHubOrchestratorErrorThrottlingException,
      migrationHubOrchestratorErrorValidationException,
    ],
  }) as const;

const createWorkflowStepGroupOperation = () =>
  ({
    name: "CreateWorkflowStepGroup",
    method: "POST",
    path: "/workflowstepgroups",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateWorkflowStepGroupRequest.mapFields(
        FxStruct_pick([
          "next",
          "previous",
          "name",
          "description",
          "workflowId",
        ]),
      ),
    },
    input: Schemas_CreateWorkflowStepGroupRequest,
    output: Schemas_CreateWorkflowStepGroupResponseContent,
    errors: [
      migrationHubOrchestratorErrorAccessDeniedException,
      migrationHubOrchestratorErrorInternalServerException,
      migrationHubOrchestratorErrorThrottlingException,
      migrationHubOrchestratorErrorValidationException,
    ],
  }) as const;

const deleteTemplateOperation = () =>
  ({
    name: "DeleteTemplate",
    method: "DELETE",
    path: "/template/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteTemplateRequest.mapFields(FxStruct_pick(["id"])),
    },
    input: Schemas_DeleteTemplateRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      migrationHubOrchestratorErrorAccessDeniedException,
      migrationHubOrchestratorErrorInternalServerException,
      migrationHubOrchestratorErrorResourceNotFoundException,
      migrationHubOrchestratorErrorThrottlingException,
      migrationHubOrchestratorErrorValidationException,
    ],
  }) as const;

const deleteWorkflowOperation = () =>
  ({
    name: "DeleteWorkflow",
    method: "DELETE",
    path: "/migrationworkflow/:id",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteMigrationWorkflowRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
    },
    input: Schemas_DeleteMigrationWorkflowRequest,
    output: Schemas_DeleteWorkflowResponseContent,
    errors: [
      migrationHubOrchestratorErrorAccessDeniedException,
      migrationHubOrchestratorErrorInternalServerException,
      migrationHubOrchestratorErrorResourceNotFoundException,
      migrationHubOrchestratorErrorThrottlingException,
      migrationHubOrchestratorErrorValidationException,
    ],
  }) as const;

const deleteWorkflowStepOperation = () =>
  ({
    name: "DeleteWorkflowStep",
    method: "DELETE",
    path: "/workflowstep/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteWorkflowStepRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
      query: Schemas_DeleteWorkflowStepRequest.mapFields(
        FxStruct_pick(["stepGroupId", "workflowId"]),
      ),
    },
    input: Schemas_DeleteWorkflowStepRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      migrationHubOrchestratorErrorAccessDeniedException,
      migrationHubOrchestratorErrorInternalServerException,
      migrationHubOrchestratorErrorResourceNotFoundException,
      migrationHubOrchestratorErrorThrottlingException,
      migrationHubOrchestratorErrorValidationException,
    ],
  }) as const;

const deleteWorkflowStepGroupOperation = () =>
  ({
    name: "DeleteWorkflowStepGroup",
    method: "DELETE",
    path: "/workflowstepgroup/:id",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteWorkflowStepGroupRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
      query: Schemas_DeleteWorkflowStepGroupRequest.mapFields(
        FxStruct_pick(["workflowId"]),
      ),
    },
    input: Schemas_DeleteWorkflowStepGroupRequest,
    output: HttpApiSchema_Empty(202),
    errors: [
      migrationHubOrchestratorErrorAccessDeniedException,
      migrationHubOrchestratorErrorInternalServerException,
      migrationHubOrchestratorErrorResourceNotFoundException,
      migrationHubOrchestratorErrorThrottlingException,
      migrationHubOrchestratorErrorValidationException,
    ],
  }) as const;

const getTemplateOperation = () =>
  ({
    name: "GetTemplate",
    method: "GET",
    path: "/migrationworkflowtemplate/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetMigrationWorkflowTemplateRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
    },
    input: Schemas_GetMigrationWorkflowTemplateRequest,
    output: Schemas_GetTemplateResponseContent,
    errors: [
      migrationHubOrchestratorErrorAccessDeniedException,
      migrationHubOrchestratorErrorInternalServerException,
      migrationHubOrchestratorErrorResourceNotFoundException,
      migrationHubOrchestratorErrorThrottlingException,
    ],
  }) as const;

const getTemplateStepOperation = () =>
  ({
    name: "GetTemplateStep",
    method: "GET",
    path: "/templatestep/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetTemplateStepRequest.mapFields(FxStruct_pick(["id"])),
      query: Schemas_GetTemplateStepRequest.mapFields(
        FxStruct_pick(["stepGroupId", "templateId"]),
      ),
    },
    input: Schemas_GetTemplateStepRequest,
    output: Schemas_GetTemplateStepResponseContent,
    errors: [
      migrationHubOrchestratorErrorAccessDeniedException,
      migrationHubOrchestratorErrorInternalServerException,
      migrationHubOrchestratorErrorResourceNotFoundException,
      migrationHubOrchestratorErrorThrottlingException,
      migrationHubOrchestratorErrorValidationException,
    ],
  }) as const;

const getTemplateStepGroupOperation = () =>
  ({
    name: "GetTemplateStepGroup",
    method: "GET",
    path: "/templates/:templateId/stepgroups/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetTemplateStepGroupRequest.mapFields(
        FxStruct_pick(["id", "templateId"]),
      ),
    },
    input: Schemas_GetTemplateStepGroupRequest,
    output: Schemas_GetTemplateStepGroupResponseContent,
    errors: [
      migrationHubOrchestratorErrorAccessDeniedException,
      migrationHubOrchestratorErrorInternalServerException,
      migrationHubOrchestratorErrorResourceNotFoundException,
      migrationHubOrchestratorErrorThrottlingException,
      migrationHubOrchestratorErrorValidationException,
    ],
  }) as const;

const getWorkflowOperation = () =>
  ({
    name: "GetWorkflow",
    method: "GET",
    path: "/migrationworkflow/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetMigrationWorkflowRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
    },
    input: Schemas_GetMigrationWorkflowRequest,
    output: Schemas_GetWorkflowResponseContent,
    errors: [
      migrationHubOrchestratorErrorAccessDeniedException,
      migrationHubOrchestratorErrorInternalServerException,
      migrationHubOrchestratorErrorResourceNotFoundException,
      migrationHubOrchestratorErrorThrottlingException,
      migrationHubOrchestratorErrorValidationException,
    ],
  }) as const;

const getWorkflowStepOperation = () =>
  ({
    name: "GetWorkflowStep",
    method: "GET",
    path: "/workflowstep/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetWorkflowStepRequest.mapFields(FxStruct_pick(["id"])),
      query: Schemas_GetWorkflowStepRequest.mapFields(
        FxStruct_pick(["stepGroupId", "workflowId"]),
      ),
    },
    input: Schemas_GetWorkflowStepRequest,
    output: Schemas_GetWorkflowStepResponseContent,
    errors: [
      migrationHubOrchestratorErrorAccessDeniedException,
      migrationHubOrchestratorErrorInternalServerException,
      migrationHubOrchestratorErrorResourceNotFoundException,
      migrationHubOrchestratorErrorThrottlingException,
    ],
  }) as const;

const getWorkflowStepGroupOperation = () =>
  ({
    name: "GetWorkflowStepGroup",
    method: "GET",
    path: "/workflowstepgroup/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetWorkflowStepGroupRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
      query: Schemas_GetWorkflowStepGroupRequest.mapFields(
        FxStruct_pick(["workflowId"]),
      ),
    },
    input: Schemas_GetWorkflowStepGroupRequest,
    output: Schemas_GetWorkflowStepGroupResponseContent,
    errors: [
      migrationHubOrchestratorErrorAccessDeniedException,
      migrationHubOrchestratorErrorInternalServerException,
      migrationHubOrchestratorErrorResourceNotFoundException,
      migrationHubOrchestratorErrorThrottlingException,
      migrationHubOrchestratorErrorValidationException,
    ],
  }) as const;

const listPluginsOperation = () =>
  ({
    name: "ListPlugins",
    method: "GET",
    path: "/plugins",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListPluginsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListPluginsRequest,
    output: Schemas_ListPluginsResponseContent,
    errors: [
      migrationHubOrchestratorErrorAccessDeniedException,
      migrationHubOrchestratorErrorInternalServerException,
      migrationHubOrchestratorErrorValidationException,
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
      params: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      migrationHubOrchestratorErrorResourceNotFoundException,
      migrationHubOrchestratorErrorValidationException,
    ],
  }) as const;

const listTemplateStepGroupsOperation = () =>
  ({
    name: "ListTemplateStepGroups",
    method: "GET",
    path: "/templatestepgroups/:templateId",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTemplateStepGroupsRequest.mapFields(
        FxStruct_pick(["templateId"]),
      ),
      query: Schemas_ListTemplateStepGroupsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListTemplateStepGroupsRequest,
    output: Schemas_ListTemplateStepGroupsResponseContent,
    errors: [
      migrationHubOrchestratorErrorAccessDeniedException,
      migrationHubOrchestratorErrorInternalServerException,
      migrationHubOrchestratorErrorResourceNotFoundException,
      migrationHubOrchestratorErrorThrottlingException,
    ],
  }) as const;

const listTemplateStepsOperation = () =>
  ({
    name: "ListTemplateSteps",
    method: "GET",
    path: "/templatesteps",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListTemplateStepsRequest.mapFields(
        FxStruct_pick(["stepGroupId", "maxResults", "nextToken", "templateId"]),
      ),
    },
    input: Schemas_ListTemplateStepsRequest,
    output: Schemas_ListTemplateStepsResponseContent,
    errors: [
      migrationHubOrchestratorErrorAccessDeniedException,
      migrationHubOrchestratorErrorInternalServerException,
      migrationHubOrchestratorErrorResourceNotFoundException,
      migrationHubOrchestratorErrorThrottlingException,
      migrationHubOrchestratorErrorValidationException,
    ],
  }) as const;

const listTemplatesOperation = () =>
  ({
    name: "ListTemplates",
    method: "GET",
    path: "/migrationworkflowtemplates",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListMigrationWorkflowTemplatesRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "name"]),
      ),
    },
    input: Schemas_ListMigrationWorkflowTemplatesRequest,
    output: Schemas_ListTemplatesResponseContent,
    errors: [
      migrationHubOrchestratorErrorAccessDeniedException,
      migrationHubOrchestratorErrorInternalServerException,
      migrationHubOrchestratorErrorThrottlingException,
    ],
  }) as const;

const listWorkflowStepGroupsOperation = () =>
  ({
    name: "ListWorkflowStepGroups",
    method: "GET",
    path: "/workflowstepgroups",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListWorkflowStepGroupsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "workflowId"]),
      ),
    },
    input: Schemas_ListWorkflowStepGroupsRequest,
    output: Schemas_ListWorkflowStepGroupsResponseContent,
    errors: [
      migrationHubOrchestratorErrorAccessDeniedException,
      migrationHubOrchestratorErrorInternalServerException,
      migrationHubOrchestratorErrorResourceNotFoundException,
      migrationHubOrchestratorErrorThrottlingException,
      migrationHubOrchestratorErrorValidationException,
    ],
  }) as const;

const listWorkflowStepsOperation = () =>
  ({
    name: "ListWorkflowSteps",
    method: "GET",
    path: "/workflow/:workflowId/workflowstepgroups/:stepGroupId/workflowsteps",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListWorkflowStepsRequest.mapFields(
        FxStruct_pick(["stepGroupId", "workflowId"]),
      ),
      query: Schemas_ListWorkflowStepsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListWorkflowStepsRequest,
    output: Schemas_ListWorkflowStepsResponseContent,
    errors: [
      migrationHubOrchestratorErrorAccessDeniedException,
      migrationHubOrchestratorErrorInternalServerException,
      migrationHubOrchestratorErrorThrottlingException,
      migrationHubOrchestratorErrorValidationException,
    ],
  }) as const;

const listWorkflowsOperation = () =>
  ({
    name: "ListWorkflows",
    method: "GET",
    path: "/migrationworkflows",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListMigrationWorkflowsRequest.mapFields(
        FxStruct_pick([
          "adsApplicationConfigurationName",
          "maxResults",
          "nextToken",
          "name",
          "templateId",
          "status",
        ]),
      ),
    },
    input: Schemas_ListMigrationWorkflowsRequest,
    output: Schemas_ListWorkflowsResponseContent,
    errors: [
      migrationHubOrchestratorErrorAccessDeniedException,
      migrationHubOrchestratorErrorInternalServerException,
      migrationHubOrchestratorErrorResourceNotFoundException,
      migrationHubOrchestratorErrorThrottlingException,
      migrationHubOrchestratorErrorValidationException,
    ],
  }) as const;

const retryWorkflowStepOperation = () =>
  ({
    name: "RetryWorkflowStep",
    method: "POST",
    path: "/retryworkflowstep/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RetryWorkflowStepRequest.mapFields(FxStruct_pick(["id"])),
      query: Schemas_RetryWorkflowStepRequest.mapFields(
        FxStruct_pick(["stepGroupId", "workflowId"]),
      ),
    },
    input: Schemas_RetryWorkflowStepRequest,
    output: Schemas_RetryWorkflowStepResponseContent,
    errors: [
      migrationHubOrchestratorErrorAccessDeniedException,
      migrationHubOrchestratorErrorInternalServerException,
      migrationHubOrchestratorErrorResourceNotFoundException,
      migrationHubOrchestratorErrorThrottlingException,
    ],
  }) as const;

const startWorkflowOperation = () =>
  ({
    name: "StartWorkflow",
    method: "POST",
    path: "/migrationworkflow/:id/start",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartMigrationWorkflowRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
    },
    input: Schemas_StartMigrationWorkflowRequest,
    output: Schemas_StartWorkflowResponseContent,
    errors: [
      migrationHubOrchestratorErrorAccessDeniedException,
      migrationHubOrchestratorErrorInternalServerException,
      migrationHubOrchestratorErrorResourceNotFoundException,
      migrationHubOrchestratorErrorThrottlingException,
      migrationHubOrchestratorErrorValidationException,
    ],
  }) as const;

const stopWorkflowOperation = () =>
  ({
    name: "StopWorkflow",
    method: "POST",
    path: "/migrationworkflow/:id/stop",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StopMigrationWorkflowRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
    },
    input: Schemas_StopMigrationWorkflowRequest,
    output: Schemas_StopWorkflowResponseContent,
    errors: [
      migrationHubOrchestratorErrorAccessDeniedException,
      migrationHubOrchestratorErrorInternalServerException,
      migrationHubOrchestratorErrorResourceNotFoundException,
      migrationHubOrchestratorErrorThrottlingException,
      migrationHubOrchestratorErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      migrationHubOrchestratorErrorResourceNotFoundException,
      migrationHubOrchestratorErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      migrationHubOrchestratorErrorResourceNotFoundException,
      migrationHubOrchestratorErrorValidationException,
    ],
  }) as const;

const updateTemplateOperation = () =>
  ({
    name: "UpdateTemplate",
    method: "POST",
    path: "/template/:id",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateTemplateRequest.mapFields(FxStruct_pick(["id"])),
      payload: Schemas_UpdateTemplateRequest.mapFields(
        FxStruct_pick(["templateName", "clientToken", "templateDescription"]),
      ),
    },
    input: Schemas_UpdateTemplateRequest,
    output: Schemas_UpdateTemplateResponseContent,
    errors: [
      migrationHubOrchestratorErrorAccessDeniedException,
      migrationHubOrchestratorErrorInternalServerException,
      migrationHubOrchestratorErrorResourceNotFoundException,
      migrationHubOrchestratorErrorThrottlingException,
      migrationHubOrchestratorErrorValidationException,
    ],
  }) as const;

const updateWorkflowOperation = () =>
  ({
    name: "UpdateWorkflow",
    method: "POST",
    path: "/migrationworkflow/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateMigrationWorkflowRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
      payload: Schemas_UpdateMigrationWorkflowRequest.mapFields(
        FxStruct_pick([
          "name",
          "description",
          "stepTargets",
          "inputParameters",
        ]),
      ),
    },
    input: Schemas_UpdateMigrationWorkflowRequest,
    output: Schemas_UpdateWorkflowResponseContent,
    errors: [
      migrationHubOrchestratorErrorAccessDeniedException,
      migrationHubOrchestratorErrorInternalServerException,
      migrationHubOrchestratorErrorResourceNotFoundException,
      migrationHubOrchestratorErrorThrottlingException,
      migrationHubOrchestratorErrorValidationException,
    ],
  }) as const;

const updateWorkflowStepOperation = () =>
  ({
    name: "UpdateWorkflowStep",
    method: "POST",
    path: "/workflowstep/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateWorkflowStepRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
      payload: Schemas_UpdateWorkflowStepRequest.mapFields(
        FxStruct_pick([
          "outputs",
          "next",
          "stepGroupId",
          "stepActionType",
          "previous",
          "name",
          "description",
          "stepTarget",
          "workflowId",
          "workflowStepAutomationConfiguration",
          "status",
        ]),
      ),
    },
    input: Schemas_UpdateWorkflowStepRequest,
    output: Schemas_UpdateWorkflowStepResponseContent,
    errors: [
      migrationHubOrchestratorErrorAccessDeniedException,
      migrationHubOrchestratorErrorInternalServerException,
      migrationHubOrchestratorErrorThrottlingException,
      migrationHubOrchestratorErrorValidationException,
    ],
  }) as const;

const updateWorkflowStepGroupOperation = () =>
  ({
    name: "UpdateWorkflowStepGroup",
    method: "POST",
    path: "/workflowstepgroup/:id",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateWorkflowStepGroupRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
      query: Schemas_UpdateWorkflowStepGroupRequest.mapFields(
        FxStruct_pick(["workflowId"]),
      ),
      payload: Schemas_UpdateWorkflowStepGroupRequest.mapFields(
        FxStruct_pick(["next", "previous", "name", "description"]),
      ),
    },
    input: Schemas_UpdateWorkflowStepGroupRequest,
    output: Schemas_UpdateWorkflowStepGroupResponseContent,
    errors: [
      migrationHubOrchestratorErrorAccessDeniedException,
      migrationHubOrchestratorErrorInternalServerException,
      migrationHubOrchestratorErrorResourceNotFoundException,
      migrationHubOrchestratorErrorThrottlingException,
      migrationHubOrchestratorErrorValidationException,
    ],
  }) as const;

/** Creates a migration workflow template. */
export const makeCreateTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubOrchestratorService)(
      createTemplateOperation(),
    ),
  );

/** Create a workflow to orchestrate your migrations. */
export const makeCreateWorkflow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubOrchestratorService)(
      createWorkflowOperation(),
    ),
  );

/** Create a step in the migration workflow. */
export const makeCreateWorkflowStep = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubOrchestratorService)(
      createWorkflowStepOperation(),
    ),
  );

/** Create a step group in a migration workflow. */
export const makeCreateWorkflowStepGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubOrchestratorService)(
      createWorkflowStepGroupOperation(),
    ),
  );

/** Deletes a migration workflow template. Success means AWS accepted the request. */
export const makeDeleteTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubOrchestratorService)(
      deleteTemplateOperation(),
    ),
  );

/** Delete a migration workflow. You must pause a running workflow in Migration Hub Orchestrator console to delete it. */
export const makeDeleteWorkflow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubOrchestratorService)(
      deleteWorkflowOperation(),
    ),
  );

/** Delete a step in a migration workflow. Pause the workflow to delete a running step. Success means AWS accepted the request. */
export const makeDeleteWorkflowStep = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubOrchestratorService)(
      deleteWorkflowStepOperation(),
    ),
  );

/** Delete a step group in a migration workflow. Success means AWS accepted the request. */
export const makeDeleteWorkflowStepGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubOrchestratorService)(
      deleteWorkflowStepGroupOperation(),
    ),
  );

/** Get the template you want to use for creating a migration workflow. */
export const makeGetTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubOrchestratorService)(getTemplateOperation()),
  );

/** Get a specific step in a template. */
export const makeGetTemplateStep = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubOrchestratorService)(
      getTemplateStepOperation(),
    ),
  );

/** Get a step group in a template. */
export const makeGetTemplateStepGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubOrchestratorService)(
      getTemplateStepGroupOperation(),
    ),
  );

/** Get migration workflow. */
export const makeGetWorkflow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubOrchestratorService)(getWorkflowOperation()),
  );

/** Get a step in the migration workflow. */
export const makeGetWorkflowStep = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubOrchestratorService)(
      getWorkflowStepOperation(),
    ),
  );

/** Get the step group of a migration workflow. */
export const makeGetWorkflowStepGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubOrchestratorService)(
      getWorkflowStepGroupOperation(),
    ),
  );

/** List AWS Migration Hub Orchestrator plugins. This call returns one page. Use listPluginsPages to read subsequent pages. */
export const makeListPlugins = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubOrchestratorService)(listPluginsOperation()),
  );

/** List the tags added to a resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubOrchestratorService)(
      listTagsForResourceOperation(),
    ),
  );

/** List the step groups in a template. This call returns one page. Use listTemplateStepGroupsPages to read subsequent pages. */
export const makeListTemplateStepGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubOrchestratorService)(
      listTemplateStepGroupsOperation(),
    ),
  );

/** List the steps in a template. This call returns one page. Use listTemplateStepsPages to read subsequent pages. */
export const makeListTemplateSteps = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubOrchestratorService)(
      listTemplateStepsOperation(),
    ),
  );

/** List the templates available in Migration Hub Orchestrator to create a migration workflow. This call returns one page. Use listTemplatesPages to read subsequent pages. */
export const makeListTemplates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubOrchestratorService)(
      listTemplatesOperation(),
    ),
  );

/** List the step groups in a migration workflow. This call returns one page. Use listWorkflowStepGroupsPages to read subsequent pages. */
export const makeListWorkflowStepGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubOrchestratorService)(
      listWorkflowStepGroupsOperation(),
    ),
  );

/** List the steps in a workflow. This call returns one page. Use listWorkflowStepsPages to read subsequent pages. */
export const makeListWorkflowSteps = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubOrchestratorService)(
      listWorkflowStepsOperation(),
    ),
  );

/** List the migration workflows. This call returns one page. Use listWorkflowsPages to read subsequent pages. */
export const makeListWorkflows = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubOrchestratorService)(
      listWorkflowsOperation(),
    ),
  );

/** Retry a failed step in a migration workflow. */
export const makeRetryWorkflowStep = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubOrchestratorService)(
      retryWorkflowStepOperation(),
    ),
  );

/** Start a migration workflow. */
export const makeStartWorkflow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubOrchestratorService)(
      startWorkflowOperation(),
    ),
  );

/** Stop an ongoing migration workflow. */
export const makeStopWorkflow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubOrchestratorService)(stopWorkflowOperation()),
  );

/** Tag a resource by specifying its Amazon Resource Name (ARN). Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubOrchestratorService)(tagResourceOperation()),
  );

/** Deletes the tags for a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubOrchestratorService)(
      untagResourceOperation(),
    ),
  );

/** Updates a migration workflow template. */
export const makeUpdateTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubOrchestratorService)(
      updateTemplateOperation(),
    ),
  );

/** Update a migration workflow. */
export const makeUpdateWorkflow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubOrchestratorService)(
      updateWorkflowOperation(),
    ),
  );

/** Update a step in a migration workflow. */
export const makeUpdateWorkflowStep = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubOrchestratorService)(
      updateWorkflowStepOperation(),
    ),
  );

/** Update the step group in a migration workflow. */
export const makeUpdateWorkflowStepGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubOrchestratorService)(
      updateWorkflowStepGroupOperation(),
    ),
  );

/** The makeMigrationHubOrchestratorClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeMigrationHubOrchestratorClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(migrationHubOrchestratorService);
    const bindOperationPages = aws.bindOperationPages(
      migrationHubOrchestratorService,
    );
    const listPluginsOperationDefinition = listPluginsOperation();
    const listTemplateStepGroupsOperationDefinition =
      listTemplateStepGroupsOperation();
    const listTemplateStepsOperationDefinition = listTemplateStepsOperation();
    const listTemplatesOperationDefinition = listTemplatesOperation();
    const listWorkflowStepGroupsOperationDefinition =
      listWorkflowStepGroupsOperation();
    const listWorkflowStepsOperationDefinition = listWorkflowStepsOperation();
    const listWorkflowsOperationDefinition = listWorkflowsOperation();
    return {
      /** Creates a migration workflow template. */
      createTemplate: bindOperation(createTemplateOperation()),
      /** Create a workflow to orchestrate your migrations. */
      createWorkflow: bindOperation(createWorkflowOperation()),
      /** Create a step in the migration workflow. */
      createWorkflowStep: bindOperation(createWorkflowStepOperation()),
      /** Create a step group in a migration workflow. */
      createWorkflowStepGroup: bindOperation(
        createWorkflowStepGroupOperation(),
      ),
      /** Deletes a migration workflow template. Success means AWS accepted the request. */
      deleteTemplate: bindOperation(deleteTemplateOperation()),
      /** Delete a migration workflow. You must pause a running workflow in Migration Hub Orchestrator console to delete it. */
      deleteWorkflow: bindOperation(deleteWorkflowOperation()),
      /** Delete a step in a migration workflow. Pause the workflow to delete a running step. Success means AWS accepted the request. */
      deleteWorkflowStep: bindOperation(deleteWorkflowStepOperation()),
      /** Delete a step group in a migration workflow. Success means AWS accepted the request. */
      deleteWorkflowStepGroup: bindOperation(
        deleteWorkflowStepGroupOperation(),
      ),
      /** Get the template you want to use for creating a migration workflow. */
      getTemplate: bindOperation(getTemplateOperation()),
      /** Get a specific step in a template. */
      getTemplateStep: bindOperation(getTemplateStepOperation()),
      /** Get a step group in a template. */
      getTemplateStepGroup: bindOperation(getTemplateStepGroupOperation()),
      /** Get migration workflow. */
      getWorkflow: bindOperation(getWorkflowOperation()),
      /** Get a step in the migration workflow. */
      getWorkflowStep: bindOperation(getWorkflowStepOperation()),
      /** Get the step group of a migration workflow. */
      getWorkflowStepGroup: bindOperation(getWorkflowStepGroupOperation()),
      /** List AWS Migration Hub Orchestrator plugins. This call returns one page. Use listPluginsPages to read subsequent pages. */
      listPlugins: bindOperation(listPluginsOperationDefinition),
      /** List the tags added to a resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** List the step groups in a template. This call returns one page. Use listTemplateStepGroupsPages to read subsequent pages. */
      listTemplateStepGroups: bindOperation(
        listTemplateStepGroupsOperationDefinition,
      ),
      /** List the steps in a template. This call returns one page. Use listTemplateStepsPages to read subsequent pages. */
      listTemplateSteps: bindOperation(listTemplateStepsOperationDefinition),
      /** List the templates available in Migration Hub Orchestrator to create a migration workflow. This call returns one page. Use listTemplatesPages to read subsequent pages. */
      listTemplates: bindOperation(listTemplatesOperationDefinition),
      /** List the step groups in a migration workflow. This call returns one page. Use listWorkflowStepGroupsPages to read subsequent pages. */
      listWorkflowStepGroups: bindOperation(
        listWorkflowStepGroupsOperationDefinition,
      ),
      /** List the steps in a workflow. This call returns one page. Use listWorkflowStepsPages to read subsequent pages. */
      listWorkflowSteps: bindOperation(listWorkflowStepsOperationDefinition),
      /** List the migration workflows. This call returns one page. Use listWorkflowsPages to read subsequent pages. */
      listWorkflows: bindOperation(listWorkflowsOperationDefinition),
      /** Retry a failed step in a migration workflow. */
      retryWorkflowStep: bindOperation(retryWorkflowStepOperation()),
      /** Start a migration workflow. */
      startWorkflow: bindOperation(startWorkflowOperation()),
      /** Stop an ongoing migration workflow. */
      stopWorkflow: bindOperation(stopWorkflowOperation()),
      /** Tag a resource by specifying its Amazon Resource Name (ARN). Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Deletes the tags for a resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates a migration workflow template. */
      updateTemplate: bindOperation(updateTemplateOperation()),
      /** Update a migration workflow. */
      updateWorkflow: bindOperation(updateWorkflowOperation()),
      /** Update a step in a migration workflow. */
      updateWorkflowStep: bindOperation(updateWorkflowStepOperation()),
      /** Update the step group in a migration workflow. */
      updateWorkflowStepGroup: bindOperation(
        updateWorkflowStepGroupOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPluginsPages: bindOperationPages(listPluginsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTemplateStepGroupsPages: bindOperationPages(
        listTemplateStepGroupsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTemplateStepsPages: bindOperationPages(
        listTemplateStepsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTemplatesPages: bindOperationPages(listTemplatesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listWorkflowStepGroupsPages: bindOperationPages(
        listWorkflowStepGroupsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listWorkflowStepsPages: bindOperationPages(
        listWorkflowStepsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listWorkflowsPages: bindOperationPages(listWorkflowsOperationDefinition),
    };
  },
);
