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
  CreateActRequest as Schemas_CreateActRequest,
  CreateActResponseContent as Schemas_CreateActResponseContent,
  CreateSessionRequest as Schemas_CreateSessionRequest,
  CreateSessionResponseContent as Schemas_CreateSessionResponseContent,
  CreateWorkflowDefinitionRequest as Schemas_CreateWorkflowDefinitionRequest,
  CreateWorkflowDefinitionResponseContent as Schemas_CreateWorkflowDefinitionResponseContent,
  CreateWorkflowRunRequest as Schemas_CreateWorkflowRunRequest,
  CreateWorkflowRunResponseContent as Schemas_CreateWorkflowRunResponseContent,
  DeleteWorkflowDefinitionRequest as Schemas_DeleteWorkflowDefinitionRequest,
  DeleteWorkflowDefinitionResponseContent as Schemas_DeleteWorkflowDefinitionResponseContent,
  DeleteWorkflowRunRequest as Schemas_DeleteWorkflowRunRequest,
  DeleteWorkflowRunResponseContent as Schemas_DeleteWorkflowRunResponseContent,
  GetWorkflowDefinitionRequest as Schemas_GetWorkflowDefinitionRequest,
  GetWorkflowDefinitionResponseContent as Schemas_GetWorkflowDefinitionResponseContent,
  GetWorkflowRunRequest as Schemas_GetWorkflowRunRequest,
  GetWorkflowRunResponseContent as Schemas_GetWorkflowRunResponseContent,
  InternalServerException as Schemas_InternalServerException,
  InvokeActStepRequest as Schemas_InvokeActStepRequest,
  InvokeActStepResponseContent as Schemas_InvokeActStepResponseContent,
  ListActsRequest as Schemas_ListActsRequest,
  ListActsResponseContent as Schemas_ListActsResponseContent,
  ListModelsRequest as Schemas_ListModelsRequest,
  ListModelsResponseContent as Schemas_ListModelsResponseContent,
  ListSessionsRequest as Schemas_ListSessionsRequest,
  ListSessionsResponseContent as Schemas_ListSessionsResponseContent,
  ListWorkflowDefinitionsRequest as Schemas_ListWorkflowDefinitionsRequest,
  ListWorkflowDefinitionsResponseContent as Schemas_ListWorkflowDefinitionsResponseContent,
  ListWorkflowRunsRequest as Schemas_ListWorkflowRunsRequest,
  ListWorkflowRunsResponseContent as Schemas_ListWorkflowRunsResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  ThrottlingException as Schemas_ThrottlingException,
  UpdateActRequest as Schemas_UpdateActRequest,
  UpdateWorkflowRunRequest as Schemas_UpdateWorkflowRunRequest,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const novaActService: AwsServiceDefinition = {
  service: "com.amazonaws.novaact#AmazonNovaAgentsDataPlane",
  version: "2025-08-22",
  protocol: "restJson1",
  signingName: "nova-act",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://nova-act.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://nova-act.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://nova-act.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://nova-act.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://nova-act.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://nova-act.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://nova-act-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://nova-act-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://nova-act-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://nova-act-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://nova-act-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://nova-act-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://nova-act.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://nova-act.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://nova-act.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://nova-act.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://nova-act.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://nova-act.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://nova-act-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://nova-act-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://nova-act-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://nova-act-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://nova-act-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://nova-act-fips.{region}.api.amazonwebservices.eu",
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

const novaActErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const novaActErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const novaActErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const novaActErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const novaActErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const novaActErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_ThrottlingException,
};

const novaActErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const createActOperation = () =>
  ({
    name: "CreateAct",
    method: "PUT",
    path: "/workflow-definitions/:workflowDefinitionName/workflow-runs/:workflowRunId/sessions/:sessionId/acts",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateActRequest.mapFields(
        FxStruct_pick(["workflowDefinitionName", "sessionId", "workflowRunId"]),
      ),
      payload: Schemas_CreateActRequest.mapFields(
        FxStruct_pick(["task", "clientToken", "toolSpecs"]),
      ),
    },
    input: Schemas_CreateActRequest,
    output: Schemas_CreateActResponseContent,
    errors: [
      novaActErrorAccessDeniedException,
      novaActErrorConflictException,
      novaActErrorInternalServerException,
      novaActErrorResourceNotFoundException,
      novaActErrorServiceQuotaExceededException,
      novaActErrorThrottlingException,
      novaActErrorValidationException,
    ],
  }) as const;

const createSessionOperation = () =>
  ({
    name: "CreateSession",
    method: "PUT",
    path: "/workflow-definitions/:workflowDefinitionName/workflow-runs/:workflowRunId/sessions",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateSessionRequest.mapFields(
        FxStruct_pick(["workflowDefinitionName", "workflowRunId"]),
      ),
      payload: Schemas_CreateSessionRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
    },
    input: Schemas_CreateSessionRequest,
    output: Schemas_CreateSessionResponseContent,
    errors: [
      novaActErrorAccessDeniedException,
      novaActErrorConflictException,
      novaActErrorInternalServerException,
      novaActErrorResourceNotFoundException,
      novaActErrorServiceQuotaExceededException,
      novaActErrorThrottlingException,
      novaActErrorValidationException,
    ],
  }) as const;

const createWorkflowDefinitionOperation = () =>
  ({
    name: "CreateWorkflowDefinition",
    method: "PUT",
    path: "/workflow-definitions",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateWorkflowDefinitionRequest.mapFields(
        FxStruct_pick(["exportConfig", "clientToken", "name", "description"]),
      ),
    },
    input: Schemas_CreateWorkflowDefinitionRequest,
    output: Schemas_CreateWorkflowDefinitionResponseContent,
    errors: [
      novaActErrorAccessDeniedException,
      novaActErrorConflictException,
      novaActErrorInternalServerException,
      novaActErrorServiceQuotaExceededException,
      novaActErrorThrottlingException,
      novaActErrorValidationException,
    ],
  }) as const;

const createWorkflowRunOperation = () =>
  ({
    name: "CreateWorkflowRun",
    method: "PUT",
    path: "/workflow-definitions/:workflowDefinitionName/workflow-runs",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateWorkflowRunRequest.mapFields(
        FxStruct_pick(["workflowDefinitionName"]),
      ),
      payload: Schemas_CreateWorkflowRunRequest.mapFields(
        FxStruct_pick(["logGroupName", "modelId", "clientToken", "clientInfo"]),
      ),
    },
    input: Schemas_CreateWorkflowRunRequest,
    output: Schemas_CreateWorkflowRunResponseContent,
    errors: [
      novaActErrorAccessDeniedException,
      novaActErrorConflictException,
      novaActErrorInternalServerException,
      novaActErrorResourceNotFoundException,
      novaActErrorThrottlingException,
      novaActErrorValidationException,
    ],
  }) as const;

const deleteWorkflowDefinitionOperation = () =>
  ({
    name: "DeleteWorkflowDefinition",
    method: "DELETE",
    path: "/workflow-definitions/:workflowDefinitionName",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteWorkflowDefinitionRequest.mapFields(
        FxStruct_pick(["workflowDefinitionName"]),
      ),
    },
    input: Schemas_DeleteWorkflowDefinitionRequest,
    output: Schemas_DeleteWorkflowDefinitionResponseContent,
    errors: [
      novaActErrorAccessDeniedException,
      novaActErrorConflictException,
      novaActErrorInternalServerException,
      novaActErrorResourceNotFoundException,
      novaActErrorThrottlingException,
      novaActErrorValidationException,
    ],
  }) as const;

const deleteWorkflowRunOperation = () =>
  ({
    name: "DeleteWorkflowRun",
    method: "DELETE",
    path: "/workflow-definitions/:workflowDefinitionName/workflow-runs/:workflowRunId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteWorkflowRunRequest.mapFields(
        FxStruct_pick(["workflowDefinitionName", "workflowRunId"]),
      ),
    },
    input: Schemas_DeleteWorkflowRunRequest,
    output: Schemas_DeleteWorkflowRunResponseContent,
    errors: [
      novaActErrorAccessDeniedException,
      novaActErrorConflictException,
      novaActErrorInternalServerException,
      novaActErrorResourceNotFoundException,
      novaActErrorThrottlingException,
      novaActErrorValidationException,
    ],
  }) as const;

const getWorkflowDefinitionOperation = () =>
  ({
    name: "GetWorkflowDefinition",
    method: "GET",
    path: "/workflow-definitions/:workflowDefinitionName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetWorkflowDefinitionRequest.mapFields(
        FxStruct_pick(["workflowDefinitionName"]),
      ),
    },
    input: Schemas_GetWorkflowDefinitionRequest,
    output: Schemas_GetWorkflowDefinitionResponseContent,
    errors: [
      novaActErrorAccessDeniedException,
      novaActErrorInternalServerException,
      novaActErrorResourceNotFoundException,
      novaActErrorThrottlingException,
      novaActErrorValidationException,
    ],
  }) as const;

const getWorkflowRunOperation = () =>
  ({
    name: "GetWorkflowRun",
    method: "GET",
    path: "/workflow-definitions/:workflowDefinitionName/workflow-runs/:workflowRunId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetWorkflowRunRequest.mapFields(
        FxStruct_pick(["workflowDefinitionName", "workflowRunId"]),
      ),
    },
    input: Schemas_GetWorkflowRunRequest,
    output: Schemas_GetWorkflowRunResponseContent,
    errors: [
      novaActErrorAccessDeniedException,
      novaActErrorConflictException,
      novaActErrorInternalServerException,
      novaActErrorResourceNotFoundException,
      novaActErrorThrottlingException,
      novaActErrorValidationException,
    ],
  }) as const;

const invokeActStepOperation = () =>
  ({
    name: "InvokeActStep",
    method: "PUT",
    path: "/workflow-definitions/:workflowDefinitionName/workflow-runs/:workflowRunId/sessions/:sessionId/acts/:actId/invoke-step/",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_InvokeActStepRequest.mapFields(
        FxStruct_pick([
          "workflowDefinitionName",
          "actId",
          "sessionId",
          "workflowRunId",
        ]),
      ),
      payload: Schemas_InvokeActStepRequest.mapFields(
        FxStruct_pick(["previousStepId", "callResults"]),
      ),
    },
    input: Schemas_InvokeActStepRequest,
    output: Schemas_InvokeActStepResponseContent,
    errors: [
      novaActErrorAccessDeniedException,
      novaActErrorConflictException,
      novaActErrorInternalServerException,
      novaActErrorResourceNotFoundException,
      novaActErrorServiceQuotaExceededException,
      novaActErrorThrottlingException,
      novaActErrorValidationException,
    ],
  }) as const;

const listActsOperation = () =>
  ({
    name: "ListActs",
    method: "POST",
    path: "/workflow-definitions/:workflowDefinitionName/acts",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListActsRequest.mapFields(
        FxStruct_pick(["workflowDefinitionName"]),
      ),
      query: Schemas_ListActsRequest.mapFields(
        FxStruct_pick([
          "maxResults",
          "nextToken",
          "sessionId",
          "workflowRunId",
        ]),
      ),
      payload: Schemas_ListActsRequest.mapFields(FxStruct_pick(["sortOrder"])),
    },
    input: Schemas_ListActsRequest,
    output: Schemas_ListActsResponseContent,
    errors: [
      novaActErrorAccessDeniedException,
      novaActErrorConflictException,
      novaActErrorInternalServerException,
      novaActErrorResourceNotFoundException,
      novaActErrorThrottlingException,
      novaActErrorValidationException,
    ],
  }) as const;

const listModelsOperation = () =>
  ({
    name: "ListModels",
    method: "POST",
    path: "/models",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListModelsRequest.mapFields(
        FxStruct_pick(["clientCompatibilityVersion"]),
      ),
    },
    input: Schemas_ListModelsRequest,
    output: Schemas_ListModelsResponseContent,
    errors: [
      novaActErrorAccessDeniedException,
      novaActErrorInternalServerException,
      novaActErrorThrottlingException,
    ],
  }) as const;

const listSessionsOperation = () =>
  ({
    name: "ListSessions",
    method: "POST",
    path: "/workflow-definitions/:workflowDefinitionName/workflow-runs/:workflowRunId",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListSessionsRequest.mapFields(
        FxStruct_pick(["workflowDefinitionName", "workflowRunId"]),
      ),
      query: Schemas_ListSessionsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
      payload: Schemas_ListSessionsRequest.mapFields(
        FxStruct_pick(["sortOrder"]),
      ),
    },
    input: Schemas_ListSessionsRequest,
    output: Schemas_ListSessionsResponseContent,
    errors: [
      novaActErrorAccessDeniedException,
      novaActErrorConflictException,
      novaActErrorInternalServerException,
      novaActErrorResourceNotFoundException,
      novaActErrorThrottlingException,
      novaActErrorValidationException,
    ],
  }) as const;

const listWorkflowDefinitionsOperation = () =>
  ({
    name: "ListWorkflowDefinitions",
    method: "POST",
    path: "/workflow-definitions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListWorkflowDefinitionsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
      payload: Schemas_ListWorkflowDefinitionsRequest.mapFields(
        FxStruct_pick(["sortOrder"]),
      ),
    },
    input: Schemas_ListWorkflowDefinitionsRequest,
    output: Schemas_ListWorkflowDefinitionsResponseContent,
    errors: [
      novaActErrorAccessDeniedException,
      novaActErrorInternalServerException,
      novaActErrorThrottlingException,
      novaActErrorValidationException,
    ],
  }) as const;

const listWorkflowRunsOperation = () =>
  ({
    name: "ListWorkflowRuns",
    method: "POST",
    path: "/workflow-definitions/:workflowDefinitionName/workflow-runs",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListWorkflowRunsRequest.mapFields(
        FxStruct_pick(["workflowDefinitionName"]),
      ),
      query: Schemas_ListWorkflowRunsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
      payload: Schemas_ListWorkflowRunsRequest.mapFields(
        FxStruct_pick(["sortOrder"]),
      ),
    },
    input: Schemas_ListWorkflowRunsRequest,
    output: Schemas_ListWorkflowRunsResponseContent,
    errors: [
      novaActErrorAccessDeniedException,
      novaActErrorConflictException,
      novaActErrorInternalServerException,
      novaActErrorResourceNotFoundException,
      novaActErrorThrottlingException,
      novaActErrorValidationException,
    ],
  }) as const;

const updateActOperation = () =>
  ({
    name: "UpdateAct",
    method: "PUT",
    path: "/workflow-definitions/:workflowDefinitionName/workflow-runs/:workflowRunId/sessions/:sessionId/acts/:actId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateActRequest.mapFields(
        FxStruct_pick([
          "workflowDefinitionName",
          "actId",
          "sessionId",
          "workflowRunId",
        ]),
      ),
      payload: Schemas_UpdateActRequest.mapFields(
        FxStruct_pick(["error", "status"]),
      ),
    },
    input: Schemas_UpdateActRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      novaActErrorAccessDeniedException,
      novaActErrorConflictException,
      novaActErrorInternalServerException,
      novaActErrorResourceNotFoundException,
      novaActErrorThrottlingException,
      novaActErrorValidationException,
    ],
  }) as const;

const updateWorkflowRunOperation = () =>
  ({
    name: "UpdateWorkflowRun",
    method: "PUT",
    path: "/workflow-definitions/:workflowDefinitionName/workflow-runs/:workflowRunId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateWorkflowRunRequest.mapFields(
        FxStruct_pick(["workflowDefinitionName", "workflowRunId"]),
      ),
      payload: Schemas_UpdateWorkflowRunRequest.mapFields(
        FxStruct_pick(["status"]),
      ),
    },
    input: Schemas_UpdateWorkflowRunRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      novaActErrorAccessDeniedException,
      novaActErrorConflictException,
      novaActErrorInternalServerException,
      novaActErrorResourceNotFoundException,
      novaActErrorThrottlingException,
      novaActErrorValidationException,
    ],
  }) as const;

/** Creates a new AI task (act) within a session that can interact with tools and perform specific actions. */
export const makeCreateAct = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(novaActService)(createActOperation()),
  );

/** Creates a new session context within a workflow run to manage conversation state and acts. */
export const makeCreateSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(novaActService)(createSessionOperation()),
  );

/** Creates a new workflow definition template that can be used to execute multiple workflow runs. */
export const makeCreateWorkflowDefinition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(novaActService)(createWorkflowDefinitionOperation()),
  );

/** Creates a new execution instance of a workflow definition with specified parameters. */
export const makeCreateWorkflowRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(novaActService)(createWorkflowRunOperation()),
  );

/** Deletes a workflow definition and all associated resources. This operation cannot be undone. */
export const makeDeleteWorkflowDefinition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(novaActService)(deleteWorkflowDefinitionOperation()),
  );

/** Terminates and cleans up a workflow run, stopping all associated acts and sessions. */
export const makeDeleteWorkflowRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(novaActService)(deleteWorkflowRunOperation()),
  );

/** Retrieves the details and configuration of a specific workflow definition. */
export const makeGetWorkflowDefinition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(novaActService)(getWorkflowDefinitionOperation()),
  );

/** Retrieves the current state, configuration, and execution details of a workflow run. */
export const makeGetWorkflowRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(novaActService)(getWorkflowRunOperation()),
  );

/** Executes the next step of an act, processing tool call results and returning new tool calls if needed. */
export const makeInvokeActStep = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(novaActService)(invokeActStepOperation()),
  );

/** Lists all acts within a specific session with their current status and execution details. This call returns one page. Use listActsPages to read subsequent pages. */
export const makeListActs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(novaActService)(listActsOperation()),
  );

/** Lists all available AI models that can be used for workflow execution, including their status and compatibility information. */
export const makeListModels = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(novaActService)(listModelsOperation()),
  );

/** Lists all sessions within a specific workflow run. This call returns one page. Use listSessionsPages to read subsequent pages. */
export const makeListSessions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(novaActService)(listSessionsOperation()),
  );

/** Lists all workflow definitions in your account with optional filtering and pagination. This call returns one page. Use listWorkflowDefinitionsPages to read subsequent pages. */
export const makeListWorkflowDefinitions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(novaActService)(listWorkflowDefinitionsOperation()),
  );

/** Lists all workflow runs for a specific workflow definition with optional filtering and pagination. This call returns one page. Use listWorkflowRunsPages to read subsequent pages. */
export const makeListWorkflowRuns = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(novaActService)(listWorkflowRunsOperation()),
  );

/** Updates an existing act's configuration, status, or error information. Success means AWS accepted the request. */
export const makeUpdateAct = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(novaActService)(updateActOperation()),
  );

/** Updates the configuration or state of an active workflow run. Success means AWS accepted the request. */
export const makeUpdateWorkflowRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(novaActService)(updateWorkflowRunOperation()),
  );

/** The makeNovaActClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeNovaActClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(novaActService);
    const bindOperationPages = aws.bindOperationPages(novaActService);
    const listActsOperationDefinition = listActsOperation();
    const listSessionsOperationDefinition = listSessionsOperation();
    const listWorkflowDefinitionsOperationDefinition =
      listWorkflowDefinitionsOperation();
    const listWorkflowRunsOperationDefinition = listWorkflowRunsOperation();
    return {
      /** Creates a new AI task (act) within a session that can interact with tools and perform specific actions. */
      createAct: bindOperation(createActOperation()),
      /** Creates a new session context within a workflow run to manage conversation state and acts. */
      createSession: bindOperation(createSessionOperation()),
      /** Creates a new workflow definition template that can be used to execute multiple workflow runs. */
      createWorkflowDefinition: bindOperation(
        createWorkflowDefinitionOperation(),
      ),
      /** Creates a new execution instance of a workflow definition with specified parameters. */
      createWorkflowRun: bindOperation(createWorkflowRunOperation()),
      /** Deletes a workflow definition and all associated resources. This operation cannot be undone. */
      deleteWorkflowDefinition: bindOperation(
        deleteWorkflowDefinitionOperation(),
      ),
      /** Terminates and cleans up a workflow run, stopping all associated acts and sessions. */
      deleteWorkflowRun: bindOperation(deleteWorkflowRunOperation()),
      /** Retrieves the details and configuration of a specific workflow definition. */
      getWorkflowDefinition: bindOperation(getWorkflowDefinitionOperation()),
      /** Retrieves the current state, configuration, and execution details of a workflow run. */
      getWorkflowRun: bindOperation(getWorkflowRunOperation()),
      /** Executes the next step of an act, processing tool call results and returning new tool calls if needed. */
      invokeActStep: bindOperation(invokeActStepOperation()),
      /** Lists all acts within a specific session with their current status and execution details. This call returns one page. Use listActsPages to read subsequent pages. */
      listActs: bindOperation(listActsOperationDefinition),
      /** Lists all available AI models that can be used for workflow execution, including their status and compatibility information. */
      listModels: bindOperation(listModelsOperation()),
      /** Lists all sessions within a specific workflow run. This call returns one page. Use listSessionsPages to read subsequent pages. */
      listSessions: bindOperation(listSessionsOperationDefinition),
      /** Lists all workflow definitions in your account with optional filtering and pagination. This call returns one page. Use listWorkflowDefinitionsPages to read subsequent pages. */
      listWorkflowDefinitions: bindOperation(
        listWorkflowDefinitionsOperationDefinition,
      ),
      /** Lists all workflow runs for a specific workflow definition with optional filtering and pagination. This call returns one page. Use listWorkflowRunsPages to read subsequent pages. */
      listWorkflowRuns: bindOperation(listWorkflowRunsOperationDefinition),
      /** Updates an existing act's configuration, status, or error information. Success means AWS accepted the request. */
      updateAct: bindOperation(updateActOperation()),
      /** Updates the configuration or state of an active workflow run. Success means AWS accepted the request. */
      updateWorkflowRun: bindOperation(updateWorkflowRunOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listActsPages: bindOperationPages(listActsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSessionsPages: bindOperationPages(listSessionsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listWorkflowDefinitionsPages: bindOperationPages(
        listWorkflowDefinitionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listWorkflowRunsPages: bindOperationPages(
        listWorkflowRunsOperationDefinition,
      ),
    };
  },
);
