import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import { encodeKeys } from "effect/Schema";
import { pick } from "effect/Struct";
import {
  ConflictException,
  CreateAccessPointRequest,
  CreateAccessPointResponseContent,
  CreateFileSystemRequest,
  CreateFileSystemResponseContent,
  CreateMountSessionRequest,
  CreateMountSessionResponseContent,
  CreateMountTargetRequest,
  CreateMountTargetResponseContent,
  DeleteAccessPointRequest,
  DeleteFileSystemPolicyRequest,
  DeleteFileSystemRequest,
  DeleteMountTargetRequest,
  GetAccessPointRequest,
  GetAccessPointResponseContent,
  GetFileSystemPolicyRequest,
  GetFileSystemPolicyResponseContent,
  GetFileSystemRequest,
  GetFileSystemResponseContent,
  GetMountTargetRequest,
  GetMountTargetResponseContent,
  GetSynchronizationConfigurationRequest,
  GetSynchronizationConfigurationResponseContent,
  InternalServerException,
  ListAccessPointsRequest,
  ListAccessPointsResponseContent,
  ListFileSystemsRequest,
  ListFileSystemsResponseContent,
  ListMountTargetsRequest,
  ListMountTargetsResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  PutFileSystemPolicyRequest,
  PutSynchronizationConfigurationRequest,
  ResourceNotFoundException,
  ServiceQuotaExceededException,
  TagResourceRequest,
  ThrottlingException,
  UntagResourceRequest,
  UpdateMountTargetRequest,
  UpdateMountTargetResponseContent,
  ValidationException,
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
  schema: ConflictException,
};

const s3FilesErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: InternalServerException,
};

const s3FilesErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const s3FilesErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const s3FilesErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const s3FilesErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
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
      payload: CreateAccessPointRequest.mapFields(
        pick([
          "posixUser",
          "fileSystemId",
          "clientToken",
          "rootDirectory",
          "tags",
        ]),
      ),
    },
    input: CreateAccessPointRequest,
    output: CreateAccessPointResponseContent,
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
      payload: CreateFileSystemRequest.mapFields(
        pick([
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
    input: CreateFileSystemRequest,
    output: CreateFileSystemResponseContent,
    errors: [
      s3FilesErrorConflictException,
      s3FilesErrorInternalServerException,
      s3FilesErrorResourceNotFoundException,
      s3FilesErrorServiceQuotaExceededException,
      s3FilesErrorValidationException,
      s3FilesErrorThrottlingException,
    ],
  }) as const;

const createMountSessionOperation = () =>
  ({
    name: "CreateMountSession",
    method: "POST",
    path: "/file-systems/:fileSystemId/mount-sessions",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateMountSessionRequest.mapFields(pick(["fileSystemId"])),
      payload: CreateMountSessionRequest.mapFields(
        pick(["preferredAvailabilityZoneId", "networkOrigin"]),
      ),
    },
    input: CreateMountSessionRequest,
    output: CreateMountSessionResponseContent,
    errors: [
      s3FilesErrorConflictException,
      s3FilesErrorInternalServerException,
      s3FilesErrorResourceNotFoundException,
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
      payload: CreateMountTargetRequest.mapFields(
        pick([
          "subnetId",
          "ipv6Address",
          "fileSystemId",
          "ipv4Address",
          "securityGroups",
          "ipAddressType",
        ]),
      ),
    },
    input: CreateMountTargetRequest,
    output: CreateMountTargetResponseContent,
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
      params: DeleteAccessPointRequest.mapFields(pick(["accessPointId"])),
    },
    input: DeleteAccessPointRequest,
    output: Empty(204),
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
      params: DeleteFileSystemRequest.mapFields(pick(["fileSystemId"])),
      query: DeleteFileSystemRequest.mapFields(pick(["forceDelete"])),
    },
    input: DeleteFileSystemRequest,
    output: Empty(204),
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
      params: DeleteFileSystemPolicyRequest.mapFields(pick(["fileSystemId"])),
    },
    input: DeleteFileSystemPolicyRequest,
    output: Empty(204),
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
      params: DeleteMountTargetRequest.mapFields(pick(["mountTargetId"])),
    },
    input: DeleteMountTargetRequest,
    output: Empty(204),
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
      params: GetAccessPointRequest.mapFields(pick(["accessPointId"])),
    },
    input: GetAccessPointRequest,
    output: GetAccessPointResponseContent,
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
      params: GetFileSystemRequest.mapFields(pick(["fileSystemId"])),
    },
    input: GetFileSystemRequest,
    output: GetFileSystemResponseContent,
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
      params: GetFileSystemPolicyRequest.mapFields(pick(["fileSystemId"])),
    },
    input: GetFileSystemPolicyRequest,
    output: GetFileSystemPolicyResponseContent,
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
      params: GetMountTargetRequest.mapFields(pick(["mountTargetId"])),
    },
    input: GetMountTargetRequest,
    output: GetMountTargetResponseContent,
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
      params: GetSynchronizationConfigurationRequest.mapFields(
        pick(["fileSystemId"]),
      ),
    },
    input: GetSynchronizationConfigurationRequest,
    output: GetSynchronizationConfigurationResponseContent,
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
      query: ListAccessPointsRequest.mapFields(
        pick(["fileSystemId", "maxResults", "nextToken"]),
      ),
    },
    input: ListAccessPointsRequest,
    output: ListAccessPointsResponseContent,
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
      query: ListFileSystemsRequest.mapFields(
        pick(["bucket", "maxResults", "nextToken"]),
      ),
    },
    input: ListFileSystemsRequest,
    output: ListFileSystemsResponseContent,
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
      query: ListMountTargetsRequest.mapFields(
        pick(["fileSystemId", "maxResults", "nextToken", "accessPointId"]),
      ),
    },
    input: ListMountTargetsRequest,
    output: ListMountTargetsResponseContent,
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
      params: ListTagsForResourceRequest.mapFields(pick(["resourceId"])),
      query: ListTagsForResourceRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ).pipe(
        encodeKeys({
          maxResults: "MaxResults",
          nextToken: "NextToken",
        }),
      ),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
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
      params: PutFileSystemPolicyRequest.mapFields(pick(["fileSystemId"])),
      payload: PutFileSystemPolicyRequest.mapFields(pick(["policy"])),
    },
    input: PutFileSystemPolicyRequest,
    output: Empty(200),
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
      params: PutSynchronizationConfigurationRequest.mapFields(
        pick(["fileSystemId"]),
      ),
      payload: PutSynchronizationConfigurationRequest.mapFields(
        pick(["importDataRules", "latestVersionNumber", "expirationDataRules"]),
      ),
    },
    input: PutSynchronizationConfigurationRequest,
    output: Empty(200),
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
      params: TagResourceRequest.mapFields(pick(["resourceId"])),
      payload: TagResourceRequest.mapFields(pick(["tags"])),
    },
    input: TagResourceRequest,
    output: Empty(200),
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
      params: UntagResourceRequest.mapFields(pick(["resourceId"])),
      query: UntagResourceRequest.mapFields(pick(["tagKeys"])),
    },
    input: UntagResourceRequest,
    output: Empty(200),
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
      params: UpdateMountTargetRequest.mapFields(pick(["mountTargetId"])),
      payload: UpdateMountTargetRequest.mapFields(pick(["securityGroups"])),
    },
    input: UpdateMountTargetRequest,
    output: UpdateMountTargetResponseContent,
    errors: [
      s3FilesErrorInternalServerException,
      s3FilesErrorResourceNotFoundException,
      s3FilesErrorValidationException,
      s3FilesErrorThrottlingException,
    ],
  }) as const;

/** Creates an S3 File System Access Point for application-specific access with POSIX user identity and root directory enforcement. Access points provide a way to manage access to shared datasets in multi-tenant scenarios. */
export const makeCreateAccessPoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3FilesService)(createAccessPointOperation()),
  );

/** Creates an S3 File System resource scoped to a bucket or prefix within a bucket, enabling file system access to S3 data. To create a file system, you need an S3 bucket and an IAM role that grants the service permission to access the bucket. */
export const makeCreateFileSystem = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3FilesService)(createFileSystemOperation()),
  );

/** Creates a mount session for an S3 File System and returns a set of endpoints that you can use to mount the file system. Each endpoint includes an IP address, a port, and a mount token that a client presents when it connects to the endpoint. */
export const makeCreateMountSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3FilesService)(createMountSessionOperation()),
  );

/** Creates a mount target resource as an endpoint for mounting the S3 File System from compute resources in a specific Availability Zone and VPC. Mount targets provide network access to the file system. */
export const makeCreateMountTarget = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3FilesService)(createMountTargetOperation()),
  );

/** Deletes an S3 File System Access Point. This operation is irreversible. Success means AWS accepted the request. */
export const makeDeleteAccessPoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3FilesService)(deleteAccessPointOperation()),
  );

/** Deletes an S3 File System. You can optionally force deletion of a file system that has pending export data. Success means AWS accepted the request. */
export const makeDeleteFileSystem = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3FilesService)(deleteFileSystemOperation()),
  );

/** Deletes the IAM resource policy of an S3 File System. Success means AWS accepted the request. */
export const makeDeleteFileSystemPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3FilesService)(deleteFileSystemPolicyOperation()),
  );

/** Deletes the specified mount target. This operation is irreversible. Success means AWS accepted the request. */
export const makeDeleteMountTarget = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3FilesService)(deleteMountTargetOperation()),
  );

/** Returns resource information for an S3 File System Access Point. */
export const makeGetAccessPoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3FilesService)(getAccessPointOperation()),
  );

/** Returns resource information for the specified S3 File System including status, configuration, and metadata. */
export const makeGetFileSystem = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3FilesService)(getFileSystemOperation()),
  );

/** Returns the IAM resource policy of an S3 File System. */
export const makeGetFileSystemPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3FilesService)(getFileSystemPolicyOperation()),
  );

/** Returns detailed resource information for the specified mount target including network configuration. */
export const makeGetMountTarget = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3FilesService)(getMountTargetOperation()),
  );

/** Returns the synchronization configuration for the specified S3 File System, including import data rules and expiration data rules. */
export const makeGetSynchronizationConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3FilesService)(
      getSynchronizationConfigurationOperation(),
    ),
  );

/** Returns resource information for all S3 File System Access Points associated with the specified S3 File System. This call returns one page. Use listAccessPointsPages to read subsequent pages. */
export const makeListAccessPoints = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3FilesService)(listAccessPointsOperation()),
  );

/** Returns a list of all S3 File Systems owned by the account with optional filtering by bucket. This call returns one page. Use listFileSystemsPages to read subsequent pages. */
export const makeListFileSystems = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3FilesService)(listFileSystemsOperation()),
  );

/** Returns resource information for all mount targets with optional filtering by file system, access point, and VPC. This call returns one page. Use listMountTargetsPages to read subsequent pages. */
export const makeListMountTargets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3FilesService)(listMountTargetsOperation()),
  );

/** Lists all tags for S3 Files resources. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3FilesService)(listTagsForResourceOperation()),
  );

/** Creates or replaces the IAM resource policy for an S3 File System to control access permissions. Success means AWS accepted the request. */
export const makePutFileSystemPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3FilesService)(putFileSystemPolicyOperation()),
  );

/** Creates or updates the synchronization configuration for the specified S3 File System, including import data rules and expiration data rules. Success means AWS accepted the request. */
export const makePutSynchronizationConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3FilesService)(
      putSynchronizationConfigurationOperation(),
    ),
  );

/** Creates tags for S3 Files resources using standard Amazon Web Services tagging APIs. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3FilesService)(tagResourceOperation()),
  );

/** Removes tags from S3 Files resources. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3FilesService)(untagResourceOperation()),
  );

/** Updates the mount target resource, specifically security group configurations. */
export const makeUpdateMountTarget = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3FilesService)(updateMountTargetOperation()),
  );

/** The makeS3FilesClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeS3FilesClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(s3FilesService);
  const bindOperationPages = aws.bindOperationPages(s3FilesService);
  const listAccessPointsOperationDefinition = listAccessPointsOperation();
  const listFileSystemsOperationDefinition = listFileSystemsOperation();
  const listMountTargetsOperationDefinition = listMountTargetsOperation();
  const listTagsForResourceOperationDefinition = listTagsForResourceOperation();
  return {
    /** Creates an S3 File System Access Point for application-specific access with POSIX user identity and root directory enforcement. Access points provide a way to manage access to shared datasets in multi-tenant scenarios. */
    createAccessPoint: bindOperation(createAccessPointOperation()),
    /** Creates an S3 File System resource scoped to a bucket or prefix within a bucket, enabling file system access to S3 data. To create a file system, you need an S3 bucket and an IAM role that grants the service permission to access the bucket. */
    createFileSystem: bindOperation(createFileSystemOperation()),
    /** Creates a mount session for an S3 File System and returns a set of endpoints that you can use to mount the file system. Each endpoint includes an IP address, a port, and a mount token that a client presents when it connects to the endpoint. */
    createMountSession: bindOperation(createMountSessionOperation()),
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
    listTagsForResource: bindOperation(listTagsForResourceOperationDefinition),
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
});
