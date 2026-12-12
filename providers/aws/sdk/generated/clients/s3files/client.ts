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
  ConflictException as Schemas_ConflictException,
  CreateAccessPointRequest as Schemas_CreateAccessPointRequest,
  CreateAccessPointResponseContent as Schemas_CreateAccessPointResponseContent,
  CreateFileSystemRequest as Schemas_CreateFileSystemRequest,
  CreateFileSystemResponseContent as Schemas_CreateFileSystemResponseContent,
  CreateMountTargetRequest as Schemas_CreateMountTargetRequest,
  CreateMountTargetResponseContent as Schemas_CreateMountTargetResponseContent,
  DeleteAccessPointRequest as Schemas_DeleteAccessPointRequest,
  DeleteFileSystemPolicyRequest as Schemas_DeleteFileSystemPolicyRequest,
  DeleteFileSystemRequest as Schemas_DeleteFileSystemRequest,
  DeleteMountTargetRequest as Schemas_DeleteMountTargetRequest,
  GetAccessPointRequest as Schemas_GetAccessPointRequest,
  GetAccessPointResponseContent as Schemas_GetAccessPointResponseContent,
  GetFileSystemPolicyRequest as Schemas_GetFileSystemPolicyRequest,
  GetFileSystemPolicyResponseContent as Schemas_GetFileSystemPolicyResponseContent,
  GetFileSystemRequest as Schemas_GetFileSystemRequest,
  GetFileSystemResponseContent as Schemas_GetFileSystemResponseContent,
  GetMountTargetRequest as Schemas_GetMountTargetRequest,
  GetMountTargetResponseContent as Schemas_GetMountTargetResponseContent,
  GetSynchronizationConfigurationRequest as Schemas_GetSynchronizationConfigurationRequest,
  GetSynchronizationConfigurationResponseContent as Schemas_GetSynchronizationConfigurationResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListAccessPointsRequest as Schemas_ListAccessPointsRequest,
  ListAccessPointsResponseContent as Schemas_ListAccessPointsResponseContent,
  ListFileSystemsRequest as Schemas_ListFileSystemsRequest,
  ListFileSystemsResponseContent as Schemas_ListFileSystemsResponseContent,
  ListMountTargetsRequest as Schemas_ListMountTargetsRequest,
  ListMountTargetsResponseContent as Schemas_ListMountTargetsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  PutFileSystemPolicyRequest as Schemas_PutFileSystemPolicyRequest,
  PutSynchronizationConfigurationRequest as Schemas_PutSynchronizationConfigurationRequest,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateMountTargetRequest as Schemas_UpdateMountTargetRequest,
  UpdateMountTargetResponseContent as Schemas_UpdateMountTargetResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const s3FilesService: AwsServiceDefinition = {
  service: "com.amazonaws.s3files#S3Files",
  version: "2025-05-05",
  protocol: "restJson1",
  signingName: "s3files",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://s3files.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://s3files.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://s3files.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://s3files.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://s3files.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://s3files.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://s3files-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://s3files-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://s3files-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://s3files-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://s3files-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://s3files-fips.{region}.api.amazonwebservices.eu",
      },
    ],
    dualStack: [],
    fipsDualStack: [],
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

const s3FilesErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const s3FilesErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const s3FilesErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const s3FilesErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const s3FilesErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const s3FilesErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const createAccessPointOperation = () =>
  ({
    name: "CreateAccessPoint",
    method: "PUT",
    path: "/access-points",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateAccessPointRequest.mapFields(
        FxStruct_pick([
          "posixUser",
          "fileSystemId",
          "clientToken",
          "rootDirectory",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateAccessPointRequest,
    output: Schemas_CreateAccessPointResponseContent,
    errors: [
      s3FilesErrorConflictException,
      s3FilesErrorInternalServerException,
      s3FilesErrorResourceNotFoundException,
      s3FilesErrorServiceQuotaExceededException,
      s3FilesErrorValidationException,
      s3FilesErrorThrottlingException,
    ],
  }) as const;

const createFileSystemOperation = () =>
  ({
    name: "CreateFileSystem",
    method: "PUT",
    path: "/file-systems",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateFileSystemRequest.mapFields(
        FxStruct_pick([
          "bucket",
          "prefix",
          "clientToken",
          "roleArn",
          "kmsKeyId",
          "acceptBucketWarning",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateFileSystemRequest,
    output: Schemas_CreateFileSystemResponseContent,
    errors: [
      s3FilesErrorConflictException,
      s3FilesErrorInternalServerException,
      s3FilesErrorResourceNotFoundException,
      s3FilesErrorServiceQuotaExceededException,
      s3FilesErrorValidationException,
      s3FilesErrorThrottlingException,
    ],
  }) as const;

const createMountTargetOperation = () =>
  ({
    name: "CreateMountTarget",
    method: "PUT",
    path: "/mount-targets",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateMountTargetRequest.mapFields(
        FxStruct_pick([
          "subnetId",
          "ipv6Address",
          "fileSystemId",
          "ipv4Address",
          "securityGroups",
          "ipAddressType",
        ]),
      ),
    },
    input: Schemas_CreateMountTargetRequest,
    output: Schemas_CreateMountTargetResponseContent,
    errors: [
      s3FilesErrorConflictException,
      s3FilesErrorInternalServerException,
      s3FilesErrorResourceNotFoundException,
      s3FilesErrorServiceQuotaExceededException,
      s3FilesErrorValidationException,
      s3FilesErrorThrottlingException,
    ],
  }) as const;

const deleteAccessPointOperation = () =>
  ({
    name: "DeleteAccessPoint",
    method: "DELETE",
    path: "/access-points/:accessPointId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteAccessPointRequest.mapFields(
        FxStruct_pick(["accessPointId"]),
      ),
    },
    input: Schemas_DeleteAccessPointRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      s3FilesErrorConflictException,
      s3FilesErrorInternalServerException,
      s3FilesErrorResourceNotFoundException,
      s3FilesErrorValidationException,
      s3FilesErrorThrottlingException,
    ],
  }) as const;

const deleteFileSystemOperation = () =>
  ({
    name: "DeleteFileSystem",
    method: "DELETE",
    path: "/file-systems/:fileSystemId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteFileSystemRequest.mapFields(
        FxStruct_pick(["fileSystemId"]),
      ),
      query: Schemas_DeleteFileSystemRequest.mapFields(
        FxStruct_pick(["forceDelete"]),
      ),
    },
    input: Schemas_DeleteFileSystemRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      s3FilesErrorConflictException,
      s3FilesErrorInternalServerException,
      s3FilesErrorResourceNotFoundException,
      s3FilesErrorValidationException,
      s3FilesErrorThrottlingException,
    ],
  }) as const;

const deleteFileSystemPolicyOperation = () =>
  ({
    name: "DeleteFileSystemPolicy",
    method: "DELETE",
    path: "/file-systems/:fileSystemId/policy",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteFileSystemPolicyRequest.mapFields(
        FxStruct_pick(["fileSystemId"]),
      ),
    },
    input: Schemas_DeleteFileSystemPolicyRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      s3FilesErrorInternalServerException,
      s3FilesErrorResourceNotFoundException,
      s3FilesErrorValidationException,
      s3FilesErrorThrottlingException,
    ],
  }) as const;

const deleteMountTargetOperation = () =>
  ({
    name: "DeleteMountTarget",
    method: "DELETE",
    path: "/mount-targets/:mountTargetId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteMountTargetRequest.mapFields(
        FxStruct_pick(["mountTargetId"]),
      ),
    },
    input: Schemas_DeleteMountTargetRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      s3FilesErrorConflictException,
      s3FilesErrorInternalServerException,
      s3FilesErrorResourceNotFoundException,
      s3FilesErrorValidationException,
      s3FilesErrorThrottlingException,
    ],
  }) as const;

const getAccessPointOperation = () =>
  ({
    name: "GetAccessPoint",
    method: "GET",
    path: "/access-points/:accessPointId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAccessPointRequest.mapFields(
        FxStruct_pick(["accessPointId"]),
      ),
    },
    input: Schemas_GetAccessPointRequest,
    output: Schemas_GetAccessPointResponseContent,
    errors: [
      s3FilesErrorInternalServerException,
      s3FilesErrorResourceNotFoundException,
      s3FilesErrorValidationException,
      s3FilesErrorThrottlingException,
    ],
  }) as const;

const getFileSystemOperation = () =>
  ({
    name: "GetFileSystem",
    method: "GET",
    path: "/file-systems/:fileSystemId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetFileSystemRequest.mapFields(
        FxStruct_pick(["fileSystemId"]),
      ),
    },
    input: Schemas_GetFileSystemRequest,
    output: Schemas_GetFileSystemResponseContent,
    errors: [
      s3FilesErrorInternalServerException,
      s3FilesErrorResourceNotFoundException,
      s3FilesErrorValidationException,
      s3FilesErrorThrottlingException,
    ],
  }) as const;

const getFileSystemPolicyOperation = () =>
  ({
    name: "GetFileSystemPolicy",
    method: "GET",
    path: "/file-systems/:fileSystemId/policy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetFileSystemPolicyRequest.mapFields(
        FxStruct_pick(["fileSystemId"]),
      ),
    },
    input: Schemas_GetFileSystemPolicyRequest,
    output: Schemas_GetFileSystemPolicyResponseContent,
    errors: [
      s3FilesErrorInternalServerException,
      s3FilesErrorResourceNotFoundException,
      s3FilesErrorValidationException,
      s3FilesErrorThrottlingException,
    ],
  }) as const;

const getMountTargetOperation = () =>
  ({
    name: "GetMountTarget",
    method: "GET",
    path: "/mount-targets/:mountTargetId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetMountTargetRequest.mapFields(
        FxStruct_pick(["mountTargetId"]),
      ),
    },
    input: Schemas_GetMountTargetRequest,
    output: Schemas_GetMountTargetResponseContent,
    errors: [
      s3FilesErrorInternalServerException,
      s3FilesErrorResourceNotFoundException,
      s3FilesErrorValidationException,
      s3FilesErrorThrottlingException,
    ],
  }) as const;

const getSynchronizationConfigurationOperation = () =>
  ({
    name: "GetSynchronizationConfiguration",
    method: "GET",
    path: "/file-systems/:fileSystemId/synchronization-configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSynchronizationConfigurationRequest.mapFields(
        FxStruct_pick(["fileSystemId"]),
      ),
    },
    input: Schemas_GetSynchronizationConfigurationRequest,
    output: Schemas_GetSynchronizationConfigurationResponseContent,
    errors: [
      s3FilesErrorInternalServerException,
      s3FilesErrorResourceNotFoundException,
      s3FilesErrorValidationException,
      s3FilesErrorThrottlingException,
    ],
  }) as const;

const listAccessPointsOperation = () =>
  ({
    name: "ListAccessPoints",
    method: "GET",
    path: "/access-points",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListAccessPointsRequest.mapFields(
        FxStruct_pick(["fileSystemId", "maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListAccessPointsRequest,
    output: Schemas_ListAccessPointsResponseContent,
    errors: [
      s3FilesErrorInternalServerException,
      s3FilesErrorResourceNotFoundException,
      s3FilesErrorValidationException,
      s3FilesErrorThrottlingException,
    ],
  }) as const;

const listFileSystemsOperation = () =>
  ({
    name: "ListFileSystems",
    method: "GET",
    path: "/file-systems",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListFileSystemsRequest.mapFields(
        FxStruct_pick(["bucket", "maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListFileSystemsRequest,
    output: Schemas_ListFileSystemsResponseContent,
    errors: [
      s3FilesErrorInternalServerException,
      s3FilesErrorValidationException,
      s3FilesErrorThrottlingException,
    ],
  }) as const;

const listMountTargetsOperation = () =>
  ({
    name: "ListMountTargets",
    method: "GET",
    path: "/mount-targets",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListMountTargetsRequest.mapFields(
        FxStruct_pick([
          "fileSystemId",
          "maxResults",
          "nextToken",
          "accessPointId",
        ]),
      ),
    },
    input: Schemas_ListMountTargetsRequest,
    output: Schemas_ListMountTargetsResponseContent,
    errors: [
      s3FilesErrorInternalServerException,
      s3FilesErrorResourceNotFoundException,
      s3FilesErrorValidationException,
      s3FilesErrorThrottlingException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/resource-tags/:resourceId",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["resourceId"]),
      ),
      query: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          maxResults: "MaxResults",
          nextToken: "NextToken",
        }),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      s3FilesErrorInternalServerException,
      s3FilesErrorResourceNotFoundException,
      s3FilesErrorValidationException,
      s3FilesErrorThrottlingException,
    ],
  }) as const;

const putFileSystemPolicyOperation = () =>
  ({
    name: "PutFileSystemPolicy",
    method: "PUT",
    path: "/file-systems/:fileSystemId/policy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutFileSystemPolicyRequest.mapFields(
        FxStruct_pick(["fileSystemId"]),
      ),
      payload: Schemas_PutFileSystemPolicyRequest.mapFields(
        FxStruct_pick(["policy"]),
      ),
    },
    input: Schemas_PutFileSystemPolicyRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      s3FilesErrorInternalServerException,
      s3FilesErrorResourceNotFoundException,
      s3FilesErrorValidationException,
      s3FilesErrorThrottlingException,
    ],
  }) as const;

const putSynchronizationConfigurationOperation = () =>
  ({
    name: "PutSynchronizationConfiguration",
    method: "PUT",
    path: "/file-systems/:fileSystemId/synchronization-configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutSynchronizationConfigurationRequest.mapFields(
        FxStruct_pick(["fileSystemId"]),
      ),
      payload: Schemas_PutSynchronizationConfigurationRequest.mapFields(
        FxStruct_pick([
          "importDataRules",
          "latestVersionNumber",
          "expirationDataRules",
        ]),
      ),
    },
    input: Schemas_PutSynchronizationConfigurationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      s3FilesErrorConflictException,
      s3FilesErrorInternalServerException,
      s3FilesErrorResourceNotFoundException,
      s3FilesErrorValidationException,
      s3FilesErrorThrottlingException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/resource-tags/:resourceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["resourceId"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      s3FilesErrorInternalServerException,
      s3FilesErrorResourceNotFoundException,
      s3FilesErrorValidationException,
      s3FilesErrorThrottlingException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/resource-tags/:resourceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["resourceId"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      s3FilesErrorInternalServerException,
      s3FilesErrorResourceNotFoundException,
      s3FilesErrorValidationException,
      s3FilesErrorThrottlingException,
    ],
  }) as const;

const updateMountTargetOperation = () =>
  ({
    name: "UpdateMountTarget",
    method: "PUT",
    path: "/mount-targets/:mountTargetId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateMountTargetRequest.mapFields(
        FxStruct_pick(["mountTargetId"]),
      ),
      payload: Schemas_UpdateMountTargetRequest.mapFields(
        FxStruct_pick(["securityGroups"]),
      ),
    },
    input: Schemas_UpdateMountTargetRequest,
    output: Schemas_UpdateMountTargetResponseContent,
    errors: [
      s3FilesErrorInternalServerException,
      s3FilesErrorResourceNotFoundException,
      s3FilesErrorValidationException,
      s3FilesErrorThrottlingException,
    ],
  }) as const;

/** Creates an S3 File System Access Point for application-specific access with POSIX user identity and root directory enforcement. Access points provide a way to manage access to shared datasets in multi-tenant scenarios. */
export const makeCreateAccessPoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3FilesService)(createAccessPointOperation()),
  );

/** Creates an S3 File System resource scoped to a bucket or prefix within a bucket, enabling file system access to S3 data. To create a file system, you need an S3 bucket and an IAM role that grants the service permission to access the bucket. */
export const makeCreateFileSystem = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3FilesService)(createFileSystemOperation()),
  );

/** Creates a mount target resource as an endpoint for mounting the S3 File System from compute resources in a specific Availability Zone and VPC. Mount targets provide network access to the file system. */
export const makeCreateMountTarget = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3FilesService)(createMountTargetOperation()),
  );

/** Deletes an S3 File System Access Point. This operation is irreversible. Success means AWS accepted the request. */
export const makeDeleteAccessPoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3FilesService)(deleteAccessPointOperation()),
  );

/** Deletes an S3 File System. You can optionally force deletion of a file system that has pending export data. Success means AWS accepted the request. */
export const makeDeleteFileSystem = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3FilesService)(deleteFileSystemOperation()),
  );

/** Deletes the IAM resource policy of an S3 File System. Success means AWS accepted the request. */
export const makeDeleteFileSystemPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3FilesService)(deleteFileSystemPolicyOperation()),
  );

/** Deletes the specified mount target. This operation is irreversible. Success means AWS accepted the request. */
export const makeDeleteMountTarget = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3FilesService)(deleteMountTargetOperation()),
  );

/** Returns resource information for an S3 File System Access Point. */
export const makeGetAccessPoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3FilesService)(getAccessPointOperation()),
  );

/** Returns resource information for the specified S3 File System including status, configuration, and metadata. */
export const makeGetFileSystem = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3FilesService)(getFileSystemOperation()),
  );

/** Returns the IAM resource policy of an S3 File System. */
export const makeGetFileSystemPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3FilesService)(getFileSystemPolicyOperation()),
  );

/** Returns detailed resource information for the specified mount target including network configuration. */
export const makeGetMountTarget = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3FilesService)(getMountTargetOperation()),
  );

/** Returns the synchronization configuration for the specified S3 File System, including import data rules and expiration data rules. */
export const makeGetSynchronizationConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3FilesService)(
      getSynchronizationConfigurationOperation(),
    ),
  );

/** Returns resource information for all S3 File System Access Points associated with the specified S3 File System. This call returns one page. Use listAccessPointsPages to read subsequent pages. */
export const makeListAccessPoints = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3FilesService)(listAccessPointsOperation()),
  );

/** Returns a list of all S3 File Systems owned by the account with optional filtering by bucket. This call returns one page. Use listFileSystemsPages to read subsequent pages. */
export const makeListFileSystems = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3FilesService)(listFileSystemsOperation()),
  );

/** Returns resource information for all mount targets with optional filtering by file system, access point, and VPC. This call returns one page. Use listMountTargetsPages to read subsequent pages. */
export const makeListMountTargets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3FilesService)(listMountTargetsOperation()),
  );

/** Lists all tags for S3 Files resources. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3FilesService)(listTagsForResourceOperation()),
  );

/** Creates or replaces the IAM resource policy for an S3 File System to control access permissions. Success means AWS accepted the request. */
export const makePutFileSystemPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3FilesService)(putFileSystemPolicyOperation()),
  );

/** Creates or updates the synchronization configuration for the specified S3 File System, including import data rules and expiration data rules. Success means AWS accepted the request. */
export const makePutSynchronizationConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3FilesService)(
      putSynchronizationConfigurationOperation(),
    ),
  );

/** Creates tags for S3 Files resources using standard Amazon Web Services tagging APIs. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3FilesService)(tagResourceOperation()),
  );

/** Removes tags from S3 Files resources. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3FilesService)(untagResourceOperation()),
  );

/** Updates the mount target resource, specifically security group configurations. */
export const makeUpdateMountTarget = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3FilesService)(updateMountTargetOperation()),
  );

/** The makeS3FilesClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeS3FilesClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(s3FilesService);
    const bindOperationPages = aws.bindOperationPages(s3FilesService);
    const listAccessPointsOperationDefinition = listAccessPointsOperation();
    const listFileSystemsOperationDefinition = listFileSystemsOperation();
    const listMountTargetsOperationDefinition = listMountTargetsOperation();
    const listTagsForResourceOperationDefinition =
      listTagsForResourceOperation();
    return {
      /** Creates an S3 File System Access Point for application-specific access with POSIX user identity and root directory enforcement. Access points provide a way to manage access to shared datasets in multi-tenant scenarios. */
      createAccessPoint: bindOperation(createAccessPointOperation()),
      /** Creates an S3 File System resource scoped to a bucket or prefix within a bucket, enabling file system access to S3 data. To create a file system, you need an S3 bucket and an IAM role that grants the service permission to access the bucket. */
      createFileSystem: bindOperation(createFileSystemOperation()),
      /** Creates a mount target resource as an endpoint for mounting the S3 File System from compute resources in a specific Availability Zone and VPC. Mount targets provide network access to the file system. */
      createMountTarget: bindOperation(createMountTargetOperation()),
      /** Deletes an S3 File System Access Point. This operation is irreversible. Success means AWS accepted the request. */
      deleteAccessPoint: bindOperation(deleteAccessPointOperation()),
      /** Deletes an S3 File System. You can optionally force deletion of a file system that has pending export data. Success means AWS accepted the request. */
      deleteFileSystem: bindOperation(deleteFileSystemOperation()),
      /** Deletes the IAM resource policy of an S3 File System. Success means AWS accepted the request. */
      deleteFileSystemPolicy: bindOperation(deleteFileSystemPolicyOperation()),
      /** Deletes the specified mount target. This operation is irreversible. Success means AWS accepted the request. */
      deleteMountTarget: bindOperation(deleteMountTargetOperation()),
      /** Returns resource information for an S3 File System Access Point. */
      getAccessPoint: bindOperation(getAccessPointOperation()),
      /** Returns resource information for the specified S3 File System including status, configuration, and metadata. */
      getFileSystem: bindOperation(getFileSystemOperation()),
      /** Returns the IAM resource policy of an S3 File System. */
      getFileSystemPolicy: bindOperation(getFileSystemPolicyOperation()),
      /** Returns detailed resource information for the specified mount target including network configuration. */
      getMountTarget: bindOperation(getMountTargetOperation()),
      /** Returns the synchronization configuration for the specified S3 File System, including import data rules and expiration data rules. */
      getSynchronizationConfiguration: bindOperation(
        getSynchronizationConfigurationOperation(),
      ),
      /** Returns resource information for all S3 File System Access Points associated with the specified S3 File System. This call returns one page. Use listAccessPointsPages to read subsequent pages. */
      listAccessPoints: bindOperation(listAccessPointsOperationDefinition),
      /** Returns a list of all S3 File Systems owned by the account with optional filtering by bucket. This call returns one page. Use listFileSystemsPages to read subsequent pages. */
      listFileSystems: bindOperation(listFileSystemsOperationDefinition),
      /** Returns resource information for all mount targets with optional filtering by file system, access point, and VPC. This call returns one page. Use listMountTargetsPages to read subsequent pages. */
      listMountTargets: bindOperation(listMountTargetsOperationDefinition),
      /** Lists all tags for S3 Files resources. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
      listTagsForResource: bindOperation(
        listTagsForResourceOperationDefinition,
      ),
      /** Creates or replaces the IAM resource policy for an S3 File System to control access permissions. Success means AWS accepted the request. */
      putFileSystemPolicy: bindOperation(putFileSystemPolicyOperation()),
      /** Creates or updates the synchronization configuration for the specified S3 File System, including import data rules and expiration data rules. Success means AWS accepted the request. */
      putSynchronizationConfiguration: bindOperation(
        putSynchronizationConfigurationOperation(),
      ),
      /** Creates tags for S3 Files resources using standard Amazon Web Services tagging APIs. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes tags from S3 Files resources. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the mount target resource, specifically security group configurations. */
      updateMountTarget: bindOperation(updateMountTargetOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAccessPointsPages: bindOperationPages(
        listAccessPointsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFileSystemsPages: bindOperationPages(
        listFileSystemsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMountTargetsPages: bindOperationPages(
        listMountTargetsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTagsForResourcePages: bindOperationPages(
        listTagsForResourceOperationDefinition,
      ),
    };
  },
);
