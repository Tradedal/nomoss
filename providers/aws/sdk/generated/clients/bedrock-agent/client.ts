import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { encodeKeys as FxSchema_encodeKeys } from "effect/Schema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  AssociateAgentCollaboratorRequest as Schemas_AssociateAgentCollaboratorRequest,
  AssociateAgentCollaboratorResponseContent as Schemas_AssociateAgentCollaboratorResponseContent,
  AssociateAgentKnowledgeBaseRequest as Schemas_AssociateAgentKnowledgeBaseRequest,
  AssociateAgentKnowledgeBaseResponseContent as Schemas_AssociateAgentKnowledgeBaseResponseContent,
  ConflictException as Schemas_ConflictException,
  CreateAgentActionGroupRequest as Schemas_CreateAgentActionGroupRequest,
  CreateAgentActionGroupResponseContent as Schemas_CreateAgentActionGroupResponseContent,
  CreateAgentAliasRequest as Schemas_CreateAgentAliasRequest,
  CreateAgentAliasResponseContent as Schemas_CreateAgentAliasResponseContent,
  CreateAgentRequest as Schemas_CreateAgentRequest,
  CreateAgentResponseContent as Schemas_CreateAgentResponseContent,
  CreateDataSourceRequest as Schemas_CreateDataSourceRequest,
  CreateDataSourceResponseContent as Schemas_CreateDataSourceResponseContent,
  CreateFlowAliasRequest as Schemas_CreateFlowAliasRequest,
  CreateFlowAliasResponseContent as Schemas_CreateFlowAliasResponseContent,
  CreateFlowRequest as Schemas_CreateFlowRequest,
  CreateFlowResponseContent as Schemas_CreateFlowResponseContent,
  CreateFlowVersionRequest as Schemas_CreateFlowVersionRequest,
  CreateFlowVersionResponseContent as Schemas_CreateFlowVersionResponseContent,
  CreateKnowledgeBaseRequest as Schemas_CreateKnowledgeBaseRequest,
  CreateKnowledgeBaseResponseContent as Schemas_CreateKnowledgeBaseResponseContent,
  CreatePromptRequest as Schemas_CreatePromptRequest,
  CreatePromptResponseContent as Schemas_CreatePromptResponseContent,
  CreatePromptVersionRequest as Schemas_CreatePromptVersionRequest,
  CreatePromptVersionResponseContent as Schemas_CreatePromptVersionResponseContent,
  CreateRetrievalInstructionRequest as Schemas_CreateRetrievalInstructionRequest,
  CreateRetrievalInstructionResponseContent as Schemas_CreateRetrievalInstructionResponseContent,
  CreateRetrievalInstructionVersionRequest as Schemas_CreateRetrievalInstructionVersionRequest,
  CreateRetrievalInstructionVersionResponseContent as Schemas_CreateRetrievalInstructionVersionResponseContent,
  CreateVpcConfigurationRequest as Schemas_CreateVpcConfigurationRequest,
  CreateVpcConfigurationResponseContent as Schemas_CreateVpcConfigurationResponseContent,
  DeleteAgentActionGroupRequest as Schemas_DeleteAgentActionGroupRequest,
  DeleteAgentAliasRequest as Schemas_DeleteAgentAliasRequest,
  DeleteAgentAliasResponseContent as Schemas_DeleteAgentAliasResponseContent,
  DeleteAgentRequest as Schemas_DeleteAgentRequest,
  DeleteAgentResponseContent as Schemas_DeleteAgentResponseContent,
  DeleteAgentVersionRequest as Schemas_DeleteAgentVersionRequest,
  DeleteAgentVersionResponseContent as Schemas_DeleteAgentVersionResponseContent,
  DeleteDataSourceRequest as Schemas_DeleteDataSourceRequest,
  DeleteDataSourceResponseContent as Schemas_DeleteDataSourceResponseContent,
  DeleteFlowAliasRequest as Schemas_DeleteFlowAliasRequest,
  DeleteFlowAliasResponseContent as Schemas_DeleteFlowAliasResponseContent,
  DeleteFlowRequest as Schemas_DeleteFlowRequest,
  DeleteFlowResponseContent as Schemas_DeleteFlowResponseContent,
  DeleteFlowVersionRequest as Schemas_DeleteFlowVersionRequest,
  DeleteFlowVersionResponseContent as Schemas_DeleteFlowVersionResponseContent,
  DeleteKnowledgeBaseDocumentsRequest as Schemas_DeleteKnowledgeBaseDocumentsRequest,
  DeleteKnowledgeBaseDocumentsResponseContent as Schemas_DeleteKnowledgeBaseDocumentsResponseContent,
  DeleteKnowledgeBaseRequest as Schemas_DeleteKnowledgeBaseRequest,
  DeleteKnowledgeBaseResponseContent as Schemas_DeleteKnowledgeBaseResponseContent,
  DeletePromptRequest as Schemas_DeletePromptRequest,
  DeletePromptResponseContent as Schemas_DeletePromptResponseContent,
  DeleteResourcePolicyRequest as Schemas_DeleteResourcePolicyRequest,
  DeleteResourcePolicyResponseContent as Schemas_DeleteResourcePolicyResponseContent,
  DeleteRetrievalInstructionRequest as Schemas_DeleteRetrievalInstructionRequest,
  DeleteRetrievalInstructionResponseContent as Schemas_DeleteRetrievalInstructionResponseContent,
  DeleteVpcConfigurationRequest as Schemas_DeleteVpcConfigurationRequest,
  DeleteVpcConfigurationResponseContent as Schemas_DeleteVpcConfigurationResponseContent,
  DisassociateAgentCollaboratorRequest as Schemas_DisassociateAgentCollaboratorRequest,
  DisassociateAgentKnowledgeBaseRequest as Schemas_DisassociateAgentKnowledgeBaseRequest,
  GetAgentActionGroupRequest as Schemas_GetAgentActionGroupRequest,
  GetAgentActionGroupResponseContent as Schemas_GetAgentActionGroupResponseContent,
  GetAgentAliasRequest as Schemas_GetAgentAliasRequest,
  GetAgentAliasResponseContent as Schemas_GetAgentAliasResponseContent,
  GetAgentCollaboratorRequest as Schemas_GetAgentCollaboratorRequest,
  GetAgentCollaboratorResponseContent as Schemas_GetAgentCollaboratorResponseContent,
  GetAgentKnowledgeBaseRequest as Schemas_GetAgentKnowledgeBaseRequest,
  GetAgentKnowledgeBaseResponseContent as Schemas_GetAgentKnowledgeBaseResponseContent,
  GetAgentRequest as Schemas_GetAgentRequest,
  GetAgentResponseContent as Schemas_GetAgentResponseContent,
  GetAgentVersionRequest as Schemas_GetAgentVersionRequest,
  GetAgentVersionResponseContent as Schemas_GetAgentVersionResponseContent,
  GetDataSourceRequest as Schemas_GetDataSourceRequest,
  GetDataSourceResponseContent as Schemas_GetDataSourceResponseContent,
  GetFlowAliasRequest as Schemas_GetFlowAliasRequest,
  GetFlowAliasResponseContent as Schemas_GetFlowAliasResponseContent,
  GetFlowRequest as Schemas_GetFlowRequest,
  GetFlowResponseContent as Schemas_GetFlowResponseContent,
  GetFlowVersionRequest as Schemas_GetFlowVersionRequest,
  GetFlowVersionResponseContent as Schemas_GetFlowVersionResponseContent,
  GetIngestionJobRequest as Schemas_GetIngestionJobRequest,
  GetIngestionJobResponseContent as Schemas_GetIngestionJobResponseContent,
  GetKnowledgeBaseDocumentsRequest as Schemas_GetKnowledgeBaseDocumentsRequest,
  GetKnowledgeBaseDocumentsResponseContent as Schemas_GetKnowledgeBaseDocumentsResponseContent,
  GetKnowledgeBaseRequest as Schemas_GetKnowledgeBaseRequest,
  GetKnowledgeBaseResponseContent as Schemas_GetKnowledgeBaseResponseContent,
  GetPromptRequest as Schemas_GetPromptRequest,
  GetPromptResponseContent as Schemas_GetPromptResponseContent,
  GetResourcePolicyRequest as Schemas_GetResourcePolicyRequest,
  GetResourcePolicyResponseContent as Schemas_GetResourcePolicyResponseContent,
  GetRetrievalInstructionRequest as Schemas_GetRetrievalInstructionRequest,
  GetRetrievalInstructionResponseContent as Schemas_GetRetrievalInstructionResponseContent,
  GetVpcConfigurationRequest as Schemas_GetVpcConfigurationRequest,
  GetVpcConfigurationResponseContent as Schemas_GetVpcConfigurationResponseContent,
  IngestKnowledgeBaseDocumentsRequest as Schemas_IngestKnowledgeBaseDocumentsRequest,
  IngestKnowledgeBaseDocumentsResponseContent as Schemas_IngestKnowledgeBaseDocumentsResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListAgentActionGroupsRequest as Schemas_ListAgentActionGroupsRequest,
  ListAgentActionGroupsResponseContent as Schemas_ListAgentActionGroupsResponseContent,
  ListAgentAliasesRequest as Schemas_ListAgentAliasesRequest,
  ListAgentAliasesResponseContent as Schemas_ListAgentAliasesResponseContent,
  ListAgentCollaboratorsRequest as Schemas_ListAgentCollaboratorsRequest,
  ListAgentCollaboratorsResponseContent as Schemas_ListAgentCollaboratorsResponseContent,
  ListAgentKnowledgeBasesRequest as Schemas_ListAgentKnowledgeBasesRequest,
  ListAgentKnowledgeBasesResponseContent as Schemas_ListAgentKnowledgeBasesResponseContent,
  ListAgentsRequest as Schemas_ListAgentsRequest,
  ListAgentsResponseContent as Schemas_ListAgentsResponseContent,
  ListAgentVersionsRequest as Schemas_ListAgentVersionsRequest,
  ListAgentVersionsResponseContent as Schemas_ListAgentVersionsResponseContent,
  ListDataSourcesRequest as Schemas_ListDataSourcesRequest,
  ListDataSourcesResponseContent as Schemas_ListDataSourcesResponseContent,
  ListFlowAliasesRequest as Schemas_ListFlowAliasesRequest,
  ListFlowAliasesResponseContent as Schemas_ListFlowAliasesResponseContent,
  ListFlowsRequest as Schemas_ListFlowsRequest,
  ListFlowsResponseContent as Schemas_ListFlowsResponseContent,
  ListFlowVersionsRequest as Schemas_ListFlowVersionsRequest,
  ListFlowVersionsResponseContent as Schemas_ListFlowVersionsResponseContent,
  ListIngestionJobsRequest as Schemas_ListIngestionJobsRequest,
  ListIngestionJobsResponseContent as Schemas_ListIngestionJobsResponseContent,
  ListKnowledgeBaseDocumentsRequest as Schemas_ListKnowledgeBaseDocumentsRequest,
  ListKnowledgeBaseDocumentsResponseContent as Schemas_ListKnowledgeBaseDocumentsResponseContent,
  ListKnowledgeBasesRequest as Schemas_ListKnowledgeBasesRequest,
  ListKnowledgeBasesResponseContent as Schemas_ListKnowledgeBasesResponseContent,
  ListPromptsRequest as Schemas_ListPromptsRequest,
  ListPromptsResponseContent as Schemas_ListPromptsResponseContent,
  ListRetrievalInstructionsRequest as Schemas_ListRetrievalInstructionsRequest,
  ListRetrievalInstructionsResponseContent as Schemas_ListRetrievalInstructionsResponseContent,
  ListRetrievalInstructionVersionsRequest as Schemas_ListRetrievalInstructionVersionsRequest,
  ListRetrievalInstructionVersionsResponseContent as Schemas_ListRetrievalInstructionVersionsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ListVpcConfigurationsRequest as Schemas_ListVpcConfigurationsRequest,
  ListVpcConfigurationsResponseContent as Schemas_ListVpcConfigurationsResponseContent,
  PrepareAgentRequest as Schemas_PrepareAgentRequest,
  PrepareAgentResponseContent as Schemas_PrepareAgentResponseContent,
  PrepareFlowRequest as Schemas_PrepareFlowRequest,
  PrepareFlowResponseContent as Schemas_PrepareFlowResponseContent,
  PutResourcePolicyRequest as Schemas_PutResourcePolicyRequest,
  PutResourcePolicyResponseContent as Schemas_PutResourcePolicyResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartIngestionJobRequest as Schemas_StartIngestionJobRequest,
  StartIngestionJobResponseContent as Schemas_StartIngestionJobResponseContent,
  StopIngestionJobRequest as Schemas_StopIngestionJobRequest,
  StopIngestionJobResponseContent as Schemas_StopIngestionJobResponseContent,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateAgentActionGroupRequest as Schemas_UpdateAgentActionGroupRequest,
  UpdateAgentActionGroupResponseContent as Schemas_UpdateAgentActionGroupResponseContent,
  UpdateAgentAliasRequest as Schemas_UpdateAgentAliasRequest,
  UpdateAgentAliasResponseContent as Schemas_UpdateAgentAliasResponseContent,
  UpdateAgentCollaboratorRequest as Schemas_UpdateAgentCollaboratorRequest,
  UpdateAgentCollaboratorResponseContent as Schemas_UpdateAgentCollaboratorResponseContent,
  UpdateAgentKnowledgeBaseRequest as Schemas_UpdateAgentKnowledgeBaseRequest,
  UpdateAgentKnowledgeBaseResponseContent as Schemas_UpdateAgentKnowledgeBaseResponseContent,
  UpdateAgentRequest as Schemas_UpdateAgentRequest,
  UpdateAgentResponseContent as Schemas_UpdateAgentResponseContent,
  UpdateDataSourceRequest as Schemas_UpdateDataSourceRequest,
  UpdateDataSourceResponseContent as Schemas_UpdateDataSourceResponseContent,
  UpdateFlowAliasRequest as Schemas_UpdateFlowAliasRequest,
  UpdateFlowAliasResponseContent as Schemas_UpdateFlowAliasResponseContent,
  UpdateFlowRequest as Schemas_UpdateFlowRequest,
  UpdateFlowResponseContent as Schemas_UpdateFlowResponseContent,
  UpdateKnowledgeBaseRequest as Schemas_UpdateKnowledgeBaseRequest,
  UpdateKnowledgeBaseResponseContent as Schemas_UpdateKnowledgeBaseResponseContent,
  UpdatePromptRequest as Schemas_UpdatePromptRequest,
  UpdatePromptResponseContent as Schemas_UpdatePromptResponseContent,
  UpdateRetrievalInstructionRequest as Schemas_UpdateRetrievalInstructionRequest,
  UpdateRetrievalInstructionResponseContent as Schemas_UpdateRetrievalInstructionResponseContent,
  ValidateFlowDefinitionRequest as Schemas_ValidateFlowDefinitionRequest,
  ValidateFlowDefinitionResponseContent as Schemas_ValidateFlowDefinitionResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const bedrockAgentService: AwsServiceDefinition = {
  service: "com.amazonaws.bedrockagent#AmazonBedrockAgentBuildTimeLambda",
  version: "2023-06-05",
  protocol: "restJson1",
  signingName: "bedrock",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://bedrock-agent.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://bedrock-agent.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://bedrock-agent.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://bedrock-agent.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://bedrock-agent.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://bedrock-agent.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://bedrock-agent-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://bedrock-agent-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://bedrock-agent-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://bedrock-agent-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://bedrock-agent-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://bedrock-agent-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://bedrock-agent.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://bedrock-agent.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://bedrock-agent.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://bedrock-agent.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://bedrock-agent.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://bedrock-agent.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://bedrock-agent-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://bedrock-agent-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://bedrock-agent-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://bedrock-agent-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://bedrock-agent-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://bedrock-agent-fips.{region}.api.amazonwebservices.eu",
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

const bedrockAgentErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const bedrockAgentErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const bedrockAgentErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const bedrockAgentErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const bedrockAgentErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const bedrockAgentErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const bedrockAgentErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const associateAgentCollaboratorOperation = () =>
  ({
    name: "AssociateAgentCollaborator",
    method: "PUT",
    path: "/agents/:agentId/agentversions/:agentVersion/agentcollaborators/",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AssociateAgentCollaboratorRequest.mapFields(
        FxStruct_pick(["agentId", "agentVersion"]),
      ),
      payload: Schemas_AssociateAgentCollaboratorRequest.mapFields(
        FxStruct_pick([
          "collaborationInstruction",
          "clientToken",
          "agentDescriptor",
          "collaboratorName",
          "relayConversationHistory",
        ]),
      ),
    },
    input: Schemas_AssociateAgentCollaboratorRequest,
    output: Schemas_AssociateAgentCollaboratorResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorConflictException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorServiceQuotaExceededException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const associateAgentKnowledgeBaseOperation = () =>
  ({
    name: "AssociateAgentKnowledgeBase",
    method: "PUT",
    path: "/agents/:agentId/agentversions/:agentVersion/knowledgebases/",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AssociateAgentKnowledgeBaseRequest.mapFields(
        FxStruct_pick(["agentId", "agentVersion"]),
      ),
      payload: Schemas_AssociateAgentKnowledgeBaseRequest.mapFields(
        FxStruct_pick(["description", "knowledgeBaseId", "knowledgeBaseState"]),
      ),
    },
    input: Schemas_AssociateAgentKnowledgeBaseRequest,
    output: Schemas_AssociateAgentKnowledgeBaseResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorConflictException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorServiceQuotaExceededException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const createAgentOperation = () =>
  ({
    name: "CreateAgent",
    method: "PUT",
    path: "/agents/",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      payload: Schemas_CreateAgentRequest.mapFields(
        FxStruct_pick([
          "promptOverrideConfiguration",
          "agentCollaboration",
          "clientToken",
          "customerEncryptionKeyArn",
          "agentName",
          "description",
          "idleSessionTTLInSeconds",
          "tags",
          "guardrailConfiguration",
          "orchestrationType",
          "agentResourceRoleArn",
          "instruction",
          "foundationModel",
          "customOrchestration",
          "memoryConfiguration",
        ]),
      ),
    },
    input: Schemas_CreateAgentRequest,
    output: Schemas_CreateAgentResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorConflictException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorServiceQuotaExceededException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const createAgentActionGroupOperation = () =>
  ({
    name: "CreateAgentActionGroup",
    method: "PUT",
    path: "/agents/:agentId/agentversions/:agentVersion/actiongroups/",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateAgentActionGroupRequest.mapFields(
        FxStruct_pick(["agentId", "agentVersion"]),
      ),
      payload: Schemas_CreateAgentActionGroupRequest.mapFields(
        FxStruct_pick([
          "actionGroupName",
          "parentActionGroupSignature",
          "clientToken",
          "description",
          "actionGroupState",
          "parentActionGroupSignatureParams",
          "functionSchema",
          "apiSchema",
          "actionGroupExecutor",
        ]),
      ),
    },
    input: Schemas_CreateAgentActionGroupRequest,
    output: Schemas_CreateAgentActionGroupResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorConflictException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorServiceQuotaExceededException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const createAgentAliasOperation = () =>
  ({
    name: "CreateAgentAlias",
    method: "PUT",
    path: "/agents/:agentId/agentaliases/",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_CreateAgentAliasRequest.mapFields(
        FxStruct_pick(["agentId"]),
      ),
      payload: Schemas_CreateAgentAliasRequest.mapFields(
        FxStruct_pick([
          "routingConfiguration",
          "agentAliasName",
          "clientToken",
          "description",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateAgentAliasRequest,
    output: Schemas_CreateAgentAliasResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorConflictException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorServiceQuotaExceededException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const createDataSourceOperation = () =>
  ({
    name: "CreateDataSource",
    method: "PUT",
    path: "/knowledgebases/:knowledgeBaseId/datasources/",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateDataSourceRequest.mapFields(
        FxStruct_pick(["knowledgeBaseId"]),
      ),
      payload: Schemas_CreateDataSourceRequest.mapFields(
        FxStruct_pick([
          "dataSourceConfiguration",
          "serverSideEncryptionConfiguration",
          "clientToken",
          "name",
          "description",
          "vectorIngestionConfiguration",
          "dataDeletionPolicy",
        ]),
      ),
    },
    input: Schemas_CreateDataSourceRequest,
    output: Schemas_CreateDataSourceResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorConflictException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorServiceQuotaExceededException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const createFlowOperation = () =>
  ({
    name: "CreateFlow",
    method: "POST",
    path: "/flows/",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateFlowRequest.mapFields(
        FxStruct_pick([
          "executionRoleArn",
          "customerEncryptionKeyArn",
          "clientToken",
          "name",
          "description",
          "definition",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateFlowRequest,
    output: Schemas_CreateFlowResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorConflictException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorServiceQuotaExceededException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const createFlowAliasOperation = () =>
  ({
    name: "CreateFlowAlias",
    method: "POST",
    path: "/flows/:flowIdentifier/aliases",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateFlowAliasRequest.mapFields(
        FxStruct_pick(["flowIdentifier"]),
      ),
      payload: Schemas_CreateFlowAliasRequest.mapFields(
        FxStruct_pick([
          "routingConfiguration",
          "clientToken",
          "name",
          "description",
          "concurrencyConfiguration",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateFlowAliasRequest,
    output: Schemas_CreateFlowAliasResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorConflictException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorServiceQuotaExceededException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const createFlowVersionOperation = () =>
  ({
    name: "CreateFlowVersion",
    method: "POST",
    path: "/flows/:flowIdentifier/versions",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateFlowVersionRequest.mapFields(
        FxStruct_pick(["flowIdentifier"]),
      ),
      payload: Schemas_CreateFlowVersionRequest.mapFields(
        FxStruct_pick(["clientToken", "description"]),
      ),
    },
    input: Schemas_CreateFlowVersionRequest,
    output: Schemas_CreateFlowVersionResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorConflictException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorServiceQuotaExceededException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const createKnowledgeBaseOperation = () =>
  ({
    name: "CreateKnowledgeBase",
    method: "PUT",
    path: "/knowledgebases/",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      payload: Schemas_CreateKnowledgeBaseRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "roleArn",
          "storageConfiguration",
          "name",
          "description",
          "knowledgeBaseConfiguration",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateKnowledgeBaseRequest,
    output: Schemas_CreateKnowledgeBaseResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorConflictException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorServiceQuotaExceededException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const createPromptOperation = () =>
  ({
    name: "CreatePrompt",
    method: "POST",
    path: "/prompts/",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreatePromptRequest.mapFields(
        FxStruct_pick([
          "defaultVariant",
          "customerEncryptionKeyArn",
          "clientToken",
          "name",
          "description",
          "variants",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreatePromptRequest,
    output: Schemas_CreatePromptResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorConflictException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorServiceQuotaExceededException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const createPromptVersionOperation = () =>
  ({
    name: "CreatePromptVersion",
    method: "POST",
    path: "/prompts/:promptIdentifier/versions",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreatePromptVersionRequest.mapFields(
        FxStruct_pick(["promptIdentifier"]),
      ),
      payload: Schemas_CreatePromptVersionRequest.mapFields(
        FxStruct_pick(["clientToken", "description", "tags"]),
      ),
    },
    input: Schemas_CreatePromptVersionRequest,
    output: Schemas_CreatePromptVersionResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorConflictException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorServiceQuotaExceededException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const createRetrievalInstructionOperation = () =>
  ({
    name: "CreateRetrievalInstruction",
    method: "POST",
    path: "/retrievalinstructions/",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      payload: Schemas_CreateRetrievalInstructionRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "instruction",
          "customerEncryptionKeyArn",
          "name",
          "description",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateRetrievalInstructionRequest,
    output: Schemas_CreateRetrievalInstructionResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorConflictException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorServiceQuotaExceededException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const createRetrievalInstructionVersionOperation = () =>
  ({
    name: "CreateRetrievalInstructionVersion",
    method: "POST",
    path: "/retrievalinstructions/:retrievalInstructionId/versions",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateRetrievalInstructionVersionRequest.mapFields(
        FxStruct_pick(["retrievalInstructionId"]),
      ),
      payload: Schemas_CreateRetrievalInstructionVersionRequest.mapFields(
        FxStruct_pick(["clientToken", "description"]),
      ),
    },
    input: Schemas_CreateRetrievalInstructionVersionRequest,
    output: Schemas_CreateRetrievalInstructionVersionResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorConflictException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorServiceQuotaExceededException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const createVpcConfigurationOperation = () =>
  ({
    name: "CreateVpcConfiguration",
    method: "POST",
    path: "/knowledgebases/:knowledgeBaseId/vpcconfigurations/",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_CreateVpcConfigurationRequest.mapFields(
        FxStruct_pick(["knowledgeBaseId"]),
      ),
      payload: Schemas_CreateVpcConfigurationRequest.mapFields(
        FxStruct_pick([
          "hostHeader",
          "protocol",
          "port",
          "clientToken",
          "vpcId",
          "name",
          "description",
          "resourceTarget",
          "resolutionMode",
          "subnetIds",
          "tlsServerName",
        ]),
      ),
    },
    input: Schemas_CreateVpcConfigurationRequest,
    output: Schemas_CreateVpcConfigurationResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorConflictException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorServiceQuotaExceededException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const deleteAgentOperation = () =>
  ({
    name: "DeleteAgent",
    method: "DELETE",
    path: "/agents/:agentId/",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteAgentRequest.mapFields(FxStruct_pick(["agentId"])),
      query: Schemas_DeleteAgentRequest.mapFields(
        FxStruct_pick(["skipResourceInUseCheck"]),
      ),
    },
    input: Schemas_DeleteAgentRequest,
    output: Schemas_DeleteAgentResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorConflictException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const deleteAgentActionGroupOperation = () =>
  ({
    name: "DeleteAgentActionGroup",
    method: "DELETE",
    path: "/agents/:agentId/agentversions/:agentVersion/actiongroups/:actionGroupId/",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteAgentActionGroupRequest.mapFields(
        FxStruct_pick(["agentId", "actionGroupId", "agentVersion"]),
      ),
      query: Schemas_DeleteAgentActionGroupRequest.mapFields(
        FxStruct_pick(["skipResourceInUseCheck"]),
      ),
    },
    input: Schemas_DeleteAgentActionGroupRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorConflictException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const deleteAgentAliasOperation = () =>
  ({
    name: "DeleteAgentAlias",
    method: "DELETE",
    path: "/agents/:agentId/agentaliases/:agentAliasId/",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteAgentAliasRequest.mapFields(
        FxStruct_pick(["agentId", "agentAliasId"]),
      ),
    },
    input: Schemas_DeleteAgentAliasRequest,
    output: Schemas_DeleteAgentAliasResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const deleteAgentVersionOperation = () =>
  ({
    name: "DeleteAgentVersion",
    method: "DELETE",
    path: "/agents/:agentId/agentversions/:agentVersion/",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteAgentVersionRequest.mapFields(
        FxStruct_pick(["agentId", "agentVersion"]),
      ),
      query: Schemas_DeleteAgentVersionRequest.mapFields(
        FxStruct_pick(["skipResourceInUseCheck"]),
      ),
    },
    input: Schemas_DeleteAgentVersionRequest,
    output: Schemas_DeleteAgentVersionResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorConflictException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const deleteDataSourceOperation = () =>
  ({
    name: "DeleteDataSource",
    method: "DELETE",
    path: "/knowledgebases/:knowledgeBaseId/datasources/:dataSourceId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteDataSourceRequest.mapFields(
        FxStruct_pick(["dataSourceId", "knowledgeBaseId"]),
      ),
    },
    input: Schemas_DeleteDataSourceRequest,
    output: Schemas_DeleteDataSourceResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorConflictException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const deleteFlowOperation = () =>
  ({
    name: "DeleteFlow",
    method: "DELETE",
    path: "/flows/:flowIdentifier/",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteFlowRequest.mapFields(
        FxStruct_pick(["flowIdentifier"]),
      ),
      query: Schemas_DeleteFlowRequest.mapFields(
        FxStruct_pick(["skipResourceInUseCheck"]),
      ),
    },
    input: Schemas_DeleteFlowRequest,
    output: Schemas_DeleteFlowResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorConflictException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const deleteFlowAliasOperation = () =>
  ({
    name: "DeleteFlowAlias",
    method: "DELETE",
    path: "/flows/:flowIdentifier/aliases/:aliasIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteFlowAliasRequest.mapFields(
        FxStruct_pick(["aliasIdentifier", "flowIdentifier"]),
      ),
    },
    input: Schemas_DeleteFlowAliasRequest,
    output: Schemas_DeleteFlowAliasResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorConflictException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const deleteFlowVersionOperation = () =>
  ({
    name: "DeleteFlowVersion",
    method: "DELETE",
    path: "/flows/:flowIdentifier/versions/:flowVersion/",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteFlowVersionRequest.mapFields(
        FxStruct_pick(["flowIdentifier", "flowVersion"]),
      ),
      query: Schemas_DeleteFlowVersionRequest.mapFields(
        FxStruct_pick(["skipResourceInUseCheck"]),
      ),
    },
    input: Schemas_DeleteFlowVersionRequest,
    output: Schemas_DeleteFlowVersionResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorConflictException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const deleteKnowledgeBaseOperation = () =>
  ({
    name: "DeleteKnowledgeBase",
    method: "DELETE",
    path: "/knowledgebases/:knowledgeBaseId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteKnowledgeBaseRequest.mapFields(
        FxStruct_pick(["knowledgeBaseId"]),
      ),
    },
    input: Schemas_DeleteKnowledgeBaseRequest,
    output: Schemas_DeleteKnowledgeBaseResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorConflictException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const deleteKnowledgeBaseDocumentsOperation = () =>
  ({
    name: "DeleteKnowledgeBaseDocuments",
    method: "POST",
    path: "/knowledgebases/:knowledgeBaseId/datasources/:dataSourceId/documents/deleteDocuments",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteKnowledgeBaseDocumentsRequest.mapFields(
        FxStruct_pick(["dataSourceId", "knowledgeBaseId"]),
      ),
      payload: Schemas_DeleteKnowledgeBaseDocumentsRequest.mapFields(
        FxStruct_pick(["clientToken", "documentIdentifiers"]),
      ),
    },
    input: Schemas_DeleteKnowledgeBaseDocumentsRequest,
    output: Schemas_DeleteKnowledgeBaseDocumentsResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorServiceQuotaExceededException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const deletePromptOperation = () =>
  ({
    name: "DeletePrompt",
    method: "DELETE",
    path: "/prompts/:promptIdentifier/",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeletePromptRequest.mapFields(
        FxStruct_pick(["promptIdentifier"]),
      ),
      query: Schemas_DeletePromptRequest.mapFields(
        FxStruct_pick(["promptVersion"]),
      ),
    },
    input: Schemas_DeletePromptRequest,
    output: Schemas_DeletePromptResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorConflictException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const deleteResourcePolicyOperation = () =>
  ({
    name: "DeleteResourcePolicy",
    method: "DELETE",
    path: "/resourcepolicy/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteResourcePolicyRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      query: Schemas_DeleteResourcePolicyRequest.mapFields(
        FxStruct_pick(["expectedRevisionId"]),
      ),
    },
    input: Schemas_DeleteResourcePolicyRequest,
    output: Schemas_DeleteResourcePolicyResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorConflictException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const deleteRetrievalInstructionOperation = () =>
  ({
    name: "DeleteRetrievalInstruction",
    method: "DELETE",
    path: "/retrievalinstructions/:retrievalInstructionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteRetrievalInstructionRequest.mapFields(
        FxStruct_pick(["retrievalInstructionId"]),
      ),
      query: Schemas_DeleteRetrievalInstructionRequest.mapFields(
        FxStruct_pick(["retrievalInstructionVersion"]),
      ),
    },
    input: Schemas_DeleteRetrievalInstructionRequest,
    output: Schemas_DeleteRetrievalInstructionResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorConflictException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const deleteVpcConfigurationOperation = () =>
  ({
    name: "DeleteVpcConfiguration",
    method: "DELETE",
    path: "/knowledgebases/:knowledgeBaseId/vpcconfigurations/:vpcConfigurationId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteVpcConfigurationRequest.mapFields(
        FxStruct_pick(["knowledgeBaseId", "vpcConfigurationId"]),
      ),
    },
    input: Schemas_DeleteVpcConfigurationRequest,
    output: Schemas_DeleteVpcConfigurationResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorConflictException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const disassociateAgentCollaboratorOperation = () =>
  ({
    name: "DisassociateAgentCollaborator",
    method: "DELETE",
    path: "/agents/:agentId/agentversions/:agentVersion/agentcollaborators/:collaboratorId/",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DisassociateAgentCollaboratorRequest.mapFields(
        FxStruct_pick(["agentId", "agentVersion", "collaboratorId"]),
      ),
    },
    input: Schemas_DisassociateAgentCollaboratorRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorConflictException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const disassociateAgentKnowledgeBaseOperation = () =>
  ({
    name: "DisassociateAgentKnowledgeBase",
    method: "DELETE",
    path: "/agents/:agentId/agentversions/:agentVersion/knowledgebases/:knowledgeBaseId/",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DisassociateAgentKnowledgeBaseRequest.mapFields(
        FxStruct_pick(["agentId", "agentVersion", "knowledgeBaseId"]),
      ),
    },
    input: Schemas_DisassociateAgentKnowledgeBaseRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorConflictException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const getAgentOperation = () =>
  ({
    name: "GetAgent",
    method: "GET",
    path: "/agents/:agentId/",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAgentRequest.mapFields(FxStruct_pick(["agentId"])),
    },
    input: Schemas_GetAgentRequest,
    output: Schemas_GetAgentResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const getAgentActionGroupOperation = () =>
  ({
    name: "GetAgentActionGroup",
    method: "GET",
    path: "/agents/:agentId/agentversions/:agentVersion/actiongroups/:actionGroupId/",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAgentActionGroupRequest.mapFields(
        FxStruct_pick(["agentId", "actionGroupId", "agentVersion"]),
      ),
    },
    input: Schemas_GetAgentActionGroupRequest,
    output: Schemas_GetAgentActionGroupResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const getAgentAliasOperation = () =>
  ({
    name: "GetAgentAlias",
    method: "GET",
    path: "/agents/:agentId/agentaliases/:agentAliasId/",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAgentAliasRequest.mapFields(
        FxStruct_pick(["agentId", "agentAliasId"]),
      ),
    },
    input: Schemas_GetAgentAliasRequest,
    output: Schemas_GetAgentAliasResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const getAgentCollaboratorOperation = () =>
  ({
    name: "GetAgentCollaborator",
    method: "GET",
    path: "/agents/:agentId/agentversions/:agentVersion/agentcollaborators/:collaboratorId/",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAgentCollaboratorRequest.mapFields(
        FxStruct_pick(["agentId", "agentVersion", "collaboratorId"]),
      ),
    },
    input: Schemas_GetAgentCollaboratorRequest,
    output: Schemas_GetAgentCollaboratorResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const getAgentKnowledgeBaseOperation = () =>
  ({
    name: "GetAgentKnowledgeBase",
    method: "GET",
    path: "/agents/:agentId/agentversions/:agentVersion/knowledgebases/:knowledgeBaseId/",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAgentKnowledgeBaseRequest.mapFields(
        FxStruct_pick(["agentId", "agentVersion", "knowledgeBaseId"]),
      ),
    },
    input: Schemas_GetAgentKnowledgeBaseRequest,
    output: Schemas_GetAgentKnowledgeBaseResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const getAgentVersionOperation = () =>
  ({
    name: "GetAgentVersion",
    method: "GET",
    path: "/agents/:agentId/agentversions/:agentVersion/",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAgentVersionRequest.mapFields(
        FxStruct_pick(["agentId", "agentVersion"]),
      ),
    },
    input: Schemas_GetAgentVersionRequest,
    output: Schemas_GetAgentVersionResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const getDataSourceOperation = () =>
  ({
    name: "GetDataSource",
    method: "GET",
    path: "/knowledgebases/:knowledgeBaseId/datasources/:dataSourceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDataSourceRequest.mapFields(
        FxStruct_pick(["dataSourceId", "knowledgeBaseId"]),
      ),
    },
    input: Schemas_GetDataSourceRequest,
    output: Schemas_GetDataSourceResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const getFlowOperation = () =>
  ({
    name: "GetFlow",
    method: "GET",
    path: "/flows/:flowIdentifier/",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetFlowRequest.mapFields(
        FxStruct_pick(["flowIdentifier"]),
      ),
      query: Schemas_GetFlowRequest.mapFields(FxStruct_pick(["includedData"])),
    },
    input: Schemas_GetFlowRequest,
    output: Schemas_GetFlowResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const getFlowAliasOperation = () =>
  ({
    name: "GetFlowAlias",
    method: "GET",
    path: "/flows/:flowIdentifier/aliases/:aliasIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetFlowAliasRequest.mapFields(
        FxStruct_pick(["aliasIdentifier", "flowIdentifier"]),
      ),
    },
    input: Schemas_GetFlowAliasRequest,
    output: Schemas_GetFlowAliasResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const getFlowVersionOperation = () =>
  ({
    name: "GetFlowVersion",
    method: "GET",
    path: "/flows/:flowIdentifier/versions/:flowVersion/",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetFlowVersionRequest.mapFields(
        FxStruct_pick(["flowIdentifier", "flowVersion"]),
      ),
      query: Schemas_GetFlowVersionRequest.mapFields(
        FxStruct_pick(["includedData"]),
      ),
    },
    input: Schemas_GetFlowVersionRequest,
    output: Schemas_GetFlowVersionResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const getIngestionJobOperation = () =>
  ({
    name: "GetIngestionJob",
    method: "GET",
    path: "/knowledgebases/:knowledgeBaseId/datasources/:dataSourceId/ingestionjobs/:ingestionJobId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetIngestionJobRequest.mapFields(
        FxStruct_pick(["dataSourceId", "ingestionJobId", "knowledgeBaseId"]),
      ),
    },
    input: Schemas_GetIngestionJobRequest,
    output: Schemas_GetIngestionJobResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const getKnowledgeBaseOperation = () =>
  ({
    name: "GetKnowledgeBase",
    method: "GET",
    path: "/knowledgebases/:knowledgeBaseId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetKnowledgeBaseRequest.mapFields(
        FxStruct_pick(["knowledgeBaseId"]),
      ),
    },
    input: Schemas_GetKnowledgeBaseRequest,
    output: Schemas_GetKnowledgeBaseResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const getKnowledgeBaseDocumentsOperation = () =>
  ({
    name: "GetKnowledgeBaseDocuments",
    method: "POST",
    path: "/knowledgebases/:knowledgeBaseId/datasources/:dataSourceId/documents/getDocuments",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetKnowledgeBaseDocumentsRequest.mapFields(
        FxStruct_pick(["dataSourceId", "knowledgeBaseId"]),
      ),
      payload: Schemas_GetKnowledgeBaseDocumentsRequest.mapFields(
        FxStruct_pick(["documentIdentifiers"]),
      ),
    },
    input: Schemas_GetKnowledgeBaseDocumentsRequest,
    output: Schemas_GetKnowledgeBaseDocumentsResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorServiceQuotaExceededException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const getPromptOperation = () =>
  ({
    name: "GetPrompt",
    method: "GET",
    path: "/prompts/:promptIdentifier/",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetPromptRequest.mapFields(
        FxStruct_pick(["promptIdentifier"]),
      ),
      query: Schemas_GetPromptRequest.mapFields(
        FxStruct_pick(["promptVersion", "includedData"]),
      ),
    },
    input: Schemas_GetPromptRequest,
    output: Schemas_GetPromptResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const getResourcePolicyOperation = () =>
  ({
    name: "GetResourcePolicy",
    method: "GET",
    path: "/resourcepolicy/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetResourcePolicyRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
    },
    input: Schemas_GetResourcePolicyRequest,
    output: Schemas_GetResourcePolicyResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const getRetrievalInstructionOperation = () =>
  ({
    name: "GetRetrievalInstruction",
    method: "GET",
    path: "/retrievalinstructions/:retrievalInstructionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetRetrievalInstructionRequest.mapFields(
        FxStruct_pick(["retrievalInstructionId"]),
      ),
      query: Schemas_GetRetrievalInstructionRequest.mapFields(
        FxStruct_pick(["retrievalInstructionVersion"]),
      ),
    },
    input: Schemas_GetRetrievalInstructionRequest,
    output: Schemas_GetRetrievalInstructionResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const getVpcConfigurationOperation = () =>
  ({
    name: "GetVpcConfiguration",
    method: "GET",
    path: "/knowledgebases/:knowledgeBaseId/vpcconfigurations/:vpcConfigurationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetVpcConfigurationRequest.mapFields(
        FxStruct_pick(["knowledgeBaseId", "vpcConfigurationId"]),
      ),
    },
    input: Schemas_GetVpcConfigurationRequest,
    output: Schemas_GetVpcConfigurationResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const ingestKnowledgeBaseDocumentsOperation = () =>
  ({
    name: "IngestKnowledgeBaseDocuments",
    method: "PUT",
    path: "/knowledgebases/:knowledgeBaseId/datasources/:dataSourceId/documents",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_IngestKnowledgeBaseDocumentsRequest.mapFields(
        FxStruct_pick(["dataSourceId", "knowledgeBaseId"]),
      ),
      payload: Schemas_IngestKnowledgeBaseDocumentsRequest.mapFields(
        FxStruct_pick(["documents", "clientToken"]),
      ),
    },
    input: Schemas_IngestKnowledgeBaseDocumentsRequest,
    output: Schemas_IngestKnowledgeBaseDocumentsResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorServiceQuotaExceededException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const listAgentActionGroupsOperation = () =>
  ({
    name: "ListAgentActionGroups",
    method: "POST",
    path: "/agents/:agentId/agentversions/:agentVersion/actiongroups/",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListAgentActionGroupsRequest.mapFields(
        FxStruct_pick(["agentId", "agentVersion"]),
      ),
      payload: Schemas_ListAgentActionGroupsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListAgentActionGroupsRequest,
    output: Schemas_ListAgentActionGroupsResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const listAgentAliasesOperation = () =>
  ({
    name: "ListAgentAliases",
    method: "POST",
    path: "/agents/:agentId/agentaliases/",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListAgentAliasesRequest.mapFields(
        FxStruct_pick(["agentId"]),
      ),
      payload: Schemas_ListAgentAliasesRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListAgentAliasesRequest,
    output: Schemas_ListAgentAliasesResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const listAgentCollaboratorsOperation = () =>
  ({
    name: "ListAgentCollaborators",
    method: "POST",
    path: "/agents/:agentId/agentversions/:agentVersion/agentcollaborators/",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListAgentCollaboratorsRequest.mapFields(
        FxStruct_pick(["agentId", "agentVersion"]),
      ),
      payload: Schemas_ListAgentCollaboratorsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListAgentCollaboratorsRequest,
    output: Schemas_ListAgentCollaboratorsResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const listAgentKnowledgeBasesOperation = () =>
  ({
    name: "ListAgentKnowledgeBases",
    method: "POST",
    path: "/agents/:agentId/agentversions/:agentVersion/knowledgebases/",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListAgentKnowledgeBasesRequest.mapFields(
        FxStruct_pick(["agentId", "agentVersion"]),
      ),
      payload: Schemas_ListAgentKnowledgeBasesRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListAgentKnowledgeBasesRequest,
    output: Schemas_ListAgentKnowledgeBasesResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const listAgentVersionsOperation = () =>
  ({
    name: "ListAgentVersions",
    method: "POST",
    path: "/agents/:agentId/agentversions/",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListAgentVersionsRequest.mapFields(
        FxStruct_pick(["agentId"]),
      ),
      payload: Schemas_ListAgentVersionsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListAgentVersionsRequest,
    output: Schemas_ListAgentVersionsResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const listAgentsOperation = () =>
  ({
    name: "ListAgents",
    method: "POST",
    path: "/agents/",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListAgentsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListAgentsRequest,
    output: Schemas_ListAgentsResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const listDataSourcesOperation = () =>
  ({
    name: "ListDataSources",
    method: "POST",
    path: "/knowledgebases/:knowledgeBaseId/datasources/",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListDataSourcesRequest.mapFields(
        FxStruct_pick(["knowledgeBaseId"]),
      ),
      payload: Schemas_ListDataSourcesRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListDataSourcesRequest,
    output: Schemas_ListDataSourcesResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const listFlowAliasesOperation = () =>
  ({
    name: "ListFlowAliases",
    method: "GET",
    path: "/flows/:flowIdentifier/aliases",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListFlowAliasesRequest.mapFields(
        FxStruct_pick(["flowIdentifier"]),
      ),
      query: Schemas_ListFlowAliasesRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListFlowAliasesRequest,
    output: Schemas_ListFlowAliasesResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const listFlowVersionsOperation = () =>
  ({
    name: "ListFlowVersions",
    method: "GET",
    path: "/flows/:flowIdentifier/versions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListFlowVersionsRequest.mapFields(
        FxStruct_pick(["flowIdentifier"]),
      ),
      query: Schemas_ListFlowVersionsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListFlowVersionsRequest,
    output: Schemas_ListFlowVersionsResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const listFlowsOperation = () =>
  ({
    name: "ListFlows",
    method: "GET",
    path: "/flows/",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListFlowsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListFlowsRequest,
    output: Schemas_ListFlowsResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const listIngestionJobsOperation = () =>
  ({
    name: "ListIngestionJobs",
    method: "POST",
    path: "/knowledgebases/:knowledgeBaseId/datasources/:dataSourceId/ingestionjobs/",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListIngestionJobsRequest.mapFields(
        FxStruct_pick(["dataSourceId", "knowledgeBaseId"]),
      ),
      payload: Schemas_ListIngestionJobsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "sortBy", "filters"]),
      ),
    },
    input: Schemas_ListIngestionJobsRequest,
    output: Schemas_ListIngestionJobsResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const listKnowledgeBaseDocumentsOperation = () =>
  ({
    name: "ListKnowledgeBaseDocuments",
    method: "POST",
    path: "/knowledgebases/:knowledgeBaseId/datasources/:dataSourceId/documents",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListKnowledgeBaseDocumentsRequest.mapFields(
        FxStruct_pick(["dataSourceId", "knowledgeBaseId"]),
      ),
      payload: Schemas_ListKnowledgeBaseDocumentsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListKnowledgeBaseDocumentsRequest,
    output: Schemas_ListKnowledgeBaseDocumentsResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorServiceQuotaExceededException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const listKnowledgeBasesOperation = () =>
  ({
    name: "ListKnowledgeBases",
    method: "POST",
    path: "/knowledgebases/",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListKnowledgeBasesRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListKnowledgeBasesRequest,
    output: Schemas_ListKnowledgeBasesResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const listPromptsOperation = () =>
  ({
    name: "ListPrompts",
    method: "GET",
    path: "/prompts/",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListPromptsRequest.mapFields(
        FxStruct_pick(["promptIdentifier", "maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListPromptsRequest,
    output: Schemas_ListPromptsResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const listRetrievalInstructionVersionsOperation = () =>
  ({
    name: "ListRetrievalInstructionVersions",
    method: "GET",
    path: "/retrievalinstructions/:retrievalInstructionId/versions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListRetrievalInstructionVersionsRequest.mapFields(
        FxStruct_pick(["retrievalInstructionId"]),
      ),
      query: Schemas_ListRetrievalInstructionVersionsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListRetrievalInstructionVersionsRequest,
    output: Schemas_ListRetrievalInstructionVersionsResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const listRetrievalInstructionsOperation = () =>
  ({
    name: "ListRetrievalInstructions",
    method: "GET",
    path: "/retrievalinstructions/",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListRetrievalInstructionsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "status"]),
      ),
    },
    input: Schemas_ListRetrievalInstructionsRequest,
    output: Schemas_ListRetrievalInstructionsResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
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
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const listVpcConfigurationsOperation = () =>
  ({
    name: "ListVpcConfigurations",
    method: "GET",
    path: "/knowledgebases/:knowledgeBaseId/vpcconfigurations/",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListVpcConfigurationsRequest.mapFields(
        FxStruct_pick(["knowledgeBaseId"]),
      ),
      query: Schemas_ListVpcConfigurationsRequest.mapFields(
        FxStruct_pick(["statusFilter", "maxResults", "nextToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          statusFilter: "status",
        }),
      ),
    },
    input: Schemas_ListVpcConfigurationsRequest,
    output: Schemas_ListVpcConfigurationsResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const prepareAgentOperation = () =>
  ({
    name: "PrepareAgent",
    method: "POST",
    path: "/agents/:agentId/",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_PrepareAgentRequest.mapFields(FxStruct_pick(["agentId"])),
    },
    input: Schemas_PrepareAgentRequest,
    output: Schemas_PrepareAgentResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorConflictException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorServiceQuotaExceededException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const prepareFlowOperation = () =>
  ({
    name: "PrepareFlow",
    method: "POST",
    path: "/flows/:flowIdentifier/",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_PrepareFlowRequest.mapFields(
        FxStruct_pick(["flowIdentifier"]),
      ),
    },
    input: Schemas_PrepareFlowRequest,
    output: Schemas_PrepareFlowResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorConflictException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorServiceQuotaExceededException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const putResourcePolicyOperation = () =>
  ({
    name: "PutResourcePolicy",
    method: "PUT",
    path: "/resourcepolicy/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutResourcePolicyRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_PutResourcePolicyRequest.mapFields(
        FxStruct_pick(["expectedRevisionId", "policy"]),
      ),
    },
    input: Schemas_PutResourcePolicyRequest,
    output: Schemas_PutResourcePolicyResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorConflictException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const startIngestionJobOperation = () =>
  ({
    name: "StartIngestionJob",
    method: "PUT",
    path: "/knowledgebases/:knowledgeBaseId/datasources/:dataSourceId/ingestionjobs/",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_StartIngestionJobRequest.mapFields(
        FxStruct_pick(["dataSourceId", "knowledgeBaseId"]),
      ),
      payload: Schemas_StartIngestionJobRequest.mapFields(
        FxStruct_pick(["clientToken", "description"]),
      ),
    },
    input: Schemas_StartIngestionJobRequest,
    output: Schemas_StartIngestionJobResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorConflictException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorServiceQuotaExceededException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const stopIngestionJobOperation = () =>
  ({
    name: "StopIngestionJob",
    method: "POST",
    path: "/knowledgebases/:knowledgeBaseId/datasources/:dataSourceId/ingestionjobs/:ingestionJobId/stop",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_StopIngestionJobRequest.mapFields(
        FxStruct_pick(["dataSourceId", "ingestionJobId", "knowledgeBaseId"]),
      ),
    },
    input: Schemas_StopIngestionJobRequest,
    output: Schemas_StopIngestionJobResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorConflictException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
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
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorServiceQuotaExceededException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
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
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const updateAgentOperation = () =>
  ({
    name: "UpdateAgent",
    method: "PUT",
    path: "/agents/:agentId/",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateAgentRequest.mapFields(FxStruct_pick(["agentId"])),
      payload: Schemas_UpdateAgentRequest.mapFields(
        FxStruct_pick([
          "promptOverrideConfiguration",
          "agentCollaboration",
          "customerEncryptionKeyArn",
          "agentName",
          "description",
          "idleSessionTTLInSeconds",
          "guardrailConfiguration",
          "orchestrationType",
          "agentResourceRoleArn",
          "instruction",
          "foundationModel",
          "customOrchestration",
          "memoryConfiguration",
        ]),
      ),
    },
    input: Schemas_UpdateAgentRequest,
    output: Schemas_UpdateAgentResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorConflictException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorServiceQuotaExceededException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const updateAgentActionGroupOperation = () =>
  ({
    name: "UpdateAgentActionGroup",
    method: "PUT",
    path: "/agents/:agentId/agentversions/:agentVersion/actiongroups/:actionGroupId/",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateAgentActionGroupRequest.mapFields(
        FxStruct_pick(["agentId", "actionGroupId", "agentVersion"]),
      ),
      payload: Schemas_UpdateAgentActionGroupRequest.mapFields(
        FxStruct_pick([
          "actionGroupName",
          "parentActionGroupSignature",
          "description",
          "actionGroupState",
          "parentActionGroupSignatureParams",
          "functionSchema",
          "apiSchema",
          "actionGroupExecutor",
        ]),
      ),
    },
    input: Schemas_UpdateAgentActionGroupRequest,
    output: Schemas_UpdateAgentActionGroupResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorConflictException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorServiceQuotaExceededException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const updateAgentAliasOperation = () =>
  ({
    name: "UpdateAgentAlias",
    method: "PUT",
    path: "/agents/:agentId/agentaliases/:agentAliasId/",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateAgentAliasRequest.mapFields(
        FxStruct_pick(["agentId", "agentAliasId"]),
      ),
      payload: Schemas_UpdateAgentAliasRequest.mapFields(
        FxStruct_pick([
          "routingConfiguration",
          "agentAliasName",
          "aliasInvocationState",
          "description",
        ]),
      ),
    },
    input: Schemas_UpdateAgentAliasRequest,
    output: Schemas_UpdateAgentAliasResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorConflictException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorServiceQuotaExceededException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const updateAgentCollaboratorOperation = () =>
  ({
    name: "UpdateAgentCollaborator",
    method: "PUT",
    path: "/agents/:agentId/agentversions/:agentVersion/agentcollaborators/:collaboratorId/",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateAgentCollaboratorRequest.mapFields(
        FxStruct_pick(["agentId", "agentVersion", "collaboratorId"]),
      ),
      payload: Schemas_UpdateAgentCollaboratorRequest.mapFields(
        FxStruct_pick([
          "collaborationInstruction",
          "agentDescriptor",
          "collaboratorName",
          "relayConversationHistory",
        ]),
      ),
    },
    input: Schemas_UpdateAgentCollaboratorRequest,
    output: Schemas_UpdateAgentCollaboratorResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorConflictException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorServiceQuotaExceededException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const updateAgentKnowledgeBaseOperation = () =>
  ({
    name: "UpdateAgentKnowledgeBase",
    method: "PUT",
    path: "/agents/:agentId/agentversions/:agentVersion/knowledgebases/:knowledgeBaseId/",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateAgentKnowledgeBaseRequest.mapFields(
        FxStruct_pick(["agentId", "agentVersion", "knowledgeBaseId"]),
      ),
      payload: Schemas_UpdateAgentKnowledgeBaseRequest.mapFields(
        FxStruct_pick(["description", "knowledgeBaseState"]),
      ),
    },
    input: Schemas_UpdateAgentKnowledgeBaseRequest,
    output: Schemas_UpdateAgentKnowledgeBaseResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorConflictException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const updateDataSourceOperation = () =>
  ({
    name: "UpdateDataSource",
    method: "PUT",
    path: "/knowledgebases/:knowledgeBaseId/datasources/:dataSourceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateDataSourceRequest.mapFields(
        FxStruct_pick(["dataSourceId", "knowledgeBaseId"]),
      ),
      payload: Schemas_UpdateDataSourceRequest.mapFields(
        FxStruct_pick([
          "dataSourceConfiguration",
          "serverSideEncryptionConfiguration",
          "name",
          "description",
          "vectorIngestionConfiguration",
          "dataDeletionPolicy",
        ]),
      ),
    },
    input: Schemas_UpdateDataSourceRequest,
    output: Schemas_UpdateDataSourceResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorConflictException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const updateFlowOperation = () =>
  ({
    name: "UpdateFlow",
    method: "PUT",
    path: "/flows/:flowIdentifier/",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateFlowRequest.mapFields(
        FxStruct_pick(["flowIdentifier"]),
      ),
      payload: Schemas_UpdateFlowRequest.mapFields(
        FxStruct_pick([
          "executionRoleArn",
          "customerEncryptionKeyArn",
          "name",
          "description",
          "definition",
        ]),
      ),
    },
    input: Schemas_UpdateFlowRequest,
    output: Schemas_UpdateFlowResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorConflictException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorServiceQuotaExceededException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const updateFlowAliasOperation = () =>
  ({
    name: "UpdateFlowAlias",
    method: "PUT",
    path: "/flows/:flowIdentifier/aliases/:aliasIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateFlowAliasRequest.mapFields(
        FxStruct_pick(["aliasIdentifier", "flowIdentifier"]),
      ),
      payload: Schemas_UpdateFlowAliasRequest.mapFields(
        FxStruct_pick([
          "routingConfiguration",
          "name",
          "description",
          "concurrencyConfiguration",
        ]),
      ),
    },
    input: Schemas_UpdateFlowAliasRequest,
    output: Schemas_UpdateFlowAliasResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorConflictException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorServiceQuotaExceededException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const updateKnowledgeBaseOperation = () =>
  ({
    name: "UpdateKnowledgeBase",
    method: "PUT",
    path: "/knowledgebases/:knowledgeBaseId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateKnowledgeBaseRequest.mapFields(
        FxStruct_pick(["knowledgeBaseId"]),
      ),
      payload: Schemas_UpdateKnowledgeBaseRequest.mapFields(
        FxStruct_pick([
          "roleArn",
          "storageConfiguration",
          "name",
          "description",
          "knowledgeBaseConfiguration",
        ]),
      ),
    },
    input: Schemas_UpdateKnowledgeBaseRequest,
    output: Schemas_UpdateKnowledgeBaseResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorConflictException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const updatePromptOperation = () =>
  ({
    name: "UpdatePrompt",
    method: "PUT",
    path: "/prompts/:promptIdentifier/",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdatePromptRequest.mapFields(
        FxStruct_pick(["promptIdentifier"]),
      ),
      payload: Schemas_UpdatePromptRequest.mapFields(
        FxStruct_pick([
          "defaultVariant",
          "customerEncryptionKeyArn",
          "name",
          "description",
          "variants",
        ]),
      ),
    },
    input: Schemas_UpdatePromptRequest,
    output: Schemas_UpdatePromptResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorConflictException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorServiceQuotaExceededException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const updateRetrievalInstructionOperation = () =>
  ({
    name: "UpdateRetrievalInstruction",
    method: "PUT",
    path: "/retrievalinstructions/:retrievalInstructionId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateRetrievalInstructionRequest.mapFields(
        FxStruct_pick(["retrievalInstructionId"]),
      ),
      payload: Schemas_UpdateRetrievalInstructionRequest.mapFields(
        FxStruct_pick(["instruction", "description"]),
      ),
    },
    input: Schemas_UpdateRetrievalInstructionRequest,
    output: Schemas_UpdateRetrievalInstructionResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorConflictException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorResourceNotFoundException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

const validateFlowDefinitionOperation = () =>
  ({
    name: "ValidateFlowDefinition",
    method: "POST",
    path: "/flows/validate-definition",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ValidateFlowDefinitionRequest.mapFields(
        FxStruct_pick(["definition"]),
      ),
    },
    input: Schemas_ValidateFlowDefinitionRequest,
    output: Schemas_ValidateFlowDefinitionResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

/** Makes an agent a collaborator for another agent. */
export const makeAssociateAgentCollaborator = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(
      associateAgentCollaboratorOperation(),
    ),
  );

/** Associates a knowledge base with an agent. If a knowledge base is associated and its indexState is set to Enabled, the agent queries the knowledge base for information to augment its response to the user. */
export const makeAssociateAgentKnowledgeBase = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(
      associateAgentKnowledgeBaseOperation(),
    ),
  );

/** Amazon Bedrock Agents (now Amazon Bedrock Agents Classic) is no longer open to new customers. For capabilities similar to Bedrock Agents Classic, explore Amazon Bedrock AgentCore. Existing customers can continue to use the service as normal. For more information, see Amazon Bedrock Agents Classic availability change. */
export const makeCreateAgent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(createAgentOperation()),
  );

/** Creates an action group for an agent. An action group represents the actions that an agent can carry out for the customer by defining the APIs that an agent can call and the logic for calling them. */
export const makeCreateAgentActionGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(createAgentActionGroupOperation()),
  );

/** Creates an alias of an agent that can be used to deploy the agent. */
export const makeCreateAgentAlias = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(createAgentAliasOperation()),
  );

/** Connects a knowledge base to a data source. You specify the configuration for the specific data source service in the dataSourceConfiguration field. */
export const makeCreateDataSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(createDataSourceOperation()),
  );

/** Creates a prompt flow that you can use to send an input through various steps to yield an output. Configure nodes, each of which corresponds to a step of the flow, and create connections between the nodes to create paths to different outputs. For more information, see How it works and Create a flow in Amazon Bedrock in the Amazon Bedrock User Guide. */
export const makeCreateFlow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(createFlowOperation()),
  );

/** Creates an alias of a flow for deployment. For more information, see Deploy a flow in Amazon Bedrock in the Amazon Bedrock User Guide. */
export const makeCreateFlowAlias = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(createFlowAliasOperation()),
  );

/** Creates a version of the flow that you can deploy. For more information, see Deploy a flow in Amazon Bedrock in the Amazon Bedrock User Guide. */
export const makeCreateFlowVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(createFlowVersionOperation()),
  );

/** Creates a knowledge base. A knowledge base contains your data sources so that Large Language Models (LLMs) can use your data. To create a knowledge base, you must first set up your data sources and configure a supported vector store. For more information, see Set up a knowledge base. */
export const makeCreateKnowledgeBase = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(createKnowledgeBaseOperation()),
  );

/** Creates a prompt in your prompt library that you can add to a flow. For more information, see Prompt management in Amazon Bedrock, Create a prompt using Prompt management and Prompt flows in Amazon Bedrock in the Amazon Bedrock User Guide. */
export const makeCreatePrompt = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(createPromptOperation()),
  );

/** Creates a static snapshot of your prompt that can be deployed to production. For more information, see Deploy prompts using Prompt management by creating versions in the Amazon Bedrock User Guide. */
export const makeCreatePromptVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(createPromptVersionOperation()),
  );

/** Creates a new retrieval instruction. The retrieval instruction is usable once its status becomes ACTIVE. Use GetRetrievalInstruction to check whether it is ready. */
export const makeCreateRetrievalInstruction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(
      createRetrievalInstructionOperation(),
    ),
  );

/** Creates an immutable numbered version from the retrieval instruction's current reviewed content. The service creates the version synchronously. */
export const makeCreateRetrievalInstructionVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(
      createRetrievalInstructionVersionOperation(),
    ),
  );

/** Creates a VPC configuration that lets a knowledge base connect to a resource in your private VPC. This operation is asynchronous: it returns a vpcConfigurationId with status CREATING. Poll GetVpcConfiguration until the status becomes CREATED or CREATE_FAILED. */
export const makeCreateVpcConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(createVpcConfigurationOperation()),
  );

/** Deletes an agent. */
export const makeDeleteAgent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(deleteAgentOperation()),
  );

/** Deletes an action group in an agent. Success means AWS accepted the request. */
export const makeDeleteAgentActionGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(deleteAgentActionGroupOperation()),
  );

/** Deletes an alias of an agent. */
export const makeDeleteAgentAlias = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(deleteAgentAliasOperation()),
  );

/** Deletes a version of an agent. */
export const makeDeleteAgentVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(deleteAgentVersionOperation()),
  );

/** Deletes a data source from a knowledge base. */
export const makeDeleteDataSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(deleteDataSourceOperation()),
  );

/** Deletes a flow. */
export const makeDeleteFlow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(deleteFlowOperation()),
  );

/** Deletes an alias of a flow. */
export const makeDeleteFlowAlias = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(deleteFlowAliasOperation()),
  );

/** Deletes a version of a flow. */
export const makeDeleteFlowVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(deleteFlowVersionOperation()),
  );

/** Deletes a knowledge base. Before deleting a knowledge base, you should disassociate the knowledge base from any agents that it is associated with by making a DisassociateAgentKnowledgeBase request. */
export const makeDeleteKnowledgeBase = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(deleteKnowledgeBaseOperation()),
  );

/** Deletes documents from a data source and syncs the changes to the knowledge base that is connected to it. For more information, see Ingest changes directly into a knowledge base in the Amazon Bedrock User Guide. */
export const makeDeleteKnowledgeBaseDocuments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(
      deleteKnowledgeBaseDocumentsOperation(),
    ),
  );

/** Deletes a prompt or a version of it, depending on whether you include the promptVersion field or not. For more information, see Delete prompts from the Prompt management tool and Delete a version of a prompt from the Prompt management tool in the Amazon Bedrock User Guide. */
export const makeDeletePrompt = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(deletePromptOperation()),
  );

/** Removes the resource policy associated with a knowledge base. After deletion, other AWS accounts can no longer access the knowledge base using cross-account permissions. */
export const makeDeleteResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(deleteResourcePolicyOperation()),
  );

/** Deletes a retrieval instruction or a single version of it. Omit retrievalInstructionVersion to delete the retrieval instruction itself; the service rejects that request with ConflictException while the retrieval instruction has versions or while lastTransitionStatus is CREATING or UPDATING. Specify retrievalInstructionVersion to delete only that version; the retrieval instruction and its other versions are unaffected. */
export const makeDeleteRetrievalInstruction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(
      deleteRetrievalInstructionOperation(),
    ),
  );

/** Deletes a VPC configuration. This operation is asynchronous: it returns status DELETING. Poll GetVpcConfiguration until it returns a ResourceNotFoundException, indicating the configuration is deleted. Delete requests are idempotent and safe to retry. */
export const makeDeleteVpcConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(deleteVpcConfigurationOperation()),
  );

/** Disassociates an agent collaborator. Success means AWS accepted the request. */
export const makeDisassociateAgentCollaborator = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(
      disassociateAgentCollaboratorOperation(),
    ),
  );

/** Disassociates a knowledge base from an agent. Success means AWS accepted the request. */
export const makeDisassociateAgentKnowledgeBase = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(
      disassociateAgentKnowledgeBaseOperation(),
    ),
  );

/** Gets information about an agent. */
export const makeGetAgent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(getAgentOperation()),
  );

/** Gets information about an action group for an agent. */
export const makeGetAgentActionGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(getAgentActionGroupOperation()),
  );

/** Gets information about an alias of an agent. */
export const makeGetAgentAlias = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(getAgentAliasOperation()),
  );

/** Retrieves information about an agent's collaborator. */
export const makeGetAgentCollaborator = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(getAgentCollaboratorOperation()),
  );

/** Gets information about a knowledge base associated with an agent. */
export const makeGetAgentKnowledgeBase = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(getAgentKnowledgeBaseOperation()),
  );

/** Gets details about a version of an agent. */
export const makeGetAgentVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(getAgentVersionOperation()),
  );

/** Gets information about a data source. */
export const makeGetDataSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(getDataSourceOperation()),
  );

/** Retrieves information about a flow. For more information, see Manage a flow in Amazon Bedrock in the Amazon Bedrock User Guide. */
export const makeGetFlow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(getFlowOperation()),
  );

/** Retrieves information about a flow. For more information, see Deploy a flow in Amazon Bedrock in the Amazon Bedrock User Guide. */
export const makeGetFlowAlias = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(getFlowAliasOperation()),
  );

/** Retrieves information about a version of a flow. For more information, see Deploy a flow in Amazon Bedrock in the Amazon Bedrock User Guide. */
export const makeGetFlowVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(getFlowVersionOperation()),
  );

/** Gets information about a data ingestion job. Data sources are ingested into your knowledge base so that Large Language Models (LLMs) can use your data. */
export const makeGetIngestionJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(getIngestionJobOperation()),
  );

/** Gets information about a knowledge base. */
export const makeGetKnowledgeBase = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(getKnowledgeBaseOperation()),
  );

/** Retrieves specific documents from a data source that is connected to a knowledge base. For more information, see Ingest changes directly into a knowledge base in the Amazon Bedrock User Guide. */
export const makeGetKnowledgeBaseDocuments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(
      getKnowledgeBaseDocumentsOperation(),
    ),
  );

/** Retrieves information about the working draft (DRAFT version) of a prompt or a version of it, depending on whether you include the promptVersion field or not. For more information, see View information about prompts using Prompt management and View information about a version of your prompt in the Amazon Bedrock User Guide. */
export const makeGetPrompt = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(getPromptOperation()),
  );

/** Retrieves the resource policy associated with a knowledge base. */
export const makeGetResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(getResourcePolicyOperation()),
  );

/** Gets a retrieval instruction. Also used to poll the terminal reporting of an asynchronous create or update. */
export const makeGetRetrievalInstruction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(getRetrievalInstructionOperation()),
  );

/** Returns the details and current status of a single VPC configuration. Use this operation to poll for the outcome of an asynchronous create or delete. */
export const makeGetVpcConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(getVpcConfigurationOperation()),
  );

/** Ingests documents directly into the knowledge base that is connected to the data source. The dataSourceType specified in the content for each document must match the type of the data source that you specify in the header. For more information, see Ingest changes directly into a knowledge base in the Amazon Bedrock User Guide. */
export const makeIngestKnowledgeBaseDocuments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(
      ingestKnowledgeBaseDocumentsOperation(),
    ),
  );

/** Lists the action groups for an agent and information about each one. This call returns one page. Use listAgentActionGroupsPages to read subsequent pages. */
export const makeListAgentActionGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(listAgentActionGroupsOperation()),
  );

/** Lists the aliases of an agent and information about each one. This call returns one page. Use listAgentAliasesPages to read subsequent pages. */
export const makeListAgentAliases = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(listAgentAliasesOperation()),
  );

/** Retrieve a list of an agent's collaborators. This call returns one page. Use listAgentCollaboratorsPages to read subsequent pages. */
export const makeListAgentCollaborators = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(listAgentCollaboratorsOperation()),
  );

/** Lists knowledge bases associated with an agent and information about each one. This call returns one page. Use listAgentKnowledgeBasesPages to read subsequent pages. */
export const makeListAgentKnowledgeBases = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(listAgentKnowledgeBasesOperation()),
  );

/** Lists the versions of an agent and information about each version. This call returns one page. Use listAgentVersionsPages to read subsequent pages. */
export const makeListAgentVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(listAgentVersionsOperation()),
  );

/** Lists the agents belonging to an account and information about each agent. This call returns one page. Use listAgentsPages to read subsequent pages. */
export const makeListAgents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(listAgentsOperation()),
  );

/** Lists the data sources in a knowledge base and information about each one. This call returns one page. Use listDataSourcesPages to read subsequent pages. */
export const makeListDataSources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(listDataSourcesOperation()),
  );

/** Returns a list of aliases for a flow. This call returns one page. Use listFlowAliasesPages to read subsequent pages. */
export const makeListFlowAliases = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(listFlowAliasesOperation()),
  );

/** Returns a list of information about each flow. For more information, see Deploy a flow in Amazon Bedrock in the Amazon Bedrock User Guide. This call returns one page. Use listFlowVersionsPages to read subsequent pages. */
export const makeListFlowVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(listFlowVersionsOperation()),
  );

/** Returns a list of flows and information about each flow. For more information, see Manage a flow in Amazon Bedrock in the Amazon Bedrock User Guide. This call returns one page. Use listFlowsPages to read subsequent pages. */
export const makeListFlows = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(listFlowsOperation()),
  );

/** Lists the data ingestion jobs for a data source. The list also includes information about each job. This call returns one page. Use listIngestionJobsPages to read subsequent pages. */
export const makeListIngestionJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(listIngestionJobsOperation()),
  );

/** Retrieves all the documents contained in a data source that is connected to a knowledge base. For more information, see Ingest changes directly into a knowledge base in the Amazon Bedrock User Guide. This call returns one page. Use listKnowledgeBaseDocumentsPages to read subsequent pages. */
export const makeListKnowledgeBaseDocuments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(
      listKnowledgeBaseDocumentsOperation(),
    ),
  );

/** Lists the knowledge bases in an account. The list also includesinformation about each knowledge base. This call returns one page. Use listKnowledgeBasesPages to read subsequent pages. */
export const makeListKnowledgeBases = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(listKnowledgeBasesOperation()),
  );

/** Returns either information about the working draft (DRAFT version) of each prompt in an account, or information about of all versions of a prompt, depending on whether you include the promptIdentifier field or not. For more information, see View information about prompts using Prompt management in the Amazon Bedrock User Guide. This call returns one page. Use listPromptsPages to read subsequent pages. */
export const makeListPrompts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(listPromptsOperation()),
  );

/** Lists the numbered versions of a retrieval instruction, newest first. DRAFT is not listed; read it with GetRetrievalInstruction without retrievalInstructionVersion. Results are paginated. Use the nextToken parameter to retrieve additional results. This call returns one page. Use listRetrievalInstructionVersionsPages to read subsequent pages. */
export const makeListRetrievalInstructionVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(
      listRetrievalInstructionVersionsOperation(),
    ),
  );

/** Lists the retrieval instructions in the caller's account. Results are paginated. Use the nextToken parameter to retrieve additional results. This call returns one page. Use listRetrievalInstructionsPages to read subsequent pages. */
export const makeListRetrievalInstructions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(
      listRetrievalInstructionsOperation(),
    ),
  );

/** List all the tags for the resource you specify. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(listTagsForResourceOperation()),
  );

/** Returns a paginated list of the VPC configurations for a knowledge base. You can optionally filter by status. Use the nextToken parameter to retrieve additional results. This call returns one page. Use listVpcConfigurationsPages to read subsequent pages. */
export const makeListVpcConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(listVpcConfigurationsOperation()),
  );

/** Creates a DRAFT version of the agent that can be used for internal testing. */
export const makePrepareAgent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(prepareAgentOperation()),
  );

/** Prepares the DRAFT version of a flow so that it can be invoked. For more information, see Test a flow in Amazon Bedrock in the Amazon Bedrock User Guide. */
export const makePrepareFlow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(prepareFlowOperation()),
  );

/** Associates a resource policy with a knowledge base. A resource policy allows other AWS accounts to access the knowledge base. For more information, see Cross-account access for knowledge bases. */
export const makePutResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(putResourcePolicyOperation()),
  );

/** Begins a data ingestion job. Data sources are ingested into your knowledge base so that Large Language Models (LLMs) can use your data. */
export const makeStartIngestionJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(startIngestionJobOperation()),
  );

/** Stops a currently running data ingestion job. You can send a StartIngestionJob request again to ingest the rest of your data when you are ready. */
export const makeStopIngestionJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(stopIngestionJobOperation()),
  );

/** Associate tags with a resource. For more information, see Tagging resources in the Amazon Bedrock User Guide. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(tagResourceOperation()),
  );

/** Remove tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(untagResourceOperation()),
  );

/** Updates the configuration of an agent. */
export const makeUpdateAgent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(updateAgentOperation()),
  );

/** Updates the configuration for an action group for an agent. */
export const makeUpdateAgentActionGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(updateAgentActionGroupOperation()),
  );

/** Updates configurations for an alias of an agent. */
export const makeUpdateAgentAlias = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(updateAgentAliasOperation()),
  );

/** Updates an agent's collaborator. */
export const makeUpdateAgentCollaborator = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(updateAgentCollaboratorOperation()),
  );

/** Updates the configuration for a knowledge base that has been associated with an agent. */
export const makeUpdateAgentKnowledgeBase = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(updateAgentKnowledgeBaseOperation()),
  );

/** Updates the configurations for a data source connector. */
export const makeUpdateDataSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(updateDataSourceOperation()),
  );

/** Modifies a flow. Include both fields that you want to keep and fields that you want to change. For more information, see How it works and Create a flow in Amazon Bedrock in the Amazon Bedrock User Guide. */
export const makeUpdateFlow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(updateFlowOperation()),
  );

/** Modifies the alias of a flow. Include both fields that you want to keep and ones that you want to change. For more information, see Deploy a flow in Amazon Bedrock in the Amazon Bedrock User Guide. */
export const makeUpdateFlowAlias = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(updateFlowAliasOperation()),
  );

/** Updates the configuration of a knowledge base with the fields that you specify. Because all fields will be overwritten, you must include the same values for fields that you want to keep the same. */
export const makeUpdateKnowledgeBase = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(updateKnowledgeBaseOperation()),
  );

/** Modifies a prompt in your prompt library. Include both fields that you want to keep and fields that you want to replace. For more information, see Prompt management in Amazon Bedrock and Edit prompts in your prompt library in the Amazon Bedrock User Guide. */
export const makeUpdatePrompt = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(updatePromptOperation()),
  );

/** Updates the content of a retrieval instruction. The update is processed asynchronously; the stored content is a candidate until content review passes, and the served content does not change while the update is in flight. The service rejects the request with ConflictException while lastTransitionStatus is CREATING or UPDATING. */
export const makeUpdateRetrievalInstruction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(
      updateRetrievalInstructionOperation(),
    ),
  );

/** Validates the definition of a flow. */
export const makeValidateFlowDefinition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(validateFlowDefinitionOperation()),
  );

/** The makeBedrockAgentClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeBedrockAgentClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(bedrockAgentService);
    const bindOperationPages = aws.bindOperationPages(bedrockAgentService);
    const listAgentActionGroupsOperationDefinition =
      listAgentActionGroupsOperation();
    const listAgentAliasesOperationDefinition = listAgentAliasesOperation();
    const listAgentCollaboratorsOperationDefinition =
      listAgentCollaboratorsOperation();
    const listAgentKnowledgeBasesOperationDefinition =
      listAgentKnowledgeBasesOperation();
    const listAgentVersionsOperationDefinition = listAgentVersionsOperation();
    const listAgentsOperationDefinition = listAgentsOperation();
    const listDataSourcesOperationDefinition = listDataSourcesOperation();
    const listFlowAliasesOperationDefinition = listFlowAliasesOperation();
    const listFlowVersionsOperationDefinition = listFlowVersionsOperation();
    const listFlowsOperationDefinition = listFlowsOperation();
    const listIngestionJobsOperationDefinition = listIngestionJobsOperation();
    const listKnowledgeBaseDocumentsOperationDefinition =
      listKnowledgeBaseDocumentsOperation();
    const listKnowledgeBasesOperationDefinition = listKnowledgeBasesOperation();
    const listPromptsOperationDefinition = listPromptsOperation();
    const listRetrievalInstructionVersionsOperationDefinition =
      listRetrievalInstructionVersionsOperation();
    const listRetrievalInstructionsOperationDefinition =
      listRetrievalInstructionsOperation();
    const listVpcConfigurationsOperationDefinition =
      listVpcConfigurationsOperation();
    return {
      /** Makes an agent a collaborator for another agent. */
      associateAgentCollaborator: bindOperation(
        associateAgentCollaboratorOperation(),
      ),
      /** Associates a knowledge base with an agent. If a knowledge base is associated and its indexState is set to Enabled, the agent queries the knowledge base for information to augment its response to the user. */
      associateAgentKnowledgeBase: bindOperation(
        associateAgentKnowledgeBaseOperation(),
      ),
      /** Amazon Bedrock Agents (now Amazon Bedrock Agents Classic) is no longer open to new customers. For capabilities similar to Bedrock Agents Classic, explore Amazon Bedrock AgentCore. Existing customers can continue to use the service as normal. For more information, see Amazon Bedrock Agents Classic availability change. */
      createAgent: bindOperation(createAgentOperation()),
      /** Creates an action group for an agent. An action group represents the actions that an agent can carry out for the customer by defining the APIs that an agent can call and the logic for calling them. */
      createAgentActionGroup: bindOperation(createAgentActionGroupOperation()),
      /** Creates an alias of an agent that can be used to deploy the agent. */
      createAgentAlias: bindOperation(createAgentAliasOperation()),
      /** Connects a knowledge base to a data source. You specify the configuration for the specific data source service in the dataSourceConfiguration field. */
      createDataSource: bindOperation(createDataSourceOperation()),
      /** Creates a prompt flow that you can use to send an input through various steps to yield an output. Configure nodes, each of which corresponds to a step of the flow, and create connections between the nodes to create paths to different outputs. For more information, see How it works and Create a flow in Amazon Bedrock in the Amazon Bedrock User Guide. */
      createFlow: bindOperation(createFlowOperation()),
      /** Creates an alias of a flow for deployment. For more information, see Deploy a flow in Amazon Bedrock in the Amazon Bedrock User Guide. */
      createFlowAlias: bindOperation(createFlowAliasOperation()),
      /** Creates a version of the flow that you can deploy. For more information, see Deploy a flow in Amazon Bedrock in the Amazon Bedrock User Guide. */
      createFlowVersion: bindOperation(createFlowVersionOperation()),
      /** Creates a knowledge base. A knowledge base contains your data sources so that Large Language Models (LLMs) can use your data. To create a knowledge base, you must first set up your data sources and configure a supported vector store. For more information, see Set up a knowledge base. */
      createKnowledgeBase: bindOperation(createKnowledgeBaseOperation()),
      /** Creates a prompt in your prompt library that you can add to a flow. For more information, see Prompt management in Amazon Bedrock, Create a prompt using Prompt management and Prompt flows in Amazon Bedrock in the Amazon Bedrock User Guide. */
      createPrompt: bindOperation(createPromptOperation()),
      /** Creates a static snapshot of your prompt that can be deployed to production. For more information, see Deploy prompts using Prompt management by creating versions in the Amazon Bedrock User Guide. */
      createPromptVersion: bindOperation(createPromptVersionOperation()),
      /** Creates a new retrieval instruction. The retrieval instruction is usable once its status becomes ACTIVE. Use GetRetrievalInstruction to check whether it is ready. */
      createRetrievalInstruction: bindOperation(
        createRetrievalInstructionOperation(),
      ),
      /** Creates an immutable numbered version from the retrieval instruction's current reviewed content. The service creates the version synchronously. */
      createRetrievalInstructionVersion: bindOperation(
        createRetrievalInstructionVersionOperation(),
      ),
      /** Creates a VPC configuration that lets a knowledge base connect to a resource in your private VPC. This operation is asynchronous: it returns a vpcConfigurationId with status CREATING. Poll GetVpcConfiguration until the status becomes CREATED or CREATE_FAILED. */
      createVpcConfiguration: bindOperation(createVpcConfigurationOperation()),
      /** Deletes an agent. */
      deleteAgent: bindOperation(deleteAgentOperation()),
      /** Deletes an action group in an agent. Success means AWS accepted the request. */
      deleteAgentActionGroup: bindOperation(deleteAgentActionGroupOperation()),
      /** Deletes an alias of an agent. */
      deleteAgentAlias: bindOperation(deleteAgentAliasOperation()),
      /** Deletes a version of an agent. */
      deleteAgentVersion: bindOperation(deleteAgentVersionOperation()),
      /** Deletes a data source from a knowledge base. */
      deleteDataSource: bindOperation(deleteDataSourceOperation()),
      /** Deletes a flow. */
      deleteFlow: bindOperation(deleteFlowOperation()),
      /** Deletes an alias of a flow. */
      deleteFlowAlias: bindOperation(deleteFlowAliasOperation()),
      /** Deletes a version of a flow. */
      deleteFlowVersion: bindOperation(deleteFlowVersionOperation()),
      /** Deletes a knowledge base. Before deleting a knowledge base, you should disassociate the knowledge base from any agents that it is associated with by making a DisassociateAgentKnowledgeBase request. */
      deleteKnowledgeBase: bindOperation(deleteKnowledgeBaseOperation()),
      /** Deletes documents from a data source and syncs the changes to the knowledge base that is connected to it. For more information, see Ingest changes directly into a knowledge base in the Amazon Bedrock User Guide. */
      deleteKnowledgeBaseDocuments: bindOperation(
        deleteKnowledgeBaseDocumentsOperation(),
      ),
      /** Deletes a prompt or a version of it, depending on whether you include the promptVersion field or not. For more information, see Delete prompts from the Prompt management tool and Delete a version of a prompt from the Prompt management tool in the Amazon Bedrock User Guide. */
      deletePrompt: bindOperation(deletePromptOperation()),
      /** Removes the resource policy associated with a knowledge base. After deletion, other AWS accounts can no longer access the knowledge base using cross-account permissions. */
      deleteResourcePolicy: bindOperation(deleteResourcePolicyOperation()),
      /** Deletes a retrieval instruction or a single version of it. Omit retrievalInstructionVersion to delete the retrieval instruction itself; the service rejects that request with ConflictException while the retrieval instruction has versions or while lastTransitionStatus is CREATING or UPDATING. Specify retrievalInstructionVersion to delete only that version; the retrieval instruction and its other versions are unaffected. */
      deleteRetrievalInstruction: bindOperation(
        deleteRetrievalInstructionOperation(),
      ),
      /** Deletes a VPC configuration. This operation is asynchronous: it returns status DELETING. Poll GetVpcConfiguration until it returns a ResourceNotFoundException, indicating the configuration is deleted. Delete requests are idempotent and safe to retry. */
      deleteVpcConfiguration: bindOperation(deleteVpcConfigurationOperation()),
      /** Disassociates an agent collaborator. Success means AWS accepted the request. */
      disassociateAgentCollaborator: bindOperation(
        disassociateAgentCollaboratorOperation(),
      ),
      /** Disassociates a knowledge base from an agent. Success means AWS accepted the request. */
      disassociateAgentKnowledgeBase: bindOperation(
        disassociateAgentKnowledgeBaseOperation(),
      ),
      /** Gets information about an agent. */
      getAgent: bindOperation(getAgentOperation()),
      /** Gets information about an action group for an agent. */
      getAgentActionGroup: bindOperation(getAgentActionGroupOperation()),
      /** Gets information about an alias of an agent. */
      getAgentAlias: bindOperation(getAgentAliasOperation()),
      /** Retrieves information about an agent's collaborator. */
      getAgentCollaborator: bindOperation(getAgentCollaboratorOperation()),
      /** Gets information about a knowledge base associated with an agent. */
      getAgentKnowledgeBase: bindOperation(getAgentKnowledgeBaseOperation()),
      /** Gets details about a version of an agent. */
      getAgentVersion: bindOperation(getAgentVersionOperation()),
      /** Gets information about a data source. */
      getDataSource: bindOperation(getDataSourceOperation()),
      /** Retrieves information about a flow. For more information, see Manage a flow in Amazon Bedrock in the Amazon Bedrock User Guide. */
      getFlow: bindOperation(getFlowOperation()),
      /** Retrieves information about a flow. For more information, see Deploy a flow in Amazon Bedrock in the Amazon Bedrock User Guide. */
      getFlowAlias: bindOperation(getFlowAliasOperation()),
      /** Retrieves information about a version of a flow. For more information, see Deploy a flow in Amazon Bedrock in the Amazon Bedrock User Guide. */
      getFlowVersion: bindOperation(getFlowVersionOperation()),
      /** Gets information about a data ingestion job. Data sources are ingested into your knowledge base so that Large Language Models (LLMs) can use your data. */
      getIngestionJob: bindOperation(getIngestionJobOperation()),
      /** Gets information about a knowledge base. */
      getKnowledgeBase: bindOperation(getKnowledgeBaseOperation()),
      /** Retrieves specific documents from a data source that is connected to a knowledge base. For more information, see Ingest changes directly into a knowledge base in the Amazon Bedrock User Guide. */
      getKnowledgeBaseDocuments: bindOperation(
        getKnowledgeBaseDocumentsOperation(),
      ),
      /** Retrieves information about the working draft (DRAFT version) of a prompt or a version of it, depending on whether you include the promptVersion field or not. For more information, see View information about prompts using Prompt management and View information about a version of your prompt in the Amazon Bedrock User Guide. */
      getPrompt: bindOperation(getPromptOperation()),
      /** Retrieves the resource policy associated with a knowledge base. */
      getResourcePolicy: bindOperation(getResourcePolicyOperation()),
      /** Gets a retrieval instruction. Also used to poll the terminal reporting of an asynchronous create or update. */
      getRetrievalInstruction: bindOperation(
        getRetrievalInstructionOperation(),
      ),
      /** Returns the details and current status of a single VPC configuration. Use this operation to poll for the outcome of an asynchronous create or delete. */
      getVpcConfiguration: bindOperation(getVpcConfigurationOperation()),
      /** Ingests documents directly into the knowledge base that is connected to the data source. The dataSourceType specified in the content for each document must match the type of the data source that you specify in the header. For more information, see Ingest changes directly into a knowledge base in the Amazon Bedrock User Guide. */
      ingestKnowledgeBaseDocuments: bindOperation(
        ingestKnowledgeBaseDocumentsOperation(),
      ),
      /** Lists the action groups for an agent and information about each one. This call returns one page. Use listAgentActionGroupsPages to read subsequent pages. */
      listAgentActionGroups: bindOperation(
        listAgentActionGroupsOperationDefinition,
      ),
      /** Lists the aliases of an agent and information about each one. This call returns one page. Use listAgentAliasesPages to read subsequent pages. */
      listAgentAliases: bindOperation(listAgentAliasesOperationDefinition),
      /** Retrieve a list of an agent's collaborators. This call returns one page. Use listAgentCollaboratorsPages to read subsequent pages. */
      listAgentCollaborators: bindOperation(
        listAgentCollaboratorsOperationDefinition,
      ),
      /** Lists knowledge bases associated with an agent and information about each one. This call returns one page. Use listAgentKnowledgeBasesPages to read subsequent pages. */
      listAgentKnowledgeBases: bindOperation(
        listAgentKnowledgeBasesOperationDefinition,
      ),
      /** Lists the versions of an agent and information about each version. This call returns one page. Use listAgentVersionsPages to read subsequent pages. */
      listAgentVersions: bindOperation(listAgentVersionsOperationDefinition),
      /** Lists the agents belonging to an account and information about each agent. This call returns one page. Use listAgentsPages to read subsequent pages. */
      listAgents: bindOperation(listAgentsOperationDefinition),
      /** Lists the data sources in a knowledge base and information about each one. This call returns one page. Use listDataSourcesPages to read subsequent pages. */
      listDataSources: bindOperation(listDataSourcesOperationDefinition),
      /** Returns a list of aliases for a flow. This call returns one page. Use listFlowAliasesPages to read subsequent pages. */
      listFlowAliases: bindOperation(listFlowAliasesOperationDefinition),
      /** Returns a list of information about each flow. For more information, see Deploy a flow in Amazon Bedrock in the Amazon Bedrock User Guide. This call returns one page. Use listFlowVersionsPages to read subsequent pages. */
      listFlowVersions: bindOperation(listFlowVersionsOperationDefinition),
      /** Returns a list of flows and information about each flow. For more information, see Manage a flow in Amazon Bedrock in the Amazon Bedrock User Guide. This call returns one page. Use listFlowsPages to read subsequent pages. */
      listFlows: bindOperation(listFlowsOperationDefinition),
      /** Lists the data ingestion jobs for a data source. The list also includes information about each job. This call returns one page. Use listIngestionJobsPages to read subsequent pages. */
      listIngestionJobs: bindOperation(listIngestionJobsOperationDefinition),
      /** Retrieves all the documents contained in a data source that is connected to a knowledge base. For more information, see Ingest changes directly into a knowledge base in the Amazon Bedrock User Guide. This call returns one page. Use listKnowledgeBaseDocumentsPages to read subsequent pages. */
      listKnowledgeBaseDocuments: bindOperation(
        listKnowledgeBaseDocumentsOperationDefinition,
      ),
      /** Lists the knowledge bases in an account. The list also includesinformation about each knowledge base. This call returns one page. Use listKnowledgeBasesPages to read subsequent pages. */
      listKnowledgeBases: bindOperation(listKnowledgeBasesOperationDefinition),
      /** Returns either information about the working draft (DRAFT version) of each prompt in an account, or information about of all versions of a prompt, depending on whether you include the promptIdentifier field or not. For more information, see View information about prompts using Prompt management in the Amazon Bedrock User Guide. This call returns one page. Use listPromptsPages to read subsequent pages. */
      listPrompts: bindOperation(listPromptsOperationDefinition),
      /** Lists the numbered versions of a retrieval instruction, newest first. DRAFT is not listed; read it with GetRetrievalInstruction without retrievalInstructionVersion. Results are paginated. Use the nextToken parameter to retrieve additional results. This call returns one page. Use listRetrievalInstructionVersionsPages to read subsequent pages. */
      listRetrievalInstructionVersions: bindOperation(
        listRetrievalInstructionVersionsOperationDefinition,
      ),
      /** Lists the retrieval instructions in the caller's account. Results are paginated. Use the nextToken parameter to retrieve additional results. This call returns one page. Use listRetrievalInstructionsPages to read subsequent pages. */
      listRetrievalInstructions: bindOperation(
        listRetrievalInstructionsOperationDefinition,
      ),
      /** List all the tags for the resource you specify. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Returns a paginated list of the VPC configurations for a knowledge base. You can optionally filter by status. Use the nextToken parameter to retrieve additional results. This call returns one page. Use listVpcConfigurationsPages to read subsequent pages. */
      listVpcConfigurations: bindOperation(
        listVpcConfigurationsOperationDefinition,
      ),
      /** Creates a DRAFT version of the agent that can be used for internal testing. */
      prepareAgent: bindOperation(prepareAgentOperation()),
      /** Prepares the DRAFT version of a flow so that it can be invoked. For more information, see Test a flow in Amazon Bedrock in the Amazon Bedrock User Guide. */
      prepareFlow: bindOperation(prepareFlowOperation()),
      /** Associates a resource policy with a knowledge base. A resource policy allows other AWS accounts to access the knowledge base. For more information, see Cross-account access for knowledge bases. */
      putResourcePolicy: bindOperation(putResourcePolicyOperation()),
      /** Begins a data ingestion job. Data sources are ingested into your knowledge base so that Large Language Models (LLMs) can use your data. */
      startIngestionJob: bindOperation(startIngestionJobOperation()),
      /** Stops a currently running data ingestion job. You can send a StartIngestionJob request again to ingest the rest of your data when you are ready. */
      stopIngestionJob: bindOperation(stopIngestionJobOperation()),
      /** Associate tags with a resource. For more information, see Tagging resources in the Amazon Bedrock User Guide. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Remove tags from a resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the configuration of an agent. */
      updateAgent: bindOperation(updateAgentOperation()),
      /** Updates the configuration for an action group for an agent. */
      updateAgentActionGroup: bindOperation(updateAgentActionGroupOperation()),
      /** Updates configurations for an alias of an agent. */
      updateAgentAlias: bindOperation(updateAgentAliasOperation()),
      /** Updates an agent's collaborator. */
      updateAgentCollaborator: bindOperation(
        updateAgentCollaboratorOperation(),
      ),
      /** Updates the configuration for a knowledge base that has been associated with an agent. */
      updateAgentKnowledgeBase: bindOperation(
        updateAgentKnowledgeBaseOperation(),
      ),
      /** Updates the configurations for a data source connector. */
      updateDataSource: bindOperation(updateDataSourceOperation()),
      /** Modifies a flow. Include both fields that you want to keep and fields that you want to change. For more information, see How it works and Create a flow in Amazon Bedrock in the Amazon Bedrock User Guide. */
      updateFlow: bindOperation(updateFlowOperation()),
      /** Modifies the alias of a flow. Include both fields that you want to keep and ones that you want to change. For more information, see Deploy a flow in Amazon Bedrock in the Amazon Bedrock User Guide. */
      updateFlowAlias: bindOperation(updateFlowAliasOperation()),
      /** Updates the configuration of a knowledge base with the fields that you specify. Because all fields will be overwritten, you must include the same values for fields that you want to keep the same. */
      updateKnowledgeBase: bindOperation(updateKnowledgeBaseOperation()),
      /** Modifies a prompt in your prompt library. Include both fields that you want to keep and fields that you want to replace. For more information, see Prompt management in Amazon Bedrock and Edit prompts in your prompt library in the Amazon Bedrock User Guide. */
      updatePrompt: bindOperation(updatePromptOperation()),
      /** Updates the content of a retrieval instruction. The update is processed asynchronously; the stored content is a candidate until content review passes, and the served content does not change while the update is in flight. The service rejects the request with ConflictException while lastTransitionStatus is CREATING or UPDATING. */
      updateRetrievalInstruction: bindOperation(
        updateRetrievalInstructionOperation(),
      ),
      /** Validates the definition of a flow. */
      validateFlowDefinition: bindOperation(validateFlowDefinitionOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAgentActionGroupsPages: bindOperationPages(
        listAgentActionGroupsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAgentAliasesPages: bindOperationPages(
        listAgentAliasesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAgentCollaboratorsPages: bindOperationPages(
        listAgentCollaboratorsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAgentKnowledgeBasesPages: bindOperationPages(
        listAgentKnowledgeBasesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAgentVersionsPages: bindOperationPages(
        listAgentVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAgentsPages: bindOperationPages(listAgentsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDataSourcesPages: bindOperationPages(
        listDataSourcesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFlowAliasesPages: bindOperationPages(
        listFlowAliasesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFlowVersionsPages: bindOperationPages(
        listFlowVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFlowsPages: bindOperationPages(listFlowsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listIngestionJobsPages: bindOperationPages(
        listIngestionJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listKnowledgeBaseDocumentsPages: bindOperationPages(
        listKnowledgeBaseDocumentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listKnowledgeBasesPages: bindOperationPages(
        listKnowledgeBasesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPromptsPages: bindOperationPages(listPromptsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRetrievalInstructionVersionsPages: bindOperationPages(
        listRetrievalInstructionVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRetrievalInstructionsPages: bindOperationPages(
        listRetrievalInstructionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listVpcConfigurationsPages: bindOperationPages(
        listVpcConfigurationsOperationDefinition,
      ),
    };
  },
);
