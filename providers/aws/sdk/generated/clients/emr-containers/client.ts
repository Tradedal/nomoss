import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  CancelJobRunRequest as Schemas_CancelJobRunRequest,
  CancelJobRunResponseContent as Schemas_CancelJobRunResponseContent,
  CreateJobTemplateRequest as Schemas_CreateJobTemplateRequest,
  CreateJobTemplateResponseContent as Schemas_CreateJobTemplateResponseContent,
  CreateManagedEndpointRequest as Schemas_CreateManagedEndpointRequest,
  CreateManagedEndpointResponseContent as Schemas_CreateManagedEndpointResponseContent,
  CreateSecurityConfigurationRequest as Schemas_CreateSecurityConfigurationRequest,
  CreateSecurityConfigurationResponseContent as Schemas_CreateSecurityConfigurationResponseContent,
  CreateVirtualClusterRequest as Schemas_CreateVirtualClusterRequest,
  CreateVirtualClusterResponseContent as Schemas_CreateVirtualClusterResponseContent,
  DeleteJobTemplateRequest as Schemas_DeleteJobTemplateRequest,
  DeleteJobTemplateResponseContent as Schemas_DeleteJobTemplateResponseContent,
  DeleteManagedEndpointRequest as Schemas_DeleteManagedEndpointRequest,
  DeleteManagedEndpointResponseContent as Schemas_DeleteManagedEndpointResponseContent,
  DeleteSecurityConfigurationRequest as Schemas_DeleteSecurityConfigurationRequest,
  DeleteSecurityConfigurationResponseContent as Schemas_DeleteSecurityConfigurationResponseContent,
  DeleteVirtualClusterRequest as Schemas_DeleteVirtualClusterRequest,
  DeleteVirtualClusterResponseContent as Schemas_DeleteVirtualClusterResponseContent,
  DescribeJobRunRequest as Schemas_DescribeJobRunRequest,
  DescribeJobRunResponseContent as Schemas_DescribeJobRunResponseContent,
  DescribeJobTemplateRequest as Schemas_DescribeJobTemplateRequest,
  DescribeJobTemplateResponseContent as Schemas_DescribeJobTemplateResponseContent,
  DescribeManagedEndpointRequest as Schemas_DescribeManagedEndpointRequest,
  DescribeManagedEndpointResponseContent as Schemas_DescribeManagedEndpointResponseContent,
  DescribeSecurityConfigurationRequest as Schemas_DescribeSecurityConfigurationRequest,
  DescribeSecurityConfigurationResponseContent as Schemas_DescribeSecurityConfigurationResponseContent,
  DescribeVirtualClusterRequest as Schemas_DescribeVirtualClusterRequest,
  DescribeVirtualClusterResponseContent as Schemas_DescribeVirtualClusterResponseContent,
  EKSRequestThrottledException as Schemas_EKSRequestThrottledException,
  GetManagedEndpointSessionCredentialsRequest as Schemas_GetManagedEndpointSessionCredentialsRequest,
  GetManagedEndpointSessionCredentialsResponseContent as Schemas_GetManagedEndpointSessionCredentialsResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListJobRunsRequest as Schemas_ListJobRunsRequest,
  ListJobRunsResponseContent as Schemas_ListJobRunsResponseContent,
  ListJobTemplatesRequest as Schemas_ListJobTemplatesRequest,
  ListJobTemplatesResponseContent as Schemas_ListJobTemplatesResponseContent,
  ListManagedEndpointsRequest as Schemas_ListManagedEndpointsRequest,
  ListManagedEndpointsResponseContent as Schemas_ListManagedEndpointsResponseContent,
  ListSecurityConfigurationsRequest as Schemas_ListSecurityConfigurationsRequest,
  ListSecurityConfigurationsResponseContent as Schemas_ListSecurityConfigurationsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ListVirtualClustersRequest as Schemas_ListVirtualClustersRequest,
  ListVirtualClustersResponseContent as Schemas_ListVirtualClustersResponseContent,
  RequestThrottledException as Schemas_RequestThrottledException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  StartJobRunRequest as Schemas_StartJobRunRequest,
  StartJobRunResponseContent as Schemas_StartJobRunResponseContent,
  TagResourceRequest as Schemas_TagResourceRequest,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateVirtualClusterRequest as Schemas_UpdateVirtualClusterRequest,
  UpdateVirtualClusterResponseContent as Schemas_UpdateVirtualClusterResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const emrContainersService: AwsServiceDefinition = {
  service: "com.amazonaws.emrcontainers#AwsChicagoWebService",
  version: "2020-10-01",
  protocol: "restJson1",
  signingName: "emr-containers",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://emr-containers.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://emr-containers.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://emr-containers.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://emr-containers.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://emr-containers.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://emr-containers.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov-global"],
        url: "https://emr-containers-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://emr-containers.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://emr-containers-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://emr-containers-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://emr-containers-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://emr-containers-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://emr-containers-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://emr-containers.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://emr-containers.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://emr-containers.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://emr-containers.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://emr-containers.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://emr-containers.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://emr-containers-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://emr-containers-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://emr-containers-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://emr-containers-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://emr-containers-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://emr-containers-fips.{region}.api.amazonwebservices.eu",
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

const emrContainersErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const emrContainersErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const emrContainersErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const emrContainersErrorEKSRequestThrottledException = {
  name: "EKSRequestThrottledException",
  retryable: null,
  schema: Schemas_EKSRequestThrottledException,
};

const emrContainersErrorRequestThrottledException = {
  name: "RequestThrottledException",
  retryable: null,
  schema: Schemas_RequestThrottledException,
};

const cancelJobRunOperation = () =>
  ({
    name: "CancelJobRun",
    method: "DELETE",
    path: "/virtualclusters/:virtualClusterId/jobruns/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CancelJobRunRequest.mapFields(
        FxStruct_pick(["virtualClusterId", "id"]),
      ),
    },
    input: Schemas_CancelJobRunRequest,
    output: Schemas_CancelJobRunResponseContent,
    errors: [
      emrContainersErrorInternalServerException,
      emrContainersErrorValidationException,
    ],
  }) as const;

const createJobTemplateOperation = () =>
  ({
    name: "CreateJobTemplate",
    method: "POST",
    path: "/jobtemplates",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateJobTemplateRequest.mapFields(
        FxStruct_pick([
          "jobTemplateData",
          "clientToken",
          "kmsKeyArn",
          "name",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateJobTemplateRequest,
    output: Schemas_CreateJobTemplateResponseContent,
    errors: [
      emrContainersErrorInternalServerException,
      emrContainersErrorResourceNotFoundException,
      emrContainersErrorValidationException,
    ],
  }) as const;

const createManagedEndpointOperation = () =>
  ({
    name: "CreateManagedEndpoint",
    method: "POST",
    path: "/virtualclusters/:virtualClusterId/endpoints",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateManagedEndpointRequest.mapFields(
        FxStruct_pick(["virtualClusterId"]),
      ),
      payload: Schemas_CreateManagedEndpointRequest.mapFields(
        FxStruct_pick([
          "configurationOverrides",
          "certificateArn",
          "executionRoleArn",
          "clientToken",
          "sessionIdleTimeoutInMinutes",
          "name",
          "releaseLabel",
          "type",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateManagedEndpointRequest,
    output: Schemas_CreateManagedEndpointResponseContent,
    errors: [
      emrContainersErrorInternalServerException,
      emrContainersErrorResourceNotFoundException,
      emrContainersErrorValidationException,
    ],
  }) as const;

const createSecurityConfigurationOperation = () =>
  ({
    name: "CreateSecurityConfiguration",
    method: "POST",
    path: "/securityconfigurations",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateSecurityConfigurationRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "name",
          "securityConfigurationData",
          "containerProvider",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateSecurityConfigurationRequest,
    output: Schemas_CreateSecurityConfigurationResponseContent,
    errors: [
      emrContainersErrorInternalServerException,
      emrContainersErrorValidationException,
    ],
  }) as const;

const createVirtualClusterOperation = () =>
  ({
    name: "CreateVirtualCluster",
    method: "POST",
    path: "/virtualclusters",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateVirtualClusterRequest.mapFields(
        FxStruct_pick([
          "securityConfigurationId",
          "clientToken",
          "name",
          "sessionEnabled",
          "schedulerConfiguration",
          "containerProvider",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateVirtualClusterRequest,
    output: Schemas_CreateVirtualClusterResponseContent,
    errors: [
      emrContainersErrorEKSRequestThrottledException,
      emrContainersErrorInternalServerException,
      emrContainersErrorResourceNotFoundException,
      emrContainersErrorValidationException,
    ],
  }) as const;

const deleteJobTemplateOperation = () =>
  ({
    name: "DeleteJobTemplate",
    method: "DELETE",
    path: "/jobtemplates/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteJobTemplateRequest.mapFields(FxStruct_pick(["id"])),
    },
    input: Schemas_DeleteJobTemplateRequest,
    output: Schemas_DeleteJobTemplateResponseContent,
    errors: [
      emrContainersErrorInternalServerException,
      emrContainersErrorValidationException,
    ],
  }) as const;

const deleteManagedEndpointOperation = () =>
  ({
    name: "DeleteManagedEndpoint",
    method: "DELETE",
    path: "/virtualclusters/:virtualClusterId/endpoints/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteManagedEndpointRequest.mapFields(
        FxStruct_pick(["virtualClusterId", "id"]),
      ),
    },
    input: Schemas_DeleteManagedEndpointRequest,
    output: Schemas_DeleteManagedEndpointResponseContent,
    errors: [
      emrContainersErrorInternalServerException,
      emrContainersErrorValidationException,
    ],
  }) as const;

const deleteSecurityConfigurationOperation = () =>
  ({
    name: "DeleteSecurityConfiguration",
    method: "DELETE",
    path: "/securityconfigurations/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteSecurityConfigurationRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
    },
    input: Schemas_DeleteSecurityConfigurationRequest,
    output: Schemas_DeleteSecurityConfigurationResponseContent,
    errors: [
      emrContainersErrorInternalServerException,
      emrContainersErrorValidationException,
    ],
  }) as const;

const deleteVirtualClusterOperation = () =>
  ({
    name: "DeleteVirtualCluster",
    method: "DELETE",
    path: "/virtualclusters/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteVirtualClusterRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
    },
    input: Schemas_DeleteVirtualClusterRequest,
    output: Schemas_DeleteVirtualClusterResponseContent,
    errors: [
      emrContainersErrorInternalServerException,
      emrContainersErrorValidationException,
    ],
  }) as const;

const describeJobRunOperation = () =>
  ({
    name: "DescribeJobRun",
    method: "GET",
    path: "/virtualclusters/:virtualClusterId/jobruns/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeJobRunRequest.mapFields(
        FxStruct_pick(["virtualClusterId", "id"]),
      ),
    },
    input: Schemas_DescribeJobRunRequest,
    output: Schemas_DescribeJobRunResponseContent,
    errors: [
      emrContainersErrorInternalServerException,
      emrContainersErrorResourceNotFoundException,
      emrContainersErrorValidationException,
    ],
  }) as const;

const describeJobTemplateOperation = () =>
  ({
    name: "DescribeJobTemplate",
    method: "GET",
    path: "/jobtemplates/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeJobTemplateRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
    },
    input: Schemas_DescribeJobTemplateRequest,
    output: Schemas_DescribeJobTemplateResponseContent,
    errors: [
      emrContainersErrorInternalServerException,
      emrContainersErrorResourceNotFoundException,
      emrContainersErrorValidationException,
    ],
  }) as const;

const describeManagedEndpointOperation = () =>
  ({
    name: "DescribeManagedEndpoint",
    method: "GET",
    path: "/virtualclusters/:virtualClusterId/endpoints/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeManagedEndpointRequest.mapFields(
        FxStruct_pick(["virtualClusterId", "id"]),
      ),
    },
    input: Schemas_DescribeManagedEndpointRequest,
    output: Schemas_DescribeManagedEndpointResponseContent,
    errors: [
      emrContainersErrorInternalServerException,
      emrContainersErrorResourceNotFoundException,
      emrContainersErrorValidationException,
    ],
  }) as const;

const describeSecurityConfigurationOperation = () =>
  ({
    name: "DescribeSecurityConfiguration",
    method: "GET",
    path: "/securityconfigurations/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeSecurityConfigurationRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
    },
    input: Schemas_DescribeSecurityConfigurationRequest,
    output: Schemas_DescribeSecurityConfigurationResponseContent,
    errors: [
      emrContainersErrorInternalServerException,
      emrContainersErrorResourceNotFoundException,
      emrContainersErrorValidationException,
    ],
  }) as const;

const describeVirtualClusterOperation = () =>
  ({
    name: "DescribeVirtualCluster",
    method: "GET",
    path: "/virtualclusters/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeVirtualClusterRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
    },
    input: Schemas_DescribeVirtualClusterRequest,
    output: Schemas_DescribeVirtualClusterResponseContent,
    errors: [
      emrContainersErrorInternalServerException,
      emrContainersErrorResourceNotFoundException,
      emrContainersErrorValidationException,
    ],
  }) as const;

const getManagedEndpointSessionCredentialsOperation = () =>
  ({
    name: "GetManagedEndpointSessionCredentials",
    method: "POST",
    path: "/virtualclusters/:virtualClusterIdentifier/endpoints/:endpointIdentifier/credentials",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetManagedEndpointSessionCredentialsRequest.mapFields(
        FxStruct_pick(["endpointIdentifier", "virtualClusterIdentifier"]),
      ),
      payload: Schemas_GetManagedEndpointSessionCredentialsRequest.mapFields(
        FxStruct_pick([
          "credentialType",
          "durationInSeconds",
          "executionRoleArn",
          "clientToken",
          "logContext",
        ]),
      ),
    },
    input: Schemas_GetManagedEndpointSessionCredentialsRequest,
    output: Schemas_GetManagedEndpointSessionCredentialsResponseContent,
    errors: [
      emrContainersErrorInternalServerException,
      emrContainersErrorRequestThrottledException,
      emrContainersErrorResourceNotFoundException,
      emrContainersErrorValidationException,
    ],
  }) as const;

const listJobRunsOperation = () =>
  ({
    name: "ListJobRuns",
    method: "GET",
    path: "/virtualclusters/:virtualClusterId/jobruns",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListJobRunsRequest.mapFields(
        FxStruct_pick(["virtualClusterId"]),
      ),
      query: Schemas_ListJobRunsRequest.mapFields(
        FxStruct_pick([
          "maxResults",
          "nextToken",
          "name",
          "createdBefore",
          "createdAfter",
          "states",
        ]),
      ),
    },
    input: Schemas_ListJobRunsRequest,
    output: Schemas_ListJobRunsResponseContent,
    errors: [
      emrContainersErrorInternalServerException,
      emrContainersErrorValidationException,
    ],
  }) as const;

const listJobTemplatesOperation = () =>
  ({
    name: "ListJobTemplates",
    method: "GET",
    path: "/jobtemplates",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListJobTemplatesRequest.mapFields(
        FxStruct_pick([
          "maxResults",
          "nextToken",
          "createdBefore",
          "createdAfter",
        ]),
      ),
    },
    input: Schemas_ListJobTemplatesRequest,
    output: Schemas_ListJobTemplatesResponseContent,
    errors: [
      emrContainersErrorInternalServerException,
      emrContainersErrorValidationException,
    ],
  }) as const;

const listManagedEndpointsOperation = () =>
  ({
    name: "ListManagedEndpoints",
    method: "GET",
    path: "/virtualclusters/:virtualClusterId/endpoints",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListManagedEndpointsRequest.mapFields(
        FxStruct_pick(["virtualClusterId"]),
      ),
      query: Schemas_ListManagedEndpointsRequest.mapFields(
        FxStruct_pick([
          "types",
          "maxResults",
          "nextToken",
          "createdBefore",
          "createdAfter",
          "states",
        ]),
      ),
    },
    input: Schemas_ListManagedEndpointsRequest,
    output: Schemas_ListManagedEndpointsResponseContent,
    errors: [
      emrContainersErrorInternalServerException,
      emrContainersErrorValidationException,
    ],
  }) as const;

const listSecurityConfigurationsOperation = () =>
  ({
    name: "ListSecurityConfigurations",
    method: "GET",
    path: "/securityconfigurations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListSecurityConfigurationsRequest.mapFields(
        FxStruct_pick([
          "maxResults",
          "nextToken",
          "createdBefore",
          "createdAfter",
        ]),
      ),
    },
    input: Schemas_ListSecurityConfigurationsRequest,
    output: Schemas_ListSecurityConfigurationsResponseContent,
    errors: [
      emrContainersErrorInternalServerException,
      emrContainersErrorValidationException,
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
      emrContainersErrorInternalServerException,
      emrContainersErrorResourceNotFoundException,
      emrContainersErrorValidationException,
    ],
  }) as const;

const listVirtualClustersOperation = () =>
  ({
    name: "ListVirtualClusters",
    method: "GET",
    path: "/virtualclusters",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListVirtualClustersRequest.mapFields(
        FxStruct_pick([
          "containerProviderId",
          "eksAccessEntryIntegrated",
          "maxResults",
          "nextToken",
          "containerProviderType",
          "createdBefore",
          "createdAfter",
          "states",
        ]),
      ),
    },
    input: Schemas_ListVirtualClustersRequest,
    output: Schemas_ListVirtualClustersResponseContent,
    errors: [
      emrContainersErrorInternalServerException,
      emrContainersErrorValidationException,
    ],
  }) as const;

const startJobRunOperation = () =>
  ({
    name: "StartJobRun",
    method: "POST",
    path: "/virtualclusters/:virtualClusterId/jobruns",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartJobRunRequest.mapFields(
        FxStruct_pick(["virtualClusterId"]),
      ),
      payload: Schemas_StartJobRunRequest.mapFields(
        FxStruct_pick([
          "jobTemplateParameters",
          "configurationOverrides",
          "executionRoleArn",
          "clientToken",
          "name",
          "jobDriver",
          "retryPolicyConfiguration",
          "releaseLabel",
          "jobTemplateId",
          "tags",
        ]),
      ),
    },
    input: Schemas_StartJobRunRequest,
    output: Schemas_StartJobRunResponseContent,
    errors: [
      emrContainersErrorInternalServerException,
      emrContainersErrorResourceNotFoundException,
      emrContainersErrorValidationException,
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
      emrContainersErrorInternalServerException,
      emrContainersErrorResourceNotFoundException,
      emrContainersErrorValidationException,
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
      emrContainersErrorInternalServerException,
      emrContainersErrorResourceNotFoundException,
      emrContainersErrorValidationException,
    ],
  }) as const;

const updateVirtualClusterOperation = () =>
  ({
    name: "UpdateVirtualCluster",
    method: "PATCH",
    path: "/virtualclusters/:id",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateVirtualClusterRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
      payload: Schemas_UpdateVirtualClusterRequest.mapFields(
        FxStruct_pick(["clientToken", "schedulerConfiguration"]),
      ),
    },
    input: Schemas_UpdateVirtualClusterRequest,
    output: Schemas_UpdateVirtualClusterResponseContent,
    errors: [
      emrContainersErrorInternalServerException,
      emrContainersErrorResourceNotFoundException,
      emrContainersErrorValidationException,
    ],
  }) as const;

/** Cancels a job run. A job run is a unit of work, such as a Spark jar, PySpark script, or SparkSQL query, that you submit to Amazon EMR on EKS. */
export const makeCancelJobRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrContainersService)(cancelJobRunOperation()),
  );

/** Creates a job template. Job template stores values of StartJobRun API request in a template and can be used to start a job run. Job template allows two use cases: avoid repeating recurring StartJobRun API request values, enforcing certain values in StartJobRun API request. */
export const makeCreateJobTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrContainersService)(createJobTemplateOperation()),
  );

/** Creates a managed endpoint. A managed endpoint is a gateway that connects Amazon EMR Studio to Amazon EMR on EKS so that Amazon EMR Studio can communicate with your virtual cluster. */
export const makeCreateManagedEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrContainersService)(createManagedEndpointOperation()),
  );

/** Creates a security configuration. Security configurations in Amazon EMR on EKS are templates for different security setups. You can use security configurations to configure the Lake Formation integration setup. You can also create a security configuration to re-use a security setup each time you create a virtual cluster. */
export const makeCreateSecurityConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrContainersService)(
      createSecurityConfigurationOperation(),
    ),
  );

/** Creates a virtual cluster. Virtual cluster is a managed entity on Amazon EMR on EKS. You can create, update, describe, list and delete virtual clusters. They do not consume any additional resource in your system. A single virtual cluster maps to a single Kubernetes namespace. Given this relationship, you can model virtual clusters the same way you model Kubernetes namespaces to meet your requirements. */
export const makeCreateVirtualCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrContainersService)(createVirtualClusterOperation()),
  );

/** Deletes a job template. Job template stores values of StartJobRun API request in a template and can be used to start a job run. Job template allows two use cases: avoid repeating recurring StartJobRun API request values, enforcing certain values in StartJobRun API request. */
export const makeDeleteJobTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrContainersService)(deleteJobTemplateOperation()),
  );

/** Deletes a managed endpoint. A managed endpoint is a gateway that connects Amazon EMR Studio to Amazon EMR on EKS so that Amazon EMR Studio can communicate with your virtual cluster. */
export const makeDeleteManagedEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrContainersService)(deleteManagedEndpointOperation()),
  );

/** Deletes a security configuration. */
export const makeDeleteSecurityConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrContainersService)(
      deleteSecurityConfigurationOperation(),
    ),
  );

/** Deletes a virtual cluster. Virtual cluster is a managed entity on Amazon EMR on EKS. You can create, update, describe, list and delete virtual clusters. They do not consume any additional resource in your system. A single virtual cluster maps to a single Kubernetes namespace. Given this relationship, you can model virtual clusters the same way you model Kubernetes namespaces to meet your requirements. */
export const makeDeleteVirtualCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrContainersService)(deleteVirtualClusterOperation()),
  );

/** Displays detailed information about a job run. A job run is a unit of work, such as a Spark jar, PySpark script, or SparkSQL query, that you submit to Amazon EMR on EKS. */
export const makeDescribeJobRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrContainersService)(describeJobRunOperation()),
  );

/** Displays detailed information about a specified job template. Job template stores values of StartJobRun API request in a template and can be used to start a job run. Job template allows two use cases: avoid repeating recurring StartJobRun API request values, enforcing certain values in StartJobRun API request. */
export const makeDescribeJobTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrContainersService)(describeJobTemplateOperation()),
  );

/** Displays detailed information about a managed endpoint. A managed endpoint is a gateway that connects Amazon EMR Studio to Amazon EMR on EKS so that Amazon EMR Studio can communicate with your virtual cluster. */
export const makeDescribeManagedEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrContainersService)(describeManagedEndpointOperation()),
  );

/** Displays detailed information about a specified security configuration. Security configurations in Amazon EMR on EKS are templates for different security setups. You can use security configurations to configure the Lake Formation integration setup. You can also create a security configuration to re-use a security setup each time you create a virtual cluster. */
export const makeDescribeSecurityConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrContainersService)(
      describeSecurityConfigurationOperation(),
    ),
  );

/** Displays detailed information about a specified virtual cluster. Virtual cluster is a managed entity on Amazon EMR on EKS. You can create, update, describe, list and delete virtual clusters. They do not consume any additional resource in your system. A single virtual cluster maps to a single Kubernetes namespace. Given this relationship, you can model virtual clusters the same way you model Kubernetes namespaces to meet your requirements. */
export const makeDescribeVirtualCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrContainersService)(describeVirtualClusterOperation()),
  );

/** Generate a session token to connect to a managed endpoint. */
export const makeGetManagedEndpointSessionCredentials = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrContainersService)(
      getManagedEndpointSessionCredentialsOperation(),
    ),
  );

/** Lists job runs based on a set of parameters. A job run is a unit of work, such as a Spark jar, PySpark script, or SparkSQL query, that you submit to Amazon EMR on EKS. This call returns one page. Use listJobRunsPages to read subsequent pages. */
export const makeListJobRuns = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrContainersService)(listJobRunsOperation()),
  );

/** Lists job templates based on a set of parameters. Job template stores values of StartJobRun API request in a template and can be used to start a job run. Job template allows two use cases: avoid repeating recurring StartJobRun API request values, enforcing certain values in StartJobRun API request. This call returns one page. Use listJobTemplatesPages to read subsequent pages. */
export const makeListJobTemplates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrContainersService)(listJobTemplatesOperation()),
  );

/** Lists managed endpoints based on a set of parameters. A managed endpoint is a gateway that connects Amazon EMR Studio to Amazon EMR on EKS so that Amazon EMR Studio can communicate with your virtual cluster. This call returns one page. Use listManagedEndpointsPages to read subsequent pages. */
export const makeListManagedEndpoints = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrContainersService)(listManagedEndpointsOperation()),
  );

/** Lists security configurations based on a set of parameters. Security configurations in Amazon EMR on EKS are templates for different security setups. You can use security configurations to configure the Lake Formation integration setup. You can also create a security configuration to re-use a security setup each time you create a virtual cluster. This call returns one page. Use listSecurityConfigurationsPages to read subsequent pages. */
export const makeListSecurityConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrContainersService)(
      listSecurityConfigurationsOperation(),
    ),
  );

/** Lists the tags assigned to the resources. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrContainersService)(listTagsForResourceOperation()),
  );

/** Lists information about the specified virtual cluster. Virtual cluster is a managed entity on Amazon EMR on EKS. You can create, update, describe, list and delete virtual clusters. They do not consume any additional resource in your system. A single virtual cluster maps to a single Kubernetes namespace. Given this relationship, you can model virtual clusters the same way you model Kubernetes namespaces to meet your requirements. This call returns one page. Use listVirtualClustersPages to read subsequent pages. */
export const makeListVirtualClusters = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrContainersService)(listVirtualClustersOperation()),
  );

/** Starts a job run. A job run is a unit of work, such as a Spark jar, PySpark script, or SparkSQL query, that you submit to Amazon EMR on EKS. */
export const makeStartJobRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrContainersService)(startJobRunOperation()),
  );

/** Assigns tags to resources. A tag is a label that you assign to an Amazon Web Services resource. Each tag consists of a key and an optional value, both of which you define. Tags enable you to categorize your Amazon Web Services resources by attributes such as purpose, owner, or environment. When you have many resources of the same type, you can quickly identify a specific resource based on the tags you've assigned to it. For example, you can define a set of tags for your Amazon EMR on EKS clusters to help you track each cluster's owner and stack level. We recommend that you devise a consistent set of tag keys for each resource type. You can then search and filter the resources based on the tags that you add. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrContainersService)(tagResourceOperation()),
  );

/** Removes tags from resources. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrContainersService)(untagResourceOperation()),
  );

/** Updates a virtual cluster. Virtual cluster is a managed entity on Amazon EMR on EKS. You can create, update, describe, list and delete virtual clusters. They do not consume any additional resource in your system. A single virtual cluster maps to a single Kubernetes namespace. Given this relationship, you can model virtual clusters the same way you model Kubernetes namespaces to meet your requirements. */
export const makeUpdateVirtualCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrContainersService)(updateVirtualClusterOperation()),
  );

/** The makeEMRContainersClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeEMRContainersClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(emrContainersService);
    const bindOperationPages = aws.bindOperationPages(emrContainersService);
    const listJobRunsOperationDefinition = listJobRunsOperation();
    const listJobTemplatesOperationDefinition = listJobTemplatesOperation();
    const listManagedEndpointsOperationDefinition =
      listManagedEndpointsOperation();
    const listSecurityConfigurationsOperationDefinition =
      listSecurityConfigurationsOperation();
    const listVirtualClustersOperationDefinition =
      listVirtualClustersOperation();
    return {
      /** Cancels a job run. A job run is a unit of work, such as a Spark jar, PySpark script, or SparkSQL query, that you submit to Amazon EMR on EKS. */
      cancelJobRun: bindOperation(cancelJobRunOperation()),
      /** Creates a job template. Job template stores values of StartJobRun API request in a template and can be used to start a job run. Job template allows two use cases: avoid repeating recurring StartJobRun API request values, enforcing certain values in StartJobRun API request. */
      createJobTemplate: bindOperation(createJobTemplateOperation()),
      /** Creates a managed endpoint. A managed endpoint is a gateway that connects Amazon EMR Studio to Amazon EMR on EKS so that Amazon EMR Studio can communicate with your virtual cluster. */
      createManagedEndpoint: bindOperation(createManagedEndpointOperation()),
      /** Creates a security configuration. Security configurations in Amazon EMR on EKS are templates for different security setups. You can use security configurations to configure the Lake Formation integration setup. You can also create a security configuration to re-use a security setup each time you create a virtual cluster. */
      createSecurityConfiguration: bindOperation(
        createSecurityConfigurationOperation(),
      ),
      /** Creates a virtual cluster. Virtual cluster is a managed entity on Amazon EMR on EKS. You can create, update, describe, list and delete virtual clusters. They do not consume any additional resource in your system. A single virtual cluster maps to a single Kubernetes namespace. Given this relationship, you can model virtual clusters the same way you model Kubernetes namespaces to meet your requirements. */
      createVirtualCluster: bindOperation(createVirtualClusterOperation()),
      /** Deletes a job template. Job template stores values of StartJobRun API request in a template and can be used to start a job run. Job template allows two use cases: avoid repeating recurring StartJobRun API request values, enforcing certain values in StartJobRun API request. */
      deleteJobTemplate: bindOperation(deleteJobTemplateOperation()),
      /** Deletes a managed endpoint. A managed endpoint is a gateway that connects Amazon EMR Studio to Amazon EMR on EKS so that Amazon EMR Studio can communicate with your virtual cluster. */
      deleteManagedEndpoint: bindOperation(deleteManagedEndpointOperation()),
      /** Deletes a security configuration. */
      deleteSecurityConfiguration: bindOperation(
        deleteSecurityConfigurationOperation(),
      ),
      /** Deletes a virtual cluster. Virtual cluster is a managed entity on Amazon EMR on EKS. You can create, update, describe, list and delete virtual clusters. They do not consume any additional resource in your system. A single virtual cluster maps to a single Kubernetes namespace. Given this relationship, you can model virtual clusters the same way you model Kubernetes namespaces to meet your requirements. */
      deleteVirtualCluster: bindOperation(deleteVirtualClusterOperation()),
      /** Displays detailed information about a job run. A job run is a unit of work, such as a Spark jar, PySpark script, or SparkSQL query, that you submit to Amazon EMR on EKS. */
      describeJobRun: bindOperation(describeJobRunOperation()),
      /** Displays detailed information about a specified job template. Job template stores values of StartJobRun API request in a template and can be used to start a job run. Job template allows two use cases: avoid repeating recurring StartJobRun API request values, enforcing certain values in StartJobRun API request. */
      describeJobTemplate: bindOperation(describeJobTemplateOperation()),
      /** Displays detailed information about a managed endpoint. A managed endpoint is a gateway that connects Amazon EMR Studio to Amazon EMR on EKS so that Amazon EMR Studio can communicate with your virtual cluster. */
      describeManagedEndpoint: bindOperation(
        describeManagedEndpointOperation(),
      ),
      /** Displays detailed information about a specified security configuration. Security configurations in Amazon EMR on EKS are templates for different security setups. You can use security configurations to configure the Lake Formation integration setup. You can also create a security configuration to re-use a security setup each time you create a virtual cluster. */
      describeSecurityConfiguration: bindOperation(
        describeSecurityConfigurationOperation(),
      ),
      /** Displays detailed information about a specified virtual cluster. Virtual cluster is a managed entity on Amazon EMR on EKS. You can create, update, describe, list and delete virtual clusters. They do not consume any additional resource in your system. A single virtual cluster maps to a single Kubernetes namespace. Given this relationship, you can model virtual clusters the same way you model Kubernetes namespaces to meet your requirements. */
      describeVirtualCluster: bindOperation(describeVirtualClusterOperation()),
      /** Generate a session token to connect to a managed endpoint. */
      getManagedEndpointSessionCredentials: bindOperation(
        getManagedEndpointSessionCredentialsOperation(),
      ),
      /** Lists job runs based on a set of parameters. A job run is a unit of work, such as a Spark jar, PySpark script, or SparkSQL query, that you submit to Amazon EMR on EKS. This call returns one page. Use listJobRunsPages to read subsequent pages. */
      listJobRuns: bindOperation(listJobRunsOperationDefinition),
      /** Lists job templates based on a set of parameters. Job template stores values of StartJobRun API request in a template and can be used to start a job run. Job template allows two use cases: avoid repeating recurring StartJobRun API request values, enforcing certain values in StartJobRun API request. This call returns one page. Use listJobTemplatesPages to read subsequent pages. */
      listJobTemplates: bindOperation(listJobTemplatesOperationDefinition),
      /** Lists managed endpoints based on a set of parameters. A managed endpoint is a gateway that connects Amazon EMR Studio to Amazon EMR on EKS so that Amazon EMR Studio can communicate with your virtual cluster. This call returns one page. Use listManagedEndpointsPages to read subsequent pages. */
      listManagedEndpoints: bindOperation(
        listManagedEndpointsOperationDefinition,
      ),
      /** Lists security configurations based on a set of parameters. Security configurations in Amazon EMR on EKS are templates for different security setups. You can use security configurations to configure the Lake Formation integration setup. You can also create a security configuration to re-use a security setup each time you create a virtual cluster. This call returns one page. Use listSecurityConfigurationsPages to read subsequent pages. */
      listSecurityConfigurations: bindOperation(
        listSecurityConfigurationsOperationDefinition,
      ),
      /** Lists the tags assigned to the resources. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Lists information about the specified virtual cluster. Virtual cluster is a managed entity on Amazon EMR on EKS. You can create, update, describe, list and delete virtual clusters. They do not consume any additional resource in your system. A single virtual cluster maps to a single Kubernetes namespace. Given this relationship, you can model virtual clusters the same way you model Kubernetes namespaces to meet your requirements. This call returns one page. Use listVirtualClustersPages to read subsequent pages. */
      listVirtualClusters: bindOperation(
        listVirtualClustersOperationDefinition,
      ),
      /** Starts a job run. A job run is a unit of work, such as a Spark jar, PySpark script, or SparkSQL query, that you submit to Amazon EMR on EKS. */
      startJobRun: bindOperation(startJobRunOperation()),
      /** Assigns tags to resources. A tag is a label that you assign to an Amazon Web Services resource. Each tag consists of a key and an optional value, both of which you define. Tags enable you to categorize your Amazon Web Services resources by attributes such as purpose, owner, or environment. When you have many resources of the same type, you can quickly identify a specific resource based on the tags you've assigned to it. For example, you can define a set of tags for your Amazon EMR on EKS clusters to help you track each cluster's owner and stack level. We recommend that you devise a consistent set of tag keys for each resource type. You can then search and filter the resources based on the tags that you add. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes tags from resources. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates a virtual cluster. Virtual cluster is a managed entity on Amazon EMR on EKS. You can create, update, describe, list and delete virtual clusters. They do not consume any additional resource in your system. A single virtual cluster maps to a single Kubernetes namespace. Given this relationship, you can model virtual clusters the same way you model Kubernetes namespaces to meet your requirements. */
      updateVirtualCluster: bindOperation(updateVirtualClusterOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listJobRunsPages: bindOperationPages(listJobRunsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listJobTemplatesPages: bindOperationPages(
        listJobTemplatesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listManagedEndpointsPages: bindOperationPages(
        listManagedEndpointsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSecurityConfigurationsPages: bindOperationPages(
        listSecurityConfigurationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listVirtualClustersPages: bindOperationPages(
        listVirtualClustersOperationDefinition,
      ),
    };
  },
);
