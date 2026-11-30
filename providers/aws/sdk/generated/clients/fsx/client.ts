import { AwsClient } from "@nomoss/aws";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws/http-operation";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import { HttpApiSchema } from "effect/http-api";
import {
  AccessPointAlreadyOwnedByYou,
  ActiveDirectoryError,
  AssociateFileSystemAliasesRequest,
  AssociateFileSystemAliasesResponse,
  BackupBeingCopied,
  BackupInProgress,
  BackupNotFound,
  BackupRestoring,
  BadRequest,
  CancelDataRepositoryTaskRequest,
  CancelDataRepositoryTaskResponse,
  CopyBackupRequest,
  CopyBackupResponse,
  CopySnapshotAndUpdateVolumeRequest,
  CopySnapshotAndUpdateVolumeResponse,
  CreateAndAttachS3AccessPointRequest,
  CreateAndAttachS3AccessPointResponse,
  CreateBackupRequest,
  CreateBackupResponse,
  CreateDataRepositoryAssociationRequest,
  CreateDataRepositoryAssociationResponse,
  CreateDataRepositoryTaskRequest,
  CreateDataRepositoryTaskResponse,
  CreateFileCacheRequest,
  CreateFileCacheResponse,
  CreateFileSystemFromBackupRequest,
  CreateFileSystemFromBackupResponse,
  CreateFileSystemRequest,
  CreateFileSystemResponse,
  CreateSnapshotRequest,
  CreateSnapshotResponse,
  CreateStorageVirtualMachineRequest,
  CreateStorageVirtualMachineResponse,
  CreateVolumeFromBackupRequest,
  CreateVolumeFromBackupResponse,
  CreateVolumeRequest,
  CreateVolumeResponse,
  DataRepositoryAssociationNotFound,
  DataRepositoryTaskEnded,
  DataRepositoryTaskExecuting,
  DataRepositoryTaskNotFound,
  DeleteBackupRequest,
  DeleteBackupResponse,
  DeleteDataRepositoryAssociationRequest,
  DeleteDataRepositoryAssociationResponse,
  DeleteFileCacheRequest,
  DeleteFileCacheResponse,
  DeleteFileSystemRequest,
  DeleteFileSystemResponse,
  DeleteSnapshotRequest,
  DeleteSnapshotResponse,
  DeleteStorageVirtualMachineRequest,
  DeleteStorageVirtualMachineResponse,
  DeleteVolumeRequest,
  DeleteVolumeResponse,
  DescribeBackupsRequest,
  DescribeBackupsResponse,
  DescribeDataRepositoryAssociationsRequest,
  DescribeDataRepositoryAssociationsResponse,
  DescribeDataRepositoryTasksRequest,
  DescribeDataRepositoryTasksResponse,
  DescribeFileCachesRequest,
  DescribeFileCachesResponse,
  DescribeFileSystemAliasesRequest,
  DescribeFileSystemAliasesResponse,
  DescribeFileSystemsRequest,
  DescribeFileSystemsResponse,
  DescribeS3AccessPointAttachmentsRequest,
  DescribeS3AccessPointAttachmentsResponse,
  DescribeSharedVpcConfigurationRequest,
  DescribeSharedVpcConfigurationResponse,
  DescribeSnapshotsRequest,
  DescribeSnapshotsResponse,
  DescribeStorageVirtualMachinesRequest,
  DescribeStorageVirtualMachinesResponse,
  DescribeVolumesRequest,
  DescribeVolumesResponse,
  DetachAndDeleteS3AccessPointRequest,
  DetachAndDeleteS3AccessPointResponse,
  DisassociateFileSystemAliasesRequest,
  DisassociateFileSystemAliasesResponse,
  FileCacheNotFound,
  FileSystemNotFound,
  IncompatibleParameterError,
  IncompatibleRegionForMultiAZ,
  InternalServerError,
  InvalidAccessPoint,
  InvalidDataRepositoryType,
  InvalidDestinationKmsKey,
  InvalidExportPath,
  InvalidImportPath,
  InvalidNetworkSettings,
  InvalidPerUnitStorageThroughput,
  InvalidRegion,
  InvalidRequest,
  InvalidSourceKmsKey,
  ListTagsForResourceRequest,
  ListTagsForResourceResponse,
  MissingFileCacheConfiguration,
  MissingFileSystemConfiguration,
  MissingVolumeConfiguration,
  NotServiceResourceError,
  ReleaseFileSystemNfsV3LocksRequest,
  ReleaseFileSystemNfsV3LocksResponse,
  ResourceDoesNotSupportTagging,
  ResourceNotFound,
  RestoreVolumeFromSnapshotRequest,
  RestoreVolumeFromSnapshotResponse,
  S3AccessPointAttachmentNotFound,
  ServiceLimitExceeded,
  SnapshotNotFound,
  SourceBackupUnavailable,
  StartMisconfiguredStateRecoveryRequest,
  StartMisconfiguredStateRecoveryResponse,
  StorageVirtualMachineNotFound,
  TagResourceRequest,
  TooManyAccessPoints,
  UnsupportedOperation,
  UntagResourceRequest,
  UpdateDataRepositoryAssociationRequest,
  UpdateDataRepositoryAssociationResponse,
  UpdateFileCacheRequest,
  UpdateFileCacheResponse,
  UpdateFileSystemRequest,
  UpdateFileSystemResponse,
  UpdateSharedVpcConfigurationRequest,
  UpdateSharedVpcConfigurationResponse,
  UpdateSnapshotRequest,
  UpdateSnapshotResponse,
  UpdateStorageVirtualMachineRequest,
  UpdateStorageVirtualMachineResponse,
  UpdateVolumeRequest,
  UpdateVolumeResponse,
  VolumeNotFound,
} from "./schemas.js";

export const fSxService: AwsServiceDefinition = {
  service: "com.amazonaws.fsx#AWSSimbaAPIService_v20180301",
  version: "2018-03-01",
  protocol: "awsJson1_1",
  signingName: "fsx",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://fsx.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://fsx.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://fsx.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://fsx.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://fsx.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://fsx.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://fsx-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://fsx-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://fsx-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://fsx-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://fsx-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://fsx-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://fsx.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://fsx.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://fsx.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://fsx.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://fsx.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://fsx.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://fsx-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://fsx-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://fsx-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://fsx-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://fsx-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://fsx-fips.{region}.api.amazonwebservices.eu",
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

const fSxErrors = {
  BadRequest: {
    name: "BadRequest",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: BadRequest,
  },
  FileSystemNotFound: {
    name: "FileSystemNotFound",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: FileSystemNotFound,
  },
  InternalServerError: {
    name: "InternalServerError",
    fault: "server",
    httpStatus: 500,
    retryable: null,
    schema: InternalServerError,
  },
  DataRepositoryTaskEnded: {
    name: "DataRepositoryTaskEnded",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DataRepositoryTaskEnded,
  },
  DataRepositoryTaskNotFound: {
    name: "DataRepositoryTaskNotFound",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DataRepositoryTaskNotFound,
  },
  UnsupportedOperation: {
    name: "UnsupportedOperation",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: UnsupportedOperation,
  },
  BackupNotFound: {
    name: "BackupNotFound",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: BackupNotFound,
  },
  IncompatibleParameterError: {
    name: "IncompatibleParameterError",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: IncompatibleParameterError,
  },
  IncompatibleRegionForMultiAZ: {
    name: "IncompatibleRegionForMultiAZ",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: IncompatibleRegionForMultiAZ,
  },
  InvalidDestinationKmsKey: {
    name: "InvalidDestinationKmsKey",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidDestinationKmsKey,
  },
  InvalidRegion: {
    name: "InvalidRegion",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidRegion,
  },
  InvalidSourceKmsKey: {
    name: "InvalidSourceKmsKey",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidSourceKmsKey,
  },
  ServiceLimitExceeded: {
    name: "ServiceLimitExceeded",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ServiceLimitExceeded,
  },
  SourceBackupUnavailable: {
    name: "SourceBackupUnavailable",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: SourceBackupUnavailable,
  },
  InvalidAccessPoint: {
    name: "InvalidAccessPoint",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidAccessPoint,
  },
  InvalidRequest: {
    name: "InvalidRequest",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidRequest,
  },
  TooManyAccessPoints: {
    name: "TooManyAccessPoints",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: TooManyAccessPoints,
  },
  VolumeNotFound: {
    name: "VolumeNotFound",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: VolumeNotFound,
  },
  AccessPointAlreadyOwnedByYou: {
    name: "AccessPointAlreadyOwnedByYou",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: AccessPointAlreadyOwnedByYou,
  },
  BackupInProgress: {
    name: "BackupInProgress",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: BackupInProgress,
  },
  DataRepositoryTaskExecuting: {
    name: "DataRepositoryTaskExecuting",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DataRepositoryTaskExecuting,
  },
  InvalidNetworkSettings: {
    name: "InvalidNetworkSettings",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidNetworkSettings,
  },
  InvalidPerUnitStorageThroughput: {
    name: "InvalidPerUnitStorageThroughput",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidPerUnitStorageThroughput,
  },
  MissingFileCacheConfiguration: {
    name: "MissingFileCacheConfiguration",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: MissingFileCacheConfiguration,
  },
  ActiveDirectoryError: {
    name: "ActiveDirectoryError",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ActiveDirectoryError,
  },
  InvalidExportPath: {
    name: "InvalidExportPath",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidExportPath,
  },
  InvalidImportPath: {
    name: "InvalidImportPath",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidImportPath,
  },
  MissingFileSystemConfiguration: {
    name: "MissingFileSystemConfiguration",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: MissingFileSystemConfiguration,
  },
  MissingVolumeConfiguration: {
    name: "MissingVolumeConfiguration",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: MissingVolumeConfiguration,
  },
  StorageVirtualMachineNotFound: {
    name: "StorageVirtualMachineNotFound",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: StorageVirtualMachineNotFound,
  },
  BackupBeingCopied: {
    name: "BackupBeingCopied",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: BackupBeingCopied,
  },
  BackupRestoring: {
    name: "BackupRestoring",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: BackupRestoring,
  },
  DataRepositoryAssociationNotFound: {
    name: "DataRepositoryAssociationNotFound",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DataRepositoryAssociationNotFound,
  },
  FileCacheNotFound: {
    name: "FileCacheNotFound",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: FileCacheNotFound,
  },
  SnapshotNotFound: {
    name: "SnapshotNotFound",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: SnapshotNotFound,
  },
  InvalidDataRepositoryType: {
    name: "InvalidDataRepositoryType",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidDataRepositoryType,
  },
  S3AccessPointAttachmentNotFound: {
    name: "S3AccessPointAttachmentNotFound",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: S3AccessPointAttachmentNotFound,
  },
  NotServiceResourceError: {
    name: "NotServiceResourceError",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: NotServiceResourceError,
  },
  ResourceDoesNotSupportTagging: {
    name: "ResourceDoesNotSupportTagging",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ResourceDoesNotSupportTagging,
  },
  ResourceNotFound: {
    name: "ResourceNotFound",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ResourceNotFound,
  },
};

const associateFileSystemAliasesOperation = {
  name: "AssociateFileSystemAliases",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSSimbaAPIService_v20180301.AssociateFileSystemAliases",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: ["ClientRequestToken"],
  pagination: {},
  requestFields: {
    payload: AssociateFileSystemAliasesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AssociateFileSystemAliasesRequest,
  output: AssociateFileSystemAliasesResponse,
  errors: [
    fSxErrors.BadRequest,
    fSxErrors.FileSystemNotFound,
    fSxErrors.InternalServerError,
  ],
} as const;

const cancelDataRepositoryTaskOperation = {
  name: "CancelDataRepositoryTask",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSSimbaAPIService_v20180301.CancelDataRepositoryTask",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CancelDataRepositoryTaskRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CancelDataRepositoryTaskRequest,
  output: CancelDataRepositoryTaskResponse,
  errors: [
    fSxErrors.BadRequest,
    fSxErrors.DataRepositoryTaskEnded,
    fSxErrors.DataRepositoryTaskNotFound,
    fSxErrors.UnsupportedOperation,
    fSxErrors.InternalServerError,
  ],
} as const;

const copyBackupOperation = {
  name: "CopyBackup",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSSimbaAPIService_v20180301.CopyBackup",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: ["ClientRequestToken"],
  pagination: {},
  requestFields: {
    payload: CopyBackupRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CopyBackupRequest,
  output: CopyBackupResponse,
  errors: [
    fSxErrors.BackupNotFound,
    fSxErrors.BadRequest,
    fSxErrors.IncompatibleParameterError,
    fSxErrors.IncompatibleRegionForMultiAZ,
    fSxErrors.InvalidDestinationKmsKey,
    fSxErrors.InvalidRegion,
    fSxErrors.InvalidSourceKmsKey,
    fSxErrors.ServiceLimitExceeded,
    fSxErrors.SourceBackupUnavailable,
    fSxErrors.UnsupportedOperation,
    fSxErrors.InternalServerError,
  ],
} as const;

const copySnapshotAndUpdateVolumeOperation = {
  name: "CopySnapshotAndUpdateVolume",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSSimbaAPIService_v20180301.CopySnapshotAndUpdateVolume",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: ["ClientRequestToken"],
  pagination: {},
  requestFields: {
    payload: CopySnapshotAndUpdateVolumeRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CopySnapshotAndUpdateVolumeRequest,
  output: CopySnapshotAndUpdateVolumeResponse,
  errors: [
    fSxErrors.BadRequest,
    fSxErrors.IncompatibleParameterError,
    fSxErrors.ServiceLimitExceeded,
    fSxErrors.InternalServerError,
  ],
} as const;

const createAndAttachS3AccessPointOperation = {
  name: "CreateAndAttachS3AccessPoint",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSSimbaAPIService_v20180301.CreateAndAttachS3AccessPoint",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: ["ClientRequestToken"],
  pagination: {},
  requestFields: {
    payload: CreateAndAttachS3AccessPointRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateAndAttachS3AccessPointRequest,
  output: CreateAndAttachS3AccessPointResponse,
  errors: [
    fSxErrors.BadRequest,
    fSxErrors.IncompatibleParameterError,
    fSxErrors.InvalidAccessPoint,
    fSxErrors.InvalidRequest,
    fSxErrors.TooManyAccessPoints,
    fSxErrors.UnsupportedOperation,
    fSxErrors.VolumeNotFound,
    fSxErrors.AccessPointAlreadyOwnedByYou,
    fSxErrors.InternalServerError,
  ],
} as const;

const createBackupOperation = {
  name: "CreateBackup",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSSimbaAPIService_v20180301.CreateBackup",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: ["ClientRequestToken"],
  pagination: {},
  requestFields: {
    payload: CreateBackupRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateBackupRequest,
  output: CreateBackupResponse,
  errors: [
    fSxErrors.BackupInProgress,
    fSxErrors.BadRequest,
    fSxErrors.FileSystemNotFound,
    fSxErrors.IncompatibleParameterError,
    fSxErrors.ServiceLimitExceeded,
    fSxErrors.UnsupportedOperation,
    fSxErrors.VolumeNotFound,
    fSxErrors.InternalServerError,
  ],
} as const;

const createDataRepositoryAssociationOperation = {
  name: "CreateDataRepositoryAssociation",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AWSSimbaAPIService_v20180301.CreateDataRepositoryAssociation",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: ["ClientRequestToken"],
  pagination: {},
  requestFields: {
    payload: CreateDataRepositoryAssociationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateDataRepositoryAssociationRequest,
  output: CreateDataRepositoryAssociationResponse,
  errors: [
    fSxErrors.BadRequest,
    fSxErrors.FileSystemNotFound,
    fSxErrors.IncompatibleParameterError,
    fSxErrors.ServiceLimitExceeded,
    fSxErrors.UnsupportedOperation,
    fSxErrors.InternalServerError,
  ],
} as const;

const createDataRepositoryTaskOperation = {
  name: "CreateDataRepositoryTask",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSSimbaAPIService_v20180301.CreateDataRepositoryTask",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: ["ClientRequestToken"],
  pagination: {},
  requestFields: {
    payload: CreateDataRepositoryTaskRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateDataRepositoryTaskRequest,
  output: CreateDataRepositoryTaskResponse,
  errors: [
    fSxErrors.BadRequest,
    fSxErrors.DataRepositoryTaskExecuting,
    fSxErrors.FileSystemNotFound,
    fSxErrors.IncompatibleParameterError,
    fSxErrors.ServiceLimitExceeded,
    fSxErrors.UnsupportedOperation,
    fSxErrors.InternalServerError,
  ],
} as const;

const createFileCacheOperation = {
  name: "CreateFileCache",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSSimbaAPIService_v20180301.CreateFileCache",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: ["ClientRequestToken"],
  pagination: {},
  requestFields: {
    payload: CreateFileCacheRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateFileCacheRequest,
  output: CreateFileCacheResponse,
  errors: [
    fSxErrors.BadRequest,
    fSxErrors.IncompatibleParameterError,
    fSxErrors.InvalidNetworkSettings,
    fSxErrors.InvalidPerUnitStorageThroughput,
    fSxErrors.MissingFileCacheConfiguration,
    fSxErrors.ServiceLimitExceeded,
    fSxErrors.InternalServerError,
  ],
} as const;

const createFileSystemOperation = {
  name: "CreateFileSystem",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSSimbaAPIService_v20180301.CreateFileSystem",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: ["ClientRequestToken"],
  pagination: {},
  requestFields: {
    payload: CreateFileSystemRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateFileSystemRequest,
  output: CreateFileSystemResponse,
  errors: [
    fSxErrors.ActiveDirectoryError,
    fSxErrors.BadRequest,
    fSxErrors.IncompatibleParameterError,
    fSxErrors.InvalidExportPath,
    fSxErrors.InvalidImportPath,
    fSxErrors.InvalidNetworkSettings,
    fSxErrors.InvalidPerUnitStorageThroughput,
    fSxErrors.MissingFileSystemConfiguration,
    fSxErrors.ServiceLimitExceeded,
    fSxErrors.InternalServerError,
  ],
} as const;

const createFileSystemFromBackupOperation = {
  name: "CreateFileSystemFromBackup",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSSimbaAPIService_v20180301.CreateFileSystemFromBackup",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: ["ClientRequestToken"],
  pagination: {},
  requestFields: {
    payload: CreateFileSystemFromBackupRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateFileSystemFromBackupRequest,
  output: CreateFileSystemFromBackupResponse,
  errors: [
    fSxErrors.ActiveDirectoryError,
    fSxErrors.BackupNotFound,
    fSxErrors.BadRequest,
    fSxErrors.IncompatibleParameterError,
    fSxErrors.InvalidNetworkSettings,
    fSxErrors.InvalidPerUnitStorageThroughput,
    fSxErrors.MissingFileSystemConfiguration,
    fSxErrors.ServiceLimitExceeded,
    fSxErrors.InternalServerError,
  ],
} as const;

const createSnapshotOperation = {
  name: "CreateSnapshot",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSSimbaAPIService_v20180301.CreateSnapshot",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: ["ClientRequestToken"],
  pagination: {},
  requestFields: {
    payload: CreateSnapshotRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateSnapshotRequest,
  output: CreateSnapshotResponse,
  errors: [
    fSxErrors.BadRequest,
    fSxErrors.ServiceLimitExceeded,
    fSxErrors.VolumeNotFound,
    fSxErrors.InternalServerError,
  ],
} as const;

const createStorageVirtualMachineOperation = {
  name: "CreateStorageVirtualMachine",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSSimbaAPIService_v20180301.CreateStorageVirtualMachine",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: ["ClientRequestToken"],
  pagination: {},
  requestFields: {
    payload: CreateStorageVirtualMachineRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateStorageVirtualMachineRequest,
  output: CreateStorageVirtualMachineResponse,
  errors: [
    fSxErrors.ActiveDirectoryError,
    fSxErrors.BadRequest,
    fSxErrors.FileSystemNotFound,
    fSxErrors.IncompatibleParameterError,
    fSxErrors.ServiceLimitExceeded,
    fSxErrors.UnsupportedOperation,
    fSxErrors.InternalServerError,
  ],
} as const;

const createVolumeOperation = {
  name: "CreateVolume",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSSimbaAPIService_v20180301.CreateVolume",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: ["ClientRequestToken"],
  pagination: {},
  requestFields: {
    payload: CreateVolumeRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateVolumeRequest,
  output: CreateVolumeResponse,
  errors: [
    fSxErrors.BadRequest,
    fSxErrors.FileSystemNotFound,
    fSxErrors.IncompatibleParameterError,
    fSxErrors.MissingVolumeConfiguration,
    fSxErrors.ServiceLimitExceeded,
    fSxErrors.StorageVirtualMachineNotFound,
    fSxErrors.UnsupportedOperation,
    fSxErrors.InternalServerError,
  ],
} as const;

const createVolumeFromBackupOperation = {
  name: "CreateVolumeFromBackup",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSSimbaAPIService_v20180301.CreateVolumeFromBackup",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: ["ClientRequestToken"],
  pagination: {},
  requestFields: {
    payload: CreateVolumeFromBackupRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateVolumeFromBackupRequest,
  output: CreateVolumeFromBackupResponse,
  errors: [
    fSxErrors.BackupNotFound,
    fSxErrors.BadRequest,
    fSxErrors.FileSystemNotFound,
    fSxErrors.IncompatibleParameterError,
    fSxErrors.MissingVolumeConfiguration,
    fSxErrors.ServiceLimitExceeded,
    fSxErrors.StorageVirtualMachineNotFound,
    fSxErrors.InternalServerError,
  ],
} as const;

const deleteBackupOperation = {
  name: "DeleteBackup",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSSimbaAPIService_v20180301.DeleteBackup",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: ["ClientRequestToken"],
  pagination: {},
  requestFields: {
    payload: DeleteBackupRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteBackupRequest,
  output: DeleteBackupResponse,
  errors: [
    fSxErrors.BackupBeingCopied,
    fSxErrors.BackupInProgress,
    fSxErrors.BackupNotFound,
    fSxErrors.BackupRestoring,
    fSxErrors.BadRequest,
    fSxErrors.IncompatibleParameterError,
    fSxErrors.InternalServerError,
  ],
} as const;

const deleteDataRepositoryAssociationOperation = {
  name: "DeleteDataRepositoryAssociation",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AWSSimbaAPIService_v20180301.DeleteDataRepositoryAssociation",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: ["ClientRequestToken"],
  pagination: {},
  requestFields: {
    payload: DeleteDataRepositoryAssociationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteDataRepositoryAssociationRequest,
  output: DeleteDataRepositoryAssociationResponse,
  errors: [
    fSxErrors.BadRequest,
    fSxErrors.DataRepositoryAssociationNotFound,
    fSxErrors.IncompatibleParameterError,
    fSxErrors.ServiceLimitExceeded,
    fSxErrors.InternalServerError,
  ],
} as const;

const deleteFileCacheOperation = {
  name: "DeleteFileCache",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSSimbaAPIService_v20180301.DeleteFileCache",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: ["ClientRequestToken"],
  pagination: {},
  requestFields: {
    payload: DeleteFileCacheRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteFileCacheRequest,
  output: DeleteFileCacheResponse,
  errors: [
    fSxErrors.BadRequest,
    fSxErrors.FileCacheNotFound,
    fSxErrors.IncompatibleParameterError,
    fSxErrors.ServiceLimitExceeded,
    fSxErrors.InternalServerError,
  ],
} as const;

const deleteFileSystemOperation = {
  name: "DeleteFileSystem",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSSimbaAPIService_v20180301.DeleteFileSystem",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: ["ClientRequestToken"],
  pagination: {},
  requestFields: {
    payload: DeleteFileSystemRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteFileSystemRequest,
  output: DeleteFileSystemResponse,
  errors: [
    fSxErrors.BadRequest,
    fSxErrors.FileSystemNotFound,
    fSxErrors.IncompatibleParameterError,
    fSxErrors.ServiceLimitExceeded,
    fSxErrors.InternalServerError,
  ],
} as const;

const deleteSnapshotOperation = {
  name: "DeleteSnapshot",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSSimbaAPIService_v20180301.DeleteSnapshot",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: ["ClientRequestToken"],
  pagination: {},
  requestFields: {
    payload: DeleteSnapshotRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteSnapshotRequest,
  output: DeleteSnapshotResponse,
  errors: [
    fSxErrors.BadRequest,
    fSxErrors.SnapshotNotFound,
    fSxErrors.InternalServerError,
  ],
} as const;

const deleteStorageVirtualMachineOperation = {
  name: "DeleteStorageVirtualMachine",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSSimbaAPIService_v20180301.DeleteStorageVirtualMachine",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: ["ClientRequestToken"],
  pagination: {},
  requestFields: {
    payload: DeleteStorageVirtualMachineRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteStorageVirtualMachineRequest,
  output: DeleteStorageVirtualMachineResponse,
  errors: [
    fSxErrors.BadRequest,
    fSxErrors.IncompatibleParameterError,
    fSxErrors.StorageVirtualMachineNotFound,
    fSxErrors.InternalServerError,
  ],
} as const;

const deleteVolumeOperation = {
  name: "DeleteVolume",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSSimbaAPIService_v20180301.DeleteVolume",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: ["ClientRequestToken"],
  pagination: {},
  requestFields: {
    payload: DeleteVolumeRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteVolumeRequest,
  output: DeleteVolumeResponse,
  errors: [
    fSxErrors.BadRequest,
    fSxErrors.IncompatibleParameterError,
    fSxErrors.ServiceLimitExceeded,
    fSxErrors.VolumeNotFound,
    fSxErrors.InternalServerError,
  ],
} as const;

const describeBackupsOperation = {
  name: "DescribeBackups",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSSimbaAPIService_v20180301.DescribeBackups",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: DescribeBackupsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeBackupsRequest,
  output: DescribeBackupsResponse,
  errors: [
    fSxErrors.BackupNotFound,
    fSxErrors.BadRequest,
    fSxErrors.FileSystemNotFound,
    fSxErrors.VolumeNotFound,
    fSxErrors.InternalServerError,
  ],
} as const;

const describeDataRepositoryAssociationsOperation = {
  name: "DescribeDataRepositoryAssociations",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AWSSimbaAPIService_v20180301.DescribeDataRepositoryAssociations",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: DescribeDataRepositoryAssociationsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeDataRepositoryAssociationsRequest,
  output: DescribeDataRepositoryAssociationsResponse,
  errors: [
    fSxErrors.BadRequest,
    fSxErrors.DataRepositoryAssociationNotFound,
    fSxErrors.FileSystemNotFound,
    fSxErrors.InvalidDataRepositoryType,
    fSxErrors.InternalServerError,
  ],
} as const;

const describeDataRepositoryTasksOperation = {
  name: "DescribeDataRepositoryTasks",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSSimbaAPIService_v20180301.DescribeDataRepositoryTasks",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: DescribeDataRepositoryTasksRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeDataRepositoryTasksRequest,
  output: DescribeDataRepositoryTasksResponse,
  errors: [
    fSxErrors.BadRequest,
    fSxErrors.DataRepositoryTaskNotFound,
    fSxErrors.FileSystemNotFound,
    fSxErrors.InternalServerError,
  ],
} as const;

const describeFileCachesOperation = {
  name: "DescribeFileCaches",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSSimbaAPIService_v20180301.DescribeFileCaches",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: DescribeFileCachesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeFileCachesRequest,
  output: DescribeFileCachesResponse,
  errors: [
    fSxErrors.BadRequest,
    fSxErrors.FileCacheNotFound,
    fSxErrors.InternalServerError,
  ],
} as const;

const describeFileSystemAliasesOperation = {
  name: "DescribeFileSystemAliases",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSSimbaAPIService_v20180301.DescribeFileSystemAliases",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: ["ClientRequestToken"],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: DescribeFileSystemAliasesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeFileSystemAliasesRequest,
  output: DescribeFileSystemAliasesResponse,
  errors: [
    fSxErrors.BadRequest,
    fSxErrors.FileSystemNotFound,
    fSxErrors.InternalServerError,
  ],
} as const;

const describeFileSystemsOperation = {
  name: "DescribeFileSystems",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSSimbaAPIService_v20180301.DescribeFileSystems",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: DescribeFileSystemsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeFileSystemsRequest,
  output: DescribeFileSystemsResponse,
  errors: [
    fSxErrors.BadRequest,
    fSxErrors.FileSystemNotFound,
    fSxErrors.InternalServerError,
  ],
} as const;

const describeS3AccessPointAttachmentsOperation = {
  name: "DescribeS3AccessPointAttachments",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AWSSimbaAPIService_v20180301.DescribeS3AccessPointAttachments",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "S3AccessPointAttachments",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: DescribeS3AccessPointAttachmentsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeS3AccessPointAttachmentsRequest,
  output: DescribeS3AccessPointAttachmentsResponse,
  errors: [
    fSxErrors.BadRequest,
    fSxErrors.S3AccessPointAttachmentNotFound,
    fSxErrors.UnsupportedOperation,
    fSxErrors.InternalServerError,
  ],
} as const;

const describeSharedVpcConfigurationOperation = {
  name: "DescribeSharedVpcConfiguration",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AWSSimbaAPIService_v20180301.DescribeSharedVpcConfiguration",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeSharedVpcConfigurationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeSharedVpcConfigurationRequest,
  output: DescribeSharedVpcConfigurationResponse,
  errors: [fSxErrors.BadRequest, fSxErrors.InternalServerError],
} as const;

const describeSnapshotsOperation = {
  name: "DescribeSnapshots",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSSimbaAPIService_v20180301.DescribeSnapshots",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "Snapshots",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: DescribeSnapshotsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeSnapshotsRequest,
  output: DescribeSnapshotsResponse,
  errors: [
    fSxErrors.BadRequest,
    fSxErrors.SnapshotNotFound,
    fSxErrors.InternalServerError,
  ],
} as const;

const describeStorageVirtualMachinesOperation = {
  name: "DescribeStorageVirtualMachines",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AWSSimbaAPIService_v20180301.DescribeStorageVirtualMachines",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "StorageVirtualMachines",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: DescribeStorageVirtualMachinesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeStorageVirtualMachinesRequest,
  output: DescribeStorageVirtualMachinesResponse,
  errors: [
    fSxErrors.BadRequest,
    fSxErrors.StorageVirtualMachineNotFound,
    fSxErrors.InternalServerError,
  ],
} as const;

const describeVolumesOperation = {
  name: "DescribeVolumes",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSSimbaAPIService_v20180301.DescribeVolumes",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "Volumes",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: DescribeVolumesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeVolumesRequest,
  output: DescribeVolumesResponse,
  errors: [
    fSxErrors.BadRequest,
    fSxErrors.VolumeNotFound,
    fSxErrors.InternalServerError,
  ],
} as const;

const detachAndDeleteS3AccessPointOperation = {
  name: "DetachAndDeleteS3AccessPoint",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSSimbaAPIService_v20180301.DetachAndDeleteS3AccessPoint",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: ["ClientRequestToken"],
  pagination: {},
  requestFields: {
    payload: DetachAndDeleteS3AccessPointRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DetachAndDeleteS3AccessPointRequest,
  output: DetachAndDeleteS3AccessPointResponse,
  errors: [
    fSxErrors.BadRequest,
    fSxErrors.IncompatibleParameterError,
    fSxErrors.S3AccessPointAttachmentNotFound,
    fSxErrors.UnsupportedOperation,
    fSxErrors.InternalServerError,
  ],
} as const;

const disassociateFileSystemAliasesOperation = {
  name: "DisassociateFileSystemAliases",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AWSSimbaAPIService_v20180301.DisassociateFileSystemAliases",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: ["ClientRequestToken"],
  pagination: {},
  requestFields: {
    payload: DisassociateFileSystemAliasesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DisassociateFileSystemAliasesRequest,
  output: DisassociateFileSystemAliasesResponse,
  errors: [
    fSxErrors.BadRequest,
    fSxErrors.FileSystemNotFound,
    fSxErrors.InternalServerError,
  ],
} as const;

const listTagsForResourceOperation = {
  name: "ListTagsForResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSSimbaAPIService_v20180301.ListTagsForResource",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: ListTagsForResourceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListTagsForResourceRequest,
  output: ListTagsForResourceResponse,
  errors: [
    fSxErrors.BadRequest,
    fSxErrors.NotServiceResourceError,
    fSxErrors.ResourceDoesNotSupportTagging,
    fSxErrors.ResourceNotFound,
    fSxErrors.InternalServerError,
  ],
} as const;

const releaseFileSystemNfsV3LocksOperation = {
  name: "ReleaseFileSystemNfsV3Locks",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSSimbaAPIService_v20180301.ReleaseFileSystemNfsV3Locks",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: ["ClientRequestToken"],
  pagination: {},
  requestFields: {
    payload: ReleaseFileSystemNfsV3LocksRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ReleaseFileSystemNfsV3LocksRequest,
  output: ReleaseFileSystemNfsV3LocksResponse,
  errors: [
    fSxErrors.BadRequest,
    fSxErrors.FileSystemNotFound,
    fSxErrors.IncompatibleParameterError,
    fSxErrors.ServiceLimitExceeded,
    fSxErrors.InternalServerError,
  ],
} as const;

const restoreVolumeFromSnapshotOperation = {
  name: "RestoreVolumeFromSnapshot",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSSimbaAPIService_v20180301.RestoreVolumeFromSnapshot",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: ["ClientRequestToken"],
  pagination: {},
  requestFields: {
    payload: RestoreVolumeFromSnapshotRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: RestoreVolumeFromSnapshotRequest,
  output: RestoreVolumeFromSnapshotResponse,
  errors: [
    fSxErrors.BadRequest,
    fSxErrors.VolumeNotFound,
    fSxErrors.InternalServerError,
  ],
} as const;

const startMisconfiguredStateRecoveryOperation = {
  name: "StartMisconfiguredStateRecovery",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AWSSimbaAPIService_v20180301.StartMisconfiguredStateRecovery",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: ["ClientRequestToken"],
  pagination: {},
  requestFields: {
    payload: StartMisconfiguredStateRecoveryRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: StartMisconfiguredStateRecoveryRequest,
  output: StartMisconfiguredStateRecoveryResponse,
  errors: [
    fSxErrors.BadRequest,
    fSxErrors.FileSystemNotFound,
    fSxErrors.InternalServerError,
  ],
} as const;

const tagResourceOperation = {
  name: "TagResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSSimbaAPIService_v20180301.TagResource",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: TagResourceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: TagResourceRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    fSxErrors.BadRequest,
    fSxErrors.NotServiceResourceError,
    fSxErrors.ResourceDoesNotSupportTagging,
    fSxErrors.ResourceNotFound,
    fSxErrors.InternalServerError,
  ],
} as const;

const untagResourceOperation = {
  name: "UntagResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSSimbaAPIService_v20180301.UntagResource",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UntagResourceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UntagResourceRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    fSxErrors.BadRequest,
    fSxErrors.NotServiceResourceError,
    fSxErrors.ResourceDoesNotSupportTagging,
    fSxErrors.ResourceNotFound,
    fSxErrors.InternalServerError,
  ],
} as const;

const updateDataRepositoryAssociationOperation = {
  name: "UpdateDataRepositoryAssociation",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AWSSimbaAPIService_v20180301.UpdateDataRepositoryAssociation",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: ["ClientRequestToken"],
  pagination: {},
  requestFields: {
    payload: UpdateDataRepositoryAssociationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateDataRepositoryAssociationRequest,
  output: UpdateDataRepositoryAssociationResponse,
  errors: [
    fSxErrors.BadRequest,
    fSxErrors.DataRepositoryAssociationNotFound,
    fSxErrors.IncompatibleParameterError,
    fSxErrors.ServiceLimitExceeded,
    fSxErrors.InternalServerError,
  ],
} as const;

const updateFileCacheOperation = {
  name: "UpdateFileCache",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSSimbaAPIService_v20180301.UpdateFileCache",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: ["ClientRequestToken"],
  pagination: {},
  requestFields: {
    payload: UpdateFileCacheRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateFileCacheRequest,
  output: UpdateFileCacheResponse,
  errors: [
    fSxErrors.BadRequest,
    fSxErrors.FileCacheNotFound,
    fSxErrors.IncompatibleParameterError,
    fSxErrors.MissingFileCacheConfiguration,
    fSxErrors.ServiceLimitExceeded,
    fSxErrors.UnsupportedOperation,
    fSxErrors.InternalServerError,
  ],
} as const;

const updateFileSystemOperation = {
  name: "UpdateFileSystem",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSSimbaAPIService_v20180301.UpdateFileSystem",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: ["ClientRequestToken"],
  pagination: {},
  requestFields: {
    payload: UpdateFileSystemRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateFileSystemRequest,
  output: UpdateFileSystemResponse,
  errors: [
    fSxErrors.BadRequest,
    fSxErrors.FileSystemNotFound,
    fSxErrors.IncompatibleParameterError,
    fSxErrors.InvalidNetworkSettings,
    fSxErrors.MissingFileSystemConfiguration,
    fSxErrors.ServiceLimitExceeded,
    fSxErrors.UnsupportedOperation,
    fSxErrors.InternalServerError,
  ],
} as const;

const updateSharedVpcConfigurationOperation = {
  name: "UpdateSharedVpcConfiguration",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSSimbaAPIService_v20180301.UpdateSharedVpcConfiguration",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: ["ClientRequestToken"],
  pagination: {},
  requestFields: {
    payload: UpdateSharedVpcConfigurationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateSharedVpcConfigurationRequest,
  output: UpdateSharedVpcConfigurationResponse,
  errors: [
    fSxErrors.BadRequest,
    fSxErrors.IncompatibleParameterError,
    fSxErrors.InternalServerError,
  ],
} as const;

const updateSnapshotOperation = {
  name: "UpdateSnapshot",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSSimbaAPIService_v20180301.UpdateSnapshot",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: ["ClientRequestToken"],
  pagination: {},
  requestFields: {
    payload: UpdateSnapshotRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateSnapshotRequest,
  output: UpdateSnapshotResponse,
  errors: [
    fSxErrors.BadRequest,
    fSxErrors.SnapshotNotFound,
    fSxErrors.InternalServerError,
  ],
} as const;

const updateStorageVirtualMachineOperation = {
  name: "UpdateStorageVirtualMachine",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSSimbaAPIService_v20180301.UpdateStorageVirtualMachine",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: ["ClientRequestToken"],
  pagination: {},
  requestFields: {
    payload: UpdateStorageVirtualMachineRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateStorageVirtualMachineRequest,
  output: UpdateStorageVirtualMachineResponse,
  errors: [
    fSxErrors.BadRequest,
    fSxErrors.IncompatibleParameterError,
    fSxErrors.StorageVirtualMachineNotFound,
    fSxErrors.UnsupportedOperation,
    fSxErrors.InternalServerError,
  ],
} as const;

const updateVolumeOperation = {
  name: "UpdateVolume",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSSimbaAPIService_v20180301.UpdateVolume",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: ["ClientRequestToken"],
  pagination: {},
  requestFields: {
    payload: UpdateVolumeRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateVolumeRequest,
  output: UpdateVolumeResponse,
  errors: [
    fSxErrors.BadRequest,
    fSxErrors.IncompatibleParameterError,
    fSxErrors.MissingVolumeConfiguration,
    fSxErrors.VolumeNotFound,
    fSxErrors.InternalServerError,
  ],
} as const;

/** The makeFSxClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeFSxClient = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(fSxService);
  const bindOperationPages = aws.bindOperationPages(fSxService);
  return {
    /** Use this action to associate one or more Domain Name Server (DNS) aliases with an existing Amazon FSx for Windows File Server file system. A file system can have a maximum of 50 DNS aliases associated with it at any one time. If you try to associate a DNS alias that is already associated with the file system, FSx takes no action on that alias in the request. For more information, see Working with DNS Aliases and Walkthrough 5: Using DNS aliases to access your file system, including additional steps you must take to be able to access your file system using a DNS alias. */
    associateFileSystemAliases: bindOperation(
      associateFileSystemAliasesOperation,
    ),
    /** Cancels an existing Amazon FSx for Lustre data repository task if that task is in either the PENDING or EXECUTING state. When you cancel an export task, Amazon FSx does the following. */
    cancelDataRepositoryTask: bindOperation(cancelDataRepositoryTaskOperation),
    /** Copies an existing backup within the same Amazon Web Services account to another Amazon Web Services Region (cross-Region copy) or within the same Amazon Web Services Region (in-Region copy). You can have up to five backup copy requests in progress to a single destination Region per account. */
    copyBackup: bindOperation(copyBackupOperation),
    /** Updates an existing volume by using a snapshot from another Amazon FSx for OpenZFS file system. For more information, see on-demand data replication in the Amazon FSx for OpenZFS User Guide. */
    copySnapshotAndUpdateVolume: bindOperation(
      copySnapshotAndUpdateVolumeOperation,
    ),
    /** Creates an S3 access point and attaches it to an Amazon FSx volume. For FSx for OpenZFS file systems, the volume must be hosted on a high-availability file system, either Single-AZ or Multi-AZ. For more information, see Accessing your data using Amazon S3 access points. in the Amazon FSx for OpenZFS User Guide. */
    createAndAttachS3AccessPoint: bindOperation(
      createAndAttachS3AccessPointOperation,
    ),
    /** Creates a backup of an existing Amazon FSx for Windows File Server file system, Amazon FSx for Lustre file system, Amazon FSx for NetApp ONTAP volume, or Amazon FSx for OpenZFS file system. We recommend creating regular backups so that you can restore a file system or volume from a backup if an issue arises with the original file system or volume. */
    createBackup: bindOperation(createBackupOperation),
    /** Creates an Amazon FSx for Lustre data repository association (DRA). A data repository association is a link between a directory on the file system and an Amazon S3 bucket or prefix. You can have a maximum of 8 data repository associations on a file system. Data repository associations are supported on all FSx for Lustre 2.12 and 2.15 file systems, excluding scratch_1 deployment type. */
    createDataRepositoryAssociation: bindOperation(
      createDataRepositoryAssociationOperation,
    ),
    /** Creates an Amazon FSx for Lustre data repository task. A CreateDataRepositoryTask operation will fail if a data repository is not linked to the FSx file system. */
    createDataRepositoryTask: bindOperation(createDataRepositoryTaskOperation),
    /** Creates a new Amazon File Cache resource. */
    createFileCache: bindOperation(createFileCacheOperation),
    /** Creates a new, empty Amazon FSx file system. You can create the following supported Amazon FSx file systems using the CreateFileSystem API operation: */
    createFileSystem: bindOperation(createFileSystemOperation),
    /** Creates a new Amazon FSx for Lustre, Amazon FSx for Windows File Server, or Amazon FSx for OpenZFS file system from an existing Amazon FSx backup. */
    createFileSystemFromBackup: bindOperation(
      createFileSystemFromBackupOperation,
    ),
    /** Creates a snapshot of an existing Amazon FSx for OpenZFS volume. With snapshots, you can easily undo file changes and compare file versions by restoring the volume to a previous version. */
    createSnapshot: bindOperation(createSnapshotOperation),
    /** Creates a storage virtual machine (SVM) for an Amazon FSx for ONTAP file system. */
    createStorageVirtualMachine: bindOperation(
      createStorageVirtualMachineOperation,
    ),
    /** Creates an FSx for ONTAP or Amazon FSx for OpenZFS storage volume. */
    createVolume: bindOperation(createVolumeOperation),
    /** Creates a new Amazon FSx for NetApp ONTAP volume from an existing Amazon FSx volume backup. */
    createVolumeFromBackup: bindOperation(createVolumeFromBackupOperation),
    /** Deletes an Amazon FSx backup. After deletion, the backup no longer exists, and its data is gone. */
    deleteBackup: bindOperation(deleteBackupOperation),
    /** Deletes a data repository association on an Amazon FSx for Lustre file system. Deleting the data repository association unlinks the file system from the Amazon S3 bucket. When deleting a data repository association, you have the option of deleting the data in the file system that corresponds to the data repository association. Data repository associations are supported on all FSx for Lustre 2.12 and 2.15 file systems, excluding scratch_1 deployment type. */
    deleteDataRepositoryAssociation: bindOperation(
      deleteDataRepositoryAssociationOperation,
    ),
    /** Deletes an Amazon File Cache resource. After deletion, the cache no longer exists, and its data is gone. */
    deleteFileCache: bindOperation(deleteFileCacheOperation),
    /** Deletes a file system. After deletion, the file system no longer exists, and its data is gone. Any existing automatic backups and snapshots are also deleted. */
    deleteFileSystem: bindOperation(deleteFileSystemOperation),
    /** Deletes an Amazon FSx for OpenZFS snapshot. After deletion, the snapshot no longer exists, and its data is gone. Deleting a snapshot doesn't affect snapshots stored in a file system backup. */
    deleteSnapshot: bindOperation(deleteSnapshotOperation),
    /** Deletes an existing Amazon FSx for ONTAP storage virtual machine (SVM). Prior to deleting an SVM, you must delete all non-root volumes in the SVM, otherwise the operation will fail. */
    deleteStorageVirtualMachine: bindOperation(
      deleteStorageVirtualMachineOperation,
    ),
    /** Deletes an Amazon FSx for NetApp ONTAP or Amazon FSx for OpenZFS volume. */
    deleteVolume: bindOperation(deleteVolumeOperation),
    /** Returns the description of a specific Amazon FSx backup, if a BackupIds value is provided for that backup. Otherwise, it returns all backups owned by your Amazon Web Services account in the Amazon Web Services Region of the endpoint that you're calling. This call returns one page. Use describeBackupsPages to read subsequent pages. */
    describeBackups: bindOperation(describeBackupsOperation),
    /** Returns the description of specific Amazon FSx for Lustre or Amazon File Cache data repository associations, if one or more AssociationIds values are provided in the request, or if filters are used in the request. Data repository associations are supported on Amazon File Cache resources and all FSx for Lustre 2.12 and 2,15 file systems, excluding scratch_1 deployment type. This call returns one page. Use describeDataRepositoryAssociationsPages to read subsequent pages. */
    describeDataRepositoryAssociations: bindOperation(
      describeDataRepositoryAssociationsOperation,
    ),
    /** Returns the description of specific Amazon FSx for Lustre or Amazon File Cache data repository tasks, if one or more TaskIds values are provided in the request, or if filters are used in the request. You can use filters to narrow the response to include just tasks for specific file systems or caches, or tasks in a specific lifecycle state. Otherwise, it returns all data repository tasks owned by your Amazon Web Services account in the Amazon Web Services Region of the endpoint that you're calling. This call returns one page. Use describeDataRepositoryTasksPages to read subsequent pages. */
    describeDataRepositoryTasks: bindOperation(
      describeDataRepositoryTasksOperation,
    ),
    /** Returns the description of a specific Amazon File Cache resource, if a FileCacheIds value is provided for that cache. Otherwise, it returns descriptions of all caches owned by your Amazon Web Services account in the Amazon Web Services Region of the endpoint that you're calling. This call returns one page. Use describeFileCachesPages to read subsequent pages. */
    describeFileCaches: bindOperation(describeFileCachesOperation),
    /** Returns the DNS aliases that are associated with the specified Amazon FSx for Windows File Server file system. A history of all DNS aliases that have been associated with and disassociated from the file system is available in the list of AdministrativeAction provided in the DescribeFileSystems operation response. This call returns one page. Use describeFileSystemAliasesPages to read subsequent pages. */
    describeFileSystemAliases: bindOperation(
      describeFileSystemAliasesOperation,
    ),
    /** Returns the description of specific Amazon FSx file systems, if a FileSystemIds value is provided for that file system. Otherwise, it returns descriptions of all file systems owned by your Amazon Web Services account in the Amazon Web Services Region of the endpoint that you're calling. This call returns one page. Use describeFileSystemsPages to read subsequent pages. */
    describeFileSystems: bindOperation(describeFileSystemsOperation),
    /** Describes one or more S3 access points attached to Amazon FSx volumes. This call returns one page. Use describeS3AccessPointAttachmentsPages to read subsequent pages. */
    describeS3AccessPointAttachments: bindOperation(
      describeS3AccessPointAttachmentsOperation,
    ),
    /** Indicates whether participant accounts in your organization can create Amazon FSx for NetApp ONTAP Multi-AZ file systems in subnets that are shared by a virtual private cloud (VPC) owner. For more information, see Creating FSx for ONTAP file systems in shared subnets. */
    describeSharedVpcConfiguration: bindOperation(
      describeSharedVpcConfigurationOperation,
    ),
    /** Returns the description of specific Amazon FSx for OpenZFS snapshots, if a SnapshotIds value is provided. Otherwise, this operation returns all snapshots owned by your Amazon Web Services account in the Amazon Web Services Region of the endpoint that you're calling. This call returns one page. Use describeSnapshotsPages to read subsequent pages. */
    describeSnapshots: bindOperation(describeSnapshotsOperation),
    /** Describes one or more Amazon FSx for NetApp ONTAP storage virtual machines (SVMs). This call returns one page. Use describeStorageVirtualMachinesPages to read subsequent pages. */
    describeStorageVirtualMachines: bindOperation(
      describeStorageVirtualMachinesOperation,
    ),
    /** Describes one or more Amazon FSx for NetApp ONTAP or Amazon FSx for OpenZFS volumes. This call returns one page. Use describeVolumesPages to read subsequent pages. */
    describeVolumes: bindOperation(describeVolumesOperation),
    /** Detaches an S3 access point from an Amazon FSx volume and deletes the S3 access point. */
    detachAndDeleteS3AccessPoint: bindOperation(
      detachAndDeleteS3AccessPointOperation,
    ),
    /** Use this action to disassociate, or remove, one or more Domain Name Service (DNS) aliases from an Amazon FSx for Windows File Server file system. If you attempt to disassociate a DNS alias that is not associated with the file system, Amazon FSx responds with an HTTP status code 400 (Bad Request). For more information, see Working with DNS Aliases. */
    disassociateFileSystemAliases: bindOperation(
      disassociateFileSystemAliasesOperation,
    ),
    /** Lists tags for Amazon FSx resources. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
    listTagsForResource: bindOperation(listTagsForResourceOperation),
    /** Releases the file system lock from an Amazon FSx for OpenZFS file system. */
    releaseFileSystemNfsV3Locks: bindOperation(
      releaseFileSystemNfsV3LocksOperation,
    ),
    /** Returns an Amazon FSx for OpenZFS volume to the state saved by the specified snapshot. */
    restoreVolumeFromSnapshot: bindOperation(
      restoreVolumeFromSnapshotOperation,
    ),
    /** After performing steps to repair the Active Directory configuration of an FSx for Windows File Server file system, use this action to initiate the process of Amazon FSx attempting to reconnect to the file system. */
    startMisconfiguredStateRecovery: bindOperation(
      startMisconfiguredStateRecoveryOperation,
    ),
    /** Tags an Amazon FSx resource. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation),
    /** This action removes a tag from an Amazon FSx resource. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation),
    /** Updates the configuration of an existing data repository association on an Amazon FSx for Lustre file system. Data repository associations are supported on all FSx for Lustre 2.12 and 2.15 file systems, excluding scratch_1 deployment type. */
    updateDataRepositoryAssociation: bindOperation(
      updateDataRepositoryAssociationOperation,
    ),
    /** Updates the configuration of an existing Amazon File Cache resource. You can update multiple properties in a single request. */
    updateFileCache: bindOperation(updateFileCacheOperation),
    /** Use this operation to update the configuration of an existing Amazon FSx file system. You can update multiple properties in a single request. */
    updateFileSystem: bindOperation(updateFileSystemOperation),
    /** Configures whether participant accounts in your organization can create Amazon FSx for NetApp ONTAP Multi-AZ file systems in subnets that are shared by a virtual private cloud (VPC) owner. For more information, see the Amazon FSx for NetApp ONTAP User Guide. */
    updateSharedVpcConfiguration: bindOperation(
      updateSharedVpcConfigurationOperation,
    ),
    /** Updates the name of an Amazon FSx for OpenZFS snapshot. */
    updateSnapshot: bindOperation(updateSnapshotOperation),
    /** Updates an FSx for ONTAP storage virtual machine (SVM). */
    updateStorageVirtualMachine: bindOperation(
      updateStorageVirtualMachineOperation,
    ),
    /** Updates the configuration of an Amazon FSx for NetApp ONTAP or Amazon FSx for OpenZFS volume. */
    updateVolume: bindOperation(updateVolumeOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeBackupsPages: bindOperationPages(describeBackupsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeDataRepositoryAssociationsPages: bindOperationPages(
      describeDataRepositoryAssociationsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeDataRepositoryTasksPages: bindOperationPages(
      describeDataRepositoryTasksOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeFileCachesPages: bindOperationPages(describeFileCachesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeFileSystemAliasesPages: bindOperationPages(
      describeFileSystemAliasesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeFileSystemsPages: bindOperationPages(describeFileSystemsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeS3AccessPointAttachmentsPages: bindOperationPages(
      describeS3AccessPointAttachmentsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeSnapshotsPages: bindOperationPages(describeSnapshotsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeStorageVirtualMachinesPages: bindOperationPages(
      describeStorageVirtualMachinesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeVolumesPages: bindOperationPages(describeVolumesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTagsForResourcePages: bindOperationPages(listTagsForResourceOperation),
  };
});
