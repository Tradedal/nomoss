import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { encodeKeys as FxSchema_encodeKeys } from "effect/Schema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  AssociateResourceRequest as Schemas_AssociateResourceRequest,
  BadRequestException as Schemas_BadRequestException,
  ConflictException as Schemas_ConflictException,
  CreateCanaryRequest as Schemas_CreateCanaryRequest,
  CreateCanaryResponseContent as Schemas_CreateCanaryResponseContent,
  CreateGroupRequest as Schemas_CreateGroupRequest,
  CreateGroupResponseContent as Schemas_CreateGroupResponseContent,
  DeleteCanaryRequest as Schemas_DeleteCanaryRequest,
  DeleteGroupRequest as Schemas_DeleteGroupRequest,
  DescribeCanariesLastRunRequest as Schemas_DescribeCanariesLastRunRequest,
  DescribeCanariesLastRunResponseContent as Schemas_DescribeCanariesLastRunResponseContent,
  DescribeCanariesRequest as Schemas_DescribeCanariesRequest,
  DescribeCanariesResponseContent as Schemas_DescribeCanariesResponseContent,
  DescribeRuntimeVersionsRequest as Schemas_DescribeRuntimeVersionsRequest,
  DescribeRuntimeVersionsResponseContent as Schemas_DescribeRuntimeVersionsResponseContent,
  DisassociateResourceRequest as Schemas_DisassociateResourceRequest,
  GetCanaryRequest as Schemas_GetCanaryRequest,
  GetCanaryResponseContent as Schemas_GetCanaryResponseContent,
  GetCanaryRunsRequest as Schemas_GetCanaryRunsRequest,
  GetCanaryRunsResponseContent as Schemas_GetCanaryRunsResponseContent,
  GetGroupRequest as Schemas_GetGroupRequest,
  GetGroupResponseContent as Schemas_GetGroupResponseContent,
  InternalFailureException as Schemas_InternalFailureException,
  InternalServerException as Schemas_InternalServerException,
  ListAssociatedGroupsRequest as Schemas_ListAssociatedGroupsRequest,
  ListAssociatedGroupsResponseContent as Schemas_ListAssociatedGroupsResponseContent,
  ListGroupResourcesRequest as Schemas_ListGroupResourcesRequest,
  ListGroupResourcesResponseContent as Schemas_ListGroupResourcesResponseContent,
  ListGroupsRequest as Schemas_ListGroupsRequest,
  ListGroupsResponseContent as Schemas_ListGroupsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  NotFoundException as Schemas_NotFoundException,
  RequestEntityTooLargeException as Schemas_RequestEntityTooLargeException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartCanaryDryRunRequest as Schemas_StartCanaryDryRunRequest,
  StartCanaryDryRunResponseContent as Schemas_StartCanaryDryRunResponseContent,
  StartCanaryRequest as Schemas_StartCanaryRequest,
  StopCanaryRequest as Schemas_StopCanaryRequest,
  TagResourceRequest as Schemas_TagResourceRequest,
  TooManyRequestsException as Schemas_TooManyRequestsException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateCanaryRequest as Schemas_UpdateCanaryRequest,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const syntheticsService: AwsServiceDefinition = {
  service: "com.amazonaws.synthetics#Synthetics",
  version: "2017-10-11",
  protocol: "restJson1",
  signingName: "synthetics",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://synthetics.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://synthetics.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://synthetics.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://synthetics.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://synthetics.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://synthetics.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://synthetics-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://synthetics-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://synthetics-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://synthetics-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://synthetics-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://synthetics-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://synthetics.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://synthetics.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://synthetics.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://synthetics.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://synthetics.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://synthetics.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://synthetics-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://synthetics-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://synthetics-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://synthetics-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://synthetics-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://synthetics-fips.{region}.api.amazonwebservices.eu",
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

const syntheticsErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const syntheticsErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const syntheticsErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const syntheticsErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const syntheticsErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const syntheticsErrorRequestEntityTooLargeException = {
  name: "RequestEntityTooLargeException",
  retryable: null,
  schema: Schemas_RequestEntityTooLargeException,
};

const syntheticsErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: Schemas_BadRequestException,
};

const syntheticsErrorInternalFailureException = {
  name: "InternalFailureException",
  retryable: null,
  schema: Schemas_InternalFailureException,
};

const syntheticsErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: Schemas_NotFoundException,
};

const syntheticsErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: null,
  schema: Schemas_TooManyRequestsException,
};

const syntheticsErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const associateResourceOperation = () =>
  ({
    name: "AssociateResource",
    method: "PATCH",
    path: "/group/:GroupIdentifier/associate",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AssociateResourceRequest.mapFields(
        FxStruct_pick(["GroupIdentifier"]),
      ),
      payload: Schemas_AssociateResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
    },
    input: Schemas_AssociateResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      syntheticsErrorConflictException,
      syntheticsErrorInternalServerException,
      syntheticsErrorResourceNotFoundException,
      syntheticsErrorServiceQuotaExceededException,
      syntheticsErrorValidationException,
    ],
  }) as const;

const createCanaryOperation = () =>
  ({
    name: "CreateCanary",
    method: "POST",
    path: "/canary",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateCanaryRequest.mapFields(
        FxStruct_pick([
          "BrowserConfigs",
          "VpcConfig",
          "ArtifactConfig",
          "SuccessRetentionPeriodInDays",
          "RuntimeVersion",
          "RunConfig",
          "AddReplicaLocations",
          "Code",
          "ResourcesToReplicateTags",
          "Name",
          "ProvisionedResourceCleanup",
          "ExecutionRoleArn",
          "KmsKeyArn",
          "Schedule",
          "ArtifactS3Location",
          "Tags",
          "FailureRetentionPeriodInDays",
        ]),
      ),
    },
    input: Schemas_CreateCanaryRequest,
    output: Schemas_CreateCanaryResponseContent,
    errors: [
      syntheticsErrorInternalServerException,
      syntheticsErrorRequestEntityTooLargeException,
      syntheticsErrorValidationException,
    ],
  }) as const;

const createGroupOperation = () =>
  ({
    name: "CreateGroup",
    method: "POST",
    path: "/group",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateGroupRequest.mapFields(
        FxStruct_pick(["Tags", "Name"]),
      ),
    },
    input: Schemas_CreateGroupRequest,
    output: Schemas_CreateGroupResponseContent,
    errors: [
      syntheticsErrorConflictException,
      syntheticsErrorInternalServerException,
      syntheticsErrorServiceQuotaExceededException,
      syntheticsErrorValidationException,
    ],
  }) as const;

const deleteCanaryOperation = () =>
  ({
    name: "DeleteCanary",
    method: "DELETE",
    path: "/canary/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteCanaryRequest.mapFields(FxStruct_pick(["Name"])),
      query: Schemas_DeleteCanaryRequest.mapFields(
        FxStruct_pick(["DeleteLambda"]),
      ).pipe(
        FxSchema_encodeKeys({
          DeleteLambda: "deleteLambda",
        }),
      ),
    },
    input: Schemas_DeleteCanaryRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      syntheticsErrorConflictException,
      syntheticsErrorInternalServerException,
      syntheticsErrorResourceNotFoundException,
      syntheticsErrorValidationException,
    ],
  }) as const;

const deleteGroupOperation = () =>
  ({
    name: "DeleteGroup",
    method: "DELETE",
    path: "/group/:GroupIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteGroupRequest.mapFields(
        FxStruct_pick(["GroupIdentifier"]),
      ),
    },
    input: Schemas_DeleteGroupRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      syntheticsErrorConflictException,
      syntheticsErrorInternalServerException,
      syntheticsErrorResourceNotFoundException,
      syntheticsErrorValidationException,
    ],
  }) as const;

const describeCanariesOperation = () =>
  ({
    name: "DescribeCanaries",
    method: "POST",
    path: "/canaries",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribeCanariesRequest.mapFields(
        FxStruct_pick(["Names", "NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_DescribeCanariesRequest,
    output: Schemas_DescribeCanariesResponseContent,
    errors: [
      syntheticsErrorInternalServerException,
      syntheticsErrorValidationException,
    ],
  }) as const;

const describeCanariesLastRunOperation = () =>
  ({
    name: "DescribeCanariesLastRun",
    method: "POST",
    path: "/canaries/last-run",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribeCanariesLastRunRequest.mapFields(
        FxStruct_pick(["Names", "NextToken", "BrowserType", "MaxResults"]),
      ),
    },
    input: Schemas_DescribeCanariesLastRunRequest,
    output: Schemas_DescribeCanariesLastRunResponseContent,
    errors: [
      syntheticsErrorInternalServerException,
      syntheticsErrorValidationException,
    ],
  }) as const;

const describeRuntimeVersionsOperation = () =>
  ({
    name: "DescribeRuntimeVersions",
    method: "POST",
    path: "/runtime-versions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribeRuntimeVersionsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_DescribeRuntimeVersionsRequest,
    output: Schemas_DescribeRuntimeVersionsResponseContent,
    errors: [
      syntheticsErrorInternalServerException,
      syntheticsErrorValidationException,
    ],
  }) as const;

const disassociateResourceOperation = () =>
  ({
    name: "DisassociateResource",
    method: "PATCH",
    path: "/group/:GroupIdentifier/disassociate",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DisassociateResourceRequest.mapFields(
        FxStruct_pick(["GroupIdentifier"]),
      ),
      payload: Schemas_DisassociateResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
    },
    input: Schemas_DisassociateResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      syntheticsErrorConflictException,
      syntheticsErrorInternalServerException,
      syntheticsErrorResourceNotFoundException,
      syntheticsErrorValidationException,
    ],
  }) as const;

const getCanaryOperation = () =>
  ({
    name: "GetCanary",
    method: "GET",
    path: "/canary/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetCanaryRequest.mapFields(FxStruct_pick(["Name"])),
      query: Schemas_GetCanaryRequest.mapFields(
        FxStruct_pick(["DryRunId"]),
      ).pipe(
        FxSchema_encodeKeys({
          DryRunId: "dryRunId",
        }),
      ),
    },
    input: Schemas_GetCanaryRequest,
    output: Schemas_GetCanaryResponseContent,
    errors: [
      syntheticsErrorInternalServerException,
      syntheticsErrorValidationException,
    ],
  }) as const;

const getCanaryRunsOperation = () =>
  ({
    name: "GetCanaryRuns",
    method: "POST",
    path: "/canary/:Name/runs",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetCanaryRunsRequest.mapFields(FxStruct_pick(["Name"])),
      payload: Schemas_GetCanaryRunsRequest.mapFields(
        FxStruct_pick(["DryRunId", "NextToken", "MaxResults", "RunType"]),
      ),
    },
    input: Schemas_GetCanaryRunsRequest,
    output: Schemas_GetCanaryRunsResponseContent,
    errors: [
      syntheticsErrorInternalServerException,
      syntheticsErrorResourceNotFoundException,
      syntheticsErrorValidationException,
    ],
  }) as const;

const getGroupOperation = () =>
  ({
    name: "GetGroup",
    method: "GET",
    path: "/group/:GroupIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetGroupRequest.mapFields(
        FxStruct_pick(["GroupIdentifier"]),
      ),
    },
    input: Schemas_GetGroupRequest,
    output: Schemas_GetGroupResponseContent,
    errors: [
      syntheticsErrorConflictException,
      syntheticsErrorInternalServerException,
      syntheticsErrorResourceNotFoundException,
      syntheticsErrorValidationException,
    ],
  }) as const;

const listAssociatedGroupsOperation = () =>
  ({
    name: "ListAssociatedGroups",
    method: "POST",
    path: "/resource/:ResourceArn/groups",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListAssociatedGroupsRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      payload: Schemas_ListAssociatedGroupsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListAssociatedGroupsRequest,
    output: Schemas_ListAssociatedGroupsResponseContent,
    errors: [
      syntheticsErrorInternalServerException,
      syntheticsErrorResourceNotFoundException,
      syntheticsErrorValidationException,
    ],
  }) as const;

const listGroupResourcesOperation = () =>
  ({
    name: "ListGroupResources",
    method: "POST",
    path: "/group/:GroupIdentifier/resources",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListGroupResourcesRequest.mapFields(
        FxStruct_pick(["GroupIdentifier"]),
      ),
      payload: Schemas_ListGroupResourcesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListGroupResourcesRequest,
    output: Schemas_ListGroupResourcesResponseContent,
    errors: [
      syntheticsErrorConflictException,
      syntheticsErrorInternalServerException,
      syntheticsErrorResourceNotFoundException,
      syntheticsErrorValidationException,
    ],
  }) as const;

const listGroupsOperation = () =>
  ({
    name: "ListGroups",
    method: "POST",
    path: "/groups",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListGroupsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListGroupsRequest,
    output: Schemas_ListGroupsResponseContent,
    errors: [
      syntheticsErrorInternalServerException,
      syntheticsErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      syntheticsErrorBadRequestException,
      syntheticsErrorConflictException,
      syntheticsErrorInternalFailureException,
      syntheticsErrorNotFoundException,
      syntheticsErrorTooManyRequestsException,
    ],
  }) as const;

const startCanaryOperation = () =>
  ({
    name: "StartCanary",
    method: "POST",
    path: "/canary/:Name/start",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartCanaryRequest.mapFields(FxStruct_pick(["Name"])),
    },
    input: Schemas_StartCanaryRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      syntheticsErrorConflictException,
      syntheticsErrorInternalServerException,
      syntheticsErrorResourceNotFoundException,
      syntheticsErrorValidationException,
    ],
  }) as const;

const startCanaryDryRunOperation = () =>
  ({
    name: "StartCanaryDryRun",
    method: "POST",
    path: "/canary/:Name/dry-run/start",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartCanaryDryRunRequest.mapFields(
        FxStruct_pick(["Name"]),
      ),
      payload: Schemas_StartCanaryDryRunRequest.mapFields(
        FxStruct_pick([
          "BrowserConfigs",
          "VisualReference",
          "VisualReferences",
          "VpcConfig",
          "ArtifactConfig",
          "SuccessRetentionPeriodInDays",
          "RuntimeVersion",
          "RunConfig",
          "Code",
          "ProvisionedResourceCleanup",
          "ExecutionRoleArn",
          "ArtifactS3Location",
          "FailureRetentionPeriodInDays",
        ]),
      ),
    },
    input: Schemas_StartCanaryDryRunRequest,
    output: Schemas_StartCanaryDryRunResponseContent,
    errors: [
      syntheticsErrorAccessDeniedException,
      syntheticsErrorConflictException,
      syntheticsErrorInternalServerException,
      syntheticsErrorResourceNotFoundException,
      syntheticsErrorValidationException,
    ],
  }) as const;

const stopCanaryOperation = () =>
  ({
    name: "StopCanary",
    method: "POST",
    path: "/canary/:Name/stop",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StopCanaryRequest.mapFields(FxStruct_pick(["Name"])),
    },
    input: Schemas_StopCanaryRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      syntheticsErrorConflictException,
      syntheticsErrorInternalServerException,
      syntheticsErrorResourceNotFoundException,
      syntheticsErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["Tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      syntheticsErrorBadRequestException,
      syntheticsErrorConflictException,
      syntheticsErrorInternalFailureException,
      syntheticsErrorNotFoundException,
      syntheticsErrorTooManyRequestsException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["TagKeys"]),
      ).pipe(
        FxSchema_encodeKeys({
          TagKeys: "tagKeys",
        }),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      syntheticsErrorBadRequestException,
      syntheticsErrorConflictException,
      syntheticsErrorInternalFailureException,
      syntheticsErrorNotFoundException,
      syntheticsErrorTooManyRequestsException,
    ],
  }) as const;

const updateCanaryOperation = () =>
  ({
    name: "UpdateCanary",
    method: "PATCH",
    path: "/canary/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateCanaryRequest.mapFields(FxStruct_pick(["Name"])),
      payload: Schemas_UpdateCanaryRequest.mapFields(
        FxStruct_pick([
          "BrowserConfigs",
          "VisualReference",
          "RemoveReplicaLocations",
          "VisualReferences",
          "VpcConfig",
          "ArtifactConfig",
          "SuccessRetentionPeriodInDays",
          "RuntimeVersion",
          "RunConfig",
          "AddReplicaLocations",
          "Code",
          "ProvisionedResourceCleanup",
          "DryRunId",
          "ExecutionRoleArn",
          "KmsKeyArn",
          "Schedule",
          "ArtifactS3Location",
          "FailureRetentionPeriodInDays",
        ]),
      ),
    },
    input: Schemas_UpdateCanaryRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      syntheticsErrorAccessDeniedException,
      syntheticsErrorConflictException,
      syntheticsErrorInternalServerException,
      syntheticsErrorRequestEntityTooLargeException,
      syntheticsErrorResourceNotFoundException,
      syntheticsErrorValidationException,
    ],
  }) as const;

/** Associates a canary with a group. Using groups can help you with managing and automating your canaries, and you can also view aggregated run results and statistics for all canaries in a group. Success means AWS accepted the request. */
export const makeAssociateResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(syntheticsService)(associateResourceOperation()),
  );

/** Creates a canary. Canaries are scripts that monitor your endpoints and APIs from the outside-in. Canaries help you check the availability and latency of your web services and troubleshoot anomalies by investigating load time data, screenshots of the UI, logs, and metrics. You can set up a canary to run continuously or just once. */
export const makeCreateCanary = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(syntheticsService)(createCanaryOperation()),
  );

/** Creates a group which you can use to associate canaries with each other, including cross-Region canaries. Using groups can help you with managing and automating your canaries, and you can also view aggregated run results and statistics for all canaries in a group. */
export const makeCreateGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(syntheticsService)(createGroupOperation()),
  );

/** Permanently deletes the specified canary. Success means AWS accepted the request. */
export const makeDeleteCanary = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(syntheticsService)(deleteCanaryOperation()),
  );

/** Deletes a group. The group doesn't need to be empty to be deleted. If there are canaries in the group, they are not deleted when you delete the group. Success means AWS accepted the request. */
export const makeDeleteGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(syntheticsService)(deleteGroupOperation()),
  );

/** This operation returns a list of the canaries in your account, along with full details about each canary. This call returns one page. Use describeCanariesPages to read subsequent pages. */
export const makeDescribeCanaries = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(syntheticsService)(describeCanariesOperation()),
  );

/** Use this operation to see information from the most recent run of each canary that you have created. This call returns one page. Use describeCanariesLastRunPages to read subsequent pages. */
export const makeDescribeCanariesLastRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(syntheticsService)(describeCanariesLastRunOperation()),
  );

/** Returns a list of Synthetics canary runtime versions. For more information, see Canary Runtime Versions. This call returns one page. Use describeRuntimeVersionsPages to read subsequent pages. */
export const makeDescribeRuntimeVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(syntheticsService)(describeRuntimeVersionsOperation()),
  );

/** Removes a canary from a group. You must run this operation in the Region where the canary exists. Success means AWS accepted the request. */
export const makeDisassociateResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(syntheticsService)(disassociateResourceOperation()),
  );

/** Retrieves complete information about one canary. You must specify the name of the canary that you want. To get a list of canaries and their names, use DescribeCanaries. */
export const makeGetCanary = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(syntheticsService)(getCanaryOperation()),
  );

/** Retrieves a list of runs for a specified canary. This call returns one page. Use getCanaryRunsPages to read subsequent pages. */
export const makeGetCanaryRuns = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(syntheticsService)(getCanaryRunsOperation()),
  );

/** Returns information about one group. Groups are a global resource, so you can use this operation from any Region. */
export const makeGetGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(syntheticsService)(getGroupOperation()),
  );

/** Returns a list of the groups that the specified canary is associated with. The canary that you specify must be in the current Region. This call returns one page. Use listAssociatedGroupsPages to read subsequent pages. */
export const makeListAssociatedGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(syntheticsService)(listAssociatedGroupsOperation()),
  );

/** This operation returns a list of the ARNs of the canaries that are associated with the specified group. This call returns one page. Use listGroupResourcesPages to read subsequent pages. */
export const makeListGroupResources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(syntheticsService)(listGroupResourcesOperation()),
  );

/** Returns a list of all groups in the account, displaying their names, unique IDs, and ARNs. The groups from all Regions are returned. This call returns one page. Use listGroupsPages to read subsequent pages. */
export const makeListGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(syntheticsService)(listGroupsOperation()),
  );

/** Displays the tags associated with a canary or group. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(syntheticsService)(listTagsForResourceOperation()),
  );

/** Use this operation to run a canary that has already been created. The frequency of the canary runs is determined by the value of the canary's Schedule. To see a canary's schedule, use GetCanary. Success means AWS accepted the request. */
export const makeStartCanary = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(syntheticsService)(startCanaryOperation()),
  );

/** Use this operation to start a dry run for a canary that has already been created */
export const makeStartCanaryDryRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(syntheticsService)(startCanaryDryRunOperation()),
  );

/** Stops the canary to prevent all future runs. If the canary is currently running,the run that is in progress completes on its own, publishes metrics, and uploads artifacts, but it is not recorded in Synthetics as a completed run. Success means AWS accepted the request. */
export const makeStopCanary = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(syntheticsService)(stopCanaryOperation()),
  );

/** Assigns one or more tags (key-value pairs) to the specified canary or group. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(syntheticsService)(tagResourceOperation()),
  );

/** Removes one or more tags from the specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(syntheticsService)(untagResourceOperation()),
  );

/** Updates the configuration of a canary that has already been created. Success means AWS accepted the request. */
export const makeUpdateCanary = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(syntheticsService)(updateCanaryOperation()),
  );

/** The makeSyntheticsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSyntheticsClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(syntheticsService);
    const bindOperationPages = aws.bindOperationPages(syntheticsService);
    const describeCanariesOperationDefinition = describeCanariesOperation();
    const describeCanariesLastRunOperationDefinition =
      describeCanariesLastRunOperation();
    const describeRuntimeVersionsOperationDefinition =
      describeRuntimeVersionsOperation();
    const getCanaryRunsOperationDefinition = getCanaryRunsOperation();
    const listAssociatedGroupsOperationDefinition =
      listAssociatedGroupsOperation();
    const listGroupResourcesOperationDefinition = listGroupResourcesOperation();
    const listGroupsOperationDefinition = listGroupsOperation();
    return {
      /** Associates a canary with a group. Using groups can help you with managing and automating your canaries, and you can also view aggregated run results and statistics for all canaries in a group. Success means AWS accepted the request. */
      associateResource: bindOperation(associateResourceOperation()),
      /** Creates a canary. Canaries are scripts that monitor your endpoints and APIs from the outside-in. Canaries help you check the availability and latency of your web services and troubleshoot anomalies by investigating load time data, screenshots of the UI, logs, and metrics. You can set up a canary to run continuously or just once. */
      createCanary: bindOperation(createCanaryOperation()),
      /** Creates a group which you can use to associate canaries with each other, including cross-Region canaries. Using groups can help you with managing and automating your canaries, and you can also view aggregated run results and statistics for all canaries in a group. */
      createGroup: bindOperation(createGroupOperation()),
      /** Permanently deletes the specified canary. Success means AWS accepted the request. */
      deleteCanary: bindOperation(deleteCanaryOperation()),
      /** Deletes a group. The group doesn't need to be empty to be deleted. If there are canaries in the group, they are not deleted when you delete the group. Success means AWS accepted the request. */
      deleteGroup: bindOperation(deleteGroupOperation()),
      /** This operation returns a list of the canaries in your account, along with full details about each canary. This call returns one page. Use describeCanariesPages to read subsequent pages. */
      describeCanaries: bindOperation(describeCanariesOperationDefinition),
      /** Use this operation to see information from the most recent run of each canary that you have created. This call returns one page. Use describeCanariesLastRunPages to read subsequent pages. */
      describeCanariesLastRun: bindOperation(
        describeCanariesLastRunOperationDefinition,
      ),
      /** Returns a list of Synthetics canary runtime versions. For more information, see Canary Runtime Versions. This call returns one page. Use describeRuntimeVersionsPages to read subsequent pages. */
      describeRuntimeVersions: bindOperation(
        describeRuntimeVersionsOperationDefinition,
      ),
      /** Removes a canary from a group. You must run this operation in the Region where the canary exists. Success means AWS accepted the request. */
      disassociateResource: bindOperation(disassociateResourceOperation()),
      /** Retrieves complete information about one canary. You must specify the name of the canary that you want. To get a list of canaries and their names, use DescribeCanaries. */
      getCanary: bindOperation(getCanaryOperation()),
      /** Retrieves a list of runs for a specified canary. This call returns one page. Use getCanaryRunsPages to read subsequent pages. */
      getCanaryRuns: bindOperation(getCanaryRunsOperationDefinition),
      /** Returns information about one group. Groups are a global resource, so you can use this operation from any Region. */
      getGroup: bindOperation(getGroupOperation()),
      /** Returns a list of the groups that the specified canary is associated with. The canary that you specify must be in the current Region. This call returns one page. Use listAssociatedGroupsPages to read subsequent pages. */
      listAssociatedGroups: bindOperation(
        listAssociatedGroupsOperationDefinition,
      ),
      /** This operation returns a list of the ARNs of the canaries that are associated with the specified group. This call returns one page. Use listGroupResourcesPages to read subsequent pages. */
      listGroupResources: bindOperation(listGroupResourcesOperationDefinition),
      /** Returns a list of all groups in the account, displaying their names, unique IDs, and ARNs. The groups from all Regions are returned. This call returns one page. Use listGroupsPages to read subsequent pages. */
      listGroups: bindOperation(listGroupsOperationDefinition),
      /** Displays the tags associated with a canary or group. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Use this operation to run a canary that has already been created. The frequency of the canary runs is determined by the value of the canary's Schedule. To see a canary's schedule, use GetCanary. Success means AWS accepted the request. */
      startCanary: bindOperation(startCanaryOperation()),
      /** Use this operation to start a dry run for a canary that has already been created */
      startCanaryDryRun: bindOperation(startCanaryDryRunOperation()),
      /** Stops the canary to prevent all future runs. If the canary is currently running,the run that is in progress completes on its own, publishes metrics, and uploads artifacts, but it is not recorded in Synthetics as a completed run. Success means AWS accepted the request. */
      stopCanary: bindOperation(stopCanaryOperation()),
      /** Assigns one or more tags (key-value pairs) to the specified canary or group. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes one or more tags from the specified resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the configuration of a canary that has already been created. Success means AWS accepted the request. */
      updateCanary: bindOperation(updateCanaryOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeCanariesPages: bindOperationPages(
        describeCanariesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeCanariesLastRunPages: bindOperationPages(
        describeCanariesLastRunOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeRuntimeVersionsPages: bindOperationPages(
        describeRuntimeVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getCanaryRunsPages: bindOperationPages(getCanaryRunsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAssociatedGroupsPages: bindOperationPages(
        listAssociatedGroupsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listGroupResourcesPages: bindOperationPages(
        listGroupResourcesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listGroupsPages: bindOperationPages(listGroupsOperationDefinition),
    };
  },
);
