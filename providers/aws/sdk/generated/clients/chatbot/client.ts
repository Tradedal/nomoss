import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AssociateToConfigurationRequest as Schemas_AssociateToConfigurationRequest,
  ConflictException as Schemas_ConflictException,
  CreateChimeWebhookConfigurationException as Schemas_CreateChimeWebhookConfigurationException,
  CreateChimeWebhookConfigurationRequest as Schemas_CreateChimeWebhookConfigurationRequest,
  CreateChimeWebhookConfigurationResponseContent as Schemas_CreateChimeWebhookConfigurationResponseContent,
  CreateCustomActionRequest as Schemas_CreateCustomActionRequest,
  CreateCustomActionResponseContent as Schemas_CreateCustomActionResponseContent,
  CreateMicrosoftTeamsChannelConfigurationResponseContent as Schemas_CreateMicrosoftTeamsChannelConfigurationResponseContent,
  CreateSlackChannelConfigurationException as Schemas_CreateSlackChannelConfigurationException,
  CreateSlackChannelConfigurationRequest as Schemas_CreateSlackChannelConfigurationRequest,
  CreateSlackChannelConfigurationResponseContent as Schemas_CreateSlackChannelConfigurationResponseContent,
  CreateTeamsChannelConfigurationException as Schemas_CreateTeamsChannelConfigurationException,
  CreateTeamsChannelConfigurationRequest as Schemas_CreateTeamsChannelConfigurationRequest,
  DeleteChimeWebhookConfigurationException as Schemas_DeleteChimeWebhookConfigurationException,
  DeleteChimeWebhookConfigurationRequest as Schemas_DeleteChimeWebhookConfigurationRequest,
  DeleteCustomActionRequest as Schemas_DeleteCustomActionRequest,
  DeleteMicrosoftTeamsUserIdentityException as Schemas_DeleteMicrosoftTeamsUserIdentityException,
  DeleteMicrosoftTeamsUserIdentityRequest as Schemas_DeleteMicrosoftTeamsUserIdentityRequest,
  DeleteSlackChannelConfigurationException as Schemas_DeleteSlackChannelConfigurationException,
  DeleteSlackChannelConfigurationRequest as Schemas_DeleteSlackChannelConfigurationRequest,
  DeleteSlackUserIdentityException as Schemas_DeleteSlackUserIdentityException,
  DeleteSlackUserIdentityRequest as Schemas_DeleteSlackUserIdentityRequest,
  DeleteSlackWorkspaceAuthorizationFault as Schemas_DeleteSlackWorkspaceAuthorizationFault,
  DeleteSlackWorkspaceAuthorizationRequest as Schemas_DeleteSlackWorkspaceAuthorizationRequest,
  DeleteTeamsChannelConfigurationException as Schemas_DeleteTeamsChannelConfigurationException,
  DeleteTeamsChannelConfigurationRequest as Schemas_DeleteTeamsChannelConfigurationRequest,
  DeleteTeamsConfiguredTeamException as Schemas_DeleteTeamsConfiguredTeamException,
  DeleteTeamsConfiguredTeamRequest as Schemas_DeleteTeamsConfiguredTeamRequest,
  DescribeChimeWebhookConfigurationsException as Schemas_DescribeChimeWebhookConfigurationsException,
  DescribeChimeWebhookConfigurationsRequest as Schemas_DescribeChimeWebhookConfigurationsRequest,
  DescribeChimeWebhookConfigurationsResponseContent as Schemas_DescribeChimeWebhookConfigurationsResponseContent,
  DescribeSlackChannelConfigurationsException as Schemas_DescribeSlackChannelConfigurationsException,
  DescribeSlackChannelConfigurationsRequest as Schemas_DescribeSlackChannelConfigurationsRequest,
  DescribeSlackChannelConfigurationsResponseContent as Schemas_DescribeSlackChannelConfigurationsResponseContent,
  DescribeSlackUserIdentitiesException as Schemas_DescribeSlackUserIdentitiesException,
  DescribeSlackUserIdentitiesRequest as Schemas_DescribeSlackUserIdentitiesRequest,
  DescribeSlackUserIdentitiesResponseContent as Schemas_DescribeSlackUserIdentitiesResponseContent,
  DescribeSlackWorkspacesException as Schemas_DescribeSlackWorkspacesException,
  DescribeSlackWorkspacesRequest as Schemas_DescribeSlackWorkspacesRequest,
  DescribeSlackWorkspacesResponseContent as Schemas_DescribeSlackWorkspacesResponseContent,
  DisassociateFromConfigurationRequest as Schemas_DisassociateFromConfigurationRequest,
  GetAccountPreferencesException as Schemas_GetAccountPreferencesException,
  GetAccountPreferencesRequest as Schemas_GetAccountPreferencesRequest,
  GetAccountPreferencesResponseContent as Schemas_GetAccountPreferencesResponseContent,
  GetCustomActionRequest as Schemas_GetCustomActionRequest,
  GetCustomActionResponseContent as Schemas_GetCustomActionResponseContent,
  GetMicrosoftTeamsChannelConfigurationResponseContent as Schemas_GetMicrosoftTeamsChannelConfigurationResponseContent,
  GetTeamsChannelConfigurationException as Schemas_GetTeamsChannelConfigurationException,
  GetTeamsChannelConfigurationRequest as Schemas_GetTeamsChannelConfigurationRequest,
  InternalServiceError as Schemas_InternalServiceError,
  InvalidParameterException as Schemas_InvalidParameterException,
  InvalidRequestException as Schemas_InvalidRequestException,
  LimitExceededException as Schemas_LimitExceededException,
  ListAssociationsRequest as Schemas_ListAssociationsRequest,
  ListAssociationsResponseContent as Schemas_ListAssociationsResponseContent,
  ListCustomActionsRequest as Schemas_ListCustomActionsRequest,
  ListCustomActionsResponseContent as Schemas_ListCustomActionsResponseContent,
  ListMicrosoftTeamsChannelConfigurationsResponseContent as Schemas_ListMicrosoftTeamsChannelConfigurationsResponseContent,
  ListMicrosoftTeamsConfiguredTeamsException as Schemas_ListMicrosoftTeamsConfiguredTeamsException,
  ListMicrosoftTeamsConfiguredTeamsRequest as Schemas_ListMicrosoftTeamsConfiguredTeamsRequest,
  ListMicrosoftTeamsConfiguredTeamsResponseContent as Schemas_ListMicrosoftTeamsConfiguredTeamsResponseContent,
  ListMicrosoftTeamsUserIdentitiesException as Schemas_ListMicrosoftTeamsUserIdentitiesException,
  ListMicrosoftTeamsUserIdentitiesRequest as Schemas_ListMicrosoftTeamsUserIdentitiesRequest,
  ListMicrosoftTeamsUserIdentitiesResponseContent as Schemas_ListMicrosoftTeamsUserIdentitiesResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ListTeamsChannelConfigurationsException as Schemas_ListTeamsChannelConfigurationsException,
  ListTeamsChannelConfigurationsRequest as Schemas_ListTeamsChannelConfigurationsRequest,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceUnavailableException as Schemas_ServiceUnavailableException,
  TagResourceRequest as Schemas_TagResourceRequest,
  TooManyTagsException as Schemas_TooManyTagsException,
  UnauthorizedException as Schemas_UnauthorizedException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateAccountPreferencesException as Schemas_UpdateAccountPreferencesException,
  UpdateAccountPreferencesRequest as Schemas_UpdateAccountPreferencesRequest,
  UpdateAccountPreferencesResponseContent as Schemas_UpdateAccountPreferencesResponseContent,
  UpdateChimeWebhookConfigurationException as Schemas_UpdateChimeWebhookConfigurationException,
  UpdateChimeWebhookConfigurationRequest as Schemas_UpdateChimeWebhookConfigurationRequest,
  UpdateChimeWebhookConfigurationResponseContent as Schemas_UpdateChimeWebhookConfigurationResponseContent,
  UpdateCustomActionRequest as Schemas_UpdateCustomActionRequest,
  UpdateCustomActionResponseContent as Schemas_UpdateCustomActionResponseContent,
  UpdateMicrosoftTeamsChannelConfigurationResponseContent as Schemas_UpdateMicrosoftTeamsChannelConfigurationResponseContent,
  UpdateSlackChannelConfigurationException as Schemas_UpdateSlackChannelConfigurationException,
  UpdateSlackChannelConfigurationRequest as Schemas_UpdateSlackChannelConfigurationRequest,
  UpdateSlackChannelConfigurationResponseContent as Schemas_UpdateSlackChannelConfigurationResponseContent,
  UpdateTeamsChannelConfigurationException as Schemas_UpdateTeamsChannelConfigurationException,
  UpdateTeamsChannelConfigurationRequest as Schemas_UpdateTeamsChannelConfigurationRequest,
} from "./schemas.js";

export const chatbotService: AwsServiceDefinition = {
  service: "com.amazonaws.chatbot#WheatleyOrchestration_20171011",
  version: "2017-10-11",
  protocol: "restJson1",
  signingName: "chatbot",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://chatbot.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://chatbot.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://chatbot.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://chatbot.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://chatbot.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://chatbot.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://chatbot-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://chatbot-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://chatbot-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://chatbot-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://chatbot-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://chatbot-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://chatbot.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://chatbot.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://chatbot.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://chatbot.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://chatbot.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://chatbot.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://chatbot-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://chatbot-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://chatbot-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://chatbot-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://chatbot-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://chatbot-fips.{region}.api.amazonwebservices.eu",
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

const chatbotErrorInternalServiceError = {
  name: "InternalServiceError",
  retryable: null,
  schema: Schemas_InternalServiceError,
};

const chatbotErrorInvalidRequestException = {
  name: "InvalidRequestException",
  retryable: null,
  schema: Schemas_InvalidRequestException,
};

const chatbotErrorUnauthorizedException = {
  name: "UnauthorizedException",
  retryable: null,
  schema: Schemas_UnauthorizedException,
};

const chatbotErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const chatbotErrorCreateChimeWebhookConfigurationException = {
  name: "CreateChimeWebhookConfigurationException",
  retryable: null,
  schema: Schemas_CreateChimeWebhookConfigurationException,
};

const chatbotErrorInvalidParameterException = {
  name: "InvalidParameterException",
  retryable: null,
  schema: Schemas_InvalidParameterException,
};

const chatbotErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const chatbotErrorCreateTeamsChannelConfigurationException = {
  name: "CreateTeamsChannelConfigurationException",
  retryable: null,
  schema: Schemas_CreateTeamsChannelConfigurationException,
};

const chatbotErrorCreateSlackChannelConfigurationException = {
  name: "CreateSlackChannelConfigurationException",
  retryable: null,
  schema: Schemas_CreateSlackChannelConfigurationException,
};

const chatbotErrorDeleteChimeWebhookConfigurationException = {
  name: "DeleteChimeWebhookConfigurationException",
  retryable: null,
  schema: Schemas_DeleteChimeWebhookConfigurationException,
};

const chatbotErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const chatbotErrorDeleteTeamsChannelConfigurationException = {
  name: "DeleteTeamsChannelConfigurationException",
  retryable: null,
  schema: Schemas_DeleteTeamsChannelConfigurationException,
};

const chatbotErrorDeleteTeamsConfiguredTeamException = {
  name: "DeleteTeamsConfiguredTeamException",
  retryable: null,
  schema: Schemas_DeleteTeamsConfiguredTeamException,
};

const chatbotErrorDeleteMicrosoftTeamsUserIdentityException = {
  name: "DeleteMicrosoftTeamsUserIdentityException",
  retryable: null,
  schema: Schemas_DeleteMicrosoftTeamsUserIdentityException,
};

const chatbotErrorDeleteSlackChannelConfigurationException = {
  name: "DeleteSlackChannelConfigurationException",
  retryable: null,
  schema: Schemas_DeleteSlackChannelConfigurationException,
};

const chatbotErrorDeleteSlackUserIdentityException = {
  name: "DeleteSlackUserIdentityException",
  retryable: null,
  schema: Schemas_DeleteSlackUserIdentityException,
};

const chatbotErrorDeleteSlackWorkspaceAuthorizationFault = {
  name: "DeleteSlackWorkspaceAuthorizationFault",
  retryable: null,
  schema: Schemas_DeleteSlackWorkspaceAuthorizationFault,
};

const chatbotErrorDescribeChimeWebhookConfigurationsException = {
  name: "DescribeChimeWebhookConfigurationsException",
  retryable: null,
  schema: Schemas_DescribeChimeWebhookConfigurationsException,
};

const chatbotErrorDescribeSlackChannelConfigurationsException = {
  name: "DescribeSlackChannelConfigurationsException",
  retryable: null,
  schema: Schemas_DescribeSlackChannelConfigurationsException,
};

const chatbotErrorDescribeSlackUserIdentitiesException = {
  name: "DescribeSlackUserIdentitiesException",
  retryable: null,
  schema: Schemas_DescribeSlackUserIdentitiesException,
};

const chatbotErrorDescribeSlackWorkspacesException = {
  name: "DescribeSlackWorkspacesException",
  retryable: null,
  schema: Schemas_DescribeSlackWorkspacesException,
};

const chatbotErrorGetAccountPreferencesException = {
  name: "GetAccountPreferencesException",
  retryable: null,
  schema: Schemas_GetAccountPreferencesException,
};

const chatbotErrorGetTeamsChannelConfigurationException = {
  name: "GetTeamsChannelConfigurationException",
  retryable: null,
  schema: Schemas_GetTeamsChannelConfigurationException,
};

const chatbotErrorListTeamsChannelConfigurationsException = {
  name: "ListTeamsChannelConfigurationsException",
  retryable: null,
  schema: Schemas_ListTeamsChannelConfigurationsException,
};

const chatbotErrorListMicrosoftTeamsConfiguredTeamsException = {
  name: "ListMicrosoftTeamsConfiguredTeamsException",
  retryable: null,
  schema: Schemas_ListMicrosoftTeamsConfiguredTeamsException,
};

const chatbotErrorListMicrosoftTeamsUserIdentitiesException = {
  name: "ListMicrosoftTeamsUserIdentitiesException",
  retryable: null,
  schema: Schemas_ListMicrosoftTeamsUserIdentitiesException,
};

const chatbotErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: null,
  schema: Schemas_ServiceUnavailableException,
};

const chatbotErrorTooManyTagsException = {
  name: "TooManyTagsException",
  retryable: null,
  schema: Schemas_TooManyTagsException,
};

const chatbotErrorUpdateAccountPreferencesException = {
  name: "UpdateAccountPreferencesException",
  retryable: null,
  schema: Schemas_UpdateAccountPreferencesException,
};

const chatbotErrorUpdateChimeWebhookConfigurationException = {
  name: "UpdateChimeWebhookConfigurationException",
  retryable: null,
  schema: Schemas_UpdateChimeWebhookConfigurationException,
};

const chatbotErrorUpdateTeamsChannelConfigurationException = {
  name: "UpdateTeamsChannelConfigurationException",
  retryable: null,
  schema: Schemas_UpdateTeamsChannelConfigurationException,
};

const chatbotErrorUpdateSlackChannelConfigurationException = {
  name: "UpdateSlackChannelConfigurationException",
  retryable: null,
  schema: Schemas_UpdateSlackChannelConfigurationException,
};

const associateToConfigurationOperation = () =>
  ({
    name: "AssociateToConfiguration",
    method: "POST",
    path: "/associate-to-configuration",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_AssociateToConfigurationRequest.mapFields(
        FxStruct_pick(["ChatConfiguration", "Resource"]),
      ),
    },
    input: Schemas_AssociateToConfigurationRequest,
    output: HttpApiSchema_Empty(201),
    errors: [
      chatbotErrorInternalServiceError,
      chatbotErrorInvalidRequestException,
      chatbotErrorUnauthorizedException,
    ],
  }) as const;

const createChimeWebhookConfigurationOperation = () =>
  ({
    name: "CreateChimeWebhookConfiguration",
    method: "POST",
    path: "/create-chime-webhook-configuration",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateChimeWebhookConfigurationRequest.mapFields(
        FxStruct_pick([
          "WebhookUrl",
          "LoggingLevel",
          "SnsTopicArns",
          "WebhookDescription",
          "IamRoleArn",
          "ConfigurationName",
          "Tags",
        ]),
      ),
    },
    input: Schemas_CreateChimeWebhookConfigurationRequest,
    output: Schemas_CreateChimeWebhookConfigurationResponseContent,
    errors: [
      chatbotErrorConflictException,
      chatbotErrorCreateChimeWebhookConfigurationException,
      chatbotErrorInvalidParameterException,
      chatbotErrorInvalidRequestException,
      chatbotErrorLimitExceededException,
    ],
  }) as const;

const createCustomActionOperation = () =>
  ({
    name: "CreateCustomAction",
    method: "POST",
    path: "/create-custom-action",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateCustomActionRequest.mapFields(
        FxStruct_pick([
          "ActionName",
          "AliasName",
          "Definition",
          "ClientToken",
          "Attachments",
          "Tags",
        ]),
      ),
    },
    input: Schemas_CreateCustomActionRequest,
    output: Schemas_CreateCustomActionResponseContent,
    errors: [
      chatbotErrorConflictException,
      chatbotErrorInternalServiceError,
      chatbotErrorInvalidRequestException,
      chatbotErrorLimitExceededException,
      chatbotErrorUnauthorizedException,
    ],
  }) as const;

const createMicrosoftTeamsChannelConfigurationOperation = () =>
  ({
    name: "CreateMicrosoftTeamsChannelConfiguration",
    method: "POST",
    path: "/create-ms-teams-channel-configuration",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateTeamsChannelConfigurationRequest.mapFields(
        FxStruct_pick([
          "TenantId",
          "ChannelName",
          "LoggingLevel",
          "GuardrailPolicyArns",
          "SnsTopicArns",
          "UserAuthorizationRequired",
          "TeamName",
          "IamRoleArn",
          "ChannelId",
          "TeamId",
          "ConfigurationName",
          "Tags",
        ]),
      ),
    },
    input: Schemas_CreateTeamsChannelConfigurationRequest,
    output: Schemas_CreateMicrosoftTeamsChannelConfigurationResponseContent,
    errors: [
      chatbotErrorConflictException,
      chatbotErrorCreateTeamsChannelConfigurationException,
      chatbotErrorInvalidParameterException,
      chatbotErrorInvalidRequestException,
      chatbotErrorLimitExceededException,
    ],
  }) as const;

const createSlackChannelConfigurationOperation = () =>
  ({
    name: "CreateSlackChannelConfiguration",
    method: "POST",
    path: "/create-slack-channel-configuration",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateSlackChannelConfigurationRequest.mapFields(
        FxStruct_pick([
          "SlackChannelName",
          "LoggingLevel",
          "GuardrailPolicyArns",
          "SnsTopicArns",
          "UserAuthorizationRequired",
          "SlackTeamId",
          "SlackChannelId",
          "IamRoleArn",
          "ConfigurationName",
          "Tags",
        ]),
      ),
    },
    input: Schemas_CreateSlackChannelConfigurationRequest,
    output: Schemas_CreateSlackChannelConfigurationResponseContent,
    errors: [
      chatbotErrorConflictException,
      chatbotErrorCreateSlackChannelConfigurationException,
      chatbotErrorInvalidParameterException,
      chatbotErrorInvalidRequestException,
      chatbotErrorLimitExceededException,
    ],
  }) as const;

const deleteChimeWebhookConfigurationOperation = () =>
  ({
    name: "DeleteChimeWebhookConfiguration",
    method: "POST",
    path: "/delete-chime-webhook-configuration",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: Schemas_DeleteChimeWebhookConfigurationRequest.mapFields(
        FxStruct_pick(["ChatConfigurationArn"]),
      ),
    },
    input: Schemas_DeleteChimeWebhookConfigurationRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chatbotErrorDeleteChimeWebhookConfigurationException,
      chatbotErrorInvalidParameterException,
      chatbotErrorInvalidRequestException,
      chatbotErrorResourceNotFoundException,
    ],
  }) as const;

const deleteCustomActionOperation = () =>
  ({
    name: "DeleteCustomAction",
    method: "POST",
    path: "/delete-custom-action",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: Schemas_DeleteCustomActionRequest.mapFields(
        FxStruct_pick(["CustomActionArn"]),
      ),
    },
    input: Schemas_DeleteCustomActionRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chatbotErrorInternalServiceError,
      chatbotErrorInvalidRequestException,
      chatbotErrorResourceNotFoundException,
      chatbotErrorUnauthorizedException,
    ],
  }) as const;

const deleteMicrosoftTeamsChannelConfigurationOperation = () =>
  ({
    name: "DeleteMicrosoftTeamsChannelConfiguration",
    method: "POST",
    path: "/delete-ms-teams-channel-configuration",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: Schemas_DeleteTeamsChannelConfigurationRequest.mapFields(
        FxStruct_pick(["ChatConfigurationArn"]),
      ),
    },
    input: Schemas_DeleteTeamsChannelConfigurationRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chatbotErrorDeleteTeamsChannelConfigurationException,
      chatbotErrorInvalidParameterException,
      chatbotErrorInvalidRequestException,
      chatbotErrorResourceNotFoundException,
    ],
  }) as const;

const deleteMicrosoftTeamsConfiguredTeamOperation = () =>
  ({
    name: "DeleteMicrosoftTeamsConfiguredTeam",
    method: "POST",
    path: "/delete-ms-teams-configured-teams",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: Schemas_DeleteTeamsConfiguredTeamRequest.mapFields(
        FxStruct_pick(["TeamId"]),
      ),
    },
    input: Schemas_DeleteTeamsConfiguredTeamRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chatbotErrorDeleteTeamsConfiguredTeamException,
      chatbotErrorInvalidParameterException,
    ],
  }) as const;

const deleteMicrosoftTeamsUserIdentityOperation = () =>
  ({
    name: "DeleteMicrosoftTeamsUserIdentity",
    method: "POST",
    path: "/delete-ms-teams-user-identity",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: Schemas_DeleteMicrosoftTeamsUserIdentityRequest.mapFields(
        FxStruct_pick(["ChatConfigurationArn", "UserId"]),
      ),
    },
    input: Schemas_DeleteMicrosoftTeamsUserIdentityRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chatbotErrorDeleteMicrosoftTeamsUserIdentityException,
      chatbotErrorInvalidParameterException,
      chatbotErrorResourceNotFoundException,
    ],
  }) as const;

const deleteSlackChannelConfigurationOperation = () =>
  ({
    name: "DeleteSlackChannelConfiguration",
    method: "POST",
    path: "/delete-slack-channel-configuration",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: Schemas_DeleteSlackChannelConfigurationRequest.mapFields(
        FxStruct_pick(["ChatConfigurationArn"]),
      ),
    },
    input: Schemas_DeleteSlackChannelConfigurationRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chatbotErrorDeleteSlackChannelConfigurationException,
      chatbotErrorInvalidParameterException,
      chatbotErrorInvalidRequestException,
      chatbotErrorResourceNotFoundException,
    ],
  }) as const;

const deleteSlackUserIdentityOperation = () =>
  ({
    name: "DeleteSlackUserIdentity",
    method: "POST",
    path: "/delete-slack-user-identity",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: Schemas_DeleteSlackUserIdentityRequest.mapFields(
        FxStruct_pick(["ChatConfigurationArn", "SlackUserId", "SlackTeamId"]),
      ),
    },
    input: Schemas_DeleteSlackUserIdentityRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chatbotErrorDeleteSlackUserIdentityException,
      chatbotErrorInvalidParameterException,
      chatbotErrorResourceNotFoundException,
    ],
  }) as const;

const deleteSlackWorkspaceAuthorizationOperation = () =>
  ({
    name: "DeleteSlackWorkspaceAuthorization",
    method: "POST",
    path: "/delete-slack-workspace-authorization",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: Schemas_DeleteSlackWorkspaceAuthorizationRequest.mapFields(
        FxStruct_pick(["SlackTeamId"]),
      ),
    },
    input: Schemas_DeleteSlackWorkspaceAuthorizationRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chatbotErrorDeleteSlackWorkspaceAuthorizationFault,
      chatbotErrorInvalidParameterException,
    ],
  }) as const;

const describeChimeWebhookConfigurationsOperation = () =>
  ({
    name: "DescribeChimeWebhookConfigurations",
    method: "POST",
    path: "/describe-chime-webhook-configurations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribeChimeWebhookConfigurationsRequest.mapFields(
        FxStruct_pick(["ChatConfigurationArn", "NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_DescribeChimeWebhookConfigurationsRequest,
    output: Schemas_DescribeChimeWebhookConfigurationsResponseContent,
    errors: [
      chatbotErrorDescribeChimeWebhookConfigurationsException,
      chatbotErrorInvalidParameterException,
      chatbotErrorInvalidRequestException,
    ],
  }) as const;

const describeSlackChannelConfigurationsOperation = () =>
  ({
    name: "DescribeSlackChannelConfigurations",
    method: "POST",
    path: "/describe-slack-channel-configurations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribeSlackChannelConfigurationsRequest.mapFields(
        FxStruct_pick(["ChatConfigurationArn", "NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_DescribeSlackChannelConfigurationsRequest,
    output: Schemas_DescribeSlackChannelConfigurationsResponseContent,
    errors: [
      chatbotErrorDescribeSlackChannelConfigurationsException,
      chatbotErrorInvalidParameterException,
      chatbotErrorInvalidRequestException,
    ],
  }) as const;

const describeSlackUserIdentitiesOperation = () =>
  ({
    name: "DescribeSlackUserIdentities",
    method: "POST",
    path: "/describe-slack-user-identities",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribeSlackUserIdentitiesRequest.mapFields(
        FxStruct_pick(["ChatConfigurationArn", "NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_DescribeSlackUserIdentitiesRequest,
    output: Schemas_DescribeSlackUserIdentitiesResponseContent,
    errors: [
      chatbotErrorDescribeSlackUserIdentitiesException,
      chatbotErrorInvalidParameterException,
      chatbotErrorInvalidRequestException,
    ],
  }) as const;

const describeSlackWorkspacesOperation = () =>
  ({
    name: "DescribeSlackWorkspaces",
    method: "POST",
    path: "/describe-slack-workspaces",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribeSlackWorkspacesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_DescribeSlackWorkspacesRequest,
    output: Schemas_DescribeSlackWorkspacesResponseContent,
    errors: [
      chatbotErrorDescribeSlackWorkspacesException,
      chatbotErrorInvalidParameterException,
      chatbotErrorInvalidRequestException,
    ],
  }) as const;

const disassociateFromConfigurationOperation = () =>
  ({
    name: "DisassociateFromConfiguration",
    method: "POST",
    path: "/disassociate-from-configuration",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: Schemas_DisassociateFromConfigurationRequest.mapFields(
        FxStruct_pick(["ChatConfiguration", "Resource"]),
      ),
    },
    input: Schemas_DisassociateFromConfigurationRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chatbotErrorInternalServiceError,
      chatbotErrorInvalidRequestException,
      chatbotErrorUnauthorizedException,
    ],
  }) as const;

const getAccountPreferencesOperation = () =>
  ({
    name: "GetAccountPreferences",
    method: "POST",
    path: "/get-account-preferences",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_GetAccountPreferencesRequest,
    output: Schemas_GetAccountPreferencesResponseContent,
    errors: [
      chatbotErrorGetAccountPreferencesException,
      chatbotErrorInvalidRequestException,
    ],
  }) as const;

const getCustomActionOperation = () =>
  ({
    name: "GetCustomAction",
    method: "POST",
    path: "/get-custom-action",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetCustomActionRequest.mapFields(
        FxStruct_pick(["CustomActionArn"]),
      ),
    },
    input: Schemas_GetCustomActionRequest,
    output: Schemas_GetCustomActionResponseContent,
    errors: [
      chatbotErrorInternalServiceError,
      chatbotErrorInvalidRequestException,
      chatbotErrorResourceNotFoundException,
      chatbotErrorUnauthorizedException,
    ],
  }) as const;

const getMicrosoftTeamsChannelConfigurationOperation = () =>
  ({
    name: "GetMicrosoftTeamsChannelConfiguration",
    method: "POST",
    path: "/get-ms-teams-channel-configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetTeamsChannelConfigurationRequest.mapFields(
        FxStruct_pick(["ChatConfigurationArn"]),
      ),
    },
    input: Schemas_GetTeamsChannelConfigurationRequest,
    output: Schemas_GetMicrosoftTeamsChannelConfigurationResponseContent,
    errors: [
      chatbotErrorGetTeamsChannelConfigurationException,
      chatbotErrorInvalidParameterException,
      chatbotErrorInvalidRequestException,
    ],
  }) as const;

const listAssociationsOperation = () =>
  ({
    name: "ListAssociations",
    method: "POST",
    path: "/list-associations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListAssociationsRequest.mapFields(
        FxStruct_pick(["ChatConfiguration", "NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListAssociationsRequest,
    output: Schemas_ListAssociationsResponseContent,
    errors: [],
  }) as const;

const listCustomActionsOperation = () =>
  ({
    name: "ListCustomActions",
    method: "POST",
    path: "/list-custom-actions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListCustomActionsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListCustomActionsRequest,
    output: Schemas_ListCustomActionsResponseContent,
    errors: [
      chatbotErrorInternalServiceError,
      chatbotErrorInvalidRequestException,
      chatbotErrorUnauthorizedException,
    ],
  }) as const;

const listMicrosoftTeamsChannelConfigurationsOperation = () =>
  ({
    name: "ListMicrosoftTeamsChannelConfigurations",
    method: "POST",
    path: "/list-ms-teams-channel-configurations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListTeamsChannelConfigurationsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "TeamId"]),
      ),
    },
    input: Schemas_ListTeamsChannelConfigurationsRequest,
    output: Schemas_ListMicrosoftTeamsChannelConfigurationsResponseContent,
    errors: [
      chatbotErrorInvalidParameterException,
      chatbotErrorInvalidRequestException,
      chatbotErrorListTeamsChannelConfigurationsException,
    ],
  }) as const;

const listMicrosoftTeamsConfiguredTeamsOperation = () =>
  ({
    name: "ListMicrosoftTeamsConfiguredTeams",
    method: "POST",
    path: "/list-ms-teams-configured-teams",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListMicrosoftTeamsConfiguredTeamsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListMicrosoftTeamsConfiguredTeamsRequest,
    output: Schemas_ListMicrosoftTeamsConfiguredTeamsResponseContent,
    errors: [
      chatbotErrorInvalidParameterException,
      chatbotErrorInvalidRequestException,
      chatbotErrorListMicrosoftTeamsConfiguredTeamsException,
    ],
  }) as const;

const listMicrosoftTeamsUserIdentitiesOperation = () =>
  ({
    name: "ListMicrosoftTeamsUserIdentities",
    method: "POST",
    path: "/list-ms-teams-user-identities",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListMicrosoftTeamsUserIdentitiesRequest.mapFields(
        FxStruct_pick(["ChatConfigurationArn", "NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListMicrosoftTeamsUserIdentitiesRequest,
    output: Schemas_ListMicrosoftTeamsUserIdentitiesResponseContent,
    errors: [
      chatbotErrorInvalidParameterException,
      chatbotErrorInvalidRequestException,
      chatbotErrorListMicrosoftTeamsUserIdentitiesException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/list-tags-for-resource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["ResourceARN"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      chatbotErrorInternalServiceError,
      chatbotErrorResourceNotFoundException,
      chatbotErrorServiceUnavailableException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tag-resource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["ResourceARN", "Tags"]),
      ),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      chatbotErrorInternalServiceError,
      chatbotErrorResourceNotFoundException,
      chatbotErrorServiceUnavailableException,
      chatbotErrorTooManyTagsException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/untag-resource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["ResourceARN", "TagKeys"]),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      chatbotErrorInternalServiceError,
      chatbotErrorResourceNotFoundException,
      chatbotErrorServiceUnavailableException,
    ],
  }) as const;

const updateAccountPreferencesOperation = () =>
  ({
    name: "UpdateAccountPreferences",
    method: "POST",
    path: "/update-account-preferences",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateAccountPreferencesRequest.mapFields(
        FxStruct_pick([
          "UserAuthorizationRequired",
          "TrainingDataCollectionEnabled",
        ]),
      ),
    },
    input: Schemas_UpdateAccountPreferencesRequest,
    output: Schemas_UpdateAccountPreferencesResponseContent,
    errors: [
      chatbotErrorInvalidParameterException,
      chatbotErrorInvalidRequestException,
      chatbotErrorUpdateAccountPreferencesException,
    ],
  }) as const;

const updateChimeWebhookConfigurationOperation = () =>
  ({
    name: "UpdateChimeWebhookConfiguration",
    method: "POST",
    path: "/update-chime-webhook-configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateChimeWebhookConfigurationRequest.mapFields(
        FxStruct_pick([
          "ChatConfigurationArn",
          "WebhookUrl",
          "LoggingLevel",
          "SnsTopicArns",
          "WebhookDescription",
          "IamRoleArn",
        ]),
      ),
    },
    input: Schemas_UpdateChimeWebhookConfigurationRequest,
    output: Schemas_UpdateChimeWebhookConfigurationResponseContent,
    errors: [
      chatbotErrorInvalidParameterException,
      chatbotErrorInvalidRequestException,
      chatbotErrorResourceNotFoundException,
      chatbotErrorUpdateChimeWebhookConfigurationException,
    ],
  }) as const;

const updateCustomActionOperation = () =>
  ({
    name: "UpdateCustomAction",
    method: "POST",
    path: "/update-custom-action",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateCustomActionRequest.mapFields(
        FxStruct_pick([
          "CustomActionArn",
          "AliasName",
          "Definition",
          "Attachments",
        ]),
      ),
    },
    input: Schemas_UpdateCustomActionRequest,
    output: Schemas_UpdateCustomActionResponseContent,
    errors: [
      chatbotErrorInternalServiceError,
      chatbotErrorInvalidRequestException,
      chatbotErrorResourceNotFoundException,
      chatbotErrorUnauthorizedException,
    ],
  }) as const;

const updateMicrosoftTeamsChannelConfigurationOperation = () =>
  ({
    name: "UpdateMicrosoftTeamsChannelConfiguration",
    method: "POST",
    path: "/update-ms-teams-channel-configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateTeamsChannelConfigurationRequest.mapFields(
        FxStruct_pick([
          "ChatConfigurationArn",
          "ChannelName",
          "LoggingLevel",
          "GuardrailPolicyArns",
          "SnsTopicArns",
          "UserAuthorizationRequired",
          "IamRoleArn",
          "ChannelId",
        ]),
      ),
    },
    input: Schemas_UpdateTeamsChannelConfigurationRequest,
    output: Schemas_UpdateMicrosoftTeamsChannelConfigurationResponseContent,
    errors: [
      chatbotErrorInvalidParameterException,
      chatbotErrorInvalidRequestException,
      chatbotErrorResourceNotFoundException,
      chatbotErrorUpdateTeamsChannelConfigurationException,
    ],
  }) as const;

const updateSlackChannelConfigurationOperation = () =>
  ({
    name: "UpdateSlackChannelConfiguration",
    method: "POST",
    path: "/update-slack-channel-configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateSlackChannelConfigurationRequest.mapFields(
        FxStruct_pick([
          "ChatConfigurationArn",
          "SlackChannelName",
          "LoggingLevel",
          "GuardrailPolicyArns",
          "SnsTopicArns",
          "UserAuthorizationRequired",
          "SlackChannelId",
          "IamRoleArn",
        ]),
      ),
    },
    input: Schemas_UpdateSlackChannelConfigurationRequest,
    output: Schemas_UpdateSlackChannelConfigurationResponseContent,
    errors: [
      chatbotErrorInvalidParameterException,
      chatbotErrorInvalidRequestException,
      chatbotErrorResourceNotFoundException,
      chatbotErrorUpdateSlackChannelConfigurationException,
    ],
  }) as const;

/** Links a resource (for example, a custom action) to a channel configuration. Success means AWS accepted the request. */
export const makeAssociateToConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chatbotService)(associateToConfigurationOperation()),
  );

/** Creates an AWS Chatbot configuration for Amazon Chime. */
export const makeCreateChimeWebhookConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chatbotService)(
      createChimeWebhookConfigurationOperation(),
    ),
  );

/** Creates a custom action that can be invoked as an alias or as a button on a notification. */
export const makeCreateCustomAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chatbotService)(createCustomActionOperation()),
  );

/** Creates an AWS Chatbot configuration for Microsoft Teams. */
export const makeCreateMicrosoftTeamsChannelConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chatbotService)(
      createMicrosoftTeamsChannelConfigurationOperation(),
    ),
  );

/** Creates an AWS Chatbot confugration for Slack. */
export const makeCreateSlackChannelConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chatbotService)(
      createSlackChannelConfigurationOperation(),
    ),
  );

/** Deletes a Amazon Chime webhook configuration for AWS Chatbot. Success means AWS accepted the request. */
export const makeDeleteChimeWebhookConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chatbotService)(
      deleteChimeWebhookConfigurationOperation(),
    ),
  );

/** Deletes a custom action. Success means AWS accepted the request. */
export const makeDeleteCustomAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chatbotService)(deleteCustomActionOperation()),
  );

/** Deletes a Microsoft Teams channel configuration for AWS Chatbot Success means AWS accepted the request. */
export const makeDeleteMicrosoftTeamsChannelConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chatbotService)(
      deleteMicrosoftTeamsChannelConfigurationOperation(),
    ),
  );

/** Deletes the Microsoft Teams team authorization allowing for channels to be configured in that Microsoft Teams team. Note that the Microsoft Teams team must have no channels configured to remove it. Success means AWS accepted the request. */
export const makeDeleteMicrosoftTeamsConfiguredTeam = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chatbotService)(
      deleteMicrosoftTeamsConfiguredTeamOperation(),
    ),
  );

/** Identifes a user level permission for a channel configuration. Success means AWS accepted the request. */
export const makeDeleteMicrosoftTeamsUserIdentity = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chatbotService)(
      deleteMicrosoftTeamsUserIdentityOperation(),
    ),
  );

/** Deletes a Slack channel configuration for AWS Chatbot Success means AWS accepted the request. */
export const makeDeleteSlackChannelConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chatbotService)(
      deleteSlackChannelConfigurationOperation(),
    ),
  );

/** Deletes a user level permission for a Slack channel configuration. Success means AWS accepted the request. */
export const makeDeleteSlackUserIdentity = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chatbotService)(deleteSlackUserIdentityOperation()),
  );

/** Deletes the Slack workspace authorization that allows channels to be configured in that workspace. This requires all configured channels in the workspace to be deleted. Success means AWS accepted the request. */
export const makeDeleteSlackWorkspaceAuthorization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chatbotService)(
      deleteSlackWorkspaceAuthorizationOperation(),
    ),
  );

/** Lists Amazon Chime webhook configurations optionally filtered by ChatConfigurationArn This call returns one page. Use describeChimeWebhookConfigurationsPages to read subsequent pages. */
export const makeDescribeChimeWebhookConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chatbotService)(
      describeChimeWebhookConfigurationsOperation(),
    ),
  );

/** Lists Slack channel configurations optionally filtered by ChatConfigurationArn This call returns one page. Use describeSlackChannelConfigurationsPages to read subsequent pages. */
export const makeDescribeSlackChannelConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chatbotService)(
      describeSlackChannelConfigurationsOperation(),
    ),
  );

/** Lists all Slack user identities with a mapped role. This call returns one page. Use describeSlackUserIdentitiesPages to read subsequent pages. */
export const makeDescribeSlackUserIdentities = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chatbotService)(describeSlackUserIdentitiesOperation()),
  );

/** List all authorized Slack workspaces connected to the AWS Account onboarded with AWS Chatbot. This call returns one page. Use describeSlackWorkspacesPages to read subsequent pages. */
export const makeDescribeSlackWorkspaces = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chatbotService)(describeSlackWorkspacesOperation()),
  );

/** Unlink a resource, for example a custom action, from a channel configuration. Success means AWS accepted the request. */
export const makeDisassociateFromConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chatbotService)(disassociateFromConfigurationOperation()),
  );

/** Returns AWS Chatbot account preferences. */
export const makeGetAccountPreferences = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chatbotService)(getAccountPreferencesOperation()),
  );

/** Returns a custom action. */
export const makeGetCustomAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chatbotService)(getCustomActionOperation()),
  );

/** Returns a Microsoft Teams channel configuration in an AWS account. */
export const makeGetMicrosoftTeamsChannelConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chatbotService)(
      getMicrosoftTeamsChannelConfigurationOperation(),
    ),
  );

/** Lists resources associated with a channel configuration. This call returns one page. Use listAssociationsPages to read subsequent pages. */
export const makeListAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chatbotService)(listAssociationsOperation()),
  );

/** Lists custom actions defined in this account. This call returns one page. Use listCustomActionsPages to read subsequent pages. */
export const makeListCustomActions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chatbotService)(listCustomActionsOperation()),
  );

/** Lists all AWS Chatbot Microsoft Teams channel configurations in an AWS account. This call returns one page. Use listMicrosoftTeamsChannelConfigurationsPages to read subsequent pages. */
export const makeListMicrosoftTeamsChannelConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chatbotService)(
      listMicrosoftTeamsChannelConfigurationsOperation(),
    ),
  );

/** Lists all authorized Microsoft Teams for an AWS Account This call returns one page. Use listMicrosoftTeamsConfiguredTeamsPages to read subsequent pages. */
export const makeListMicrosoftTeamsConfiguredTeams = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chatbotService)(
      listMicrosoftTeamsConfiguredTeamsOperation(),
    ),
  );

/** A list all Microsoft Teams user identities with a mapped role. This call returns one page. Use listMicrosoftTeamsUserIdentitiesPages to read subsequent pages. */
export const makeListMicrosoftTeamsUserIdentities = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chatbotService)(
      listMicrosoftTeamsUserIdentitiesOperation(),
    ),
  );

/** Lists all of the tags associated with the Amazon Resource Name (ARN) that you specify. The resource can be a user, server, or role. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chatbotService)(listTagsForResourceOperation()),
  );

/** Attaches a key-value pair to a resource, as identified by its Amazon Resource Name (ARN). Resources are users, servers, roles, and other entities. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chatbotService)(tagResourceOperation()),
  );

/** Detaches a key-value pair from a resource, as identified by its Amazon Resource Name (ARN). Resources are users, servers, roles, and other entities. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chatbotService)(untagResourceOperation()),
  );

/** Updates AWS Chatbot account preferences. */
export const makeUpdateAccountPreferences = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chatbotService)(updateAccountPreferencesOperation()),
  );

/** Updates a Amazon Chime webhook configuration. */
export const makeUpdateChimeWebhookConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chatbotService)(
      updateChimeWebhookConfigurationOperation(),
    ),
  );

/** Updates a custom action. */
export const makeUpdateCustomAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chatbotService)(updateCustomActionOperation()),
  );

/** Updates an Microsoft Teams channel configuration. */
export const makeUpdateMicrosoftTeamsChannelConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chatbotService)(
      updateMicrosoftTeamsChannelConfigurationOperation(),
    ),
  );

/** Updates a Slack channel configuration. */
export const makeUpdateSlackChannelConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chatbotService)(
      updateSlackChannelConfigurationOperation(),
    ),
  );

/** The makeChatbotClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeChatbotClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(chatbotService);
    const bindOperationPages = aws.bindOperationPages(chatbotService);
    const describeChimeWebhookConfigurationsOperationDefinition =
      describeChimeWebhookConfigurationsOperation();
    const describeSlackChannelConfigurationsOperationDefinition =
      describeSlackChannelConfigurationsOperation();
    const describeSlackUserIdentitiesOperationDefinition =
      describeSlackUserIdentitiesOperation();
    const describeSlackWorkspacesOperationDefinition =
      describeSlackWorkspacesOperation();
    const listAssociationsOperationDefinition = listAssociationsOperation();
    const listCustomActionsOperationDefinition = listCustomActionsOperation();
    const listMicrosoftTeamsChannelConfigurationsOperationDefinition =
      listMicrosoftTeamsChannelConfigurationsOperation();
    const listMicrosoftTeamsConfiguredTeamsOperationDefinition =
      listMicrosoftTeamsConfiguredTeamsOperation();
    const listMicrosoftTeamsUserIdentitiesOperationDefinition =
      listMicrosoftTeamsUserIdentitiesOperation();
    return {
      /** Links a resource (for example, a custom action) to a channel configuration. Success means AWS accepted the request. */
      associateToConfiguration: bindOperation(
        associateToConfigurationOperation(),
      ),
      /** Creates an AWS Chatbot configuration for Amazon Chime. */
      createChimeWebhookConfiguration: bindOperation(
        createChimeWebhookConfigurationOperation(),
      ),
      /** Creates a custom action that can be invoked as an alias or as a button on a notification. */
      createCustomAction: bindOperation(createCustomActionOperation()),
      /** Creates an AWS Chatbot configuration for Microsoft Teams. */
      createMicrosoftTeamsChannelConfiguration: bindOperation(
        createMicrosoftTeamsChannelConfigurationOperation(),
      ),
      /** Creates an AWS Chatbot confugration for Slack. */
      createSlackChannelConfiguration: bindOperation(
        createSlackChannelConfigurationOperation(),
      ),
      /** Deletes a Amazon Chime webhook configuration for AWS Chatbot. Success means AWS accepted the request. */
      deleteChimeWebhookConfiguration: bindOperation(
        deleteChimeWebhookConfigurationOperation(),
      ),
      /** Deletes a custom action. Success means AWS accepted the request. */
      deleteCustomAction: bindOperation(deleteCustomActionOperation()),
      /** Deletes a Microsoft Teams channel configuration for AWS Chatbot Success means AWS accepted the request. */
      deleteMicrosoftTeamsChannelConfiguration: bindOperation(
        deleteMicrosoftTeamsChannelConfigurationOperation(),
      ),
      /** Deletes the Microsoft Teams team authorization allowing for channels to be configured in that Microsoft Teams team. Note that the Microsoft Teams team must have no channels configured to remove it. Success means AWS accepted the request. */
      deleteMicrosoftTeamsConfiguredTeam: bindOperation(
        deleteMicrosoftTeamsConfiguredTeamOperation(),
      ),
      /** Identifes a user level permission for a channel configuration. Success means AWS accepted the request. */
      deleteMicrosoftTeamsUserIdentity: bindOperation(
        deleteMicrosoftTeamsUserIdentityOperation(),
      ),
      /** Deletes a Slack channel configuration for AWS Chatbot Success means AWS accepted the request. */
      deleteSlackChannelConfiguration: bindOperation(
        deleteSlackChannelConfigurationOperation(),
      ),
      /** Deletes a user level permission for a Slack channel configuration. Success means AWS accepted the request. */
      deleteSlackUserIdentity: bindOperation(
        deleteSlackUserIdentityOperation(),
      ),
      /** Deletes the Slack workspace authorization that allows channels to be configured in that workspace. This requires all configured channels in the workspace to be deleted. Success means AWS accepted the request. */
      deleteSlackWorkspaceAuthorization: bindOperation(
        deleteSlackWorkspaceAuthorizationOperation(),
      ),
      /** Lists Amazon Chime webhook configurations optionally filtered by ChatConfigurationArn This call returns one page. Use describeChimeWebhookConfigurationsPages to read subsequent pages. */
      describeChimeWebhookConfigurations: bindOperation(
        describeChimeWebhookConfigurationsOperationDefinition,
      ),
      /** Lists Slack channel configurations optionally filtered by ChatConfigurationArn This call returns one page. Use describeSlackChannelConfigurationsPages to read subsequent pages. */
      describeSlackChannelConfigurations: bindOperation(
        describeSlackChannelConfigurationsOperationDefinition,
      ),
      /** Lists all Slack user identities with a mapped role. This call returns one page. Use describeSlackUserIdentitiesPages to read subsequent pages. */
      describeSlackUserIdentities: bindOperation(
        describeSlackUserIdentitiesOperationDefinition,
      ),
      /** List all authorized Slack workspaces connected to the AWS Account onboarded with AWS Chatbot. This call returns one page. Use describeSlackWorkspacesPages to read subsequent pages. */
      describeSlackWorkspaces: bindOperation(
        describeSlackWorkspacesOperationDefinition,
      ),
      /** Unlink a resource, for example a custom action, from a channel configuration. Success means AWS accepted the request. */
      disassociateFromConfiguration: bindOperation(
        disassociateFromConfigurationOperation(),
      ),
      /** Returns AWS Chatbot account preferences. */
      getAccountPreferences: bindOperation(getAccountPreferencesOperation()),
      /** Returns a custom action. */
      getCustomAction: bindOperation(getCustomActionOperation()),
      /** Returns a Microsoft Teams channel configuration in an AWS account. */
      getMicrosoftTeamsChannelConfiguration: bindOperation(
        getMicrosoftTeamsChannelConfigurationOperation(),
      ),
      /** Lists resources associated with a channel configuration. This call returns one page. Use listAssociationsPages to read subsequent pages. */
      listAssociations: bindOperation(listAssociationsOperationDefinition),
      /** Lists custom actions defined in this account. This call returns one page. Use listCustomActionsPages to read subsequent pages. */
      listCustomActions: bindOperation(listCustomActionsOperationDefinition),
      /** Lists all AWS Chatbot Microsoft Teams channel configurations in an AWS account. This call returns one page. Use listMicrosoftTeamsChannelConfigurationsPages to read subsequent pages. */
      listMicrosoftTeamsChannelConfigurations: bindOperation(
        listMicrosoftTeamsChannelConfigurationsOperationDefinition,
      ),
      /** Lists all authorized Microsoft Teams for an AWS Account This call returns one page. Use listMicrosoftTeamsConfiguredTeamsPages to read subsequent pages. */
      listMicrosoftTeamsConfiguredTeams: bindOperation(
        listMicrosoftTeamsConfiguredTeamsOperationDefinition,
      ),
      /** A list all Microsoft Teams user identities with a mapped role. This call returns one page. Use listMicrosoftTeamsUserIdentitiesPages to read subsequent pages. */
      listMicrosoftTeamsUserIdentities: bindOperation(
        listMicrosoftTeamsUserIdentitiesOperationDefinition,
      ),
      /** Lists all of the tags associated with the Amazon Resource Name (ARN) that you specify. The resource can be a user, server, or role. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Attaches a key-value pair to a resource, as identified by its Amazon Resource Name (ARN). Resources are users, servers, roles, and other entities. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Detaches a key-value pair from a resource, as identified by its Amazon Resource Name (ARN). Resources are users, servers, roles, and other entities. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates AWS Chatbot account preferences. */
      updateAccountPreferences: bindOperation(
        updateAccountPreferencesOperation(),
      ),
      /** Updates a Amazon Chime webhook configuration. */
      updateChimeWebhookConfiguration: bindOperation(
        updateChimeWebhookConfigurationOperation(),
      ),
      /** Updates a custom action. */
      updateCustomAction: bindOperation(updateCustomActionOperation()),
      /** Updates an Microsoft Teams channel configuration. */
      updateMicrosoftTeamsChannelConfiguration: bindOperation(
        updateMicrosoftTeamsChannelConfigurationOperation(),
      ),
      /** Updates a Slack channel configuration. */
      updateSlackChannelConfiguration: bindOperation(
        updateSlackChannelConfigurationOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeChimeWebhookConfigurationsPages: bindOperationPages(
        describeChimeWebhookConfigurationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeSlackChannelConfigurationsPages: bindOperationPages(
        describeSlackChannelConfigurationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeSlackUserIdentitiesPages: bindOperationPages(
        describeSlackUserIdentitiesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeSlackWorkspacesPages: bindOperationPages(
        describeSlackWorkspacesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAssociationsPages: bindOperationPages(
        listAssociationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCustomActionsPages: bindOperationPages(
        listCustomActionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMicrosoftTeamsChannelConfigurationsPages: bindOperationPages(
        listMicrosoftTeamsChannelConfigurationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMicrosoftTeamsConfiguredTeamsPages: bindOperationPages(
        listMicrosoftTeamsConfiguredTeamsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMicrosoftTeamsUserIdentitiesPages: bindOperationPages(
        listMicrosoftTeamsUserIdentitiesOperationDefinition,
      ),
    };
  },
);
