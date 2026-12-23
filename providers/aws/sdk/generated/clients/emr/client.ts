import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
import {
  AccessDeniedException,
  AddInstanceFleetInput,
  AddInstanceFleetOutput,
  AddInstanceGroupsInput,
  AddInstanceGroupsOutput,
  AddJobFlowStepsInput,
  AddJobFlowStepsOutput,
  AddTagsInput,
  CancelStepsInput,
  CancelStepsOutput,
  ConflictException,
  CreatePersistentAppUIInput,
  CreatePersistentAppUIOutput,
  CreateSecurityConfigurationInput,
  CreateSecurityConfigurationOutput,
  CreateStudioInput,
  CreateStudioOutput,
  CreateStudioSessionMappingInput,
  DeleteSecurityConfigurationInput,
  DeleteStudioInput,
  DeleteStudioSessionMappingInput,
  DescribeClusterInput,
  DescribeClusterOutput,
  DescribeJobFlowsInput,
  DescribeJobFlowsOutput,
  DescribeNotebookExecutionInput,
  DescribeNotebookExecutionOutput,
  DescribePersistentAppUIInput,
  DescribePersistentAppUIOutput,
  DescribeReleaseLabelInput,
  DescribeReleaseLabelOutput,
  DescribeSecurityConfigurationInput,
  DescribeSecurityConfigurationOutput,
  DescribeStepInput,
  DescribeStepOutput,
  DescribeStudioInput,
  DescribeStudioOutput,
  GetAutoTerminationPolicyInput,
  GetAutoTerminationPolicyOutput,
  GetBlockPublicAccessConfigurationInput,
  GetBlockPublicAccessConfigurationOutput,
  GetClusterSessionCredentialsInput,
  GetClusterSessionCredentialsOutput,
  GetManagedScalingPolicyInput,
  GetManagedScalingPolicyOutput,
  GetOnClusterAppUIPresignedURLInput,
  GetOnClusterAppUIPresignedURLOutput,
  GetPersistentAppUIPresignedURLInput,
  GetPersistentAppUIPresignedURLOutput,
  GetSessionEndpointInput,
  GetSessionEndpointOutput,
  GetSessionInput,
  GetSessionOutput,
  GetStudioSessionMappingInput,
  GetStudioSessionMappingOutput,
  GetSystemTablesConfigurationInput,
  GetSystemTablesConfigurationOutput,
  InternalServerError,
  InternalServerException,
  InvalidRequestException,
  ListBootstrapActionsInput,
  ListBootstrapActionsOutput,
  ListClustersInput,
  ListClustersOutput,
  ListInstanceFleetsInput,
  ListInstanceFleetsOutput,
  ListInstanceGroupsInput,
  ListInstanceGroupsOutput,
  ListInstancesInput,
  ListInstancesOutput,
  ListNotebookExecutionsInput,
  ListNotebookExecutionsOutput,
  ListReleaseLabelsInput,
  ListReleaseLabelsOutput,
  ListSecurityConfigurationsInput,
  ListSecurityConfigurationsOutput,
  ListSessionsInput,
  ListSessionsOutput,
  ListStepsInput,
  ListStepsOutput,
  ListStudioSessionMappingsInput,
  ListStudioSessionMappingsOutput,
  ListStudiosInput,
  ListStudiosOutput,
  ListSupportedInstanceTypesInput,
  ListSupportedInstanceTypesOutput,
  ModifyClusterInput,
  ModifyClusterOutput,
  ModifyInstanceFleetInput,
  ModifyInstanceGroupsInput,
  PutAutoScalingPolicyInput,
  PutAutoScalingPolicyOutput,
  PutAutoTerminationPolicyInput,
  PutBlockPublicAccessConfigurationInput,
  PutManagedScalingPolicyInput,
  PutSystemTablesConfigurationInput,
  PutSystemTablesConfigurationOutput,
  RemoveAutoScalingPolicyInput,
  RemoveAutoTerminationPolicyInput,
  RemoveManagedScalingPolicyInput,
  RemoveTagsInput,
  RunJobFlowInput,
  RunJobFlowOutput,
  SetKeepJobFlowAliveWhenNoStepsInput,
  SetTerminationProtectionInput,
  SetUnhealthyNodeReplacementInput,
  SetVisibleToAllUsersInput,
  StartNotebookExecutionInput,
  StartNotebookExecutionOutput,
  StartSessionInput,
  StartSessionOutput,
  StopNotebookExecutionInput,
  TerminateJobFlowsInput,
  TerminateSessionInput,
  TerminateSessionOutput,
  ThrottlingException,
  UpdateStudioInput,
  UpdateStudioSessionMappingInput,
  ValidationException,
} from "./schemas.js";

export const emrService: AwsServiceDefinition = {
  service: "com.amazonaws.emr#ElasticMapReduce",
  version: "2009-03-31",
  protocol: "awsJson1_1",
  signingName: "elasticmapreduce",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://elasticmapreduce.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://elasticmapreduce.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://elasticmapreduce.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://elasticmapreduce.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://elasticmapreduce.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://elasticmapreduce.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://elasticmapreduce-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://elasticmapreduce.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://elasticmapreduce-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://elasticmapreduce-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://elasticmapreduce-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://elasticmapreduce-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://elasticmapreduce-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://elasticmapreduce.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://elasticmapreduce.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://elasticmapreduce.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://elasticmapreduce.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://elasticmapreduce.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://elasticmapreduce.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://elasticmapreduce-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://elasticmapreduce-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://elasticmapreduce-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://elasticmapreduce-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://elasticmapreduce-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://elasticmapreduce-fips.{region}.api.amazonwebservices.eu",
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

const emrErrorInvalidRequestException = {
  name: "InvalidRequestException",
  retryable: null,
  schema: InvalidRequestException,
};

const emrErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: InternalServerException,
};

const emrErrorInternalServerError = {
  name: "InternalServerError",
  code: "InternalFailure",
  retryable: null,
  schema: InternalServerError,
};

const emrErrorValidationException = {
  name: "ValidationException",
  code: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const emrErrorAccessDeniedException = {
  name: "AccessDeniedException",
  code: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const emrErrorThrottlingException = {
  name: "ThrottlingException",
  code: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const emrErrorConflictException = {
  name: "ConflictException",
  code: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const addInstanceFleetOperation = () =>
  ({
    name: "AddInstanceFleet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.AddInstanceFleet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: AddInstanceFleetInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AddInstanceFleetInput,
    output: AddInstanceFleetOutput,
    errors: [emrErrorInvalidRequestException, emrErrorInternalServerException],
  }) as const;

const addInstanceGroupsOperation = () =>
  ({
    name: "AddInstanceGroups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.AddInstanceGroups",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: AddInstanceGroupsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AddInstanceGroupsInput,
    output: AddInstanceGroupsOutput,
    errors: [emrErrorInternalServerError],
  }) as const;

const addJobFlowStepsOperation = () =>
  ({
    name: "AddJobFlowSteps",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.AddJobFlowSteps",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: AddJobFlowStepsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AddJobFlowStepsInput,
    output: AddJobFlowStepsOutput,
    errors: [emrErrorInternalServerError],
  }) as const;

const addTagsOperation = () =>
  ({
    name: "AddTags",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.AddTags",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: AddTagsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AddTagsInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [emrErrorInvalidRequestException, emrErrorInternalServerException],
  }) as const;

const cancelStepsOperation = () =>
  ({
    name: "CancelSteps",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.CancelSteps",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CancelStepsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CancelStepsInput,
    output: CancelStepsOutput,
    errors: [emrErrorInvalidRequestException, emrErrorInternalServerError],
  }) as const;

const createPersistentAppUIOperation = () =>
  ({
    name: "CreatePersistentAppUI",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.CreatePersistentAppUI",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreatePersistentAppUIInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreatePersistentAppUIInput,
    output: CreatePersistentAppUIOutput,
    errors: [emrErrorInvalidRequestException, emrErrorInternalServerException],
  }) as const;

const createSecurityConfigurationOperation = () =>
  ({
    name: "CreateSecurityConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.CreateSecurityConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateSecurityConfigurationInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateSecurityConfigurationInput,
    output: CreateSecurityConfigurationOutput,
    errors: [emrErrorInvalidRequestException, emrErrorInternalServerException],
  }) as const;

const createStudioOperation = () =>
  ({
    name: "CreateStudio",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.CreateStudio",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateStudioInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateStudioInput,
    output: CreateStudioOutput,
    errors: [emrErrorInvalidRequestException, emrErrorInternalServerException],
  }) as const;

const createStudioSessionMappingOperation = () =>
  ({
    name: "CreateStudioSessionMapping",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.CreateStudioSessionMapping",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateStudioSessionMappingInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateStudioSessionMappingInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [emrErrorInvalidRequestException, emrErrorInternalServerError],
  }) as const;

const deleteSecurityConfigurationOperation = () =>
  ({
    name: "DeleteSecurityConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.DeleteSecurityConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteSecurityConfigurationInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteSecurityConfigurationInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [emrErrorInvalidRequestException, emrErrorInternalServerException],
  }) as const;

const deleteStudioOperation = () =>
  ({
    name: "DeleteStudio",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.DeleteStudio",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteStudioInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteStudioInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [emrErrorInvalidRequestException, emrErrorInternalServerException],
  }) as const;

const deleteStudioSessionMappingOperation = () =>
  ({
    name: "DeleteStudioSessionMapping",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.DeleteStudioSessionMapping",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteStudioSessionMappingInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteStudioSessionMappingInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [emrErrorInvalidRequestException, emrErrorInternalServerError],
  }) as const;

const describeClusterOperation = () =>
  ({
    name: "DescribeCluster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.DescribeCluster",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeClusterInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeClusterInput,
    output: DescribeClusterOutput,
    errors: [emrErrorInvalidRequestException, emrErrorInternalServerException],
  }) as const;

const describeJobFlowsOperation = () =>
  ({
    name: "DescribeJobFlows",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.DescribeJobFlows",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeJobFlowsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeJobFlowsInput,
    output: DescribeJobFlowsOutput,
    errors: [emrErrorInternalServerError],
  }) as const;

const describeNotebookExecutionOperation = () =>
  ({
    name: "DescribeNotebookExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.DescribeNotebookExecution",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeNotebookExecutionInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeNotebookExecutionInput,
    output: DescribeNotebookExecutionOutput,
    errors: [emrErrorInvalidRequestException, emrErrorInternalServerError],
  }) as const;

const describePersistentAppUIOperation = () =>
  ({
    name: "DescribePersistentAppUI",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.DescribePersistentAppUI",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribePersistentAppUIInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribePersistentAppUIInput,
    output: DescribePersistentAppUIOutput,
    errors: [emrErrorInvalidRequestException, emrErrorInternalServerException],
  }) as const;

const describeReleaseLabelOperation = () =>
  ({
    name: "DescribeReleaseLabel",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.DescribeReleaseLabel",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeReleaseLabelInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeReleaseLabelInput,
    output: DescribeReleaseLabelOutput,
    errors: [emrErrorInvalidRequestException, emrErrorInternalServerException],
  }) as const;

const describeSecurityConfigurationOperation = () =>
  ({
    name: "DescribeSecurityConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.DescribeSecurityConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeSecurityConfigurationInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeSecurityConfigurationInput,
    output: DescribeSecurityConfigurationOutput,
    errors: [emrErrorInvalidRequestException, emrErrorInternalServerException],
  }) as const;

const describeStepOperation = () =>
  ({
    name: "DescribeStep",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.DescribeStep",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeStepInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeStepInput,
    output: DescribeStepOutput,
    errors: [emrErrorInvalidRequestException, emrErrorInternalServerException],
  }) as const;

const describeStudioOperation = () =>
  ({
    name: "DescribeStudio",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.DescribeStudio",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeStudioInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeStudioInput,
    output: DescribeStudioOutput,
    errors: [emrErrorInvalidRequestException, emrErrorInternalServerException],
  }) as const;

const getAutoTerminationPolicyOperation = () =>
  ({
    name: "GetAutoTerminationPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.GetAutoTerminationPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetAutoTerminationPolicyInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetAutoTerminationPolicyInput,
    output: GetAutoTerminationPolicyOutput,
    errors: [],
  }) as const;

const getBlockPublicAccessConfigurationOperation = () =>
  ({
    name: "GetBlockPublicAccessConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.GetBlockPublicAccessConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetBlockPublicAccessConfigurationInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetBlockPublicAccessConfigurationInput,
    output: GetBlockPublicAccessConfigurationOutput,
    errors: [emrErrorInvalidRequestException, emrErrorInternalServerException],
  }) as const;

const getClusterSessionCredentialsOperation = () =>
  ({
    name: "GetClusterSessionCredentials",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.GetClusterSessionCredentials",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetClusterSessionCredentialsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetClusterSessionCredentialsInput,
    output: GetClusterSessionCredentialsOutput,
    errors: [emrErrorInvalidRequestException, emrErrorInternalServerError],
  }) as const;

const getManagedScalingPolicyOperation = () =>
  ({
    name: "GetManagedScalingPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.GetManagedScalingPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetManagedScalingPolicyInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetManagedScalingPolicyInput,
    output: GetManagedScalingPolicyOutput,
    errors: [],
  }) as const;

const getOnClusterAppUIPresignedURLOperation = () =>
  ({
    name: "GetOnClusterAppUIPresignedURL",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.GetOnClusterAppUIPresignedURL",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetOnClusterAppUIPresignedURLInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetOnClusterAppUIPresignedURLInput,
    output: GetOnClusterAppUIPresignedURLOutput,
    errors: [emrErrorInvalidRequestException, emrErrorInternalServerError],
  }) as const;

const getPersistentAppUIPresignedURLOperation = () =>
  ({
    name: "GetPersistentAppUIPresignedURL",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.GetPersistentAppUIPresignedURL",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetPersistentAppUIPresignedURLInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetPersistentAppUIPresignedURLInput,
    output: GetPersistentAppUIPresignedURLOutput,
    errors: [emrErrorInvalidRequestException, emrErrorInternalServerError],
  }) as const;

const getSessionOperation = () =>
  ({
    name: "GetSession",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.GetSession",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetSessionInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetSessionInput,
    output: GetSessionOutput,
    errors: [emrErrorInvalidRequestException, emrErrorInternalServerException],
  }) as const;

const getSessionEndpointOperation = () =>
  ({
    name: "GetSessionEndpoint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.GetSessionEndpoint",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetSessionEndpointInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetSessionEndpointInput,
    output: GetSessionEndpointOutput,
    errors: [emrErrorInvalidRequestException, emrErrorInternalServerException],
  }) as const;

const getStudioSessionMappingOperation = () =>
  ({
    name: "GetStudioSessionMapping",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.GetStudioSessionMapping",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetStudioSessionMappingInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetStudioSessionMappingInput,
    output: GetStudioSessionMappingOutput,
    errors: [emrErrorInvalidRequestException, emrErrorInternalServerError],
  }) as const;

const getSystemTablesConfigurationOperation = () =>
  ({
    name: "GetSystemTablesConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.GetSystemTablesConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetSystemTablesConfigurationInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetSystemTablesConfigurationInput,
    output: GetSystemTablesConfigurationOutput,
    errors: [
      emrErrorValidationException,
      emrErrorAccessDeniedException,
      emrErrorThrottlingException,
      emrErrorInternalServerException,
    ],
  }) as const;

const listBootstrapActionsOperation = () =>
  ({
    name: "ListBootstrapActions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.ListBootstrapActions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: ListBootstrapActionsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListBootstrapActionsInput,
    output: ListBootstrapActionsOutput,
    errors: [emrErrorInvalidRequestException, emrErrorInternalServerException],
  }) as const;

const listClustersOperation = () =>
  ({
    name: "ListClusters",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.ListClusters",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: ListClustersInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListClustersInput,
    output: ListClustersOutput,
    errors: [emrErrorInvalidRequestException, emrErrorInternalServerException],
  }) as const;

const listInstanceFleetsOperation = () =>
  ({
    name: "ListInstanceFleets",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.ListInstanceFleets",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: ListInstanceFleetsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListInstanceFleetsInput,
    output: ListInstanceFleetsOutput,
    errors: [emrErrorInvalidRequestException, emrErrorInternalServerException],
  }) as const;

const listInstanceGroupsOperation = () =>
  ({
    name: "ListInstanceGroups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.ListInstanceGroups",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: ListInstanceGroupsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListInstanceGroupsInput,
    output: ListInstanceGroupsOutput,
    errors: [emrErrorInvalidRequestException, emrErrorInternalServerException],
  }) as const;

const listInstancesOperation = () =>
  ({
    name: "ListInstances",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.ListInstances",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: ListInstancesInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListInstancesInput,
    output: ListInstancesOutput,
    errors: [emrErrorInvalidRequestException, emrErrorInternalServerException],
  }) as const;

const listNotebookExecutionsOperation = () =>
  ({
    name: "ListNotebookExecutions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.ListNotebookExecutions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: ListNotebookExecutionsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListNotebookExecutionsInput,
    output: ListNotebookExecutionsOutput,
    errors: [emrErrorInvalidRequestException, emrErrorInternalServerError],
  }) as const;

const listReleaseLabelsOperation = () =>
  ({
    name: "ListReleaseLabels",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.ListReleaseLabels",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListReleaseLabelsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListReleaseLabelsInput,
    output: ListReleaseLabelsOutput,
    errors: [emrErrorInvalidRequestException, emrErrorInternalServerException],
  }) as const;

const listSecurityConfigurationsOperation = () =>
  ({
    name: "ListSecurityConfigurations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.ListSecurityConfigurations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: ListSecurityConfigurationsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListSecurityConfigurationsInput,
    output: ListSecurityConfigurationsOutput,
    errors: [emrErrorInvalidRequestException, emrErrorInternalServerException],
  }) as const;

const listSessionsOperation = () =>
  ({
    name: "ListSessions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.ListSessions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListSessionsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListSessionsInput,
    output: ListSessionsOutput,
    errors: [emrErrorInvalidRequestException, emrErrorInternalServerException],
  }) as const;

const listStepsOperation = () =>
  ({
    name: "ListSteps",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.ListSteps",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: ListStepsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListStepsInput,
    output: ListStepsOutput,
    errors: [emrErrorInvalidRequestException, emrErrorInternalServerException],
  }) as const;

const listStudioSessionMappingsOperation = () =>
  ({
    name: "ListStudioSessionMappings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.ListStudioSessionMappings",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: ListStudioSessionMappingsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListStudioSessionMappingsInput,
    output: ListStudioSessionMappingsOutput,
    errors: [emrErrorInvalidRequestException, emrErrorInternalServerError],
  }) as const;

const listStudiosOperation = () =>
  ({
    name: "ListStudios",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.ListStudios",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: ListStudiosInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListStudiosInput,
    output: ListStudiosOutput,
    errors: [emrErrorInvalidRequestException, emrErrorInternalServerException],
  }) as const;

const listSupportedInstanceTypesOperation = () =>
  ({
    name: "ListSupportedInstanceTypes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.ListSupportedInstanceTypes",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: ListSupportedInstanceTypesInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListSupportedInstanceTypesInput,
    output: ListSupportedInstanceTypesOutput,
    errors: [emrErrorInvalidRequestException, emrErrorInternalServerException],
  }) as const;

const modifyClusterOperation = () =>
  ({
    name: "ModifyCluster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.ModifyCluster",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ModifyClusterInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ModifyClusterInput,
    output: ModifyClusterOutput,
    errors: [emrErrorInvalidRequestException, emrErrorInternalServerError],
  }) as const;

const modifyInstanceFleetOperation = () =>
  ({
    name: "ModifyInstanceFleet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.ModifyInstanceFleet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ModifyInstanceFleetInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ModifyInstanceFleetInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [emrErrorInvalidRequestException, emrErrorInternalServerException],
  }) as const;

const modifyInstanceGroupsOperation = () =>
  ({
    name: "ModifyInstanceGroups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.ModifyInstanceGroups",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ModifyInstanceGroupsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ModifyInstanceGroupsInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [emrErrorInternalServerError],
  }) as const;

const putAutoScalingPolicyOperation = () =>
  ({
    name: "PutAutoScalingPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.PutAutoScalingPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutAutoScalingPolicyInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutAutoScalingPolicyInput,
    output: PutAutoScalingPolicyOutput,
    errors: [],
  }) as const;

const putAutoTerminationPolicyOperation = () =>
  ({
    name: "PutAutoTerminationPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.PutAutoTerminationPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutAutoTerminationPolicyInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutAutoTerminationPolicyInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [],
  }) as const;

const putBlockPublicAccessConfigurationOperation = () =>
  ({
    name: "PutBlockPublicAccessConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.PutBlockPublicAccessConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutBlockPublicAccessConfigurationInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutBlockPublicAccessConfigurationInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [emrErrorInvalidRequestException, emrErrorInternalServerException],
  }) as const;

const putManagedScalingPolicyOperation = () =>
  ({
    name: "PutManagedScalingPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.PutManagedScalingPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutManagedScalingPolicyInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutManagedScalingPolicyInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [],
  }) as const;

const putSystemTablesConfigurationOperation = () =>
  ({
    name: "PutSystemTablesConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.PutSystemTablesConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutSystemTablesConfigurationInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutSystemTablesConfigurationInput,
    output: PutSystemTablesConfigurationOutput,
    errors: [
      emrErrorValidationException,
      emrErrorAccessDeniedException,
      emrErrorConflictException,
      emrErrorThrottlingException,
      emrErrorInternalServerException,
    ],
  }) as const;

const removeAutoScalingPolicyOperation = () =>
  ({
    name: "RemoveAutoScalingPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.RemoveAutoScalingPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: RemoveAutoScalingPolicyInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RemoveAutoScalingPolicyInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [],
  }) as const;

const removeAutoTerminationPolicyOperation = () =>
  ({
    name: "RemoveAutoTerminationPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.RemoveAutoTerminationPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: RemoveAutoTerminationPolicyInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RemoveAutoTerminationPolicyInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [],
  }) as const;

const removeManagedScalingPolicyOperation = () =>
  ({
    name: "RemoveManagedScalingPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.RemoveManagedScalingPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: RemoveManagedScalingPolicyInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RemoveManagedScalingPolicyInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [],
  }) as const;

const removeTagsOperation = () =>
  ({
    name: "RemoveTags",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.RemoveTags",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: RemoveTagsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RemoveTagsInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [emrErrorInvalidRequestException, emrErrorInternalServerException],
  }) as const;

const runJobFlowOperation = () =>
  ({
    name: "RunJobFlow",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.RunJobFlow",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: RunJobFlowInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RunJobFlowInput,
    output: RunJobFlowOutput,
    errors: [emrErrorInternalServerError],
  }) as const;

const setKeepJobFlowAliveWhenNoStepsOperation = () =>
  ({
    name: "SetKeepJobFlowAliveWhenNoSteps",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.SetKeepJobFlowAliveWhenNoSteps",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: SetKeepJobFlowAliveWhenNoStepsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: SetKeepJobFlowAliveWhenNoStepsInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [emrErrorInternalServerError],
  }) as const;

const setTerminationProtectionOperation = () =>
  ({
    name: "SetTerminationProtection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.SetTerminationProtection",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: SetTerminationProtectionInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: SetTerminationProtectionInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [emrErrorInternalServerError],
  }) as const;

const setUnhealthyNodeReplacementOperation = () =>
  ({
    name: "SetUnhealthyNodeReplacement",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.SetUnhealthyNodeReplacement",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: SetUnhealthyNodeReplacementInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: SetUnhealthyNodeReplacementInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [emrErrorInternalServerError],
  }) as const;

const setVisibleToAllUsersOperation = () =>
  ({
    name: "SetVisibleToAllUsers",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.SetVisibleToAllUsers",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: SetVisibleToAllUsersInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: SetVisibleToAllUsersInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [emrErrorInternalServerError],
  }) as const;

const startNotebookExecutionOperation = () =>
  ({
    name: "StartNotebookExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.StartNotebookExecution",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StartNotebookExecutionInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartNotebookExecutionInput,
    output: StartNotebookExecutionOutput,
    errors: [emrErrorInvalidRequestException, emrErrorInternalServerException],
  }) as const;

const startSessionOperation = () =>
  ({
    name: "StartSession",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.StartSession",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StartSessionInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartSessionInput,
    output: StartSessionOutput,
    errors: [emrErrorInvalidRequestException, emrErrorInternalServerException],
  }) as const;

const stopNotebookExecutionOperation = () =>
  ({
    name: "StopNotebookExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.StopNotebookExecution",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StopNotebookExecutionInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StopNotebookExecutionInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [emrErrorInvalidRequestException, emrErrorInternalServerError],
  }) as const;

const terminateJobFlowsOperation = () =>
  ({
    name: "TerminateJobFlows",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.TerminateJobFlows",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: TerminateJobFlowsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: TerminateJobFlowsInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [emrErrorInternalServerError],
  }) as const;

const terminateSessionOperation = () =>
  ({
    name: "TerminateSession",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.TerminateSession",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: TerminateSessionInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: TerminateSessionInput,
    output: TerminateSessionOutput,
    errors: [emrErrorInvalidRequestException, emrErrorInternalServerException],
  }) as const;

const updateStudioOperation = () =>
  ({
    name: "UpdateStudio",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.UpdateStudio",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateStudioInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateStudioInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [emrErrorInvalidRequestException, emrErrorInternalServerException],
  }) as const;

const updateStudioSessionMappingOperation = () =>
  ({
    name: "UpdateStudioSessionMapping",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ElasticMapReduce.UpdateStudioSessionMapping",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateStudioSessionMappingInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateStudioSessionMappingInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [emrErrorInvalidRequestException, emrErrorInternalServerError],
  }) as const;

/** Adds an instance fleet to a running cluster. */
export const makeAddInstanceFleet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(addInstanceFleetOperation()),
  );

/** Adds one or more instance groups to a running cluster. */
export const makeAddInstanceGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(addInstanceGroupsOperation()),
  );

/** AddJobFlowSteps adds new steps to a running cluster. A maximum of 256 steps are allowed in each job flow. */
export const makeAddJobFlowSteps = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(addJobFlowStepsOperation()),
  );

/** Adds tags to an Amazon EMR resource, such as a cluster or an Amazon EMR Studio. Tags make it easier to associate resources in various ways, such as grouping clusters to track your Amazon EMR resource allocation costs. For more information, see Tag Clusters. Success means AWS accepted the request. */
export const makeAddTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(addTagsOperation()),
  );

/** Cancels a pending step or steps in a running cluster. Available only in Amazon EMR versions 4.8.0 and later, excluding version 5.0.0. A maximum of 256 steps are allowed in each CancelSteps request. CancelSteps is idempotent but asynchronous; it does not guarantee that a step will be canceled, even if the request is successfully submitted. When you use Amazon EMR releases 5.28.0 and later, you can cancel steps that are in a PENDING or RUNNING state. In earlier versions of Amazon EMR, you can only cancel steps that are in a PENDING state. */
export const makeCancelSteps = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(cancelStepsOperation()),
  );

/** Creates a persistent application user interface. */
export const makeCreatePersistentAppUI = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(createPersistentAppUIOperation()),
  );

/** Creates a security configuration, which is stored in the service and can be specified when a cluster is created. */
export const makeCreateSecurityConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(createSecurityConfigurationOperation()),
  );

/** Creates a new Amazon EMR Studio. */
export const makeCreateStudio = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(createStudioOperation()),
  );

/** Maps a user or group to the Amazon EMR Studio specified by StudioId, and applies a session policy to refine Studio permissions for that user or group. Use CreateStudioSessionMapping to assign users to a Studio when you use IAM Identity Center authentication. For instructions on how to assign users to a Studio when you use IAM authentication, see Assign a user or group to your EMR Studio. Success means AWS accepted the request. */
export const makeCreateStudioSessionMapping = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(createStudioSessionMappingOperation()),
  );

/** Deletes a security configuration. Success means AWS accepted the request. */
export const makeDeleteSecurityConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(deleteSecurityConfigurationOperation()),
  );

/** Removes an Amazon EMR Studio from the Studio metadata store. Success means AWS accepted the request. */
export const makeDeleteStudio = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(deleteStudioOperation()),
  );

/** Removes a user or group from an Amazon EMR Studio. Success means AWS accepted the request. */
export const makeDeleteStudioSessionMapping = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(deleteStudioSessionMappingOperation()),
  );

/** Provides cluster-level details including status, hardware and software configuration, VPC settings, and so on. */
export const makeDescribeCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(describeClusterOperation()),
  );

/** This API is no longer supported and will eventually be removed. We recommend you use ListClusters, DescribeCluster, ListSteps, ListInstanceGroups and ListBootstrapActions instead. */
export const makeDescribeJobFlows = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(describeJobFlowsOperation()),
  );

/** Provides details of a notebook execution. */
export const makeDescribeNotebookExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(describeNotebookExecutionOperation()),
  );

/** Describes a persistent application user interface. */
export const makeDescribePersistentAppUI = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(describePersistentAppUIOperation()),
  );

/** Provides Amazon EMR release label details, such as the releases available the Region where the API request is run, and the available applications for a specific Amazon EMR release label. Can also list Amazon EMR releases that support a specified version of Spark. */
export const makeDescribeReleaseLabel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(describeReleaseLabelOperation()),
  );

/** Provides the details of a security configuration by returning the configuration JSON. */
export const makeDescribeSecurityConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(describeSecurityConfigurationOperation()),
  );

/** Provides more detail about the cluster step. */
export const makeDescribeStep = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(describeStepOperation()),
  );

/** Returns details for the specified Amazon EMR Studio including ID, Name, VPC, Studio access URL, and so on. */
export const makeDescribeStudio = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(describeStudioOperation()),
  );

/** Returns the auto-termination policy for an Amazon EMR cluster. */
export const makeGetAutoTerminationPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(getAutoTerminationPolicyOperation()),
  );

/** Returns the Amazon EMR block public access configuration for your Amazon Web Services account in the current Region. For more information see Configure Block Public Access for Amazon EMR in the Amazon EMR Management Guide. */
export const makeGetBlockPublicAccessConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(getBlockPublicAccessConfigurationOperation()),
  );

/** Provides temporary, HTTP basic credentials that are associated with a given runtime IAM role and used by a cluster with fine-grained access control activated. You can use these credentials to connect to cluster endpoints that support username and password authentication. */
export const makeGetClusterSessionCredentials = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(getClusterSessionCredentialsOperation()),
  );

/** Fetches the attached managed scaling policy for an Amazon EMR cluster. */
export const makeGetManagedScalingPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(getManagedScalingPolicyOperation()),
  );

/** The presigned URL properties for the cluster's application user interface. */
export const makeGetOnClusterAppUIPresignedURL = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(getOnClusterAppUIPresignedURLOperation()),
  );

/** The presigned URL properties for the cluster's application user interface. */
export const makeGetPersistentAppUIPresignedURL = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(getPersistentAppUIPresignedURLOperation()),
  );

/** Returns detailed information about a session. */
export const makeGetSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(getSessionOperation()),
  );

/** Returns the Spark Connect endpoint URL and a time-limited authentication token for the specified session. Use the endpoint and token to connect a PySpark client to the session. Call this operation again when the token expires to obtain a new one. */
export const makeGetSessionEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(getSessionEndpointOperation()),
  );

/** Fetches mapping details for the specified Amazon EMR Studio and identity (user or group). */
export const makeGetStudioSessionMapping = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(getStudioSessionMappingOperation()),
  );

/** Returns the system tables configuration of your account in the current Region. For each Amazon EMR platform, the response shows which system tables are enabled, how they are encrypted, and the status of each table. You can request a single platform. */
export const makeGetSystemTablesConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(getSystemTablesConfigurationOperation()),
  );

/** Provides information about the bootstrap actions associated with a cluster. This call returns one page. Use listBootstrapActionsPages to read subsequent pages. */
export const makeListBootstrapActions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(listBootstrapActionsOperation()),
  );

/** Provides the status of all clusters visible to this Amazon Web Services account. Allows you to filter the list of clusters based on certain criteria; for example, filtering by cluster creation date and time or by status. This call returns a maximum of 50 clusters in unsorted order per call, but returns a marker to track the paging of the cluster list across multiple ListClusters calls. This call returns one page. Use listClustersPages to read subsequent pages. */
export const makeListClusters = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(listClustersOperation()),
  );

/** Lists all available details about the instance fleets in a cluster. This call returns one page. Use listInstanceFleetsPages to read subsequent pages. */
export const makeListInstanceFleets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(listInstanceFleetsOperation()),
  );

/** Provides all available details about the instance groups in a cluster. This call returns one page. Use listInstanceGroupsPages to read subsequent pages. */
export const makeListInstanceGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(listInstanceGroupsOperation()),
  );

/** Provides information for all active Amazon EC2 instances and Amazon EC2 instances terminated in the last 30 days, up to a maximum of 2,000. Amazon EC2 instances in any of the following states are considered active: AWAITING_FULFILLMENT, PROVISIONING, BOOTSTRAPPING, RUNNING. This call returns one page. Use listInstancesPages to read subsequent pages. */
export const makeListInstances = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(listInstancesOperation()),
  );

/** Provides summaries of all notebook executions. You can filter the list based on multiple criteria such as status, time range, and editor id. Returns a maximum of 50 notebook executions and a marker to track the paging of a longer notebook execution list across multiple ListNotebookExecutions calls. This call returns one page. Use listNotebookExecutionsPages to read subsequent pages. */
export const makeListNotebookExecutions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(listNotebookExecutionsOperation()),
  );

/** Retrieves release labels of Amazon EMR services in the Region where the API is called. This call returns one page. Use listReleaseLabelsPages to read subsequent pages. */
export const makeListReleaseLabels = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(listReleaseLabelsOperation()),
  );

/** Lists all the security configurations visible to this account, providing their creation dates and times, and their names. This call returns a maximum of 50 clusters per call, but returns a marker to track the paging of the cluster list across multiple ListSecurityConfigurations calls. This call returns one page. Use listSecurityConfigurationsPages to read subsequent pages. */
export const makeListSecurityConfigurations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(listSecurityConfigurationsOperation()),
  );

/** Lists the sessions on a cluster. You can filter the results by session state. Newer sessions are returned first. This call returns one page. Use listSessionsPages to read subsequent pages. */
export const makeListSessions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(listSessionsOperation()),
  );

/** Provides a list of steps for the cluster in reverse order unless you specify stepIds with the request or filter by StepStates. You can specify a maximum of 10 stepIDs. The CLI automatically paginates results to return a list greater than 50 steps. To return more than 50 steps using the CLI, specify a Marker, which is a pagination token that indicates the next set of steps to retrieve. This call returns one page. Use listStepsPages to read subsequent pages. */
export const makeListSteps = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(listStepsOperation()),
  );

/** Returns a list of all user or group session mappings for the Amazon EMR Studio specified by StudioId. This call returns one page. Use listStudioSessionMappingsPages to read subsequent pages. */
export const makeListStudioSessionMappings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(listStudioSessionMappingsOperation()),
  );

/** Returns a list of all Amazon EMR Studios associated with the Amazon Web Services account. The list includes details such as ID, Studio Access URL, and creation time for each Studio. This call returns one page. Use listStudiosPages to read subsequent pages. */
export const makeListStudios = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(listStudiosOperation()),
  );

/** A list of the instance types that Amazon EMR supports. You can filter the list by Amazon Web Services Region and Amazon EMR release. This call returns one page. Use listSupportedInstanceTypesPages to read subsequent pages. */
export const makeListSupportedInstanceTypes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(listSupportedInstanceTypesOperation()),
  );

/** Modifies the number of steps that can be executed concurrently for the cluster specified using ClusterID. */
export const makeModifyCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(modifyClusterOperation()),
  );

/** Modifies the target On-Demand and target Spot capacities for the instance fleet with the specified InstanceFleetID within the cluster specified using ClusterID. The call either succeeds or fails atomically. Success means AWS accepted the request. */
export const makeModifyInstanceFleet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(modifyInstanceFleetOperation()),
  );

/** ModifyInstanceGroups modifies the number of nodes and configuration settings of an instance group. The input parameters include the new target instance count for the group and the instance group ID. The call will either succeed or fail atomically. Success means AWS accepted the request. */
export const makeModifyInstanceGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(modifyInstanceGroupsOperation()),
  );

/** Creates or updates an automatic scaling policy for a core instance group or task instance group in an Amazon EMR cluster. The automatic scaling policy defines how an instance group dynamically adds and terminates Amazon EC2 instances in response to the value of a CloudWatch metric. */
export const makePutAutoScalingPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(putAutoScalingPolicyOperation()),
  );

/** Auto-termination is supported in Amazon EMR releases 5.30.0 and 6.1.0 and later. For more information, see Using an auto-termination policy. Success means AWS accepted the request. */
export const makePutAutoTerminationPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(putAutoTerminationPolicyOperation()),
  );

/** Creates or updates an Amazon EMR block public access configuration for your Amazon Web Services account in the current Region. For more information see Configure Block Public Access for Amazon EMR in the Amazon EMR Management Guide. Success means AWS accepted the request. */
export const makePutBlockPublicAccessConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(putBlockPublicAccessConfigurationOperation()),
  );

/** Creates or updates a managed scaling policy for an Amazon EMR cluster. The managed scaling policy defines the limits for resources, such as Amazon EC2 instances that can be added or terminated from a cluster. The policy only applies to the core and task nodes. The master node cannot be scaled after initial configuration. Success means AWS accepted the request. */
export const makePutManagedScalingPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(putManagedScalingPolicyOperation()),
  );

/** Enables or disables system tables for one or more Amazon EMR platforms in your account in the current Region. System tables store Amazon EMR operational data as Apache Iceberg tables in Amazon S3 Tables in your account. For each platform in the request, the operation replaces that platform's system tables configuration; platforms that you don't specify are unchanged. The operation isn't atomic across platforms: if it returns an error, some of the platforms in the request might already be updated. Call GetSystemTablesConfiguration to see the current configuration of each platform before you retry. Tables are set up asynchronously: a table that you enable reports PROVISIONING until it is ready. Use GetSystemTablesConfiguration to check its status. If the storage for your system tables is still transitioning after a recent deletion, the operation returns a ConflictException. Wait a few minutes and retry. */
export const makePutSystemTablesConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(putSystemTablesConfigurationOperation()),
  );

/** Removes an automatic scaling policy from a specified instance group within an Amazon EMR cluster. Success means AWS accepted the request. */
export const makeRemoveAutoScalingPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(removeAutoScalingPolicyOperation()),
  );

/** Removes an auto-termination policy from an Amazon EMR cluster. Success means AWS accepted the request. */
export const makeRemoveAutoTerminationPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(removeAutoTerminationPolicyOperation()),
  );

/** Removes a managed scaling policy from a specified Amazon EMR cluster. Success means AWS accepted the request. */
export const makeRemoveManagedScalingPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(removeManagedScalingPolicyOperation()),
  );

/** Removes tags from an Amazon EMR resource, such as a cluster or Amazon EMR Studio. Tags make it easier to associate resources in various ways, such as grouping clusters to track your Amazon EMR resource allocation costs. For more information, see Tag Clusters. Success means AWS accepted the request. */
export const makeRemoveTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(removeTagsOperation()),
  );

/** RunJobFlow creates and starts running a new cluster (job flow). The cluster runs the steps specified. After the steps complete, the cluster stops and the HDFS partition is lost. To prevent loss of data, configure the last step of the job flow to store results in Amazon S3. If the JobFlowInstancesConfig KeepJobFlowAliveWhenNoSteps parameter is set to TRUE, the cluster transitions to the WAITING state rather than shutting down after the steps have completed. */
export const makeRunJobFlow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(runJobFlowOperation()),
  );

/** You can use the SetKeepJobFlowAliveWhenNoSteps to configure a cluster (job flow) to terminate after the step execution, i.e., all your steps are executed. If you want a transient cluster that shuts down after the last of the current executing steps are completed, you can configure SetKeepJobFlowAliveWhenNoSteps to false. If you want a long running cluster, configure SetKeepJobFlowAliveWhenNoSteps to true. Success means AWS accepted the request. */
export const makeSetKeepJobFlowAliveWhenNoSteps = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(setKeepJobFlowAliveWhenNoStepsOperation()),
  );

/** SetTerminationProtection locks a cluster (job flow) so the Amazon EC2 instances in the cluster cannot be terminated by user intervention, an API call, or in the event of a job-flow error. The cluster still terminates upon successful completion of the job flow. Calling SetTerminationProtection on a cluster is similar to calling the Amazon EC2 DisableAPITermination API on all Amazon EC2 instances in a cluster. Success means AWS accepted the request. */
export const makeSetTerminationProtection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(setTerminationProtectionOperation()),
  );

/** Specify whether to enable unhealthy node replacement, which lets Amazon EMR gracefully replace core nodes on a cluster if any nodes become unhealthy. For example, a node becomes unhealthy if disk usage is above 90%. If unhealthy node replacement is on and TerminationProtected are off, Amazon EMR immediately terminates the unhealthy core nodes. To use unhealthy node replacement and retain unhealthy core nodes, use to turn on termination protection. In such cases, Amazon EMR adds the unhealthy nodes to a denylist, reducing job interruptions and failures. Success means AWS accepted the request. */
export const makeSetUnhealthyNodeReplacement = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(setUnhealthyNodeReplacementOperation()),
  );

/** The SetVisibleToAllUsers parameter is no longer supported. Your cluster may be visible to all users in your account. To restrict cluster access using an IAM policy, see Identity and Access Management for Amazon EMR. Success means AWS accepted the request. */
export const makeSetVisibleToAllUsers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(setVisibleToAllUsersOperation()),
  );

/** Starts a notebook execution. */
export const makeStartNotebookExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(startNotebookExecutionOperation()),
  );

/** Creates and starts a new Spark Connect session on the specified cluster. The cluster must be in the RUNNING or WAITING state and have sessions enabled. This operation is supported in Amazon EMR Spark 8.0.0 and later. */
export const makeStartSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(startSessionOperation()),
  );

/** Stops a notebook execution. Success means AWS accepted the request. */
export const makeStopNotebookExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(stopNotebookExecutionOperation()),
  );

/** TerminateJobFlows shuts a list of clusters (job flows) down. When a job flow is shut down, any step not yet completed is canceled and the Amazon EC2 instances on which the cluster is running are stopped. Any log files not already saved are uploaded to Amazon S3 if a LogUri was specified when the cluster was created. Success means AWS accepted the request. */
export const makeTerminateJobFlows = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(terminateJobFlowsOperation()),
  );

/** Terminates an active session. After you call this operation, the session enters the TERMINATING state and then transitions to TERMINATED. */
export const makeTerminateSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(terminateSessionOperation()),
  );

/** Updates an Amazon EMR Studio configuration, including attributes such as name, description, and subnets. Success means AWS accepted the request. */
export const makeUpdateStudio = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(updateStudioOperation()),
  );

/** Updates the session policy attached to the user or group for the specified Amazon EMR Studio. Success means AWS accepted the request. */
export const makeUpdateStudioSessionMapping = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrService)(updateStudioSessionMappingOperation()),
  );

/** The makeEMRClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeEMRClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(emrService);
  const bindOperationPages = aws.bindOperationPages(emrService);
  const listBootstrapActionsOperationDefinition =
    listBootstrapActionsOperation();
  const listClustersOperationDefinition = listClustersOperation();
  const listInstanceFleetsOperationDefinition = listInstanceFleetsOperation();
  const listInstanceGroupsOperationDefinition = listInstanceGroupsOperation();
  const listInstancesOperationDefinition = listInstancesOperation();
  const listNotebookExecutionsOperationDefinition =
    listNotebookExecutionsOperation();
  const listReleaseLabelsOperationDefinition = listReleaseLabelsOperation();
  const listSecurityConfigurationsOperationDefinition =
    listSecurityConfigurationsOperation();
  const listSessionsOperationDefinition = listSessionsOperation();
  const listStepsOperationDefinition = listStepsOperation();
  const listStudioSessionMappingsOperationDefinition =
    listStudioSessionMappingsOperation();
  const listStudiosOperationDefinition = listStudiosOperation();
  const listSupportedInstanceTypesOperationDefinition =
    listSupportedInstanceTypesOperation();
  return {
    /** Adds an instance fleet to a running cluster. */
    addInstanceFleet: bindOperation(addInstanceFleetOperation()),
    /** Adds one or more instance groups to a running cluster. */
    addInstanceGroups: bindOperation(addInstanceGroupsOperation()),
    /** AddJobFlowSteps adds new steps to a running cluster. A maximum of 256 steps are allowed in each job flow. */
    addJobFlowSteps: bindOperation(addJobFlowStepsOperation()),
    /** Adds tags to an Amazon EMR resource, such as a cluster or an Amazon EMR Studio. Tags make it easier to associate resources in various ways, such as grouping clusters to track your Amazon EMR resource allocation costs. For more information, see Tag Clusters. Success means AWS accepted the request. */
    addTags: bindOperation(addTagsOperation()),
    /** Cancels a pending step or steps in a running cluster. Available only in Amazon EMR versions 4.8.0 and later, excluding version 5.0.0. A maximum of 256 steps are allowed in each CancelSteps request. CancelSteps is idempotent but asynchronous; it does not guarantee that a step will be canceled, even if the request is successfully submitted. When you use Amazon EMR releases 5.28.0 and later, you can cancel steps that are in a PENDING or RUNNING state. In earlier versions of Amazon EMR, you can only cancel steps that are in a PENDING state. */
    cancelSteps: bindOperation(cancelStepsOperation()),
    /** Creates a persistent application user interface. */
    createPersistentAppUI: bindOperation(createPersistentAppUIOperation()),
    /** Creates a security configuration, which is stored in the service and can be specified when a cluster is created. */
    createSecurityConfiguration: bindOperation(
      createSecurityConfigurationOperation(),
    ),
    /** Creates a new Amazon EMR Studio. */
    createStudio: bindOperation(createStudioOperation()),
    /** Maps a user or group to the Amazon EMR Studio specified by StudioId, and applies a session policy to refine Studio permissions for that user or group. Use CreateStudioSessionMapping to assign users to a Studio when you use IAM Identity Center authentication. For instructions on how to assign users to a Studio when you use IAM authentication, see Assign a user or group to your EMR Studio. Success means AWS accepted the request. */
    createStudioSessionMapping: bindOperation(
      createStudioSessionMappingOperation(),
    ),
    /** Deletes a security configuration. Success means AWS accepted the request. */
    deleteSecurityConfiguration: bindOperation(
      deleteSecurityConfigurationOperation(),
    ),
    /** Removes an Amazon EMR Studio from the Studio metadata store. Success means AWS accepted the request. */
    deleteStudio: bindOperation(deleteStudioOperation()),
    /** Removes a user or group from an Amazon EMR Studio. Success means AWS accepted the request. */
    deleteStudioSessionMapping: bindOperation(
      deleteStudioSessionMappingOperation(),
    ),
    /** Provides cluster-level details including status, hardware and software configuration, VPC settings, and so on. */
    describeCluster: bindOperation(describeClusterOperation()),
    /** This API is no longer supported and will eventually be removed. We recommend you use ListClusters, DescribeCluster, ListSteps, ListInstanceGroups and ListBootstrapActions instead. */
    describeJobFlows: bindOperation(describeJobFlowsOperation()),
    /** Provides details of a notebook execution. */
    describeNotebookExecution: bindOperation(
      describeNotebookExecutionOperation(),
    ),
    /** Describes a persistent application user interface. */
    describePersistentAppUI: bindOperation(describePersistentAppUIOperation()),
    /** Provides Amazon EMR release label details, such as the releases available the Region where the API request is run, and the available applications for a specific Amazon EMR release label. Can also list Amazon EMR releases that support a specified version of Spark. */
    describeReleaseLabel: bindOperation(describeReleaseLabelOperation()),
    /** Provides the details of a security configuration by returning the configuration JSON. */
    describeSecurityConfiguration: bindOperation(
      describeSecurityConfigurationOperation(),
    ),
    /** Provides more detail about the cluster step. */
    describeStep: bindOperation(describeStepOperation()),
    /** Returns details for the specified Amazon EMR Studio including ID, Name, VPC, Studio access URL, and so on. */
    describeStudio: bindOperation(describeStudioOperation()),
    /** Returns the auto-termination policy for an Amazon EMR cluster. */
    getAutoTerminationPolicy: bindOperation(
      getAutoTerminationPolicyOperation(),
    ),
    /** Returns the Amazon EMR block public access configuration for your Amazon Web Services account in the current Region. For more information see Configure Block Public Access for Amazon EMR in the Amazon EMR Management Guide. */
    getBlockPublicAccessConfiguration: bindOperation(
      getBlockPublicAccessConfigurationOperation(),
    ),
    /** Provides temporary, HTTP basic credentials that are associated with a given runtime IAM role and used by a cluster with fine-grained access control activated. You can use these credentials to connect to cluster endpoints that support username and password authentication. */
    getClusterSessionCredentials: bindOperation(
      getClusterSessionCredentialsOperation(),
    ),
    /** Fetches the attached managed scaling policy for an Amazon EMR cluster. */
    getManagedScalingPolicy: bindOperation(getManagedScalingPolicyOperation()),
    /** The presigned URL properties for the cluster's application user interface. */
    getOnClusterAppUIPresignedURL: bindOperation(
      getOnClusterAppUIPresignedURLOperation(),
    ),
    /** The presigned URL properties for the cluster's application user interface. */
    getPersistentAppUIPresignedURL: bindOperation(
      getPersistentAppUIPresignedURLOperation(),
    ),
    /** Returns detailed information about a session. */
    getSession: bindOperation(getSessionOperation()),
    /** Returns the Spark Connect endpoint URL and a time-limited authentication token for the specified session. Use the endpoint and token to connect a PySpark client to the session. Call this operation again when the token expires to obtain a new one. */
    getSessionEndpoint: bindOperation(getSessionEndpointOperation()),
    /** Fetches mapping details for the specified Amazon EMR Studio and identity (user or group). */
    getStudioSessionMapping: bindOperation(getStudioSessionMappingOperation()),
    /** Returns the system tables configuration of your account in the current Region. For each Amazon EMR platform, the response shows which system tables are enabled, how they are encrypted, and the status of each table. You can request a single platform. */
    getSystemTablesConfiguration: bindOperation(
      getSystemTablesConfigurationOperation(),
    ),
    /** Provides information about the bootstrap actions associated with a cluster. This call returns one page. Use listBootstrapActionsPages to read subsequent pages. */
    listBootstrapActions: bindOperation(
      listBootstrapActionsOperationDefinition,
    ),
    /** Provides the status of all clusters visible to this Amazon Web Services account. Allows you to filter the list of clusters based on certain criteria; for example, filtering by cluster creation date and time or by status. This call returns a maximum of 50 clusters in unsorted order per call, but returns a marker to track the paging of the cluster list across multiple ListClusters calls. This call returns one page. Use listClustersPages to read subsequent pages. */
    listClusters: bindOperation(listClustersOperationDefinition),
    /** Lists all available details about the instance fleets in a cluster. This call returns one page. Use listInstanceFleetsPages to read subsequent pages. */
    listInstanceFleets: bindOperation(listInstanceFleetsOperationDefinition),
    /** Provides all available details about the instance groups in a cluster. This call returns one page. Use listInstanceGroupsPages to read subsequent pages. */
    listInstanceGroups: bindOperation(listInstanceGroupsOperationDefinition),
    /** Provides information for all active Amazon EC2 instances and Amazon EC2 instances terminated in the last 30 days, up to a maximum of 2,000. Amazon EC2 instances in any of the following states are considered active: AWAITING_FULFILLMENT, PROVISIONING, BOOTSTRAPPING, RUNNING. This call returns one page. Use listInstancesPages to read subsequent pages. */
    listInstances: bindOperation(listInstancesOperationDefinition),
    /** Provides summaries of all notebook executions. You can filter the list based on multiple criteria such as status, time range, and editor id. Returns a maximum of 50 notebook executions and a marker to track the paging of a longer notebook execution list across multiple ListNotebookExecutions calls. This call returns one page. Use listNotebookExecutionsPages to read subsequent pages. */
    listNotebookExecutions: bindOperation(
      listNotebookExecutionsOperationDefinition,
    ),
    /** Retrieves release labels of Amazon EMR services in the Region where the API is called. This call returns one page. Use listReleaseLabelsPages to read subsequent pages. */
    listReleaseLabels: bindOperation(listReleaseLabelsOperationDefinition),
    /** Lists all the security configurations visible to this account, providing their creation dates and times, and their names. This call returns a maximum of 50 clusters per call, but returns a marker to track the paging of the cluster list across multiple ListSecurityConfigurations calls. This call returns one page. Use listSecurityConfigurationsPages to read subsequent pages. */
    listSecurityConfigurations: bindOperation(
      listSecurityConfigurationsOperationDefinition,
    ),
    /** Lists the sessions on a cluster. You can filter the results by session state. Newer sessions are returned first. This call returns one page. Use listSessionsPages to read subsequent pages. */
    listSessions: bindOperation(listSessionsOperationDefinition),
    /** Provides a list of steps for the cluster in reverse order unless you specify stepIds with the request or filter by StepStates. You can specify a maximum of 10 stepIDs. The CLI automatically paginates results to return a list greater than 50 steps. To return more than 50 steps using the CLI, specify a Marker, which is a pagination token that indicates the next set of steps to retrieve. This call returns one page. Use listStepsPages to read subsequent pages. */
    listSteps: bindOperation(listStepsOperationDefinition),
    /** Returns a list of all user or group session mappings for the Amazon EMR Studio specified by StudioId. This call returns one page. Use listStudioSessionMappingsPages to read subsequent pages. */
    listStudioSessionMappings: bindOperation(
      listStudioSessionMappingsOperationDefinition,
    ),
    /** Returns a list of all Amazon EMR Studios associated with the Amazon Web Services account. The list includes details such as ID, Studio Access URL, and creation time for each Studio. This call returns one page. Use listStudiosPages to read subsequent pages. */
    listStudios: bindOperation(listStudiosOperationDefinition),
    /** A list of the instance types that Amazon EMR supports. You can filter the list by Amazon Web Services Region and Amazon EMR release. This call returns one page. Use listSupportedInstanceTypesPages to read subsequent pages. */
    listSupportedInstanceTypes: bindOperation(
      listSupportedInstanceTypesOperationDefinition,
    ),
    /** Modifies the number of steps that can be executed concurrently for the cluster specified using ClusterID. */
    modifyCluster: bindOperation(modifyClusterOperation()),
    /** Modifies the target On-Demand and target Spot capacities for the instance fleet with the specified InstanceFleetID within the cluster specified using ClusterID. The call either succeeds or fails atomically. Success means AWS accepted the request. */
    modifyInstanceFleet: bindOperation(modifyInstanceFleetOperation()),
    /** ModifyInstanceGroups modifies the number of nodes and configuration settings of an instance group. The input parameters include the new target instance count for the group and the instance group ID. The call will either succeed or fail atomically. Success means AWS accepted the request. */
    modifyInstanceGroups: bindOperation(modifyInstanceGroupsOperation()),
    /** Creates or updates an automatic scaling policy for a core instance group or task instance group in an Amazon EMR cluster. The automatic scaling policy defines how an instance group dynamically adds and terminates Amazon EC2 instances in response to the value of a CloudWatch metric. */
    putAutoScalingPolicy: bindOperation(putAutoScalingPolicyOperation()),
    /** Auto-termination is supported in Amazon EMR releases 5.30.0 and 6.1.0 and later. For more information, see Using an auto-termination policy. Success means AWS accepted the request. */
    putAutoTerminationPolicy: bindOperation(
      putAutoTerminationPolicyOperation(),
    ),
    /** Creates or updates an Amazon EMR block public access configuration for your Amazon Web Services account in the current Region. For more information see Configure Block Public Access for Amazon EMR in the Amazon EMR Management Guide. Success means AWS accepted the request. */
    putBlockPublicAccessConfiguration: bindOperation(
      putBlockPublicAccessConfigurationOperation(),
    ),
    /** Creates or updates a managed scaling policy for an Amazon EMR cluster. The managed scaling policy defines the limits for resources, such as Amazon EC2 instances that can be added or terminated from a cluster. The policy only applies to the core and task nodes. The master node cannot be scaled after initial configuration. Success means AWS accepted the request. */
    putManagedScalingPolicy: bindOperation(putManagedScalingPolicyOperation()),
    /** Enables or disables system tables for one or more Amazon EMR platforms in your account in the current Region. System tables store Amazon EMR operational data as Apache Iceberg tables in Amazon S3 Tables in your account. For each platform in the request, the operation replaces that platform's system tables configuration; platforms that you don't specify are unchanged. The operation isn't atomic across platforms: if it returns an error, some of the platforms in the request might already be updated. Call GetSystemTablesConfiguration to see the current configuration of each platform before you retry. Tables are set up asynchronously: a table that you enable reports PROVISIONING until it is ready. Use GetSystemTablesConfiguration to check its status. If the storage for your system tables is still transitioning after a recent deletion, the operation returns a ConflictException. Wait a few minutes and retry. */
    putSystemTablesConfiguration: bindOperation(
      putSystemTablesConfigurationOperation(),
    ),
    /** Removes an automatic scaling policy from a specified instance group within an Amazon EMR cluster. Success means AWS accepted the request. */
    removeAutoScalingPolicy: bindOperation(removeAutoScalingPolicyOperation()),
    /** Removes an auto-termination policy from an Amazon EMR cluster. Success means AWS accepted the request. */
    removeAutoTerminationPolicy: bindOperation(
      removeAutoTerminationPolicyOperation(),
    ),
    /** Removes a managed scaling policy from a specified Amazon EMR cluster. Success means AWS accepted the request. */
    removeManagedScalingPolicy: bindOperation(
      removeManagedScalingPolicyOperation(),
    ),
    /** Removes tags from an Amazon EMR resource, such as a cluster or Amazon EMR Studio. Tags make it easier to associate resources in various ways, such as grouping clusters to track your Amazon EMR resource allocation costs. For more information, see Tag Clusters. Success means AWS accepted the request. */
    removeTags: bindOperation(removeTagsOperation()),
    /** RunJobFlow creates and starts running a new cluster (job flow). The cluster runs the steps specified. After the steps complete, the cluster stops and the HDFS partition is lost. To prevent loss of data, configure the last step of the job flow to store results in Amazon S3. If the JobFlowInstancesConfig KeepJobFlowAliveWhenNoSteps parameter is set to TRUE, the cluster transitions to the WAITING state rather than shutting down after the steps have completed. */
    runJobFlow: bindOperation(runJobFlowOperation()),
    /** You can use the SetKeepJobFlowAliveWhenNoSteps to configure a cluster (job flow) to terminate after the step execution, i.e., all your steps are executed. If you want a transient cluster that shuts down after the last of the current executing steps are completed, you can configure SetKeepJobFlowAliveWhenNoSteps to false. If you want a long running cluster, configure SetKeepJobFlowAliveWhenNoSteps to true. Success means AWS accepted the request. */
    setKeepJobFlowAliveWhenNoSteps: bindOperation(
      setKeepJobFlowAliveWhenNoStepsOperation(),
    ),
    /** SetTerminationProtection locks a cluster (job flow) so the Amazon EC2 instances in the cluster cannot be terminated by user intervention, an API call, or in the event of a job-flow error. The cluster still terminates upon successful completion of the job flow. Calling SetTerminationProtection on a cluster is similar to calling the Amazon EC2 DisableAPITermination API on all Amazon EC2 instances in a cluster. Success means AWS accepted the request. */
    setTerminationProtection: bindOperation(
      setTerminationProtectionOperation(),
    ),
    /** Specify whether to enable unhealthy node replacement, which lets Amazon EMR gracefully replace core nodes on a cluster if any nodes become unhealthy. For example, a node becomes unhealthy if disk usage is above 90%. If unhealthy node replacement is on and TerminationProtected are off, Amazon EMR immediately terminates the unhealthy core nodes. To use unhealthy node replacement and retain unhealthy core nodes, use to turn on termination protection. In such cases, Amazon EMR adds the unhealthy nodes to a denylist, reducing job interruptions and failures. Success means AWS accepted the request. */
    setUnhealthyNodeReplacement: bindOperation(
      setUnhealthyNodeReplacementOperation(),
    ),
    /** The SetVisibleToAllUsers parameter is no longer supported. Your cluster may be visible to all users in your account. To restrict cluster access using an IAM policy, see Identity and Access Management for Amazon EMR. Success means AWS accepted the request. */
    setVisibleToAllUsers: bindOperation(setVisibleToAllUsersOperation()),
    /** Starts a notebook execution. */
    startNotebookExecution: bindOperation(startNotebookExecutionOperation()),
    /** Creates and starts a new Spark Connect session on the specified cluster. The cluster must be in the RUNNING or WAITING state and have sessions enabled. This operation is supported in Amazon EMR Spark 8.0.0 and later. */
    startSession: bindOperation(startSessionOperation()),
    /** Stops a notebook execution. Success means AWS accepted the request. */
    stopNotebookExecution: bindOperation(stopNotebookExecutionOperation()),
    /** TerminateJobFlows shuts a list of clusters (job flows) down. When a job flow is shut down, any step not yet completed is canceled and the Amazon EC2 instances on which the cluster is running are stopped. Any log files not already saved are uploaded to Amazon S3 if a LogUri was specified when the cluster was created. Success means AWS accepted the request. */
    terminateJobFlows: bindOperation(terminateJobFlowsOperation()),
    /** Terminates an active session. After you call this operation, the session enters the TERMINATING state and then transitions to TERMINATED. */
    terminateSession: bindOperation(terminateSessionOperation()),
    /** Updates an Amazon EMR Studio configuration, including attributes such as name, description, and subnets. Success means AWS accepted the request. */
    updateStudio: bindOperation(updateStudioOperation()),
    /** Updates the session policy attached to the user or group for the specified Amazon EMR Studio. Success means AWS accepted the request. */
    updateStudioSessionMapping: bindOperation(
      updateStudioSessionMappingOperation(),
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listBootstrapActionsPages: bindOperationPages(
      listBootstrapActionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listClustersPages: bindOperationPages(listClustersOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listInstanceFleetsPages: bindOperationPages(
      listInstanceFleetsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listInstanceGroupsPages: bindOperationPages(
      listInstanceGroupsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listInstancesPages: bindOperationPages(listInstancesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listNotebookExecutionsPages: bindOperationPages(
      listNotebookExecutionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listReleaseLabelsPages: bindOperationPages(
      listReleaseLabelsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSecurityConfigurationsPages: bindOperationPages(
      listSecurityConfigurationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSessionsPages: bindOperationPages(listSessionsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listStepsPages: bindOperationPages(listStepsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listStudioSessionMappingsPages: bindOperationPages(
      listStudioSessionMappingsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listStudiosPages: bindOperationPages(listStudiosOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSupportedInstanceTypesPages: bindOperationPages(
      listSupportedInstanceTypesOperationDefinition,
    ),
  };
});
