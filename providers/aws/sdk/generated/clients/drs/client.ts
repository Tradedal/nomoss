import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import { pick } from "effect/Struct";
import {
  AccessDeniedException,
  AssociateSourceNetworkStackRequest,
  AssociateSourceNetworkStackResponseContent,
  CancelRecoveryPlanExecutionRequest,
  CancelRecoveryPlanExecutionResponseContent,
  ConflictException,
  CreateExtendedSourceServerRequest,
  CreateExtendedSourceServerResponseContent,
  CreateLaunchConfigurationTemplateRequest,
  CreateLaunchConfigurationTemplateResponseContent,
  CreateRecoveryPlanRequest,
  CreateRecoveryPlanResponseContent,
  CreateRecoveryPlanStepRequest,
  CreateRecoveryPlanStepResponseContent,
  CreateReplicationConfigurationTemplateRequest,
  CreateReplicationConfigurationTemplateResponseContent,
  CreateSourceNetworkRequest,
  CreateSourceNetworkResponseContent,
  DeleteJobRequest,
  DeleteLaunchActionRequest,
  DeleteLaunchConfigurationTemplateRequest,
  DeleteRecoveryInstanceRequest,
  DeleteRecoveryPlanExecutionRequest,
  DeleteRecoveryPlanExecutionResponseContent,
  DeleteRecoveryPlanRequest,
  DeleteRecoveryPlanResponseContent,
  DeleteRecoveryPlanStepRequest,
  DeleteRecoveryPlanStepResponseContent,
  DeleteReplicationConfigurationTemplateRequest,
  DeleteSourceNetworkRequest,
  DeleteSourceServerRequest,
  DescribeJobLogItemsRequest,
  DescribeJobLogItemsResponseContent,
  DescribeJobsRequest,
  DescribeJobsResponseContent,
  DescribeLaunchConfigurationTemplatesRequest,
  DescribeLaunchConfigurationTemplatesResponseContent,
  DescribeRecoveryInstancesRequest,
  DescribeRecoveryInstancesResponseContent,
  DescribeRecoverySnapshotsRequest,
  DescribeRecoverySnapshotsResponseContent,
  DescribeReplicationConfigurationTemplatesRequest,
  DescribeReplicationConfigurationTemplatesResponseContent,
  DescribeSourceNetworksRequest,
  DescribeSourceNetworksResponseContent,
  DescribeSourceServersRequest,
  DescribeSourceServersResponseContent,
  DisconnectRecoveryInstanceRequest,
  DisconnectSourceServerRequest,
  DisconnectSourceServerResponseContent,
  ExportSourceNetworkCfnTemplateRequest,
  ExportSourceNetworkCfnTemplateResponseContent,
  GetFailbackReplicationConfigurationRequest,
  GetFailbackReplicationConfigurationResponseContent,
  GetLaunchConfigurationRequest,
  GetLaunchConfigurationResponseContent,
  GetRecoveryPlanExecutionRequest,
  GetRecoveryPlanExecutionResponseContent,
  GetRecoveryPlanExecutionStepRequest,
  GetRecoveryPlanExecutionStepResponseContent,
  GetRecoveryPlanRequest,
  GetRecoveryPlanResponseContent,
  GetRecoveryPlanStepRequest,
  GetRecoveryPlanStepResponseContent,
  GetReplicationConfigurationRequest,
  GetReplicationConfigurationResponseContent,
  InitializeServiceRequest,
  InternalServerException,
  ListExtensibleSourceServersRequest,
  ListExtensibleSourceServersResponseContent,
  ListLaunchActionsRequest,
  ListLaunchActionsResponseContent,
  ListRecoveryPlanExecutionStepsRequest,
  ListRecoveryPlanExecutionStepsResponseContent,
  ListRecoveryPlanExecutionsRequest,
  ListRecoveryPlanExecutionsResponseContent,
  ListRecoveryPlanStepsRequest,
  ListRecoveryPlanStepsResponseContent,
  ListRecoveryPlansRequest,
  ListRecoveryPlansResponseContent,
  ListStagingAccountsRequest,
  ListStagingAccountsResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  PutLaunchActionRequest,
  PutLaunchActionResponseContent,
  ReorderRecoveryPlanStepsRequest,
  ReorderRecoveryPlanStepsResponseContent,
  ResourceNotFoundException,
  RetryDataReplicationRequest,
  RetryDataReplicationResponseContent,
  RetryRecoveryPlanExecutionStepRequest,
  RetryRecoveryPlanExecutionStepResponseContent,
  ReverseReplicationRequest,
  ReverseReplicationResponseContent,
  ServiceQuotaExceededException,
  StartFailbackLaunchRequest,
  StartFailbackLaunchResponseContent,
  StartRecoveryPlanExecutionRequest,
  StartRecoveryPlanExecutionResponseContent,
  StartRecoveryRequest,
  StartRecoveryResponseContent,
  StartReplicationRequest,
  StartReplicationResponseContent,
  StartSourceNetworkRecoveryRequest,
  StartSourceNetworkRecoveryResponseContent,
  StartSourceNetworkReplicationRequest,
  StartSourceNetworkReplicationResponseContent,
  StopFailbackRequest,
  StopReplicationRequest,
  StopReplicationResponseContent,
  StopSourceNetworkReplicationRequest,
  StopSourceNetworkReplicationResponseContent,
  TagResourceRequest,
  TerminateRecoveryInstancesRequest,
  TerminateRecoveryInstancesResponseContent,
  ThrottlingException,
  UninitializedAccountException,
  UntagResourceRequest,
  UpdateFailbackReplicationConfigurationRequest,
  UpdateLaunchConfigurationRequest,
  UpdateLaunchConfigurationResponseContent,
  UpdateLaunchConfigurationTemplateRequest,
  UpdateLaunchConfigurationTemplateResponseContent,
  UpdateRecoveryPlanExecutionStepRequest,
  UpdateRecoveryPlanExecutionStepResponseContent,
  UpdateRecoveryPlanRequest,
  UpdateRecoveryPlanResponseContent,
  UpdateRecoveryPlanStepRequest,
  UpdateRecoveryPlanStepResponseContent,
  UpdateReplicationConfigurationRequest,
  UpdateReplicationConfigurationResponseContent,
  UpdateReplicationConfigurationTemplateRequest,
  UpdateReplicationConfigurationTemplateResponseContent,
  ValidationException,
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
  schema: ConflictException,
};

const drsErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: InternalServerException,
};

const drsErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const drsErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const drsErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const drsErrorUninitializedAccountException = {
  name: "UninitializedAccountException",
  retryable: null,
  schema: UninitializedAccountException,
};

const drsErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const drsErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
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
      payload: AssociateSourceNetworkStackRequest.mapFields(
        pick(["cfnStackName", "sourceNetworkID"]),
      ),
    },
    input: AssociateSourceNetworkStackRequest,
    output: AssociateSourceNetworkStackResponseContent,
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
      payload: CancelRecoveryPlanExecutionRequest.mapFields(
        pick(["recoveryPlanExecutionArn"]),
      ),
    },
    input: CancelRecoveryPlanExecutionRequest,
    output: CancelRecoveryPlanExecutionResponseContent,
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
      payload: CreateExtendedSourceServerRequest.mapFields(
        pick(["sourceServerArn", "tags"]),
      ),
    },
    input: CreateExtendedSourceServerRequest,
    output: CreateExtendedSourceServerResponseContent,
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
      payload: CreateLaunchConfigurationTemplateRequest.mapFields(
        pick([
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
    input: CreateLaunchConfigurationTemplateRequest,
    output: CreateLaunchConfigurationTemplateResponseContent,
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
      payload: CreateRecoveryPlanRequest.mapFields(
        pick(["clientToken", "name", "description", "tags"]),
      ),
    },
    input: CreateRecoveryPlanRequest,
    output: CreateRecoveryPlanResponseContent,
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
      payload: CreateRecoveryPlanStepRequest.mapFields(
        pick([
          "recoveryPlanArn",
          "stepName",
          "configuration",
          "clientToken",
          "stepOrder",
        ]),
      ),
    },
    input: CreateRecoveryPlanStepRequest,
    output: CreateRecoveryPlanStepResponseContent,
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
      payload: CreateReplicationConfigurationTemplateRequest.mapFields(
        pick([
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
    input: CreateReplicationConfigurationTemplateRequest,
    output: CreateReplicationConfigurationTemplateResponseContent,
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
      payload: CreateSourceNetworkRequest.mapFields(
        pick(["originRegion", "vpcID", "originAccountID", "tags"]),
      ),
    },
    input: CreateSourceNetworkRequest,
    output: CreateSourceNetworkResponseContent,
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
      payload: DeleteJobRequest.mapFields(pick(["jobID"])),
    },
    input: DeleteJobRequest,
    output: Empty(204),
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
      payload: DeleteLaunchActionRequest.mapFields(
        pick(["resourceId", "actionId"]),
      ),
    },
    input: DeleteLaunchActionRequest,
    output: Empty(204),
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
      payload: DeleteLaunchConfigurationTemplateRequest.mapFields(
        pick(["launchConfigurationTemplateID"]),
      ),
    },
    input: DeleteLaunchConfigurationTemplateRequest,
    output: Empty(204),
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
      payload: DeleteRecoveryInstanceRequest.mapFields(
        pick(["recoveryInstanceID"]),
      ),
    },
    input: DeleteRecoveryInstanceRequest,
    output: Empty(200),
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
      payload: DeleteRecoveryPlanRequest.mapFields(pick(["recoveryPlanArn"])),
    },
    input: DeleteRecoveryPlanRequest,
    output: DeleteRecoveryPlanResponseContent,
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
      payload: DeleteRecoveryPlanExecutionRequest.mapFields(
        pick(["recoveryPlanExecutionArn"]),
      ),
    },
    input: DeleteRecoveryPlanExecutionRequest,
    output: DeleteRecoveryPlanExecutionResponseContent,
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
      payload: DeleteRecoveryPlanStepRequest.mapFields(
        pick(["recoveryPlanStepArn"]),
      ),
    },
    input: DeleteRecoveryPlanStepRequest,
    output: DeleteRecoveryPlanStepResponseContent,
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
      payload: DeleteReplicationConfigurationTemplateRequest.mapFields(
        pick(["replicationConfigurationTemplateID"]),
      ),
    },
    input: DeleteReplicationConfigurationTemplateRequest,
    output: Empty(204),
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
      payload: DeleteSourceNetworkRequest.mapFields(pick(["sourceNetworkID"])),
    },
    input: DeleteSourceNetworkRequest,
    output: Empty(204),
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
      payload: DeleteSourceServerRequest.mapFields(pick(["sourceServerID"])),
    },
    input: DeleteSourceServerRequest,
    output: Empty(204),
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
      payload: DescribeJobLogItemsRequest.mapFields(
        pick(["jobID", "maxResults", "nextToken"]),
      ),
    },
    input: DescribeJobLogItemsRequest,
    output: DescribeJobLogItemsResponseContent,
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
      payload: DescribeJobsRequest.mapFields(
        pick(["maxResults", "nextToken", "filters"]),
      ),
    },
    input: DescribeJobsRequest,
    output: DescribeJobsResponseContent,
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
      payload: DescribeLaunchConfigurationTemplatesRequest.mapFields(
        pick(["launchConfigurationTemplateIDs", "maxResults", "nextToken"]),
      ),
    },
    input: DescribeLaunchConfigurationTemplatesRequest,
    output: DescribeLaunchConfigurationTemplatesResponseContent,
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
      payload: DescribeRecoveryInstancesRequest.mapFields(
        pick(["maxResults", "nextToken", "filters"]),
      ),
    },
    input: DescribeRecoveryInstancesRequest,
    output: DescribeRecoveryInstancesResponseContent,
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
      payload: DescribeRecoverySnapshotsRequest.mapFields(
        pick(["sourceServerID", "maxResults", "nextToken", "filters", "order"]),
      ),
    },
    input: DescribeRecoverySnapshotsRequest,
    output: DescribeRecoverySnapshotsResponseContent,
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
      payload: DescribeReplicationConfigurationTemplatesRequest.mapFields(
        pick([
          "replicationConfigurationTemplateIDs",
          "maxResults",
          "nextToken",
        ]),
      ),
    },
    input: DescribeReplicationConfigurationTemplatesRequest,
    output: DescribeReplicationConfigurationTemplatesResponseContent,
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
      payload: DescribeSourceNetworksRequest.mapFields(
        pick(["maxResults", "nextToken", "filters"]),
      ),
    },
    input: DescribeSourceNetworksRequest,
    output: DescribeSourceNetworksResponseContent,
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
      payload: DescribeSourceServersRequest.mapFields(
        pick(["maxResults", "nextToken", "filters"]),
      ),
    },
    input: DescribeSourceServersRequest,
    output: DescribeSourceServersResponseContent,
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
      payload: DisconnectRecoveryInstanceRequest.mapFields(
        pick(["recoveryInstanceID"]),
      ),
    },
    input: DisconnectRecoveryInstanceRequest,
    output: Empty(200),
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
      payload: DisconnectSourceServerRequest.mapFields(
        pick(["sourceServerID"]),
      ),
    },
    input: DisconnectSourceServerRequest,
    output: DisconnectSourceServerResponseContent,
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
      payload: ExportSourceNetworkCfnTemplateRequest.mapFields(
        pick(["sourceNetworkID"]),
      ),
    },
    input: ExportSourceNetworkCfnTemplateRequest,
    output: ExportSourceNetworkCfnTemplateResponseContent,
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
      payload: GetFailbackReplicationConfigurationRequest.mapFields(
        pick(["recoveryInstanceID"]),
      ),
    },
    input: GetFailbackReplicationConfigurationRequest,
    output: GetFailbackReplicationConfigurationResponseContent,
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
      payload: GetLaunchConfigurationRequest.mapFields(
        pick(["sourceServerID"]),
      ),
    },
    input: GetLaunchConfigurationRequest,
    output: GetLaunchConfigurationResponseContent,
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
      payload: GetRecoveryPlanRequest.mapFields(pick(["recoveryPlanArn"])),
    },
    input: GetRecoveryPlanRequest,
    output: GetRecoveryPlanResponseContent,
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
      payload: GetRecoveryPlanExecutionRequest.mapFields(
        pick(["recoveryPlanExecutionArn"]),
      ),
    },
    input: GetRecoveryPlanExecutionRequest,
    output: GetRecoveryPlanExecutionResponseContent,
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
      payload: GetRecoveryPlanExecutionStepRequest.mapFields(
        pick(["recoveryPlanExecutionStepArn"]),
      ),
    },
    input: GetRecoveryPlanExecutionStepRequest,
    output: GetRecoveryPlanExecutionStepResponseContent,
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
      payload: GetRecoveryPlanStepRequest.mapFields(
        pick(["recoveryPlanStepArn"]),
      ),
    },
    input: GetRecoveryPlanStepRequest,
    output: GetRecoveryPlanStepResponseContent,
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
      payload: GetReplicationConfigurationRequest.mapFields(
        pick(["sourceServerID"]),
      ),
    },
    input: GetReplicationConfigurationRequest,
    output: GetReplicationConfigurationResponseContent,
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
    input: InitializeServiceRequest,
    output: Empty(204),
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
      payload: ListExtensibleSourceServersRequest.mapFields(
        pick(["stagingAccountID", "maxResults", "nextToken"]),
      ),
    },
    input: ListExtensibleSourceServersRequest,
    output: ListExtensibleSourceServersResponseContent,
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
      payload: ListLaunchActionsRequest.mapFields(
        pick(["resourceId", "maxResults", "nextToken", "filters"]),
      ),
    },
    input: ListLaunchActionsRequest,
    output: ListLaunchActionsResponseContent,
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
      payload: ListRecoveryPlanExecutionStepsRequest.mapFields(
        pick(["filter", "maxResults", "nextToken", "recoveryPlanExecutionArn"]),
      ),
    },
    input: ListRecoveryPlanExecutionStepsRequest,
    output: ListRecoveryPlanExecutionStepsResponseContent,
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
      payload: ListRecoveryPlanExecutionsRequest.mapFields(
        pick(["recoveryPlanArn", "maxResults", "nextToken", "status"]),
      ),
    },
    input: ListRecoveryPlanExecutionsRequest,
    output: ListRecoveryPlanExecutionsResponseContent,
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
      payload: ListRecoveryPlanStepsRequest.mapFields(
        pick(["recoveryPlanArn", "maxResults", "nextToken"]),
      ),
    },
    input: ListRecoveryPlanStepsRequest,
    output: ListRecoveryPlanStepsResponseContent,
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
      payload: ListRecoveryPlansRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListRecoveryPlansRequest,
    output: ListRecoveryPlansResponseContent,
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
      query: ListStagingAccountsRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListStagingAccountsRequest,
    output: ListStagingAccountsResponseContent,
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
      params: ListTagsForResourceRequest.mapFields(pick(["resourceArn"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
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
      payload: PutLaunchActionRequest.mapFields(
        pick([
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
    input: PutLaunchActionRequest,
    output: PutLaunchActionResponseContent,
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
      payload: ReorderRecoveryPlanStepsRequest.mapFields(
        pick(["orderedStepArns", "recoveryPlanArn"]),
      ),
    },
    input: ReorderRecoveryPlanStepsRequest,
    output: ReorderRecoveryPlanStepsResponseContent,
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
      payload: RetryDataReplicationRequest.mapFields(pick(["sourceServerID"])),
    },
    input: RetryDataReplicationRequest,
    output: RetryDataReplicationResponseContent,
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
      payload: RetryRecoveryPlanExecutionStepRequest.mapFields(
        pick(["recoveryPlanExecutionStepArn"]),
      ),
    },
    input: RetryRecoveryPlanExecutionStepRequest,
    output: RetryRecoveryPlanExecutionStepResponseContent,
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
      payload: ReverseReplicationRequest.mapFields(
        pick(["recoveryInstanceID"]),
      ),
    },
    input: ReverseReplicationRequest,
    output: ReverseReplicationResponseContent,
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
      payload: StartFailbackLaunchRequest.mapFields(
        pick(["recoveryInstanceIDs", "tags"]),
      ),
    },
    input: StartFailbackLaunchRequest,
    output: StartFailbackLaunchResponseContent,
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
      payload: StartRecoveryRequest.mapFields(
        pick(["sourceServers", "isDrill", "tags"]),
      ),
    },
    input: StartRecoveryRequest,
    output: StartRecoveryResponseContent,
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
      payload: StartRecoveryPlanExecutionRequest.mapFields(
        pick([
          "mode",
          "sourceServers",
          "recoveryPlanArn",
          "clientToken",
          "tags",
        ]),
      ),
    },
    input: StartRecoveryPlanExecutionRequest,
    output: StartRecoveryPlanExecutionResponseContent,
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
      payload: StartReplicationRequest.mapFields(pick(["sourceServerID"])),
    },
    input: StartReplicationRequest,
    output: StartReplicationResponseContent,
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
      payload: StartSourceNetworkRecoveryRequest.mapFields(
        pick(["deployAsNew", "sourceNetworks", "tags"]),
      ),
    },
    input: StartSourceNetworkRecoveryRequest,
    output: StartSourceNetworkRecoveryResponseContent,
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
      payload: StartSourceNetworkReplicationRequest.mapFields(
        pick(["sourceNetworkID"]),
      ),
    },
    input: StartSourceNetworkReplicationRequest,
    output: StartSourceNetworkReplicationResponseContent,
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
      payload: StopFailbackRequest.mapFields(pick(["recoveryInstanceID"])),
    },
    input: StopFailbackRequest,
    output: Empty(200),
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
      payload: StopReplicationRequest.mapFields(pick(["sourceServerID"])),
    },
    input: StopReplicationRequest,
    output: StopReplicationResponseContent,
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
      payload: StopSourceNetworkReplicationRequest.mapFields(
        pick(["sourceNetworkID"]),
      ),
    },
    input: StopSourceNetworkReplicationRequest,
    output: StopSourceNetworkReplicationResponseContent,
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
      params: TagResourceRequest.mapFields(pick(["resourceArn"])),
      payload: TagResourceRequest.mapFields(pick(["tags"])),
    },
    input: TagResourceRequest,
    output: Empty(200),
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
      payload: TerminateRecoveryInstancesRequest.mapFields(
        pick(["recoveryInstanceIDs"]),
      ),
    },
    input: TerminateRecoveryInstancesRequest,
    output: TerminateRecoveryInstancesResponseContent,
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
      params: UntagResourceRequest.mapFields(pick(["resourceArn"])),
      query: UntagResourceRequest.mapFields(pick(["tagKeys"])),
    },
    input: UntagResourceRequest,
    output: Empty(200),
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
      payload: UpdateFailbackReplicationConfigurationRequest.mapFields(
        pick([
          "bandwidthThrottling",
          "internetProtocol",
          "usePrivateIP",
          "recoveryInstanceID",
          "name",
        ]),
      ),
    },
    input: UpdateFailbackReplicationConfigurationRequest,
    output: Empty(200),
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
      payload: UpdateLaunchConfigurationRequest.mapFields(
        pick([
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
    input: UpdateLaunchConfigurationRequest,
    output: UpdateLaunchConfigurationResponseContent,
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
      payload: UpdateLaunchConfigurationTemplateRequest.mapFields(
        pick([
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
    input: UpdateLaunchConfigurationTemplateRequest,
    output: UpdateLaunchConfigurationTemplateResponseContent,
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
      payload: UpdateRecoveryPlanRequest.mapFields(
        pick(["recoveryPlanArn", "name", "description"]),
      ),
    },
    input: UpdateRecoveryPlanRequest,
    output: UpdateRecoveryPlanResponseContent,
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
      payload: UpdateRecoveryPlanExecutionStepRequest.mapFields(
        pick([
          "recoveryPlanExecutionStepArn",
          "servers",
          "waitDurationMinutes",
          "status",
        ]),
      ),
    },
    input: UpdateRecoveryPlanExecutionStepRequest,
    output: UpdateRecoveryPlanExecutionStepResponseContent,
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
      payload: UpdateRecoveryPlanStepRequest.mapFields(
        pick(["stepName", "configuration", "recoveryPlanStepArn"]),
      ),
    },
    input: UpdateRecoveryPlanStepRequest,
    output: UpdateRecoveryPlanStepResponseContent,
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
      payload: UpdateReplicationConfigurationRequest.mapFields(
        pick([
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
    input: UpdateReplicationConfigurationRequest,
    output: UpdateReplicationConfigurationResponseContent,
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
      payload: UpdateReplicationConfigurationTemplateRequest.mapFields(
        pick([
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
    input: UpdateReplicationConfigurationTemplateRequest,
    output: UpdateReplicationConfigurationTemplateResponseContent,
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
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(associateSourceNetworkStackOperation()),
  );

/** Cancels an in-progress Recovery Plan execution. Remaining steps are skipped. */
export const makeCancelRecoveryPlanExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(cancelRecoveryPlanExecutionOperation()),
  );

/** Create an extended source server in the target Account based on the source server in staging account. */
export const makeCreateExtendedSourceServer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(createExtendedSourceServerOperation()),
  );

/** Creates a new Launch Configuration Template. */
export const makeCreateLaunchConfigurationTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(createLaunchConfigurationTemplateOperation()),
  );

/** Creates a Recovery Plan to orchestrate multi-server disaster recovery. */
export const makeCreateRecoveryPlan = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(createRecoveryPlanOperation()),
  );

/** Creates a step in a Recovery Plan. A step is either SERVER type (servers to recover in parallel) or WAIT type (timed pause between steps). */
export const makeCreateRecoveryPlanStep = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(createRecoveryPlanStepOperation()),
  );

/** Creates a new ReplicationConfigurationTemplate. */
export const makeCreateReplicationConfigurationTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(
      createReplicationConfigurationTemplateOperation(),
    ),
  );

/** Create a new Source Network resource for a provided VPC ID. */
export const makeCreateSourceNetwork = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(createSourceNetworkOperation()),
  );

/** Deletes a single Job by ID. Success means AWS accepted the request. */
export const makeDeleteJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(deleteJobOperation()),
  );

/** Deletes a resource launch action. Success means AWS accepted the request. */
export const makeDeleteLaunchAction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(deleteLaunchActionOperation()),
  );

/** Deletes a single Launch Configuration Template by ID. Success means AWS accepted the request. */
export const makeDeleteLaunchConfigurationTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(deleteLaunchConfigurationTemplateOperation()),
  );

/** Deletes a single Recovery Instance by ID. This deletes the Recovery Instance resource from Elastic Disaster Recovery. The Recovery Instance must be disconnected first in order to delete it. Success means AWS accepted the request. */
export const makeDeleteRecoveryInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(deleteRecoveryInstanceOperation()),
  );

/** Deletes a Recovery Plan. Cannot delete a plan that has an execution in a non-terminal status (CREATED, IN_PROGRESS). */
export const makeDeleteRecoveryPlan = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(deleteRecoveryPlanOperation()),
  );

/** Deletes a Recovery Plan execution record. Must be in a terminal status. */
export const makeDeleteRecoveryPlanExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(deleteRecoveryPlanExecutionOperation()),
  );

/** Deletes a step from a Recovery Plan. */
export const makeDeleteRecoveryPlanStep = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(deleteRecoveryPlanStepOperation()),
  );

/** Deletes a single Replication Configuration Template by ID Success means AWS accepted the request. */
export const makeDeleteReplicationConfigurationTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(
      deleteReplicationConfigurationTemplateOperation(),
    ),
  );

/** Delete Source Network resource. Success means AWS accepted the request. */
export const makeDeleteSourceNetwork = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(deleteSourceNetworkOperation()),
  );

/** Deletes a single Source Server by ID. The Source Server must be disconnected first. Success means AWS accepted the request. */
export const makeDeleteSourceServer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(deleteSourceServerOperation()),
  );

/** Retrieves a detailed Job log with pagination. This call returns one page. Use describeJobLogItemsPages to read subsequent pages. */
export const makeDescribeJobLogItems = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(describeJobLogItemsOperation()),
  );

/** Returns a list of Jobs. Use the JobsID and fromDate and toDate filters to limit which jobs are returned. The response is sorted by creationDataTime - latest date first. Jobs are created by the StartRecovery, TerminateRecoveryInstances and StartFailbackLaunch APIs. Jobs are also created by DiagnosticLaunch and TerminateDiagnosticInstances, which are APIs available only to *Support* and only used in response to relevant support tickets. This call returns one page. Use describeJobsPages to read subsequent pages. */
export const makeDescribeJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(describeJobsOperation()),
  );

/** Lists all Launch Configuration Templates, filtered by Launch Configuration Template IDs This call returns one page. Use describeLaunchConfigurationTemplatesPages to read subsequent pages. */
export const makeDescribeLaunchConfigurationTemplates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(
      describeLaunchConfigurationTemplatesOperation(),
    ),
  );

/** Lists all Recovery Instances or multiple Recovery Instances by ID. This call returns one page. Use describeRecoveryInstancesPages to read subsequent pages. */
export const makeDescribeRecoveryInstances = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(describeRecoveryInstancesOperation()),
  );

/** Lists all Recovery Snapshots for a single Source Server. This call returns one page. Use describeRecoverySnapshotsPages to read subsequent pages. */
export const makeDescribeRecoverySnapshots = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(describeRecoverySnapshotsOperation()),
  );

/** Lists all ReplicationConfigurationTemplates, filtered by Source Server IDs. This call returns one page. Use describeReplicationConfigurationTemplatesPages to read subsequent pages. */
export const makeDescribeReplicationConfigurationTemplates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(
      describeReplicationConfigurationTemplatesOperation(),
    ),
  );

/** Lists all Source Networks or multiple Source Networks filtered by ID. This call returns one page. Use describeSourceNetworksPages to read subsequent pages. */
export const makeDescribeSourceNetworks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(describeSourceNetworksOperation()),
  );

/** Lists all Source Servers or multiple Source Servers filtered by ID. This call returns one page. Use describeSourceServersPages to read subsequent pages. */
export const makeDescribeSourceServers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(describeSourceServersOperation()),
  );

/** Disconnect a Recovery Instance from Elastic Disaster Recovery. Data replication is stopped immediately. All AWS resources created by Elastic Disaster Recovery for enabling the replication of the Recovery Instance will be terminated / deleted within 90 minutes. If the agent on the Recovery Instance has not been prevented from communicating with the Elastic Disaster Recovery service, then it will receive a command to uninstall itself (within approximately 10 minutes). The following properties of the Recovery Instance will be changed immediately: dataReplicationInfo.dataReplicationState will be set to DISCONNECTED; The totalStorageBytes property for each of dataReplicationInfo.replicatedDisks will be set to zero; dataReplicationInfo.lagDuration and dataReplicationInfo.lagDuration will be nullified. Success means AWS accepted the request. */
export const makeDisconnectRecoveryInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(disconnectRecoveryInstanceOperation()),
  );

/** Disconnects a specific Source Server from Elastic Disaster Recovery. Data replication is stopped immediately. All AWS resources created by Elastic Disaster Recovery for enabling the replication of the Source Server will be terminated / deleted within 90 minutes. You cannot disconnect a Source Server if it has a Recovery Instance. If the agent on the Source Server has not been prevented from communicating with the Elastic Disaster Recovery service, then it will receive a command to uninstall itself (within approximately 10 minutes). The following properties of the SourceServer will be changed immediately: dataReplicationInfo.dataReplicationState will be set to DISCONNECTED; The totalStorageBytes property for each of dataReplicationInfo.replicatedDisks will be set to zero; dataReplicationInfo.lagDuration and dataReplicationInfo.lagDuration will be nullified. */
export const makeDisconnectSourceServer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(disconnectSourceServerOperation()),
  );

/** Export the Source Network CloudFormation template to an S3 bucket. */
export const makeExportSourceNetworkCfnTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(exportSourceNetworkCfnTemplateOperation()),
  );

/** Lists all Failback ReplicationConfigurations, filtered by Recovery Instance ID. */
export const makeGetFailbackReplicationConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(
      getFailbackReplicationConfigurationOperation(),
    ),
  );

/** Gets a LaunchConfiguration, filtered by Source Server IDs. */
export const makeGetLaunchConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(getLaunchConfigurationOperation()),
  );

/** Gets a Recovery Plan by ARN. */
export const makeGetRecoveryPlan = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(getRecoveryPlanOperation()),
  );

/** Gets the details of a Recovery Plan execution. */
export const makeGetRecoveryPlanExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(getRecoveryPlanExecutionOperation()),
  );

/** Gets the details of a step within a Recovery Plan execution. */
export const makeGetRecoveryPlanExecutionStep = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(getRecoveryPlanExecutionStepOperation()),
  );

/** Gets a Recovery Plan step by ARN. */
export const makeGetRecoveryPlanStep = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(getRecoveryPlanStepOperation()),
  );

/** Gets a ReplicationConfiguration, filtered by Source Server ID. */
export const makeGetReplicationConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(getReplicationConfigurationOperation()),
  );

/** Initialize Elastic Disaster Recovery. Success means AWS accepted the request. */
export const makeInitializeService = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(initializeServiceOperation()),
  );

/** Returns a list of source servers on a staging account that are extensible, which means that: a. The source server is not already extended into this Account. b. The source server on the Account we’re reading from is not an extension of another source server. This call returns one page. Use listExtensibleSourceServersPages to read subsequent pages. */
export const makeListExtensibleSourceServers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(listExtensibleSourceServersOperation()),
  );

/** Lists resource launch actions. This call returns one page. Use listLaunchActionsPages to read subsequent pages. */
export const makeListLaunchActions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(listLaunchActionsOperation()),
  );

/** Lists all steps within a Recovery Plan execution. This call returns one page. Use listRecoveryPlanExecutionStepsPages to read subsequent pages. */
export const makeListRecoveryPlanExecutionSteps = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(listRecoveryPlanExecutionStepsOperation()),
  );

/** Lists executions of Recovery Plans, optionally filtered by plan or status. This call returns one page. Use listRecoveryPlanExecutionsPages to read subsequent pages. */
export const makeListRecoveryPlanExecutions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(listRecoveryPlanExecutionsOperation()),
  );

/** Lists all steps in a Recovery Plan. This call returns one page. Use listRecoveryPlanStepsPages to read subsequent pages. */
export const makeListRecoveryPlanSteps = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(listRecoveryPlanStepsOperation()),
  );

/** Lists all Recovery Plans in the account. This call returns one page. Use listRecoveryPlansPages to read subsequent pages. */
export const makeListRecoveryPlans = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(listRecoveryPlansOperation()),
  );

/** Returns an array of staging accounts for existing extended source servers. This call returns one page. Use listStagingAccountsPages to read subsequent pages. */
export const makeListStagingAccounts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(listStagingAccountsOperation()),
  );

/** List all tags for your Elastic Disaster Recovery resources. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(listTagsForResourceOperation()),
  );

/** Puts a resource launch action. */
export const makePutLaunchAction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(putLaunchActionOperation()),
  );

/** Reorders steps in a Recovery Plan. Accepts a complete ordered list of step ARNs. */
export const makeReorderRecoveryPlanSteps = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(reorderRecoveryPlanStepsOperation()),
  );

/** WARNING: RetryDataReplication is deprecated. Causes the data replication initiation sequence to begin immediately upon next Handshake for the specified Source Server ID, regardless of when the previous initiation started. This command will work only if the Source Server is stalled or is in a DISCONNECTED or STOPPED state. */
export const makeRetryDataReplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(retryDataReplicationOperation()),
  );

/** Retries a failed SERVER type execution step. */
export const makeRetryRecoveryPlanExecutionStep = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(retryRecoveryPlanExecutionStepOperation()),
  );

/** Start replication to origin / target region - applies only to protected instances that originated in EC2. For recovery instances on target region - starts replication back to origin region. For failback instances on origin region - starts replication to target region to re-protect them. */
export const makeReverseReplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(reverseReplicationOperation()),
  );

/** Initiates a Job for launching the machine that is being failed back to from the specified Recovery Instance. This will run conversion on the failback client and will reboot your machine, thus completing the failback process. */
export const makeStartFailbackLaunch = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(startFailbackLaunchOperation()),
  );

/** Launches Recovery Instances for the specified Source Servers. For each Source Server you may choose a point in time snapshot to launch from, or use an on demand snapshot. */
export const makeStartRecovery = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(startRecoveryOperation()),
  );

/** Starts executing a Recovery Plan in DRILL or RECOVERY mode. A plan cannot have more than one execution in a non-terminal status at a time. */
export const makeStartRecoveryPlanExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(startRecoveryPlanExecutionOperation()),
  );

/** Starts replication for a stopped Source Server. This action would make the Source Server protected again and restart billing for it. */
export const makeStartReplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(startReplicationOperation()),
  );

/** Deploy VPC for the specified Source Network and modify launch templates to use this network. The VPC will be deployed using a dedicated CloudFormation stack. */
export const makeStartSourceNetworkRecovery = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(startSourceNetworkRecoveryOperation()),
  );

/** Starts replication for a Source Network. This action would make the Source Network protected. */
export const makeStartSourceNetworkReplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(startSourceNetworkReplicationOperation()),
  );

/** Stops the failback process for a specified Recovery Instance. This changes the Failback State of the Recovery Instance back to FAILBACK_NOT_STARTED. Success means AWS accepted the request. */
export const makeStopFailback = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(stopFailbackOperation()),
  );

/** Stops replication for a Source Server. This action would make the Source Server unprotected, delete its existing snapshots and stop billing for it. */
export const makeStopReplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(stopReplicationOperation()),
  );

/** Stops replication for a Source Network. This action would make the Source Network unprotected. */
export const makeStopSourceNetworkReplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(stopSourceNetworkReplicationOperation()),
  );

/** Adds or overwrites only the specified tags for the specified Elastic Disaster Recovery resource or resources. When you specify an existing tag key, the value is overwritten with the new value. Each resource can have a maximum of 50 tags. Each tag consists of a key and optional value. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(tagResourceOperation()),
  );

/** Initiates a Job for terminating the EC2 resources associated with the specified Recovery Instances, and then will delete the Recovery Instances from the Elastic Disaster Recovery service. */
export const makeTerminateRecoveryInstances = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(terminateRecoveryInstancesOperation()),
  );

/** Deletes the specified set of tags from the specified set of Elastic Disaster Recovery resources. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(untagResourceOperation()),
  );

/** Allows you to update the failback replication configuration of a Recovery Instance by ID. Success means AWS accepted the request. */
export const makeUpdateFailbackReplicationConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(
      updateFailbackReplicationConfigurationOperation(),
    ),
  );

/** Updates a LaunchConfiguration by Source Server ID. */
export const makeUpdateLaunchConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(updateLaunchConfigurationOperation()),
  );

/** Updates an existing Launch Configuration Template by ID. */
export const makeUpdateLaunchConfigurationTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(updateLaunchConfigurationTemplateOperation()),
  );

/** Updates a Recovery Plan's name or description. */
export const makeUpdateRecoveryPlan = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(updateRecoveryPlanOperation()),
  );

/** Updates an execution step. Supports two actions: (1) skip a step that is in NOT_STARTED or FAILED status; (2) update the wait duration of a WAIT type step that is in NOT_STARTED status. */
export const makeUpdateRecoveryPlanExecutionStep = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(updateRecoveryPlanExecutionStepOperation()),
  );

/** Updates a Recovery Plan step's name or configuration. Step type is immutable. */
export const makeUpdateRecoveryPlanStep = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(updateRecoveryPlanStepOperation()),
  );

/** Allows you to update a ReplicationConfiguration by Source Server ID. */
export const makeUpdateReplicationConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(updateReplicationConfigurationOperation()),
  );

/** Updates a ReplicationConfigurationTemplate by ID. */
export const makeUpdateReplicationConfigurationTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(drsService)(
      updateReplicationConfigurationTemplateOperation(),
    ),
  );

/** The makeDrsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeDrsClient = /* @__PURE__ */ map(AwsClient, (aws) => {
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
