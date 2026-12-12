import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AcceptMatchInput as Schemas_AcceptMatchInput,
  ClaimGameServerInput as Schemas_ClaimGameServerInput,
  ClaimGameServerOutput as Schemas_ClaimGameServerOutput,
  ConflictException as Schemas_ConflictException,
  CreateAliasInput as Schemas_CreateAliasInput,
  CreateAliasOutput as Schemas_CreateAliasOutput,
  CreateBuildInput as Schemas_CreateBuildInput,
  CreateBuildOutput as Schemas_CreateBuildOutput,
  CreateContainerFleetInput as Schemas_CreateContainerFleetInput,
  CreateContainerFleetOutput as Schemas_CreateContainerFleetOutput,
  CreateContainerGroupDefinitionInput as Schemas_CreateContainerGroupDefinitionInput,
  CreateContainerGroupDefinitionOutput as Schemas_CreateContainerGroupDefinitionOutput,
  CreateFleetInput as Schemas_CreateFleetInput,
  CreateFleetLocationsInput as Schemas_CreateFleetLocationsInput,
  CreateFleetLocationsOutput as Schemas_CreateFleetLocationsOutput,
  CreateFleetOutput as Schemas_CreateFleetOutput,
  CreateGameServerGroupInput as Schemas_CreateGameServerGroupInput,
  CreateGameServerGroupOutput as Schemas_CreateGameServerGroupOutput,
  CreateGameSessionInput as Schemas_CreateGameSessionInput,
  CreateGameSessionOutput as Schemas_CreateGameSessionOutput,
  CreateGameSessionQueueInput as Schemas_CreateGameSessionQueueInput,
  CreateGameSessionQueueOutput as Schemas_CreateGameSessionQueueOutput,
  CreateLocationInput as Schemas_CreateLocationInput,
  CreateLocationOutput as Schemas_CreateLocationOutput,
  CreateMatchmakingConfigurationInput as Schemas_CreateMatchmakingConfigurationInput,
  CreateMatchmakingConfigurationOutput as Schemas_CreateMatchmakingConfigurationOutput,
  CreateMatchmakingRuleSetInput as Schemas_CreateMatchmakingRuleSetInput,
  CreateMatchmakingRuleSetOutput as Schemas_CreateMatchmakingRuleSetOutput,
  CreatePlayerSessionInput as Schemas_CreatePlayerSessionInput,
  CreatePlayerSessionOutput as Schemas_CreatePlayerSessionOutput,
  CreatePlayerSessionsInput as Schemas_CreatePlayerSessionsInput,
  CreatePlayerSessionsOutput as Schemas_CreatePlayerSessionsOutput,
  CreateScriptInput as Schemas_CreateScriptInput,
  CreateScriptOutput as Schemas_CreateScriptOutput,
  CreateVpcPeeringAuthorizationInput as Schemas_CreateVpcPeeringAuthorizationInput,
  CreateVpcPeeringAuthorizationOutput as Schemas_CreateVpcPeeringAuthorizationOutput,
  CreateVpcPeeringConnectionInput as Schemas_CreateVpcPeeringConnectionInput,
  DeleteAliasInput as Schemas_DeleteAliasInput,
  DeleteBuildInput as Schemas_DeleteBuildInput,
  DeleteContainerFleetInput as Schemas_DeleteContainerFleetInput,
  DeleteContainerGroupDefinitionInput as Schemas_DeleteContainerGroupDefinitionInput,
  DeleteFleetInput as Schemas_DeleteFleetInput,
  DeleteFleetLocationsInput as Schemas_DeleteFleetLocationsInput,
  DeleteFleetLocationsOutput as Schemas_DeleteFleetLocationsOutput,
  DeleteGameServerGroupInput as Schemas_DeleteGameServerGroupInput,
  DeleteGameServerGroupOutput as Schemas_DeleteGameServerGroupOutput,
  DeleteGameSessionQueueInput as Schemas_DeleteGameSessionQueueInput,
  DeleteLocationInput as Schemas_DeleteLocationInput,
  DeleteMatchmakingConfigurationInput as Schemas_DeleteMatchmakingConfigurationInput,
  DeleteMatchmakingRuleSetInput as Schemas_DeleteMatchmakingRuleSetInput,
  DeleteScalingPolicyInput as Schemas_DeleteScalingPolicyInput,
  DeleteScriptInput as Schemas_DeleteScriptInput,
  DeleteVpcPeeringAuthorizationInput as Schemas_DeleteVpcPeeringAuthorizationInput,
  DeleteVpcPeeringConnectionInput as Schemas_DeleteVpcPeeringConnectionInput,
  DeregisterComputeInput as Schemas_DeregisterComputeInput,
  DeregisterGameServerInput as Schemas_DeregisterGameServerInput,
  DescribeAliasInput as Schemas_DescribeAliasInput,
  DescribeAliasOutput as Schemas_DescribeAliasOutput,
  DescribeBuildInput as Schemas_DescribeBuildInput,
  DescribeBuildOutput as Schemas_DescribeBuildOutput,
  DescribeComputeInput as Schemas_DescribeComputeInput,
  DescribeComputeOutput as Schemas_DescribeComputeOutput,
  DescribeContainerFleetInput as Schemas_DescribeContainerFleetInput,
  DescribeContainerFleetOutput as Schemas_DescribeContainerFleetOutput,
  DescribeContainerGroupDefinitionInput as Schemas_DescribeContainerGroupDefinitionInput,
  DescribeContainerGroupDefinitionOutput as Schemas_DescribeContainerGroupDefinitionOutput,
  DescribeContainerGroupPortMappingsInput as Schemas_DescribeContainerGroupPortMappingsInput,
  DescribeContainerGroupPortMappingsOutput as Schemas_DescribeContainerGroupPortMappingsOutput,
  DescribeEC2InstanceLimitsInput as Schemas_DescribeEC2InstanceLimitsInput,
  DescribeEC2InstanceLimitsOutput as Schemas_DescribeEC2InstanceLimitsOutput,
  DescribeFleetAttributesInput as Schemas_DescribeFleetAttributesInput,
  DescribeFleetAttributesOutput as Schemas_DescribeFleetAttributesOutput,
  DescribeFleetCapacityInput as Schemas_DescribeFleetCapacityInput,
  DescribeFleetCapacityOutput as Schemas_DescribeFleetCapacityOutput,
  DescribeFleetDeploymentInput as Schemas_DescribeFleetDeploymentInput,
  DescribeFleetDeploymentOutput as Schemas_DescribeFleetDeploymentOutput,
  DescribeFleetEventsInput as Schemas_DescribeFleetEventsInput,
  DescribeFleetEventsOutput as Schemas_DescribeFleetEventsOutput,
  DescribeFleetLocationAttributesInput as Schemas_DescribeFleetLocationAttributesInput,
  DescribeFleetLocationAttributesOutput as Schemas_DescribeFleetLocationAttributesOutput,
  DescribeFleetLocationCapacityInput as Schemas_DescribeFleetLocationCapacityInput,
  DescribeFleetLocationCapacityOutput as Schemas_DescribeFleetLocationCapacityOutput,
  DescribeFleetLocationUtilizationInput as Schemas_DescribeFleetLocationUtilizationInput,
  DescribeFleetLocationUtilizationOutput as Schemas_DescribeFleetLocationUtilizationOutput,
  DescribeFleetPortSettingsInput as Schemas_DescribeFleetPortSettingsInput,
  DescribeFleetPortSettingsOutput as Schemas_DescribeFleetPortSettingsOutput,
  DescribeFleetUtilizationInput as Schemas_DescribeFleetUtilizationInput,
  DescribeFleetUtilizationOutput as Schemas_DescribeFleetUtilizationOutput,
  DescribeGameServerGroupInput as Schemas_DescribeGameServerGroupInput,
  DescribeGameServerGroupOutput as Schemas_DescribeGameServerGroupOutput,
  DescribeGameServerInput as Schemas_DescribeGameServerInput,
  DescribeGameServerInstancesInput as Schemas_DescribeGameServerInstancesInput,
  DescribeGameServerInstancesOutput as Schemas_DescribeGameServerInstancesOutput,
  DescribeGameServerOutput as Schemas_DescribeGameServerOutput,
  DescribeGameSessionDetailsInput as Schemas_DescribeGameSessionDetailsInput,
  DescribeGameSessionDetailsOutput as Schemas_DescribeGameSessionDetailsOutput,
  DescribeGameSessionPlacementInput as Schemas_DescribeGameSessionPlacementInput,
  DescribeGameSessionPlacementOutput as Schemas_DescribeGameSessionPlacementOutput,
  DescribeGameSessionQueuesInput as Schemas_DescribeGameSessionQueuesInput,
  DescribeGameSessionQueuesOutput as Schemas_DescribeGameSessionQueuesOutput,
  DescribeGameSessionsInput as Schemas_DescribeGameSessionsInput,
  DescribeGameSessionsOutput as Schemas_DescribeGameSessionsOutput,
  DescribeInstancesInput as Schemas_DescribeInstancesInput,
  DescribeInstancesOutput as Schemas_DescribeInstancesOutput,
  DescribeMatchmakingConfigurationsInput as Schemas_DescribeMatchmakingConfigurationsInput,
  DescribeMatchmakingConfigurationsOutput as Schemas_DescribeMatchmakingConfigurationsOutput,
  DescribeMatchmakingInput as Schemas_DescribeMatchmakingInput,
  DescribeMatchmakingOutput as Schemas_DescribeMatchmakingOutput,
  DescribeMatchmakingRuleSetsInput as Schemas_DescribeMatchmakingRuleSetsInput,
  DescribeMatchmakingRuleSetsOutput as Schemas_DescribeMatchmakingRuleSetsOutput,
  DescribePlayerSessionsInput as Schemas_DescribePlayerSessionsInput,
  DescribePlayerSessionsOutput as Schemas_DescribePlayerSessionsOutput,
  DescribeRuntimeConfigurationInput as Schemas_DescribeRuntimeConfigurationInput,
  DescribeRuntimeConfigurationOutput as Schemas_DescribeRuntimeConfigurationOutput,
  DescribeScalingPoliciesInput as Schemas_DescribeScalingPoliciesInput,
  DescribeScalingPoliciesOutput as Schemas_DescribeScalingPoliciesOutput,
  DescribeScriptInput as Schemas_DescribeScriptInput,
  DescribeScriptOutput as Schemas_DescribeScriptOutput,
  DescribeVpcPeeringAuthorizationsInput as Schemas_DescribeVpcPeeringAuthorizationsInput,
  DescribeVpcPeeringAuthorizationsOutput as Schemas_DescribeVpcPeeringAuthorizationsOutput,
  DescribeVpcPeeringConnectionsInput as Schemas_DescribeVpcPeeringConnectionsInput,
  DescribeVpcPeeringConnectionsOutput as Schemas_DescribeVpcPeeringConnectionsOutput,
  FleetCapacityExceededException as Schemas_FleetCapacityExceededException,
  GameSessionFullException as Schemas_GameSessionFullException,
  GetComputeAccessInput as Schemas_GetComputeAccessInput,
  GetComputeAccessOutput as Schemas_GetComputeAccessOutput,
  GetComputeAuthTokenInput as Schemas_GetComputeAuthTokenInput,
  GetComputeAuthTokenOutput as Schemas_GetComputeAuthTokenOutput,
  GetGameSessionLogUrlInput as Schemas_GetGameSessionLogUrlInput,
  GetGameSessionLogUrlOutput as Schemas_GetGameSessionLogUrlOutput,
  GetInstanceAccessInput as Schemas_GetInstanceAccessInput,
  GetInstanceAccessOutput as Schemas_GetInstanceAccessOutput,
  GetPlayerConnectionDetailsInput as Schemas_GetPlayerConnectionDetailsInput,
  GetPlayerConnectionDetailsOutput as Schemas_GetPlayerConnectionDetailsOutput,
  IdempotentParameterMismatchException as Schemas_IdempotentParameterMismatchException,
  InternalServiceException as Schemas_InternalServiceException,
  InvalidFleetStatusException as Schemas_InvalidFleetStatusException,
  InvalidGameSessionStatusException as Schemas_InvalidGameSessionStatusException,
  InvalidRequestException as Schemas_InvalidRequestException,
  LimitExceededException as Schemas_LimitExceededException,
  ListAliasesInput as Schemas_ListAliasesInput,
  ListAliasesOutput as Schemas_ListAliasesOutput,
  ListBuildsInput as Schemas_ListBuildsInput,
  ListBuildsOutput as Schemas_ListBuildsOutput,
  ListComputeInput as Schemas_ListComputeInput,
  ListComputeOutput as Schemas_ListComputeOutput,
  ListContainerFleetsInput as Schemas_ListContainerFleetsInput,
  ListContainerFleetsOutput as Schemas_ListContainerFleetsOutput,
  ListContainerGroupDefinitionsInput as Schemas_ListContainerGroupDefinitionsInput,
  ListContainerGroupDefinitionsOutput as Schemas_ListContainerGroupDefinitionsOutput,
  ListContainerGroupDefinitionVersionsInput as Schemas_ListContainerGroupDefinitionVersionsInput,
  ListContainerGroupDefinitionVersionsOutput as Schemas_ListContainerGroupDefinitionVersionsOutput,
  ListFleetDeploymentsInput as Schemas_ListFleetDeploymentsInput,
  ListFleetDeploymentsOutput as Schemas_ListFleetDeploymentsOutput,
  ListFleetsInput as Schemas_ListFleetsInput,
  ListFleetsOutput as Schemas_ListFleetsOutput,
  ListGameServerGroupsInput as Schemas_ListGameServerGroupsInput,
  ListGameServerGroupsOutput as Schemas_ListGameServerGroupsOutput,
  ListGameServersInput as Schemas_ListGameServersInput,
  ListGameServersOutput as Schemas_ListGameServersOutput,
  ListLocationsInput as Schemas_ListLocationsInput,
  ListLocationsOutput as Schemas_ListLocationsOutput,
  ListScriptsInput as Schemas_ListScriptsInput,
  ListScriptsOutput as Schemas_ListScriptsOutput,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  NotFoundException as Schemas_NotFoundException,
  NotReadyException as Schemas_NotReadyException,
  OutOfCapacityException as Schemas_OutOfCapacityException,
  PutScalingPolicyInput as Schemas_PutScalingPolicyInput,
  PutScalingPolicyOutput as Schemas_PutScalingPolicyOutput,
  RegisterComputeInput as Schemas_RegisterComputeInput,
  RegisterComputeOutput as Schemas_RegisterComputeOutput,
  RegisterGameServerInput as Schemas_RegisterGameServerInput,
  RegisterGameServerOutput as Schemas_RegisterGameServerOutput,
  RequestUploadCredentialsInput as Schemas_RequestUploadCredentialsInput,
  RequestUploadCredentialsOutput as Schemas_RequestUploadCredentialsOutput,
  ResolveAliasInput as Schemas_ResolveAliasInput,
  ResolveAliasOutput as Schemas_ResolveAliasOutput,
  ResumeGameServerGroupInput as Schemas_ResumeGameServerGroupInput,
  ResumeGameServerGroupOutput as Schemas_ResumeGameServerGroupOutput,
  SearchGameSessionsInput as Schemas_SearchGameSessionsInput,
  SearchGameSessionsOutput as Schemas_SearchGameSessionsOutput,
  StartFleetActionsInput as Schemas_StartFleetActionsInput,
  StartFleetActionsOutput as Schemas_StartFleetActionsOutput,
  StartGameSessionPlacementInput as Schemas_StartGameSessionPlacementInput,
  StartGameSessionPlacementOutput as Schemas_StartGameSessionPlacementOutput,
  StartMatchBackfillInput as Schemas_StartMatchBackfillInput,
  StartMatchBackfillOutput as Schemas_StartMatchBackfillOutput,
  StartMatchmakingInput as Schemas_StartMatchmakingInput,
  StartMatchmakingOutput as Schemas_StartMatchmakingOutput,
  StopFleetActionsInput as Schemas_StopFleetActionsInput,
  StopFleetActionsOutput as Schemas_StopFleetActionsOutput,
  StopGameSessionPlacementInput as Schemas_StopGameSessionPlacementInput,
  StopGameSessionPlacementOutput as Schemas_StopGameSessionPlacementOutput,
  StopMatchmakingInput as Schemas_StopMatchmakingInput,
  SuspendGameServerGroupInput as Schemas_SuspendGameServerGroupInput,
  SuspendGameServerGroupOutput as Schemas_SuspendGameServerGroupOutput,
  TaggingFailedException as Schemas_TaggingFailedException,
  TagResourceRequest as Schemas_TagResourceRequest,
  TerminalRoutingStrategyException as Schemas_TerminalRoutingStrategyException,
  TerminateGameSessionInput as Schemas_TerminateGameSessionInput,
  TerminateGameSessionOutput as Schemas_TerminateGameSessionOutput,
  UnauthorizedException as Schemas_UnauthorizedException,
  UnsupportedRegionException as Schemas_UnsupportedRegionException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateAliasInput as Schemas_UpdateAliasInput,
  UpdateAliasOutput as Schemas_UpdateAliasOutput,
  UpdateBuildInput as Schemas_UpdateBuildInput,
  UpdateBuildOutput as Schemas_UpdateBuildOutput,
  UpdateContainerFleetInput as Schemas_UpdateContainerFleetInput,
  UpdateContainerFleetOutput as Schemas_UpdateContainerFleetOutput,
  UpdateContainerGroupDefinitionInput as Schemas_UpdateContainerGroupDefinitionInput,
  UpdateContainerGroupDefinitionOutput as Schemas_UpdateContainerGroupDefinitionOutput,
  UpdateFleetAttributesInput as Schemas_UpdateFleetAttributesInput,
  UpdateFleetAttributesOutput as Schemas_UpdateFleetAttributesOutput,
  UpdateFleetCapacityInput as Schemas_UpdateFleetCapacityInput,
  UpdateFleetCapacityOutput as Schemas_UpdateFleetCapacityOutput,
  UpdateFleetPortSettingsInput as Schemas_UpdateFleetPortSettingsInput,
  UpdateFleetPortSettingsOutput as Schemas_UpdateFleetPortSettingsOutput,
  UpdateGameServerGroupInput as Schemas_UpdateGameServerGroupInput,
  UpdateGameServerGroupOutput as Schemas_UpdateGameServerGroupOutput,
  UpdateGameServerInput as Schemas_UpdateGameServerInput,
  UpdateGameServerOutput as Schemas_UpdateGameServerOutput,
  UpdateGameSessionInput as Schemas_UpdateGameSessionInput,
  UpdateGameSessionOutput as Schemas_UpdateGameSessionOutput,
  UpdateGameSessionQueueInput as Schemas_UpdateGameSessionQueueInput,
  UpdateGameSessionQueueOutput as Schemas_UpdateGameSessionQueueOutput,
  UpdateMatchmakingConfigurationInput as Schemas_UpdateMatchmakingConfigurationInput,
  UpdateMatchmakingConfigurationOutput as Schemas_UpdateMatchmakingConfigurationOutput,
  UpdateRuntimeConfigurationInput as Schemas_UpdateRuntimeConfigurationInput,
  UpdateRuntimeConfigurationOutput as Schemas_UpdateRuntimeConfigurationOutput,
  UpdateScriptInput as Schemas_UpdateScriptInput,
  UpdateScriptOutput as Schemas_UpdateScriptOutput,
  ValidateMatchmakingRuleSetInput as Schemas_ValidateMatchmakingRuleSetInput,
  ValidateMatchmakingRuleSetOutput as Schemas_ValidateMatchmakingRuleSetOutput,
} from "./schemas.js";

export const gameLiftService: AwsServiceDefinition = {
  service: "com.amazonaws.gamelift#GameLift",
  version: "2015-10-01",
  protocol: "awsJson1_1",
  signingName: "gamelift",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://gamelift.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://gamelift.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://gamelift.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://gamelift.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://gamelift.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://gamelift.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://gamelift-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://gamelift-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://gamelift-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://gamelift-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://gamelift-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://gamelift-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://gamelift.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://gamelift.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://gamelift.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://gamelift.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://gamelift.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://gamelift.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://gamelift-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://gamelift-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://gamelift-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://gamelift-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://gamelift-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://gamelift-fips.{region}.api.amazonwebservices.eu",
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

const gameLiftErrorInvalidRequestException = {
  name: "InvalidRequestException",
  retryable: null,
  schema: Schemas_InvalidRequestException,
};

const gameLiftErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: Schemas_NotFoundException,
};

const gameLiftErrorUnsupportedRegionException = {
  name: "UnsupportedRegionException",
  retryable: null,
  schema: Schemas_UnsupportedRegionException,
};

const gameLiftErrorInternalServiceException = {
  name: "InternalServiceException",
  retryable: null,
  schema: Schemas_InternalServiceException,
};

const gameLiftErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const gameLiftErrorOutOfCapacityException = {
  name: "OutOfCapacityException",
  retryable: null,
  schema: Schemas_OutOfCapacityException,
};

const gameLiftErrorUnauthorizedException = {
  name: "UnauthorizedException",
  retryable: null,
  schema: Schemas_UnauthorizedException,
};

const gameLiftErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const gameLiftErrorTaggingFailedException = {
  name: "TaggingFailedException",
  retryable: null,
  schema: Schemas_TaggingFailedException,
};

const gameLiftErrorNotReadyException = {
  name: "NotReadyException",
  retryable: null,
  schema: Schemas_NotReadyException,
};

const gameLiftErrorInvalidFleetStatusException = {
  name: "InvalidFleetStatusException",
  retryable: null,
  schema: Schemas_InvalidFleetStatusException,
};

const gameLiftErrorFleetCapacityExceededException = {
  name: "FleetCapacityExceededException",
  retryable: null,
  schema: Schemas_FleetCapacityExceededException,
};

const gameLiftErrorIdempotentParameterMismatchException = {
  name: "IdempotentParameterMismatchException",
  retryable: null,
  schema: Schemas_IdempotentParameterMismatchException,
};

const gameLiftErrorTerminalRoutingStrategyException = {
  name: "TerminalRoutingStrategyException",
  retryable: null,
  schema: Schemas_TerminalRoutingStrategyException,
};

const gameLiftErrorGameSessionFullException = {
  name: "GameSessionFullException",
  retryable: null,
  schema: Schemas_GameSessionFullException,
};

const gameLiftErrorInvalidGameSessionStatusException = {
  name: "InvalidGameSessionStatusException",
  retryable: null,
  schema: Schemas_InvalidGameSessionStatusException,
};

const acceptMatchOperation = () =>
  ({
    name: "AcceptMatch",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.AcceptMatch",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AcceptMatchInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AcceptMatchInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const claimGameServerOperation = () =>
  ({
    name: "ClaimGameServer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.ClaimGameServer",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ClaimGameServerInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ClaimGameServerInput,
    output: Schemas_ClaimGameServerOutput,
    errors: [
      gameLiftErrorConflictException,
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorOutOfCapacityException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const createAliasOperation = () =>
  ({
    name: "CreateAlias",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.CreateAlias",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateAliasInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateAliasInput,
    output: Schemas_CreateAliasOutput,
    errors: [
      gameLiftErrorConflictException,
      gameLiftErrorInvalidRequestException,
      gameLiftErrorLimitExceededException,
      gameLiftErrorTaggingFailedException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const createBuildOperation = () =>
  ({
    name: "CreateBuild",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.CreateBuild",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateBuildInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateBuildInput,
    output: Schemas_CreateBuildOutput,
    errors: [
      gameLiftErrorConflictException,
      gameLiftErrorInvalidRequestException,
      gameLiftErrorTaggingFailedException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const createContainerFleetOperation = () =>
  ({
    name: "CreateContainerFleet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.CreateContainerFleet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateContainerFleetInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateContainerFleetInput,
    output: Schemas_CreateContainerFleetOutput,
    errors: [
      gameLiftErrorConflictException,
      gameLiftErrorInvalidRequestException,
      gameLiftErrorLimitExceededException,
      gameLiftErrorTaggingFailedException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const createContainerGroupDefinitionOperation = () =>
  ({
    name: "CreateContainerGroupDefinition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.CreateContainerGroupDefinition",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateContainerGroupDefinitionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateContainerGroupDefinitionInput,
    output: Schemas_CreateContainerGroupDefinitionOutput,
    errors: [
      gameLiftErrorConflictException,
      gameLiftErrorInvalidRequestException,
      gameLiftErrorLimitExceededException,
      gameLiftErrorTaggingFailedException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const createFleetOperation = () =>
  ({
    name: "CreateFleet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.CreateFleet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateFleetInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateFleetInput,
    output: Schemas_CreateFleetOutput,
    errors: [
      gameLiftErrorConflictException,
      gameLiftErrorInvalidRequestException,
      gameLiftErrorLimitExceededException,
      gameLiftErrorNotFoundException,
      gameLiftErrorNotReadyException,
      gameLiftErrorTaggingFailedException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const createFleetLocationsOperation = () =>
  ({
    name: "CreateFleetLocations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.CreateFleetLocations",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateFleetLocationsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateFleetLocationsInput,
    output: Schemas_CreateFleetLocationsOutput,
    errors: [
      gameLiftErrorConflictException,
      gameLiftErrorInvalidFleetStatusException,
      gameLiftErrorInvalidRequestException,
      gameLiftErrorLimitExceededException,
      gameLiftErrorNotFoundException,
      gameLiftErrorNotReadyException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const createGameServerGroupOperation = () =>
  ({
    name: "CreateGameServerGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.CreateGameServerGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateGameServerGroupInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateGameServerGroupInput,
    output: Schemas_CreateGameServerGroupOutput,
    errors: [
      gameLiftErrorConflictException,
      gameLiftErrorInvalidRequestException,
      gameLiftErrorLimitExceededException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const createGameSessionOperation = () =>
  ({
    name: "CreateGameSession",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.CreateGameSession",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateGameSessionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateGameSessionInput,
    output: Schemas_CreateGameSessionOutput,
    errors: [
      gameLiftErrorConflictException,
      gameLiftErrorFleetCapacityExceededException,
      gameLiftErrorIdempotentParameterMismatchException,
      gameLiftErrorInvalidFleetStatusException,
      gameLiftErrorInvalidRequestException,
      gameLiftErrorLimitExceededException,
      gameLiftErrorNotFoundException,
      gameLiftErrorTerminalRoutingStrategyException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const createGameSessionQueueOperation = () =>
  ({
    name: "CreateGameSessionQueue",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.CreateGameSessionQueue",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateGameSessionQueueInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateGameSessionQueueInput,
    output: Schemas_CreateGameSessionQueueOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorLimitExceededException,
      gameLiftErrorNotFoundException,
      gameLiftErrorTaggingFailedException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const createLocationOperation = () =>
  ({
    name: "CreateLocation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.CreateLocation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateLocationInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateLocationInput,
    output: Schemas_CreateLocationOutput,
    errors: [
      gameLiftErrorConflictException,
      gameLiftErrorInvalidRequestException,
      gameLiftErrorLimitExceededException,
      gameLiftErrorTaggingFailedException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const createMatchmakingConfigurationOperation = () =>
  ({
    name: "CreateMatchmakingConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.CreateMatchmakingConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateMatchmakingConfigurationInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateMatchmakingConfigurationInput,
    output: Schemas_CreateMatchmakingConfigurationOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorLimitExceededException,
      gameLiftErrorNotFoundException,
      gameLiftErrorTaggingFailedException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const createMatchmakingRuleSetOperation = () =>
  ({
    name: "CreateMatchmakingRuleSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.CreateMatchmakingRuleSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateMatchmakingRuleSetInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateMatchmakingRuleSetInput,
    output: Schemas_CreateMatchmakingRuleSetOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorLimitExceededException,
      gameLiftErrorTaggingFailedException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const createPlayerSessionOperation = () =>
  ({
    name: "CreatePlayerSession",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.CreatePlayerSession",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreatePlayerSessionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreatePlayerSessionInput,
    output: Schemas_CreatePlayerSessionOutput,
    errors: [
      gameLiftErrorGameSessionFullException,
      gameLiftErrorInvalidGameSessionStatusException,
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorTerminalRoutingStrategyException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const createPlayerSessionsOperation = () =>
  ({
    name: "CreatePlayerSessions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.CreatePlayerSessions",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreatePlayerSessionsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreatePlayerSessionsInput,
    output: Schemas_CreatePlayerSessionsOutput,
    errors: [
      gameLiftErrorGameSessionFullException,
      gameLiftErrorInvalidGameSessionStatusException,
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorTerminalRoutingStrategyException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const createScriptOperation = () =>
  ({
    name: "CreateScript",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.CreateScript",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateScriptInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateScriptInput,
    output: Schemas_CreateScriptOutput,
    errors: [
      gameLiftErrorConflictException,
      gameLiftErrorInvalidRequestException,
      gameLiftErrorTaggingFailedException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const createVpcPeeringAuthorizationOperation = () =>
  ({
    name: "CreateVpcPeeringAuthorization",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.CreateVpcPeeringAuthorization",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateVpcPeeringAuthorizationInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateVpcPeeringAuthorizationInput,
    output: Schemas_CreateVpcPeeringAuthorizationOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const createVpcPeeringConnectionOperation = () =>
  ({
    name: "CreateVpcPeeringConnection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.CreateVpcPeeringConnection",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateVpcPeeringConnectionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateVpcPeeringConnectionInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const deleteAliasOperation = () =>
  ({
    name: "DeleteAlias",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.DeleteAlias",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteAliasInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteAliasInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorTaggingFailedException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const deleteBuildOperation = () =>
  ({
    name: "DeleteBuild",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.DeleteBuild",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteBuildInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteBuildInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorTaggingFailedException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const deleteContainerFleetOperation = () =>
  ({
    name: "DeleteContainerFleet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.DeleteContainerFleet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteContainerFleetInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteContainerFleetInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorTaggingFailedException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const deleteContainerGroupDefinitionOperation = () =>
  ({
    name: "DeleteContainerGroupDefinition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.DeleteContainerGroupDefinition",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteContainerGroupDefinitionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteContainerGroupDefinitionInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorTaggingFailedException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const deleteFleetOperation = () =>
  ({
    name: "DeleteFleet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.DeleteFleet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteFleetInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteFleetInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      gameLiftErrorInvalidFleetStatusException,
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorTaggingFailedException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const deleteFleetLocationsOperation = () =>
  ({
    name: "DeleteFleetLocations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.DeleteFleetLocations",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteFleetLocationsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteFleetLocationsInput,
    output: Schemas_DeleteFleetLocationsOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const deleteGameServerGroupOperation = () =>
  ({
    name: "DeleteGameServerGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.DeleteGameServerGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteGameServerGroupInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteGameServerGroupInput,
    output: Schemas_DeleteGameServerGroupOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const deleteGameSessionQueueOperation = () =>
  ({
    name: "DeleteGameSessionQueue",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.DeleteGameSessionQueue",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteGameSessionQueueInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteGameSessionQueueInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorTaggingFailedException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const deleteLocationOperation = () =>
  ({
    name: "DeleteLocation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.DeleteLocation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteLocationInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteLocationInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const deleteMatchmakingConfigurationOperation = () =>
  ({
    name: "DeleteMatchmakingConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.DeleteMatchmakingConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteMatchmakingConfigurationInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteMatchmakingConfigurationInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorTaggingFailedException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const deleteMatchmakingRuleSetOperation = () =>
  ({
    name: "DeleteMatchmakingRuleSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.DeleteMatchmakingRuleSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteMatchmakingRuleSetInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteMatchmakingRuleSetInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorTaggingFailedException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const deleteScalingPolicyOperation = () =>
  ({
    name: "DeleteScalingPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.DeleteScalingPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteScalingPolicyInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteScalingPolicyInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const deleteScriptOperation = () =>
  ({
    name: "DeleteScript",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.DeleteScript",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteScriptInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteScriptInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorTaggingFailedException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const deleteVpcPeeringAuthorizationOperation = () =>
  ({
    name: "DeleteVpcPeeringAuthorization",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.DeleteVpcPeeringAuthorization",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteVpcPeeringAuthorizationInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteVpcPeeringAuthorizationInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const deleteVpcPeeringConnectionOperation = () =>
  ({
    name: "DeleteVpcPeeringConnection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.DeleteVpcPeeringConnection",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteVpcPeeringConnectionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteVpcPeeringConnectionInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const deregisterComputeOperation = () =>
  ({
    name: "DeregisterCompute",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.DeregisterCompute",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeregisterComputeInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeregisterComputeInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const deregisterGameServerOperation = () =>
  ({
    name: "DeregisterGameServer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.DeregisterGameServer",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeregisterGameServerInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeregisterGameServerInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const describeAliasOperation = () =>
  ({
    name: "DescribeAlias",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.DescribeAlias",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeAliasInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeAliasInput,
    output: Schemas_DescribeAliasOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const describeBuildOperation = () =>
  ({
    name: "DescribeBuild",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.DescribeBuild",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeBuildInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeBuildInput,
    output: Schemas_DescribeBuildOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const describeComputeOperation = () =>
  ({
    name: "DescribeCompute",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.DescribeCompute",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeComputeInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeComputeInput,
    output: Schemas_DescribeComputeOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const describeContainerFleetOperation = () =>
  ({
    name: "DescribeContainerFleet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.DescribeContainerFleet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeContainerFleetInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeContainerFleetInput,
    output: Schemas_DescribeContainerFleetOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const describeContainerGroupDefinitionOperation = () =>
  ({
    name: "DescribeContainerGroupDefinition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.DescribeContainerGroupDefinition",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeContainerGroupDefinitionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeContainerGroupDefinitionInput,
    output: Schemas_DescribeContainerGroupDefinitionOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const describeContainerGroupPortMappingsOperation = () =>
  ({
    name: "DescribeContainerGroupPortMappings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.DescribeContainerGroupPortMappings",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeContainerGroupPortMappingsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeContainerGroupPortMappingsInput,
    output: Schemas_DescribeContainerGroupPortMappingsOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorLimitExceededException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const describeEC2InstanceLimitsOperation = () =>
  ({
    name: "DescribeEC2InstanceLimits",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.DescribeEC2InstanceLimits",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeEC2InstanceLimitsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeEC2InstanceLimitsInput,
    output: Schemas_DescribeEC2InstanceLimitsOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const describeFleetAttributesOperation = () =>
  ({
    name: "DescribeFleetAttributes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.DescribeFleetAttributes",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeFleetAttributesInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeFleetAttributesInput,
    output: Schemas_DescribeFleetAttributesOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const describeFleetCapacityOperation = () =>
  ({
    name: "DescribeFleetCapacity",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.DescribeFleetCapacity",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeFleetCapacityInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeFleetCapacityInput,
    output: Schemas_DescribeFleetCapacityOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const describeFleetDeploymentOperation = () =>
  ({
    name: "DescribeFleetDeployment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.DescribeFleetDeployment",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeFleetDeploymentInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeFleetDeploymentInput,
    output: Schemas_DescribeFleetDeploymentOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const describeFleetEventsOperation = () =>
  ({
    name: "DescribeFleetEvents",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.DescribeFleetEvents",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeFleetEventsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeFleetEventsInput,
    output: Schemas_DescribeFleetEventsOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const describeFleetLocationAttributesOperation = () =>
  ({
    name: "DescribeFleetLocationAttributes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.DescribeFleetLocationAttributes",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeFleetLocationAttributesInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeFleetLocationAttributesInput,
    output: Schemas_DescribeFleetLocationAttributesOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const describeFleetLocationCapacityOperation = () =>
  ({
    name: "DescribeFleetLocationCapacity",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.DescribeFleetLocationCapacity",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeFleetLocationCapacityInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeFleetLocationCapacityInput,
    output: Schemas_DescribeFleetLocationCapacityOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const describeFleetLocationUtilizationOperation = () =>
  ({
    name: "DescribeFleetLocationUtilization",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.DescribeFleetLocationUtilization",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeFleetLocationUtilizationInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeFleetLocationUtilizationInput,
    output: Schemas_DescribeFleetLocationUtilizationOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const describeFleetPortSettingsOperation = () =>
  ({
    name: "DescribeFleetPortSettings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.DescribeFleetPortSettings",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeFleetPortSettingsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeFleetPortSettingsInput,
    output: Schemas_DescribeFleetPortSettingsOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const describeFleetUtilizationOperation = () =>
  ({
    name: "DescribeFleetUtilization",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.DescribeFleetUtilization",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeFleetUtilizationInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeFleetUtilizationInput,
    output: Schemas_DescribeFleetUtilizationOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const describeGameServerOperation = () =>
  ({
    name: "DescribeGameServer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.DescribeGameServer",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeGameServerInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeGameServerInput,
    output: Schemas_DescribeGameServerOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const describeGameServerGroupOperation = () =>
  ({
    name: "DescribeGameServerGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.DescribeGameServerGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeGameServerGroupInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeGameServerGroupInput,
    output: Schemas_DescribeGameServerGroupOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const describeGameServerInstancesOperation = () =>
  ({
    name: "DescribeGameServerInstances",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.DescribeGameServerInstances",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeGameServerInstancesInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeGameServerInstancesInput,
    output: Schemas_DescribeGameServerInstancesOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const describeGameSessionDetailsOperation = () =>
  ({
    name: "DescribeGameSessionDetails",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.DescribeGameSessionDetails",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeGameSessionDetailsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeGameSessionDetailsInput,
    output: Schemas_DescribeGameSessionDetailsOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorTerminalRoutingStrategyException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const describeGameSessionPlacementOperation = () =>
  ({
    name: "DescribeGameSessionPlacement",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.DescribeGameSessionPlacement",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeGameSessionPlacementInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeGameSessionPlacementInput,
    output: Schemas_DescribeGameSessionPlacementOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const describeGameSessionQueuesOperation = () =>
  ({
    name: "DescribeGameSessionQueues",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.DescribeGameSessionQueues",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeGameSessionQueuesInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeGameSessionQueuesInput,
    output: Schemas_DescribeGameSessionQueuesOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const describeGameSessionsOperation = () =>
  ({
    name: "DescribeGameSessions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.DescribeGameSessions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeGameSessionsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeGameSessionsInput,
    output: Schemas_DescribeGameSessionsOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorTerminalRoutingStrategyException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const describeInstancesOperation = () =>
  ({
    name: "DescribeInstances",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.DescribeInstances",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeInstancesInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeInstancesInput,
    output: Schemas_DescribeInstancesOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const describeMatchmakingOperation = () =>
  ({
    name: "DescribeMatchmaking",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.DescribeMatchmaking",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeMatchmakingInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeMatchmakingInput,
    output: Schemas_DescribeMatchmakingOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const describeMatchmakingConfigurationsOperation = () =>
  ({
    name: "DescribeMatchmakingConfigurations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.DescribeMatchmakingConfigurations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeMatchmakingConfigurationsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeMatchmakingConfigurationsInput,
    output: Schemas_DescribeMatchmakingConfigurationsOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const describeMatchmakingRuleSetsOperation = () =>
  ({
    name: "DescribeMatchmakingRuleSets",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.DescribeMatchmakingRuleSets",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeMatchmakingRuleSetsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeMatchmakingRuleSetsInput,
    output: Schemas_DescribeMatchmakingRuleSetsOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const describePlayerSessionsOperation = () =>
  ({
    name: "DescribePlayerSessions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.DescribePlayerSessions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribePlayerSessionsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribePlayerSessionsInput,
    output: Schemas_DescribePlayerSessionsOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const describeRuntimeConfigurationOperation = () =>
  ({
    name: "DescribeRuntimeConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.DescribeRuntimeConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeRuntimeConfigurationInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeRuntimeConfigurationInput,
    output: Schemas_DescribeRuntimeConfigurationOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const describeScalingPoliciesOperation = () =>
  ({
    name: "DescribeScalingPolicies",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.DescribeScalingPolicies",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeScalingPoliciesInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeScalingPoliciesInput,
    output: Schemas_DescribeScalingPoliciesOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const describeScriptOperation = () =>
  ({
    name: "DescribeScript",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.DescribeScript",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeScriptInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeScriptInput,
    output: Schemas_DescribeScriptOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const describeVpcPeeringAuthorizationsOperation = () =>
  ({
    name: "DescribeVpcPeeringAuthorizations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.DescribeVpcPeeringAuthorizations",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeVpcPeeringAuthorizationsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeVpcPeeringAuthorizationsInput,
    output: Schemas_DescribeVpcPeeringAuthorizationsOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const describeVpcPeeringConnectionsOperation = () =>
  ({
    name: "DescribeVpcPeeringConnections",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.DescribeVpcPeeringConnections",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeVpcPeeringConnectionsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeVpcPeeringConnectionsInput,
    output: Schemas_DescribeVpcPeeringConnectionsOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const getComputeAccessOperation = () =>
  ({
    name: "GetComputeAccess",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.GetComputeAccess",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetComputeAccessInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetComputeAccessInput,
    output: Schemas_GetComputeAccessOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const getComputeAuthTokenOperation = () =>
  ({
    name: "GetComputeAuthToken",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.GetComputeAuthToken",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetComputeAuthTokenInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetComputeAuthTokenInput,
    output: Schemas_GetComputeAuthTokenOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const getGameSessionLogUrlOperation = () =>
  ({
    name: "GetGameSessionLogUrl",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.GetGameSessionLogUrl",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetGameSessionLogUrlInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetGameSessionLogUrlInput,
    output: Schemas_GetGameSessionLogUrlOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const getInstanceAccessOperation = () =>
  ({
    name: "GetInstanceAccess",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.GetInstanceAccess",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetInstanceAccessInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetInstanceAccessInput,
    output: Schemas_GetInstanceAccessOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const getPlayerConnectionDetailsOperation = () =>
  ({
    name: "GetPlayerConnectionDetails",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.GetPlayerConnectionDetails",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetPlayerConnectionDetailsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetPlayerConnectionDetailsInput,
    output: Schemas_GetPlayerConnectionDetailsOutput,
    errors: [
      gameLiftErrorInvalidGameSessionStatusException,
      gameLiftErrorInvalidRequestException,
      gameLiftErrorLimitExceededException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const listAliasesOperation = () =>
  ({
    name: "ListAliases",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.ListAliases",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListAliasesInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListAliasesInput,
    output: Schemas_ListAliasesOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const listBuildsOperation = () =>
  ({
    name: "ListBuilds",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.ListBuilds",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListBuildsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListBuildsInput,
    output: Schemas_ListBuildsOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const listComputeOperation = () =>
  ({
    name: "ListCompute",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.ListCompute",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListComputeInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListComputeInput,
    output: Schemas_ListComputeOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const listContainerFleetsOperation = () =>
  ({
    name: "ListContainerFleets",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.ListContainerFleets",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListContainerFleetsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListContainerFleetsInput,
    output: Schemas_ListContainerFleetsOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const listContainerGroupDefinitionVersionsOperation = () =>
  ({
    name: "ListContainerGroupDefinitionVersions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.ListContainerGroupDefinitionVersions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListContainerGroupDefinitionVersionsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListContainerGroupDefinitionVersionsInput,
    output: Schemas_ListContainerGroupDefinitionVersionsOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const listContainerGroupDefinitionsOperation = () =>
  ({
    name: "ListContainerGroupDefinitions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.ListContainerGroupDefinitions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListContainerGroupDefinitionsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListContainerGroupDefinitionsInput,
    output: Schemas_ListContainerGroupDefinitionsOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const listFleetDeploymentsOperation = () =>
  ({
    name: "ListFleetDeployments",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.ListFleetDeployments",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListFleetDeploymentsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListFleetDeploymentsInput,
    output: Schemas_ListFleetDeploymentsOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const listFleetsOperation = () =>
  ({
    name: "ListFleets",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.ListFleets",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListFleetsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListFleetsInput,
    output: Schemas_ListFleetsOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const listGameServerGroupsOperation = () =>
  ({
    name: "ListGameServerGroups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.ListGameServerGroups",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListGameServerGroupsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListGameServerGroupsInput,
    output: Schemas_ListGameServerGroupsOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const listGameServersOperation = () =>
  ({
    name: "ListGameServers",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.ListGameServers",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListGameServersInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListGameServersInput,
    output: Schemas_ListGameServersOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const listLocationsOperation = () =>
  ({
    name: "ListLocations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.ListLocations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListLocationsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListLocationsInput,
    output: Schemas_ListLocationsOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const listScriptsOperation = () =>
  ({
    name: "ListScripts",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.ListScripts",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListScriptsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListScriptsInput,
    output: Schemas_ListScriptsOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.ListTagsForResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListTagsForResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponse,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorTaggingFailedException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const putScalingPolicyOperation = () =>
  ({
    name: "PutScalingPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.PutScalingPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PutScalingPolicyInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PutScalingPolicyInput,
    output: Schemas_PutScalingPolicyOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const registerComputeOperation = () =>
  ({
    name: "RegisterCompute",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.RegisterCompute",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_RegisterComputeInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_RegisterComputeInput,
    output: Schemas_RegisterComputeOutput,
    errors: [
      gameLiftErrorConflictException,
      gameLiftErrorInvalidRequestException,
      gameLiftErrorLimitExceededException,
      gameLiftErrorNotReadyException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const registerGameServerOperation = () =>
  ({
    name: "RegisterGameServer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.RegisterGameServer",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_RegisterGameServerInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_RegisterGameServerInput,
    output: Schemas_RegisterGameServerOutput,
    errors: [
      gameLiftErrorConflictException,
      gameLiftErrorInvalidRequestException,
      gameLiftErrorLimitExceededException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const requestUploadCredentialsOperation = () =>
  ({
    name: "RequestUploadCredentials",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.RequestUploadCredentials",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_RequestUploadCredentialsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_RequestUploadCredentialsInput,
    output: Schemas_RequestUploadCredentialsOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const resolveAliasOperation = () =>
  ({
    name: "ResolveAlias",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.ResolveAlias",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ResolveAliasInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ResolveAliasInput,
    output: Schemas_ResolveAliasOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorTerminalRoutingStrategyException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const resumeGameServerGroupOperation = () =>
  ({
    name: "ResumeGameServerGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.ResumeGameServerGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ResumeGameServerGroupInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ResumeGameServerGroupInput,
    output: Schemas_ResumeGameServerGroupOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const searchGameSessionsOperation = () =>
  ({
    name: "SearchGameSessions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.SearchGameSessions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_SearchGameSessionsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_SearchGameSessionsInput,
    output: Schemas_SearchGameSessionsOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorTerminalRoutingStrategyException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const startFleetActionsOperation = () =>
  ({
    name: "StartFleetActions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.StartFleetActions",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartFleetActionsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartFleetActionsInput,
    output: Schemas_StartFleetActionsOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const startGameSessionPlacementOperation = () =>
  ({
    name: "StartGameSessionPlacement",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.StartGameSessionPlacement",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartGameSessionPlacementInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartGameSessionPlacementInput,
    output: Schemas_StartGameSessionPlacementOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const startMatchBackfillOperation = () =>
  ({
    name: "StartMatchBackfill",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.StartMatchBackfill",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartMatchBackfillInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartMatchBackfillInput,
    output: Schemas_StartMatchBackfillOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const startMatchmakingOperation = () =>
  ({
    name: "StartMatchmaking",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.StartMatchmaking",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartMatchmakingInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartMatchmakingInput,
    output: Schemas_StartMatchmakingOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const stopFleetActionsOperation = () =>
  ({
    name: "StopFleetActions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.StopFleetActions",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StopFleetActionsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StopFleetActionsInput,
    output: Schemas_StopFleetActionsOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const stopGameSessionPlacementOperation = () =>
  ({
    name: "StopGameSessionPlacement",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.StopGameSessionPlacement",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StopGameSessionPlacementInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StopGameSessionPlacementInput,
    output: Schemas_StopGameSessionPlacementOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const stopMatchmakingOperation = () =>
  ({
    name: "StopMatchmaking",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.StopMatchmaking",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StopMatchmakingInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StopMatchmakingInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const suspendGameServerGroupOperation = () =>
  ({
    name: "SuspendGameServerGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.SuspendGameServerGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_SuspendGameServerGroupInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_SuspendGameServerGroupInput,
    output: Schemas_SuspendGameServerGroupOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.TagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_TagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_TagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorTaggingFailedException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const terminateGameSessionOperation = () =>
  ({
    name: "TerminateGameSession",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.TerminateGameSession",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_TerminateGameSessionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_TerminateGameSessionInput,
    output: Schemas_TerminateGameSessionOutput,
    errors: [
      gameLiftErrorInvalidGameSessionStatusException,
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorNotReadyException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.UntagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UntagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorTaggingFailedException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const updateAliasOperation = () =>
  ({
    name: "UpdateAlias",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.UpdateAlias",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateAliasInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateAliasInput,
    output: Schemas_UpdateAliasOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const updateBuildOperation = () =>
  ({
    name: "UpdateBuild",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.UpdateBuild",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateBuildInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateBuildInput,
    output: Schemas_UpdateBuildOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const updateContainerFleetOperation = () =>
  ({
    name: "UpdateContainerFleet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.UpdateContainerFleet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateContainerFleetInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateContainerFleetInput,
    output: Schemas_UpdateContainerFleetOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorLimitExceededException,
      gameLiftErrorNotFoundException,
      gameLiftErrorNotReadyException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const updateContainerGroupDefinitionOperation = () =>
  ({
    name: "UpdateContainerGroupDefinition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.UpdateContainerGroupDefinition",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateContainerGroupDefinitionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateContainerGroupDefinitionInput,
    output: Schemas_UpdateContainerGroupDefinitionOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorLimitExceededException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const updateFleetAttributesOperation = () =>
  ({
    name: "UpdateFleetAttributes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.UpdateFleetAttributes",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateFleetAttributesInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateFleetAttributesInput,
    output: Schemas_UpdateFleetAttributesOutput,
    errors: [
      gameLiftErrorConflictException,
      gameLiftErrorInvalidFleetStatusException,
      gameLiftErrorInvalidRequestException,
      gameLiftErrorLimitExceededException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const updateFleetCapacityOperation = () =>
  ({
    name: "UpdateFleetCapacity",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.UpdateFleetCapacity",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateFleetCapacityInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateFleetCapacityInput,
    output: Schemas_UpdateFleetCapacityOutput,
    errors: [
      gameLiftErrorConflictException,
      gameLiftErrorInvalidFleetStatusException,
      gameLiftErrorInvalidRequestException,
      gameLiftErrorLimitExceededException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const updateFleetPortSettingsOperation = () =>
  ({
    name: "UpdateFleetPortSettings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.UpdateFleetPortSettings",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateFleetPortSettingsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateFleetPortSettingsInput,
    output: Schemas_UpdateFleetPortSettingsOutput,
    errors: [
      gameLiftErrorConflictException,
      gameLiftErrorInvalidFleetStatusException,
      gameLiftErrorInvalidRequestException,
      gameLiftErrorLimitExceededException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const updateGameServerOperation = () =>
  ({
    name: "UpdateGameServer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.UpdateGameServer",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateGameServerInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateGameServerInput,
    output: Schemas_UpdateGameServerOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const updateGameServerGroupOperation = () =>
  ({
    name: "UpdateGameServerGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.UpdateGameServerGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateGameServerGroupInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateGameServerGroupInput,
    output: Schemas_UpdateGameServerGroupOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const updateGameSessionOperation = () =>
  ({
    name: "UpdateGameSession",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.UpdateGameSession",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateGameSessionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateGameSessionInput,
    output: Schemas_UpdateGameSessionOutput,
    errors: [
      gameLiftErrorConflictException,
      gameLiftErrorInvalidGameSessionStatusException,
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorNotReadyException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const updateGameSessionQueueOperation = () =>
  ({
    name: "UpdateGameSessionQueue",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.UpdateGameSessionQueue",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateGameSessionQueueInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateGameSessionQueueInput,
    output: Schemas_UpdateGameSessionQueueOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const updateMatchmakingConfigurationOperation = () =>
  ({
    name: "UpdateMatchmakingConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.UpdateMatchmakingConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateMatchmakingConfigurationInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateMatchmakingConfigurationInput,
    output: Schemas_UpdateMatchmakingConfigurationOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const updateRuntimeConfigurationOperation = () =>
  ({
    name: "UpdateRuntimeConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.UpdateRuntimeConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateRuntimeConfigurationInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateRuntimeConfigurationInput,
    output: Schemas_UpdateRuntimeConfigurationOutput,
    errors: [
      gameLiftErrorInvalidFleetStatusException,
      gameLiftErrorInvalidRequestException,
      gameLiftErrorLimitExceededException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const updateScriptOperation = () =>
  ({
    name: "UpdateScript",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.UpdateScript",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateScriptInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateScriptInput,
    output: Schemas_UpdateScriptOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorNotFoundException,
      gameLiftErrorUnauthorizedException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

const validateMatchmakingRuleSetOperation = () =>
  ({
    name: "ValidateMatchmakingRuleSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GameLift.ValidateMatchmakingRuleSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ValidateMatchmakingRuleSetInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ValidateMatchmakingRuleSetInput,
    output: Schemas_ValidateMatchmakingRuleSetOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

/** This API works with the following fleet types: EC2, Anywhere, Container Success means AWS accepted the request. */
export const makeAcceptMatch = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(acceptMatchOperation()),
  );

/** This API works with the following fleet types: EC2 (FleetIQ) */
export const makeClaimGameServer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(claimGameServerOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeCreateAlias = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(createAliasOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere */
export const makeCreateBuild = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(createBuildOperation()),
  );

/** This API works with the following fleet types: Container */
export const makeCreateContainerFleet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(createContainerFleetOperation()),
  );

/** This API works with the following fleet types: Container */
export const makeCreateContainerGroupDefinition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(
      createContainerGroupDefinitionOperation(),
    ),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeCreateFleet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(createFleetOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeCreateFleetLocations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(createFleetLocationsOperation()),
  );

/** This API works with the following fleet types: EC2 (FleetIQ) */
export const makeCreateGameServerGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(createGameServerGroupOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeCreateGameSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(createGameSessionOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeCreateGameSessionQueue = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(createGameSessionQueueOperation()),
  );

/** This API works with the following fleet types: Anywhere */
export const makeCreateLocation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(createLocationOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeCreateMatchmakingConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(
      createMatchmakingConfigurationOperation(),
    ),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeCreateMatchmakingRuleSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(createMatchmakingRuleSetOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeCreatePlayerSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(createPlayerSessionOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeCreatePlayerSessions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(createPlayerSessionsOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere */
export const makeCreateScript = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(createScriptOperation()),
  );

/** This API works with the following fleet types: EC2 */
export const makeCreateVpcPeeringAuthorization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(
      createVpcPeeringAuthorizationOperation(),
    ),
  );

/** This API works with the following fleet types: EC2 Success means AWS accepted the request. */
export const makeCreateVpcPeeringConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(createVpcPeeringConnectionOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container Success means AWS accepted the request. */
export const makeDeleteAlias = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(deleteAliasOperation()),
  );

/** This API works with the following fleet types: EC2 Success means AWS accepted the request. */
export const makeDeleteBuild = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(deleteBuildOperation()),
  );

/** This API works with the following fleet types: Container Success means AWS accepted the request. */
export const makeDeleteContainerFleet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(deleteContainerFleetOperation()),
  );

/** This API works with the following fleet types: Container Success means AWS accepted the request. */
export const makeDeleteContainerGroupDefinition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(
      deleteContainerGroupDefinitionOperation(),
    ),
  );

/** This API works with the following fleet types: EC2, Anywhere Success means AWS accepted the request. */
export const makeDeleteFleet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(deleteFleetOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeDeleteFleetLocations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(deleteFleetLocationsOperation()),
  );

/** This API works with the following fleet types: EC2 (FleetIQ) */
export const makeDeleteGameServerGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(deleteGameServerGroupOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container Success means AWS accepted the request. */
export const makeDeleteGameSessionQueue = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(deleteGameSessionQueueOperation()),
  );

/** This API works with the following fleet types: Anywhere Success means AWS accepted the request. */
export const makeDeleteLocation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(deleteLocationOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container Success means AWS accepted the request. */
export const makeDeleteMatchmakingConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(
      deleteMatchmakingConfigurationOperation(),
    ),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container Success means AWS accepted the request. */
export const makeDeleteMatchmakingRuleSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(deleteMatchmakingRuleSetOperation()),
  );

/** This API works with the following fleet types: EC2, Container Success means AWS accepted the request. */
export const makeDeleteScalingPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(deleteScalingPolicyOperation()),
  );

/** This API works with the following fleet types: EC2 Success means AWS accepted the request. */
export const makeDeleteScript = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(deleteScriptOperation()),
  );

/** This API works with the following fleet types: EC2 Success means AWS accepted the request. */
export const makeDeleteVpcPeeringAuthorization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(
      deleteVpcPeeringAuthorizationOperation(),
    ),
  );

/** This API works with the following fleet types: EC2 Success means AWS accepted the request. */
export const makeDeleteVpcPeeringConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(deleteVpcPeeringConnectionOperation()),
  );

/** This API works with the following fleet types: Anywhere Success means AWS accepted the request. */
export const makeDeregisterCompute = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(deregisterComputeOperation()),
  );

/** This API works with the following fleet types: EC2 (FleetIQ) Success means AWS accepted the request. */
export const makeDeregisterGameServer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(deregisterGameServerOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeDescribeAlias = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(describeAliasOperation()),
  );

/** This API works with the following fleet types: EC2 */
export const makeDescribeBuild = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(describeBuildOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeDescribeCompute = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(describeComputeOperation()),
  );

/** This API works with the following fleet types: Container */
export const makeDescribeContainerFleet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(describeContainerFleetOperation()),
  );

/** This API works with the following fleet types: Container */
export const makeDescribeContainerGroupDefinition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(
      describeContainerGroupDefinitionOperation(),
    ),
  );

/** This API works with the following fleet types: Container */
export const makeDescribeContainerGroupPortMappings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(
      describeContainerGroupPortMappingsOperation(),
    ),
  );

/** This API works with the following fleet types: EC2 */
export const makeDescribeEC2InstanceLimits = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(describeEC2InstanceLimitsOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere This call returns one page. Use describeFleetAttributesPages to read subsequent pages. */
export const makeDescribeFleetAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(describeFleetAttributesOperation()),
  );

/** This API works with the following fleet types: EC2, Container This call returns one page. Use describeFleetCapacityPages to read subsequent pages. */
export const makeDescribeFleetCapacity = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(describeFleetCapacityOperation()),
  );

/** This API works with the following fleet types: Container */
export const makeDescribeFleetDeployment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(describeFleetDeploymentOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container This call returns one page. Use describeFleetEventsPages to read subsequent pages. */
export const makeDescribeFleetEvents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(describeFleetEventsOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container This call returns one page. Use describeFleetLocationAttributesPages to read subsequent pages. */
export const makeDescribeFleetLocationAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(
      describeFleetLocationAttributesOperation(),
    ),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeDescribeFleetLocationCapacity = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(
      describeFleetLocationCapacityOperation(),
    ),
  );

/** This API works with the following fleet types: EC2, Anywhere */
export const makeDescribeFleetLocationUtilization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(
      describeFleetLocationUtilizationOperation(),
    ),
  );

/** This API works with the following fleet types: EC2 */
export const makeDescribeFleetPortSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(describeFleetPortSettingsOperation()),
  );

/** This API works with the following fleet types: EC2 This call returns one page. Use describeFleetUtilizationPages to read subsequent pages. */
export const makeDescribeFleetUtilization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(describeFleetUtilizationOperation()),
  );

/** This API works with the following fleet types: EC2 (FleetIQ) */
export const makeDescribeGameServer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(describeGameServerOperation()),
  );

/** This API works with the following fleet types: EC2 (FleetIQ) */
export const makeDescribeGameServerGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(describeGameServerGroupOperation()),
  );

/** This API works with the following fleet types: EC2 (FleetIQ) This call returns one page. Use describeGameServerInstancesPages to read subsequent pages. */
export const makeDescribeGameServerInstances = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(describeGameServerInstancesOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container This call returns one page. Use describeGameSessionDetailsPages to read subsequent pages. */
export const makeDescribeGameSessionDetails = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(describeGameSessionDetailsOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeDescribeGameSessionPlacement = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(describeGameSessionPlacementOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container This call returns one page. Use describeGameSessionQueuesPages to read subsequent pages. */
export const makeDescribeGameSessionQueues = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(describeGameSessionQueuesOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container This call returns one page. Use describeGameSessionsPages to read subsequent pages. */
export const makeDescribeGameSessions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(describeGameSessionsOperation()),
  );

/** This API works with the following fleet types: EC2, Container This call returns one page. Use describeInstancesPages to read subsequent pages. */
export const makeDescribeInstances = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(describeInstancesOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeDescribeMatchmaking = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(describeMatchmakingOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container This call returns one page. Use describeMatchmakingConfigurationsPages to read subsequent pages. */
export const makeDescribeMatchmakingConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(
      describeMatchmakingConfigurationsOperation(),
    ),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container This call returns one page. Use describeMatchmakingRuleSetsPages to read subsequent pages. */
export const makeDescribeMatchmakingRuleSets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(describeMatchmakingRuleSetsOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container This call returns one page. Use describePlayerSessionsPages to read subsequent pages. */
export const makeDescribePlayerSessions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(describePlayerSessionsOperation()),
  );

/** This API works with the following fleet types: EC2 */
export const makeDescribeRuntimeConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(describeRuntimeConfigurationOperation()),
  );

/** This API works with the following fleet types: EC2, Container This call returns one page. Use describeScalingPoliciesPages to read subsequent pages. */
export const makeDescribeScalingPolicies = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(describeScalingPoliciesOperation()),
  );

/** This API works with the following fleet types: EC2 */
export const makeDescribeScript = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(describeScriptOperation()),
  );

/** This API works with the following fleet types: EC2 */
export const makeDescribeVpcPeeringAuthorizations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(
      describeVpcPeeringAuthorizationsOperation(),
    ),
  );

/** This API works with the following fleet types: EC2 */
export const makeDescribeVpcPeeringConnections = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(
      describeVpcPeeringConnectionsOperation(),
    ),
  );

/** This API works with the following fleet types: EC2, Container */
export const makeGetComputeAccess = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(getComputeAccessOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeGetComputeAuthToken = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(getComputeAuthTokenOperation()),
  );

/** This API works with the following fleet types: EC2 */
export const makeGetGameSessionLogUrl = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(getGameSessionLogUrlOperation()),
  );

/** This API works with the following fleet types: EC2 */
export const makeGetInstanceAccess = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(getInstanceAccessOperation()),
  );

/** This API works with the following fleet types: EC2 (server SDK 5.x or later), Container */
export const makeGetPlayerConnectionDetails = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(getPlayerConnectionDetailsOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container This call returns one page. Use listAliasesPages to read subsequent pages. */
export const makeListAliases = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(listAliasesOperation()),
  );

/** This API works with the following fleet types: EC2 This call returns one page. Use listBuildsPages to read subsequent pages. */
export const makeListBuilds = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(listBuildsOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container This call returns one page. Use listComputePages to read subsequent pages. */
export const makeListCompute = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(listComputeOperation()),
  );

/** This API works with the following fleet types: Container This call returns one page. Use listContainerFleetsPages to read subsequent pages. */
export const makeListContainerFleets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(listContainerFleetsOperation()),
  );

/** This API works with the following fleet types: Container This call returns one page. Use listContainerGroupDefinitionVersionsPages to read subsequent pages. */
export const makeListContainerGroupDefinitionVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(
      listContainerGroupDefinitionVersionsOperation(),
    ),
  );

/** This API works with the following fleet types: Container This call returns one page. Use listContainerGroupDefinitionsPages to read subsequent pages. */
export const makeListContainerGroupDefinitions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(
      listContainerGroupDefinitionsOperation(),
    ),
  );

/** This API works with the following fleet types: Container This call returns one page. Use listFleetDeploymentsPages to read subsequent pages. */
export const makeListFleetDeployments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(listFleetDeploymentsOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container This call returns one page. Use listFleetsPages to read subsequent pages. */
export const makeListFleets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(listFleetsOperation()),
  );

/** This API works with the following fleet types: EC2 (FleetIQ) This call returns one page. Use listGameServerGroupsPages to read subsequent pages. */
export const makeListGameServerGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(listGameServerGroupsOperation()),
  );

/** This API works with the following fleet types: EC2 (FleetIQ) This call returns one page. Use listGameServersPages to read subsequent pages. */
export const makeListGameServers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(listGameServersOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container This call returns one page. Use listLocationsPages to read subsequent pages. */
export const makeListLocations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(listLocationsOperation()),
  );

/** This API works with the following fleet types: EC2 This call returns one page. Use listScriptsPages to read subsequent pages. */
export const makeListScripts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(listScriptsOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(listTagsForResourceOperation()),
  );

/** This API works with the following fleet types: EC2, Container */
export const makePutScalingPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(putScalingPolicyOperation()),
  );

/** This API works with the following fleet types: Anywhere */
export const makeRegisterCompute = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(registerComputeOperation()),
  );

/** This API works with the following fleet types: EC2 (FleetIQ) */
export const makeRegisterGameServer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(registerGameServerOperation()),
  );

/** This API works with the following fleet types: EC2 */
export const makeRequestUploadCredentials = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(requestUploadCredentialsOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeResolveAlias = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(resolveAliasOperation()),
  );

/** This API works with the following fleet types: EC2 (FleetIQ) */
export const makeResumeGameServerGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(resumeGameServerGroupOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container This call returns one page. Use searchGameSessionsPages to read subsequent pages. */
export const makeSearchGameSessions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(searchGameSessionsOperation()),
  );

/** This API works with the following fleet types: EC2, Container */
export const makeStartFleetActions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(startFleetActionsOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeStartGameSessionPlacement = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(startGameSessionPlacementOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeStartMatchBackfill = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(startMatchBackfillOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeStartMatchmaking = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(startMatchmakingOperation()),
  );

/** This API works with the following fleet types: EC2, Container */
export const makeStopFleetActions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(stopFleetActionsOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeStopGameSessionPlacement = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(stopGameSessionPlacementOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container Success means AWS accepted the request. */
export const makeStopMatchmaking = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(stopMatchmakingOperation()),
  );

/** This API works with the following fleet types: EC2 (FleetIQ) */
export const makeSuspendGameServerGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(suspendGameServerGroupOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(tagResourceOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeTerminateGameSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(terminateGameSessionOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(untagResourceOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeUpdateAlias = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(updateAliasOperation()),
  );

/** This API works with the following fleet types: EC2 */
export const makeUpdateBuild = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(updateBuildOperation()),
  );

/** This API works with the following fleet types: Container */
export const makeUpdateContainerFleet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(updateContainerFleetOperation()),
  );

/** This API works with the following fleet types: Container */
export const makeUpdateContainerGroupDefinition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(
      updateContainerGroupDefinitionOperation(),
    ),
  );

/** This API works with the following fleet types: EC2, Anywhere */
export const makeUpdateFleetAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(updateFleetAttributesOperation()),
  );

/** This API works with the following fleet types: EC2, Container */
export const makeUpdateFleetCapacity = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(updateFleetCapacityOperation()),
  );

/** This API works with the following fleet types: EC2 */
export const makeUpdateFleetPortSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(updateFleetPortSettingsOperation()),
  );

/** This API works with the following fleet types: EC2 (FleetIQ) */
export const makeUpdateGameServer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(updateGameServerOperation()),
  );

/** This API works with the following fleet types: EC2 (FleetIQ) */
export const makeUpdateGameServerGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(updateGameServerGroupOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeUpdateGameSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(updateGameSessionOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeUpdateGameSessionQueue = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(updateGameSessionQueueOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeUpdateMatchmakingConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(
      updateMatchmakingConfigurationOperation(),
    ),
  );

/** This API works with the following fleet types: EC2 */
export const makeUpdateRuntimeConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(updateRuntimeConfigurationOperation()),
  );

/** This API works with the following fleet types: EC2 */
export const makeUpdateScript = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(updateScriptOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeValidateMatchmakingRuleSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(validateMatchmakingRuleSetOperation()),
  );

/** The makeGameLiftClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeGameLiftClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(gameLiftService);
    const bindOperationPages = aws.bindOperationPages(gameLiftService);
    const describeFleetAttributesOperationDefinition =
      describeFleetAttributesOperation();
    const describeFleetCapacityOperationDefinition =
      describeFleetCapacityOperation();
    const describeFleetEventsOperationDefinition =
      describeFleetEventsOperation();
    const describeFleetLocationAttributesOperationDefinition =
      describeFleetLocationAttributesOperation();
    const describeFleetUtilizationOperationDefinition =
      describeFleetUtilizationOperation();
    const describeGameServerInstancesOperationDefinition =
      describeGameServerInstancesOperation();
    const describeGameSessionDetailsOperationDefinition =
      describeGameSessionDetailsOperation();
    const describeGameSessionQueuesOperationDefinition =
      describeGameSessionQueuesOperation();
    const describeGameSessionsOperationDefinition =
      describeGameSessionsOperation();
    const describeInstancesOperationDefinition = describeInstancesOperation();
    const describeMatchmakingConfigurationsOperationDefinition =
      describeMatchmakingConfigurationsOperation();
    const describeMatchmakingRuleSetsOperationDefinition =
      describeMatchmakingRuleSetsOperation();
    const describePlayerSessionsOperationDefinition =
      describePlayerSessionsOperation();
    const describeScalingPoliciesOperationDefinition =
      describeScalingPoliciesOperation();
    const listAliasesOperationDefinition = listAliasesOperation();
    const listBuildsOperationDefinition = listBuildsOperation();
    const listComputeOperationDefinition = listComputeOperation();
    const listContainerFleetsOperationDefinition =
      listContainerFleetsOperation();
    const listContainerGroupDefinitionVersionsOperationDefinition =
      listContainerGroupDefinitionVersionsOperation();
    const listContainerGroupDefinitionsOperationDefinition =
      listContainerGroupDefinitionsOperation();
    const listFleetDeploymentsOperationDefinition =
      listFleetDeploymentsOperation();
    const listFleetsOperationDefinition = listFleetsOperation();
    const listGameServerGroupsOperationDefinition =
      listGameServerGroupsOperation();
    const listGameServersOperationDefinition = listGameServersOperation();
    const listLocationsOperationDefinition = listLocationsOperation();
    const listScriptsOperationDefinition = listScriptsOperation();
    const searchGameSessionsOperationDefinition = searchGameSessionsOperation();
    return {
      /** This API works with the following fleet types: EC2, Anywhere, Container Success means AWS accepted the request. */
      acceptMatch: bindOperation(acceptMatchOperation()),
      /** This API works with the following fleet types: EC2 (FleetIQ) */
      claimGameServer: bindOperation(claimGameServerOperation()),
      /** This API works with the following fleet types: EC2, Anywhere, Container */
      createAlias: bindOperation(createAliasOperation()),
      /** This API works with the following fleet types: EC2, Anywhere */
      createBuild: bindOperation(createBuildOperation()),
      /** This API works with the following fleet types: Container */
      createContainerFleet: bindOperation(createContainerFleetOperation()),
      /** This API works with the following fleet types: Container */
      createContainerGroupDefinition: bindOperation(
        createContainerGroupDefinitionOperation(),
      ),
      /** This API works with the following fleet types: EC2, Anywhere, Container */
      createFleet: bindOperation(createFleetOperation()),
      /** This API works with the following fleet types: EC2, Anywhere, Container */
      createFleetLocations: bindOperation(createFleetLocationsOperation()),
      /** This API works with the following fleet types: EC2 (FleetIQ) */
      createGameServerGroup: bindOperation(createGameServerGroupOperation()),
      /** This API works with the following fleet types: EC2, Anywhere, Container */
      createGameSession: bindOperation(createGameSessionOperation()),
      /** This API works with the following fleet types: EC2, Anywhere, Container */
      createGameSessionQueue: bindOperation(createGameSessionQueueOperation()),
      /** This API works with the following fleet types: Anywhere */
      createLocation: bindOperation(createLocationOperation()),
      /** This API works with the following fleet types: EC2, Anywhere, Container */
      createMatchmakingConfiguration: bindOperation(
        createMatchmakingConfigurationOperation(),
      ),
      /** This API works with the following fleet types: EC2, Anywhere, Container */
      createMatchmakingRuleSet: bindOperation(
        createMatchmakingRuleSetOperation(),
      ),
      /** This API works with the following fleet types: EC2, Anywhere, Container */
      createPlayerSession: bindOperation(createPlayerSessionOperation()),
      /** This API works with the following fleet types: EC2, Anywhere, Container */
      createPlayerSessions: bindOperation(createPlayerSessionsOperation()),
      /** This API works with the following fleet types: EC2, Anywhere */
      createScript: bindOperation(createScriptOperation()),
      /** This API works with the following fleet types: EC2 */
      createVpcPeeringAuthorization: bindOperation(
        createVpcPeeringAuthorizationOperation(),
      ),
      /** This API works with the following fleet types: EC2 Success means AWS accepted the request. */
      createVpcPeeringConnection: bindOperation(
        createVpcPeeringConnectionOperation(),
      ),
      /** This API works with the following fleet types: EC2, Anywhere, Container Success means AWS accepted the request. */
      deleteAlias: bindOperation(deleteAliasOperation()),
      /** This API works with the following fleet types: EC2 Success means AWS accepted the request. */
      deleteBuild: bindOperation(deleteBuildOperation()),
      /** This API works with the following fleet types: Container Success means AWS accepted the request. */
      deleteContainerFleet: bindOperation(deleteContainerFleetOperation()),
      /** This API works with the following fleet types: Container Success means AWS accepted the request. */
      deleteContainerGroupDefinition: bindOperation(
        deleteContainerGroupDefinitionOperation(),
      ),
      /** This API works with the following fleet types: EC2, Anywhere Success means AWS accepted the request. */
      deleteFleet: bindOperation(deleteFleetOperation()),
      /** This API works with the following fleet types: EC2, Anywhere, Container */
      deleteFleetLocations: bindOperation(deleteFleetLocationsOperation()),
      /** This API works with the following fleet types: EC2 (FleetIQ) */
      deleteGameServerGroup: bindOperation(deleteGameServerGroupOperation()),
      /** This API works with the following fleet types: EC2, Anywhere, Container Success means AWS accepted the request. */
      deleteGameSessionQueue: bindOperation(deleteGameSessionQueueOperation()),
      /** This API works with the following fleet types: Anywhere Success means AWS accepted the request. */
      deleteLocation: bindOperation(deleteLocationOperation()),
      /** This API works with the following fleet types: EC2, Anywhere, Container Success means AWS accepted the request. */
      deleteMatchmakingConfiguration: bindOperation(
        deleteMatchmakingConfigurationOperation(),
      ),
      /** This API works with the following fleet types: EC2, Anywhere, Container Success means AWS accepted the request. */
      deleteMatchmakingRuleSet: bindOperation(
        deleteMatchmakingRuleSetOperation(),
      ),
      /** This API works with the following fleet types: EC2, Container Success means AWS accepted the request. */
      deleteScalingPolicy: bindOperation(deleteScalingPolicyOperation()),
      /** This API works with the following fleet types: EC2 Success means AWS accepted the request. */
      deleteScript: bindOperation(deleteScriptOperation()),
      /** This API works with the following fleet types: EC2 Success means AWS accepted the request. */
      deleteVpcPeeringAuthorization: bindOperation(
        deleteVpcPeeringAuthorizationOperation(),
      ),
      /** This API works with the following fleet types: EC2 Success means AWS accepted the request. */
      deleteVpcPeeringConnection: bindOperation(
        deleteVpcPeeringConnectionOperation(),
      ),
      /** This API works with the following fleet types: Anywhere Success means AWS accepted the request. */
      deregisterCompute: bindOperation(deregisterComputeOperation()),
      /** This API works with the following fleet types: EC2 (FleetIQ) Success means AWS accepted the request. */
      deregisterGameServer: bindOperation(deregisterGameServerOperation()),
      /** This API works with the following fleet types: EC2, Anywhere, Container */
      describeAlias: bindOperation(describeAliasOperation()),
      /** This API works with the following fleet types: EC2 */
      describeBuild: bindOperation(describeBuildOperation()),
      /** This API works with the following fleet types: EC2, Anywhere, Container */
      describeCompute: bindOperation(describeComputeOperation()),
      /** This API works with the following fleet types: Container */
      describeContainerFleet: bindOperation(describeContainerFleetOperation()),
      /** This API works with the following fleet types: Container */
      describeContainerGroupDefinition: bindOperation(
        describeContainerGroupDefinitionOperation(),
      ),
      /** This API works with the following fleet types: Container */
      describeContainerGroupPortMappings: bindOperation(
        describeContainerGroupPortMappingsOperation(),
      ),
      /** This API works with the following fleet types: EC2 */
      describeEC2InstanceLimits: bindOperation(
        describeEC2InstanceLimitsOperation(),
      ),
      /** This API works with the following fleet types: EC2, Anywhere This call returns one page. Use describeFleetAttributesPages to read subsequent pages. */
      describeFleetAttributes: bindOperation(
        describeFleetAttributesOperationDefinition,
      ),
      /** This API works with the following fleet types: EC2, Container This call returns one page. Use describeFleetCapacityPages to read subsequent pages. */
      describeFleetCapacity: bindOperation(
        describeFleetCapacityOperationDefinition,
      ),
      /** This API works with the following fleet types: Container */
      describeFleetDeployment: bindOperation(
        describeFleetDeploymentOperation(),
      ),
      /** This API works with the following fleet types: EC2, Anywhere, Container This call returns one page. Use describeFleetEventsPages to read subsequent pages. */
      describeFleetEvents: bindOperation(
        describeFleetEventsOperationDefinition,
      ),
      /** This API works with the following fleet types: EC2, Anywhere, Container This call returns one page. Use describeFleetLocationAttributesPages to read subsequent pages. */
      describeFleetLocationAttributes: bindOperation(
        describeFleetLocationAttributesOperationDefinition,
      ),
      /** This API works with the following fleet types: EC2, Anywhere, Container */
      describeFleetLocationCapacity: bindOperation(
        describeFleetLocationCapacityOperation(),
      ),
      /** This API works with the following fleet types: EC2, Anywhere */
      describeFleetLocationUtilization: bindOperation(
        describeFleetLocationUtilizationOperation(),
      ),
      /** This API works with the following fleet types: EC2 */
      describeFleetPortSettings: bindOperation(
        describeFleetPortSettingsOperation(),
      ),
      /** This API works with the following fleet types: EC2 This call returns one page. Use describeFleetUtilizationPages to read subsequent pages. */
      describeFleetUtilization: bindOperation(
        describeFleetUtilizationOperationDefinition,
      ),
      /** This API works with the following fleet types: EC2 (FleetIQ) */
      describeGameServer: bindOperation(describeGameServerOperation()),
      /** This API works with the following fleet types: EC2 (FleetIQ) */
      describeGameServerGroup: bindOperation(
        describeGameServerGroupOperation(),
      ),
      /** This API works with the following fleet types: EC2 (FleetIQ) This call returns one page. Use describeGameServerInstancesPages to read subsequent pages. */
      describeGameServerInstances: bindOperation(
        describeGameServerInstancesOperationDefinition,
      ),
      /** This API works with the following fleet types: EC2, Anywhere, Container This call returns one page. Use describeGameSessionDetailsPages to read subsequent pages. */
      describeGameSessionDetails: bindOperation(
        describeGameSessionDetailsOperationDefinition,
      ),
      /** This API works with the following fleet types: EC2, Anywhere, Container */
      describeGameSessionPlacement: bindOperation(
        describeGameSessionPlacementOperation(),
      ),
      /** This API works with the following fleet types: EC2, Anywhere, Container This call returns one page. Use describeGameSessionQueuesPages to read subsequent pages. */
      describeGameSessionQueues: bindOperation(
        describeGameSessionQueuesOperationDefinition,
      ),
      /** This API works with the following fleet types: EC2, Anywhere, Container This call returns one page. Use describeGameSessionsPages to read subsequent pages. */
      describeGameSessions: bindOperation(
        describeGameSessionsOperationDefinition,
      ),
      /** This API works with the following fleet types: EC2, Container This call returns one page. Use describeInstancesPages to read subsequent pages. */
      describeInstances: bindOperation(describeInstancesOperationDefinition),
      /** This API works with the following fleet types: EC2, Anywhere, Container */
      describeMatchmaking: bindOperation(describeMatchmakingOperation()),
      /** This API works with the following fleet types: EC2, Anywhere, Container This call returns one page. Use describeMatchmakingConfigurationsPages to read subsequent pages. */
      describeMatchmakingConfigurations: bindOperation(
        describeMatchmakingConfigurationsOperationDefinition,
      ),
      /** This API works with the following fleet types: EC2, Anywhere, Container This call returns one page. Use describeMatchmakingRuleSetsPages to read subsequent pages. */
      describeMatchmakingRuleSets: bindOperation(
        describeMatchmakingRuleSetsOperationDefinition,
      ),
      /** This API works with the following fleet types: EC2, Anywhere, Container This call returns one page. Use describePlayerSessionsPages to read subsequent pages. */
      describePlayerSessions: bindOperation(
        describePlayerSessionsOperationDefinition,
      ),
      /** This API works with the following fleet types: EC2 */
      describeRuntimeConfiguration: bindOperation(
        describeRuntimeConfigurationOperation(),
      ),
      /** This API works with the following fleet types: EC2, Container This call returns one page. Use describeScalingPoliciesPages to read subsequent pages. */
      describeScalingPolicies: bindOperation(
        describeScalingPoliciesOperationDefinition,
      ),
      /** This API works with the following fleet types: EC2 */
      describeScript: bindOperation(describeScriptOperation()),
      /** This API works with the following fleet types: EC2 */
      describeVpcPeeringAuthorizations: bindOperation(
        describeVpcPeeringAuthorizationsOperation(),
      ),
      /** This API works with the following fleet types: EC2 */
      describeVpcPeeringConnections: bindOperation(
        describeVpcPeeringConnectionsOperation(),
      ),
      /** This API works with the following fleet types: EC2, Container */
      getComputeAccess: bindOperation(getComputeAccessOperation()),
      /** This API works with the following fleet types: EC2, Anywhere, Container */
      getComputeAuthToken: bindOperation(getComputeAuthTokenOperation()),
      /** This API works with the following fleet types: EC2 */
      getGameSessionLogUrl: bindOperation(getGameSessionLogUrlOperation()),
      /** This API works with the following fleet types: EC2 */
      getInstanceAccess: bindOperation(getInstanceAccessOperation()),
      /** This API works with the following fleet types: EC2 (server SDK 5.x or later), Container */
      getPlayerConnectionDetails: bindOperation(
        getPlayerConnectionDetailsOperation(),
      ),
      /** This API works with the following fleet types: EC2, Anywhere, Container This call returns one page. Use listAliasesPages to read subsequent pages. */
      listAliases: bindOperation(listAliasesOperationDefinition),
      /** This API works with the following fleet types: EC2 This call returns one page. Use listBuildsPages to read subsequent pages. */
      listBuilds: bindOperation(listBuildsOperationDefinition),
      /** This API works with the following fleet types: EC2, Anywhere, Container This call returns one page. Use listComputePages to read subsequent pages. */
      listCompute: bindOperation(listComputeOperationDefinition),
      /** This API works with the following fleet types: Container This call returns one page. Use listContainerFleetsPages to read subsequent pages. */
      listContainerFleets: bindOperation(
        listContainerFleetsOperationDefinition,
      ),
      /** This API works with the following fleet types: Container This call returns one page. Use listContainerGroupDefinitionVersionsPages to read subsequent pages. */
      listContainerGroupDefinitionVersions: bindOperation(
        listContainerGroupDefinitionVersionsOperationDefinition,
      ),
      /** This API works with the following fleet types: Container This call returns one page. Use listContainerGroupDefinitionsPages to read subsequent pages. */
      listContainerGroupDefinitions: bindOperation(
        listContainerGroupDefinitionsOperationDefinition,
      ),
      /** This API works with the following fleet types: Container This call returns one page. Use listFleetDeploymentsPages to read subsequent pages. */
      listFleetDeployments: bindOperation(
        listFleetDeploymentsOperationDefinition,
      ),
      /** This API works with the following fleet types: EC2, Anywhere, Container This call returns one page. Use listFleetsPages to read subsequent pages. */
      listFleets: bindOperation(listFleetsOperationDefinition),
      /** This API works with the following fleet types: EC2 (FleetIQ) This call returns one page. Use listGameServerGroupsPages to read subsequent pages. */
      listGameServerGroups: bindOperation(
        listGameServerGroupsOperationDefinition,
      ),
      /** This API works with the following fleet types: EC2 (FleetIQ) This call returns one page. Use listGameServersPages to read subsequent pages. */
      listGameServers: bindOperation(listGameServersOperationDefinition),
      /** This API works with the following fleet types: EC2, Anywhere, Container This call returns one page. Use listLocationsPages to read subsequent pages. */
      listLocations: bindOperation(listLocationsOperationDefinition),
      /** This API works with the following fleet types: EC2 This call returns one page. Use listScriptsPages to read subsequent pages. */
      listScripts: bindOperation(listScriptsOperationDefinition),
      /** This API works with the following fleet types: EC2, Anywhere, Container */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** This API works with the following fleet types: EC2, Container */
      putScalingPolicy: bindOperation(putScalingPolicyOperation()),
      /** This API works with the following fleet types: Anywhere */
      registerCompute: bindOperation(registerComputeOperation()),
      /** This API works with the following fleet types: EC2 (FleetIQ) */
      registerGameServer: bindOperation(registerGameServerOperation()),
      /** This API works with the following fleet types: EC2 */
      requestUploadCredentials: bindOperation(
        requestUploadCredentialsOperation(),
      ),
      /** This API works with the following fleet types: EC2, Anywhere, Container */
      resolveAlias: bindOperation(resolveAliasOperation()),
      /** This API works with the following fleet types: EC2 (FleetIQ) */
      resumeGameServerGroup: bindOperation(resumeGameServerGroupOperation()),
      /** This API works with the following fleet types: EC2, Anywhere, Container This call returns one page. Use searchGameSessionsPages to read subsequent pages. */
      searchGameSessions: bindOperation(searchGameSessionsOperationDefinition),
      /** This API works with the following fleet types: EC2, Container */
      startFleetActions: bindOperation(startFleetActionsOperation()),
      /** This API works with the following fleet types: EC2, Anywhere, Container */
      startGameSessionPlacement: bindOperation(
        startGameSessionPlacementOperation(),
      ),
      /** This API works with the following fleet types: EC2, Anywhere, Container */
      startMatchBackfill: bindOperation(startMatchBackfillOperation()),
      /** This API works with the following fleet types: EC2, Anywhere, Container */
      startMatchmaking: bindOperation(startMatchmakingOperation()),
      /** This API works with the following fleet types: EC2, Container */
      stopFleetActions: bindOperation(stopFleetActionsOperation()),
      /** This API works with the following fleet types: EC2, Anywhere, Container */
      stopGameSessionPlacement: bindOperation(
        stopGameSessionPlacementOperation(),
      ),
      /** This API works with the following fleet types: EC2, Anywhere, Container Success means AWS accepted the request. */
      stopMatchmaking: bindOperation(stopMatchmakingOperation()),
      /** This API works with the following fleet types: EC2 (FleetIQ) */
      suspendGameServerGroup: bindOperation(suspendGameServerGroupOperation()),
      /** This API works with the following fleet types: EC2, Anywhere, Container Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** This API works with the following fleet types: EC2, Anywhere, Container */
      terminateGameSession: bindOperation(terminateGameSessionOperation()),
      /** This API works with the following fleet types: EC2, Anywhere, Container Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** This API works with the following fleet types: EC2, Anywhere, Container */
      updateAlias: bindOperation(updateAliasOperation()),
      /** This API works with the following fleet types: EC2 */
      updateBuild: bindOperation(updateBuildOperation()),
      /** This API works with the following fleet types: Container */
      updateContainerFleet: bindOperation(updateContainerFleetOperation()),
      /** This API works with the following fleet types: Container */
      updateContainerGroupDefinition: bindOperation(
        updateContainerGroupDefinitionOperation(),
      ),
      /** This API works with the following fleet types: EC2, Anywhere */
      updateFleetAttributes: bindOperation(updateFleetAttributesOperation()),
      /** This API works with the following fleet types: EC2, Container */
      updateFleetCapacity: bindOperation(updateFleetCapacityOperation()),
      /** This API works with the following fleet types: EC2 */
      updateFleetPortSettings: bindOperation(
        updateFleetPortSettingsOperation(),
      ),
      /** This API works with the following fleet types: EC2 (FleetIQ) */
      updateGameServer: bindOperation(updateGameServerOperation()),
      /** This API works with the following fleet types: EC2 (FleetIQ) */
      updateGameServerGroup: bindOperation(updateGameServerGroupOperation()),
      /** This API works with the following fleet types: EC2, Anywhere, Container */
      updateGameSession: bindOperation(updateGameSessionOperation()),
      /** This API works with the following fleet types: EC2, Anywhere, Container */
      updateGameSessionQueue: bindOperation(updateGameSessionQueueOperation()),
      /** This API works with the following fleet types: EC2, Anywhere, Container */
      updateMatchmakingConfiguration: bindOperation(
        updateMatchmakingConfigurationOperation(),
      ),
      /** This API works with the following fleet types: EC2 */
      updateRuntimeConfiguration: bindOperation(
        updateRuntimeConfigurationOperation(),
      ),
      /** This API works with the following fleet types: EC2 */
      updateScript: bindOperation(updateScriptOperation()),
      /** This API works with the following fleet types: EC2, Anywhere, Container */
      validateMatchmakingRuleSet: bindOperation(
        validateMatchmakingRuleSetOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeFleetAttributesPages: bindOperationPages(
        describeFleetAttributesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeFleetCapacityPages: bindOperationPages(
        describeFleetCapacityOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeFleetEventsPages: bindOperationPages(
        describeFleetEventsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeFleetLocationAttributesPages: bindOperationPages(
        describeFleetLocationAttributesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeFleetUtilizationPages: bindOperationPages(
        describeFleetUtilizationOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeGameServerInstancesPages: bindOperationPages(
        describeGameServerInstancesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeGameSessionDetailsPages: bindOperationPages(
        describeGameSessionDetailsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeGameSessionQueuesPages: bindOperationPages(
        describeGameSessionQueuesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeGameSessionsPages: bindOperationPages(
        describeGameSessionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeInstancesPages: bindOperationPages(
        describeInstancesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeMatchmakingConfigurationsPages: bindOperationPages(
        describeMatchmakingConfigurationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeMatchmakingRuleSetsPages: bindOperationPages(
        describeMatchmakingRuleSetsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describePlayerSessionsPages: bindOperationPages(
        describePlayerSessionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeScalingPoliciesPages: bindOperationPages(
        describeScalingPoliciesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAliasesPages: bindOperationPages(listAliasesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBuildsPages: bindOperationPages(listBuildsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listComputePages: bindOperationPages(listComputeOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listContainerFleetsPages: bindOperationPages(
        listContainerFleetsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listContainerGroupDefinitionVersionsPages: bindOperationPages(
        listContainerGroupDefinitionVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listContainerGroupDefinitionsPages: bindOperationPages(
        listContainerGroupDefinitionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFleetDeploymentsPages: bindOperationPages(
        listFleetDeploymentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFleetsPages: bindOperationPages(listFleetsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listGameServerGroupsPages: bindOperationPages(
        listGameServerGroupsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listGameServersPages: bindOperationPages(
        listGameServersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listLocationsPages: bindOperationPages(listLocationsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listScriptsPages: bindOperationPages(listScriptsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      searchGameSessionsPages: bindOperationPages(
        searchGameSessionsOperationDefinition,
      ),
    };
  },
);
