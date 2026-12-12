import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  AssociateCreatedArtifactRequest as Schemas_AssociateCreatedArtifactRequest,
  AssociateDiscoveredResourceRequest as Schemas_AssociateDiscoveredResourceRequest,
  AssociateSourceResourceRequest as Schemas_AssociateSourceResourceRequest,
  CreateProgressUpdateStreamRequest as Schemas_CreateProgressUpdateStreamRequest,
  DeleteProgressUpdateStreamRequest as Schemas_DeleteProgressUpdateStreamRequest,
  DescribeApplicationStateRequest as Schemas_DescribeApplicationStateRequest,
  DescribeApplicationStateResult as Schemas_DescribeApplicationStateResult,
  DescribeMigrationTaskRequest as Schemas_DescribeMigrationTaskRequest,
  DescribeMigrationTaskResult as Schemas_DescribeMigrationTaskResult,
  DisassociateCreatedArtifactRequest as Schemas_DisassociateCreatedArtifactRequest,
  DisassociateDiscoveredResourceRequest as Schemas_DisassociateDiscoveredResourceRequest,
  DisassociateSourceResourceRequest as Schemas_DisassociateSourceResourceRequest,
  DryRunOperation as Schemas_DryRunOperation,
  HomeRegionNotSetException as Schemas_HomeRegionNotSetException,
  ImportMigrationTaskRequest as Schemas_ImportMigrationTaskRequest,
  InternalServerError as Schemas_InternalServerError,
  InvalidInputException as Schemas_InvalidInputException,
  ListApplicationStatesRequest as Schemas_ListApplicationStatesRequest,
  ListApplicationStatesResult as Schemas_ListApplicationStatesResult,
  ListCreatedArtifactsRequest as Schemas_ListCreatedArtifactsRequest,
  ListCreatedArtifactsResult as Schemas_ListCreatedArtifactsResult,
  ListDiscoveredResourcesRequest as Schemas_ListDiscoveredResourcesRequest,
  ListDiscoveredResourcesResult as Schemas_ListDiscoveredResourcesResult,
  ListMigrationTasksRequest as Schemas_ListMigrationTasksRequest,
  ListMigrationTasksResult as Schemas_ListMigrationTasksResult,
  ListMigrationTaskUpdatesRequest as Schemas_ListMigrationTaskUpdatesRequest,
  ListMigrationTaskUpdatesResult as Schemas_ListMigrationTaskUpdatesResult,
  ListProgressUpdateStreamsRequest as Schemas_ListProgressUpdateStreamsRequest,
  ListProgressUpdateStreamsResult as Schemas_ListProgressUpdateStreamsResult,
  ListSourceResourcesRequest as Schemas_ListSourceResourcesRequest,
  ListSourceResourcesResult as Schemas_ListSourceResourcesResult,
  NotifyApplicationStateRequest as Schemas_NotifyApplicationStateRequest,
  NotifyMigrationTaskStateRequest as Schemas_NotifyMigrationTaskStateRequest,
  PolicyErrorException as Schemas_PolicyErrorException,
  PutResourceAttributesRequest as Schemas_PutResourceAttributesRequest,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceUnavailableException as Schemas_ServiceUnavailableException,
  ThrottlingException as Schemas_ThrottlingException,
  UnauthorizedOperation as Schemas_UnauthorizedOperation,
} from "./schemas.js";

export const migrationHubService: AwsServiceDefinition = {
  service: "com.amazonaws.migrationhub#AWSMigrationHub",
  version: "2017-05-31",
  protocol: "awsJson1_1",
  signingName: "mgh",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://mgh.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://mgh.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://mgh.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://mgh.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://mgh.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://mgh.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://mgh-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://mgh-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://mgh-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://mgh-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://mgh-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://mgh-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://mgh.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://mgh.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://mgh.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://mgh.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://mgh.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://mgh.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://mgh-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://mgh-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://mgh-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://mgh-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://mgh-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://mgh-fips.{region}.api.amazonwebservices.eu",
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

const migrationHubErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const migrationHubErrorDryRunOperation = {
  name: "DryRunOperation",
  retryable: null,
  schema: Schemas_DryRunOperation,
};

const migrationHubErrorHomeRegionNotSetException = {
  name: "HomeRegionNotSetException",
  retryable: null,
  schema: Schemas_HomeRegionNotSetException,
};

const migrationHubErrorInvalidInputException = {
  name: "InvalidInputException",
  retryable: null,
  schema: Schemas_InvalidInputException,
};

const migrationHubErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const migrationHubErrorUnauthorizedOperation = {
  name: "UnauthorizedOperation",
  retryable: null,
  schema: Schemas_UnauthorizedOperation,
};

const migrationHubErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const migrationHubErrorInternalServerError = {
  name: "InternalServerError",
  retryable: null,
  schema: Schemas_InternalServerError,
};

const migrationHubErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: null,
  schema: Schemas_ServiceUnavailableException,
};

const migrationHubErrorPolicyErrorException = {
  name: "PolicyErrorException",
  retryable: null,
  schema: Schemas_PolicyErrorException,
};

const associateCreatedArtifactOperation = () =>
  ({
    name: "AssociateCreatedArtifact",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSMigrationHub.AssociateCreatedArtifact",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AssociateCreatedArtifactRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AssociateCreatedArtifactRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      migrationHubErrorAccessDeniedException,
      migrationHubErrorDryRunOperation,
      migrationHubErrorHomeRegionNotSetException,
      migrationHubErrorInvalidInputException,
      migrationHubErrorResourceNotFoundException,
      migrationHubErrorUnauthorizedOperation,
      migrationHubErrorThrottlingException,
      migrationHubErrorInternalServerError,
      migrationHubErrorServiceUnavailableException,
    ],
  }) as const;

const associateDiscoveredResourceOperation = () =>
  ({
    name: "AssociateDiscoveredResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSMigrationHub.AssociateDiscoveredResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AssociateDiscoveredResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AssociateDiscoveredResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      migrationHubErrorAccessDeniedException,
      migrationHubErrorDryRunOperation,
      migrationHubErrorHomeRegionNotSetException,
      migrationHubErrorInvalidInputException,
      migrationHubErrorPolicyErrorException,
      migrationHubErrorResourceNotFoundException,
      migrationHubErrorUnauthorizedOperation,
      migrationHubErrorThrottlingException,
      migrationHubErrorInternalServerError,
      migrationHubErrorServiceUnavailableException,
    ],
  }) as const;

const associateSourceResourceOperation = () =>
  ({
    name: "AssociateSourceResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSMigrationHub.AssociateSourceResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AssociateSourceResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AssociateSourceResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      migrationHubErrorAccessDeniedException,
      migrationHubErrorDryRunOperation,
      migrationHubErrorInvalidInputException,
      migrationHubErrorResourceNotFoundException,
      migrationHubErrorUnauthorizedOperation,
      migrationHubErrorThrottlingException,
      migrationHubErrorInternalServerError,
      migrationHubErrorServiceUnavailableException,
    ],
  }) as const;

const createProgressUpdateStreamOperation = () =>
  ({
    name: "CreateProgressUpdateStream",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSMigrationHub.CreateProgressUpdateStream",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateProgressUpdateStreamRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateProgressUpdateStreamRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      migrationHubErrorAccessDeniedException,
      migrationHubErrorDryRunOperation,
      migrationHubErrorHomeRegionNotSetException,
      migrationHubErrorInvalidInputException,
      migrationHubErrorUnauthorizedOperation,
      migrationHubErrorThrottlingException,
      migrationHubErrorInternalServerError,
      migrationHubErrorServiceUnavailableException,
    ],
  }) as const;

const deleteProgressUpdateStreamOperation = () =>
  ({
    name: "DeleteProgressUpdateStream",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSMigrationHub.DeleteProgressUpdateStream",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteProgressUpdateStreamRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteProgressUpdateStreamRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      migrationHubErrorAccessDeniedException,
      migrationHubErrorDryRunOperation,
      migrationHubErrorHomeRegionNotSetException,
      migrationHubErrorInvalidInputException,
      migrationHubErrorResourceNotFoundException,
      migrationHubErrorUnauthorizedOperation,
      migrationHubErrorThrottlingException,
      migrationHubErrorInternalServerError,
      migrationHubErrorServiceUnavailableException,
    ],
  }) as const;

const describeApplicationStateOperation = () =>
  ({
    name: "DescribeApplicationState",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSMigrationHub.DescribeApplicationState",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeApplicationStateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeApplicationStateRequest,
    output: Schemas_DescribeApplicationStateResult,
    errors: [
      migrationHubErrorAccessDeniedException,
      migrationHubErrorHomeRegionNotSetException,
      migrationHubErrorInvalidInputException,
      migrationHubErrorPolicyErrorException,
      migrationHubErrorResourceNotFoundException,
      migrationHubErrorThrottlingException,
      migrationHubErrorInternalServerError,
      migrationHubErrorServiceUnavailableException,
    ],
  }) as const;

const describeMigrationTaskOperation = () =>
  ({
    name: "DescribeMigrationTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSMigrationHub.DescribeMigrationTask",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeMigrationTaskRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeMigrationTaskRequest,
    output: Schemas_DescribeMigrationTaskResult,
    errors: [
      migrationHubErrorAccessDeniedException,
      migrationHubErrorHomeRegionNotSetException,
      migrationHubErrorInvalidInputException,
      migrationHubErrorResourceNotFoundException,
      migrationHubErrorThrottlingException,
      migrationHubErrorInternalServerError,
      migrationHubErrorServiceUnavailableException,
    ],
  }) as const;

const disassociateCreatedArtifactOperation = () =>
  ({
    name: "DisassociateCreatedArtifact",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSMigrationHub.DisassociateCreatedArtifact",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DisassociateCreatedArtifactRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DisassociateCreatedArtifactRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      migrationHubErrorAccessDeniedException,
      migrationHubErrorDryRunOperation,
      migrationHubErrorHomeRegionNotSetException,
      migrationHubErrorInvalidInputException,
      migrationHubErrorResourceNotFoundException,
      migrationHubErrorUnauthorizedOperation,
      migrationHubErrorThrottlingException,
      migrationHubErrorInternalServerError,
      migrationHubErrorServiceUnavailableException,
    ],
  }) as const;

const disassociateDiscoveredResourceOperation = () =>
  ({
    name: "DisassociateDiscoveredResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSMigrationHub.DisassociateDiscoveredResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DisassociateDiscoveredResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DisassociateDiscoveredResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      migrationHubErrorAccessDeniedException,
      migrationHubErrorDryRunOperation,
      migrationHubErrorHomeRegionNotSetException,
      migrationHubErrorInvalidInputException,
      migrationHubErrorResourceNotFoundException,
      migrationHubErrorUnauthorizedOperation,
      migrationHubErrorThrottlingException,
      migrationHubErrorInternalServerError,
      migrationHubErrorServiceUnavailableException,
    ],
  }) as const;

const disassociateSourceResourceOperation = () =>
  ({
    name: "DisassociateSourceResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSMigrationHub.DisassociateSourceResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DisassociateSourceResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DisassociateSourceResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      migrationHubErrorAccessDeniedException,
      migrationHubErrorDryRunOperation,
      migrationHubErrorInvalidInputException,
      migrationHubErrorResourceNotFoundException,
      migrationHubErrorUnauthorizedOperation,
      migrationHubErrorThrottlingException,
      migrationHubErrorInternalServerError,
      migrationHubErrorServiceUnavailableException,
    ],
  }) as const;

const importMigrationTaskOperation = () =>
  ({
    name: "ImportMigrationTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSMigrationHub.ImportMigrationTask",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ImportMigrationTaskRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ImportMigrationTaskRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      migrationHubErrorAccessDeniedException,
      migrationHubErrorDryRunOperation,
      migrationHubErrorHomeRegionNotSetException,
      migrationHubErrorInvalidInputException,
      migrationHubErrorResourceNotFoundException,
      migrationHubErrorUnauthorizedOperation,
      migrationHubErrorThrottlingException,
      migrationHubErrorInternalServerError,
      migrationHubErrorServiceUnavailableException,
    ],
  }) as const;

const listApplicationStatesOperation = () =>
  ({
    name: "ListApplicationStates",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSMigrationHub.ListApplicationStates",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListApplicationStatesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListApplicationStatesRequest,
    output: Schemas_ListApplicationStatesResult,
    errors: [
      migrationHubErrorAccessDeniedException,
      migrationHubErrorHomeRegionNotSetException,
      migrationHubErrorInvalidInputException,
      migrationHubErrorThrottlingException,
      migrationHubErrorInternalServerError,
      migrationHubErrorServiceUnavailableException,
    ],
  }) as const;

const listCreatedArtifactsOperation = () =>
  ({
    name: "ListCreatedArtifacts",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSMigrationHub.ListCreatedArtifacts",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListCreatedArtifactsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListCreatedArtifactsRequest,
    output: Schemas_ListCreatedArtifactsResult,
    errors: [
      migrationHubErrorAccessDeniedException,
      migrationHubErrorHomeRegionNotSetException,
      migrationHubErrorInvalidInputException,
      migrationHubErrorResourceNotFoundException,
      migrationHubErrorThrottlingException,
      migrationHubErrorInternalServerError,
      migrationHubErrorServiceUnavailableException,
    ],
  }) as const;

const listDiscoveredResourcesOperation = () =>
  ({
    name: "ListDiscoveredResources",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSMigrationHub.ListDiscoveredResources",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListDiscoveredResourcesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListDiscoveredResourcesRequest,
    output: Schemas_ListDiscoveredResourcesResult,
    errors: [
      migrationHubErrorAccessDeniedException,
      migrationHubErrorHomeRegionNotSetException,
      migrationHubErrorInvalidInputException,
      migrationHubErrorResourceNotFoundException,
      migrationHubErrorThrottlingException,
      migrationHubErrorInternalServerError,
      migrationHubErrorServiceUnavailableException,
    ],
  }) as const;

const listMigrationTaskUpdatesOperation = () =>
  ({
    name: "ListMigrationTaskUpdates",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSMigrationHub.ListMigrationTaskUpdates",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListMigrationTaskUpdatesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListMigrationTaskUpdatesRequest,
    output: Schemas_ListMigrationTaskUpdatesResult,
    errors: [
      migrationHubErrorAccessDeniedException,
      migrationHubErrorInvalidInputException,
      migrationHubErrorResourceNotFoundException,
      migrationHubErrorThrottlingException,
      migrationHubErrorInternalServerError,
      migrationHubErrorServiceUnavailableException,
    ],
  }) as const;

const listMigrationTasksOperation = () =>
  ({
    name: "ListMigrationTasks",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSMigrationHub.ListMigrationTasks",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListMigrationTasksRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListMigrationTasksRequest,
    output: Schemas_ListMigrationTasksResult,
    errors: [
      migrationHubErrorAccessDeniedException,
      migrationHubErrorHomeRegionNotSetException,
      migrationHubErrorInvalidInputException,
      migrationHubErrorPolicyErrorException,
      migrationHubErrorResourceNotFoundException,
      migrationHubErrorThrottlingException,
      migrationHubErrorInternalServerError,
      migrationHubErrorServiceUnavailableException,
    ],
  }) as const;

const listProgressUpdateStreamsOperation = () =>
  ({
    name: "ListProgressUpdateStreams",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSMigrationHub.ListProgressUpdateStreams",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListProgressUpdateStreamsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListProgressUpdateStreamsRequest,
    output: Schemas_ListProgressUpdateStreamsResult,
    errors: [
      migrationHubErrorAccessDeniedException,
      migrationHubErrorHomeRegionNotSetException,
      migrationHubErrorInvalidInputException,
      migrationHubErrorThrottlingException,
      migrationHubErrorInternalServerError,
      migrationHubErrorServiceUnavailableException,
    ],
  }) as const;

const listSourceResourcesOperation = () =>
  ({
    name: "ListSourceResources",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSMigrationHub.ListSourceResources",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListSourceResourcesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListSourceResourcesRequest,
    output: Schemas_ListSourceResourcesResult,
    errors: [
      migrationHubErrorAccessDeniedException,
      migrationHubErrorInvalidInputException,
      migrationHubErrorResourceNotFoundException,
      migrationHubErrorThrottlingException,
      migrationHubErrorInternalServerError,
      migrationHubErrorServiceUnavailableException,
    ],
  }) as const;

const notifyApplicationStateOperation = () =>
  ({
    name: "NotifyApplicationState",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSMigrationHub.NotifyApplicationState",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_NotifyApplicationStateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_NotifyApplicationStateRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      migrationHubErrorAccessDeniedException,
      migrationHubErrorDryRunOperation,
      migrationHubErrorHomeRegionNotSetException,
      migrationHubErrorInvalidInputException,
      migrationHubErrorPolicyErrorException,
      migrationHubErrorResourceNotFoundException,
      migrationHubErrorUnauthorizedOperation,
      migrationHubErrorThrottlingException,
      migrationHubErrorInternalServerError,
      migrationHubErrorServiceUnavailableException,
    ],
  }) as const;

const notifyMigrationTaskStateOperation = () =>
  ({
    name: "NotifyMigrationTaskState",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSMigrationHub.NotifyMigrationTaskState",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_NotifyMigrationTaskStateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_NotifyMigrationTaskStateRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      migrationHubErrorAccessDeniedException,
      migrationHubErrorDryRunOperation,
      migrationHubErrorHomeRegionNotSetException,
      migrationHubErrorInvalidInputException,
      migrationHubErrorResourceNotFoundException,
      migrationHubErrorUnauthorizedOperation,
      migrationHubErrorThrottlingException,
      migrationHubErrorInternalServerError,
      migrationHubErrorServiceUnavailableException,
    ],
  }) as const;

const putResourceAttributesOperation = () =>
  ({
    name: "PutResourceAttributes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSMigrationHub.PutResourceAttributes",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PutResourceAttributesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PutResourceAttributesRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      migrationHubErrorAccessDeniedException,
      migrationHubErrorDryRunOperation,
      migrationHubErrorHomeRegionNotSetException,
      migrationHubErrorInvalidInputException,
      migrationHubErrorResourceNotFoundException,
      migrationHubErrorUnauthorizedOperation,
      migrationHubErrorThrottlingException,
      migrationHubErrorInternalServerError,
      migrationHubErrorServiceUnavailableException,
    ],
  }) as const;

/** Associates a created artifact of an AWS cloud resource, the target receiving the migration, with the migration task performed by a migration tool. This API has the following traits: Success means AWS accepted the request. */
export const makeAssociateCreatedArtifact = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubService)(associateCreatedArtifactOperation()),
  );

/** Associates a discovered resource ID from Application Discovery Service with a migration task. Success means AWS accepted the request. */
export const makeAssociateDiscoveredResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubService)(
      associateDiscoveredResourceOperation(),
    ),
  );

/** Associates a source resource with a migration task. For example, the source resource can be a source server, an application, or a migration wave. Success means AWS accepted the request. */
export const makeAssociateSourceResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubService)(associateSourceResourceOperation()),
  );

/** Creates a progress update stream which is an AWS resource used for access control as well as a namespace for migration task names that is implicitly linked to your AWS account. It must uniquely identify the migration tool as it is used for all updates made by the tool; however, it does not need to be unique for each AWS account because it is scoped to the AWS account. Success means AWS accepted the request. */
export const makeCreateProgressUpdateStream = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubService)(
      createProgressUpdateStreamOperation(),
    ),
  );

/** Deletes a progress update stream, including all of its tasks, which was previously created as an AWS resource used for access control. This API has the following traits: Success means AWS accepted the request. */
export const makeDeleteProgressUpdateStream = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubService)(
      deleteProgressUpdateStreamOperation(),
    ),
  );

/** Gets the migration status of an application. */
export const makeDescribeApplicationState = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubService)(describeApplicationStateOperation()),
  );

/** Retrieves a list of all attributes associated with a specific migration task. */
export const makeDescribeMigrationTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubService)(describeMigrationTaskOperation()),
  );

/** Disassociates a created artifact of an AWS resource with a migration task performed by a migration tool that was previously associated. This API has the following traits: Success means AWS accepted the request. */
export const makeDisassociateCreatedArtifact = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubService)(
      disassociateCreatedArtifactOperation(),
    ),
  );

/** Disassociate an Application Discovery Service discovered resource from a migration task. Success means AWS accepted the request. */
export const makeDisassociateDiscoveredResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubService)(
      disassociateDiscoveredResourceOperation(),
    ),
  );

/** Removes the association between a source resource and a migration task. Success means AWS accepted the request. */
export const makeDisassociateSourceResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubService)(
      disassociateSourceResourceOperation(),
    ),
  );

/** Registers a new migration task which represents a server, database, etc., being migrated to AWS by a migration tool. Success means AWS accepted the request. */
export const makeImportMigrationTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubService)(importMigrationTaskOperation()),
  );

/** Lists all the migration statuses for your applications. If you use the optional ApplicationIds parameter, only the migration statuses for those applications will be returned. This call returns one page. Use listApplicationStatesPages to read subsequent pages. */
export const makeListApplicationStates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubService)(listApplicationStatesOperation()),
  );

/** Lists the created artifacts attached to a given migration task in an update stream. This API has the following traits: This call returns one page. Use listCreatedArtifactsPages to read subsequent pages. */
export const makeListCreatedArtifacts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubService)(listCreatedArtifactsOperation()),
  );

/** Lists discovered resources associated with the given MigrationTask. This call returns one page. Use listDiscoveredResourcesPages to read subsequent pages. */
export const makeListDiscoveredResources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubService)(listDiscoveredResourcesOperation()),
  );

/** This is a paginated API that returns all the migration-task states for the specified MigrationTaskName and ProgressUpdateStream. This call returns one page. Use listMigrationTaskUpdatesPages to read subsequent pages. */
export const makeListMigrationTaskUpdates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubService)(listMigrationTaskUpdatesOperation()),
  );

/** Lists all, or filtered by resource name, migration tasks associated with the user account making this call. This API has the following traits: This call returns one page. Use listMigrationTasksPages to read subsequent pages. */
export const makeListMigrationTasks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubService)(listMigrationTasksOperation()),
  );

/** Lists progress update streams associated with the user account making this call. This call returns one page. Use listProgressUpdateStreamsPages to read subsequent pages. */
export const makeListProgressUpdateStreams = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubService)(
      listProgressUpdateStreamsOperation(),
    ),
  );

/** Lists all the source resource that are associated with the specified MigrationTaskName and ProgressUpdateStream. This call returns one page. Use listSourceResourcesPages to read subsequent pages. */
export const makeListSourceResources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubService)(listSourceResourcesOperation()),
  );

/** Sets the migration state of an application. For a given application identified by the value passed to ApplicationId, its status is set or updated by passing one of three values to Status: NOT_STARTED | IN_PROGRESS | COMPLETED. Success means AWS accepted the request. */
export const makeNotifyApplicationState = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubService)(notifyApplicationStateOperation()),
  );

/** Notifies Migration Hub of the current status, progress, or other detail regarding a migration task. This API has the following traits: Success means AWS accepted the request. */
export const makeNotifyMigrationTaskState = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubService)(notifyMigrationTaskStateOperation()),
  );

/** Provides identifying details of the resource being migrated so that it can be associated in the Application Discovery Service repository. This association occurs asynchronously after PutResourceAttributes returns. Success means AWS accepted the request. */
export const makePutResourceAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubService)(putResourceAttributesOperation()),
  );

/** The makeMigrationHubClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeMigrationHubClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(migrationHubService);
    const bindOperationPages = aws.bindOperationPages(migrationHubService);
    const listApplicationStatesOperationDefinition =
      listApplicationStatesOperation();
    const listCreatedArtifactsOperationDefinition =
      listCreatedArtifactsOperation();
    const listDiscoveredResourcesOperationDefinition =
      listDiscoveredResourcesOperation();
    const listMigrationTaskUpdatesOperationDefinition =
      listMigrationTaskUpdatesOperation();
    const listMigrationTasksOperationDefinition = listMigrationTasksOperation();
    const listProgressUpdateStreamsOperationDefinition =
      listProgressUpdateStreamsOperation();
    const listSourceResourcesOperationDefinition =
      listSourceResourcesOperation();
    return {
      /** Associates a created artifact of an AWS cloud resource, the target receiving the migration, with the migration task performed by a migration tool. This API has the following traits: Success means AWS accepted the request. */
      associateCreatedArtifact: bindOperation(
        associateCreatedArtifactOperation(),
      ),
      /** Associates a discovered resource ID from Application Discovery Service with a migration task. Success means AWS accepted the request. */
      associateDiscoveredResource: bindOperation(
        associateDiscoveredResourceOperation(),
      ),
      /** Associates a source resource with a migration task. For example, the source resource can be a source server, an application, or a migration wave. Success means AWS accepted the request. */
      associateSourceResource: bindOperation(
        associateSourceResourceOperation(),
      ),
      /** Creates a progress update stream which is an AWS resource used for access control as well as a namespace for migration task names that is implicitly linked to your AWS account. It must uniquely identify the migration tool as it is used for all updates made by the tool; however, it does not need to be unique for each AWS account because it is scoped to the AWS account. Success means AWS accepted the request. */
      createProgressUpdateStream: bindOperation(
        createProgressUpdateStreamOperation(),
      ),
      /** Deletes a progress update stream, including all of its tasks, which was previously created as an AWS resource used for access control. This API has the following traits: Success means AWS accepted the request. */
      deleteProgressUpdateStream: bindOperation(
        deleteProgressUpdateStreamOperation(),
      ),
      /** Gets the migration status of an application. */
      describeApplicationState: bindOperation(
        describeApplicationStateOperation(),
      ),
      /** Retrieves a list of all attributes associated with a specific migration task. */
      describeMigrationTask: bindOperation(describeMigrationTaskOperation()),
      /** Disassociates a created artifact of an AWS resource with a migration task performed by a migration tool that was previously associated. This API has the following traits: Success means AWS accepted the request. */
      disassociateCreatedArtifact: bindOperation(
        disassociateCreatedArtifactOperation(),
      ),
      /** Disassociate an Application Discovery Service discovered resource from a migration task. Success means AWS accepted the request. */
      disassociateDiscoveredResource: bindOperation(
        disassociateDiscoveredResourceOperation(),
      ),
      /** Removes the association between a source resource and a migration task. Success means AWS accepted the request. */
      disassociateSourceResource: bindOperation(
        disassociateSourceResourceOperation(),
      ),
      /** Registers a new migration task which represents a server, database, etc., being migrated to AWS by a migration tool. Success means AWS accepted the request. */
      importMigrationTask: bindOperation(importMigrationTaskOperation()),
      /** Lists all the migration statuses for your applications. If you use the optional ApplicationIds parameter, only the migration statuses for those applications will be returned. This call returns one page. Use listApplicationStatesPages to read subsequent pages. */
      listApplicationStates: bindOperation(
        listApplicationStatesOperationDefinition,
      ),
      /** Lists the created artifacts attached to a given migration task in an update stream. This API has the following traits: This call returns one page. Use listCreatedArtifactsPages to read subsequent pages. */
      listCreatedArtifacts: bindOperation(
        listCreatedArtifactsOperationDefinition,
      ),
      /** Lists discovered resources associated with the given MigrationTask. This call returns one page. Use listDiscoveredResourcesPages to read subsequent pages. */
      listDiscoveredResources: bindOperation(
        listDiscoveredResourcesOperationDefinition,
      ),
      /** This is a paginated API that returns all the migration-task states for the specified MigrationTaskName and ProgressUpdateStream. This call returns one page. Use listMigrationTaskUpdatesPages to read subsequent pages. */
      listMigrationTaskUpdates: bindOperation(
        listMigrationTaskUpdatesOperationDefinition,
      ),
      /** Lists all, or filtered by resource name, migration tasks associated with the user account making this call. This API has the following traits: This call returns one page. Use listMigrationTasksPages to read subsequent pages. */
      listMigrationTasks: bindOperation(listMigrationTasksOperationDefinition),
      /** Lists progress update streams associated with the user account making this call. This call returns one page. Use listProgressUpdateStreamsPages to read subsequent pages. */
      listProgressUpdateStreams: bindOperation(
        listProgressUpdateStreamsOperationDefinition,
      ),
      /** Lists all the source resource that are associated with the specified MigrationTaskName and ProgressUpdateStream. This call returns one page. Use listSourceResourcesPages to read subsequent pages. */
      listSourceResources: bindOperation(
        listSourceResourcesOperationDefinition,
      ),
      /** Sets the migration state of an application. For a given application identified by the value passed to ApplicationId, its status is set or updated by passing one of three values to Status: NOT_STARTED | IN_PROGRESS | COMPLETED. Success means AWS accepted the request. */
      notifyApplicationState: bindOperation(notifyApplicationStateOperation()),
      /** Notifies Migration Hub of the current status, progress, or other detail regarding a migration task. This API has the following traits: Success means AWS accepted the request. */
      notifyMigrationTaskState: bindOperation(
        notifyMigrationTaskStateOperation(),
      ),
      /** Provides identifying details of the resource being migrated so that it can be associated in the Application Discovery Service repository. This association occurs asynchronously after PutResourceAttributes returns. Success means AWS accepted the request. */
      putResourceAttributes: bindOperation(putResourceAttributesOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listApplicationStatesPages: bindOperationPages(
        listApplicationStatesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCreatedArtifactsPages: bindOperationPages(
        listCreatedArtifactsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDiscoveredResourcesPages: bindOperationPages(
        listDiscoveredResourcesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMigrationTaskUpdatesPages: bindOperationPages(
        listMigrationTaskUpdatesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMigrationTasksPages: bindOperationPages(
        listMigrationTasksOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listProgressUpdateStreamsPages: bindOperationPages(
        listProgressUpdateStreamsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSourceResourcesPages: bindOperationPages(
        listSourceResourcesOperationDefinition,
      ),
    };
  },
);
