import { AwsClient } from "@nomoss/aws";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws/http-operation";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import { HttpApiSchema } from "effect/http-api";
import {
  AccountLimitExceededException,
  AccountSuspendedException,
  BatchDeleteBuildsInput,
  BatchDeleteBuildsOutput,
  BatchGetBuildBatchesInput,
  BatchGetBuildBatchesOutput,
  BatchGetBuildsInput,
  BatchGetBuildsOutput,
  BatchGetCommandExecutionsInput,
  BatchGetCommandExecutionsOutput,
  BatchGetFleetsInput,
  BatchGetFleetsOutput,
  BatchGetProjectsInput,
  BatchGetProjectsOutput,
  BatchGetReportGroupsInput,
  BatchGetReportGroupsOutput,
  BatchGetReportsInput,
  BatchGetReportsOutput,
  BatchGetSandboxesInput,
  BatchGetSandboxesOutput,
  CreateFleetInput,
  CreateFleetOutput,
  CreateProjectInput,
  CreateProjectOutput,
  CreateReportGroupInput,
  CreateReportGroupOutput,
  CreateWebhookInput,
  CreateWebhookOutput,
  DeleteBuildBatchInput,
  DeleteBuildBatchOutput,
  DeleteFleetInput,
  DeleteProjectInput,
  DeleteReportGroupInput,
  DeleteReportInput,
  DeleteResourcePolicyInput,
  DeleteSourceCredentialsInput,
  DeleteSourceCredentialsOutput,
  DeleteWebhookInput,
  DescribeCodeCoveragesInput,
  DescribeCodeCoveragesOutput,
  DescribeTestCasesInput,
  DescribeTestCasesOutput,
  GetReportGroupTrendInput,
  GetReportGroupTrendOutput,
  GetResourcePolicyInput,
  GetResourcePolicyOutput,
  ImportSourceCredentialsInput,
  ImportSourceCredentialsOutput,
  InvalidateProjectCacheInput,
  InvalidInputException,
  ListBuildBatchesForProjectInput,
  ListBuildBatchesForProjectOutput,
  ListBuildBatchesInput,
  ListBuildBatchesOutput,
  ListBuildsForProjectInput,
  ListBuildsForProjectOutput,
  ListBuildsInput,
  ListBuildsOutput,
  ListCommandExecutionsForSandboxInput,
  ListCommandExecutionsForSandboxOutput,
  ListCuratedEnvironmentImagesInput,
  ListCuratedEnvironmentImagesOutput,
  ListFleetsInput,
  ListFleetsOutput,
  ListProjectsInput,
  ListProjectsOutput,
  ListReportGroupsInput,
  ListReportGroupsOutput,
  ListReportsForReportGroupInput,
  ListReportsForReportGroupOutput,
  ListReportsInput,
  ListReportsOutput,
  ListSandboxesForProjectInput,
  ListSandboxesForProjectOutput,
  ListSandboxesInput,
  ListSandboxesOutput,
  ListSharedProjectsInput,
  ListSharedProjectsOutput,
  ListSharedReportGroupsInput,
  ListSharedReportGroupsOutput,
  ListSourceCredentialsInput,
  ListSourceCredentialsOutput,
  OAuthProviderException,
  PutResourcePolicyInput,
  PutResourcePolicyOutput,
  ResourceAlreadyExistsException,
  ResourceNotFoundException,
  RetryBuildBatchInput,
  RetryBuildBatchOutput,
  RetryBuildInput,
  RetryBuildOutput,
  StartBuildBatchInput,
  StartBuildBatchOutput,
  StartBuildInput,
  StartBuildOutput,
  StartCommandExecutionInput,
  StartCommandExecutionOutput,
  StartSandboxConnectionInput,
  StartSandboxConnectionOutput,
  StartSandboxInput,
  StartSandboxOutput,
  StopBuildBatchInput,
  StopBuildBatchOutput,
  StopBuildInput,
  StopBuildOutput,
  StopSandboxInput,
  StopSandboxOutput,
  UpdateFleetInput,
  UpdateFleetOutput,
  UpdateProjectInput,
  UpdateProjectOutput,
  UpdateProjectVisibilityInput,
  UpdateProjectVisibilityOutput,
  UpdateReportGroupInput,
  UpdateReportGroupOutput,
  UpdateWebhookInput,
  UpdateWebhookOutput,
} from "./schemas.js";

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

const codeBuildErrors = {
  InvalidInputException: {
    name: "InvalidInputException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidInputException,
  },
  AccountLimitExceededException: {
    name: "AccountLimitExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: AccountLimitExceededException,
  },
  ResourceAlreadyExistsException: {
    name: "ResourceAlreadyExistsException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ResourceAlreadyExistsException,
  },
  OAuthProviderException: {
    name: "OAuthProviderException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: OAuthProviderException,
  },
  ResourceNotFoundException: {
    name: "ResourceNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ResourceNotFoundException,
  },
  AccountSuspendedException: {
    name: "AccountSuspendedException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: AccountSuspendedException,
  },
};

const batchDeleteBuildsOperation = {
  name: "BatchDeleteBuilds",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.BatchDeleteBuilds",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: BatchDeleteBuildsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: BatchDeleteBuildsInput,
  output: BatchDeleteBuildsOutput,
  errors: [codeBuildErrors.InvalidInputException],
} as const;

const batchGetBuildBatchesOperation = {
  name: "BatchGetBuildBatches",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.BatchGetBuildBatches",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: BatchGetBuildBatchesInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: BatchGetBuildBatchesInput,
  output: BatchGetBuildBatchesOutput,
  errors: [codeBuildErrors.InvalidInputException],
} as const;

const batchGetBuildsOperation = {
  name: "BatchGetBuilds",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.BatchGetBuilds",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: BatchGetBuildsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: BatchGetBuildsInput,
  output: BatchGetBuildsOutput,
  errors: [codeBuildErrors.InvalidInputException],
} as const;

const batchGetCommandExecutionsOperation = {
  name: "BatchGetCommandExecutions",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.BatchGetCommandExecutions",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: BatchGetCommandExecutionsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: BatchGetCommandExecutionsInput,
  output: BatchGetCommandExecutionsOutput,
  errors: [codeBuildErrors.InvalidInputException],
} as const;

const batchGetFleetsOperation = {
  name: "BatchGetFleets",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.BatchGetFleets",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: BatchGetFleetsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: BatchGetFleetsInput,
  output: BatchGetFleetsOutput,
  errors: [codeBuildErrors.InvalidInputException],
} as const;

const batchGetProjectsOperation = {
  name: "BatchGetProjects",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.BatchGetProjects",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: BatchGetProjectsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: BatchGetProjectsInput,
  output: BatchGetProjectsOutput,
  errors: [codeBuildErrors.InvalidInputException],
} as const;

const batchGetReportGroupsOperation = {
  name: "BatchGetReportGroups",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.BatchGetReportGroups",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: BatchGetReportGroupsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: BatchGetReportGroupsInput,
  output: BatchGetReportGroupsOutput,
  errors: [codeBuildErrors.InvalidInputException],
} as const;

const batchGetReportsOperation = {
  name: "BatchGetReports",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.BatchGetReports",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: BatchGetReportsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: BatchGetReportsInput,
  output: BatchGetReportsOutput,
  errors: [codeBuildErrors.InvalidInputException],
} as const;

const batchGetSandboxesOperation = {
  name: "BatchGetSandboxes",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.BatchGetSandboxes",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: BatchGetSandboxesInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: BatchGetSandboxesInput,
  output: BatchGetSandboxesOutput,
  errors: [codeBuildErrors.InvalidInputException],
} as const;

const createFleetOperation = {
  name: "CreateFleet",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.CreateFleet",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateFleetInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateFleetInput,
  output: CreateFleetOutput,
  errors: [
    codeBuildErrors.AccountLimitExceededException,
    codeBuildErrors.InvalidInputException,
    codeBuildErrors.ResourceAlreadyExistsException,
  ],
} as const;

const createProjectOperation = {
  name: "CreateProject",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.CreateProject",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateProjectInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateProjectInput,
  output: CreateProjectOutput,
  errors: [
    codeBuildErrors.AccountLimitExceededException,
    codeBuildErrors.InvalidInputException,
    codeBuildErrors.ResourceAlreadyExistsException,
  ],
} as const;

const createReportGroupOperation = {
  name: "CreateReportGroup",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.CreateReportGroup",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateReportGroupInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateReportGroupInput,
  output: CreateReportGroupOutput,
  errors: [
    codeBuildErrors.AccountLimitExceededException,
    codeBuildErrors.InvalidInputException,
    codeBuildErrors.ResourceAlreadyExistsException,
  ],
} as const;

const createWebhookOperation = {
  name: "CreateWebhook",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.CreateWebhook",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateWebhookInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateWebhookInput,
  output: CreateWebhookOutput,
  errors: [
    codeBuildErrors.InvalidInputException,
    codeBuildErrors.OAuthProviderException,
    codeBuildErrors.ResourceAlreadyExistsException,
    codeBuildErrors.ResourceNotFoundException,
  ],
} as const;

const deleteBuildBatchOperation = {
  name: "DeleteBuildBatch",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.DeleteBuildBatch",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteBuildBatchInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteBuildBatchInput,
  output: DeleteBuildBatchOutput,
  errors: [codeBuildErrors.InvalidInputException],
} as const;

const deleteFleetOperation = {
  name: "DeleteFleet",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.DeleteFleet",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteFleetInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteFleetInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [codeBuildErrors.InvalidInputException],
} as const;

const deleteProjectOperation = {
  name: "DeleteProject",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.DeleteProject",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteProjectInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteProjectInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [codeBuildErrors.InvalidInputException],
} as const;

const deleteReportOperation = {
  name: "DeleteReport",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.DeleteReport",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteReportInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteReportInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [codeBuildErrors.InvalidInputException],
} as const;

const deleteReportGroupOperation = {
  name: "DeleteReportGroup",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.DeleteReportGroup",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteReportGroupInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteReportGroupInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [codeBuildErrors.InvalidInputException],
} as const;

const deleteResourcePolicyOperation = {
  name: "DeleteResourcePolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.DeleteResourcePolicy",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteResourcePolicyInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteResourcePolicyInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [codeBuildErrors.InvalidInputException],
} as const;

const deleteSourceCredentialsOperation = {
  name: "DeleteSourceCredentials",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.DeleteSourceCredentials",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteSourceCredentialsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteSourceCredentialsInput,
  output: DeleteSourceCredentialsOutput,
  errors: [
    codeBuildErrors.InvalidInputException,
    codeBuildErrors.ResourceNotFoundException,
  ],
} as const;

const deleteWebhookOperation = {
  name: "DeleteWebhook",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.DeleteWebhook",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteWebhookInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteWebhookInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    codeBuildErrors.InvalidInputException,
    codeBuildErrors.OAuthProviderException,
    codeBuildErrors.ResourceNotFoundException,
  ],
} as const;

const describeCodeCoveragesOperation = {
  name: "DescribeCodeCoverages",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.DescribeCodeCoverages",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "codeCoverages",
    pageSize: "maxResults",
  },
  requestFields: {
    payload: DescribeCodeCoveragesInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeCodeCoveragesInput,
  output: DescribeCodeCoveragesOutput,
  errors: [codeBuildErrors.InvalidInputException],
} as const;

const describeTestCasesOperation = {
  name: "DescribeTestCases",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.DescribeTestCases",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "testCases",
    pageSize: "maxResults",
  },
  requestFields: {
    payload: DescribeTestCasesInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeTestCasesInput,
  output: DescribeTestCasesOutput,
  errors: [
    codeBuildErrors.InvalidInputException,
    codeBuildErrors.ResourceNotFoundException,
  ],
} as const;

const getReportGroupTrendOperation = {
  name: "GetReportGroupTrend",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.GetReportGroupTrend",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetReportGroupTrendInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetReportGroupTrendInput,
  output: GetReportGroupTrendOutput,
  errors: [
    codeBuildErrors.InvalidInputException,
    codeBuildErrors.ResourceNotFoundException,
  ],
} as const;

const getResourcePolicyOperation = {
  name: "GetResourcePolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.GetResourcePolicy",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetResourcePolicyInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetResourcePolicyInput,
  output: GetResourcePolicyOutput,
  errors: [
    codeBuildErrors.InvalidInputException,
    codeBuildErrors.ResourceNotFoundException,
  ],
} as const;

const importSourceCredentialsOperation = {
  name: "ImportSourceCredentials",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.ImportSourceCredentials",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ImportSourceCredentialsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ImportSourceCredentialsInput,
  output: ImportSourceCredentialsOutput,
  errors: [
    codeBuildErrors.AccountLimitExceededException,
    codeBuildErrors.InvalidInputException,
    codeBuildErrors.ResourceAlreadyExistsException,
  ],
} as const;

const invalidateProjectCacheOperation = {
  name: "InvalidateProjectCache",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.InvalidateProjectCache",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: InvalidateProjectCacheInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: InvalidateProjectCacheInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    codeBuildErrors.InvalidInputException,
    codeBuildErrors.ResourceNotFoundException,
  ],
} as const;

const listBuildBatchesOperation = {
  name: "ListBuildBatches",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.ListBuildBatches",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "ids",
    pageSize: "maxResults",
  },
  requestFields: {
    payload: ListBuildBatchesInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListBuildBatchesInput,
  output: ListBuildBatchesOutput,
  errors: [codeBuildErrors.InvalidInputException],
} as const;

const listBuildBatchesForProjectOperation = {
  name: "ListBuildBatchesForProject",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.ListBuildBatchesForProject",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "ids",
    pageSize: "maxResults",
  },
  requestFields: {
    payload: ListBuildBatchesForProjectInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListBuildBatchesForProjectInput,
  output: ListBuildBatchesForProjectOutput,
  errors: [
    codeBuildErrors.InvalidInputException,
    codeBuildErrors.ResourceNotFoundException,
  ],
} as const;

const listBuildsOperation = {
  name: "ListBuilds",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.ListBuilds",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "ids",
  },
  requestFields: {
    payload: ListBuildsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListBuildsInput,
  output: ListBuildsOutput,
  errors: [codeBuildErrors.InvalidInputException],
} as const;

const listBuildsForProjectOperation = {
  name: "ListBuildsForProject",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.ListBuildsForProject",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "ids",
  },
  requestFields: {
    payload: ListBuildsForProjectInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListBuildsForProjectInput,
  output: ListBuildsForProjectOutput,
  errors: [
    codeBuildErrors.InvalidInputException,
    codeBuildErrors.ResourceNotFoundException,
  ],
} as const;

const listCommandExecutionsForSandboxOperation = {
  name: "ListCommandExecutionsForSandbox",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.ListCommandExecutionsForSandbox",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "commandExecutions",
    pageSize: "maxResults",
  },
  requestFields: {
    payload: ListCommandExecutionsForSandboxInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListCommandExecutionsForSandboxInput,
  output: ListCommandExecutionsForSandboxOutput,
  errors: [
    codeBuildErrors.InvalidInputException,
    codeBuildErrors.ResourceNotFoundException,
  ],
} as const;

const listCuratedEnvironmentImagesOperation = {
  name: "ListCuratedEnvironmentImages",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.ListCuratedEnvironmentImages",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ListCuratedEnvironmentImagesInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListCuratedEnvironmentImagesInput,
  output: ListCuratedEnvironmentImagesOutput,
  errors: [],
} as const;

const listFleetsOperation = {
  name: "ListFleets",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.ListFleets",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    pageSize: "maxResults",
  },
  requestFields: {
    payload: ListFleetsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListFleetsInput,
  output: ListFleetsOutput,
  errors: [codeBuildErrors.InvalidInputException],
} as const;

const listProjectsOperation = {
  name: "ListProjects",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.ListProjects",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "projects",
  },
  requestFields: {
    payload: ListProjectsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListProjectsInput,
  output: ListProjectsOutput,
  errors: [codeBuildErrors.InvalidInputException],
} as const;

const listReportGroupsOperation = {
  name: "ListReportGroups",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.ListReportGroups",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "reportGroups",
    pageSize: "maxResults",
  },
  requestFields: {
    payload: ListReportGroupsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListReportGroupsInput,
  output: ListReportGroupsOutput,
  errors: [codeBuildErrors.InvalidInputException],
} as const;

const listReportsOperation = {
  name: "ListReports",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.ListReports",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "reports",
    pageSize: "maxResults",
  },
  requestFields: {
    payload: ListReportsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListReportsInput,
  output: ListReportsOutput,
  errors: [codeBuildErrors.InvalidInputException],
} as const;

const listReportsForReportGroupOperation = {
  name: "ListReportsForReportGroup",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.ListReportsForReportGroup",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "reports",
    pageSize: "maxResults",
  },
  requestFields: {
    payload: ListReportsForReportGroupInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListReportsForReportGroupInput,
  output: ListReportsForReportGroupOutput,
  errors: [
    codeBuildErrors.InvalidInputException,
    codeBuildErrors.ResourceNotFoundException,
  ],
} as const;

const listSandboxesOperation = {
  name: "ListSandboxes",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.ListSandboxes",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "ids",
    pageSize: "maxResults",
  },
  requestFields: {
    payload: ListSandboxesInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListSandboxesInput,
  output: ListSandboxesOutput,
  errors: [codeBuildErrors.InvalidInputException],
} as const;

const listSandboxesForProjectOperation = {
  name: "ListSandboxesForProject",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.ListSandboxesForProject",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "ids",
    pageSize: "maxResults",
  },
  requestFields: {
    payload: ListSandboxesForProjectInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListSandboxesForProjectInput,
  output: ListSandboxesForProjectOutput,
  errors: [
    codeBuildErrors.InvalidInputException,
    codeBuildErrors.ResourceNotFoundException,
  ],
} as const;

const listSharedProjectsOperation = {
  name: "ListSharedProjects",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.ListSharedProjects",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "projects",
    pageSize: "maxResults",
  },
  requestFields: {
    payload: ListSharedProjectsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListSharedProjectsInput,
  output: ListSharedProjectsOutput,
  errors: [codeBuildErrors.InvalidInputException],
} as const;

const listSharedReportGroupsOperation = {
  name: "ListSharedReportGroups",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.ListSharedReportGroups",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "reportGroups",
    pageSize: "maxResults",
  },
  requestFields: {
    payload: ListSharedReportGroupsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListSharedReportGroupsInput,
  output: ListSharedReportGroupsOutput,
  errors: [codeBuildErrors.InvalidInputException],
} as const;

const listSourceCredentialsOperation = {
  name: "ListSourceCredentials",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.ListSourceCredentials",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ListSourceCredentialsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListSourceCredentialsInput,
  output: ListSourceCredentialsOutput,
  errors: [codeBuildErrors.InvalidInputException],
} as const;

const putResourcePolicyOperation = {
  name: "PutResourcePolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.PutResourcePolicy",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutResourcePolicyInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutResourcePolicyInput,
  output: PutResourcePolicyOutput,
  errors: [
    codeBuildErrors.InvalidInputException,
    codeBuildErrors.ResourceNotFoundException,
  ],
} as const;

const retryBuildOperation = {
  name: "RetryBuild",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.RetryBuild",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: RetryBuildInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: RetryBuildInput,
  output: RetryBuildOutput,
  errors: [
    codeBuildErrors.AccountLimitExceededException,
    codeBuildErrors.InvalidInputException,
    codeBuildErrors.ResourceNotFoundException,
  ],
} as const;

const retryBuildBatchOperation = {
  name: "RetryBuildBatch",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.RetryBuildBatch",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: RetryBuildBatchInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: RetryBuildBatchInput,
  output: RetryBuildBatchOutput,
  errors: [
    codeBuildErrors.InvalidInputException,
    codeBuildErrors.ResourceNotFoundException,
  ],
} as const;

const startBuildOperation = {
  name: "StartBuild",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.StartBuild",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: StartBuildInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: StartBuildInput,
  output: StartBuildOutput,
  errors: [
    codeBuildErrors.AccountLimitExceededException,
    codeBuildErrors.InvalidInputException,
    codeBuildErrors.ResourceNotFoundException,
  ],
} as const;

const startBuildBatchOperation = {
  name: "StartBuildBatch",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.StartBuildBatch",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: StartBuildBatchInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: StartBuildBatchInput,
  output: StartBuildBatchOutput,
  errors: [
    codeBuildErrors.InvalidInputException,
    codeBuildErrors.ResourceNotFoundException,
  ],
} as const;

const startCommandExecutionOperation = {
  name: "StartCommandExecution",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.StartCommandExecution",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: StartCommandExecutionInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: StartCommandExecutionInput,
  output: StartCommandExecutionOutput,
  errors: [
    codeBuildErrors.InvalidInputException,
    codeBuildErrors.ResourceNotFoundException,
  ],
} as const;

const startSandboxOperation = {
  name: "StartSandbox",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.StartSandbox",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: StartSandboxInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: StartSandboxInput,
  output: StartSandboxOutput,
  errors: [
    codeBuildErrors.AccountSuspendedException,
    codeBuildErrors.InvalidInputException,
    codeBuildErrors.ResourceNotFoundException,
  ],
} as const;

const startSandboxConnectionOperation = {
  name: "StartSandboxConnection",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.StartSandboxConnection",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: StartSandboxConnectionInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: StartSandboxConnectionInput,
  output: StartSandboxConnectionOutput,
  errors: [
    codeBuildErrors.InvalidInputException,
    codeBuildErrors.ResourceNotFoundException,
  ],
} as const;

const stopBuildOperation = {
  name: "StopBuild",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.StopBuild",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: StopBuildInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: StopBuildInput,
  output: StopBuildOutput,
  errors: [
    codeBuildErrors.InvalidInputException,
    codeBuildErrors.ResourceNotFoundException,
  ],
} as const;

const stopBuildBatchOperation = {
  name: "StopBuildBatch",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.StopBuildBatch",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: StopBuildBatchInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: StopBuildBatchInput,
  output: StopBuildBatchOutput,
  errors: [
    codeBuildErrors.InvalidInputException,
    codeBuildErrors.ResourceNotFoundException,
  ],
} as const;

const stopSandboxOperation = {
  name: "StopSandbox",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.StopSandbox",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: StopSandboxInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: StopSandboxInput,
  output: StopSandboxOutput,
  errors: [
    codeBuildErrors.InvalidInputException,
    codeBuildErrors.ResourceNotFoundException,
  ],
} as const;

const updateFleetOperation = {
  name: "UpdateFleet",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.UpdateFleet",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateFleetInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateFleetInput,
  output: UpdateFleetOutput,
  errors: [
    codeBuildErrors.AccountLimitExceededException,
    codeBuildErrors.InvalidInputException,
    codeBuildErrors.ResourceNotFoundException,
  ],
} as const;

const updateProjectOperation = {
  name: "UpdateProject",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.UpdateProject",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateProjectInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateProjectInput,
  output: UpdateProjectOutput,
  errors: [
    codeBuildErrors.InvalidInputException,
    codeBuildErrors.ResourceNotFoundException,
  ],
} as const;

const updateProjectVisibilityOperation = {
  name: "UpdateProjectVisibility",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.UpdateProjectVisibility",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateProjectVisibilityInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateProjectVisibilityInput,
  output: UpdateProjectVisibilityOutput,
  errors: [
    codeBuildErrors.InvalidInputException,
    codeBuildErrors.ResourceNotFoundException,
  ],
} as const;

const updateReportGroupOperation = {
  name: "UpdateReportGroup",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.UpdateReportGroup",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateReportGroupInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateReportGroupInput,
  output: UpdateReportGroupOutput,
  errors: [
    codeBuildErrors.InvalidInputException,
    codeBuildErrors.ResourceNotFoundException,
  ],
} as const;

const updateWebhookOperation = {
  name: "UpdateWebhook",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeBuild_20161006.UpdateWebhook",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateWebhookInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateWebhookInput,
  output: UpdateWebhookOutput,
  errors: [
    codeBuildErrors.InvalidInputException,
    codeBuildErrors.OAuthProviderException,
    codeBuildErrors.ResourceNotFoundException,
  ],
} as const;

/** The makeCodeBuildClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCodeBuildClient = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(codeBuildService);
  const bindOperationPages = aws.bindOperationPages(codeBuildService);
  return {
    /** Deletes one or more builds. */
    batchDeleteBuilds: bindOperation(batchDeleteBuildsOperation),
    /** Retrieves information about one or more batch builds. */
    batchGetBuildBatches: bindOperation(batchGetBuildBatchesOperation),
    /** Gets information about one or more builds. */
    batchGetBuilds: bindOperation(batchGetBuildsOperation),
    /** Gets information about the command executions. */
    batchGetCommandExecutions: bindOperation(
      batchGetCommandExecutionsOperation,
    ),
    /** Gets information about one or more compute fleets. */
    batchGetFleets: bindOperation(batchGetFleetsOperation),
    /** Gets information about one or more build projects. */
    batchGetProjects: bindOperation(batchGetProjectsOperation),
    /** Returns an array of report groups. */
    batchGetReportGroups: bindOperation(batchGetReportGroupsOperation),
    /** Returns an array of reports. */
    batchGetReports: bindOperation(batchGetReportsOperation),
    /** Gets information about the sandbox status. */
    batchGetSandboxes: bindOperation(batchGetSandboxesOperation),
    /** Creates a compute fleet. */
    createFleet: bindOperation(createFleetOperation),
    /** Creates a build project. */
    createProject: bindOperation(createProjectOperation),
    /** Creates a report group. A report group contains a collection of reports. */
    createReportGroup: bindOperation(createReportGroupOperation),
    /** For an existing CodeBuild build project that has its source code stored in a GitHub or Bitbucket repository, enables CodeBuild to start rebuilding the source code every time a code change is pushed to the repository. */
    createWebhook: bindOperation(createWebhookOperation),
    /** Deletes a batch build. */
    deleteBuildBatch: bindOperation(deleteBuildBatchOperation),
    /** Deletes a compute fleet. When you delete a compute fleet, its builds are not deleted. Success means AWS accepted the request. */
    deleteFleet: bindOperation(deleteFleetOperation),
    /** Deletes a build project. When you delete a project, its builds are not deleted. Success means AWS accepted the request. */
    deleteProject: bindOperation(deleteProjectOperation),
    /** Deletes a report. Success means AWS accepted the request. */
    deleteReport: bindOperation(deleteReportOperation),
    /** Deletes a report group. Before you delete a report group, you must delete its reports. Success means AWS accepted the request. */
    deleteReportGroup: bindOperation(deleteReportGroupOperation),
    /** Deletes a resource policy that is identified by its resource ARN. Success means AWS accepted the request. */
    deleteResourcePolicy: bindOperation(deleteResourcePolicyOperation),
    /** Deletes a set of GitHub, GitHub Enterprise, or Bitbucket source credentials. */
    deleteSourceCredentials: bindOperation(deleteSourceCredentialsOperation),
    /** For an existing CodeBuild build project that has its source code stored in a GitHub or Bitbucket repository, stops CodeBuild from rebuilding the source code every time a code change is pushed to the repository. Success means AWS accepted the request. */
    deleteWebhook: bindOperation(deleteWebhookOperation),
    /** Retrieves one or more code coverage reports. This call returns one page. Use describeCodeCoveragesPages to read subsequent pages. */
    describeCodeCoverages: bindOperation(describeCodeCoveragesOperation),
    /** Returns a list of details about test cases for a report. This call returns one page. Use describeTestCasesPages to read subsequent pages. */
    describeTestCases: bindOperation(describeTestCasesOperation),
    /** Analyzes and accumulates test report values for the specified test reports. */
    getReportGroupTrend: bindOperation(getReportGroupTrendOperation),
    /** Gets a resource policy that is identified by its resource ARN. */
    getResourcePolicy: bindOperation(getResourcePolicyOperation),
    /** Imports the source repository credentials for an CodeBuild project that has its source code stored in a GitHub, GitHub Enterprise, GitLab, GitLab Self Managed, or Bitbucket repository. */
    importSourceCredentials: bindOperation(importSourceCredentialsOperation),
    /** Resets the cache for a project. Success means AWS accepted the request. */
    invalidateProjectCache: bindOperation(invalidateProjectCacheOperation),
    /** Retrieves the identifiers of your build batches in the current region. This call returns one page. Use listBuildBatchesPages to read subsequent pages. */
    listBuildBatches: bindOperation(listBuildBatchesOperation),
    /** Retrieves the identifiers of the build batches for a specific project. This call returns one page. Use listBuildBatchesForProjectPages to read subsequent pages. */
    listBuildBatchesForProject: bindOperation(
      listBuildBatchesForProjectOperation,
    ),
    /** Gets a list of build IDs, with each build ID representing a single build. This call returns one page. Use listBuildsPages to read subsequent pages. */
    listBuilds: bindOperation(listBuildsOperation),
    /** Gets a list of build identifiers for the specified build project, with each build identifier representing a single build. This call returns one page. Use listBuildsForProjectPages to read subsequent pages. */
    listBuildsForProject: bindOperation(listBuildsForProjectOperation),
    /** Gets a list of command executions for a sandbox. This call returns one page. Use listCommandExecutionsForSandboxPages to read subsequent pages. */
    listCommandExecutionsForSandbox: bindOperation(
      listCommandExecutionsForSandboxOperation,
    ),
    /** Gets information about Docker images that are managed by CodeBuild. */
    listCuratedEnvironmentImages: bindOperation(
      listCuratedEnvironmentImagesOperation,
    ),
    /** Gets a list of compute fleet names with each compute fleet name representing a single compute fleet. This call returns one page. Use listFleetsPages to read subsequent pages. */
    listFleets: bindOperation(listFleetsOperation),
    /** Gets a list of build project names, with each build project name representing a single build project. This call returns one page. Use listProjectsPages to read subsequent pages. */
    listProjects: bindOperation(listProjectsOperation),
    /** Gets a list ARNs for the report groups in the current Amazon Web Services account. This call returns one page. Use listReportGroupsPages to read subsequent pages. */
    listReportGroups: bindOperation(listReportGroupsOperation),
    /** Returns a list of ARNs for the reports in the current Amazon Web Services account. This call returns one page. Use listReportsPages to read subsequent pages. */
    listReports: bindOperation(listReportsOperation),
    /** Returns a list of ARNs for the reports that belong to a ReportGroup. This call returns one page. Use listReportsForReportGroupPages to read subsequent pages. */
    listReportsForReportGroup: bindOperation(
      listReportsForReportGroupOperation,
    ),
    /** Gets a list of sandboxes. This call returns one page. Use listSandboxesPages to read subsequent pages. */
    listSandboxes: bindOperation(listSandboxesOperation),
    /** Gets a list of sandboxes for a given project. This call returns one page. Use listSandboxesForProjectPages to read subsequent pages. */
    listSandboxesForProject: bindOperation(listSandboxesForProjectOperation),
    /** Gets a list of projects that are shared with other Amazon Web Services accounts or users. This call returns one page. Use listSharedProjectsPages to read subsequent pages. */
    listSharedProjects: bindOperation(listSharedProjectsOperation),
    /** Gets a list of report groups that are shared with other Amazon Web Services accounts or users. This call returns one page. Use listSharedReportGroupsPages to read subsequent pages. */
    listSharedReportGroups: bindOperation(listSharedReportGroupsOperation),
    /** Returns a list of SourceCredentialsInfo objects. */
    listSourceCredentials: bindOperation(listSourceCredentialsOperation),
    /** Stores a resource policy for the ARN of a Project or ReportGroup object. */
    putResourcePolicy: bindOperation(putResourcePolicyOperation),
    /** Restarts a build. */
    retryBuild: bindOperation(retryBuildOperation),
    /** Restarts a failed batch build. Only batch builds that have failed can be retried. */
    retryBuildBatch: bindOperation(retryBuildBatchOperation),
    /** Starts running a build with the settings defined in the project. These setting include: how to run a build, where to get the source code, which build environment to use, which build commands to run, and where to store the build output. */
    startBuild: bindOperation(startBuildOperation),
    /** Starts a batch build for a project. */
    startBuildBatch: bindOperation(startBuildBatchOperation),
    /** Starts a command execution. */
    startCommandExecution: bindOperation(startCommandExecutionOperation),
    /** Starts a sandbox. */
    startSandbox: bindOperation(startSandboxOperation),
    /** Starts a sandbox connection. */
    startSandboxConnection: bindOperation(startSandboxConnectionOperation),
    /** Attempts to stop running a build. */
    stopBuild: bindOperation(stopBuildOperation),
    /** Stops a running batch build. */
    stopBuildBatch: bindOperation(stopBuildBatchOperation),
    /** Stops a sandbox. */
    stopSandbox: bindOperation(stopSandboxOperation),
    /** Updates a compute fleet. */
    updateFleet: bindOperation(updateFleetOperation),
    /** Changes the settings of a build project. */
    updateProject: bindOperation(updateProjectOperation),
    /** Changes the public visibility for a project. The project's build results, logs, and artifacts are available to the general public. For more information, see Public build projects in the CodeBuild User Guide. */
    updateProjectVisibility: bindOperation(updateProjectVisibilityOperation),
    /** Updates a report group. */
    updateReportGroup: bindOperation(updateReportGroupOperation),
    /** Updates the webhook associated with an CodeBuild build project. */
    updateWebhook: bindOperation(updateWebhookOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeCodeCoveragesPages: bindOperationPages(
      describeCodeCoveragesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeTestCasesPages: bindOperationPages(describeTestCasesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listBuildBatchesPages: bindOperationPages(listBuildBatchesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listBuildBatchesForProjectPages: bindOperationPages(
      listBuildBatchesForProjectOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listBuildsPages: bindOperationPages(listBuildsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listBuildsForProjectPages: bindOperationPages(
      listBuildsForProjectOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCommandExecutionsForSandboxPages: bindOperationPages(
      listCommandExecutionsForSandboxOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listFleetsPages: bindOperationPages(listFleetsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listProjectsPages: bindOperationPages(listProjectsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listReportGroupsPages: bindOperationPages(listReportGroupsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listReportsPages: bindOperationPages(listReportsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listReportsForReportGroupPages: bindOperationPages(
      listReportsForReportGroupOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSandboxesPages: bindOperationPages(listSandboxesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSandboxesForProjectPages: bindOperationPages(
      listSandboxesForProjectOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSharedProjectsPages: bindOperationPages(listSharedProjectsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSharedReportGroupsPages: bindOperationPages(
      listSharedReportGroupsOperation,
    ),
  };
});
