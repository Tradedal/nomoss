import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import { encodeKeys } from "effect/Schema";
import { pick } from "effect/Struct";
import {
  AccessDeniedException,
  AssociateAgentCollaboratorRequest,
  AssociateAgentCollaboratorResponseContent,
  AssociateAgentKnowledgeBaseRequest,
  AssociateAgentKnowledgeBaseResponseContent,
  ConflictException,
  CreateAgentActionGroupRequest,
  CreateAgentActionGroupResponseContent,
  CreateAgentAliasRequest,
  CreateAgentAliasResponseContent,
  CreateAgentRequest,
  CreateAgentResponseContent,
  CreateDataSourceRequest,
  CreateDataSourceResponseContent,
  CreateFlowAliasRequest,
  CreateFlowAliasResponseContent,
  CreateFlowRequest,
  CreateFlowResponseContent,
  CreateFlowVersionRequest,
  CreateFlowVersionResponseContent,
  CreateKnowledgeBaseRequest,
  CreateKnowledgeBaseResponseContent,
  CreatePromptRequest,
  CreatePromptResponseContent,
  CreatePromptVersionRequest,
  CreatePromptVersionResponseContent,
  CreateRetrievalInstructionRequest,
  CreateRetrievalInstructionResponseContent,
  CreateRetrievalInstructionVersionRequest,
  CreateRetrievalInstructionVersionResponseContent,
  CreateVpcConfigurationRequest,
  CreateVpcConfigurationResponseContent,
  DeleteAgentActionGroupRequest,
  DeleteAgentAliasRequest,
  DeleteAgentAliasResponseContent,
  DeleteAgentRequest,
  DeleteAgentResponseContent,
  DeleteAgentVersionRequest,
  DeleteAgentVersionResponseContent,
  DeleteDataSourceRequest,
  DeleteDataSourceResponseContent,
  DeleteFlowAliasRequest,
  DeleteFlowAliasResponseContent,
  DeleteFlowRequest,
  DeleteFlowResponseContent,
  DeleteFlowVersionRequest,
  DeleteFlowVersionResponseContent,
  DeleteKnowledgeBaseDocumentsRequest,
  DeleteKnowledgeBaseDocumentsResponseContent,
  DeleteKnowledgeBaseRequest,
  DeleteKnowledgeBaseResponseContent,
  DeletePromptRequest,
  DeletePromptResponseContent,
  DeleteResourcePolicyRequest,
  DeleteResourcePolicyResponseContent,
  DeleteRetrievalInstructionRequest,
  DeleteRetrievalInstructionResponseContent,
  DeleteVpcConfigurationRequest,
  DeleteVpcConfigurationResponseContent,
  DisassociateAgentCollaboratorRequest,
  DisassociateAgentKnowledgeBaseRequest,
  GetAgentActionGroupRequest,
  GetAgentActionGroupResponseContent,
  GetAgentAliasRequest,
  GetAgentAliasResponseContent,
  GetAgentCollaboratorRequest,
  GetAgentCollaboratorResponseContent,
  GetAgentKnowledgeBaseRequest,
  GetAgentKnowledgeBaseResponseContent,
  GetAgentRequest,
  GetAgentResponseContent,
  GetAgentVersionRequest,
  GetAgentVersionResponseContent,
  GetDataSourceRequest,
  GetDataSourceResponseContent,
  GetFlowAliasRequest,
  GetFlowAliasResponseContent,
  GetFlowRequest,
  GetFlowResponseContent,
  GetFlowVersionRequest,
  GetFlowVersionResponseContent,
  GetIngestionJobRequest,
  GetIngestionJobResponseContent,
  GetKnowledgeBaseDocumentsRequest,
  GetKnowledgeBaseDocumentsResponseContent,
  GetKnowledgeBaseRequest,
  GetKnowledgeBaseResponseContent,
  GetPromptRequest,
  GetPromptResponseContent,
  GetResourcePolicyRequest,
  GetResourcePolicyResponseContent,
  GetRetrievalInstructionRequest,
  GetRetrievalInstructionResponseContent,
  GetVpcConfigurationRequest,
  GetVpcConfigurationResponseContent,
  IngestKnowledgeBaseDocumentsRequest,
  IngestKnowledgeBaseDocumentsResponseContent,
  InternalServerException,
  ListAgentActionGroupsRequest,
  ListAgentActionGroupsResponseContent,
  ListAgentAliasesRequest,
  ListAgentAliasesResponseContent,
  ListAgentCollaboratorsRequest,
  ListAgentCollaboratorsResponseContent,
  ListAgentKnowledgeBasesRequest,
  ListAgentKnowledgeBasesResponseContent,
  ListAgentsRequest,
  ListAgentsResponseContent,
  ListAgentVersionsRequest,
  ListAgentVersionsResponseContent,
  ListDataSourcesRequest,
  ListDataSourcesResponseContent,
  ListFlowAliasesRequest,
  ListFlowAliasesResponseContent,
  ListFlowsRequest,
  ListFlowsResponseContent,
  ListFlowVersionsRequest,
  ListFlowVersionsResponseContent,
  ListIngestionJobsRequest,
  ListIngestionJobsResponseContent,
  ListKnowledgeBaseDocumentsRequest,
  ListKnowledgeBaseDocumentsResponseContent,
  ListKnowledgeBasesRequest,
  ListKnowledgeBasesResponseContent,
  ListPromptsRequest,
  ListPromptsResponseContent,
  ListRetrievalInstructionsRequest,
  ListRetrievalInstructionsResponseContent,
  ListRetrievalInstructionVersionsRequest,
  ListRetrievalInstructionVersionsResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  ListVpcConfigurationsRequest,
  ListVpcConfigurationsResponseContent,
  PrepareAgentRequest,
  PrepareAgentResponseContent,
  PrepareFlowRequest,
  PrepareFlowResponseContent,
  PutResourcePolicyRequest,
  PutResourcePolicyResponseContent,
  ResourceNotFoundException,
  ServiceQuotaExceededException,
  StartIngestionJobRequest,
  StartIngestionJobResponseContent,
  StopIngestionJobRequest,
  StopIngestionJobResponseContent,
  TagResourceRequest,
  ThrottlingException,
  UntagResourceRequest,
  UpdateAgentActionGroupRequest,
  UpdateAgentActionGroupResponseContent,
  UpdateAgentAliasRequest,
  UpdateAgentAliasResponseContent,
  UpdateAgentCollaboratorRequest,
  UpdateAgentCollaboratorResponseContent,
  UpdateAgentKnowledgeBaseRequest,
  UpdateAgentKnowledgeBaseResponseContent,
  UpdateAgentRequest,
  UpdateAgentResponseContent,
  UpdateDataSourceRequest,
  UpdateDataSourceResponseContent,
  UpdateFlowAliasRequest,
  UpdateFlowAliasResponseContent,
  UpdateFlowRequest,
  UpdateFlowResponseContent,
  UpdateKnowledgeBaseRequest,
  UpdateKnowledgeBaseResponseContent,
  UpdatePromptRequest,
  UpdatePromptResponseContent,
  UpdateRetrievalInstructionRequest,
  UpdateRetrievalInstructionResponseContent,
  ValidateFlowDefinitionRequest,
  ValidateFlowDefinitionResponseContent,
  ValidationException,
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
  schema: AccessDeniedException,
};

const bedrockAgentErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const bedrockAgentErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: InternalServerException,
};

const bedrockAgentErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const bedrockAgentErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const bedrockAgentErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const bedrockAgentErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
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
      params: AssociateAgentCollaboratorRequest.mapFields(
        pick(["agentId", "agentVersion"]),
      ),
      payload: AssociateAgentCollaboratorRequest.mapFields(
        pick([
          "collaborationInstruction",
          "clientToken",
          "agentDescriptor",
          "collaboratorName",
          "relayConversationHistory",
        ]),
      ),
    },
    input: AssociateAgentCollaboratorRequest,
    output: AssociateAgentCollaboratorResponseContent,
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
      params: AssociateAgentKnowledgeBaseRequest.mapFields(
        pick(["agentId", "agentVersion"]),
      ),
      payload: AssociateAgentKnowledgeBaseRequest.mapFields(
        pick(["description", "knowledgeBaseId", "knowledgeBaseState"]),
      ),
    },
    input: AssociateAgentKnowledgeBaseRequest,
    output: AssociateAgentKnowledgeBaseResponseContent,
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
      payload: CreateAgentRequest.mapFields(
        pick([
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
    input: CreateAgentRequest,
    output: CreateAgentResponseContent,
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
      params: CreateAgentActionGroupRequest.mapFields(
        pick(["agentId", "agentVersion"]),
      ),
      payload: CreateAgentActionGroupRequest.mapFields(
        pick([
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
    input: CreateAgentActionGroupRequest,
    output: CreateAgentActionGroupResponseContent,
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
      params: CreateAgentAliasRequest.mapFields(pick(["agentId"])),
      payload: CreateAgentAliasRequest.mapFields(
        pick([
          "routingConfiguration",
          "agentAliasName",
          "clientToken",
          "description",
          "tags",
        ]),
      ),
    },
    input: CreateAgentAliasRequest,
    output: CreateAgentAliasResponseContent,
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
      params: CreateDataSourceRequest.mapFields(pick(["knowledgeBaseId"])),
      payload: CreateDataSourceRequest.mapFields(
        pick([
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
    input: CreateDataSourceRequest,
    output: CreateDataSourceResponseContent,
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
      payload: CreateFlowRequest.mapFields(
        pick([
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
    input: CreateFlowRequest,
    output: CreateFlowResponseContent,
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
      params: CreateFlowAliasRequest.mapFields(pick(["flowIdentifier"])),
      payload: CreateFlowAliasRequest.mapFields(
        pick([
          "routingConfiguration",
          "clientToken",
          "name",
          "description",
          "concurrencyConfiguration",
          "tags",
        ]),
      ),
    },
    input: CreateFlowAliasRequest,
    output: CreateFlowAliasResponseContent,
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
      params: CreateFlowVersionRequest.mapFields(pick(["flowIdentifier"])),
      payload: CreateFlowVersionRequest.mapFields(
        pick(["clientToken", "description"]),
      ),
    },
    input: CreateFlowVersionRequest,
    output: CreateFlowVersionResponseContent,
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
      payload: CreateKnowledgeBaseRequest.mapFields(
        pick([
          "userContextModeForRetrieval",
          "trustedIdentitySources",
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
    input: CreateKnowledgeBaseRequest,
    output: CreateKnowledgeBaseResponseContent,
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
      payload: CreatePromptRequest.mapFields(
        pick([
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
    input: CreatePromptRequest,
    output: CreatePromptResponseContent,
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
      params: CreatePromptVersionRequest.mapFields(pick(["promptIdentifier"])),
      payload: CreatePromptVersionRequest.mapFields(
        pick(["clientToken", "description", "tags"]),
      ),
    },
    input: CreatePromptVersionRequest,
    output: CreatePromptVersionResponseContent,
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
      payload: CreateRetrievalInstructionRequest.mapFields(
        pick([
          "clientToken",
          "instruction",
          "customerEncryptionKeyArn",
          "name",
          "description",
          "tags",
        ]),
      ),
    },
    input: CreateRetrievalInstructionRequest,
    output: CreateRetrievalInstructionResponseContent,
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
      params: CreateRetrievalInstructionVersionRequest.mapFields(
        pick(["retrievalInstructionId"]),
      ),
      payload: CreateRetrievalInstructionVersionRequest.mapFields(
        pick(["clientToken", "description"]),
      ),
    },
    input: CreateRetrievalInstructionVersionRequest,
    output: CreateRetrievalInstructionVersionResponseContent,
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
      params: CreateVpcConfigurationRequest.mapFields(
        pick(["knowledgeBaseId"]),
      ),
      payload: CreateVpcConfigurationRequest.mapFields(
        pick([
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
    input: CreateVpcConfigurationRequest,
    output: CreateVpcConfigurationResponseContent,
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
      params: DeleteAgentRequest.mapFields(pick(["agentId"])),
      query: DeleteAgentRequest.mapFields(pick(["skipResourceInUseCheck"])),
    },
    input: DeleteAgentRequest,
    output: DeleteAgentResponseContent,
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
      params: DeleteAgentActionGroupRequest.mapFields(
        pick(["agentId", "actionGroupId", "agentVersion"]),
      ),
      query: DeleteAgentActionGroupRequest.mapFields(
        pick(["skipResourceInUseCheck"]),
      ),
    },
    input: DeleteAgentActionGroupRequest,
    output: Empty(204),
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
      params: DeleteAgentAliasRequest.mapFields(
        pick(["agentId", "agentAliasId"]),
      ),
    },
    input: DeleteAgentAliasRequest,
    output: DeleteAgentAliasResponseContent,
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
      params: DeleteAgentVersionRequest.mapFields(
        pick(["agentId", "agentVersion"]),
      ),
      query: DeleteAgentVersionRequest.mapFields(
        pick(["skipResourceInUseCheck"]),
      ),
    },
    input: DeleteAgentVersionRequest,
    output: DeleteAgentVersionResponseContent,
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
      params: DeleteDataSourceRequest.mapFields(
        pick(["dataSourceId", "knowledgeBaseId"]),
      ),
    },
    input: DeleteDataSourceRequest,
    output: DeleteDataSourceResponseContent,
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
      params: DeleteFlowRequest.mapFields(pick(["flowIdentifier"])),
      query: DeleteFlowRequest.mapFields(pick(["skipResourceInUseCheck"])),
    },
    input: DeleteFlowRequest,
    output: DeleteFlowResponseContent,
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
      params: DeleteFlowAliasRequest.mapFields(
        pick(["aliasIdentifier", "flowIdentifier"]),
      ),
    },
    input: DeleteFlowAliasRequest,
    output: DeleteFlowAliasResponseContent,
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
      params: DeleteFlowVersionRequest.mapFields(
        pick(["flowIdentifier", "flowVersion"]),
      ),
      query: DeleteFlowVersionRequest.mapFields(
        pick(["skipResourceInUseCheck"]),
      ),
    },
    input: DeleteFlowVersionRequest,
    output: DeleteFlowVersionResponseContent,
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
      params: DeleteKnowledgeBaseRequest.mapFields(pick(["knowledgeBaseId"])),
    },
    input: DeleteKnowledgeBaseRequest,
    output: DeleteKnowledgeBaseResponseContent,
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
      params: DeleteKnowledgeBaseDocumentsRequest.mapFields(
        pick(["dataSourceId", "knowledgeBaseId"]),
      ),
      payload: DeleteKnowledgeBaseDocumentsRequest.mapFields(
        pick(["clientToken", "documentIdentifiers"]),
      ),
    },
    input: DeleteKnowledgeBaseDocumentsRequest,
    output: DeleteKnowledgeBaseDocumentsResponseContent,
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
      params: DeletePromptRequest.mapFields(pick(["promptIdentifier"])),
      query: DeletePromptRequest.mapFields(pick(["promptVersion"])),
    },
    input: DeletePromptRequest,
    output: DeletePromptResponseContent,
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
      params: DeleteResourcePolicyRequest.mapFields(pick(["resourceArn"])),
      query: DeleteResourcePolicyRequest.mapFields(
        pick(["expectedRevisionId"]),
      ),
    },
    input: DeleteResourcePolicyRequest,
    output: DeleteResourcePolicyResponseContent,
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
      params: DeleteRetrievalInstructionRequest.mapFields(
        pick(["retrievalInstructionId"]),
      ),
      query: DeleteRetrievalInstructionRequest.mapFields(
        pick(["retrievalInstructionVersion"]),
      ),
    },
    input: DeleteRetrievalInstructionRequest,
    output: DeleteRetrievalInstructionResponseContent,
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
      params: DeleteVpcConfigurationRequest.mapFields(
        pick(["knowledgeBaseId", "vpcConfigurationId"]),
      ),
    },
    input: DeleteVpcConfigurationRequest,
    output: DeleteVpcConfigurationResponseContent,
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
      params: DisassociateAgentCollaboratorRequest.mapFields(
        pick(["agentId", "agentVersion", "collaboratorId"]),
      ),
    },
    input: DisassociateAgentCollaboratorRequest,
    output: Empty(204),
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
      params: DisassociateAgentKnowledgeBaseRequest.mapFields(
        pick(["agentId", "agentVersion", "knowledgeBaseId"]),
      ),
    },
    input: DisassociateAgentKnowledgeBaseRequest,
    output: Empty(204),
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
      params: GetAgentRequest.mapFields(pick(["agentId"])),
    },
    input: GetAgentRequest,
    output: GetAgentResponseContent,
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
      params: GetAgentActionGroupRequest.mapFields(
        pick(["agentId", "actionGroupId", "agentVersion"]),
      ),
    },
    input: GetAgentActionGroupRequest,
    output: GetAgentActionGroupResponseContent,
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
      params: GetAgentAliasRequest.mapFields(pick(["agentId", "agentAliasId"])),
    },
    input: GetAgentAliasRequest,
    output: GetAgentAliasResponseContent,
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
      params: GetAgentCollaboratorRequest.mapFields(
        pick(["agentId", "agentVersion", "collaboratorId"]),
      ),
    },
    input: GetAgentCollaboratorRequest,
    output: GetAgentCollaboratorResponseContent,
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
      params: GetAgentKnowledgeBaseRequest.mapFields(
        pick(["agentId", "agentVersion", "knowledgeBaseId"]),
      ),
    },
    input: GetAgentKnowledgeBaseRequest,
    output: GetAgentKnowledgeBaseResponseContent,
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
      params: GetAgentVersionRequest.mapFields(
        pick(["agentId", "agentVersion"]),
      ),
    },
    input: GetAgentVersionRequest,
    output: GetAgentVersionResponseContent,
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
      params: GetDataSourceRequest.mapFields(
        pick(["dataSourceId", "knowledgeBaseId"]),
      ),
    },
    input: GetDataSourceRequest,
    output: GetDataSourceResponseContent,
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
      params: GetFlowRequest.mapFields(pick(["flowIdentifier"])),
      query: GetFlowRequest.mapFields(pick(["includedData"])),
    },
    input: GetFlowRequest,
    output: GetFlowResponseContent,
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
      params: GetFlowAliasRequest.mapFields(
        pick(["aliasIdentifier", "flowIdentifier"]),
      ),
    },
    input: GetFlowAliasRequest,
    output: GetFlowAliasResponseContent,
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
      params: GetFlowVersionRequest.mapFields(
        pick(["flowIdentifier", "flowVersion"]),
      ),
      query: GetFlowVersionRequest.mapFields(pick(["includedData"])),
    },
    input: GetFlowVersionRequest,
    output: GetFlowVersionResponseContent,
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
      params: GetIngestionJobRequest.mapFields(
        pick(["dataSourceId", "ingestionJobId", "knowledgeBaseId"]),
      ),
    },
    input: GetIngestionJobRequest,
    output: GetIngestionJobResponseContent,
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
      params: GetKnowledgeBaseRequest.mapFields(pick(["knowledgeBaseId"])),
    },
    input: GetKnowledgeBaseRequest,
    output: GetKnowledgeBaseResponseContent,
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
      params: GetKnowledgeBaseDocumentsRequest.mapFields(
        pick(["dataSourceId", "knowledgeBaseId"]),
      ),
      payload: GetKnowledgeBaseDocumentsRequest.mapFields(
        pick(["documentIdentifiers"]),
      ),
    },
    input: GetKnowledgeBaseDocumentsRequest,
    output: GetKnowledgeBaseDocumentsResponseContent,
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
      params: GetPromptRequest.mapFields(pick(["promptIdentifier"])),
      query: GetPromptRequest.mapFields(
        pick(["promptVersion", "includedData"]),
      ),
    },
    input: GetPromptRequest,
    output: GetPromptResponseContent,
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
      params: GetResourcePolicyRequest.mapFields(pick(["resourceArn"])),
    },
    input: GetResourcePolicyRequest,
    output: GetResourcePolicyResponseContent,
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
      params: GetRetrievalInstructionRequest.mapFields(
        pick(["retrievalInstructionId"]),
      ),
      query: GetRetrievalInstructionRequest.mapFields(
        pick(["retrievalInstructionVersion"]),
      ),
    },
    input: GetRetrievalInstructionRequest,
    output: GetRetrievalInstructionResponseContent,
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
      params: GetVpcConfigurationRequest.mapFields(
        pick(["knowledgeBaseId", "vpcConfigurationId"]),
      ),
    },
    input: GetVpcConfigurationRequest,
    output: GetVpcConfigurationResponseContent,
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
      params: IngestKnowledgeBaseDocumentsRequest.mapFields(
        pick(["dataSourceId", "knowledgeBaseId"]),
      ),
      payload: IngestKnowledgeBaseDocumentsRequest.mapFields(
        pick(["documents", "clientToken"]),
      ),
    },
    input: IngestKnowledgeBaseDocumentsRequest,
    output: IngestKnowledgeBaseDocumentsResponseContent,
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
      params: ListAgentActionGroupsRequest.mapFields(
        pick(["agentId", "agentVersion"]),
      ),
      payload: ListAgentActionGroupsRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListAgentActionGroupsRequest,
    output: ListAgentActionGroupsResponseContent,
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
      params: ListAgentAliasesRequest.mapFields(pick(["agentId"])),
      payload: ListAgentAliasesRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListAgentAliasesRequest,
    output: ListAgentAliasesResponseContent,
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
      params: ListAgentCollaboratorsRequest.mapFields(
        pick(["agentId", "agentVersion"]),
      ),
      payload: ListAgentCollaboratorsRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListAgentCollaboratorsRequest,
    output: ListAgentCollaboratorsResponseContent,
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
      params: ListAgentKnowledgeBasesRequest.mapFields(
        pick(["agentId", "agentVersion"]),
      ),
      payload: ListAgentKnowledgeBasesRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListAgentKnowledgeBasesRequest,
    output: ListAgentKnowledgeBasesResponseContent,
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
      params: ListAgentVersionsRequest.mapFields(pick(["agentId"])),
      payload: ListAgentVersionsRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListAgentVersionsRequest,
    output: ListAgentVersionsResponseContent,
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
      payload: ListAgentsRequest.mapFields(pick(["maxResults", "nextToken"])),
    },
    input: ListAgentsRequest,
    output: ListAgentsResponseContent,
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
      params: ListDataSourcesRequest.mapFields(pick(["knowledgeBaseId"])),
      payload: ListDataSourcesRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListDataSourcesRequest,
    output: ListDataSourcesResponseContent,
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
      params: ListFlowAliasesRequest.mapFields(pick(["flowIdentifier"])),
      query: ListFlowAliasesRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListFlowAliasesRequest,
    output: ListFlowAliasesResponseContent,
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
      params: ListFlowVersionsRequest.mapFields(pick(["flowIdentifier"])),
      query: ListFlowVersionsRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListFlowVersionsRequest,
    output: ListFlowVersionsResponseContent,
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
      query: ListFlowsRequest.mapFields(pick(["maxResults", "nextToken"])),
    },
    input: ListFlowsRequest,
    output: ListFlowsResponseContent,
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
      params: ListIngestionJobsRequest.mapFields(
        pick(["dataSourceId", "knowledgeBaseId"]),
      ),
      payload: ListIngestionJobsRequest.mapFields(
        pick(["maxResults", "nextToken", "sortBy", "filters"]),
      ),
    },
    input: ListIngestionJobsRequest,
    output: ListIngestionJobsResponseContent,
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
      params: ListKnowledgeBaseDocumentsRequest.mapFields(
        pick(["dataSourceId", "knowledgeBaseId"]),
      ),
      payload: ListKnowledgeBaseDocumentsRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListKnowledgeBaseDocumentsRequest,
    output: ListKnowledgeBaseDocumentsResponseContent,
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
      payload: ListKnowledgeBasesRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListKnowledgeBasesRequest,
    output: ListKnowledgeBasesResponseContent,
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
      query: ListPromptsRequest.mapFields(
        pick(["promptIdentifier", "maxResults", "nextToken"]),
      ),
    },
    input: ListPromptsRequest,
    output: ListPromptsResponseContent,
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
      params: ListRetrievalInstructionVersionsRequest.mapFields(
        pick(["retrievalInstructionId"]),
      ),
      query: ListRetrievalInstructionVersionsRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListRetrievalInstructionVersionsRequest,
    output: ListRetrievalInstructionVersionsResponseContent,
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
      query: ListRetrievalInstructionsRequest.mapFields(
        pick(["maxResults", "nextToken", "status"]),
      ),
    },
    input: ListRetrievalInstructionsRequest,
    output: ListRetrievalInstructionsResponseContent,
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
      params: ListTagsForResourceRequest.mapFields(pick(["resourceArn"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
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
      params: ListVpcConfigurationsRequest.mapFields(pick(["knowledgeBaseId"])),
      query: ListVpcConfigurationsRequest.mapFields(
        pick(["statusFilter", "maxResults", "nextToken"]),
      ).pipe(
        encodeKeys({
          statusFilter: "status",
        }),
      ),
    },
    input: ListVpcConfigurationsRequest,
    output: ListVpcConfigurationsResponseContent,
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
      params: PrepareAgentRequest.mapFields(pick(["agentId"])),
    },
    input: PrepareAgentRequest,
    output: PrepareAgentResponseContent,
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
      params: PrepareFlowRequest.mapFields(pick(["flowIdentifier"])),
    },
    input: PrepareFlowRequest,
    output: PrepareFlowResponseContent,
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
      params: PutResourcePolicyRequest.mapFields(pick(["resourceArn"])),
      payload: PutResourcePolicyRequest.mapFields(
        pick(["expectedRevisionId", "policy"]),
      ),
    },
    input: PutResourcePolicyRequest,
    output: PutResourcePolicyResponseContent,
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
      params: StartIngestionJobRequest.mapFields(
        pick(["dataSourceId", "knowledgeBaseId"]),
      ),
      payload: StartIngestionJobRequest.mapFields(
        pick(["clientToken", "description"]),
      ),
    },
    input: StartIngestionJobRequest,
    output: StartIngestionJobResponseContent,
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
      params: StopIngestionJobRequest.mapFields(
        pick(["dataSourceId", "ingestionJobId", "knowledgeBaseId"]),
      ),
    },
    input: StopIngestionJobRequest,
    output: StopIngestionJobResponseContent,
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
      params: TagResourceRequest.mapFields(pick(["resourceArn"])),
      payload: TagResourceRequest.mapFields(pick(["tags"])),
    },
    input: TagResourceRequest,
    output: Empty(200),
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
      params: UntagResourceRequest.mapFields(pick(["resourceArn"])),
      query: UntagResourceRequest.mapFields(pick(["tagKeys"])),
    },
    input: UntagResourceRequest,
    output: Empty(200),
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
      params: UpdateAgentRequest.mapFields(pick(["agentId"])),
      payload: UpdateAgentRequest.mapFields(
        pick([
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
    input: UpdateAgentRequest,
    output: UpdateAgentResponseContent,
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
      params: UpdateAgentActionGroupRequest.mapFields(
        pick(["agentId", "actionGroupId", "agentVersion"]),
      ),
      payload: UpdateAgentActionGroupRequest.mapFields(
        pick([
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
    input: UpdateAgentActionGroupRequest,
    output: UpdateAgentActionGroupResponseContent,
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
      params: UpdateAgentAliasRequest.mapFields(
        pick(["agentId", "agentAliasId"]),
      ),
      payload: UpdateAgentAliasRequest.mapFields(
        pick([
          "routingConfiguration",
          "agentAliasName",
          "aliasInvocationState",
          "description",
        ]),
      ),
    },
    input: UpdateAgentAliasRequest,
    output: UpdateAgentAliasResponseContent,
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
      params: UpdateAgentCollaboratorRequest.mapFields(
        pick(["agentId", "agentVersion", "collaboratorId"]),
      ),
      payload: UpdateAgentCollaboratorRequest.mapFields(
        pick([
          "collaborationInstruction",
          "agentDescriptor",
          "collaboratorName",
          "relayConversationHistory",
        ]),
      ),
    },
    input: UpdateAgentCollaboratorRequest,
    output: UpdateAgentCollaboratorResponseContent,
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
      params: UpdateAgentKnowledgeBaseRequest.mapFields(
        pick(["agentId", "agentVersion", "knowledgeBaseId"]),
      ),
      payload: UpdateAgentKnowledgeBaseRequest.mapFields(
        pick(["description", "knowledgeBaseState"]),
      ),
    },
    input: UpdateAgentKnowledgeBaseRequest,
    output: UpdateAgentKnowledgeBaseResponseContent,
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
      params: UpdateDataSourceRequest.mapFields(
        pick(["dataSourceId", "knowledgeBaseId"]),
      ),
      payload: UpdateDataSourceRequest.mapFields(
        pick([
          "dataSourceConfiguration",
          "serverSideEncryptionConfiguration",
          "name",
          "description",
          "vectorIngestionConfiguration",
          "dataDeletionPolicy",
        ]),
      ),
    },
    input: UpdateDataSourceRequest,
    output: UpdateDataSourceResponseContent,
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
      params: UpdateFlowRequest.mapFields(pick(["flowIdentifier"])),
      payload: UpdateFlowRequest.mapFields(
        pick([
          "executionRoleArn",
          "customerEncryptionKeyArn",
          "name",
          "description",
          "definition",
        ]),
      ),
    },
    input: UpdateFlowRequest,
    output: UpdateFlowResponseContent,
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
      params: UpdateFlowAliasRequest.mapFields(
        pick(["aliasIdentifier", "flowIdentifier"]),
      ),
      payload: UpdateFlowAliasRequest.mapFields(
        pick([
          "routingConfiguration",
          "name",
          "description",
          "concurrencyConfiguration",
        ]),
      ),
    },
    input: UpdateFlowAliasRequest,
    output: UpdateFlowAliasResponseContent,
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
      params: UpdateKnowledgeBaseRequest.mapFields(pick(["knowledgeBaseId"])),
      payload: UpdateKnowledgeBaseRequest.mapFields(
        pick([
          "userContextModeForRetrieval",
          "trustedIdentitySources",
          "roleArn",
          "storageConfiguration",
          "name",
          "metadataConfigurations",
          "description",
          "knowledgeBaseConfiguration",
        ]),
      ),
    },
    input: UpdateKnowledgeBaseRequest,
    output: UpdateKnowledgeBaseResponseContent,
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
      params: UpdatePromptRequest.mapFields(pick(["promptIdentifier"])),
      payload: UpdatePromptRequest.mapFields(
        pick([
          "defaultVariant",
          "customerEncryptionKeyArn",
          "name",
          "description",
          "variants",
        ]),
      ),
    },
    input: UpdatePromptRequest,
    output: UpdatePromptResponseContent,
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
      params: UpdateRetrievalInstructionRequest.mapFields(
        pick(["retrievalInstructionId"]),
      ),
      payload: UpdateRetrievalInstructionRequest.mapFields(
        pick(["instruction", "description"]),
      ),
    },
    input: UpdateRetrievalInstructionRequest,
    output: UpdateRetrievalInstructionResponseContent,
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
      payload: ValidateFlowDefinitionRequest.mapFields(pick(["definition"])),
    },
    input: ValidateFlowDefinitionRequest,
    output: ValidateFlowDefinitionResponseContent,
    errors: [
      bedrockAgentErrorAccessDeniedException,
      bedrockAgentErrorInternalServerException,
      bedrockAgentErrorThrottlingException,
      bedrockAgentErrorValidationException,
    ],
  }) as const;

/** Makes an agent a collaborator for another agent. */
export const makeAssociateAgentCollaborator = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(
      associateAgentCollaboratorOperation(),
    ),
  );

/** Associates a knowledge base with an agent. If a knowledge base is associated and its indexState is set to Enabled, the agent queries the knowledge base for information to augment its response to the user. */
export const makeAssociateAgentKnowledgeBase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(
      associateAgentKnowledgeBaseOperation(),
    ),
  );

/** Amazon Bedrock Agents (now Amazon Bedrock Agents Classic) is no longer open to new customers. For capabilities similar to Bedrock Agents Classic, explore Amazon Bedrock AgentCore. Existing customers can continue to use the service as normal. For more information, see Amazon Bedrock Agents Classic availability change. */
export const makeCreateAgent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(createAgentOperation()),
  );

/** Creates an action group for an agent. An action group represents the actions that an agent can carry out for the customer by defining the APIs that an agent can call and the logic for calling them. */
export const makeCreateAgentActionGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(createAgentActionGroupOperation()),
  );

/** Creates an alias of an agent that can be used to deploy the agent. */
export const makeCreateAgentAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(createAgentAliasOperation()),
  );

/** Connects a knowledge base to a data source. You specify the configuration for the specific data source service in the dataSourceConfiguration field. */
export const makeCreateDataSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(createDataSourceOperation()),
  );

/** Creates a prompt flow that you can use to send an input through various steps to yield an output. Configure nodes, each of which corresponds to a step of the flow, and create connections between the nodes to create paths to different outputs. For more information, see How it works and Create a flow in Amazon Bedrock in the Amazon Bedrock User Guide. */
export const makeCreateFlow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(createFlowOperation()),
  );

/** Creates an alias of a flow for deployment. For more information, see Deploy a flow in Amazon Bedrock in the Amazon Bedrock User Guide. */
export const makeCreateFlowAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(createFlowAliasOperation()),
  );

/** Creates a version of the flow that you can deploy. For more information, see Deploy a flow in Amazon Bedrock in the Amazon Bedrock User Guide. */
export const makeCreateFlowVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(createFlowVersionOperation()),
  );

/** Creates a knowledge base. A knowledge base contains your data sources so that Large Language Models (LLMs) can use your data. To create a knowledge base, you must first set up your data sources and configure a supported vector store. For more information, see Set up a knowledge base. */
export const makeCreateKnowledgeBase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(createKnowledgeBaseOperation()),
  );

/** Creates a prompt in your prompt library that you can add to a flow. For more information, see Prompt management in Amazon Bedrock, Create a prompt using Prompt management and Prompt flows in Amazon Bedrock in the Amazon Bedrock User Guide. */
export const makeCreatePrompt = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(createPromptOperation()),
  );

/** Creates a static snapshot of your prompt that can be deployed to production. For more information, see Deploy prompts using Prompt management by creating versions in the Amazon Bedrock User Guide. */
export const makeCreatePromptVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(createPromptVersionOperation()),
  );

/** Creates a new retrieval instruction. The retrieval instruction is usable once its status becomes ACTIVE. Use GetRetrievalInstruction to check whether it is ready. */
export const makeCreateRetrievalInstruction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(
      createRetrievalInstructionOperation(),
    ),
  );

/** Creates an immutable numbered version from the retrieval instruction's current reviewed content. The service creates the version synchronously. */
export const makeCreateRetrievalInstructionVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(
      createRetrievalInstructionVersionOperation(),
    ),
  );

/** Creates a VPC configuration that lets a knowledge base connect to a resource in your private VPC. This operation is asynchronous: it returns a vpcConfigurationId with status CREATING. Poll GetVpcConfiguration until the status becomes CREATED or CREATE_FAILED. */
export const makeCreateVpcConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(createVpcConfigurationOperation()),
  );

/** Deletes an agent. */
export const makeDeleteAgent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(deleteAgentOperation()),
  );

/** Deletes an action group in an agent. Success means AWS accepted the request. */
export const makeDeleteAgentActionGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(deleteAgentActionGroupOperation()),
  );

/** Deletes an alias of an agent. */
export const makeDeleteAgentAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(deleteAgentAliasOperation()),
  );

/** Deletes a version of an agent. */
export const makeDeleteAgentVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(deleteAgentVersionOperation()),
  );

/** Deletes a data source from a knowledge base. */
export const makeDeleteDataSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(deleteDataSourceOperation()),
  );

/** Deletes a flow. */
export const makeDeleteFlow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(deleteFlowOperation()),
  );

/** Deletes an alias of a flow. */
export const makeDeleteFlowAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(deleteFlowAliasOperation()),
  );

/** Deletes a version of a flow. */
export const makeDeleteFlowVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(deleteFlowVersionOperation()),
  );

/** Deletes a knowledge base. Before deleting a knowledge base, you should disassociate the knowledge base from any agents that it is associated with by making a DisassociateAgentKnowledgeBase request. */
export const makeDeleteKnowledgeBase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(deleteKnowledgeBaseOperation()),
  );

/** Deletes documents from a data source and syncs the changes to the knowledge base that is connected to it. For more information, see Ingest changes directly into a knowledge base in the Amazon Bedrock User Guide. */
export const makeDeleteKnowledgeBaseDocuments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(
      deleteKnowledgeBaseDocumentsOperation(),
    ),
  );

/** Deletes a prompt or a version of it, depending on whether you include the promptVersion field or not. For more information, see Delete prompts from the Prompt management tool and Delete a version of a prompt from the Prompt management tool in the Amazon Bedrock User Guide. */
export const makeDeletePrompt = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(deletePromptOperation()),
  );

/** Removes the resource policy associated with a knowledge base. After deletion, other AWS accounts can no longer access the knowledge base using cross-account permissions. */
export const makeDeleteResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(deleteResourcePolicyOperation()),
  );

/** Deletes a retrieval instruction or a single version of it. Omit retrievalInstructionVersion to delete the retrieval instruction itself; the service rejects that request with ConflictException while the retrieval instruction has versions or while lastTransitionStatus is CREATING or UPDATING. Specify retrievalInstructionVersion to delete only that version; the retrieval instruction and its other versions are unaffected. */
export const makeDeleteRetrievalInstruction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(
      deleteRetrievalInstructionOperation(),
    ),
  );

/** Deletes a VPC configuration. This operation is asynchronous: it returns status DELETING. Poll GetVpcConfiguration until it returns a ResourceNotFoundException, indicating the configuration is deleted. Delete requests are idempotent and safe to retry. */
export const makeDeleteVpcConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(deleteVpcConfigurationOperation()),
  );

/** Disassociates an agent collaborator. Success means AWS accepted the request. */
export const makeDisassociateAgentCollaborator = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(
      disassociateAgentCollaboratorOperation(),
    ),
  );

/** Disassociates a knowledge base from an agent. Success means AWS accepted the request. */
export const makeDisassociateAgentKnowledgeBase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(
      disassociateAgentKnowledgeBaseOperation(),
    ),
  );

/** Gets information about an agent. */
export const makeGetAgent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(getAgentOperation()),
  );

/** Gets information about an action group for an agent. */
export const makeGetAgentActionGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(getAgentActionGroupOperation()),
  );

/** Gets information about an alias of an agent. */
export const makeGetAgentAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(getAgentAliasOperation()),
  );

/** Retrieves information about an agent's collaborator. */
export const makeGetAgentCollaborator = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(getAgentCollaboratorOperation()),
  );

/** Gets information about a knowledge base associated with an agent. */
export const makeGetAgentKnowledgeBase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(getAgentKnowledgeBaseOperation()),
  );

/** Gets details about a version of an agent. */
export const makeGetAgentVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(getAgentVersionOperation()),
  );

/** Gets information about a data source. */
export const makeGetDataSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(getDataSourceOperation()),
  );

/** Retrieves information about a flow. For more information, see Manage a flow in Amazon Bedrock in the Amazon Bedrock User Guide. */
export const makeGetFlow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(getFlowOperation()),
  );

/** Retrieves information about a flow. For more information, see Deploy a flow in Amazon Bedrock in the Amazon Bedrock User Guide. */
export const makeGetFlowAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(getFlowAliasOperation()),
  );

/** Retrieves information about a version of a flow. For more information, see Deploy a flow in Amazon Bedrock in the Amazon Bedrock User Guide. */
export const makeGetFlowVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(getFlowVersionOperation()),
  );

/** Gets information about a data ingestion job. Data sources are ingested into your knowledge base so that Large Language Models (LLMs) can use your data. */
export const makeGetIngestionJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(getIngestionJobOperation()),
  );

/** Gets information about a knowledge base. */
export const makeGetKnowledgeBase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(getKnowledgeBaseOperation()),
  );

/** Retrieves specific documents from a data source that is connected to a knowledge base. For more information, see Ingest changes directly into a knowledge base in the Amazon Bedrock User Guide. */
export const makeGetKnowledgeBaseDocuments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(
      getKnowledgeBaseDocumentsOperation(),
    ),
  );

/** Retrieves information about the working draft (DRAFT version) of a prompt or a version of it, depending on whether you include the promptVersion field or not. For more information, see View information about prompts using Prompt management and View information about a version of your prompt in the Amazon Bedrock User Guide. */
export const makeGetPrompt = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(getPromptOperation()),
  );

/** Retrieves the resource policy associated with a knowledge base. */
export const makeGetResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(getResourcePolicyOperation()),
  );

/** Gets a retrieval instruction. Also used to poll the terminal reporting of an asynchronous create or update. */
export const makeGetRetrievalInstruction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(getRetrievalInstructionOperation()),
  );

/** Returns the details and current status of a single VPC configuration. Use this operation to poll for the outcome of an asynchronous create or delete. */
export const makeGetVpcConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(getVpcConfigurationOperation()),
  );

/** Ingests documents directly into the knowledge base that is connected to the data source. The dataSourceType specified in the content for each document must match the type of the data source that you specify in the header. For more information, see Ingest changes directly into a knowledge base in the Amazon Bedrock User Guide. */
export const makeIngestKnowledgeBaseDocuments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(
      ingestKnowledgeBaseDocumentsOperation(),
    ),
  );

/** Lists the action groups for an agent and information about each one. This call returns one page. Use listAgentActionGroupsPages to read subsequent pages. */
export const makeListAgentActionGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(listAgentActionGroupsOperation()),
  );

/** Lists the aliases of an agent and information about each one. This call returns one page. Use listAgentAliasesPages to read subsequent pages. */
export const makeListAgentAliases = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(listAgentAliasesOperation()),
  );

/** Retrieve a list of an agent's collaborators. This call returns one page. Use listAgentCollaboratorsPages to read subsequent pages. */
export const makeListAgentCollaborators = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(listAgentCollaboratorsOperation()),
  );

/** Lists knowledge bases associated with an agent and information about each one. This call returns one page. Use listAgentKnowledgeBasesPages to read subsequent pages. */
export const makeListAgentKnowledgeBases = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(listAgentKnowledgeBasesOperation()),
  );

/** Lists the versions of an agent and information about each version. This call returns one page. Use listAgentVersionsPages to read subsequent pages. */
export const makeListAgentVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(listAgentVersionsOperation()),
  );

/** Lists the agents belonging to an account and information about each agent. This call returns one page. Use listAgentsPages to read subsequent pages. */
export const makeListAgents = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(listAgentsOperation()),
  );

/** Lists the data sources in a knowledge base and information about each one. This call returns one page. Use listDataSourcesPages to read subsequent pages. */
export const makeListDataSources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(listDataSourcesOperation()),
  );

/** Returns a list of aliases for a flow. This call returns one page. Use listFlowAliasesPages to read subsequent pages. */
export const makeListFlowAliases = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(listFlowAliasesOperation()),
  );

/** Returns a list of information about each flow. For more information, see Deploy a flow in Amazon Bedrock in the Amazon Bedrock User Guide. This call returns one page. Use listFlowVersionsPages to read subsequent pages. */
export const makeListFlowVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(listFlowVersionsOperation()),
  );

/** Returns a list of flows and information about each flow. For more information, see Manage a flow in Amazon Bedrock in the Amazon Bedrock User Guide. This call returns one page. Use listFlowsPages to read subsequent pages. */
export const makeListFlows = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(listFlowsOperation()),
  );

/** Lists the data ingestion jobs for a data source. The list also includes information about each job. This call returns one page. Use listIngestionJobsPages to read subsequent pages. */
export const makeListIngestionJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(listIngestionJobsOperation()),
  );

/** Retrieves all the documents contained in a data source that is connected to a knowledge base. For more information, see Ingest changes directly into a knowledge base in the Amazon Bedrock User Guide. This call returns one page. Use listKnowledgeBaseDocumentsPages to read subsequent pages. */
export const makeListKnowledgeBaseDocuments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(
      listKnowledgeBaseDocumentsOperation(),
    ),
  );

/** Lists the knowledge bases in an account. The list also includesinformation about each knowledge base. This call returns one page. Use listKnowledgeBasesPages to read subsequent pages. */
export const makeListKnowledgeBases = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(listKnowledgeBasesOperation()),
  );

/** Returns either information about the working draft (DRAFT version) of each prompt in an account, or information about of all versions of a prompt, depending on whether you include the promptIdentifier field or not. For more information, see View information about prompts using Prompt management in the Amazon Bedrock User Guide. This call returns one page. Use listPromptsPages to read subsequent pages. */
export const makeListPrompts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(listPromptsOperation()),
  );

/** Lists the numbered versions of a retrieval instruction, newest first. DRAFT is not listed; read it with GetRetrievalInstruction without retrievalInstructionVersion. Results are paginated. Use the nextToken parameter to retrieve additional results. This call returns one page. Use listRetrievalInstructionVersionsPages to read subsequent pages. */
export const makeListRetrievalInstructionVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(
      listRetrievalInstructionVersionsOperation(),
    ),
  );

/** Lists the retrieval instructions in the caller's account. Results are paginated. Use the nextToken parameter to retrieve additional results. This call returns one page. Use listRetrievalInstructionsPages to read subsequent pages. */
export const makeListRetrievalInstructions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(
      listRetrievalInstructionsOperation(),
    ),
  );

/** List all the tags for the resource you specify. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(listTagsForResourceOperation()),
  );

/** Returns a paginated list of the VPC configurations for a knowledge base. You can optionally filter by status. Use the nextToken parameter to retrieve additional results. This call returns one page. Use listVpcConfigurationsPages to read subsequent pages. */
export const makeListVpcConfigurations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(listVpcConfigurationsOperation()),
  );

/** Creates a DRAFT version of the agent that can be used for internal testing. */
export const makePrepareAgent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(prepareAgentOperation()),
  );

/** Prepares the DRAFT version of a flow so that it can be invoked. For more information, see Test a flow in Amazon Bedrock in the Amazon Bedrock User Guide. */
export const makePrepareFlow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(prepareFlowOperation()),
  );

/** Associates a resource policy with a knowledge base. A resource policy allows other AWS accounts to access the knowledge base. For more information, see Cross-account access for knowledge bases. */
export const makePutResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(putResourcePolicyOperation()),
  );

/** Begins a data ingestion job. Data sources are ingested into your knowledge base so that Large Language Models (LLMs) can use your data. */
export const makeStartIngestionJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(startIngestionJobOperation()),
  );

/** Stops a currently running data ingestion job. You can send a StartIngestionJob request again to ingest the rest of your data when you are ready. */
export const makeStopIngestionJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(stopIngestionJobOperation()),
  );

/** Associate tags with a resource. For more information, see Tagging resources in the Amazon Bedrock User Guide. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(tagResourceOperation()),
  );

/** Remove tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(untagResourceOperation()),
  );

/** Updates the configuration of an agent. */
export const makeUpdateAgent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(updateAgentOperation()),
  );

/** Updates the configuration for an action group for an agent. */
export const makeUpdateAgentActionGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(updateAgentActionGroupOperation()),
  );

/** Updates configurations for an alias of an agent. */
export const makeUpdateAgentAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(updateAgentAliasOperation()),
  );

/** Updates an agent's collaborator. */
export const makeUpdateAgentCollaborator = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(updateAgentCollaboratorOperation()),
  );

/** Updates the configuration for a knowledge base that has been associated with an agent. */
export const makeUpdateAgentKnowledgeBase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(updateAgentKnowledgeBaseOperation()),
  );

/** Updates the configurations for a data source connector. */
export const makeUpdateDataSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(updateDataSourceOperation()),
  );

/** Modifies a flow. Include both fields that you want to keep and fields that you want to change. For more information, see How it works and Create a flow in Amazon Bedrock in the Amazon Bedrock User Guide. */
export const makeUpdateFlow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(updateFlowOperation()),
  );

/** Modifies the alias of a flow. Include both fields that you want to keep and ones that you want to change. For more information, see Deploy a flow in Amazon Bedrock in the Amazon Bedrock User Guide. */
export const makeUpdateFlowAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(updateFlowAliasOperation()),
  );

/** Updates the configuration of a knowledge base with the fields that you specify. Because all fields will be overwritten, you must include the same values for fields that you want to keep the same. */
export const makeUpdateKnowledgeBase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(updateKnowledgeBaseOperation()),
  );

/** Modifies a prompt in your prompt library. Include both fields that you want to keep and fields that you want to replace. For more information, see Prompt management in Amazon Bedrock and Edit prompts in your prompt library in the Amazon Bedrock User Guide. */
export const makeUpdatePrompt = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(updatePromptOperation()),
  );

/** Updates the content of a retrieval instruction. The update is processed asynchronously; the stored content is a candidate until content review passes, and the served content does not change while the update is in flight. The service rejects the request with ConflictException while lastTransitionStatus is CREATING or UPDATING. */
export const makeUpdateRetrievalInstruction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(
      updateRetrievalInstructionOperation(),
    ),
  );

/** Validates the definition of a flow. */
export const makeValidateFlowDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentService)(validateFlowDefinitionOperation()),
  );

/** The makeBedrockAgentClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeBedrockAgentClient = /* @__PURE__ */ map(AwsClient, (aws) => {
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
    getRetrievalInstruction: bindOperation(getRetrievalInstructionOperation()),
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
    updateAgentCollaborator: bindOperation(updateAgentCollaboratorOperation()),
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
});
