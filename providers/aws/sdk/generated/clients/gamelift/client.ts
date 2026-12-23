import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
import {
  AcceptMatchInput,
  ClaimGameServerInput,
  ClaimGameServerOutput,
  ConflictException,
  CreateAliasInput,
  CreateAliasOutput,
  CreateBuildInput,
  CreateBuildOutput,
  CreateContainerFleetInput,
  CreateContainerFleetOutput,
  CreateContainerGroupDefinitionInput,
  CreateContainerGroupDefinitionOutput,
  CreateFleetInput,
  CreateFleetLocationsInput,
  CreateFleetLocationsOutput,
  CreateFleetOutput,
  CreateGameServerGroupInput,
  CreateGameServerGroupOutput,
  CreateGameSessionInput,
  CreateGameSessionOutput,
  CreateGameSessionQueueInput,
  CreateGameSessionQueueOutput,
  CreateLocationInput,
  CreateLocationOutput,
  CreateMatchmakingConfigurationInput,
  CreateMatchmakingConfigurationOutput,
  CreateMatchmakingRuleSetInput,
  CreateMatchmakingRuleSetOutput,
  CreatePlayerSessionInput,
  CreatePlayerSessionOutput,
  CreatePlayerSessionsInput,
  CreatePlayerSessionsOutput,
  CreateScriptInput,
  CreateScriptOutput,
  CreateVpcPeeringAuthorizationInput,
  CreateVpcPeeringAuthorizationOutput,
  CreateVpcPeeringConnectionInput,
  DeleteAliasInput,
  DeleteBuildInput,
  DeleteContainerFleetInput,
  DeleteContainerGroupDefinitionInput,
  DeleteFleetInput,
  DeleteFleetLocationsInput,
  DeleteFleetLocationsOutput,
  DeleteGameServerGroupInput,
  DeleteGameServerGroupOutput,
  DeleteGameSessionQueueInput,
  DeleteLocationInput,
  DeleteMatchmakingConfigurationInput,
  DeleteMatchmakingRuleSetInput,
  DeleteScalingPolicyInput,
  DeleteScriptInput,
  DeleteVpcPeeringAuthorizationInput,
  DeleteVpcPeeringConnectionInput,
  DeregisterComputeInput,
  DeregisterGameServerInput,
  DescribeAliasInput,
  DescribeAliasOutput,
  DescribeBuildInput,
  DescribeBuildOutput,
  DescribeComputeInput,
  DescribeComputeOutput,
  DescribeContainerFleetInput,
  DescribeContainerFleetOutput,
  DescribeContainerGroupDefinitionInput,
  DescribeContainerGroupDefinitionOutput,
  DescribeContainerGroupPortMappingsInput,
  DescribeContainerGroupPortMappingsOutput,
  DescribeEC2InstanceLimitsInput,
  DescribeEC2InstanceLimitsOutput,
  DescribeFleetAttributesInput,
  DescribeFleetAttributesOutput,
  DescribeFleetCapacityInput,
  DescribeFleetCapacityOutput,
  DescribeFleetDeploymentInput,
  DescribeFleetDeploymentOutput,
  DescribeFleetEventsInput,
  DescribeFleetEventsOutput,
  DescribeFleetLocationAttributesInput,
  DescribeFleetLocationAttributesOutput,
  DescribeFleetLocationCapacityInput,
  DescribeFleetLocationCapacityOutput,
  DescribeFleetLocationUtilizationInput,
  DescribeFleetLocationUtilizationOutput,
  DescribeFleetPortSettingsInput,
  DescribeFleetPortSettingsOutput,
  DescribeFleetUtilizationInput,
  DescribeFleetUtilizationOutput,
  DescribeGameServerGroupInput,
  DescribeGameServerGroupOutput,
  DescribeGameServerInput,
  DescribeGameServerInstancesInput,
  DescribeGameServerInstancesOutput,
  DescribeGameServerOutput,
  DescribeGameSessionDetailsInput,
  DescribeGameSessionDetailsOutput,
  DescribeGameSessionPlacementInput,
  DescribeGameSessionPlacementOutput,
  DescribeGameSessionQueuesInput,
  DescribeGameSessionQueuesOutput,
  DescribeGameSessionsInput,
  DescribeGameSessionsOutput,
  DescribeInstancesInput,
  DescribeInstancesOutput,
  DescribeMatchmakingConfigurationsInput,
  DescribeMatchmakingConfigurationsOutput,
  DescribeMatchmakingInput,
  DescribeMatchmakingOutput,
  DescribeMatchmakingRuleSetsInput,
  DescribeMatchmakingRuleSetsOutput,
  DescribePlayerSessionsInput,
  DescribePlayerSessionsOutput,
  DescribeRuntimeConfigurationInput,
  DescribeRuntimeConfigurationOutput,
  DescribeScalingPoliciesInput,
  DescribeScalingPoliciesOutput,
  DescribeScriptInput,
  DescribeScriptOutput,
  DescribeVpcPeeringAuthorizationsInput,
  DescribeVpcPeeringAuthorizationsOutput,
  DescribeVpcPeeringConnectionsInput,
  DescribeVpcPeeringConnectionsOutput,
  FleetCapacityExceededException,
  GameSessionFullException,
  GetComputeAccessInput,
  GetComputeAccessOutput,
  GetComputeAuthTokenInput,
  GetComputeAuthTokenOutput,
  GetGameSessionLogUrlInput,
  GetGameSessionLogUrlOutput,
  GetInstanceAccessInput,
  GetInstanceAccessOutput,
  GetPlayerConnectionDetailsInput,
  GetPlayerConnectionDetailsOutput,
  IdempotentParameterMismatchException,
  InternalServiceException,
  InvalidFleetStatusException,
  InvalidGameSessionStatusException,
  InvalidRequestException,
  LimitExceededException,
  ListAliasesInput,
  ListAliasesOutput,
  ListBuildsInput,
  ListBuildsOutput,
  ListComputeInput,
  ListComputeOutput,
  ListContainerFleetsInput,
  ListContainerFleetsOutput,
  ListContainerGroupDefinitionsInput,
  ListContainerGroupDefinitionsOutput,
  ListContainerGroupDefinitionVersionsInput,
  ListContainerGroupDefinitionVersionsOutput,
  ListFleetDeploymentsInput,
  ListFleetDeploymentsOutput,
  ListFleetsInput,
  ListFleetsOutput,
  ListGameServerGroupsInput,
  ListGameServerGroupsOutput,
  ListGameServersInput,
  ListGameServersOutput,
  ListLocationsInput,
  ListLocationsOutput,
  ListScriptsInput,
  ListScriptsOutput,
  ListTagsForResourceRequest,
  ListTagsForResourceResponse,
  NotFoundException,
  NotReadyException,
  OutOfCapacityException,
  PutScalingPolicyInput,
  PutScalingPolicyOutput,
  RegisterComputeInput,
  RegisterComputeOutput,
  RegisterGameServerInput,
  RegisterGameServerOutput,
  RequestUploadCredentialsInput,
  RequestUploadCredentialsOutput,
  ResolveAliasInput,
  ResolveAliasOutput,
  ResumeGameServerGroupInput,
  ResumeGameServerGroupOutput,
  SearchGameSessionsInput,
  SearchGameSessionsOutput,
  StartFleetActionsInput,
  StartFleetActionsOutput,
  StartGameSessionPlacementInput,
  StartGameSessionPlacementOutput,
  StartMatchBackfillInput,
  StartMatchBackfillOutput,
  StartMatchmakingInput,
  StartMatchmakingOutput,
  StopFleetActionsInput,
  StopFleetActionsOutput,
  StopGameSessionPlacementInput,
  StopGameSessionPlacementOutput,
  StopMatchmakingInput,
  SuspendGameServerGroupInput,
  SuspendGameServerGroupOutput,
  TaggingFailedException,
  TagResourceRequest,
  TerminalRoutingStrategyException,
  TerminateGameSessionInput,
  TerminateGameSessionOutput,
  UnauthorizedException,
  UnsupportedRegionException,
  UntagResourceRequest,
  UpdateAliasInput,
  UpdateAliasOutput,
  UpdateBuildInput,
  UpdateBuildOutput,
  UpdateContainerFleetInput,
  UpdateContainerFleetOutput,
  UpdateContainerGroupDefinitionInput,
  UpdateContainerGroupDefinitionOutput,
  UpdateFleetAttributesInput,
  UpdateFleetAttributesOutput,
  UpdateFleetCapacityInput,
  UpdateFleetCapacityOutput,
  UpdateFleetPortSettingsInput,
  UpdateFleetPortSettingsOutput,
  UpdateGameServerGroupInput,
  UpdateGameServerGroupOutput,
  UpdateGameServerInput,
  UpdateGameServerOutput,
  UpdateGameSessionInput,
  UpdateGameSessionOutput,
  UpdateGameSessionQueueInput,
  UpdateGameSessionQueueOutput,
  UpdateMatchmakingConfigurationInput,
  UpdateMatchmakingConfigurationOutput,
  UpdateRuntimeConfigurationInput,
  UpdateRuntimeConfigurationOutput,
  UpdateScriptInput,
  UpdateScriptOutput,
  ValidateMatchmakingRuleSetInput,
  ValidateMatchmakingRuleSetOutput,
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
  schema: InvalidRequestException,
};

const gameLiftErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: NotFoundException,
};

const gameLiftErrorUnsupportedRegionException = {
  name: "UnsupportedRegionException",
  retryable: null,
  schema: UnsupportedRegionException,
};

const gameLiftErrorInternalServiceException = {
  name: "InternalServiceException",
  retryable: null,
  schema: InternalServiceException,
};

const gameLiftErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const gameLiftErrorOutOfCapacityException = {
  name: "OutOfCapacityException",
  retryable: null,
  schema: OutOfCapacityException,
};

const gameLiftErrorUnauthorizedException = {
  name: "UnauthorizedException",
  retryable: null,
  schema: UnauthorizedException,
};

const gameLiftErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: LimitExceededException,
};

const gameLiftErrorTaggingFailedException = {
  name: "TaggingFailedException",
  retryable: null,
  schema: TaggingFailedException,
};

const gameLiftErrorNotReadyException = {
  name: "NotReadyException",
  retryable: null,
  schema: NotReadyException,
};

const gameLiftErrorInvalidFleetStatusException = {
  name: "InvalidFleetStatusException",
  retryable: null,
  schema: InvalidFleetStatusException,
};

const gameLiftErrorFleetCapacityExceededException = {
  name: "FleetCapacityExceededException",
  retryable: null,
  schema: FleetCapacityExceededException,
};

const gameLiftErrorIdempotentParameterMismatchException = {
  name: "IdempotentParameterMismatchException",
  retryable: null,
  schema: IdempotentParameterMismatchException,
};

const gameLiftErrorTerminalRoutingStrategyException = {
  name: "TerminalRoutingStrategyException",
  retryable: null,
  schema: TerminalRoutingStrategyException,
};

const gameLiftErrorGameSessionFullException = {
  name: "GameSessionFullException",
  retryable: null,
  schema: GameSessionFullException,
};

const gameLiftErrorInvalidGameSessionStatusException = {
  name: "InvalidGameSessionStatusException",
  retryable: null,
  schema: InvalidGameSessionStatusException,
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
      payload: AcceptMatchInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AcceptMatchInput,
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
      payload: ClaimGameServerInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ClaimGameServerInput,
    output: ClaimGameServerOutput,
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
      payload: CreateAliasInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateAliasInput,
    output: CreateAliasOutput,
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
      payload: CreateBuildInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateBuildInput,
    output: CreateBuildOutput,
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
      payload: CreateContainerFleetInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateContainerFleetInput,
    output: CreateContainerFleetOutput,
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
      payload: CreateContainerGroupDefinitionInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateContainerGroupDefinitionInput,
    output: CreateContainerGroupDefinitionOutput,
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
      payload: CreateFleetInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateFleetInput,
    output: CreateFleetOutput,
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
      payload: CreateFleetLocationsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateFleetLocationsInput,
    output: CreateFleetLocationsOutput,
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
      payload: CreateGameServerGroupInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateGameServerGroupInput,
    output: CreateGameServerGroupOutput,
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
      payload: CreateGameSessionInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateGameSessionInput,
    output: CreateGameSessionOutput,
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
      payload: CreateGameSessionQueueInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateGameSessionQueueInput,
    output: CreateGameSessionQueueOutput,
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
      payload: CreateLocationInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateLocationInput,
    output: CreateLocationOutput,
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
      payload: CreateMatchmakingConfigurationInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateMatchmakingConfigurationInput,
    output: CreateMatchmakingConfigurationOutput,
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
      payload: CreateMatchmakingRuleSetInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateMatchmakingRuleSetInput,
    output: CreateMatchmakingRuleSetOutput,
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
      payload: CreatePlayerSessionInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreatePlayerSessionInput,
    output: CreatePlayerSessionOutput,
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
      payload: CreatePlayerSessionsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreatePlayerSessionsInput,
    output: CreatePlayerSessionsOutput,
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
      payload: CreateScriptInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateScriptInput,
    output: CreateScriptOutput,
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
      payload: CreateVpcPeeringAuthorizationInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateVpcPeeringAuthorizationInput,
    output: CreateVpcPeeringAuthorizationOutput,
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
      payload: CreateVpcPeeringConnectionInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateVpcPeeringConnectionInput,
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
      payload: DeleteAliasInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteAliasInput,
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
      payload: DeleteBuildInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteBuildInput,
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
      payload: DeleteContainerFleetInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteContainerFleetInput,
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
      payload: DeleteContainerGroupDefinitionInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteContainerGroupDefinitionInput,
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
      payload: DeleteFleetInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteFleetInput,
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
      payload: DeleteFleetLocationsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteFleetLocationsInput,
    output: DeleteFleetLocationsOutput,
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
      payload: DeleteGameServerGroupInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteGameServerGroupInput,
    output: DeleteGameServerGroupOutput,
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
      payload: DeleteGameSessionQueueInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteGameSessionQueueInput,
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
      payload: DeleteLocationInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteLocationInput,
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
      payload: DeleteMatchmakingConfigurationInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteMatchmakingConfigurationInput,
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
      payload: DeleteMatchmakingRuleSetInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteMatchmakingRuleSetInput,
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
      payload: DeleteScalingPolicyInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteScalingPolicyInput,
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
      payload: DeleteScriptInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteScriptInput,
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
      payload: DeleteVpcPeeringAuthorizationInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteVpcPeeringAuthorizationInput,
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
      payload: DeleteVpcPeeringConnectionInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteVpcPeeringConnectionInput,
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
      payload: DeregisterComputeInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeregisterComputeInput,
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
      payload: DeregisterGameServerInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeregisterGameServerInput,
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
      payload: DescribeAliasInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeAliasInput,
    output: DescribeAliasOutput,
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
      payload: DescribeBuildInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeBuildInput,
    output: DescribeBuildOutput,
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
      payload: DescribeComputeInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeComputeInput,
    output: DescribeComputeOutput,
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
      payload: DescribeContainerFleetInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeContainerFleetInput,
    output: DescribeContainerFleetOutput,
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
      payload: DescribeContainerGroupDefinitionInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeContainerGroupDefinitionInput,
    output: DescribeContainerGroupDefinitionOutput,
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
      payload: DescribeContainerGroupPortMappingsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeContainerGroupPortMappingsInput,
    output: DescribeContainerGroupPortMappingsOutput,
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
      payload: DescribeEC2InstanceLimitsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeEC2InstanceLimitsInput,
    output: DescribeEC2InstanceLimitsOutput,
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
      payload: DescribeFleetAttributesInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeFleetAttributesInput,
    output: DescribeFleetAttributesOutput,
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
      payload: DescribeFleetCapacityInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeFleetCapacityInput,
    output: DescribeFleetCapacityOutput,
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
      payload: DescribeFleetDeploymentInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeFleetDeploymentInput,
    output: DescribeFleetDeploymentOutput,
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
      payload: DescribeFleetEventsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeFleetEventsInput,
    output: DescribeFleetEventsOutput,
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
      payload: DescribeFleetLocationAttributesInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeFleetLocationAttributesInput,
    output: DescribeFleetLocationAttributesOutput,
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
      payload: DescribeFleetLocationCapacityInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeFleetLocationCapacityInput,
    output: DescribeFleetLocationCapacityOutput,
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
      payload: DescribeFleetLocationUtilizationInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeFleetLocationUtilizationInput,
    output: DescribeFleetLocationUtilizationOutput,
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
      payload: DescribeFleetPortSettingsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeFleetPortSettingsInput,
    output: DescribeFleetPortSettingsOutput,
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
      payload: DescribeFleetUtilizationInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeFleetUtilizationInput,
    output: DescribeFleetUtilizationOutput,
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
      payload: DescribeGameServerInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeGameServerInput,
    output: DescribeGameServerOutput,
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
      payload: DescribeGameServerGroupInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeGameServerGroupInput,
    output: DescribeGameServerGroupOutput,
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
      payload: DescribeGameServerInstancesInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeGameServerInstancesInput,
    output: DescribeGameServerInstancesOutput,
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
      payload: DescribeGameSessionDetailsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeGameSessionDetailsInput,
    output: DescribeGameSessionDetailsOutput,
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
      payload: DescribeGameSessionPlacementInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeGameSessionPlacementInput,
    output: DescribeGameSessionPlacementOutput,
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
      payload: DescribeGameSessionQueuesInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeGameSessionQueuesInput,
    output: DescribeGameSessionQueuesOutput,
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
      payload: DescribeGameSessionsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeGameSessionsInput,
    output: DescribeGameSessionsOutput,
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
      payload: DescribeInstancesInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeInstancesInput,
    output: DescribeInstancesOutput,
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
      payload: DescribeMatchmakingInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeMatchmakingInput,
    output: DescribeMatchmakingOutput,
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
      payload: DescribeMatchmakingConfigurationsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeMatchmakingConfigurationsInput,
    output: DescribeMatchmakingConfigurationsOutput,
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
      payload: DescribeMatchmakingRuleSetsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeMatchmakingRuleSetsInput,
    output: DescribeMatchmakingRuleSetsOutput,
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
      payload: DescribePlayerSessionsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribePlayerSessionsInput,
    output: DescribePlayerSessionsOutput,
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
      payload: DescribeRuntimeConfigurationInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeRuntimeConfigurationInput,
    output: DescribeRuntimeConfigurationOutput,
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
      payload: DescribeScalingPoliciesInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeScalingPoliciesInput,
    output: DescribeScalingPoliciesOutput,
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
      payload: DescribeScriptInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeScriptInput,
    output: DescribeScriptOutput,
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
      payload: DescribeVpcPeeringAuthorizationsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeVpcPeeringAuthorizationsInput,
    output: DescribeVpcPeeringAuthorizationsOutput,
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
      payload: DescribeVpcPeeringConnectionsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeVpcPeeringConnectionsInput,
    output: DescribeVpcPeeringConnectionsOutput,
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
      payload: GetComputeAccessInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetComputeAccessInput,
    output: GetComputeAccessOutput,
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
      payload: GetComputeAuthTokenInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetComputeAuthTokenInput,
    output: GetComputeAuthTokenOutput,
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
      payload: GetGameSessionLogUrlInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetGameSessionLogUrlInput,
    output: GetGameSessionLogUrlOutput,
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
      payload: GetInstanceAccessInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetInstanceAccessInput,
    output: GetInstanceAccessOutput,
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
      payload: GetPlayerConnectionDetailsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetPlayerConnectionDetailsInput,
    output: GetPlayerConnectionDetailsOutput,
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
      payload: ListAliasesInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListAliasesInput,
    output: ListAliasesOutput,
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
      payload: ListBuildsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListBuildsInput,
    output: ListBuildsOutput,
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
      payload: ListComputeInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListComputeInput,
    output: ListComputeOutput,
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
      payload: ListContainerFleetsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListContainerFleetsInput,
    output: ListContainerFleetsOutput,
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
      payload: ListContainerGroupDefinitionVersionsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListContainerGroupDefinitionVersionsInput,
    output: ListContainerGroupDefinitionVersionsOutput,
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
      payload: ListContainerGroupDefinitionsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListContainerGroupDefinitionsInput,
    output: ListContainerGroupDefinitionsOutput,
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
      payload: ListFleetDeploymentsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListFleetDeploymentsInput,
    output: ListFleetDeploymentsOutput,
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
      payload: ListFleetsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListFleetsInput,
    output: ListFleetsOutput,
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
      payload: ListGameServerGroupsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListGameServerGroupsInput,
    output: ListGameServerGroupsOutput,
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
      payload: ListGameServersInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListGameServersInput,
    output: ListGameServersOutput,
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
      payload: ListLocationsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListLocationsInput,
    output: ListLocationsOutput,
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
      payload: ListScriptsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListScriptsInput,
    output: ListScriptsOutput,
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
      payload: ListTagsForResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponse,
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
      payload: PutScalingPolicyInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutScalingPolicyInput,
    output: PutScalingPolicyOutput,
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
      payload: RegisterComputeInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RegisterComputeInput,
    output: RegisterComputeOutput,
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
      payload: RegisterGameServerInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RegisterGameServerInput,
    output: RegisterGameServerOutput,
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
      payload: RequestUploadCredentialsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RequestUploadCredentialsInput,
    output: RequestUploadCredentialsOutput,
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
      payload: ResolveAliasInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ResolveAliasInput,
    output: ResolveAliasOutput,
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
      payload: ResumeGameServerGroupInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ResumeGameServerGroupInput,
    output: ResumeGameServerGroupOutput,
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
      payload: SearchGameSessionsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: SearchGameSessionsInput,
    output: SearchGameSessionsOutput,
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
      payload: StartFleetActionsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartFleetActionsInput,
    output: StartFleetActionsOutput,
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
      payload: StartGameSessionPlacementInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartGameSessionPlacementInput,
    output: StartGameSessionPlacementOutput,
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
      payload: StartMatchBackfillInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartMatchBackfillInput,
    output: StartMatchBackfillOutput,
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
      payload: StartMatchmakingInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartMatchmakingInput,
    output: StartMatchmakingOutput,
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
      payload: StopFleetActionsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StopFleetActionsInput,
    output: StopFleetActionsOutput,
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
      payload: StopGameSessionPlacementInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StopGameSessionPlacementInput,
    output: StopGameSessionPlacementOutput,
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
      payload: StopMatchmakingInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StopMatchmakingInput,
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
      payload: SuspendGameServerGroupInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: SuspendGameServerGroupInput,
    output: SuspendGameServerGroupOutput,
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
      payload: TagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: TagResourceRequest,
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
      payload: TerminateGameSessionInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: TerminateGameSessionInput,
    output: TerminateGameSessionOutput,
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
      payload: UntagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UntagResourceRequest,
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
      payload: UpdateAliasInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateAliasInput,
    output: UpdateAliasOutput,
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
      payload: UpdateBuildInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateBuildInput,
    output: UpdateBuildOutput,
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
      payload: UpdateContainerFleetInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateContainerFleetInput,
    output: UpdateContainerFleetOutput,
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
      payload: UpdateContainerGroupDefinitionInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateContainerGroupDefinitionInput,
    output: UpdateContainerGroupDefinitionOutput,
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
      payload: UpdateFleetAttributesInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateFleetAttributesInput,
    output: UpdateFleetAttributesOutput,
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
      payload: UpdateFleetCapacityInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateFleetCapacityInput,
    output: UpdateFleetCapacityOutput,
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
      payload: UpdateFleetPortSettingsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateFleetPortSettingsInput,
    output: UpdateFleetPortSettingsOutput,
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
      payload: UpdateGameServerInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateGameServerInput,
    output: UpdateGameServerOutput,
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
      payload: UpdateGameServerGroupInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateGameServerGroupInput,
    output: UpdateGameServerGroupOutput,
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
      payload: UpdateGameSessionInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateGameSessionInput,
    output: UpdateGameSessionOutput,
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
      payload: UpdateGameSessionQueueInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateGameSessionQueueInput,
    output: UpdateGameSessionQueueOutput,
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
      payload: UpdateMatchmakingConfigurationInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateMatchmakingConfigurationInput,
    output: UpdateMatchmakingConfigurationOutput,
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
      payload: UpdateRuntimeConfigurationInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateRuntimeConfigurationInput,
    output: UpdateRuntimeConfigurationOutput,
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
      payload: UpdateScriptInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateScriptInput,
    output: UpdateScriptOutput,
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
      payload: ValidateMatchmakingRuleSetInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ValidateMatchmakingRuleSetInput,
    output: ValidateMatchmakingRuleSetOutput,
    errors: [
      gameLiftErrorInvalidRequestException,
      gameLiftErrorUnsupportedRegionException,
      gameLiftErrorInternalServiceException,
    ],
  }) as const;

/** This API works with the following fleet types: EC2, Anywhere, Container Success means AWS accepted the request. */
export const makeAcceptMatch = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(acceptMatchOperation()),
  );

/** This API works with the following fleet types: EC2 (FleetIQ) */
export const makeClaimGameServer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(claimGameServerOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeCreateAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(createAliasOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere */
export const makeCreateBuild = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(createBuildOperation()),
  );

/** This API works with the following fleet types: Container */
export const makeCreateContainerFleet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(createContainerFleetOperation()),
  );

/** This API works with the following fleet types: Container */
export const makeCreateContainerGroupDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(
      createContainerGroupDefinitionOperation(),
    ),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeCreateFleet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(createFleetOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeCreateFleetLocations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(createFleetLocationsOperation()),
  );

/** This API works with the following fleet types: EC2 (FleetIQ) */
export const makeCreateGameServerGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(createGameServerGroupOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeCreateGameSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(createGameSessionOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeCreateGameSessionQueue = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(createGameSessionQueueOperation()),
  );

/** This API works with the following fleet types: Anywhere */
export const makeCreateLocation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(createLocationOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeCreateMatchmakingConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(
      createMatchmakingConfigurationOperation(),
    ),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeCreateMatchmakingRuleSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(createMatchmakingRuleSetOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeCreatePlayerSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(createPlayerSessionOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeCreatePlayerSessions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(createPlayerSessionsOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere */
export const makeCreateScript = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(createScriptOperation()),
  );

/** This API works with the following fleet types: EC2 */
export const makeCreateVpcPeeringAuthorization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(
      createVpcPeeringAuthorizationOperation(),
    ),
  );

/** This API works with the following fleet types: EC2 Success means AWS accepted the request. */
export const makeCreateVpcPeeringConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(createVpcPeeringConnectionOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container Success means AWS accepted the request. */
export const makeDeleteAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(deleteAliasOperation()),
  );

/** This API works with the following fleet types: EC2 Success means AWS accepted the request. */
export const makeDeleteBuild = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(deleteBuildOperation()),
  );

/** This API works with the following fleet types: Container Success means AWS accepted the request. */
export const makeDeleteContainerFleet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(deleteContainerFleetOperation()),
  );

/** This API works with the following fleet types: Container Success means AWS accepted the request. */
export const makeDeleteContainerGroupDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(
      deleteContainerGroupDefinitionOperation(),
    ),
  );

/** This API works with the following fleet types: EC2, Anywhere Success means AWS accepted the request. */
export const makeDeleteFleet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(deleteFleetOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeDeleteFleetLocations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(deleteFleetLocationsOperation()),
  );

/** This API works with the following fleet types: EC2 (FleetIQ) */
export const makeDeleteGameServerGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(deleteGameServerGroupOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container Success means AWS accepted the request. */
export const makeDeleteGameSessionQueue = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(deleteGameSessionQueueOperation()),
  );

/** This API works with the following fleet types: Anywhere Success means AWS accepted the request. */
export const makeDeleteLocation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(deleteLocationOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container Success means AWS accepted the request. */
export const makeDeleteMatchmakingConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(
      deleteMatchmakingConfigurationOperation(),
    ),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container Success means AWS accepted the request. */
export const makeDeleteMatchmakingRuleSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(deleteMatchmakingRuleSetOperation()),
  );

/** This API works with the following fleet types: EC2, Container Success means AWS accepted the request. */
export const makeDeleteScalingPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(deleteScalingPolicyOperation()),
  );

/** This API works with the following fleet types: EC2 Success means AWS accepted the request. */
export const makeDeleteScript = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(deleteScriptOperation()),
  );

/** This API works with the following fleet types: EC2 Success means AWS accepted the request. */
export const makeDeleteVpcPeeringAuthorization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(
      deleteVpcPeeringAuthorizationOperation(),
    ),
  );

/** This API works with the following fleet types: EC2 Success means AWS accepted the request. */
export const makeDeleteVpcPeeringConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(deleteVpcPeeringConnectionOperation()),
  );

/** This API works with the following fleet types: Anywhere Success means AWS accepted the request. */
export const makeDeregisterCompute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(deregisterComputeOperation()),
  );

/** This API works with the following fleet types: EC2 (FleetIQ) Success means AWS accepted the request. */
export const makeDeregisterGameServer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(deregisterGameServerOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeDescribeAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(describeAliasOperation()),
  );

/** This API works with the following fleet types: EC2 */
export const makeDescribeBuild = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(describeBuildOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeDescribeCompute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(describeComputeOperation()),
  );

/** This API works with the following fleet types: Container */
export const makeDescribeContainerFleet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(describeContainerFleetOperation()),
  );

/** This API works with the following fleet types: Container */
export const makeDescribeContainerGroupDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(
      describeContainerGroupDefinitionOperation(),
    ),
  );

/** This API works with the following fleet types: Container */
export const makeDescribeContainerGroupPortMappings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(
      describeContainerGroupPortMappingsOperation(),
    ),
  );

/** This API works with the following fleet types: EC2 */
export const makeDescribeEC2InstanceLimits = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(describeEC2InstanceLimitsOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere This call returns one page. Use describeFleetAttributesPages to read subsequent pages. */
export const makeDescribeFleetAttributes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(describeFleetAttributesOperation()),
  );

/** This API works with the following fleet types: EC2, Container This call returns one page. Use describeFleetCapacityPages to read subsequent pages. */
export const makeDescribeFleetCapacity = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(describeFleetCapacityOperation()),
  );

/** This API works with the following fleet types: Container */
export const makeDescribeFleetDeployment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(describeFleetDeploymentOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container This call returns one page. Use describeFleetEventsPages to read subsequent pages. */
export const makeDescribeFleetEvents = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(describeFleetEventsOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container This call returns one page. Use describeFleetLocationAttributesPages to read subsequent pages. */
export const makeDescribeFleetLocationAttributes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(
      describeFleetLocationAttributesOperation(),
    ),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeDescribeFleetLocationCapacity = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(
      describeFleetLocationCapacityOperation(),
    ),
  );

/** This API works with the following fleet types: EC2, Anywhere */
export const makeDescribeFleetLocationUtilization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(
      describeFleetLocationUtilizationOperation(),
    ),
  );

/** This API works with the following fleet types: EC2 */
export const makeDescribeFleetPortSettings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(describeFleetPortSettingsOperation()),
  );

/** This API works with the following fleet types: EC2 This call returns one page. Use describeFleetUtilizationPages to read subsequent pages. */
export const makeDescribeFleetUtilization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(describeFleetUtilizationOperation()),
  );

/** This API works with the following fleet types: EC2 (FleetIQ) */
export const makeDescribeGameServer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(describeGameServerOperation()),
  );

/** This API works with the following fleet types: EC2 (FleetIQ) */
export const makeDescribeGameServerGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(describeGameServerGroupOperation()),
  );

/** This API works with the following fleet types: EC2 (FleetIQ) This call returns one page. Use describeGameServerInstancesPages to read subsequent pages. */
export const makeDescribeGameServerInstances = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(describeGameServerInstancesOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container This call returns one page. Use describeGameSessionDetailsPages to read subsequent pages. */
export const makeDescribeGameSessionDetails = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(describeGameSessionDetailsOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeDescribeGameSessionPlacement = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(describeGameSessionPlacementOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container This call returns one page. Use describeGameSessionQueuesPages to read subsequent pages. */
export const makeDescribeGameSessionQueues = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(describeGameSessionQueuesOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container This call returns one page. Use describeGameSessionsPages to read subsequent pages. */
export const makeDescribeGameSessions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(describeGameSessionsOperation()),
  );

/** This API works with the following fleet types: EC2, Container This call returns one page. Use describeInstancesPages to read subsequent pages. */
export const makeDescribeInstances = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(describeInstancesOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeDescribeMatchmaking = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(describeMatchmakingOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container This call returns one page. Use describeMatchmakingConfigurationsPages to read subsequent pages. */
export const makeDescribeMatchmakingConfigurations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(
      describeMatchmakingConfigurationsOperation(),
    ),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container This call returns one page. Use describeMatchmakingRuleSetsPages to read subsequent pages. */
export const makeDescribeMatchmakingRuleSets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(describeMatchmakingRuleSetsOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container This call returns one page. Use describePlayerSessionsPages to read subsequent pages. */
export const makeDescribePlayerSessions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(describePlayerSessionsOperation()),
  );

/** This API works with the following fleet types: EC2 */
export const makeDescribeRuntimeConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(describeRuntimeConfigurationOperation()),
  );

/** This API works with the following fleet types: EC2, Container This call returns one page. Use describeScalingPoliciesPages to read subsequent pages. */
export const makeDescribeScalingPolicies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(describeScalingPoliciesOperation()),
  );

/** This API works with the following fleet types: EC2 */
export const makeDescribeScript = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(describeScriptOperation()),
  );

/** This API works with the following fleet types: EC2 */
export const makeDescribeVpcPeeringAuthorizations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(
      describeVpcPeeringAuthorizationsOperation(),
    ),
  );

/** This API works with the following fleet types: EC2 */
export const makeDescribeVpcPeeringConnections = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(
      describeVpcPeeringConnectionsOperation(),
    ),
  );

/** This API works with the following fleet types: EC2, Container */
export const makeGetComputeAccess = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(getComputeAccessOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeGetComputeAuthToken = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(getComputeAuthTokenOperation()),
  );

/** This API works with the following fleet types: EC2 */
export const makeGetGameSessionLogUrl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(getGameSessionLogUrlOperation()),
  );

/** This API works with the following fleet types: EC2 */
export const makeGetInstanceAccess = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(getInstanceAccessOperation()),
  );

/** This API works with the following fleet types: EC2 (server SDK 5.x or later), Container */
export const makeGetPlayerConnectionDetails = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(getPlayerConnectionDetailsOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container This call returns one page. Use listAliasesPages to read subsequent pages. */
export const makeListAliases = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(listAliasesOperation()),
  );

/** This API works with the following fleet types: EC2 This call returns one page. Use listBuildsPages to read subsequent pages. */
export const makeListBuilds = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(listBuildsOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container This call returns one page. Use listComputePages to read subsequent pages. */
export const makeListCompute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(listComputeOperation()),
  );

/** This API works with the following fleet types: Container This call returns one page. Use listContainerFleetsPages to read subsequent pages. */
export const makeListContainerFleets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(listContainerFleetsOperation()),
  );

/** This API works with the following fleet types: Container This call returns one page. Use listContainerGroupDefinitionVersionsPages to read subsequent pages. */
export const makeListContainerGroupDefinitionVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(
      listContainerGroupDefinitionVersionsOperation(),
    ),
  );

/** This API works with the following fleet types: Container This call returns one page. Use listContainerGroupDefinitionsPages to read subsequent pages. */
export const makeListContainerGroupDefinitions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(
      listContainerGroupDefinitionsOperation(),
    ),
  );

/** This API works with the following fleet types: Container This call returns one page. Use listFleetDeploymentsPages to read subsequent pages. */
export const makeListFleetDeployments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(listFleetDeploymentsOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container This call returns one page. Use listFleetsPages to read subsequent pages. */
export const makeListFleets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(listFleetsOperation()),
  );

/** This API works with the following fleet types: EC2 (FleetIQ) This call returns one page. Use listGameServerGroupsPages to read subsequent pages. */
export const makeListGameServerGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(listGameServerGroupsOperation()),
  );

/** This API works with the following fleet types: EC2 (FleetIQ) This call returns one page. Use listGameServersPages to read subsequent pages. */
export const makeListGameServers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(listGameServersOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container This call returns one page. Use listLocationsPages to read subsequent pages. */
export const makeListLocations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(listLocationsOperation()),
  );

/** This API works with the following fleet types: EC2 This call returns one page. Use listScriptsPages to read subsequent pages. */
export const makeListScripts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(listScriptsOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(listTagsForResourceOperation()),
  );

/** This API works with the following fleet types: EC2, Container */
export const makePutScalingPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(putScalingPolicyOperation()),
  );

/** This API works with the following fleet types: Anywhere */
export const makeRegisterCompute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(registerComputeOperation()),
  );

/** This API works with the following fleet types: EC2 (FleetIQ) */
export const makeRegisterGameServer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(registerGameServerOperation()),
  );

/** This API works with the following fleet types: EC2 */
export const makeRequestUploadCredentials = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(requestUploadCredentialsOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeResolveAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(resolveAliasOperation()),
  );

/** This API works with the following fleet types: EC2 (FleetIQ) */
export const makeResumeGameServerGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(resumeGameServerGroupOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container This call returns one page. Use searchGameSessionsPages to read subsequent pages. */
export const makeSearchGameSessions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(searchGameSessionsOperation()),
  );

/** This API works with the following fleet types: EC2, Container */
export const makeStartFleetActions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(startFleetActionsOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeStartGameSessionPlacement = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(startGameSessionPlacementOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeStartMatchBackfill = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(startMatchBackfillOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeStartMatchmaking = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(startMatchmakingOperation()),
  );

/** This API works with the following fleet types: EC2, Container */
export const makeStopFleetActions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(stopFleetActionsOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeStopGameSessionPlacement = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(stopGameSessionPlacementOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container Success means AWS accepted the request. */
export const makeStopMatchmaking = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(stopMatchmakingOperation()),
  );

/** This API works with the following fleet types: EC2 (FleetIQ) */
export const makeSuspendGameServerGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(suspendGameServerGroupOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(tagResourceOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeTerminateGameSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(terminateGameSessionOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(untagResourceOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeUpdateAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(updateAliasOperation()),
  );

/** This API works with the following fleet types: EC2 */
export const makeUpdateBuild = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(updateBuildOperation()),
  );

/** This API works with the following fleet types: Container */
export const makeUpdateContainerFleet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(updateContainerFleetOperation()),
  );

/** This API works with the following fleet types: Container */
export const makeUpdateContainerGroupDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(
      updateContainerGroupDefinitionOperation(),
    ),
  );

/** This API works with the following fleet types: EC2, Anywhere */
export const makeUpdateFleetAttributes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(updateFleetAttributesOperation()),
  );

/** This API works with the following fleet types: EC2, Container */
export const makeUpdateFleetCapacity = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(updateFleetCapacityOperation()),
  );

/** This API works with the following fleet types: EC2 */
export const makeUpdateFleetPortSettings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(updateFleetPortSettingsOperation()),
  );

/** This API works with the following fleet types: EC2 (FleetIQ) */
export const makeUpdateGameServer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(updateGameServerOperation()),
  );

/** This API works with the following fleet types: EC2 (FleetIQ) */
export const makeUpdateGameServerGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(updateGameServerGroupOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeUpdateGameSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(updateGameSessionOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeUpdateGameSessionQueue = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(updateGameSessionQueueOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeUpdateMatchmakingConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(
      updateMatchmakingConfigurationOperation(),
    ),
  );

/** This API works with the following fleet types: EC2 */
export const makeUpdateRuntimeConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(updateRuntimeConfigurationOperation()),
  );

/** This API works with the following fleet types: EC2 */
export const makeUpdateScript = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(updateScriptOperation()),
  );

/** This API works with the following fleet types: EC2, Anywhere, Container */
export const makeValidateMatchmakingRuleSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftService)(validateMatchmakingRuleSetOperation()),
  );

/** The makeGameLiftClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeGameLiftClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(gameLiftService);
  const bindOperationPages = aws.bindOperationPages(gameLiftService);
  const describeFleetAttributesOperationDefinition =
    describeFleetAttributesOperation();
  const describeFleetCapacityOperationDefinition =
    describeFleetCapacityOperation();
  const describeFleetEventsOperationDefinition = describeFleetEventsOperation();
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
  const listContainerFleetsOperationDefinition = listContainerFleetsOperation();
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
    describeFleetDeployment: bindOperation(describeFleetDeploymentOperation()),
    /** This API works with the following fleet types: EC2, Anywhere, Container This call returns one page. Use describeFleetEventsPages to read subsequent pages. */
    describeFleetEvents: bindOperation(describeFleetEventsOperationDefinition),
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
    describeGameServerGroup: bindOperation(describeGameServerGroupOperation()),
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
    listContainerFleets: bindOperation(listContainerFleetsOperationDefinition),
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
    updateFleetPortSettings: bindOperation(updateFleetPortSettingsOperation()),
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
});
