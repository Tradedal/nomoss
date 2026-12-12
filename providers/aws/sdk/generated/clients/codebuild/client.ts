import { awsHttpApiClient as AwsClient } from "@nomoss/aws-sdk-core";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import * as FxEffect from "effect/Effect";
import * as HttpApiSchema from "effect/http-api/HttpApiSchema";
import * as Schemas from "./schemas.js";

export const codeBuildService: AwsServiceDefinition = {
  service: "com.amazonaws.codebuild#CodeBuild_20161006",
  version: "2016-10-06",
  protocol: "awsJson1_1",
  signingName: "codebuild",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://codebuild.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://codebuild.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://codebuild.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://codebuild.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://codebuild.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://codebuild.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://codebuild-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://codebuild-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://codebuild-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://codebuild-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://codebuild-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://codebuild-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://codebuild.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://codebuild.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://codebuild.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://codebuild.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://codebuild.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://codebuild.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://codebuild-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://codebuild-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://codebuild-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://codebuild-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://codebuild-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://codebuild-fips.{region}.api.amazonwebservices.eu",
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

const codeBuildErrorInvalidInputException = {
  name: "InvalidInputException",
  retryable: null,
  schema: Schemas.InvalidInputException,
};

const codeBuildErrorAccountLimitExceededException = {
  name: "AccountLimitExceededException",
  retryable: null,
  schema: Schemas.AccountLimitExceededException,
};

const codeBuildErrorResourceAlreadyExistsException = {
  name: "ResourceAlreadyExistsException",
  retryable: null,
  schema: Schemas.ResourceAlreadyExistsException,
};

const codeBuildErrorOAuthProviderException = {
  name: "OAuthProviderException",
  retryable: null,
  schema: Schemas.OAuthProviderException,
};

const codeBuildErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas.ResourceNotFoundException,
};

const codeBuildErrorAccountSuspendedException = {
  name: "AccountSuspendedException",
  retryable: null,
  schema: Schemas.AccountSuspendedException,
};

const batchDeleteBuildsOperation = () =>
  ({
    name: "BatchDeleteBuilds",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.BatchDeleteBuilds",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.BatchDeleteBuildsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.BatchDeleteBuildsInput,
    output: Schemas.BatchDeleteBuildsOutput,
    errors: [codeBuildErrorInvalidInputException],
  }) as const;

const batchGetBuildBatchesOperation = () =>
  ({
    name: "BatchGetBuildBatches",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.BatchGetBuildBatches",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.BatchGetBuildBatchesInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.BatchGetBuildBatchesInput,
    output: Schemas.BatchGetBuildBatchesOutput,
    errors: [codeBuildErrorInvalidInputException],
  }) as const;

const batchGetBuildsOperation = () =>
  ({
    name: "BatchGetBuilds",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.BatchGetBuilds",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.BatchGetBuildsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.BatchGetBuildsInput,
    output: Schemas.BatchGetBuildsOutput,
    errors: [codeBuildErrorInvalidInputException],
  }) as const;

const batchGetCommandExecutionsOperation = () =>
  ({
    name: "BatchGetCommandExecutions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.BatchGetCommandExecutions",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.BatchGetCommandExecutionsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.BatchGetCommandExecutionsInput,
    output: Schemas.BatchGetCommandExecutionsOutput,
    errors: [codeBuildErrorInvalidInputException],
  }) as const;

const batchGetFleetsOperation = () =>
  ({
    name: "BatchGetFleets",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.BatchGetFleets",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.BatchGetFleetsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.BatchGetFleetsInput,
    output: Schemas.BatchGetFleetsOutput,
    errors: [codeBuildErrorInvalidInputException],
  }) as const;

const batchGetProjectsOperation = () =>
  ({
    name: "BatchGetProjects",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.BatchGetProjects",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.BatchGetProjectsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.BatchGetProjectsInput,
    output: Schemas.BatchGetProjectsOutput,
    errors: [codeBuildErrorInvalidInputException],
  }) as const;

const batchGetReportGroupsOperation = () =>
  ({
    name: "BatchGetReportGroups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.BatchGetReportGroups",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.BatchGetReportGroupsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.BatchGetReportGroupsInput,
    output: Schemas.BatchGetReportGroupsOutput,
    errors: [codeBuildErrorInvalidInputException],
  }) as const;

const batchGetReportsOperation = () =>
  ({
    name: "BatchGetReports",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.BatchGetReports",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.BatchGetReportsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.BatchGetReportsInput,
    output: Schemas.BatchGetReportsOutput,
    errors: [codeBuildErrorInvalidInputException],
  }) as const;

const batchGetSandboxesOperation = () =>
  ({
    name: "BatchGetSandboxes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.BatchGetSandboxes",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.BatchGetSandboxesInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.BatchGetSandboxesInput,
    output: Schemas.BatchGetSandboxesOutput,
    errors: [codeBuildErrorInvalidInputException],
  }) as const;

const createFleetOperation = () =>
  ({
    name: "CreateFleet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.CreateFleet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateFleetInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateFleetInput,
    output: Schemas.CreateFleetOutput,
    errors: [
      codeBuildErrorAccountLimitExceededException,
      codeBuildErrorInvalidInputException,
      codeBuildErrorResourceAlreadyExistsException,
    ],
  }) as const;

const createProjectOperation = () =>
  ({
    name: "CreateProject",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.CreateProject",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateProjectInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateProjectInput,
    output: Schemas.CreateProjectOutput,
    errors: [
      codeBuildErrorAccountLimitExceededException,
      codeBuildErrorInvalidInputException,
      codeBuildErrorResourceAlreadyExistsException,
    ],
  }) as const;

const createReportGroupOperation = () =>
  ({
    name: "CreateReportGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.CreateReportGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateReportGroupInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateReportGroupInput,
    output: Schemas.CreateReportGroupOutput,
    errors: [
      codeBuildErrorAccountLimitExceededException,
      codeBuildErrorInvalidInputException,
      codeBuildErrorResourceAlreadyExistsException,
    ],
  }) as const;

const createWebhookOperation = () =>
  ({
    name: "CreateWebhook",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.CreateWebhook",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateWebhookInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateWebhookInput,
    output: Schemas.CreateWebhookOutput,
    errors: [
      codeBuildErrorInvalidInputException,
      codeBuildErrorOAuthProviderException,
      codeBuildErrorResourceAlreadyExistsException,
      codeBuildErrorResourceNotFoundException,
    ],
  }) as const;

const deleteBuildBatchOperation = () =>
  ({
    name: "DeleteBuildBatch",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.DeleteBuildBatch",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteBuildBatchInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteBuildBatchInput,
    output: Schemas.DeleteBuildBatchOutput,
    errors: [codeBuildErrorInvalidInputException],
  }) as const;

const deleteFleetOperation = () =>
  ({
    name: "DeleteFleet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.DeleteFleet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteFleetInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteFleetInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [codeBuildErrorInvalidInputException],
  }) as const;

const deleteProjectOperation = () =>
  ({
    name: "DeleteProject",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.DeleteProject",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteProjectInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteProjectInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [codeBuildErrorInvalidInputException],
  }) as const;

const deleteReportOperation = () =>
  ({
    name: "DeleteReport",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.DeleteReport",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteReportInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteReportInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [codeBuildErrorInvalidInputException],
  }) as const;

const deleteReportGroupOperation = () =>
  ({
    name: "DeleteReportGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.DeleteReportGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteReportGroupInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteReportGroupInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [codeBuildErrorInvalidInputException],
  }) as const;

const deleteResourcePolicyOperation = () =>
  ({
    name: "DeleteResourcePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.DeleteResourcePolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteResourcePolicyInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteResourcePolicyInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [codeBuildErrorInvalidInputException],
  }) as const;

const deleteSourceCredentialsOperation = () =>
  ({
    name: "DeleteSourceCredentials",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.DeleteSourceCredentials",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteSourceCredentialsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteSourceCredentialsInput,
    output: Schemas.DeleteSourceCredentialsOutput,
    errors: [
      codeBuildErrorInvalidInputException,
      codeBuildErrorResourceNotFoundException,
    ],
  }) as const;

const deleteWebhookOperation = () =>
  ({
    name: "DeleteWebhook",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.DeleteWebhook",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteWebhookInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteWebhookInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      codeBuildErrorInvalidInputException,
      codeBuildErrorOAuthProviderException,
      codeBuildErrorResourceNotFoundException,
    ],
  }) as const;

const describeCodeCoveragesOperation = () =>
  ({
    name: "DescribeCodeCoverages",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.DescribeCodeCoverages",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas.DescribeCodeCoveragesInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeCodeCoveragesInput,
    output: Schemas.DescribeCodeCoveragesOutput,
    errors: [codeBuildErrorInvalidInputException],
  }) as const;

const describeTestCasesOperation = () =>
  ({
    name: "DescribeTestCases",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.DescribeTestCases",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas.DescribeTestCasesInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeTestCasesInput,
    output: Schemas.DescribeTestCasesOutput,
    errors: [
      codeBuildErrorInvalidInputException,
      codeBuildErrorResourceNotFoundException,
    ],
  }) as const;

const getReportGroupTrendOperation = () =>
  ({
    name: "GetReportGroupTrend",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.GetReportGroupTrend",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetReportGroupTrendInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetReportGroupTrendInput,
    output: Schemas.GetReportGroupTrendOutput,
    errors: [
      codeBuildErrorInvalidInputException,
      codeBuildErrorResourceNotFoundException,
    ],
  }) as const;

const getResourcePolicyOperation = () =>
  ({
    name: "GetResourcePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.GetResourcePolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetResourcePolicyInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetResourcePolicyInput,
    output: Schemas.GetResourcePolicyOutput,
    errors: [
      codeBuildErrorInvalidInputException,
      codeBuildErrorResourceNotFoundException,
    ],
  }) as const;

const importSourceCredentialsOperation = () =>
  ({
    name: "ImportSourceCredentials",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.ImportSourceCredentials",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ImportSourceCredentialsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ImportSourceCredentialsInput,
    output: Schemas.ImportSourceCredentialsOutput,
    errors: [
      codeBuildErrorAccountLimitExceededException,
      codeBuildErrorInvalidInputException,
      codeBuildErrorResourceAlreadyExistsException,
    ],
  }) as const;

const invalidateProjectCacheOperation = () =>
  ({
    name: "InvalidateProjectCache",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.InvalidateProjectCache",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.InvalidateProjectCacheInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.InvalidateProjectCacheInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      codeBuildErrorInvalidInputException,
      codeBuildErrorResourceNotFoundException,
    ],
  }) as const;

const listBuildBatchesOperation = () =>
  ({
    name: "ListBuildBatches",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.ListBuildBatches",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas.ListBuildBatchesInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListBuildBatchesInput,
    output: Schemas.ListBuildBatchesOutput,
    errors: [codeBuildErrorInvalidInputException],
  }) as const;

const listBuildBatchesForProjectOperation = () =>
  ({
    name: "ListBuildBatchesForProject",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.ListBuildBatchesForProject",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas.ListBuildBatchesForProjectInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListBuildBatchesForProjectInput,
    output: Schemas.ListBuildBatchesForProjectOutput,
    errors: [
      codeBuildErrorInvalidInputException,
      codeBuildErrorResourceNotFoundException,
    ],
  }) as const;

const listBuildsOperation = () =>
  ({
    name: "ListBuilds",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.ListBuilds",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas.ListBuildsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListBuildsInput,
    output: Schemas.ListBuildsOutput,
    errors: [codeBuildErrorInvalidInputException],
  }) as const;

const listBuildsForProjectOperation = () =>
  ({
    name: "ListBuildsForProject",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.ListBuildsForProject",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas.ListBuildsForProjectInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListBuildsForProjectInput,
    output: Schemas.ListBuildsForProjectOutput,
    errors: [
      codeBuildErrorInvalidInputException,
      codeBuildErrorResourceNotFoundException,
    ],
  }) as const;

const listCommandExecutionsForSandboxOperation = () =>
  ({
    name: "ListCommandExecutionsForSandbox",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.ListCommandExecutionsForSandbox",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas.ListCommandExecutionsForSandboxInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListCommandExecutionsForSandboxInput,
    output: Schemas.ListCommandExecutionsForSandboxOutput,
    errors: [
      codeBuildErrorInvalidInputException,
      codeBuildErrorResourceNotFoundException,
    ],
  }) as const;

const listCuratedEnvironmentImagesOperation = () =>
  ({
    name: "ListCuratedEnvironmentImages",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.ListCuratedEnvironmentImages",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ListCuratedEnvironmentImagesInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListCuratedEnvironmentImagesInput,
    output: Schemas.ListCuratedEnvironmentImagesOutput,
    errors: [],
  }) as const;

const listFleetsOperation = () =>
  ({
    name: "ListFleets",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.ListFleets",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas.ListFleetsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListFleetsInput,
    output: Schemas.ListFleetsOutput,
    errors: [codeBuildErrorInvalidInputException],
  }) as const;

const listProjectsOperation = () =>
  ({
    name: "ListProjects",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.ListProjects",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas.ListProjectsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListProjectsInput,
    output: Schemas.ListProjectsOutput,
    errors: [codeBuildErrorInvalidInputException],
  }) as const;

const listReportGroupsOperation = () =>
  ({
    name: "ListReportGroups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.ListReportGroups",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas.ListReportGroupsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListReportGroupsInput,
    output: Schemas.ListReportGroupsOutput,
    errors: [codeBuildErrorInvalidInputException],
  }) as const;

const listReportsOperation = () =>
  ({
    name: "ListReports",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.ListReports",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas.ListReportsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListReportsInput,
    output: Schemas.ListReportsOutput,
    errors: [codeBuildErrorInvalidInputException],
  }) as const;

const listReportsForReportGroupOperation = () =>
  ({
    name: "ListReportsForReportGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.ListReportsForReportGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas.ListReportsForReportGroupInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListReportsForReportGroupInput,
    output: Schemas.ListReportsForReportGroupOutput,
    errors: [
      codeBuildErrorInvalidInputException,
      codeBuildErrorResourceNotFoundException,
    ],
  }) as const;

const listSandboxesOperation = () =>
  ({
    name: "ListSandboxes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.ListSandboxes",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas.ListSandboxesInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListSandboxesInput,
    output: Schemas.ListSandboxesOutput,
    errors: [codeBuildErrorInvalidInputException],
  }) as const;

const listSandboxesForProjectOperation = () =>
  ({
    name: "ListSandboxesForProject",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.ListSandboxesForProject",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas.ListSandboxesForProjectInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListSandboxesForProjectInput,
    output: Schemas.ListSandboxesForProjectOutput,
    errors: [
      codeBuildErrorInvalidInputException,
      codeBuildErrorResourceNotFoundException,
    ],
  }) as const;

const listSharedProjectsOperation = () =>
  ({
    name: "ListSharedProjects",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.ListSharedProjects",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas.ListSharedProjectsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListSharedProjectsInput,
    output: Schemas.ListSharedProjectsOutput,
    errors: [codeBuildErrorInvalidInputException],
  }) as const;

const listSharedReportGroupsOperation = () =>
  ({
    name: "ListSharedReportGroups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.ListSharedReportGroups",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas.ListSharedReportGroupsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListSharedReportGroupsInput,
    output: Schemas.ListSharedReportGroupsOutput,
    errors: [codeBuildErrorInvalidInputException],
  }) as const;

const listSourceCredentialsOperation = () =>
  ({
    name: "ListSourceCredentials",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.ListSourceCredentials",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ListSourceCredentialsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListSourceCredentialsInput,
    output: Schemas.ListSourceCredentialsOutput,
    errors: [codeBuildErrorInvalidInputException],
  }) as const;

const putResourcePolicyOperation = () =>
  ({
    name: "PutResourcePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.PutResourcePolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.PutResourcePolicyInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.PutResourcePolicyInput,
    output: Schemas.PutResourcePolicyOutput,
    errors: [
      codeBuildErrorInvalidInputException,
      codeBuildErrorResourceNotFoundException,
    ],
  }) as const;

const retryBuildOperation = () =>
  ({
    name: "RetryBuild",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.RetryBuild",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.RetryBuildInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.RetryBuildInput,
    output: Schemas.RetryBuildOutput,
    errors: [
      codeBuildErrorAccountLimitExceededException,
      codeBuildErrorInvalidInputException,
      codeBuildErrorResourceNotFoundException,
    ],
  }) as const;

const retryBuildBatchOperation = () =>
  ({
    name: "RetryBuildBatch",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.RetryBuildBatch",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.RetryBuildBatchInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.RetryBuildBatchInput,
    output: Schemas.RetryBuildBatchOutput,
    errors: [
      codeBuildErrorInvalidInputException,
      codeBuildErrorResourceNotFoundException,
    ],
  }) as const;

const startBuildOperation = () =>
  ({
    name: "StartBuild",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.StartBuild",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.StartBuildInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.StartBuildInput,
    output: Schemas.StartBuildOutput,
    errors: [
      codeBuildErrorAccountLimitExceededException,
      codeBuildErrorInvalidInputException,
      codeBuildErrorResourceNotFoundException,
    ],
  }) as const;

const startBuildBatchOperation = () =>
  ({
    name: "StartBuildBatch",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.StartBuildBatch",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.StartBuildBatchInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.StartBuildBatchInput,
    output: Schemas.StartBuildBatchOutput,
    errors: [
      codeBuildErrorInvalidInputException,
      codeBuildErrorResourceNotFoundException,
    ],
  }) as const;

const startCommandExecutionOperation = () =>
  ({
    name: "StartCommandExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.StartCommandExecution",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.StartCommandExecutionInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.StartCommandExecutionInput,
    output: Schemas.StartCommandExecutionOutput,
    errors: [
      codeBuildErrorInvalidInputException,
      codeBuildErrorResourceNotFoundException,
    ],
  }) as const;

const startSandboxOperation = () =>
  ({
    name: "StartSandbox",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.StartSandbox",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.StartSandboxInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.StartSandboxInput,
    output: Schemas.StartSandboxOutput,
    errors: [
      codeBuildErrorAccountSuspendedException,
      codeBuildErrorInvalidInputException,
      codeBuildErrorResourceNotFoundException,
    ],
  }) as const;

const startSandboxConnectionOperation = () =>
  ({
    name: "StartSandboxConnection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.StartSandboxConnection",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.StartSandboxConnectionInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.StartSandboxConnectionInput,
    output: Schemas.StartSandboxConnectionOutput,
    errors: [
      codeBuildErrorInvalidInputException,
      codeBuildErrorResourceNotFoundException,
    ],
  }) as const;

const stopBuildOperation = () =>
  ({
    name: "StopBuild",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.StopBuild",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.StopBuildInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.StopBuildInput,
    output: Schemas.StopBuildOutput,
    errors: [
      codeBuildErrorInvalidInputException,
      codeBuildErrorResourceNotFoundException,
    ],
  }) as const;

const stopBuildBatchOperation = () =>
  ({
    name: "StopBuildBatch",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.StopBuildBatch",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.StopBuildBatchInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.StopBuildBatchInput,
    output: Schemas.StopBuildBatchOutput,
    errors: [
      codeBuildErrorInvalidInputException,
      codeBuildErrorResourceNotFoundException,
    ],
  }) as const;

const stopSandboxOperation = () =>
  ({
    name: "StopSandbox",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.StopSandbox",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.StopSandboxInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.StopSandboxInput,
    output: Schemas.StopSandboxOutput,
    errors: [
      codeBuildErrorInvalidInputException,
      codeBuildErrorResourceNotFoundException,
    ],
  }) as const;

const updateFleetOperation = () =>
  ({
    name: "UpdateFleet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.UpdateFleet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateFleetInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateFleetInput,
    output: Schemas.UpdateFleetOutput,
    errors: [
      codeBuildErrorAccountLimitExceededException,
      codeBuildErrorInvalidInputException,
      codeBuildErrorResourceNotFoundException,
    ],
  }) as const;

const updateProjectOperation = () =>
  ({
    name: "UpdateProject",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.UpdateProject",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateProjectInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateProjectInput,
    output: Schemas.UpdateProjectOutput,
    errors: [
      codeBuildErrorInvalidInputException,
      codeBuildErrorResourceNotFoundException,
    ],
  }) as const;

const updateProjectVisibilityOperation = () =>
  ({
    name: "UpdateProjectVisibility",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.UpdateProjectVisibility",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateProjectVisibilityInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateProjectVisibilityInput,
    output: Schemas.UpdateProjectVisibilityOutput,
    errors: [
      codeBuildErrorInvalidInputException,
      codeBuildErrorResourceNotFoundException,
    ],
  }) as const;

const updateReportGroupOperation = () =>
  ({
    name: "UpdateReportGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.UpdateReportGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateReportGroupInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateReportGroupInput,
    output: Schemas.UpdateReportGroupOutput,
    errors: [
      codeBuildErrorInvalidInputException,
      codeBuildErrorResourceNotFoundException,
    ],
  }) as const;

const updateWebhookOperation = () =>
  ({
    name: "UpdateWebhook",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeBuild_20161006.UpdateWebhook",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateWebhookInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateWebhookInput,
    output: Schemas.UpdateWebhookOutput,
    errors: [
      codeBuildErrorInvalidInputException,
      codeBuildErrorOAuthProviderException,
      codeBuildErrorResourceNotFoundException,
    ],
  }) as const;

/** Deletes one or more builds. */
export const makeBatchDeleteBuilds = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(batchDeleteBuildsOperation()),
  );

/** Retrieves information about one or more batch builds. */
export const makeBatchGetBuildBatches = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(batchGetBuildBatchesOperation()),
  );

/** Gets information about one or more builds. */
export const makeBatchGetBuilds = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(batchGetBuildsOperation()),
  );

/** Gets information about the command executions. */
export const makeBatchGetCommandExecutions = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(batchGetCommandExecutionsOperation()),
  );

/** Gets information about one or more compute fleets. */
export const makeBatchGetFleets = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(batchGetFleetsOperation()),
  );

/** Gets information about one or more build projects. */
export const makeBatchGetProjects = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(batchGetProjectsOperation()),
  );

/** Returns an array of report groups. */
export const makeBatchGetReportGroups = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(batchGetReportGroupsOperation()),
  );

/** Returns an array of reports. */
export const makeBatchGetReports = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(batchGetReportsOperation()),
  );

/** Gets information about the sandbox status. */
export const makeBatchGetSandboxes = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(batchGetSandboxesOperation()),
  );

/** Creates a compute fleet. */
export const makeCreateFleet = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(createFleetOperation()),
  );

/** Creates a build project. */
export const makeCreateProject = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(createProjectOperation()),
  );

/** Creates a report group. A report group contains a collection of reports. */
export const makeCreateReportGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(createReportGroupOperation()),
  );

/** For an existing CodeBuild build project that has its source code stored in a GitHub or Bitbucket repository, enables CodeBuild to start rebuilding the source code every time a code change is pushed to the repository. */
export const makeCreateWebhook = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(createWebhookOperation()),
  );

/** Deletes a batch build. */
export const makeDeleteBuildBatch = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(deleteBuildBatchOperation()),
  );

/** Deletes a compute fleet. When you delete a compute fleet, its builds are not deleted. Success means AWS accepted the request. */
export const makeDeleteFleet = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(deleteFleetOperation()),
  );

/** Deletes a build project. When you delete a project, its builds are not deleted. Success means AWS accepted the request. */
export const makeDeleteProject = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(deleteProjectOperation()),
  );

/** Deletes a report. Success means AWS accepted the request. */
export const makeDeleteReport = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(deleteReportOperation()),
  );

/** Deletes a report group. Before you delete a report group, you must delete its reports. Success means AWS accepted the request. */
export const makeDeleteReportGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(deleteReportGroupOperation()),
  );

/** Deletes a resource policy that is identified by its resource ARN. Success means AWS accepted the request. */
export const makeDeleteResourcePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(deleteResourcePolicyOperation()),
  );

/** Deletes a set of GitHub, GitHub Enterprise, or Bitbucket source credentials. */
export const makeDeleteSourceCredentials = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(deleteSourceCredentialsOperation()),
  );

/** For an existing CodeBuild build project that has its source code stored in a GitHub or Bitbucket repository, stops CodeBuild from rebuilding the source code every time a code change is pushed to the repository. Success means AWS accepted the request. */
export const makeDeleteWebhook = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(deleteWebhookOperation()),
  );

/** Retrieves one or more code coverage reports. This call returns one page. Use describeCodeCoveragesPages to read subsequent pages. */
export const makeDescribeCodeCoverages = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(describeCodeCoveragesOperation()),
  );

/** Returns a list of details about test cases for a report. This call returns one page. Use describeTestCasesPages to read subsequent pages. */
export const makeDescribeTestCases = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(describeTestCasesOperation()),
  );

/** Analyzes and accumulates test report values for the specified test reports. */
export const makeGetReportGroupTrend = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(getReportGroupTrendOperation()),
  );

/** Gets a resource policy that is identified by its resource ARN. */
export const makeGetResourcePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(getResourcePolicyOperation()),
  );

/** Imports the source repository credentials for an CodeBuild project that has its source code stored in a GitHub, GitHub Enterprise, GitLab, GitLab Self Managed, or Bitbucket repository. */
export const makeImportSourceCredentials = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(importSourceCredentialsOperation()),
  );

/** Resets the cache for a project. Success means AWS accepted the request. */
export const makeInvalidateProjectCache = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(invalidateProjectCacheOperation()),
  );

/** Retrieves the identifiers of your build batches in the current region. This call returns one page. Use listBuildBatchesPages to read subsequent pages. */
export const makeListBuildBatches = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(listBuildBatchesOperation()),
  );

/** Retrieves the identifiers of the build batches for a specific project. This call returns one page. Use listBuildBatchesForProjectPages to read subsequent pages. */
export const makeListBuildBatchesForProject = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(listBuildBatchesForProjectOperation()),
  );

/** Gets a list of build IDs, with each build ID representing a single build. This call returns one page. Use listBuildsPages to read subsequent pages. */
export const makeListBuilds = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(listBuildsOperation()),
  );

/** Gets a list of build identifiers for the specified build project, with each build identifier representing a single build. This call returns one page. Use listBuildsForProjectPages to read subsequent pages. */
export const makeListBuildsForProject = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(listBuildsForProjectOperation()),
  );

/** Gets a list of command executions for a sandbox. This call returns one page. Use listCommandExecutionsForSandboxPages to read subsequent pages. */
export const makeListCommandExecutionsForSandbox = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(
      listCommandExecutionsForSandboxOperation(),
    ),
  );

/** Gets information about Docker images that are managed by CodeBuild. */
export const makeListCuratedEnvironmentImages = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(
      listCuratedEnvironmentImagesOperation(),
    ),
  );

/** Gets a list of compute fleet names with each compute fleet name representing a single compute fleet. This call returns one page. Use listFleetsPages to read subsequent pages. */
export const makeListFleets = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(listFleetsOperation()),
  );

/** Gets a list of build project names, with each build project name representing a single build project. This call returns one page. Use listProjectsPages to read subsequent pages. */
export const makeListProjects = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(listProjectsOperation()),
  );

/** Gets a list ARNs for the report groups in the current Amazon Web Services account. This call returns one page. Use listReportGroupsPages to read subsequent pages. */
export const makeListReportGroups = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(listReportGroupsOperation()),
  );

/** Returns a list of ARNs for the reports in the current Amazon Web Services account. This call returns one page. Use listReportsPages to read subsequent pages. */
export const makeListReports = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(listReportsOperation()),
  );

/** Returns a list of ARNs for the reports that belong to a ReportGroup. This call returns one page. Use listReportsForReportGroupPages to read subsequent pages. */
export const makeListReportsForReportGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(listReportsForReportGroupOperation()),
  );

/** Gets a list of sandboxes. This call returns one page. Use listSandboxesPages to read subsequent pages. */
export const makeListSandboxes = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(listSandboxesOperation()),
  );

/** Gets a list of sandboxes for a given project. This call returns one page. Use listSandboxesForProjectPages to read subsequent pages. */
export const makeListSandboxesForProject = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(listSandboxesForProjectOperation()),
  );

/** Gets a list of projects that are shared with other Amazon Web Services accounts or users. This call returns one page. Use listSharedProjectsPages to read subsequent pages. */
export const makeListSharedProjects = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(listSharedProjectsOperation()),
  );

/** Gets a list of report groups that are shared with other Amazon Web Services accounts or users. This call returns one page. Use listSharedReportGroupsPages to read subsequent pages. */
export const makeListSharedReportGroups = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(listSharedReportGroupsOperation()),
  );

/** Returns a list of SourceCredentialsInfo objects. */
export const makeListSourceCredentials = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(listSourceCredentialsOperation()),
  );

/** Stores a resource policy for the ARN of a Project or ReportGroup object. */
export const makePutResourcePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(putResourcePolicyOperation()),
  );

/** Restarts a build. */
export const makeRetryBuild = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(retryBuildOperation()),
  );

/** Restarts a failed batch build. Only batch builds that have failed can be retried. */
export const makeRetryBuildBatch = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(retryBuildBatchOperation()),
  );

/** Starts running a build with the settings defined in the project. These setting include: how to run a build, where to get the source code, which build environment to use, which build commands to run, and where to store the build output. */
export const makeStartBuild = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(startBuildOperation()),
  );

/** Starts a batch build for a project. */
export const makeStartBuildBatch = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(startBuildBatchOperation()),
  );

/** Starts a command execution. */
export const makeStartCommandExecution = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(startCommandExecutionOperation()),
  );

/** Starts a sandbox. */
export const makeStartSandbox = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(startSandboxOperation()),
  );

/** Starts a sandbox connection. */
export const makeStartSandboxConnection = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(startSandboxConnectionOperation()),
  );

/** Attempts to stop running a build. */
export const makeStopBuild = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(stopBuildOperation()),
  );

/** Stops a running batch build. */
export const makeStopBuildBatch = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(stopBuildBatchOperation()),
  );

/** Stops a sandbox. */
export const makeStopSandbox = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(stopSandboxOperation()),
  );

/** Updates a compute fleet. */
export const makeUpdateFleet = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(updateFleetOperation()),
  );

/** Changes the settings of a build project. */
export const makeUpdateProject = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(updateProjectOperation()),
  );

/** Changes the public visibility for a project. The project's build results, logs, and artifacts are available to the general public. For more information, see Public build projects in the CodeBuild User Guide. */
export const makeUpdateProjectVisibility = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(updateProjectVisibilityOperation()),
  );

/** Updates a report group. */
export const makeUpdateReportGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(updateReportGroupOperation()),
  );

/** Updates the webhook associated with an CodeBuild build project. */
export const makeUpdateWebhook = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeBuildService)(updateWebhookOperation()),
  );

/** The makeCodeBuildClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCodeBuildClient = /* @__PURE__ */ FxEffect.map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(codeBuildService);
    const bindOperationPages = aws.bindOperationPages(codeBuildService);
    const describeCodeCoveragesOperationDefinition =
      describeCodeCoveragesOperation();
    const describeTestCasesOperationDefinition = describeTestCasesOperation();
    const listBuildBatchesOperationDefinition = listBuildBatchesOperation();
    const listBuildBatchesForProjectOperationDefinition =
      listBuildBatchesForProjectOperation();
    const listBuildsOperationDefinition = listBuildsOperation();
    const listBuildsForProjectOperationDefinition =
      listBuildsForProjectOperation();
    const listCommandExecutionsForSandboxOperationDefinition =
      listCommandExecutionsForSandboxOperation();
    const listFleetsOperationDefinition = listFleetsOperation();
    const listProjectsOperationDefinition = listProjectsOperation();
    const listReportGroupsOperationDefinition = listReportGroupsOperation();
    const listReportsOperationDefinition = listReportsOperation();
    const listReportsForReportGroupOperationDefinition =
      listReportsForReportGroupOperation();
    const listSandboxesOperationDefinition = listSandboxesOperation();
    const listSandboxesForProjectOperationDefinition =
      listSandboxesForProjectOperation();
    const listSharedProjectsOperationDefinition = listSharedProjectsOperation();
    const listSharedReportGroupsOperationDefinition =
      listSharedReportGroupsOperation();
    return {
      /** Deletes one or more builds. */
      batchDeleteBuilds: bindOperation(batchDeleteBuildsOperation()),
      /** Retrieves information about one or more batch builds. */
      batchGetBuildBatches: bindOperation(batchGetBuildBatchesOperation()),
      /** Gets information about one or more builds. */
      batchGetBuilds: bindOperation(batchGetBuildsOperation()),
      /** Gets information about the command executions. */
      batchGetCommandExecutions: bindOperation(
        batchGetCommandExecutionsOperation(),
      ),
      /** Gets information about one or more compute fleets. */
      batchGetFleets: bindOperation(batchGetFleetsOperation()),
      /** Gets information about one or more build projects. */
      batchGetProjects: bindOperation(batchGetProjectsOperation()),
      /** Returns an array of report groups. */
      batchGetReportGroups: bindOperation(batchGetReportGroupsOperation()),
      /** Returns an array of reports. */
      batchGetReports: bindOperation(batchGetReportsOperation()),
      /** Gets information about the sandbox status. */
      batchGetSandboxes: bindOperation(batchGetSandboxesOperation()),
      /** Creates a compute fleet. */
      createFleet: bindOperation(createFleetOperation()),
      /** Creates a build project. */
      createProject: bindOperation(createProjectOperation()),
      /** Creates a report group. A report group contains a collection of reports. */
      createReportGroup: bindOperation(createReportGroupOperation()),
      /** For an existing CodeBuild build project that has its source code stored in a GitHub or Bitbucket repository, enables CodeBuild to start rebuilding the source code every time a code change is pushed to the repository. */
      createWebhook: bindOperation(createWebhookOperation()),
      /** Deletes a batch build. */
      deleteBuildBatch: bindOperation(deleteBuildBatchOperation()),
      /** Deletes a compute fleet. When you delete a compute fleet, its builds are not deleted. Success means AWS accepted the request. */
      deleteFleet: bindOperation(deleteFleetOperation()),
      /** Deletes a build project. When you delete a project, its builds are not deleted. Success means AWS accepted the request. */
      deleteProject: bindOperation(deleteProjectOperation()),
      /** Deletes a report. Success means AWS accepted the request. */
      deleteReport: bindOperation(deleteReportOperation()),
      /** Deletes a report group. Before you delete a report group, you must delete its reports. Success means AWS accepted the request. */
      deleteReportGroup: bindOperation(deleteReportGroupOperation()),
      /** Deletes a resource policy that is identified by its resource ARN. Success means AWS accepted the request. */
      deleteResourcePolicy: bindOperation(deleteResourcePolicyOperation()),
      /** Deletes a set of GitHub, GitHub Enterprise, or Bitbucket source credentials. */
      deleteSourceCredentials: bindOperation(
        deleteSourceCredentialsOperation(),
      ),
      /** For an existing CodeBuild build project that has its source code stored in a GitHub or Bitbucket repository, stops CodeBuild from rebuilding the source code every time a code change is pushed to the repository. Success means AWS accepted the request. */
      deleteWebhook: bindOperation(deleteWebhookOperation()),
      /** Retrieves one or more code coverage reports. This call returns one page. Use describeCodeCoveragesPages to read subsequent pages. */
      describeCodeCoverages: bindOperation(
        describeCodeCoveragesOperationDefinition,
      ),
      /** Returns a list of details about test cases for a report. This call returns one page. Use describeTestCasesPages to read subsequent pages. */
      describeTestCases: bindOperation(describeTestCasesOperationDefinition),
      /** Analyzes and accumulates test report values for the specified test reports. */
      getReportGroupTrend: bindOperation(getReportGroupTrendOperation()),
      /** Gets a resource policy that is identified by its resource ARN. */
      getResourcePolicy: bindOperation(getResourcePolicyOperation()),
      /** Imports the source repository credentials for an CodeBuild project that has its source code stored in a GitHub, GitHub Enterprise, GitLab, GitLab Self Managed, or Bitbucket repository. */
      importSourceCredentials: bindOperation(
        importSourceCredentialsOperation(),
      ),
      /** Resets the cache for a project. Success means AWS accepted the request. */
      invalidateProjectCache: bindOperation(invalidateProjectCacheOperation()),
      /** Retrieves the identifiers of your build batches in the current region. This call returns one page. Use listBuildBatchesPages to read subsequent pages. */
      listBuildBatches: bindOperation(listBuildBatchesOperationDefinition),
      /** Retrieves the identifiers of the build batches for a specific project. This call returns one page. Use listBuildBatchesForProjectPages to read subsequent pages. */
      listBuildBatchesForProject: bindOperation(
        listBuildBatchesForProjectOperationDefinition,
      ),
      /** Gets a list of build IDs, with each build ID representing a single build. This call returns one page. Use listBuildsPages to read subsequent pages. */
      listBuilds: bindOperation(listBuildsOperationDefinition),
      /** Gets a list of build identifiers for the specified build project, with each build identifier representing a single build. This call returns one page. Use listBuildsForProjectPages to read subsequent pages. */
      listBuildsForProject: bindOperation(
        listBuildsForProjectOperationDefinition,
      ),
      /** Gets a list of command executions for a sandbox. This call returns one page. Use listCommandExecutionsForSandboxPages to read subsequent pages. */
      listCommandExecutionsForSandbox: bindOperation(
        listCommandExecutionsForSandboxOperationDefinition,
      ),
      /** Gets information about Docker images that are managed by CodeBuild. */
      listCuratedEnvironmentImages: bindOperation(
        listCuratedEnvironmentImagesOperation(),
      ),
      /** Gets a list of compute fleet names with each compute fleet name representing a single compute fleet. This call returns one page. Use listFleetsPages to read subsequent pages. */
      listFleets: bindOperation(listFleetsOperationDefinition),
      /** Gets a list of build project names, with each build project name representing a single build project. This call returns one page. Use listProjectsPages to read subsequent pages. */
      listProjects: bindOperation(listProjectsOperationDefinition),
      /** Gets a list ARNs for the report groups in the current Amazon Web Services account. This call returns one page. Use listReportGroupsPages to read subsequent pages. */
      listReportGroups: bindOperation(listReportGroupsOperationDefinition),
      /** Returns a list of ARNs for the reports in the current Amazon Web Services account. This call returns one page. Use listReportsPages to read subsequent pages. */
      listReports: bindOperation(listReportsOperationDefinition),
      /** Returns a list of ARNs for the reports that belong to a ReportGroup. This call returns one page. Use listReportsForReportGroupPages to read subsequent pages. */
      listReportsForReportGroup: bindOperation(
        listReportsForReportGroupOperationDefinition,
      ),
      /** Gets a list of sandboxes. This call returns one page. Use listSandboxesPages to read subsequent pages. */
      listSandboxes: bindOperation(listSandboxesOperationDefinition),
      /** Gets a list of sandboxes for a given project. This call returns one page. Use listSandboxesForProjectPages to read subsequent pages. */
      listSandboxesForProject: bindOperation(
        listSandboxesForProjectOperationDefinition,
      ),
      /** Gets a list of projects that are shared with other Amazon Web Services accounts or users. This call returns one page. Use listSharedProjectsPages to read subsequent pages. */
      listSharedProjects: bindOperation(listSharedProjectsOperationDefinition),
      /** Gets a list of report groups that are shared with other Amazon Web Services accounts or users. This call returns one page. Use listSharedReportGroupsPages to read subsequent pages. */
      listSharedReportGroups: bindOperation(
        listSharedReportGroupsOperationDefinition,
      ),
      /** Returns a list of SourceCredentialsInfo objects. */
      listSourceCredentials: bindOperation(listSourceCredentialsOperation()),
      /** Stores a resource policy for the ARN of a Project or ReportGroup object. */
      putResourcePolicy: bindOperation(putResourcePolicyOperation()),
      /** Restarts a build. */
      retryBuild: bindOperation(retryBuildOperation()),
      /** Restarts a failed batch build. Only batch builds that have failed can be retried. */
      retryBuildBatch: bindOperation(retryBuildBatchOperation()),
      /** Starts running a build with the settings defined in the project. These setting include: how to run a build, where to get the source code, which build environment to use, which build commands to run, and where to store the build output. */
      startBuild: bindOperation(startBuildOperation()),
      /** Starts a batch build for a project. */
      startBuildBatch: bindOperation(startBuildBatchOperation()),
      /** Starts a command execution. */
      startCommandExecution: bindOperation(startCommandExecutionOperation()),
      /** Starts a sandbox. */
      startSandbox: bindOperation(startSandboxOperation()),
      /** Starts a sandbox connection. */
      startSandboxConnection: bindOperation(startSandboxConnectionOperation()),
      /** Attempts to stop running a build. */
      stopBuild: bindOperation(stopBuildOperation()),
      /** Stops a running batch build. */
      stopBuildBatch: bindOperation(stopBuildBatchOperation()),
      /** Stops a sandbox. */
      stopSandbox: bindOperation(stopSandboxOperation()),
      /** Updates a compute fleet. */
      updateFleet: bindOperation(updateFleetOperation()),
      /** Changes the settings of a build project. */
      updateProject: bindOperation(updateProjectOperation()),
      /** Changes the public visibility for a project. The project's build results, logs, and artifacts are available to the general public. For more information, see Public build projects in the CodeBuild User Guide. */
      updateProjectVisibility: bindOperation(
        updateProjectVisibilityOperation(),
      ),
      /** Updates a report group. */
      updateReportGroup: bindOperation(updateReportGroupOperation()),
      /** Updates the webhook associated with an CodeBuild build project. */
      updateWebhook: bindOperation(updateWebhookOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeCodeCoveragesPages: bindOperationPages(
        describeCodeCoveragesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeTestCasesPages: bindOperationPages(
        describeTestCasesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBuildBatchesPages: bindOperationPages(
        listBuildBatchesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBuildBatchesForProjectPages: bindOperationPages(
        listBuildBatchesForProjectOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBuildsPages: bindOperationPages(listBuildsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBuildsForProjectPages: bindOperationPages(
        listBuildsForProjectOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCommandExecutionsForSandboxPages: bindOperationPages(
        listCommandExecutionsForSandboxOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFleetsPages: bindOperationPages(listFleetsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listProjectsPages: bindOperationPages(listProjectsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listReportGroupsPages: bindOperationPages(
        listReportGroupsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listReportsPages: bindOperationPages(listReportsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listReportsForReportGroupPages: bindOperationPages(
        listReportsForReportGroupOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSandboxesPages: bindOperationPages(listSandboxesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSandboxesForProjectPages: bindOperationPages(
        listSandboxesForProjectOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSharedProjectsPages: bindOperationPages(
        listSharedProjectsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSharedReportGroupsPages: bindOperationPages(
        listSharedReportGroupsOperationDefinition,
      ),
    };
  },
);
