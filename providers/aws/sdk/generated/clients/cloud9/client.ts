import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  BadRequestException as Schemas_BadRequestException,
  ConcurrentAccessException as Schemas_ConcurrentAccessException,
  ConflictException as Schemas_ConflictException,
  CreateEnvironmentEC2Request as Schemas_CreateEnvironmentEC2Request,
  CreateEnvironmentEC2Result as Schemas_CreateEnvironmentEC2Result,
  CreateEnvironmentMembershipRequest as Schemas_CreateEnvironmentMembershipRequest,
  CreateEnvironmentMembershipResult as Schemas_CreateEnvironmentMembershipResult,
  DeleteEnvironmentMembershipRequest as Schemas_DeleteEnvironmentMembershipRequest,
  DeleteEnvironmentRequest as Schemas_DeleteEnvironmentRequest,
  DescribeEnvironmentMembershipsRequest as Schemas_DescribeEnvironmentMembershipsRequest,
  DescribeEnvironmentMembershipsResult as Schemas_DescribeEnvironmentMembershipsResult,
  DescribeEnvironmentStatusRequest as Schemas_DescribeEnvironmentStatusRequest,
  DescribeEnvironmentStatusResult as Schemas_DescribeEnvironmentStatusResult,
  DescribeEnvironmentsRequest as Schemas_DescribeEnvironmentsRequest,
  DescribeEnvironmentsResult as Schemas_DescribeEnvironmentsResult,
  ForbiddenException as Schemas_ForbiddenException,
  InternalServerErrorException as Schemas_InternalServerErrorException,
  LimitExceededException as Schemas_LimitExceededException,
  ListEnvironmentsRequest as Schemas_ListEnvironmentsRequest,
  ListEnvironmentsResult as Schemas_ListEnvironmentsResult,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  NotFoundException as Schemas_NotFoundException,
  TagResourceRequest as Schemas_TagResourceRequest,
  TooManyRequestsException as Schemas_TooManyRequestsException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateEnvironmentMembershipRequest as Schemas_UpdateEnvironmentMembershipRequest,
  UpdateEnvironmentMembershipResult as Schemas_UpdateEnvironmentMembershipResult,
  UpdateEnvironmentRequest as Schemas_UpdateEnvironmentRequest,
} from "./schemas.js";

export const cloud9Service: AwsServiceDefinition = {
  service: "com.amazonaws.cloud9#AWSCloud9WorkspaceManagementService",
  version: "2017-09-23",
  protocol: "awsJson1_1",
  signingName: "cloud9",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cloud9.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://cloud9.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cloud9.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cloud9.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cloud9.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cloud9.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cloud9-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://cloud9-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cloud9-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cloud9-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cloud9-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cloud9-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cloud9.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://cloud9.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cloud9.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cloud9.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cloud9.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cloud9.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cloud9-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://cloud9-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cloud9-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cloud9-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cloud9-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cloud9-fips.{region}.api.amazonwebservices.eu",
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

const cloud9ErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: Schemas_BadRequestException,
};

const cloud9ErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const cloud9ErrorForbiddenException = {
  name: "ForbiddenException",
  retryable: null,
  schema: Schemas_ForbiddenException,
};

const cloud9ErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const cloud9ErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: Schemas_NotFoundException,
};

const cloud9ErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: null,
  schema: Schemas_TooManyRequestsException,
};

const cloud9ErrorInternalServerErrorException = {
  name: "InternalServerErrorException",
  retryable: null,
  schema: Schemas_InternalServerErrorException,
};

const cloud9ErrorConcurrentAccessException = {
  name: "ConcurrentAccessException",
  retryable: null,
  schema: Schemas_ConcurrentAccessException,
};

const createEnvironmentEC2Operation = () =>
  ({
    name: "CreateEnvironmentEC2",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSCloud9WorkspaceManagementService.CreateEnvironmentEC2",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateEnvironmentEC2Request.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateEnvironmentEC2Request,
    output: Schemas_CreateEnvironmentEC2Result,
    errors: [
      cloud9ErrorBadRequestException,
      cloud9ErrorConflictException,
      cloud9ErrorForbiddenException,
      cloud9ErrorLimitExceededException,
      cloud9ErrorNotFoundException,
      cloud9ErrorTooManyRequestsException,
      cloud9ErrorInternalServerErrorException,
    ],
  }) as const;

const createEnvironmentMembershipOperation = () =>
  ({
    name: "CreateEnvironmentMembership",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSCloud9WorkspaceManagementService.CreateEnvironmentMembership",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateEnvironmentMembershipRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateEnvironmentMembershipRequest,
    output: Schemas_CreateEnvironmentMembershipResult,
    errors: [
      cloud9ErrorBadRequestException,
      cloud9ErrorConflictException,
      cloud9ErrorForbiddenException,
      cloud9ErrorLimitExceededException,
      cloud9ErrorNotFoundException,
      cloud9ErrorTooManyRequestsException,
      cloud9ErrorInternalServerErrorException,
    ],
  }) as const;

const deleteEnvironmentOperation = () =>
  ({
    name: "DeleteEnvironment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCloud9WorkspaceManagementService.DeleteEnvironment",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteEnvironmentRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteEnvironmentRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cloud9ErrorBadRequestException,
      cloud9ErrorConflictException,
      cloud9ErrorForbiddenException,
      cloud9ErrorLimitExceededException,
      cloud9ErrorNotFoundException,
      cloud9ErrorTooManyRequestsException,
      cloud9ErrorInternalServerErrorException,
    ],
  }) as const;

const deleteEnvironmentMembershipOperation = () =>
  ({
    name: "DeleteEnvironmentMembership",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSCloud9WorkspaceManagementService.DeleteEnvironmentMembership",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteEnvironmentMembershipRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteEnvironmentMembershipRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cloud9ErrorBadRequestException,
      cloud9ErrorConflictException,
      cloud9ErrorForbiddenException,
      cloud9ErrorLimitExceededException,
      cloud9ErrorNotFoundException,
      cloud9ErrorTooManyRequestsException,
      cloud9ErrorInternalServerErrorException,
    ],
  }) as const;

const describeEnvironmentMembershipsOperation = () =>
  ({
    name: "DescribeEnvironmentMemberships",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSCloud9WorkspaceManagementService.DescribeEnvironmentMemberships",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_DescribeEnvironmentMembershipsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeEnvironmentMembershipsRequest,
    output: Schemas_DescribeEnvironmentMembershipsResult,
    errors: [
      cloud9ErrorBadRequestException,
      cloud9ErrorConflictException,
      cloud9ErrorForbiddenException,
      cloud9ErrorLimitExceededException,
      cloud9ErrorNotFoundException,
      cloud9ErrorTooManyRequestsException,
      cloud9ErrorInternalServerErrorException,
    ],
  }) as const;

const describeEnvironmentStatusOperation = () =>
  ({
    name: "DescribeEnvironmentStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSCloud9WorkspaceManagementService.DescribeEnvironmentStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeEnvironmentStatusRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeEnvironmentStatusRequest,
    output: Schemas_DescribeEnvironmentStatusResult,
    errors: [
      cloud9ErrorBadRequestException,
      cloud9ErrorConflictException,
      cloud9ErrorForbiddenException,
      cloud9ErrorLimitExceededException,
      cloud9ErrorNotFoundException,
      cloud9ErrorTooManyRequestsException,
      cloud9ErrorInternalServerErrorException,
    ],
  }) as const;

const describeEnvironmentsOperation = () =>
  ({
    name: "DescribeEnvironments",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSCloud9WorkspaceManagementService.DescribeEnvironments",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeEnvironmentsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeEnvironmentsRequest,
    output: Schemas_DescribeEnvironmentsResult,
    errors: [
      cloud9ErrorBadRequestException,
      cloud9ErrorConflictException,
      cloud9ErrorForbiddenException,
      cloud9ErrorLimitExceededException,
      cloud9ErrorNotFoundException,
      cloud9ErrorTooManyRequestsException,
      cloud9ErrorInternalServerErrorException,
    ],
  }) as const;

const listEnvironmentsOperation = () =>
  ({
    name: "ListEnvironments",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCloud9WorkspaceManagementService.ListEnvironments",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListEnvironmentsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListEnvironmentsRequest,
    output: Schemas_ListEnvironmentsResult,
    errors: [
      cloud9ErrorBadRequestException,
      cloud9ErrorConflictException,
      cloud9ErrorForbiddenException,
      cloud9ErrorLimitExceededException,
      cloud9ErrorNotFoundException,
      cloud9ErrorTooManyRequestsException,
      cloud9ErrorInternalServerErrorException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCloud9WorkspaceManagementService.ListTagsForResource",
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
      cloud9ErrorBadRequestException,
      cloud9ErrorNotFoundException,
      cloud9ErrorInternalServerErrorException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCloud9WorkspaceManagementService.TagResource",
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
      cloud9ErrorBadRequestException,
      cloud9ErrorConcurrentAccessException,
      cloud9ErrorNotFoundException,
      cloud9ErrorInternalServerErrorException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCloud9WorkspaceManagementService.UntagResource",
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
      cloud9ErrorBadRequestException,
      cloud9ErrorConcurrentAccessException,
      cloud9ErrorNotFoundException,
      cloud9ErrorInternalServerErrorException,
    ],
  }) as const;

const updateEnvironmentOperation = () =>
  ({
    name: "UpdateEnvironment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSCloud9WorkspaceManagementService.UpdateEnvironment",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateEnvironmentRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateEnvironmentRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cloud9ErrorBadRequestException,
      cloud9ErrorConflictException,
      cloud9ErrorForbiddenException,
      cloud9ErrorLimitExceededException,
      cloud9ErrorNotFoundException,
      cloud9ErrorTooManyRequestsException,
      cloud9ErrorInternalServerErrorException,
    ],
  }) as const;

const updateEnvironmentMembershipOperation = () =>
  ({
    name: "UpdateEnvironmentMembership",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSCloud9WorkspaceManagementService.UpdateEnvironmentMembership",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateEnvironmentMembershipRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateEnvironmentMembershipRequest,
    output: Schemas_UpdateEnvironmentMembershipResult,
    errors: [
      cloud9ErrorBadRequestException,
      cloud9ErrorConflictException,
      cloud9ErrorForbiddenException,
      cloud9ErrorLimitExceededException,
      cloud9ErrorNotFoundException,
      cloud9ErrorTooManyRequestsException,
      cloud9ErrorInternalServerErrorException,
    ],
  }) as const;

/** Creates an Cloud9 development environment, launches an Amazon Elastic Compute Cloud (Amazon EC2) instance, and then connects from the instance to the environment. */
export const makeCreateEnvironmentEC2 = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloud9Service)(createEnvironmentEC2Operation()),
  );

/** Adds an environment member to an Cloud9 development environment. */
export const makeCreateEnvironmentMembership = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloud9Service)(createEnvironmentMembershipOperation()),
  );

/** Deletes an Cloud9 development environment. If an Amazon EC2 instance is connected to the environment, also terminates the instance. Success means AWS accepted the request. */
export const makeDeleteEnvironment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloud9Service)(deleteEnvironmentOperation()),
  );

/** Deletes an environment member from a development environment. Success means AWS accepted the request. */
export const makeDeleteEnvironmentMembership = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloud9Service)(deleteEnvironmentMembershipOperation()),
  );

/** Gets information about environment members for an Cloud9 development environment. This call returns one page. Use describeEnvironmentMembershipsPages to read subsequent pages. */
export const makeDescribeEnvironmentMemberships = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloud9Service)(describeEnvironmentMembershipsOperation()),
  );

/** Gets status information for an Cloud9 development environment. */
export const makeDescribeEnvironmentStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloud9Service)(describeEnvironmentStatusOperation()),
  );

/** Gets information about Cloud9 development environments. */
export const makeDescribeEnvironments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloud9Service)(describeEnvironmentsOperation()),
  );

/** Gets a list of Cloud9 development environment identifiers. This call returns one page. Use listEnvironmentsPages to read subsequent pages. */
export const makeListEnvironments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloud9Service)(listEnvironmentsOperation()),
  );

/** Gets a list of the tags associated with an Cloud9 development environment. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloud9Service)(listTagsForResourceOperation()),
  );

/** Adds tags to an Cloud9 development environment. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloud9Service)(tagResourceOperation()),
  );

/** Removes tags from an Cloud9 development environment. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloud9Service)(untagResourceOperation()),
  );

/** Changes the settings of an existing Cloud9 development environment. Success means AWS accepted the request. */
export const makeUpdateEnvironment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloud9Service)(updateEnvironmentOperation()),
  );

/** Changes the settings of an existing environment member for an Cloud9 development environment. */
export const makeUpdateEnvironmentMembership = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloud9Service)(updateEnvironmentMembershipOperation()),
  );

/** The makeCloud9Client Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCloud9Client = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(cloud9Service);
    const bindOperationPages = aws.bindOperationPages(cloud9Service);
    const describeEnvironmentMembershipsOperationDefinition =
      describeEnvironmentMembershipsOperation();
    const listEnvironmentsOperationDefinition = listEnvironmentsOperation();
    return {
      /** Creates an Cloud9 development environment, launches an Amazon Elastic Compute Cloud (Amazon EC2) instance, and then connects from the instance to the environment. */
      createEnvironmentEC2: bindOperation(createEnvironmentEC2Operation()),
      /** Adds an environment member to an Cloud9 development environment. */
      createEnvironmentMembership: bindOperation(
        createEnvironmentMembershipOperation(),
      ),
      /** Deletes an Cloud9 development environment. If an Amazon EC2 instance is connected to the environment, also terminates the instance. Success means AWS accepted the request. */
      deleteEnvironment: bindOperation(deleteEnvironmentOperation()),
      /** Deletes an environment member from a development environment. Success means AWS accepted the request. */
      deleteEnvironmentMembership: bindOperation(
        deleteEnvironmentMembershipOperation(),
      ),
      /** Gets information about environment members for an Cloud9 development environment. This call returns one page. Use describeEnvironmentMembershipsPages to read subsequent pages. */
      describeEnvironmentMemberships: bindOperation(
        describeEnvironmentMembershipsOperationDefinition,
      ),
      /** Gets status information for an Cloud9 development environment. */
      describeEnvironmentStatus: bindOperation(
        describeEnvironmentStatusOperation(),
      ),
      /** Gets information about Cloud9 development environments. */
      describeEnvironments: bindOperation(describeEnvironmentsOperation()),
      /** Gets a list of Cloud9 development environment identifiers. This call returns one page. Use listEnvironmentsPages to read subsequent pages. */
      listEnvironments: bindOperation(listEnvironmentsOperationDefinition),
      /** Gets a list of the tags associated with an Cloud9 development environment. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Adds tags to an Cloud9 development environment. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes tags from an Cloud9 development environment. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Changes the settings of an existing Cloud9 development environment. Success means AWS accepted the request. */
      updateEnvironment: bindOperation(updateEnvironmentOperation()),
      /** Changes the settings of an existing environment member for an Cloud9 development environment. */
      updateEnvironmentMembership: bindOperation(
        updateEnvironmentMembershipOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeEnvironmentMembershipsPages: bindOperationPages(
        describeEnvironmentMembershipsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEnvironmentsPages: bindOperationPages(
        listEnvironmentsOperationDefinition,
      ),
    };
  },
);
