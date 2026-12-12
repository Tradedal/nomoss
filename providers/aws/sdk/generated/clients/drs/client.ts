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
  AssociateSourceNetworkStackRequest as Schemas_AssociateSourceNetworkStackRequest,
  AssociateSourceNetworkStackResponseContent as Schemas_AssociateSourceNetworkStackResponseContent,
  CancelRecoveryPlanExecutionRequest as Schemas_CancelRecoveryPlanExecutionRequest,
  CancelRecoveryPlanExecutionResponseContent as Schemas_CancelRecoveryPlanExecutionResponseContent,
  ConflictException as Schemas_ConflictException,
  CreateExtendedSourceServerRequest as Schemas_CreateExtendedSourceServerRequest,
  CreateExtendedSourceServerResponseContent as Schemas_CreateExtendedSourceServerResponseContent,
  CreateLaunchConfigurationTemplateRequest as Schemas_CreateLaunchConfigurationTemplateRequest,
  CreateLaunchConfigurationTemplateResponseContent as Schemas_CreateLaunchConfigurationTemplateResponseContent,
  CreateRecoveryPlanRequest as Schemas_CreateRecoveryPlanRequest,
  CreateRecoveryPlanResponseContent as Schemas_CreateRecoveryPlanResponseContent,
  CreateRecoveryPlanStepRequest as Schemas_CreateRecoveryPlanStepRequest,
  CreateRecoveryPlanStepResponseContent as Schemas_CreateRecoveryPlanStepResponseContent,
  CreateReplicationConfigurationTemplateRequest as Schemas_CreateReplicationConfigurationTemplateRequest,
  CreateReplicationConfigurationTemplateResponseContent as Schemas_CreateReplicationConfigurationTemplateResponseContent,
  CreateSourceNetworkRequest as Schemas_CreateSourceNetworkRequest,
  CreateSourceNetworkResponseContent as Schemas_CreateSourceNetworkResponseContent,
  DeleteJobRequest as Schemas_DeleteJobRequest,
  DeleteLaunchActionRequest as Schemas_DeleteLaunchActionRequest,
  DeleteLaunchConfigurationTemplateRequest as Schemas_DeleteLaunchConfigurationTemplateRequest,
  DeleteRecoveryInstanceRequest as Schemas_DeleteRecoveryInstanceRequest,
  DeleteRecoveryPlanExecutionRequest as Schemas_DeleteRecoveryPlanExecutionRequest,
  DeleteRecoveryPlanExecutionResponseContent as Schemas_DeleteRecoveryPlanExecutionResponseContent,
  DeleteRecoveryPlanRequest as Schemas_DeleteRecoveryPlanRequest,
  DeleteRecoveryPlanResponseContent as Schemas_DeleteRecoveryPlanResponseContent,
  DeleteRecoveryPlanStepRequest as Schemas_DeleteRecoveryPlanStepRequest,
  DeleteRecoveryPlanStepResponseContent as Schemas_DeleteRecoveryPlanStepResponseContent,
  DeleteReplicationConfigurationTemplateRequest as Schemas_DeleteReplicationConfigurationTemplateRequest,
  DeleteSourceNetworkRequest as Schemas_DeleteSourceNetworkRequest,
  DeleteSourceServerRequest as Schemas_DeleteSourceServerRequest,
  DescribeJobLogItemsRequest as Schemas_DescribeJobLogItemsRequest,
  DescribeJobLogItemsResponseContent as Schemas_DescribeJobLogItemsResponseContent,
  DescribeJobsRequest as Schemas_DescribeJobsRequest,
  DescribeJobsResponseContent as Schemas_DescribeJobsResponseContent,
  DescribeLaunchConfigurationTemplatesRequest as Schemas_DescribeLaunchConfigurationTemplatesRequest,
  DescribeLaunchConfigurationTemplatesResponseContent as Schemas_DescribeLaunchConfigurationTemplatesResponseContent,
  DescribeRecoveryInstancesRequest as Schemas_DescribeRecoveryInstancesRequest,
  DescribeRecoveryInstancesResponseContent as Schemas_DescribeRecoveryInstancesResponseContent,
  DescribeRecoverySnapshotsRequest as Schemas_DescribeRecoverySnapshotsRequest,
  DescribeRecoverySnapshotsResponseContent as Schemas_DescribeRecoverySnapshotsResponseContent,
  DescribeReplicationConfigurationTemplatesRequest as Schemas_DescribeReplicationConfigurationTemplatesRequest,
  DescribeReplicationConfigurationTemplatesResponseContent as Schemas_DescribeReplicationConfigurationTemplatesResponseContent,
  DescribeSourceNetworksRequest as Schemas_DescribeSourceNetworksRequest,
  DescribeSourceNetworksResponseContent as Schemas_DescribeSourceNetworksResponseContent,
  DescribeSourceServersRequest as Schemas_DescribeSourceServersRequest,
  DescribeSourceServersResponseContent as Schemas_DescribeSourceServersResponseContent,
  DisconnectRecoveryInstanceRequest as Schemas_DisconnectRecoveryInstanceRequest,
  DisconnectSourceServerRequest as Schemas_DisconnectSourceServerRequest,
  DisconnectSourceServerResponseContent as Schemas_DisconnectSourceServerResponseContent,
  ExportSourceNetworkCfnTemplateRequest as Schemas_ExportSourceNetworkCfnTemplateRequest,
  ExportSourceNetworkCfnTemplateResponseContent as Schemas_ExportSourceNetworkCfnTemplateResponseContent,
  GetFailbackReplicationConfigurationRequest as Schemas_GetFailbackReplicationConfigurationRequest,
  GetFailbackReplicationConfigurationResponseContent as Schemas_GetFailbackReplicationConfigurationResponseContent,
  GetLaunchConfigurationRequest as Schemas_GetLaunchConfigurationRequest,
  GetLaunchConfigurationResponseContent as Schemas_GetLaunchConfigurationResponseContent,
  GetRecoveryPlanExecutionRequest as Schemas_GetRecoveryPlanExecutionRequest,
  GetRecoveryPlanExecutionResponseContent as Schemas_GetRecoveryPlanExecutionResponseContent,
  GetRecoveryPlanExecutionStepRequest as Schemas_GetRecoveryPlanExecutionStepRequest,
  GetRecoveryPlanExecutionStepResponseContent as Schemas_GetRecoveryPlanExecutionStepResponseContent,
  GetRecoveryPlanRequest as Schemas_GetRecoveryPlanRequest,
  GetRecoveryPlanResponseContent as Schemas_GetRecoveryPlanResponseContent,
  GetRecoveryPlanStepRequest as Schemas_GetRecoveryPlanStepRequest,
  GetRecoveryPlanStepResponseContent as Schemas_GetRecoveryPlanStepResponseContent,
  GetReplicationConfigurationRequest as Schemas_GetReplicationConfigurationRequest,
  GetReplicationConfigurationResponseContent as Schemas_GetReplicationConfigurationResponseContent,
  InitializeServiceRequest as Schemas_InitializeServiceRequest,
  InternalServerException as Schemas_InternalServerException,
  ListExtensibleSourceServersRequest as Schemas_ListExtensibleSourceServersRequest,
  ListExtensibleSourceServersResponseContent as Schemas_ListExtensibleSourceServersResponseContent,
  ListLaunchActionsRequest as Schemas_ListLaunchActionsRequest,
  ListLaunchActionsResponseContent as Schemas_ListLaunchActionsResponseContent,
  ListRecoveryPlanExecutionStepsRequest as Schemas_ListRecoveryPlanExecutionStepsRequest,
  ListRecoveryPlanExecutionStepsResponseContent as Schemas_ListRecoveryPlanExecutionStepsResponseContent,
  ListRecoveryPlanExecutionsRequest as Schemas_ListRecoveryPlanExecutionsRequest,
  ListRecoveryPlanExecutionsResponseContent as Schemas_ListRecoveryPlanExecutionsResponseContent,
  ListRecoveryPlanStepsRequest as Schemas_ListRecoveryPlanStepsRequest,
  ListRecoveryPlanStepsResponseContent as Schemas_ListRecoveryPlanStepsResponseContent,
  ListRecoveryPlansRequest as Schemas_ListRecoveryPlansRequest,
  ListRecoveryPlansResponseContent as Schemas_ListRecoveryPlansResponseContent,
  ListStagingAccountsRequest as Schemas_ListStagingAccountsRequest,
  ListStagingAccountsResponseContent as Schemas_ListStagingAccountsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  PutLaunchActionRequest as Schemas_PutLaunchActionRequest,
  PutLaunchActionResponseContent as Schemas_PutLaunchActionResponseContent,
  ReorderRecoveryPlanStepsRequest as Schemas_ReorderRecoveryPlanStepsRequest,
  ReorderRecoveryPlanStepsResponseContent as Schemas_ReorderRecoveryPlanStepsResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  RetryDataReplicationRequest as Schemas_RetryDataReplicationRequest,
  RetryDataReplicationResponseContent as Schemas_RetryDataReplicationResponseContent,
  RetryRecoveryPlanExecutionStepRequest as Schemas_RetryRecoveryPlanExecutionStepRequest,
  RetryRecoveryPlanExecutionStepResponseContent as Schemas_RetryRecoveryPlanExecutionStepResponseContent,
  ReverseReplicationRequest as Schemas_ReverseReplicationRequest,
  ReverseReplicationResponseContent as Schemas_ReverseReplicationResponseContent,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartFailbackLaunchRequest as Schemas_StartFailbackLaunchRequest,
  StartFailbackLaunchResponseContent as Schemas_StartFailbackLaunchResponseContent,
  StartRecoveryPlanExecutionRequest as Schemas_StartRecoveryPlanExecutionRequest,
  StartRecoveryPlanExecutionResponseContent as Schemas_StartRecoveryPlanExecutionResponseContent,
  StartRecoveryRequest as Schemas_StartRecoveryRequest,
  StartRecoveryResponseContent as Schemas_StartRecoveryResponseContent,
  StartReplicationRequest as Schemas_StartReplicationRequest,
  StartReplicationResponseContent as Schemas_StartReplicationResponseContent,
  StartSourceNetworkRecoveryRequest as Schemas_StartSourceNetworkRecoveryRequest,
  StartSourceNetworkRecoveryResponseContent as Schemas_StartSourceNetworkRecoveryResponseContent,
  StartSourceNetworkReplicationRequest as Schemas_StartSourceNetworkReplicationRequest,
  StartSourceNetworkReplicationResponseContent as Schemas_StartSourceNetworkReplicationResponseContent,
  StopFailbackRequest as Schemas_StopFailbackRequest,
  StopReplicationRequest as Schemas_StopReplicationRequest,
  StopReplicationResponseContent as Schemas_StopReplicationResponseContent,
  StopSourceNetworkReplicationRequest as Schemas_StopSourceNetworkReplicationRequest,
  StopSourceNetworkReplicationResponseContent as Schemas_StopSourceNetworkReplicationResponseContent,
  TagResourceRequest as Schemas_TagResourceRequest,
  TerminateRecoveryInstancesRequest as Schemas_TerminateRecoveryInstancesRequest,
  TerminateRecoveryInstancesResponseContent as Schemas_TerminateRecoveryInstancesResponseContent,
  ThrottlingException as Schemas_ThrottlingException,
  UninitializedAccountException as Schemas_UninitializedAccountException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateFailbackReplicationConfigurationRequest as Schemas_UpdateFailbackReplicationConfigurationRequest,
  UpdateLaunchConfigurationRequest as Schemas_UpdateLaunchConfigurationRequest,
  UpdateLaunchConfigurationResponseContent as Schemas_UpdateLaunchConfigurationResponseContent,
  UpdateLaunchConfigurationTemplateRequest as Schemas_UpdateLaunchConfigurationTemplateRequest,
  UpdateLaunchConfigurationTemplateResponseContent as Schemas_UpdateLaunchConfigurationTemplateResponseContent,
  UpdateRecoveryPlanExecutionStepRequest as Schemas_UpdateRecoveryPlanExecutionStepRequest,
  UpdateRecoveryPlanExecutionStepResponseContent as Schemas_UpdateRecoveryPlanExecutionStepResponseContent,
  UpdateRecoveryPlanRequest as Schemas_UpdateRecoveryPlanRequest,
  UpdateRecoveryPlanResponseContent as Schemas_UpdateRecoveryPlanResponseContent,
  UpdateRecoveryPlanStepRequest as Schemas_UpdateRecoveryPlanStepRequest,
  UpdateRecoveryPlanStepResponseContent as Schemas_UpdateRecoveryPlanStepResponseContent,
  UpdateReplicationConfigurationRequest as Schemas_UpdateReplicationConfigurationRequest,
  UpdateReplicationConfigurationResponseContent as Schemas_UpdateReplicationConfigurationResponseContent,
  UpdateReplicationConfigurationTemplateRequest as Schemas_UpdateReplicationConfigurationTemplateRequest,
  UpdateReplicationConfigurationTemplateResponseContent as Schemas_UpdateReplicationConfigurationTemplateResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const drsService: AwsServiceDefinition = {
  service: "com.amazonaws.drs#ElasticDisasterRecoveryService",
  version: "2020-02-26",
  protocol: "restJson1",
  signingName: "drs",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://drs.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://drs.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://drs.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://drs.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://drs.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://drs.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://drs-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://drs-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://drs-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://drs-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://drs-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://drs-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://drs.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://drs.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://drs.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://drs.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://drs.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://drs.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://drs-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://drs-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://drs-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://drs-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://drs-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://drs-fips.{region}.api.amazonwebservices.eu",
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

const drsErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const drsErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const drsErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const drsErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const drsErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const drsErrorUninitializedAccountException = {
  name: "UninitializedAccountException",
  retryable: null,
  schema: Schemas_UninitializedAccountException,
};

const drsErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const drsErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const associateSourceNetworkStackOperation = () =>
  ({
    name: "AssociateSourceNetworkStack",
    method: "POST",
    path: "/AssociateSourceNetworkStack",
    rest: {
      status: 202,
    },
    requestFields: {
      payload: Schemas_AssociateSourceNetworkStackRequest.mapFields(
        FxStruct_pick(["cfnStackName", "sourceNetworkID"]),
      ),
    },
    input: Schemas_AssociateSourceNetworkStackRequest,
    output: Schemas_AssociateSourceNetworkStackResponseContent,
    errors: [
      drsErrorConflictException,
      drsErrorInternalServerException,
      drsErrorResourceNotFoundException,
      drsErrorServiceQuotaExceededException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
      drsErrorValidationException,
    ],
  }) as const;

const cancelRecoveryPlanExecutionOperation = () =>
  ({
    name: "CancelRecoveryPlanExecution",
    method: "POST",
    path: "/CancelRecoveryPlanExecution",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CancelRecoveryPlanExecutionRequest.mapFields(
        FxStruct_pick(["recoveryPlanExecutionArn"]),
      ),
    },
    input: Schemas_CancelRecoveryPlanExecutionRequest,
    output: Schemas_CancelRecoveryPlanExecutionResponseContent,
    errors: [
      drsErrorAccessDeniedException,
      drsErrorConflictException,
      drsErrorInternalServerException,
      drsErrorResourceNotFoundException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
      drsErrorValidationException,
    ],
  }) as const;

const createExtendedSourceServerOperation = () =>
  ({
    name: "CreateExtendedSourceServer",
    method: "POST",
    path: "/CreateExtendedSourceServer",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateExtendedSourceServerRequest.mapFields(
        FxStruct_pick(["sourceServerArn", "tags"]),
      ),
    },
    input: Schemas_CreateExtendedSourceServerRequest,
    output: Schemas_CreateExtendedSourceServerResponseContent,
    errors: [
      drsErrorAccessDeniedException,
      drsErrorInternalServerException,
      drsErrorResourceNotFoundException,
      drsErrorServiceQuotaExceededException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
      drsErrorValidationException,
    ],
  }) as const;

const createLaunchConfigurationTemplateOperation = () =>
  ({
    name: "CreateLaunchConfigurationTemplate",
    method: "POST",
    path: "/CreateLaunchConfigurationTemplate",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateLaunchConfigurationTemplateRequest.mapFields(
        FxStruct_pick([
          "launchIntoSourceInstance",
          "copyPrivateIp",
          "recoveryMode",
          "targetInstanceTypeRightSizingMethod",
          "copyTags",
          "launchDisposition",
          "exportBucketArn",
          "postLaunchEnabled",
          "licensing",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateLaunchConfigurationTemplateRequest,
    output: Schemas_CreateLaunchConfigurationTemplateResponseContent,
    errors: [
      drsErrorAccessDeniedException,
      drsErrorInternalServerException,
      drsErrorServiceQuotaExceededException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
      drsErrorValidationException,
    ],
  }) as const;

const createRecoveryPlanOperation = () =>
  ({
    name: "CreateRecoveryPlan",
    method: "POST",
    path: "/CreateRecoveryPlan",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateRecoveryPlanRequest.mapFields(
        FxStruct_pick(["clientToken", "name", "description", "tags"]),
      ),
    },
    input: Schemas_CreateRecoveryPlanRequest,
    output: Schemas_CreateRecoveryPlanResponseContent,
    errors: [
      drsErrorAccessDeniedException,
      drsErrorConflictException,
      drsErrorInternalServerException,
      drsErrorServiceQuotaExceededException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
      drsErrorValidationException,
    ],
  }) as const;

const createRecoveryPlanStepOperation = () =>
  ({
    name: "CreateRecoveryPlanStep",
    method: "POST",
    path: "/CreateRecoveryPlanStep",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateRecoveryPlanStepRequest.mapFields(
        FxStruct_pick([
          "recoveryPlanArn",
          "stepName",
          "configuration",
          "clientToken",
          "stepOrder",
        ]),
      ),
    },
    input: Schemas_CreateRecoveryPlanStepRequest,
    output: Schemas_CreateRecoveryPlanStepResponseContent,
    errors: [
      drsErrorAccessDeniedException,
      drsErrorConflictException,
      drsErrorInternalServerException,
      drsErrorResourceNotFoundException,
      drsErrorServiceQuotaExceededException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
      drsErrorValidationException,
    ],
  }) as const;

const createReplicationConfigurationTemplateOperation = () =>
  ({
    name: "CreateReplicationConfigurationTemplate",
    method: "POST",
    path: "/CreateReplicationConfigurationTemplate",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateReplicationConfigurationTemplateRequest.mapFields(
        FxStruct_pick([
          "ebsEncryption",
          "stagingAreaSubnetId",
          "useDedicatedReplicationServer",
          "associateDefaultSecurityGroup",
          "replicationServersSecurityGroupsIDs",
          "autoReplicateNewDisks",
          "replicationServerInstanceType",
          "tags",
          "ebsEncryptionKeyArn",
          "dataPlaneRouting",
          "bandwidthThrottling",
          "createPublicIP",
          "internetProtocol",
          "pitPolicy",
          "defaultLargeStagingDiskType",
          "stagingAreaTags",
        ]),
      ),
    },
    input: Schemas_CreateReplicationConfigurationTemplateRequest,
    output: Schemas_CreateReplicationConfigurationTemplateResponseContent,
    errors: [
      drsErrorAccessDeniedException,
      drsErrorInternalServerException,
      drsErrorServiceQuotaExceededException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
      drsErrorValidationException,
    ],
  }) as const;

const createSourceNetworkOperation = () =>
  ({
    name: "CreateSourceNetwork",
    method: "POST",
    path: "/CreateSourceNetwork",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateSourceNetworkRequest.mapFields(
        FxStruct_pick(["originRegion", "vpcID", "originAccountID", "tags"]),
      ),
    },
    input: Schemas_CreateSourceNetworkRequest,
    output: Schemas_CreateSourceNetworkResponseContent,
    errors: [
      drsErrorConflictException,
      drsErrorInternalServerException,
      drsErrorResourceNotFoundException,
      drsErrorServiceQuotaExceededException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
      drsErrorValidationException,
    ],
  }) as const;

const deleteJobOperation = () =>
  ({
    name: "DeleteJob",
    method: "POST",
    path: "/DeleteJob",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: Schemas_DeleteJobRequest.mapFields(FxStruct_pick(["jobID"])),
    },
    input: Schemas_DeleteJobRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      drsErrorConflictException,
      drsErrorInternalServerException,
      drsErrorResourceNotFoundException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
    ],
  }) as const;

const deleteLaunchActionOperation = () =>
  ({
    name: "DeleteLaunchAction",
    method: "POST",
    path: "/DeleteLaunchAction",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: Schemas_DeleteLaunchActionRequest.mapFields(
        FxStruct_pick(["resourceId", "actionId"]),
      ),
    },
    input: Schemas_DeleteLaunchActionRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      drsErrorInternalServerException,
      drsErrorResourceNotFoundException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
      drsErrorValidationException,
    ],
  }) as const;

const deleteLaunchConfigurationTemplateOperation = () =>
  ({
    name: "DeleteLaunchConfigurationTemplate",
    method: "POST",
    path: "/DeleteLaunchConfigurationTemplate",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: Schemas_DeleteLaunchConfigurationTemplateRequest.mapFields(
        FxStruct_pick(["launchConfigurationTemplateID"]),
      ),
    },
    input: Schemas_DeleteLaunchConfigurationTemplateRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      drsErrorConflictException,
      drsErrorInternalServerException,
      drsErrorResourceNotFoundException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
    ],
  }) as const;

const deleteRecoveryInstanceOperation = () =>
  ({
    name: "DeleteRecoveryInstance",
    method: "POST",
    path: "/DeleteRecoveryInstance",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteRecoveryInstanceRequest.mapFields(
        FxStruct_pick(["recoveryInstanceID"]),
      ),
    },
    input: Schemas_DeleteRecoveryInstanceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      drsErrorAccessDeniedException,
      drsErrorConflictException,
      drsErrorInternalServerException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
    ],
  }) as const;

const deleteRecoveryPlanOperation = () =>
  ({
    name: "DeleteRecoveryPlan",
    method: "POST",
    path: "/DeleteRecoveryPlan",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteRecoveryPlanRequest.mapFields(
        FxStruct_pick(["recoveryPlanArn"]),
      ),
    },
    input: Schemas_DeleteRecoveryPlanRequest,
    output: Schemas_DeleteRecoveryPlanResponseContent,
    errors: [
      drsErrorAccessDeniedException,
      drsErrorConflictException,
      drsErrorInternalServerException,
      drsErrorResourceNotFoundException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
      drsErrorValidationException,
    ],
  }) as const;

const deleteRecoveryPlanExecutionOperation = () =>
  ({
    name: "DeleteRecoveryPlanExecution",
    method: "POST",
    path: "/DeleteRecoveryPlanExecution",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteRecoveryPlanExecutionRequest.mapFields(
        FxStruct_pick(["recoveryPlanExecutionArn"]),
      ),
    },
    input: Schemas_DeleteRecoveryPlanExecutionRequest,
    output: Schemas_DeleteRecoveryPlanExecutionResponseContent,
    errors: [
      drsErrorAccessDeniedException,
      drsErrorConflictException,
      drsErrorInternalServerException,
      drsErrorResourceNotFoundException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
      drsErrorValidationException,
    ],
  }) as const;

const deleteRecoveryPlanStepOperation = () =>
  ({
    name: "DeleteRecoveryPlanStep",
    method: "POST",
    path: "/DeleteRecoveryPlanStep",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteRecoveryPlanStepRequest.mapFields(
        FxStruct_pick(["recoveryPlanStepArn"]),
      ),
    },
    input: Schemas_DeleteRecoveryPlanStepRequest,
    output: Schemas_DeleteRecoveryPlanStepResponseContent,
    errors: [
      drsErrorAccessDeniedException,
      drsErrorConflictException,
      drsErrorInternalServerException,
      drsErrorResourceNotFoundException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
      drsErrorValidationException,
    ],
  }) as const;

const deleteReplicationConfigurationTemplateOperation = () =>
  ({
    name: "DeleteReplicationConfigurationTemplate",
    method: "POST",
    path: "/DeleteReplicationConfigurationTemplate",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: Schemas_DeleteReplicationConfigurationTemplateRequest.mapFields(
        FxStruct_pick(["replicationConfigurationTemplateID"]),
      ),
    },
    input: Schemas_DeleteReplicationConfigurationTemplateRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      drsErrorConflictException,
      drsErrorInternalServerException,
      drsErrorResourceNotFoundException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
    ],
  }) as const;

const deleteSourceNetworkOperation = () =>
  ({
    name: "DeleteSourceNetwork",
    method: "POST",
    path: "/DeleteSourceNetwork",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: Schemas_DeleteSourceNetworkRequest.mapFields(
        FxStruct_pick(["sourceNetworkID"]),
      ),
    },
    input: Schemas_DeleteSourceNetworkRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      drsErrorConflictException,
      drsErrorInternalServerException,
      drsErrorResourceNotFoundException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
    ],
  }) as const;

const deleteSourceServerOperation = () =>
  ({
    name: "DeleteSourceServer",
    method: "POST",
    path: "/DeleteSourceServer",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: Schemas_DeleteSourceServerRequest.mapFields(
        FxStruct_pick(["sourceServerID"]),
      ),
    },
    input: Schemas_DeleteSourceServerRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      drsErrorConflictException,
      drsErrorInternalServerException,
      drsErrorResourceNotFoundException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
    ],
  }) as const;

const describeJobLogItemsOperation = () =>
  ({
    name: "DescribeJobLogItems",
    method: "POST",
    path: "/DescribeJobLogItems",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribeJobLogItemsRequest.mapFields(
        FxStruct_pick(["jobID", "maxResults", "nextToken"]),
      ),
    },
    input: Schemas_DescribeJobLogItemsRequest,
    output: Schemas_DescribeJobLogItemsResponseContent,
    errors: [
      drsErrorInternalServerException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
      drsErrorValidationException,
    ],
  }) as const;

const describeJobsOperation = () =>
  ({
    name: "DescribeJobs",
    method: "POST",
    path: "/DescribeJobs",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribeJobsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "filters"]),
      ),
    },
    input: Schemas_DescribeJobsRequest,
    output: Schemas_DescribeJobsResponseContent,
    errors: [
      drsErrorInternalServerException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
      drsErrorValidationException,
    ],
  }) as const;

const describeLaunchConfigurationTemplatesOperation = () =>
  ({
    name: "DescribeLaunchConfigurationTemplates",
    method: "POST",
    path: "/DescribeLaunchConfigurationTemplates",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribeLaunchConfigurationTemplatesRequest.mapFields(
        FxStruct_pick([
          "launchConfigurationTemplateIDs",
          "maxResults",
          "nextToken",
        ]),
      ),
    },
    input: Schemas_DescribeLaunchConfigurationTemplatesRequest,
    output: Schemas_DescribeLaunchConfigurationTemplatesResponseContent,
    errors: [
      drsErrorInternalServerException,
      drsErrorResourceNotFoundException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
      drsErrorValidationException,
    ],
  }) as const;

const describeRecoveryInstancesOperation = () =>
  ({
    name: "DescribeRecoveryInstances",
    method: "POST",
    path: "/DescribeRecoveryInstances",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribeRecoveryInstancesRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "filters"]),
      ),
    },
    input: Schemas_DescribeRecoveryInstancesRequest,
    output: Schemas_DescribeRecoveryInstancesResponseContent,
    errors: [
      drsErrorAccessDeniedException,
      drsErrorInternalServerException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
    ],
  }) as const;

const describeRecoverySnapshotsOperation = () =>
  ({
    name: "DescribeRecoverySnapshots",
    method: "POST",
    path: "/DescribeRecoverySnapshots",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribeRecoverySnapshotsRequest.mapFields(
        FxStruct_pick([
          "sourceServerID",
          "maxResults",
          "nextToken",
          "filters",
          "order",
        ]),
      ),
    },
    input: Schemas_DescribeRecoverySnapshotsRequest,
    output: Schemas_DescribeRecoverySnapshotsResponseContent,
    errors: [
      drsErrorAccessDeniedException,
      drsErrorInternalServerException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
      drsErrorValidationException,
    ],
  }) as const;

const describeReplicationConfigurationTemplatesOperation = () =>
  ({
    name: "DescribeReplicationConfigurationTemplates",
    method: "POST",
    path: "/DescribeReplicationConfigurationTemplates",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload:
        Schemas_DescribeReplicationConfigurationTemplatesRequest.mapFields(
          FxStruct_pick([
            "replicationConfigurationTemplateIDs",
            "maxResults",
            "nextToken",
          ]),
        ),
    },
    input: Schemas_DescribeReplicationConfigurationTemplatesRequest,
    output: Schemas_DescribeReplicationConfigurationTemplatesResponseContent,
    errors: [
      drsErrorInternalServerException,
      drsErrorResourceNotFoundException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
      drsErrorValidationException,
    ],
  }) as const;

const describeSourceNetworksOperation = () =>
  ({
    name: "DescribeSourceNetworks",
    method: "POST",
    path: "/DescribeSourceNetworks",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribeSourceNetworksRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "filters"]),
      ),
    },
    input: Schemas_DescribeSourceNetworksRequest,
    output: Schemas_DescribeSourceNetworksResponseContent,
    errors: [
      drsErrorInternalServerException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
      drsErrorValidationException,
    ],
  }) as const;

const describeSourceServersOperation = () =>
  ({
    name: "DescribeSourceServers",
    method: "POST",
    path: "/DescribeSourceServers",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribeSourceServersRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "filters"]),
      ),
    },
    input: Schemas_DescribeSourceServersRequest,
    output: Schemas_DescribeSourceServersResponseContent,
    errors: [
      drsErrorInternalServerException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
      drsErrorValidationException,
    ],
  }) as const;

const disconnectRecoveryInstanceOperation = () =>
  ({
    name: "DisconnectRecoveryInstance",
    method: "POST",
    path: "/DisconnectRecoveryInstance",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DisconnectRecoveryInstanceRequest.mapFields(
        FxStruct_pick(["recoveryInstanceID"]),
      ),
    },
    input: Schemas_DisconnectRecoveryInstanceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      drsErrorAccessDeniedException,
      drsErrorConflictException,
      drsErrorInternalServerException,
      drsErrorResourceNotFoundException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
    ],
  }) as const;

const disconnectSourceServerOperation = () =>
  ({
    name: "DisconnectSourceServer",
    method: "POST",
    path: "/DisconnectSourceServer",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DisconnectSourceServerRequest.mapFields(
        FxStruct_pick(["sourceServerID"]),
      ),
    },
    input: Schemas_DisconnectSourceServerRequest,
    output: Schemas_DisconnectSourceServerResponseContent,
    errors: [
      drsErrorConflictException,
      drsErrorInternalServerException,
      drsErrorResourceNotFoundException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
    ],
  }) as const;

const exportSourceNetworkCfnTemplateOperation = () =>
  ({
    name: "ExportSourceNetworkCfnTemplate",
    method: "POST",
    path: "/ExportSourceNetworkCfnTemplate",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ExportSourceNetworkCfnTemplateRequest.mapFields(
        FxStruct_pick(["sourceNetworkID"]),
      ),
    },
    input: Schemas_ExportSourceNetworkCfnTemplateRequest,
    output: Schemas_ExportSourceNetworkCfnTemplateResponseContent,
    errors: [
      drsErrorConflictException,
      drsErrorInternalServerException,
      drsErrorResourceNotFoundException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
      drsErrorValidationException,
    ],
  }) as const;

const getFailbackReplicationConfigurationOperation = () =>
  ({
    name: "GetFailbackReplicationConfiguration",
    method: "POST",
    path: "/GetFailbackReplicationConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetFailbackReplicationConfigurationRequest.mapFields(
        FxStruct_pick(["recoveryInstanceID"]),
      ),
    },
    input: Schemas_GetFailbackReplicationConfigurationRequest,
    output: Schemas_GetFailbackReplicationConfigurationResponseContent,
    errors: [
      drsErrorInternalServerException,
      drsErrorResourceNotFoundException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
    ],
  }) as const;

const getLaunchConfigurationOperation = () =>
  ({
    name: "GetLaunchConfiguration",
    method: "POST",
    path: "/GetLaunchConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetLaunchConfigurationRequest.mapFields(
        FxStruct_pick(["sourceServerID"]),
      ),
    },
    input: Schemas_GetLaunchConfigurationRequest,
    output: Schemas_GetLaunchConfigurationResponseContent,
    errors: [
      drsErrorInternalServerException,
      drsErrorResourceNotFoundException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
    ],
  }) as const;

const getRecoveryPlanOperation = () =>
  ({
    name: "GetRecoveryPlan",
    method: "POST",
    path: "/GetRecoveryPlan",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetRecoveryPlanRequest.mapFields(
        FxStruct_pick(["recoveryPlanArn"]),
      ),
    },
    input: Schemas_GetRecoveryPlanRequest,
    output: Schemas_GetRecoveryPlanResponseContent,
    errors: [
      drsErrorAccessDeniedException,
      drsErrorInternalServerException,
      drsErrorResourceNotFoundException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
      drsErrorValidationException,
    ],
  }) as const;

const getRecoveryPlanExecutionOperation = () =>
  ({
    name: "GetRecoveryPlanExecution",
    method: "POST",
    path: "/GetRecoveryPlanExecution",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetRecoveryPlanExecutionRequest.mapFields(
        FxStruct_pick(["recoveryPlanExecutionArn"]),
      ),
    },
    input: Schemas_GetRecoveryPlanExecutionRequest,
    output: Schemas_GetRecoveryPlanExecutionResponseContent,
    errors: [
      drsErrorAccessDeniedException,
      drsErrorInternalServerException,
      drsErrorResourceNotFoundException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
      drsErrorValidationException,
    ],
  }) as const;

const getRecoveryPlanExecutionStepOperation = () =>
  ({
    name: "GetRecoveryPlanExecutionStep",
    method: "POST",
    path: "/GetRecoveryPlanExecutionStep",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetRecoveryPlanExecutionStepRequest.mapFields(
        FxStruct_pick(["recoveryPlanExecutionStepArn"]),
      ),
    },
    input: Schemas_GetRecoveryPlanExecutionStepRequest,
    output: Schemas_GetRecoveryPlanExecutionStepResponseContent,
    errors: [
      drsErrorAccessDeniedException,
      drsErrorInternalServerException,
      drsErrorResourceNotFoundException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
      drsErrorValidationException,
    ],
  }) as const;

const getRecoveryPlanStepOperation = () =>
  ({
    name: "GetRecoveryPlanStep",
    method: "POST",
    path: "/GetRecoveryPlanStep",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetRecoveryPlanStepRequest.mapFields(
        FxStruct_pick(["recoveryPlanStepArn"]),
      ),
    },
    input: Schemas_GetRecoveryPlanStepRequest,
    output: Schemas_GetRecoveryPlanStepResponseContent,
    errors: [
      drsErrorAccessDeniedException,
      drsErrorInternalServerException,
      drsErrorResourceNotFoundException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
      drsErrorValidationException,
    ],
  }) as const;

const getReplicationConfigurationOperation = () =>
  ({
    name: "GetReplicationConfiguration",
    method: "POST",
    path: "/GetReplicationConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetReplicationConfigurationRequest.mapFields(
        FxStruct_pick(["sourceServerID"]),
      ),
    },
    input: Schemas_GetReplicationConfigurationRequest,
    output: Schemas_GetReplicationConfigurationResponseContent,
    errors: [
      drsErrorAccessDeniedException,
      drsErrorInternalServerException,
      drsErrorResourceNotFoundException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
    ],
  }) as const;

const initializeServiceOperation = () =>
  ({
    name: "InitializeService",
    method: "POST",
    path: "/InitializeService",
    rest: {
      status: 204,
    },
    requestFields: {},
    input: Schemas_InitializeServiceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      drsErrorAccessDeniedException,
      drsErrorInternalServerException,
      drsErrorThrottlingException,
      drsErrorValidationException,
    ],
  }) as const;

const listExtensibleSourceServersOperation = () =>
  ({
    name: "ListExtensibleSourceServers",
    method: "POST",
    path: "/ListExtensibleSourceServers",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListExtensibleSourceServersRequest.mapFields(
        FxStruct_pick(["stagingAccountID", "maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListExtensibleSourceServersRequest,
    output: Schemas_ListExtensibleSourceServersResponseContent,
    errors: [
      drsErrorAccessDeniedException,
      drsErrorInternalServerException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
      drsErrorValidationException,
    ],
  }) as const;

const listLaunchActionsOperation = () =>
  ({
    name: "ListLaunchActions",
    method: "POST",
    path: "/ListLaunchActions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListLaunchActionsRequest.mapFields(
        FxStruct_pick(["resourceId", "maxResults", "nextToken", "filters"]),
      ),
    },
    input: Schemas_ListLaunchActionsRequest,
    output: Schemas_ListLaunchActionsResponseContent,
    errors: [
      drsErrorInternalServerException,
      drsErrorResourceNotFoundException,
      drsErrorServiceQuotaExceededException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
    ],
  }) as const;

const listRecoveryPlanExecutionStepsOperation = () =>
  ({
    name: "ListRecoveryPlanExecutionSteps",
    method: "POST",
    path: "/ListRecoveryPlanExecutionSteps",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListRecoveryPlanExecutionStepsRequest.mapFields(
        FxStruct_pick([
          "filter",
          "maxResults",
          "nextToken",
          "recoveryPlanExecutionArn",
        ]),
      ),
    },
    input: Schemas_ListRecoveryPlanExecutionStepsRequest,
    output: Schemas_ListRecoveryPlanExecutionStepsResponseContent,
    errors: [
      drsErrorAccessDeniedException,
      drsErrorInternalServerException,
      drsErrorResourceNotFoundException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
      drsErrorValidationException,
    ],
  }) as const;

const listRecoveryPlanExecutionsOperation = () =>
  ({
    name: "ListRecoveryPlanExecutions",
    method: "POST",
    path: "/ListRecoveryPlanExecutions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListRecoveryPlanExecutionsRequest.mapFields(
        FxStruct_pick(["recoveryPlanArn", "maxResults", "nextToken", "status"]),
      ),
    },
    input: Schemas_ListRecoveryPlanExecutionsRequest,
    output: Schemas_ListRecoveryPlanExecutionsResponseContent,
    errors: [
      drsErrorAccessDeniedException,
      drsErrorInternalServerException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
      drsErrorValidationException,
    ],
  }) as const;

const listRecoveryPlanStepsOperation = () =>
  ({
    name: "ListRecoveryPlanSteps",
    method: "POST",
    path: "/ListRecoveryPlanSteps",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListRecoveryPlanStepsRequest.mapFields(
        FxStruct_pick(["recoveryPlanArn", "maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListRecoveryPlanStepsRequest,
    output: Schemas_ListRecoveryPlanStepsResponseContent,
    errors: [
      drsErrorAccessDeniedException,
      drsErrorInternalServerException,
      drsErrorResourceNotFoundException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
      drsErrorValidationException,
    ],
  }) as const;

const listRecoveryPlansOperation = () =>
  ({
    name: "ListRecoveryPlans",
    method: "POST",
    path: "/ListRecoveryPlans",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListRecoveryPlansRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListRecoveryPlansRequest,
    output: Schemas_ListRecoveryPlansResponseContent,
    errors: [
      drsErrorAccessDeniedException,
      drsErrorInternalServerException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
      drsErrorValidationException,
    ],
  }) as const;

const listStagingAccountsOperation = () =>
  ({
    name: "ListStagingAccounts",
    method: "GET",
    path: "/ListStagingAccounts",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListStagingAccountsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListStagingAccountsRequest,
    output: Schemas_ListStagingAccountsResponseContent,
    errors: [
      drsErrorAccessDeniedException,
      drsErrorInternalServerException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
      drsErrorValidationException,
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
      drsErrorAccessDeniedException,
      drsErrorInternalServerException,
      drsErrorResourceNotFoundException,
      drsErrorThrottlingException,
      drsErrorValidationException,
    ],
  }) as const;

const putLaunchActionOperation = () =>
  ({
    name: "PutLaunchAction",
    method: "POST",
    path: "/PutLaunchAction",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_PutLaunchActionRequest.mapFields(
        FxStruct_pick([
          "actionVersion",
          "resourceId",
          "name",
          "actionId",
          "active",
          "description",
          "actionCode",
          "optional",
          "category",
          "parameters",
          "order",
        ]),
      ),
    },
    input: Schemas_PutLaunchActionRequest,
    output: Schemas_PutLaunchActionResponseContent,
    errors: [
      drsErrorConflictException,
      drsErrorInternalServerException,
      drsErrorResourceNotFoundException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
      drsErrorValidationException,
    ],
  }) as const;

const reorderRecoveryPlanStepsOperation = () =>
  ({
    name: "ReorderRecoveryPlanSteps",
    method: "POST",
    path: "/ReorderRecoveryPlanSteps",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ReorderRecoveryPlanStepsRequest.mapFields(
        FxStruct_pick(["orderedStepArns", "recoveryPlanArn"]),
      ),
    },
    input: Schemas_ReorderRecoveryPlanStepsRequest,
    output: Schemas_ReorderRecoveryPlanStepsResponseContent,
    errors: [
      drsErrorAccessDeniedException,
      drsErrorConflictException,
      drsErrorInternalServerException,
      drsErrorResourceNotFoundException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
      drsErrorValidationException,
    ],
  }) as const;

const retryDataReplicationOperation = () =>
  ({
    name: "RetryDataReplication",
    method: "POST",
    path: "/RetryDataReplication",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_RetryDataReplicationRequest.mapFields(
        FxStruct_pick(["sourceServerID"]),
      ),
    },
    input: Schemas_RetryDataReplicationRequest,
    output: Schemas_RetryDataReplicationResponseContent,
    errors: [
      drsErrorInternalServerException,
      drsErrorResourceNotFoundException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
      drsErrorValidationException,
    ],
  }) as const;

const retryRecoveryPlanExecutionStepOperation = () =>
  ({
    name: "RetryRecoveryPlanExecutionStep",
    method: "POST",
    path: "/RetryRecoveryPlanExecutionStep",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_RetryRecoveryPlanExecutionStepRequest.mapFields(
        FxStruct_pick(["recoveryPlanExecutionStepArn"]),
      ),
    },
    input: Schemas_RetryRecoveryPlanExecutionStepRequest,
    output: Schemas_RetryRecoveryPlanExecutionStepResponseContent,
    errors: [
      drsErrorAccessDeniedException,
      drsErrorConflictException,
      drsErrorInternalServerException,
      drsErrorResourceNotFoundException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
      drsErrorValidationException,
    ],
  }) as const;

const reverseReplicationOperation = () =>
  ({
    name: "ReverseReplication",
    method: "POST",
    path: "/ReverseReplication",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ReverseReplicationRequest.mapFields(
        FxStruct_pick(["recoveryInstanceID"]),
      ),
    },
    input: Schemas_ReverseReplicationRequest,
    output: Schemas_ReverseReplicationResponseContent,
    errors: [
      drsErrorAccessDeniedException,
      drsErrorConflictException,
      drsErrorInternalServerException,
      drsErrorResourceNotFoundException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
      drsErrorValidationException,
    ],
  }) as const;

const startFailbackLaunchOperation = () =>
  ({
    name: "StartFailbackLaunch",
    method: "POST",
    path: "/StartFailbackLaunch",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartFailbackLaunchRequest.mapFields(
        FxStruct_pick(["recoveryInstanceIDs", "tags"]),
      ),
    },
    input: Schemas_StartFailbackLaunchRequest,
    output: Schemas_StartFailbackLaunchResponseContent,
    errors: [
      drsErrorConflictException,
      drsErrorInternalServerException,
      drsErrorServiceQuotaExceededException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
      drsErrorValidationException,
    ],
  }) as const;

const startRecoveryOperation = () =>
  ({
    name: "StartRecovery",
    method: "POST",
    path: "/StartRecovery",
    rest: {
      status: 202,
    },
    requestFields: {
      payload: Schemas_StartRecoveryRequest.mapFields(
        FxStruct_pick(["sourceServers", "isDrill", "tags"]),
      ),
    },
    input: Schemas_StartRecoveryRequest,
    output: Schemas_StartRecoveryResponseContent,
    errors: [
      drsErrorConflictException,
      drsErrorInternalServerException,
      drsErrorServiceQuotaExceededException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
    ],
  }) as const;

const startRecoveryPlanExecutionOperation = () =>
  ({
    name: "StartRecoveryPlanExecution",
    method: "POST",
    path: "/StartRecoveryPlanExecution",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_StartRecoveryPlanExecutionRequest.mapFields(
        FxStruct_pick([
          "mode",
          "sourceServers",
          "recoveryPlanArn",
          "clientToken",
          "tags",
        ]),
      ),
    },
    input: Schemas_StartRecoveryPlanExecutionRequest,
    output: Schemas_StartRecoveryPlanExecutionResponseContent,
    errors: [
      drsErrorAccessDeniedException,
      drsErrorConflictException,
      drsErrorInternalServerException,
      drsErrorResourceNotFoundException,
      drsErrorServiceQuotaExceededException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
      drsErrorValidationException,
    ],
  }) as const;

const startReplicationOperation = () =>
  ({
    name: "StartReplication",
    method: "POST",
    path: "/StartReplication",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartReplicationRequest.mapFields(
        FxStruct_pick(["sourceServerID"]),
      ),
    },
    input: Schemas_StartReplicationRequest,
    output: Schemas_StartReplicationResponseContent,
    errors: [
      drsErrorConflictException,
      drsErrorInternalServerException,
      drsErrorResourceNotFoundException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
    ],
  }) as const;

const startSourceNetworkRecoveryOperation = () =>
  ({
    name: "StartSourceNetworkRecovery",
    method: "POST",
    path: "/StartSourceNetworkRecovery",
    rest: {
      status: 202,
    },
    requestFields: {
      payload: Schemas_StartSourceNetworkRecoveryRequest.mapFields(
        FxStruct_pick(["deployAsNew", "sourceNetworks", "tags"]),
      ),
    },
    input: Schemas_StartSourceNetworkRecoveryRequest,
    output: Schemas_StartSourceNetworkRecoveryResponseContent,
    errors: [
      drsErrorConflictException,
      drsErrorInternalServerException,
      drsErrorServiceQuotaExceededException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
      drsErrorValidationException,
    ],
  }) as const;

const startSourceNetworkReplicationOperation = () =>
  ({
    name: "StartSourceNetworkReplication",
    method: "POST",
    path: "/StartSourceNetworkReplication",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartSourceNetworkReplicationRequest.mapFields(
        FxStruct_pick(["sourceNetworkID"]),
      ),
    },
    input: Schemas_StartSourceNetworkReplicationRequest,
    output: Schemas_StartSourceNetworkReplicationResponseContent,
    errors: [
      drsErrorConflictException,
      drsErrorInternalServerException,
      drsErrorResourceNotFoundException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
    ],
  }) as const;

const stopFailbackOperation = () =>
  ({
    name: "StopFailback",
    method: "POST",
    path: "/StopFailback",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StopFailbackRequest.mapFields(
        FxStruct_pick(["recoveryInstanceID"]),
      ),
    },
    input: Schemas_StopFailbackRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      drsErrorInternalServerException,
      drsErrorResourceNotFoundException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
    ],
  }) as const;

const stopReplicationOperation = () =>
  ({
    name: "StopReplication",
    method: "POST",
    path: "/StopReplication",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StopReplicationRequest.mapFields(
        FxStruct_pick(["sourceServerID"]),
      ),
    },
    input: Schemas_StopReplicationRequest,
    output: Schemas_StopReplicationResponseContent,
    errors: [
      drsErrorConflictException,
      drsErrorInternalServerException,
      drsErrorResourceNotFoundException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
    ],
  }) as const;

const stopSourceNetworkReplicationOperation = () =>
  ({
    name: "StopSourceNetworkReplication",
    method: "POST",
    path: "/StopSourceNetworkReplication",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StopSourceNetworkReplicationRequest.mapFields(
        FxStruct_pick(["sourceNetworkID"]),
      ),
    },
    input: Schemas_StopSourceNetworkReplicationRequest,
    output: Schemas_StopSourceNetworkReplicationResponseContent,
    errors: [
      drsErrorConflictException,
      drsErrorInternalServerException,
      drsErrorResourceNotFoundException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
      drsErrorValidationException,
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
      drsErrorAccessDeniedException,
      drsErrorInternalServerException,
      drsErrorResourceNotFoundException,
      drsErrorThrottlingException,
      drsErrorValidationException,
    ],
  }) as const;

const terminateRecoveryInstancesOperation = () =>
  ({
    name: "TerminateRecoveryInstances",
    method: "POST",
    path: "/TerminateRecoveryInstances",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_TerminateRecoveryInstancesRequest.mapFields(
        FxStruct_pick(["recoveryInstanceIDs"]),
      ),
    },
    input: Schemas_TerminateRecoveryInstancesRequest,
    output: Schemas_TerminateRecoveryInstancesResponseContent,
    errors: [
      drsErrorConflictException,
      drsErrorInternalServerException,
      drsErrorServiceQuotaExceededException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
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
      drsErrorAccessDeniedException,
      drsErrorInternalServerException,
      drsErrorResourceNotFoundException,
      drsErrorThrottlingException,
      drsErrorValidationException,
    ],
  }) as const;

const updateFailbackReplicationConfigurationOperation = () =>
  ({
    name: "UpdateFailbackReplicationConfiguration",
    method: "POST",
    path: "/UpdateFailbackReplicationConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateFailbackReplicationConfigurationRequest.mapFields(
        FxStruct_pick([
          "bandwidthThrottling",
          "internetProtocol",
          "usePrivateIP",
          "recoveryInstanceID",
          "name",
        ]),
      ),
    },
    input: Schemas_UpdateFailbackReplicationConfigurationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      drsErrorAccessDeniedException,
      drsErrorInternalServerException,
      drsErrorResourceNotFoundException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
    ],
  }) as const;

const updateLaunchConfigurationOperation = () =>
  ({
    name: "UpdateLaunchConfiguration",
    method: "POST",
    path: "/UpdateLaunchConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateLaunchConfigurationRequest.mapFields(
        FxStruct_pick([
          "launchIntoInstanceProperties",
          "copyPrivateIp",
          "sourceServerID",
          "recoveryMode",
          "name",
          "targetInstanceTypeRightSizingMethod",
          "copyTags",
          "launchDisposition",
          "postLaunchEnabled",
          "licensing",
        ]),
      ),
    },
    input: Schemas_UpdateLaunchConfigurationRequest,
    output: Schemas_UpdateLaunchConfigurationResponseContent,
    errors: [
      drsErrorConflictException,
      drsErrorInternalServerException,
      drsErrorResourceNotFoundException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
      drsErrorValidationException,
    ],
  }) as const;

const updateLaunchConfigurationTemplateOperation = () =>
  ({
    name: "UpdateLaunchConfigurationTemplate",
    method: "POST",
    path: "/UpdateLaunchConfigurationTemplate",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateLaunchConfigurationTemplateRequest.mapFields(
        FxStruct_pick([
          "launchIntoSourceInstance",
          "copyPrivateIp",
          "recoveryMode",
          "targetInstanceTypeRightSizingMethod",
          "copyTags",
          "launchConfigurationTemplateID",
          "launchDisposition",
          "exportBucketArn",
          "postLaunchEnabled",
          "licensing",
        ]),
      ),
    },
    input: Schemas_UpdateLaunchConfigurationTemplateRequest,
    output: Schemas_UpdateLaunchConfigurationTemplateResponseContent,
    errors: [
      drsErrorAccessDeniedException,
      drsErrorInternalServerException,
      drsErrorResourceNotFoundException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
      drsErrorValidationException,
    ],
  }) as const;

const updateRecoveryPlanOperation = () =>
  ({
    name: "UpdateRecoveryPlan",
    method: "POST",
    path: "/UpdateRecoveryPlan",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateRecoveryPlanRequest.mapFields(
        FxStruct_pick(["recoveryPlanArn", "name", "description"]),
      ),
    },
    input: Schemas_UpdateRecoveryPlanRequest,
    output: Schemas_UpdateRecoveryPlanResponseContent,
    errors: [
      drsErrorAccessDeniedException,
      drsErrorConflictException,
      drsErrorInternalServerException,
      drsErrorResourceNotFoundException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
      drsErrorValidationException,
    ],
  }) as const;

const updateRecoveryPlanExecutionStepOperation = () =>
  ({
    name: "UpdateRecoveryPlanExecutionStep",
    method: "POST",
    path: "/UpdateRecoveryPlanExecutionStep",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateRecoveryPlanExecutionStepRequest.mapFields(
        FxStruct_pick([
          "recoveryPlanExecutionStepArn",
          "servers",
          "waitDurationMinutes",
          "status",
        ]),
      ),
    },
    input: Schemas_UpdateRecoveryPlanExecutionStepRequest,
    output: Schemas_UpdateRecoveryPlanExecutionStepResponseContent,
    errors: [
      drsErrorAccessDeniedException,
      drsErrorConflictException,
      drsErrorInternalServerException,
      drsErrorResourceNotFoundException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
      drsErrorValidationException,
    ],
  }) as const;

const updateRecoveryPlanStepOperation = () =>
  ({
    name: "UpdateRecoveryPlanStep",
    method: "POST",
    path: "/UpdateRecoveryPlanStep",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateRecoveryPlanStepRequest.mapFields(
        FxStruct_pick(["stepName", "configuration", "recoveryPlanStepArn"]),
      ),
    },
    input: Schemas_UpdateRecoveryPlanStepRequest,
    output: Schemas_UpdateRecoveryPlanStepResponseContent,
    errors: [
      drsErrorAccessDeniedException,
      drsErrorConflictException,
      drsErrorInternalServerException,
      drsErrorResourceNotFoundException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
      drsErrorValidationException,
    ],
  }) as const;

const updateReplicationConfigurationOperation = () =>
  ({
    name: "UpdateReplicationConfiguration",
    method: "POST",
    path: "/UpdateReplicationConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateReplicationConfigurationRequest.mapFields(
        FxStruct_pick([
          "ebsEncryption",
          "stagingAreaSubnetId",
          "useDedicatedReplicationServer",
          "associateDefaultSecurityGroup",
          "replicationServersSecurityGroupsIDs",
          "autoReplicateNewDisks",
          "replicationServerInstanceType",
          "ebsEncryptionKeyArn",
          "dataPlaneRouting",
          "bandwidthThrottling",
          "sourceServerID",
          "createPublicIP",
          "internetProtocol",
          "replicatedDisks",
          "name",
          "pitPolicy",
          "defaultLargeStagingDiskType",
          "stagingAreaTags",
        ]),
      ),
    },
    input: Schemas_UpdateReplicationConfigurationRequest,
    output: Schemas_UpdateReplicationConfigurationResponseContent,
    errors: [
      drsErrorAccessDeniedException,
      drsErrorConflictException,
      drsErrorInternalServerException,
      drsErrorResourceNotFoundException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
      drsErrorValidationException,
    ],
  }) as const;

const updateReplicationConfigurationTemplateOperation = () =>
  ({
    name: "UpdateReplicationConfigurationTemplate",
    method: "POST",
    path: "/UpdateReplicationConfigurationTemplate",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateReplicationConfigurationTemplateRequest.mapFields(
        FxStruct_pick([
          "ebsEncryption",
          "stagingAreaSubnetId",
          "useDedicatedReplicationServer",
          "associateDefaultSecurityGroup",
          "replicationServersSecurityGroupsIDs",
          "autoReplicateNewDisks",
          "replicationServerInstanceType",
          "ebsEncryptionKeyArn",
          "dataPlaneRouting",
          "bandwidthThrottling",
          "createPublicIP",
          "internetProtocol",
          "replicationConfigurationTemplateID",
          "arn",
          "pitPolicy",
          "defaultLargeStagingDiskType",
          "stagingAreaTags",
        ]),
      ),
    },
    input: Schemas_UpdateReplicationConfigurationTemplateRequest,
    output: Schemas_UpdateReplicationConfigurationTemplateResponseContent,
    errors: [
      drsErrorAccessDeniedException,
      drsErrorInternalServerException,
      drsErrorResourceNotFoundException,
      drsErrorThrottlingException,
      drsErrorUninitializedAccountException,
      drsErrorValidationException,
    ],
  }) as const;

/** Associate a Source Network to an existing CloudFormation Stack and modify launch templates to use this network. Can be used for reverting to previously deployed CloudFormation stacks. */
export const makeAssociateSourceNetworkStack = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(associateSourceNetworkStackOperation()),
  );

/** Cancels an in-progress Recovery Plan execution. Remaining steps are skipped. */
export const makeCancelRecoveryPlanExecution = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(cancelRecoveryPlanExecutionOperation()),
  );

/** Create an extended source server in the target Account based on the source server in staging account. */
export const makeCreateExtendedSourceServer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(createExtendedSourceServerOperation()),
  );

/** Creates a new Launch Configuration Template. */
export const makeCreateLaunchConfigurationTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(createLaunchConfigurationTemplateOperation()),
  );

/** Creates a Recovery Plan to orchestrate multi-server disaster recovery. */
export const makeCreateRecoveryPlan = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(createRecoveryPlanOperation()),
  );

/** Creates a step in a Recovery Plan. A step is either SERVER type (servers to recover in parallel) or WAIT type (timed pause between steps). */
export const makeCreateRecoveryPlanStep = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(createRecoveryPlanStepOperation()),
  );

/** Creates a new ReplicationConfigurationTemplate. */
export const makeCreateReplicationConfigurationTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(
      createReplicationConfigurationTemplateOperation(),
    ),
  );

/** Create a new Source Network resource for a provided VPC ID. */
export const makeCreateSourceNetwork = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(createSourceNetworkOperation()),
  );

/** Deletes a single Job by ID. Success means AWS accepted the request. */
export const makeDeleteJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(deleteJobOperation()),
  );

/** Deletes a resource launch action. Success means AWS accepted the request. */
export const makeDeleteLaunchAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(deleteLaunchActionOperation()),
  );

/** Deletes a single Launch Configuration Template by ID. Success means AWS accepted the request. */
export const makeDeleteLaunchConfigurationTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(deleteLaunchConfigurationTemplateOperation()),
  );

/** Deletes a single Recovery Instance by ID. This deletes the Recovery Instance resource from Elastic Disaster Recovery. The Recovery Instance must be disconnected first in order to delete it. Success means AWS accepted the request. */
export const makeDeleteRecoveryInstance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(deleteRecoveryInstanceOperation()),
  );

/** Deletes a Recovery Plan. Cannot delete a plan that has an execution in a non-terminal status (CREATED, IN_PROGRESS). */
export const makeDeleteRecoveryPlan = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(deleteRecoveryPlanOperation()),
  );

/** Deletes a Recovery Plan execution record. Must be in a terminal status. */
export const makeDeleteRecoveryPlanExecution = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(deleteRecoveryPlanExecutionOperation()),
  );

/** Deletes a step from a Recovery Plan. */
export const makeDeleteRecoveryPlanStep = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(deleteRecoveryPlanStepOperation()),
  );

/** Deletes a single Replication Configuration Template by ID Success means AWS accepted the request. */
export const makeDeleteReplicationConfigurationTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(
      deleteReplicationConfigurationTemplateOperation(),
    ),
  );

/** Delete Source Network resource. Success means AWS accepted the request. */
export const makeDeleteSourceNetwork = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(deleteSourceNetworkOperation()),
  );

/** Deletes a single Source Server by ID. The Source Server must be disconnected first. Success means AWS accepted the request. */
export const makeDeleteSourceServer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(deleteSourceServerOperation()),
  );

/** Retrieves a detailed Job log with pagination. This call returns one page. Use describeJobLogItemsPages to read subsequent pages. */
export const makeDescribeJobLogItems = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(describeJobLogItemsOperation()),
  );

/** Returns a list of Jobs. Use the JobsID and fromDate and toDate filters to limit which jobs are returned. The response is sorted by creationDataTime - latest date first. Jobs are created by the StartRecovery, TerminateRecoveryInstances and StartFailbackLaunch APIs. Jobs are also created by DiagnosticLaunch and TerminateDiagnosticInstances, which are APIs available only to *Support* and only used in response to relevant support tickets. This call returns one page. Use describeJobsPages to read subsequent pages. */
export const makeDescribeJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(describeJobsOperation()),
  );

/** Lists all Launch Configuration Templates, filtered by Launch Configuration Template IDs This call returns one page. Use describeLaunchConfigurationTemplatesPages to read subsequent pages. */
export const makeDescribeLaunchConfigurationTemplates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(
      describeLaunchConfigurationTemplatesOperation(),
    ),
  );

/** Lists all Recovery Instances or multiple Recovery Instances by ID. This call returns one page. Use describeRecoveryInstancesPages to read subsequent pages. */
export const makeDescribeRecoveryInstances = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(describeRecoveryInstancesOperation()),
  );

/** Lists all Recovery Snapshots for a single Source Server. This call returns one page. Use describeRecoverySnapshotsPages to read subsequent pages. */
export const makeDescribeRecoverySnapshots = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(describeRecoverySnapshotsOperation()),
  );

/** Lists all ReplicationConfigurationTemplates, filtered by Source Server IDs. This call returns one page. Use describeReplicationConfigurationTemplatesPages to read subsequent pages. */
export const makeDescribeReplicationConfigurationTemplates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(
      describeReplicationConfigurationTemplatesOperation(),
    ),
  );

/** Lists all Source Networks or multiple Source Networks filtered by ID. This call returns one page. Use describeSourceNetworksPages to read subsequent pages. */
export const makeDescribeSourceNetworks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(describeSourceNetworksOperation()),
  );

/** Lists all Source Servers or multiple Source Servers filtered by ID. This call returns one page. Use describeSourceServersPages to read subsequent pages. */
export const makeDescribeSourceServers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(describeSourceServersOperation()),
  );

/** Disconnect a Recovery Instance from Elastic Disaster Recovery. Data replication is stopped immediately. All AWS resources created by Elastic Disaster Recovery for enabling the replication of the Recovery Instance will be terminated / deleted within 90 minutes. If the agent on the Recovery Instance has not been prevented from communicating with the Elastic Disaster Recovery service, then it will receive a command to uninstall itself (within approximately 10 minutes). The following properties of the Recovery Instance will be changed immediately: dataReplicationInfo.dataReplicationState will be set to DISCONNECTED; The totalStorageBytes property for each of dataReplicationInfo.replicatedDisks will be set to zero; dataReplicationInfo.lagDuration and dataReplicationInfo.lagDuration will be nullified. Success means AWS accepted the request. */
export const makeDisconnectRecoveryInstance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(disconnectRecoveryInstanceOperation()),
  );

/** Disconnects a specific Source Server from Elastic Disaster Recovery. Data replication is stopped immediately. All AWS resources created by Elastic Disaster Recovery for enabling the replication of the Source Server will be terminated / deleted within 90 minutes. You cannot disconnect a Source Server if it has a Recovery Instance. If the agent on the Source Server has not been prevented from communicating with the Elastic Disaster Recovery service, then it will receive a command to uninstall itself (within approximately 10 minutes). The following properties of the SourceServer will be changed immediately: dataReplicationInfo.dataReplicationState will be set to DISCONNECTED; The totalStorageBytes property for each of dataReplicationInfo.replicatedDisks will be set to zero; dataReplicationInfo.lagDuration and dataReplicationInfo.lagDuration will be nullified. */
export const makeDisconnectSourceServer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(disconnectSourceServerOperation()),
  );

/** Export the Source Network CloudFormation template to an S3 bucket. */
export const makeExportSourceNetworkCfnTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(exportSourceNetworkCfnTemplateOperation()),
  );

/** Lists all Failback ReplicationConfigurations, filtered by Recovery Instance ID. */
export const makeGetFailbackReplicationConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(
      getFailbackReplicationConfigurationOperation(),
    ),
  );

/** Gets a LaunchConfiguration, filtered by Source Server IDs. */
export const makeGetLaunchConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(getLaunchConfigurationOperation()),
  );

/** Gets a Recovery Plan by ARN. */
export const makeGetRecoveryPlan = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(getRecoveryPlanOperation()),
  );

/** Gets the details of a Recovery Plan execution. */
export const makeGetRecoveryPlanExecution = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(getRecoveryPlanExecutionOperation()),
  );

/** Gets the details of a step within a Recovery Plan execution. */
export const makeGetRecoveryPlanExecutionStep = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(getRecoveryPlanExecutionStepOperation()),
  );

/** Gets a Recovery Plan step by ARN. */
export const makeGetRecoveryPlanStep = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(getRecoveryPlanStepOperation()),
  );

/** Gets a ReplicationConfiguration, filtered by Source Server ID. */
export const makeGetReplicationConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(getReplicationConfigurationOperation()),
  );

/** Initialize Elastic Disaster Recovery. Success means AWS accepted the request. */
export const makeInitializeService = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(initializeServiceOperation()),
  );

/** Returns a list of source servers on a staging account that are extensible, which means that: a. The source server is not already extended into this Account. b. The source server on the Account we’re reading from is not an extension of another source server. This call returns one page. Use listExtensibleSourceServersPages to read subsequent pages. */
export const makeListExtensibleSourceServers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(listExtensibleSourceServersOperation()),
  );

/** Lists resource launch actions. This call returns one page. Use listLaunchActionsPages to read subsequent pages. */
export const makeListLaunchActions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(listLaunchActionsOperation()),
  );

/** Lists all steps within a Recovery Plan execution. This call returns one page. Use listRecoveryPlanExecutionStepsPages to read subsequent pages. */
export const makeListRecoveryPlanExecutionSteps = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(listRecoveryPlanExecutionStepsOperation()),
  );

/** Lists executions of Recovery Plans, optionally filtered by plan or status. This call returns one page. Use listRecoveryPlanExecutionsPages to read subsequent pages. */
export const makeListRecoveryPlanExecutions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(listRecoveryPlanExecutionsOperation()),
  );

/** Lists all steps in a Recovery Plan. This call returns one page. Use listRecoveryPlanStepsPages to read subsequent pages. */
export const makeListRecoveryPlanSteps = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(listRecoveryPlanStepsOperation()),
  );

/** Lists all Recovery Plans in the account. This call returns one page. Use listRecoveryPlansPages to read subsequent pages. */
export const makeListRecoveryPlans = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(listRecoveryPlansOperation()),
  );

/** Returns an array of staging accounts for existing extended source servers. This call returns one page. Use listStagingAccountsPages to read subsequent pages. */
export const makeListStagingAccounts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(listStagingAccountsOperation()),
  );

/** List all tags for your Elastic Disaster Recovery resources. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(listTagsForResourceOperation()),
  );

/** Puts a resource launch action. */
export const makePutLaunchAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(putLaunchActionOperation()),
  );

/** Reorders steps in a Recovery Plan. Accepts a complete ordered list of step ARNs. */
export const makeReorderRecoveryPlanSteps = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(reorderRecoveryPlanStepsOperation()),
  );

/** WARNING: RetryDataReplication is deprecated. Causes the data replication initiation sequence to begin immediately upon next Handshake for the specified Source Server ID, regardless of when the previous initiation started. This command will work only if the Source Server is stalled or is in a DISCONNECTED or STOPPED state. */
export const makeRetryDataReplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(retryDataReplicationOperation()),
  );

/** Retries a failed SERVER type execution step. */
export const makeRetryRecoveryPlanExecutionStep = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(retryRecoveryPlanExecutionStepOperation()),
  );

/** Start replication to origin / target region - applies only to protected instances that originated in EC2. For recovery instances on target region - starts replication back to origin region. For failback instances on origin region - starts replication to target region to re-protect them. */
export const makeReverseReplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(reverseReplicationOperation()),
  );

/** Initiates a Job for launching the machine that is being failed back to from the specified Recovery Instance. This will run conversion on the failback client and will reboot your machine, thus completing the failback process. */
export const makeStartFailbackLaunch = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(startFailbackLaunchOperation()),
  );

/** Launches Recovery Instances for the specified Source Servers. For each Source Server you may choose a point in time snapshot to launch from, or use an on demand snapshot. */
export const makeStartRecovery = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(startRecoveryOperation()),
  );

/** Starts executing a Recovery Plan in DRILL or RECOVERY mode. A plan cannot have more than one execution in a non-terminal status at a time. */
export const makeStartRecoveryPlanExecution = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(startRecoveryPlanExecutionOperation()),
  );

/** Starts replication for a stopped Source Server. This action would make the Source Server protected again and restart billing for it. */
export const makeStartReplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(startReplicationOperation()),
  );

/** Deploy VPC for the specified Source Network and modify launch templates to use this network. The VPC will be deployed using a dedicated CloudFormation stack. */
export const makeStartSourceNetworkRecovery = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(startSourceNetworkRecoveryOperation()),
  );

/** Starts replication for a Source Network. This action would make the Source Network protected. */
export const makeStartSourceNetworkReplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(startSourceNetworkReplicationOperation()),
  );

/** Stops the failback process for a specified Recovery Instance. This changes the Failback State of the Recovery Instance back to FAILBACK_NOT_STARTED. Success means AWS accepted the request. */
export const makeStopFailback = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(stopFailbackOperation()),
  );

/** Stops replication for a Source Server. This action would make the Source Server unprotected, delete its existing snapshots and stop billing for it. */
export const makeStopReplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(stopReplicationOperation()),
  );

/** Stops replication for a Source Network. This action would make the Source Network unprotected. */
export const makeStopSourceNetworkReplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(stopSourceNetworkReplicationOperation()),
  );

/** Adds or overwrites only the specified tags for the specified Elastic Disaster Recovery resource or resources. When you specify an existing tag key, the value is overwritten with the new value. Each resource can have a maximum of 50 tags. Each tag consists of a key and optional value. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(tagResourceOperation()),
  );

/** Initiates a Job for terminating the EC2 resources associated with the specified Recovery Instances, and then will delete the Recovery Instances from the Elastic Disaster Recovery service. */
export const makeTerminateRecoveryInstances = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(terminateRecoveryInstancesOperation()),
  );

/** Deletes the specified set of tags from the specified set of Elastic Disaster Recovery resources. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(untagResourceOperation()),
  );

/** Allows you to update the failback replication configuration of a Recovery Instance by ID. Success means AWS accepted the request. */
export const makeUpdateFailbackReplicationConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(
      updateFailbackReplicationConfigurationOperation(),
    ),
  );

/** Updates a LaunchConfiguration by Source Server ID. */
export const makeUpdateLaunchConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(updateLaunchConfigurationOperation()),
  );

/** Updates an existing Launch Configuration Template by ID. */
export const makeUpdateLaunchConfigurationTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(updateLaunchConfigurationTemplateOperation()),
  );

/** Updates a Recovery Plan's name or description. */
export const makeUpdateRecoveryPlan = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(updateRecoveryPlanOperation()),
  );

/** Updates an execution step. Supports two actions: (1) skip a step that is in NOT_STARTED or FAILED status; (2) update the wait duration of a WAIT type step that is in NOT_STARTED status. */
export const makeUpdateRecoveryPlanExecutionStep = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(updateRecoveryPlanExecutionStepOperation()),
  );

/** Updates a Recovery Plan step's name or configuration. Step type is immutable. */
export const makeUpdateRecoveryPlanStep = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(updateRecoveryPlanStepOperation()),
  );

/** Allows you to update a ReplicationConfiguration by Source Server ID. */
export const makeUpdateReplicationConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(updateReplicationConfigurationOperation()),
  );

/** Updates a ReplicationConfigurationTemplate by ID. */
export const makeUpdateReplicationConfigurationTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(
      updateReplicationConfigurationTemplateOperation(),
    ),
  );

/** The makeDrsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeDrsClient = /* @__PURE__ */ FxEffect_map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(drsService);
  const bindOperationPages = aws.bindOperationPages(drsService);
  const describeJobLogItemsOperationDefinition = describeJobLogItemsOperation();
  const describeJobsOperationDefinition = describeJobsOperation();
  const describeLaunchConfigurationTemplatesOperationDefinition =
    describeLaunchConfigurationTemplatesOperation();
  const describeRecoveryInstancesOperationDefinition =
    describeRecoveryInstancesOperation();
  const describeRecoverySnapshotsOperationDefinition =
    describeRecoverySnapshotsOperation();
  const describeReplicationConfigurationTemplatesOperationDefinition =
    describeReplicationConfigurationTemplatesOperation();
  const describeSourceNetworksOperationDefinition =
    describeSourceNetworksOperation();
  const describeSourceServersOperationDefinition =
    describeSourceServersOperation();
  const listExtensibleSourceServersOperationDefinition =
    listExtensibleSourceServersOperation();
  const listLaunchActionsOperationDefinition = listLaunchActionsOperation();
  const listRecoveryPlanExecutionStepsOperationDefinition =
    listRecoveryPlanExecutionStepsOperation();
  const listRecoveryPlanExecutionsOperationDefinition =
    listRecoveryPlanExecutionsOperation();
  const listRecoveryPlanStepsOperationDefinition =
    listRecoveryPlanStepsOperation();
  const listRecoveryPlansOperationDefinition = listRecoveryPlansOperation();
  const listStagingAccountsOperationDefinition = listStagingAccountsOperation();
  return {
    /** Associate a Source Network to an existing CloudFormation Stack and modify launch templates to use this network. Can be used for reverting to previously deployed CloudFormation stacks. */
    associateSourceNetworkStack: bindOperation(
      associateSourceNetworkStackOperation(),
    ),
    /** Cancels an in-progress Recovery Plan execution. Remaining steps are skipped. */
    cancelRecoveryPlanExecution: bindOperation(
      cancelRecoveryPlanExecutionOperation(),
    ),
    /** Create an extended source server in the target Account based on the source server in staging account. */
    createExtendedSourceServer: bindOperation(
      createExtendedSourceServerOperation(),
    ),
    /** Creates a new Launch Configuration Template. */
    createLaunchConfigurationTemplate: bindOperation(
      createLaunchConfigurationTemplateOperation(),
    ),
    /** Creates a Recovery Plan to orchestrate multi-server disaster recovery. */
    createRecoveryPlan: bindOperation(createRecoveryPlanOperation()),
    /** Creates a step in a Recovery Plan. A step is either SERVER type (servers to recover in parallel) or WAIT type (timed pause between steps). */
    createRecoveryPlanStep: bindOperation(createRecoveryPlanStepOperation()),
    /** Creates a new ReplicationConfigurationTemplate. */
    createReplicationConfigurationTemplate: bindOperation(
      createReplicationConfigurationTemplateOperation(),
    ),
    /** Create a new Source Network resource for a provided VPC ID. */
    createSourceNetwork: bindOperation(createSourceNetworkOperation()),
    /** Deletes a single Job by ID. Success means AWS accepted the request. */
    deleteJob: bindOperation(deleteJobOperation()),
    /** Deletes a resource launch action. Success means AWS accepted the request. */
    deleteLaunchAction: bindOperation(deleteLaunchActionOperation()),
    /** Deletes a single Launch Configuration Template by ID. Success means AWS accepted the request. */
    deleteLaunchConfigurationTemplate: bindOperation(
      deleteLaunchConfigurationTemplateOperation(),
    ),
    /** Deletes a single Recovery Instance by ID. This deletes the Recovery Instance resource from Elastic Disaster Recovery. The Recovery Instance must be disconnected first in order to delete it. Success means AWS accepted the request. */
    deleteRecoveryInstance: bindOperation(deleteRecoveryInstanceOperation()),
    /** Deletes a Recovery Plan. Cannot delete a plan that has an execution in a non-terminal status (CREATED, IN_PROGRESS). */
    deleteRecoveryPlan: bindOperation(deleteRecoveryPlanOperation()),
    /** Deletes a Recovery Plan execution record. Must be in a terminal status. */
    deleteRecoveryPlanExecution: bindOperation(
      deleteRecoveryPlanExecutionOperation(),
    ),
    /** Deletes a step from a Recovery Plan. */
    deleteRecoveryPlanStep: bindOperation(deleteRecoveryPlanStepOperation()),
    /** Deletes a single Replication Configuration Template by ID Success means AWS accepted the request. */
    deleteReplicationConfigurationTemplate: bindOperation(
      deleteReplicationConfigurationTemplateOperation(),
    ),
    /** Delete Source Network resource. Success means AWS accepted the request. */
    deleteSourceNetwork: bindOperation(deleteSourceNetworkOperation()),
    /** Deletes a single Source Server by ID. The Source Server must be disconnected first. Success means AWS accepted the request. */
    deleteSourceServer: bindOperation(deleteSourceServerOperation()),
    /** Retrieves a detailed Job log with pagination. This call returns one page. Use describeJobLogItemsPages to read subsequent pages. */
    describeJobLogItems: bindOperation(describeJobLogItemsOperationDefinition),
    /** Returns a list of Jobs. Use the JobsID and fromDate and toDate filters to limit which jobs are returned. The response is sorted by creationDataTime - latest date first. Jobs are created by the StartRecovery, TerminateRecoveryInstances and StartFailbackLaunch APIs. Jobs are also created by DiagnosticLaunch and TerminateDiagnosticInstances, which are APIs available only to *Support* and only used in response to relevant support tickets. This call returns one page. Use describeJobsPages to read subsequent pages. */
    describeJobs: bindOperation(describeJobsOperationDefinition),
    /** Lists all Launch Configuration Templates, filtered by Launch Configuration Template IDs This call returns one page. Use describeLaunchConfigurationTemplatesPages to read subsequent pages. */
    describeLaunchConfigurationTemplates: bindOperation(
      describeLaunchConfigurationTemplatesOperationDefinition,
    ),
    /** Lists all Recovery Instances or multiple Recovery Instances by ID. This call returns one page. Use describeRecoveryInstancesPages to read subsequent pages. */
    describeRecoveryInstances: bindOperation(
      describeRecoveryInstancesOperationDefinition,
    ),
    /** Lists all Recovery Snapshots for a single Source Server. This call returns one page. Use describeRecoverySnapshotsPages to read subsequent pages. */
    describeRecoverySnapshots: bindOperation(
      describeRecoverySnapshotsOperationDefinition,
    ),
    /** Lists all ReplicationConfigurationTemplates, filtered by Source Server IDs. This call returns one page. Use describeReplicationConfigurationTemplatesPages to read subsequent pages. */
    describeReplicationConfigurationTemplates: bindOperation(
      describeReplicationConfigurationTemplatesOperationDefinition,
    ),
    /** Lists all Source Networks or multiple Source Networks filtered by ID. This call returns one page. Use describeSourceNetworksPages to read subsequent pages. */
    describeSourceNetworks: bindOperation(
      describeSourceNetworksOperationDefinition,
    ),
    /** Lists all Source Servers or multiple Source Servers filtered by ID. This call returns one page. Use describeSourceServersPages to read subsequent pages. */
    describeSourceServers: bindOperation(
      describeSourceServersOperationDefinition,
    ),
    /** Disconnect a Recovery Instance from Elastic Disaster Recovery. Data replication is stopped immediately. All AWS resources created by Elastic Disaster Recovery for enabling the replication of the Recovery Instance will be terminated / deleted within 90 minutes. If the agent on the Recovery Instance has not been prevented from communicating with the Elastic Disaster Recovery service, then it will receive a command to uninstall itself (within approximately 10 minutes). The following properties of the Recovery Instance will be changed immediately: dataReplicationInfo.dataReplicationState will be set to DISCONNECTED; The totalStorageBytes property for each of dataReplicationInfo.replicatedDisks will be set to zero; dataReplicationInfo.lagDuration and dataReplicationInfo.lagDuration will be nullified. Success means AWS accepted the request. */
    disconnectRecoveryInstance: bindOperation(
      disconnectRecoveryInstanceOperation(),
    ),
    /** Disconnects a specific Source Server from Elastic Disaster Recovery. Data replication is stopped immediately. All AWS resources created by Elastic Disaster Recovery for enabling the replication of the Source Server will be terminated / deleted within 90 minutes. You cannot disconnect a Source Server if it has a Recovery Instance. If the agent on the Source Server has not been prevented from communicating with the Elastic Disaster Recovery service, then it will receive a command to uninstall itself (within approximately 10 minutes). The following properties of the SourceServer will be changed immediately: dataReplicationInfo.dataReplicationState will be set to DISCONNECTED; The totalStorageBytes property for each of dataReplicationInfo.replicatedDisks will be set to zero; dataReplicationInfo.lagDuration and dataReplicationInfo.lagDuration will be nullified. */
    disconnectSourceServer: bindOperation(disconnectSourceServerOperation()),
    /** Export the Source Network CloudFormation template to an S3 bucket. */
    exportSourceNetworkCfnTemplate: bindOperation(
      exportSourceNetworkCfnTemplateOperation(),
    ),
    /** Lists all Failback ReplicationConfigurations, filtered by Recovery Instance ID. */
    getFailbackReplicationConfiguration: bindOperation(
      getFailbackReplicationConfigurationOperation(),
    ),
    /** Gets a LaunchConfiguration, filtered by Source Server IDs. */
    getLaunchConfiguration: bindOperation(getLaunchConfigurationOperation()),
    /** Gets a Recovery Plan by ARN. */
    getRecoveryPlan: bindOperation(getRecoveryPlanOperation()),
    /** Gets the details of a Recovery Plan execution. */
    getRecoveryPlanExecution: bindOperation(
      getRecoveryPlanExecutionOperation(),
    ),
    /** Gets the details of a step within a Recovery Plan execution. */
    getRecoveryPlanExecutionStep: bindOperation(
      getRecoveryPlanExecutionStepOperation(),
    ),
    /** Gets a Recovery Plan step by ARN. */
    getRecoveryPlanStep: bindOperation(getRecoveryPlanStepOperation()),
    /** Gets a ReplicationConfiguration, filtered by Source Server ID. */
    getReplicationConfiguration: bindOperation(
      getReplicationConfigurationOperation(),
    ),
    /** Initialize Elastic Disaster Recovery. Success means AWS accepted the request. */
    initializeService: bindOperation(initializeServiceOperation()),
    /** Returns a list of source servers on a staging account that are extensible, which means that: a. The source server is not already extended into this Account. b. The source server on the Account we’re reading from is not an extension of another source server. This call returns one page. Use listExtensibleSourceServersPages to read subsequent pages. */
    listExtensibleSourceServers: bindOperation(
      listExtensibleSourceServersOperationDefinition,
    ),
    /** Lists resource launch actions. This call returns one page. Use listLaunchActionsPages to read subsequent pages. */
    listLaunchActions: bindOperation(listLaunchActionsOperationDefinition),
    /** Lists all steps within a Recovery Plan execution. This call returns one page. Use listRecoveryPlanExecutionStepsPages to read subsequent pages. */
    listRecoveryPlanExecutionSteps: bindOperation(
      listRecoveryPlanExecutionStepsOperationDefinition,
    ),
    /** Lists executions of Recovery Plans, optionally filtered by plan or status. This call returns one page. Use listRecoveryPlanExecutionsPages to read subsequent pages. */
    listRecoveryPlanExecutions: bindOperation(
      listRecoveryPlanExecutionsOperationDefinition,
    ),
    /** Lists all steps in a Recovery Plan. This call returns one page. Use listRecoveryPlanStepsPages to read subsequent pages. */
    listRecoveryPlanSteps: bindOperation(
      listRecoveryPlanStepsOperationDefinition,
    ),
    /** Lists all Recovery Plans in the account. This call returns one page. Use listRecoveryPlansPages to read subsequent pages. */
    listRecoveryPlans: bindOperation(listRecoveryPlansOperationDefinition),
    /** Returns an array of staging accounts for existing extended source servers. This call returns one page. Use listStagingAccountsPages to read subsequent pages. */
    listStagingAccounts: bindOperation(listStagingAccountsOperationDefinition),
    /** List all tags for your Elastic Disaster Recovery resources. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Puts a resource launch action. */
    putLaunchAction: bindOperation(putLaunchActionOperation()),
    /** Reorders steps in a Recovery Plan. Accepts a complete ordered list of step ARNs. */
    reorderRecoveryPlanSteps: bindOperation(
      reorderRecoveryPlanStepsOperation(),
    ),
    /** WARNING: RetryDataReplication is deprecated. Causes the data replication initiation sequence to begin immediately upon next Handshake for the specified Source Server ID, regardless of when the previous initiation started. This command will work only if the Source Server is stalled or is in a DISCONNECTED or STOPPED state. */
    retryDataReplication: bindOperation(retryDataReplicationOperation()),
    /** Retries a failed SERVER type execution step. */
    retryRecoveryPlanExecutionStep: bindOperation(
      retryRecoveryPlanExecutionStepOperation(),
    ),
    /** Start replication to origin / target region - applies only to protected instances that originated in EC2. For recovery instances on target region - starts replication back to origin region. For failback instances on origin region - starts replication to target region to re-protect them. */
    reverseReplication: bindOperation(reverseReplicationOperation()),
    /** Initiates a Job for launching the machine that is being failed back to from the specified Recovery Instance. This will run conversion on the failback client and will reboot your machine, thus completing the failback process. */
    startFailbackLaunch: bindOperation(startFailbackLaunchOperation()),
    /** Launches Recovery Instances for the specified Source Servers. For each Source Server you may choose a point in time snapshot to launch from, or use an on demand snapshot. */
    startRecovery: bindOperation(startRecoveryOperation()),
    /** Starts executing a Recovery Plan in DRILL or RECOVERY mode. A plan cannot have more than one execution in a non-terminal status at a time. */
    startRecoveryPlanExecution: bindOperation(
      startRecoveryPlanExecutionOperation(),
    ),
    /** Starts replication for a stopped Source Server. This action would make the Source Server protected again and restart billing for it. */
    startReplication: bindOperation(startReplicationOperation()),
    /** Deploy VPC for the specified Source Network and modify launch templates to use this network. The VPC will be deployed using a dedicated CloudFormation stack. */
    startSourceNetworkRecovery: bindOperation(
      startSourceNetworkRecoveryOperation(),
    ),
    /** Starts replication for a Source Network. This action would make the Source Network protected. */
    startSourceNetworkReplication: bindOperation(
      startSourceNetworkReplicationOperation(),
    ),
    /** Stops the failback process for a specified Recovery Instance. This changes the Failback State of the Recovery Instance back to FAILBACK_NOT_STARTED. Success means AWS accepted the request. */
    stopFailback: bindOperation(stopFailbackOperation()),
    /** Stops replication for a Source Server. This action would make the Source Server unprotected, delete its existing snapshots and stop billing for it. */
    stopReplication: bindOperation(stopReplicationOperation()),
    /** Stops replication for a Source Network. This action would make the Source Network unprotected. */
    stopSourceNetworkReplication: bindOperation(
      stopSourceNetworkReplicationOperation(),
    ),
    /** Adds or overwrites only the specified tags for the specified Elastic Disaster Recovery resource or resources. When you specify an existing tag key, the value is overwritten with the new value. Each resource can have a maximum of 50 tags. Each tag consists of a key and optional value. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Initiates a Job for terminating the EC2 resources associated with the specified Recovery Instances, and then will delete the Recovery Instances from the Elastic Disaster Recovery service. */
    terminateRecoveryInstances: bindOperation(
      terminateRecoveryInstancesOperation(),
    ),
    /** Deletes the specified set of tags from the specified set of Elastic Disaster Recovery resources. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Allows you to update the failback replication configuration of a Recovery Instance by ID. Success means AWS accepted the request. */
    updateFailbackReplicationConfiguration: bindOperation(
      updateFailbackReplicationConfigurationOperation(),
    ),
    /** Updates a LaunchConfiguration by Source Server ID. */
    updateLaunchConfiguration: bindOperation(
      updateLaunchConfigurationOperation(),
    ),
    /** Updates an existing Launch Configuration Template by ID. */
    updateLaunchConfigurationTemplate: bindOperation(
      updateLaunchConfigurationTemplateOperation(),
    ),
    /** Updates a Recovery Plan's name or description. */
    updateRecoveryPlan: bindOperation(updateRecoveryPlanOperation()),
    /** Updates an execution step. Supports two actions: (1) skip a step that is in NOT_STARTED or FAILED status; (2) update the wait duration of a WAIT type step that is in NOT_STARTED status. */
    updateRecoveryPlanExecutionStep: bindOperation(
      updateRecoveryPlanExecutionStepOperation(),
    ),
    /** Updates a Recovery Plan step's name or configuration. Step type is immutable. */
    updateRecoveryPlanStep: bindOperation(updateRecoveryPlanStepOperation()),
    /** Allows you to update a ReplicationConfiguration by Source Server ID. */
    updateReplicationConfiguration: bindOperation(
      updateReplicationConfigurationOperation(),
    ),
    /** Updates a ReplicationConfigurationTemplate by ID. */
    updateReplicationConfigurationTemplate: bindOperation(
      updateReplicationConfigurationTemplateOperation(),
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeJobLogItemsPages: bindOperationPages(
      describeJobLogItemsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeJobsPages: bindOperationPages(describeJobsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeLaunchConfigurationTemplatesPages: bindOperationPages(
      describeLaunchConfigurationTemplatesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeRecoveryInstancesPages: bindOperationPages(
      describeRecoveryInstancesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeRecoverySnapshotsPages: bindOperationPages(
      describeRecoverySnapshotsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeReplicationConfigurationTemplatesPages: bindOperationPages(
      describeReplicationConfigurationTemplatesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeSourceNetworksPages: bindOperationPages(
      describeSourceNetworksOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeSourceServersPages: bindOperationPages(
      describeSourceServersOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listExtensibleSourceServersPages: bindOperationPages(
      listExtensibleSourceServersOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listLaunchActionsPages: bindOperationPages(
      listLaunchActionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRecoveryPlanExecutionStepsPages: bindOperationPages(
      listRecoveryPlanExecutionStepsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRecoveryPlanExecutionsPages: bindOperationPages(
      listRecoveryPlanExecutionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRecoveryPlanStepsPages: bindOperationPages(
      listRecoveryPlanStepsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRecoveryPlansPages: bindOperationPages(
      listRecoveryPlansOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listStagingAccountsPages: bindOperationPages(
      listStagingAccountsOperationDefinition,
    ),
  };
});
