import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import { pick } from "effect/Struct";
import {
  CancelJobRunRequest,
  CancelJobRunResponseContent,
  CreateJobTemplateRequest,
  CreateJobTemplateResponseContent,
  CreateManagedEndpointRequest,
  CreateManagedEndpointResponseContent,
  CreateSecurityConfigurationRequest,
  CreateSecurityConfigurationResponseContent,
  CreateVirtualClusterRequest,
  CreateVirtualClusterResponseContent,
  DeleteJobTemplateRequest,
  DeleteJobTemplateResponseContent,
  DeleteManagedEndpointRequest,
  DeleteManagedEndpointResponseContent,
  DeleteSecurityConfigurationRequest,
  DeleteSecurityConfigurationResponseContent,
  DeleteVirtualClusterRequest,
  DeleteVirtualClusterResponseContent,
  DescribeJobRunRequest,
  DescribeJobRunResponseContent,
  DescribeJobTemplateRequest,
  DescribeJobTemplateResponseContent,
  DescribeManagedEndpointRequest,
  DescribeManagedEndpointResponseContent,
  DescribeSecurityConfigurationRequest,
  DescribeSecurityConfigurationResponseContent,
  DescribeVirtualClusterRequest,
  DescribeVirtualClusterResponseContent,
  EKSRequestThrottledException,
  GetManagedEndpointSessionCredentialsRequest,
  GetManagedEndpointSessionCredentialsResponseContent,
  InternalServerException,
  ListJobRunsRequest,
  ListJobRunsResponseContent,
  ListJobTemplatesRequest,
  ListJobTemplatesResponseContent,
  ListManagedEndpointsRequest,
  ListManagedEndpointsResponseContent,
  ListSecurityConfigurationsRequest,
  ListSecurityConfigurationsResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  ListVirtualClustersRequest,
  ListVirtualClustersResponseContent,
  RequestThrottledException,
  ResourceNotFoundException,
  StartJobRunRequest,
  StartJobRunResponseContent,
  TagResourceRequest,
  UntagResourceRequest,
  UpdateVirtualClusterRequest,
  UpdateVirtualClusterResponseContent,
  ValidationException,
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
  schema: InternalServerException,
};

const emrContainersErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const emrContainersErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const emrContainersErrorEKSRequestThrottledException = {
  name: "EKSRequestThrottledException",
  retryable: null,
  schema: EKSRequestThrottledException,
};

const emrContainersErrorRequestThrottledException = {
  name: "RequestThrottledException",
  retryable: null,
  schema: RequestThrottledException,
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
      params: CancelJobRunRequest.mapFields(pick(["virtualClusterId", "id"])),
    },
    input: CancelJobRunRequest,
    output: CancelJobRunResponseContent,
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
      payload: CreateJobTemplateRequest.mapFields(
        pick(["jobTemplateData", "clientToken", "kmsKeyArn", "name", "tags"]),
      ),
    },
    input: CreateJobTemplateRequest,
    output: CreateJobTemplateResponseContent,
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
      params: CreateManagedEndpointRequest.mapFields(
        pick(["virtualClusterId"]),
      ),
      payload: CreateManagedEndpointRequest.mapFields(
        pick([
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
    input: CreateManagedEndpointRequest,
    output: CreateManagedEndpointResponseContent,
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
      payload: CreateSecurityConfigurationRequest.mapFields(
        pick([
          "clientToken",
          "name",
          "securityConfigurationData",
          "containerProvider",
          "tags",
        ]),
      ),
    },
    input: CreateSecurityConfigurationRequest,
    output: CreateSecurityConfigurationResponseContent,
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
      payload: CreateVirtualClusterRequest.mapFields(
        pick([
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
    input: CreateVirtualClusterRequest,
    output: CreateVirtualClusterResponseContent,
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
      params: DeleteJobTemplateRequest.mapFields(pick(["id"])),
    },
    input: DeleteJobTemplateRequest,
    output: DeleteJobTemplateResponseContent,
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
      params: DeleteManagedEndpointRequest.mapFields(
        pick(["virtualClusterId", "id"]),
      ),
    },
    input: DeleteManagedEndpointRequest,
    output: DeleteManagedEndpointResponseContent,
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
      params: DeleteSecurityConfigurationRequest.mapFields(pick(["id"])),
    },
    input: DeleteSecurityConfigurationRequest,
    output: DeleteSecurityConfigurationResponseContent,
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
      params: DeleteVirtualClusterRequest.mapFields(pick(["id"])),
    },
    input: DeleteVirtualClusterRequest,
    output: DeleteVirtualClusterResponseContent,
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
      params: DescribeJobRunRequest.mapFields(pick(["virtualClusterId", "id"])),
    },
    input: DescribeJobRunRequest,
    output: DescribeJobRunResponseContent,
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
      params: DescribeJobTemplateRequest.mapFields(pick(["id"])),
    },
    input: DescribeJobTemplateRequest,
    output: DescribeJobTemplateResponseContent,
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
      params: DescribeManagedEndpointRequest.mapFields(
        pick(["virtualClusterId", "id"]),
      ),
    },
    input: DescribeManagedEndpointRequest,
    output: DescribeManagedEndpointResponseContent,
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
      params: DescribeSecurityConfigurationRequest.mapFields(pick(["id"])),
    },
    input: DescribeSecurityConfigurationRequest,
    output: DescribeSecurityConfigurationResponseContent,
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
      params: DescribeVirtualClusterRequest.mapFields(pick(["id"])),
    },
    input: DescribeVirtualClusterRequest,
    output: DescribeVirtualClusterResponseContent,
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
      params: GetManagedEndpointSessionCredentialsRequest.mapFields(
        pick(["endpointIdentifier", "virtualClusterIdentifier"]),
      ),
      payload: GetManagedEndpointSessionCredentialsRequest.mapFields(
        pick([
          "credentialType",
          "durationInSeconds",
          "executionRoleArn",
          "clientToken",
          "logContext",
        ]),
      ),
    },
    input: GetManagedEndpointSessionCredentialsRequest,
    output: GetManagedEndpointSessionCredentialsResponseContent,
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
      params: ListJobRunsRequest.mapFields(pick(["virtualClusterId"])),
      query: ListJobRunsRequest.mapFields(
        pick([
          "maxResults",
          "nextToken",
          "name",
          "createdBefore",
          "createdAfter",
          "states",
        ]),
      ),
    },
    input: ListJobRunsRequest,
    output: ListJobRunsResponseContent,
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
      query: ListJobTemplatesRequest.mapFields(
        pick(["maxResults", "nextToken", "createdBefore", "createdAfter"]),
      ),
    },
    input: ListJobTemplatesRequest,
    output: ListJobTemplatesResponseContent,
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
      params: ListManagedEndpointsRequest.mapFields(pick(["virtualClusterId"])),
      query: ListManagedEndpointsRequest.mapFields(
        pick([
          "types",
          "maxResults",
          "nextToken",
          "createdBefore",
          "createdAfter",
          "states",
        ]),
      ),
    },
    input: ListManagedEndpointsRequest,
    output: ListManagedEndpointsResponseContent,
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
      query: ListSecurityConfigurationsRequest.mapFields(
        pick(["maxResults", "nextToken", "createdBefore", "createdAfter"]),
      ),
    },
    input: ListSecurityConfigurationsRequest,
    output: ListSecurityConfigurationsResponseContent,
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
      params: ListTagsForResourceRequest.mapFields(pick(["resourceArn"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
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
      query: ListVirtualClustersRequest.mapFields(
        pick([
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
    input: ListVirtualClustersRequest,
    output: ListVirtualClustersResponseContent,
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
      params: StartJobRunRequest.mapFields(pick(["virtualClusterId"])),
      payload: StartJobRunRequest.mapFields(
        pick([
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
    input: StartJobRunRequest,
    output: StartJobRunResponseContent,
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
      params: TagResourceRequest.mapFields(pick(["resourceArn"])),
      payload: TagResourceRequest.mapFields(pick(["tags"])),
    },
    input: TagResourceRequest,
    output: Empty(200),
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
      params: UntagResourceRequest.mapFields(pick(["resourceArn"])),
      query: UntagResourceRequest.mapFields(pick(["tagKeys"])),
    },
    input: UntagResourceRequest,
    output: Empty(200),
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
      params: UpdateVirtualClusterRequest.mapFields(pick(["id"])),
      payload: UpdateVirtualClusterRequest.mapFields(
        pick(["clientToken", "schedulerConfiguration"]),
      ),
    },
    input: UpdateVirtualClusterRequest,
    output: UpdateVirtualClusterResponseContent,
    errors: [
      emrContainersErrorInternalServerException,
      emrContainersErrorResourceNotFoundException,
      emrContainersErrorValidationException,
    ],
  }) as const;

/** Cancels a job run. A job run is a unit of work, such as a Spark jar, PySpark script, or SparkSQL query, that you submit to Amazon EMR on EKS. */
export const makeCancelJobRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrContainersService)(cancelJobRunOperation()),
  );

/** Creates a job template. Job template stores values of StartJobRun API request in a template and can be used to start a job run. Job template allows two use cases: avoid repeating recurring StartJobRun API request values, enforcing certain values in StartJobRun API request. */
export const makeCreateJobTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrContainersService)(createJobTemplateOperation()),
  );

/** Creates a managed endpoint. A managed endpoint is a gateway that connects Amazon EMR Studio to Amazon EMR on EKS so that Amazon EMR Studio can communicate with your virtual cluster. */
export const makeCreateManagedEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrContainersService)(createManagedEndpointOperation()),
  );

/** Creates a security configuration. Security configurations in Amazon EMR on EKS are templates for different security setups. You can use security configurations to configure the Lake Formation integration setup. You can also create a security configuration to re-use a security setup each time you create a virtual cluster. */
export const makeCreateSecurityConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrContainersService)(
      createSecurityConfigurationOperation(),
    ),
  );

/** Creates a virtual cluster. Virtual cluster is a managed entity on Amazon EMR on EKS. You can create, update, describe, list and delete virtual clusters. They do not consume any additional resource in your system. A single virtual cluster maps to a single Kubernetes namespace. Given this relationship, you can model virtual clusters the same way you model Kubernetes namespaces to meet your requirements. */
export const makeCreateVirtualCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrContainersService)(createVirtualClusterOperation()),
  );

/** Deletes a job template. Job template stores values of StartJobRun API request in a template and can be used to start a job run. Job template allows two use cases: avoid repeating recurring StartJobRun API request values, enforcing certain values in StartJobRun API request. */
export const makeDeleteJobTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrContainersService)(deleteJobTemplateOperation()),
  );

/** Deletes a managed endpoint. A managed endpoint is a gateway that connects Amazon EMR Studio to Amazon EMR on EKS so that Amazon EMR Studio can communicate with your virtual cluster. */
export const makeDeleteManagedEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrContainersService)(deleteManagedEndpointOperation()),
  );

/** Deletes a security configuration. */
export const makeDeleteSecurityConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrContainersService)(
      deleteSecurityConfigurationOperation(),
    ),
  );

/** Deletes a virtual cluster. Virtual cluster is a managed entity on Amazon EMR on EKS. You can create, update, describe, list and delete virtual clusters. They do not consume any additional resource in your system. A single virtual cluster maps to a single Kubernetes namespace. Given this relationship, you can model virtual clusters the same way you model Kubernetes namespaces to meet your requirements. */
export const makeDeleteVirtualCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrContainersService)(deleteVirtualClusterOperation()),
  );

/** Displays detailed information about a job run. A job run is a unit of work, such as a Spark jar, PySpark script, or SparkSQL query, that you submit to Amazon EMR on EKS. */
export const makeDescribeJobRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrContainersService)(describeJobRunOperation()),
  );

/** Displays detailed information about a specified job template. Job template stores values of StartJobRun API request in a template and can be used to start a job run. Job template allows two use cases: avoid repeating recurring StartJobRun API request values, enforcing certain values in StartJobRun API request. */
export const makeDescribeJobTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrContainersService)(describeJobTemplateOperation()),
  );

/** Displays detailed information about a managed endpoint. A managed endpoint is a gateway that connects Amazon EMR Studio to Amazon EMR on EKS so that Amazon EMR Studio can communicate with your virtual cluster. */
export const makeDescribeManagedEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrContainersService)(describeManagedEndpointOperation()),
  );

/** Displays detailed information about a specified security configuration. Security configurations in Amazon EMR on EKS are templates for different security setups. You can use security configurations to configure the Lake Formation integration setup. You can also create a security configuration to re-use a security setup each time you create a virtual cluster. */
export const makeDescribeSecurityConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrContainersService)(
      describeSecurityConfigurationOperation(),
    ),
  );

/** Displays detailed information about a specified virtual cluster. Virtual cluster is a managed entity on Amazon EMR on EKS. You can create, update, describe, list and delete virtual clusters. They do not consume any additional resource in your system. A single virtual cluster maps to a single Kubernetes namespace. Given this relationship, you can model virtual clusters the same way you model Kubernetes namespaces to meet your requirements. */
export const makeDescribeVirtualCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrContainersService)(describeVirtualClusterOperation()),
  );

/** Generate a session token to connect to a managed endpoint. */
export const makeGetManagedEndpointSessionCredentials = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrContainersService)(
      getManagedEndpointSessionCredentialsOperation(),
    ),
  );

/** Lists job runs based on a set of parameters. A job run is a unit of work, such as a Spark jar, PySpark script, or SparkSQL query, that you submit to Amazon EMR on EKS. This call returns one page. Use listJobRunsPages to read subsequent pages. */
export const makeListJobRuns = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrContainersService)(listJobRunsOperation()),
  );

/** Lists job templates based on a set of parameters. Job template stores values of StartJobRun API request in a template and can be used to start a job run. Job template allows two use cases: avoid repeating recurring StartJobRun API request values, enforcing certain values in StartJobRun API request. This call returns one page. Use listJobTemplatesPages to read subsequent pages. */
export const makeListJobTemplates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrContainersService)(listJobTemplatesOperation()),
  );

/** Lists managed endpoints based on a set of parameters. A managed endpoint is a gateway that connects Amazon EMR Studio to Amazon EMR on EKS so that Amazon EMR Studio can communicate with your virtual cluster. This call returns one page. Use listManagedEndpointsPages to read subsequent pages. */
export const makeListManagedEndpoints = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrContainersService)(listManagedEndpointsOperation()),
  );

/** Lists security configurations based on a set of parameters. Security configurations in Amazon EMR on EKS are templates for different security setups. You can use security configurations to configure the Lake Formation integration setup. You can also create a security configuration to re-use a security setup each time you create a virtual cluster. This call returns one page. Use listSecurityConfigurationsPages to read subsequent pages. */
export const makeListSecurityConfigurations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrContainersService)(
      listSecurityConfigurationsOperation(),
    ),
  );

/** Lists the tags assigned to the resources. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrContainersService)(listTagsForResourceOperation()),
  );

/** Lists information about the specified virtual cluster. Virtual cluster is a managed entity on Amazon EMR on EKS. You can create, update, describe, list and delete virtual clusters. They do not consume any additional resource in your system. A single virtual cluster maps to a single Kubernetes namespace. Given this relationship, you can model virtual clusters the same way you model Kubernetes namespaces to meet your requirements. This call returns one page. Use listVirtualClustersPages to read subsequent pages. */
export const makeListVirtualClusters = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrContainersService)(listVirtualClustersOperation()),
  );

/** Starts a job run. A job run is a unit of work, such as a Spark jar, PySpark script, or SparkSQL query, that you submit to Amazon EMR on EKS. */
export const makeStartJobRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrContainersService)(startJobRunOperation()),
  );

/** Assigns tags to resources. A tag is a label that you assign to an Amazon Web Services resource. Each tag consists of a key and an optional value, both of which you define. Tags enable you to categorize your Amazon Web Services resources by attributes such as purpose, owner, or environment. When you have many resources of the same type, you can quickly identify a specific resource based on the tags you've assigned to it. For example, you can define a set of tags for your Amazon EMR on EKS clusters to help you track each cluster's owner and stack level. We recommend that you devise a consistent set of tag keys for each resource type. You can then search and filter the resources based on the tags that you add. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrContainersService)(tagResourceOperation()),
  );

/** Removes tags from resources. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrContainersService)(untagResourceOperation()),
  );

/** Updates a virtual cluster. Virtual cluster is a managed entity on Amazon EMR on EKS. You can create, update, describe, list and delete virtual clusters. They do not consume any additional resource in your system. A single virtual cluster maps to a single Kubernetes namespace. Given this relationship, you can model virtual clusters the same way you model Kubernetes namespaces to meet your requirements. */
export const makeUpdateVirtualCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrContainersService)(updateVirtualClusterOperation()),
  );

/** The makeEMRContainersClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeEMRContainersClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(emrContainersService);
  const bindOperationPages = aws.bindOperationPages(emrContainersService);
  const listJobRunsOperationDefinition = listJobRunsOperation();
  const listJobTemplatesOperationDefinition = listJobTemplatesOperation();
  const listManagedEndpointsOperationDefinition =
    listManagedEndpointsOperation();
  const listSecurityConfigurationsOperationDefinition =
    listSecurityConfigurationsOperation();
  const listVirtualClustersOperationDefinition = listVirtualClustersOperation();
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
    describeManagedEndpoint: bindOperation(describeManagedEndpointOperation()),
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
    listVirtualClusters: bindOperation(listVirtualClustersOperationDefinition),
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
});
