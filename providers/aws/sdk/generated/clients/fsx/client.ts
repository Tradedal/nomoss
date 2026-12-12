import { awsHttpApiClient as AwsClient } from "@nomoss/aws-sdk-core";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import * as FxEffect from "effect/Effect";
import * as HttpApiSchema from "effect/http-api/HttpApiSchema";
import * as Schemas from "./schemas.js";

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

const fSxErrorBadRequest = {
  name: "BadRequest",
  retryable: null,
  schema: Schemas.BadRequest,
};

const fSxErrorFileSystemNotFound = {
  name: "FileSystemNotFound",
  retryable: null,
  schema: Schemas.FileSystemNotFound,
};

const fSxErrorInternalServerError = {
  name: "InternalServerError",
  retryable: null,
  schema: Schemas.InternalServerError,
};

const fSxErrorDataRepositoryTaskEnded = {
  name: "DataRepositoryTaskEnded",
  retryable: null,
  schema: Schemas.DataRepositoryTaskEnded,
};

const fSxErrorDataRepositoryTaskNotFound = {
  name: "DataRepositoryTaskNotFound",
  retryable: null,
  schema: Schemas.DataRepositoryTaskNotFound,
};

const fSxErrorUnsupportedOperation = {
  name: "UnsupportedOperation",
  retryable: null,
  schema: Schemas.UnsupportedOperation,
};

const fSxErrorBackupNotFound = {
  name: "BackupNotFound",
  retryable: null,
  schema: Schemas.BackupNotFound,
};

const fSxErrorIncompatibleParameterError = {
  name: "IncompatibleParameterError",
  retryable: null,
  schema: Schemas.IncompatibleParameterError,
};

const fSxErrorIncompatibleRegionForMultiAZ = {
  name: "IncompatibleRegionForMultiAZ",
  retryable: null,
  schema: Schemas.IncompatibleRegionForMultiAZ,
};

const fSxErrorInvalidDestinationKmsKey = {
  name: "InvalidDestinationKmsKey",
  retryable: null,
  schema: Schemas.InvalidDestinationKmsKey,
};

const fSxErrorInvalidRegion = {
  name: "InvalidRegion",
  retryable: null,
  schema: Schemas.InvalidRegion,
};

const fSxErrorInvalidSourceKmsKey = {
  name: "InvalidSourceKmsKey",
  retryable: null,
  schema: Schemas.InvalidSourceKmsKey,
};

const fSxErrorServiceLimitExceeded = {
  name: "ServiceLimitExceeded",
  retryable: null,
  schema: Schemas.ServiceLimitExceeded,
};

const fSxErrorSourceBackupUnavailable = {
  name: "SourceBackupUnavailable",
  retryable: null,
  schema: Schemas.SourceBackupUnavailable,
};

const fSxErrorInvalidAccessPoint = {
  name: "InvalidAccessPoint",
  retryable: null,
  schema: Schemas.InvalidAccessPoint,
};

const fSxErrorInvalidRequest = {
  name: "InvalidRequest",
  retryable: null,
  schema: Schemas.InvalidRequest,
};

const fSxErrorTooManyAccessPoints = {
  name: "TooManyAccessPoints",
  retryable: null,
  schema: Schemas.TooManyAccessPoints,
};

const fSxErrorVolumeNotFound = {
  name: "VolumeNotFound",
  retryable: null,
  schema: Schemas.VolumeNotFound,
};

const fSxErrorAccessPointAlreadyOwnedByYou = {
  name: "AccessPointAlreadyOwnedByYou",
  retryable: null,
  schema: Schemas.AccessPointAlreadyOwnedByYou,
};

const fSxErrorBackupInProgress = {
  name: "BackupInProgress",
  retryable: null,
  schema: Schemas.BackupInProgress,
};

const fSxErrorDataRepositoryTaskExecuting = {
  name: "DataRepositoryTaskExecuting",
  retryable: null,
  schema: Schemas.DataRepositoryTaskExecuting,
};

const fSxErrorInvalidNetworkSettings = {
  name: "InvalidNetworkSettings",
  retryable: null,
  schema: Schemas.InvalidNetworkSettings,
};

const fSxErrorInvalidPerUnitStorageThroughput = {
  name: "InvalidPerUnitStorageThroughput",
  retryable: null,
  schema: Schemas.InvalidPerUnitStorageThroughput,
};

const fSxErrorMissingFileCacheConfiguration = {
  name: "MissingFileCacheConfiguration",
  retryable: null,
  schema: Schemas.MissingFileCacheConfiguration,
};

const fSxErrorActiveDirectoryError = {
  name: "ActiveDirectoryError",
  retryable: null,
  schema: Schemas.ActiveDirectoryError,
};

const fSxErrorInvalidExportPath = {
  name: "InvalidExportPath",
  retryable: null,
  schema: Schemas.InvalidExportPath,
};

const fSxErrorInvalidImportPath = {
  name: "InvalidImportPath",
  retryable: null,
  schema: Schemas.InvalidImportPath,
};

const fSxErrorMissingFileSystemConfiguration = {
  name: "MissingFileSystemConfiguration",
  retryable: null,
  schema: Schemas.MissingFileSystemConfiguration,
};

const fSxErrorMissingVolumeConfiguration = {
  name: "MissingVolumeConfiguration",
  retryable: null,
  schema: Schemas.MissingVolumeConfiguration,
};

const fSxErrorStorageVirtualMachineNotFound = {
  name: "StorageVirtualMachineNotFound",
  retryable: null,
  schema: Schemas.StorageVirtualMachineNotFound,
};

const fSxErrorBackupBeingCopied = {
  name: "BackupBeingCopied",
  retryable: null,
  schema: Schemas.BackupBeingCopied,
};

const fSxErrorBackupRestoring = {
  name: "BackupRestoring",
  retryable: null,
  schema: Schemas.BackupRestoring,
};

const fSxErrorDataRepositoryAssociationNotFound = {
  name: "DataRepositoryAssociationNotFound",
  retryable: null,
  schema: Schemas.DataRepositoryAssociationNotFound,
};

const fSxErrorFileCacheNotFound = {
  name: "FileCacheNotFound",
  retryable: null,
  schema: Schemas.FileCacheNotFound,
};

const fSxErrorSnapshotNotFound = {
  name: "SnapshotNotFound",
  retryable: null,
  schema: Schemas.SnapshotNotFound,
};

const fSxErrorInvalidDataRepositoryType = {
  name: "InvalidDataRepositoryType",
  retryable: null,
  schema: Schemas.InvalidDataRepositoryType,
};

const fSxErrorS3AccessPointAttachmentNotFound = {
  name: "S3AccessPointAttachmentNotFound",
  retryable: null,
  schema: Schemas.S3AccessPointAttachmentNotFound,
};

const fSxErrorNotServiceResourceError = {
  name: "NotServiceResourceError",
  retryable: null,
  schema: Schemas.NotServiceResourceError,
};

const fSxErrorResourceDoesNotSupportTagging = {
  name: "ResourceDoesNotSupportTagging",
  retryable: null,
  schema: Schemas.ResourceDoesNotSupportTagging,
};

const fSxErrorResourceNotFound = {
  name: "ResourceNotFound",
  retryable: null,
  schema: Schemas.ResourceNotFound,
};

const associateFileSystemAliasesOperation = () =>
  ({
    name: "AssociateFileSystemAliases",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSimbaAPIService_v20180301.AssociateFileSystemAliases",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas.AssociateFileSystemAliasesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AssociateFileSystemAliasesRequest,
    output: Schemas.AssociateFileSystemAliasesResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorFileSystemNotFound,
      fSxErrorInternalServerError,
    ],
  }) as const;

const cancelDataRepositoryTaskOperation = () =>
  ({
    name: "CancelDataRepositoryTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSimbaAPIService_v20180301.CancelDataRepositoryTask",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CancelDataRepositoryTaskRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CancelDataRepositoryTaskRequest,
    output: Schemas.CancelDataRepositoryTaskResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorDataRepositoryTaskEnded,
      fSxErrorDataRepositoryTaskNotFound,
      fSxErrorUnsupportedOperation,
      fSxErrorInternalServerError,
    ],
  }) as const;

const copyBackupOperation = () =>
  ({
    name: "CopyBackup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSimbaAPIService_v20180301.CopyBackup",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas.CopyBackupRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CopyBackupRequest,
    output: Schemas.CopyBackupResponse,
    errors: [
      fSxErrorBackupNotFound,
      fSxErrorBadRequest,
      fSxErrorIncompatibleParameterError,
      fSxErrorIncompatibleRegionForMultiAZ,
      fSxErrorInvalidDestinationKmsKey,
      fSxErrorInvalidRegion,
      fSxErrorInvalidSourceKmsKey,
      fSxErrorServiceLimitExceeded,
      fSxErrorSourceBackupUnavailable,
      fSxErrorUnsupportedOperation,
      fSxErrorInternalServerError,
    ],
  }) as const;

const copySnapshotAndUpdateVolumeOperation = () =>
  ({
    name: "CopySnapshotAndUpdateVolume",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSSimbaAPIService_v20180301.CopySnapshotAndUpdateVolume",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas.CopySnapshotAndUpdateVolumeRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CopySnapshotAndUpdateVolumeRequest,
    output: Schemas.CopySnapshotAndUpdateVolumeResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorIncompatibleParameterError,
      fSxErrorServiceLimitExceeded,
      fSxErrorInternalServerError,
    ],
  }) as const;

const createAndAttachS3AccessPointOperation = () =>
  ({
    name: "CreateAndAttachS3AccessPoint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSSimbaAPIService_v20180301.CreateAndAttachS3AccessPoint",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas.CreateAndAttachS3AccessPointRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateAndAttachS3AccessPointRequest,
    output: Schemas.CreateAndAttachS3AccessPointResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorIncompatibleParameterError,
      fSxErrorInvalidAccessPoint,
      fSxErrorInvalidRequest,
      fSxErrorTooManyAccessPoints,
      fSxErrorUnsupportedOperation,
      fSxErrorVolumeNotFound,
      fSxErrorAccessPointAlreadyOwnedByYou,
      fSxErrorInternalServerError,
    ],
  }) as const;

const createBackupOperation = () =>
  ({
    name: "CreateBackup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSimbaAPIService_v20180301.CreateBackup",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas.CreateBackupRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateBackupRequest,
    output: Schemas.CreateBackupResponse,
    errors: [
      fSxErrorBackupInProgress,
      fSxErrorBadRequest,
      fSxErrorFileSystemNotFound,
      fSxErrorIncompatibleParameterError,
      fSxErrorServiceLimitExceeded,
      fSxErrorUnsupportedOperation,
      fSxErrorVolumeNotFound,
      fSxErrorInternalServerError,
    ],
  }) as const;

const createDataRepositoryAssociationOperation = () =>
  ({
    name: "CreateDataRepositoryAssociation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSSimbaAPIService_v20180301.CreateDataRepositoryAssociation",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas.CreateDataRepositoryAssociationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateDataRepositoryAssociationRequest,
    output: Schemas.CreateDataRepositoryAssociationResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorFileSystemNotFound,
      fSxErrorIncompatibleParameterError,
      fSxErrorServiceLimitExceeded,
      fSxErrorUnsupportedOperation,
      fSxErrorInternalServerError,
    ],
  }) as const;

const createDataRepositoryTaskOperation = () =>
  ({
    name: "CreateDataRepositoryTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSimbaAPIService_v20180301.CreateDataRepositoryTask",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas.CreateDataRepositoryTaskRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateDataRepositoryTaskRequest,
    output: Schemas.CreateDataRepositoryTaskResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorDataRepositoryTaskExecuting,
      fSxErrorFileSystemNotFound,
      fSxErrorIncompatibleParameterError,
      fSxErrorServiceLimitExceeded,
      fSxErrorUnsupportedOperation,
      fSxErrorInternalServerError,
    ],
  }) as const;

const createFileCacheOperation = () =>
  ({
    name: "CreateFileCache",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSimbaAPIService_v20180301.CreateFileCache",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas.CreateFileCacheRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateFileCacheRequest,
    output: Schemas.CreateFileCacheResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorIncompatibleParameterError,
      fSxErrorInvalidNetworkSettings,
      fSxErrorInvalidPerUnitStorageThroughput,
      fSxErrorMissingFileCacheConfiguration,
      fSxErrorServiceLimitExceeded,
      fSxErrorInternalServerError,
    ],
  }) as const;

const createFileSystemOperation = () =>
  ({
    name: "CreateFileSystem",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSimbaAPIService_v20180301.CreateFileSystem",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas.CreateFileSystemRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateFileSystemRequest,
    output: Schemas.CreateFileSystemResponse,
    errors: [
      fSxErrorActiveDirectoryError,
      fSxErrorBadRequest,
      fSxErrorIncompatibleParameterError,
      fSxErrorInvalidExportPath,
      fSxErrorInvalidImportPath,
      fSxErrorInvalidNetworkSettings,
      fSxErrorInvalidPerUnitStorageThroughput,
      fSxErrorMissingFileSystemConfiguration,
      fSxErrorServiceLimitExceeded,
      fSxErrorInternalServerError,
    ],
  }) as const;

const createFileSystemFromBackupOperation = () =>
  ({
    name: "CreateFileSystemFromBackup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSimbaAPIService_v20180301.CreateFileSystemFromBackup",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas.CreateFileSystemFromBackupRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateFileSystemFromBackupRequest,
    output: Schemas.CreateFileSystemFromBackupResponse,
    errors: [
      fSxErrorActiveDirectoryError,
      fSxErrorBackupNotFound,
      fSxErrorBadRequest,
      fSxErrorIncompatibleParameterError,
      fSxErrorInvalidNetworkSettings,
      fSxErrorInvalidPerUnitStorageThroughput,
      fSxErrorMissingFileSystemConfiguration,
      fSxErrorServiceLimitExceeded,
      fSxErrorInternalServerError,
    ],
  }) as const;

const createSnapshotOperation = () =>
  ({
    name: "CreateSnapshot",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSimbaAPIService_v20180301.CreateSnapshot",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas.CreateSnapshotRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateSnapshotRequest,
    output: Schemas.CreateSnapshotResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorServiceLimitExceeded,
      fSxErrorVolumeNotFound,
      fSxErrorInternalServerError,
    ],
  }) as const;

const createStorageVirtualMachineOperation = () =>
  ({
    name: "CreateStorageVirtualMachine",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSSimbaAPIService_v20180301.CreateStorageVirtualMachine",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas.CreateStorageVirtualMachineRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateStorageVirtualMachineRequest,
    output: Schemas.CreateStorageVirtualMachineResponse,
    errors: [
      fSxErrorActiveDirectoryError,
      fSxErrorBadRequest,
      fSxErrorFileSystemNotFound,
      fSxErrorIncompatibleParameterError,
      fSxErrorServiceLimitExceeded,
      fSxErrorUnsupportedOperation,
      fSxErrorInternalServerError,
    ],
  }) as const;

const createVolumeOperation = () =>
  ({
    name: "CreateVolume",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSimbaAPIService_v20180301.CreateVolume",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas.CreateVolumeRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateVolumeRequest,
    output: Schemas.CreateVolumeResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorFileSystemNotFound,
      fSxErrorIncompatibleParameterError,
      fSxErrorMissingVolumeConfiguration,
      fSxErrorServiceLimitExceeded,
      fSxErrorStorageVirtualMachineNotFound,
      fSxErrorUnsupportedOperation,
      fSxErrorInternalServerError,
    ],
  }) as const;

const createVolumeFromBackupOperation = () =>
  ({
    name: "CreateVolumeFromBackup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSimbaAPIService_v20180301.CreateVolumeFromBackup",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas.CreateVolumeFromBackupRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateVolumeFromBackupRequest,
    output: Schemas.CreateVolumeFromBackupResponse,
    errors: [
      fSxErrorBackupNotFound,
      fSxErrorBadRequest,
      fSxErrorFileSystemNotFound,
      fSxErrorIncompatibleParameterError,
      fSxErrorMissingVolumeConfiguration,
      fSxErrorServiceLimitExceeded,
      fSxErrorStorageVirtualMachineNotFound,
      fSxErrorInternalServerError,
    ],
  }) as const;

const deleteBackupOperation = () =>
  ({
    name: "DeleteBackup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSimbaAPIService_v20180301.DeleteBackup",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas.DeleteBackupRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteBackupRequest,
    output: Schemas.DeleteBackupResponse,
    errors: [
      fSxErrorBackupBeingCopied,
      fSxErrorBackupInProgress,
      fSxErrorBackupNotFound,
      fSxErrorBackupRestoring,
      fSxErrorBadRequest,
      fSxErrorIncompatibleParameterError,
      fSxErrorInternalServerError,
    ],
  }) as const;

const deleteDataRepositoryAssociationOperation = () =>
  ({
    name: "DeleteDataRepositoryAssociation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSSimbaAPIService_v20180301.DeleteDataRepositoryAssociation",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas.DeleteDataRepositoryAssociationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteDataRepositoryAssociationRequest,
    output: Schemas.DeleteDataRepositoryAssociationResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorDataRepositoryAssociationNotFound,
      fSxErrorIncompatibleParameterError,
      fSxErrorServiceLimitExceeded,
      fSxErrorInternalServerError,
    ],
  }) as const;

const deleteFileCacheOperation = () =>
  ({
    name: "DeleteFileCache",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSimbaAPIService_v20180301.DeleteFileCache",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas.DeleteFileCacheRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteFileCacheRequest,
    output: Schemas.DeleteFileCacheResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorFileCacheNotFound,
      fSxErrorIncompatibleParameterError,
      fSxErrorServiceLimitExceeded,
      fSxErrorInternalServerError,
    ],
  }) as const;

const deleteFileSystemOperation = () =>
  ({
    name: "DeleteFileSystem",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSimbaAPIService_v20180301.DeleteFileSystem",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas.DeleteFileSystemRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteFileSystemRequest,
    output: Schemas.DeleteFileSystemResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorFileSystemNotFound,
      fSxErrorIncompatibleParameterError,
      fSxErrorServiceLimitExceeded,
      fSxErrorInternalServerError,
    ],
  }) as const;

const deleteSnapshotOperation = () =>
  ({
    name: "DeleteSnapshot",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSimbaAPIService_v20180301.DeleteSnapshot",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas.DeleteSnapshotRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteSnapshotRequest,
    output: Schemas.DeleteSnapshotResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorSnapshotNotFound,
      fSxErrorInternalServerError,
    ],
  }) as const;

const deleteStorageVirtualMachineOperation = () =>
  ({
    name: "DeleteStorageVirtualMachine",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSSimbaAPIService_v20180301.DeleteStorageVirtualMachine",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas.DeleteStorageVirtualMachineRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteStorageVirtualMachineRequest,
    output: Schemas.DeleteStorageVirtualMachineResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorIncompatibleParameterError,
      fSxErrorStorageVirtualMachineNotFound,
      fSxErrorInternalServerError,
    ],
  }) as const;

const deleteVolumeOperation = () =>
  ({
    name: "DeleteVolume",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSimbaAPIService_v20180301.DeleteVolume",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas.DeleteVolumeRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteVolumeRequest,
    output: Schemas.DeleteVolumeResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorIncompatibleParameterError,
      fSxErrorServiceLimitExceeded,
      fSxErrorVolumeNotFound,
      fSxErrorInternalServerError,
    ],
  }) as const;

const describeBackupsOperation = () =>
  ({
    name: "DescribeBackups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSimbaAPIService_v20180301.DescribeBackups",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.DescribeBackupsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeBackupsRequest,
    output: Schemas.DescribeBackupsResponse,
    errors: [
      fSxErrorBackupNotFound,
      fSxErrorBadRequest,
      fSxErrorFileSystemNotFound,
      fSxErrorVolumeNotFound,
      fSxErrorInternalServerError,
    ],
  }) as const;

const describeDataRepositoryAssociationsOperation = () =>
  ({
    name: "DescribeDataRepositoryAssociations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSSimbaAPIService_v20180301.DescribeDataRepositoryAssociations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.DescribeDataRepositoryAssociationsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeDataRepositoryAssociationsRequest,
    output: Schemas.DescribeDataRepositoryAssociationsResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorDataRepositoryAssociationNotFound,
      fSxErrorFileSystemNotFound,
      fSxErrorInvalidDataRepositoryType,
      fSxErrorInternalServerError,
    ],
  }) as const;

const describeDataRepositoryTasksOperation = () =>
  ({
    name: "DescribeDataRepositoryTasks",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSSimbaAPIService_v20180301.DescribeDataRepositoryTasks",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.DescribeDataRepositoryTasksRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeDataRepositoryTasksRequest,
    output: Schemas.DescribeDataRepositoryTasksResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorDataRepositoryTaskNotFound,
      fSxErrorFileSystemNotFound,
      fSxErrorInternalServerError,
    ],
  }) as const;

const describeFileCachesOperation = () =>
  ({
    name: "DescribeFileCaches",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSimbaAPIService_v20180301.DescribeFileCaches",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.DescribeFileCachesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeFileCachesRequest,
    output: Schemas.DescribeFileCachesResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorFileCacheNotFound,
      fSxErrorInternalServerError,
    ],
  }) as const;

const describeFileSystemAliasesOperation = () =>
  ({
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
    },
    requestFields: {
      payload: Schemas.DescribeFileSystemAliasesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeFileSystemAliasesRequest,
    output: Schemas.DescribeFileSystemAliasesResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorFileSystemNotFound,
      fSxErrorInternalServerError,
    ],
  }) as const;

const describeFileSystemsOperation = () =>
  ({
    name: "DescribeFileSystems",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSimbaAPIService_v20180301.DescribeFileSystems",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.DescribeFileSystemsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeFileSystemsRequest,
    output: Schemas.DescribeFileSystemsResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorFileSystemNotFound,
      fSxErrorInternalServerError,
    ],
  }) as const;

const describeS3AccessPointAttachmentsOperation = () =>
  ({
    name: "DescribeS3AccessPointAttachments",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSSimbaAPIService_v20180301.DescribeS3AccessPointAttachments",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.DescribeS3AccessPointAttachmentsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeS3AccessPointAttachmentsRequest,
    output: Schemas.DescribeS3AccessPointAttachmentsResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorS3AccessPointAttachmentNotFound,
      fSxErrorUnsupportedOperation,
      fSxErrorInternalServerError,
    ],
  }) as const;

const describeSharedVpcConfigurationOperation = () =>
  ({
    name: "DescribeSharedVpcConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSSimbaAPIService_v20180301.DescribeSharedVpcConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeSharedVpcConfigurationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeSharedVpcConfigurationRequest,
    output: Schemas.DescribeSharedVpcConfigurationResponse,
    errors: [fSxErrorBadRequest, fSxErrorInternalServerError],
  }) as const;

const describeSnapshotsOperation = () =>
  ({
    name: "DescribeSnapshots",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSimbaAPIService_v20180301.DescribeSnapshots",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.DescribeSnapshotsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeSnapshotsRequest,
    output: Schemas.DescribeSnapshotsResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorSnapshotNotFound,
      fSxErrorInternalServerError,
    ],
  }) as const;

const describeStorageVirtualMachinesOperation = () =>
  ({
    name: "DescribeStorageVirtualMachines",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSSimbaAPIService_v20180301.DescribeStorageVirtualMachines",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.DescribeStorageVirtualMachinesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeStorageVirtualMachinesRequest,
    output: Schemas.DescribeStorageVirtualMachinesResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorStorageVirtualMachineNotFound,
      fSxErrorInternalServerError,
    ],
  }) as const;

const describeVolumesOperation = () =>
  ({
    name: "DescribeVolumes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSimbaAPIService_v20180301.DescribeVolumes",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.DescribeVolumesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeVolumesRequest,
    output: Schemas.DescribeVolumesResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorVolumeNotFound,
      fSxErrorInternalServerError,
    ],
  }) as const;

const detachAndDeleteS3AccessPointOperation = () =>
  ({
    name: "DetachAndDeleteS3AccessPoint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSSimbaAPIService_v20180301.DetachAndDeleteS3AccessPoint",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas.DetachAndDeleteS3AccessPointRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DetachAndDeleteS3AccessPointRequest,
    output: Schemas.DetachAndDeleteS3AccessPointResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorIncompatibleParameterError,
      fSxErrorS3AccessPointAttachmentNotFound,
      fSxErrorUnsupportedOperation,
      fSxErrorInternalServerError,
    ],
  }) as const;

const disassociateFileSystemAliasesOperation = () =>
  ({
    name: "DisassociateFileSystemAliases",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSSimbaAPIService_v20180301.DisassociateFileSystemAliases",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas.DisassociateFileSystemAliasesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DisassociateFileSystemAliasesRequest,
    output: Schemas.DisassociateFileSystemAliasesResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorFileSystemNotFound,
      fSxErrorInternalServerError,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSimbaAPIService_v20180301.ListTagsForResource",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListTagsForResourceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListTagsForResourceRequest,
    output: Schemas.ListTagsForResourceResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorNotServiceResourceError,
      fSxErrorResourceDoesNotSupportTagging,
      fSxErrorResourceNotFound,
      fSxErrorInternalServerError,
    ],
  }) as const;

const releaseFileSystemNfsV3LocksOperation = () =>
  ({
    name: "ReleaseFileSystemNfsV3Locks",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSSimbaAPIService_v20180301.ReleaseFileSystemNfsV3Locks",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas.ReleaseFileSystemNfsV3LocksRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ReleaseFileSystemNfsV3LocksRequest,
    output: Schemas.ReleaseFileSystemNfsV3LocksResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorFileSystemNotFound,
      fSxErrorIncompatibleParameterError,
      fSxErrorServiceLimitExceeded,
      fSxErrorInternalServerError,
    ],
  }) as const;

const restoreVolumeFromSnapshotOperation = () =>
  ({
    name: "RestoreVolumeFromSnapshot",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSimbaAPIService_v20180301.RestoreVolumeFromSnapshot",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas.RestoreVolumeFromSnapshotRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.RestoreVolumeFromSnapshotRequest,
    output: Schemas.RestoreVolumeFromSnapshotResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorVolumeNotFound,
      fSxErrorInternalServerError,
    ],
  }) as const;

const startMisconfiguredStateRecoveryOperation = () =>
  ({
    name: "StartMisconfiguredStateRecovery",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSSimbaAPIService_v20180301.StartMisconfiguredStateRecovery",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas.StartMisconfiguredStateRecoveryRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.StartMisconfiguredStateRecoveryRequest,
    output: Schemas.StartMisconfiguredStateRecoveryResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorFileSystemNotFound,
      fSxErrorInternalServerError,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSimbaAPIService_v20180301.TagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.TagResourceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.TagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      fSxErrorBadRequest,
      fSxErrorNotServiceResourceError,
      fSxErrorResourceDoesNotSupportTagging,
      fSxErrorResourceNotFound,
      fSxErrorInternalServerError,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSimbaAPIService_v20180301.UntagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UntagResourceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UntagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      fSxErrorBadRequest,
      fSxErrorNotServiceResourceError,
      fSxErrorResourceDoesNotSupportTagging,
      fSxErrorResourceNotFound,
      fSxErrorInternalServerError,
    ],
  }) as const;

const updateDataRepositoryAssociationOperation = () =>
  ({
    name: "UpdateDataRepositoryAssociation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSSimbaAPIService_v20180301.UpdateDataRepositoryAssociation",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas.UpdateDataRepositoryAssociationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateDataRepositoryAssociationRequest,
    output: Schemas.UpdateDataRepositoryAssociationResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorDataRepositoryAssociationNotFound,
      fSxErrorIncompatibleParameterError,
      fSxErrorServiceLimitExceeded,
      fSxErrorInternalServerError,
    ],
  }) as const;

const updateFileCacheOperation = () =>
  ({
    name: "UpdateFileCache",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSimbaAPIService_v20180301.UpdateFileCache",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas.UpdateFileCacheRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateFileCacheRequest,
    output: Schemas.UpdateFileCacheResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorFileCacheNotFound,
      fSxErrorIncompatibleParameterError,
      fSxErrorMissingFileCacheConfiguration,
      fSxErrorServiceLimitExceeded,
      fSxErrorUnsupportedOperation,
      fSxErrorInternalServerError,
    ],
  }) as const;

const updateFileSystemOperation = () =>
  ({
    name: "UpdateFileSystem",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSimbaAPIService_v20180301.UpdateFileSystem",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas.UpdateFileSystemRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateFileSystemRequest,
    output: Schemas.UpdateFileSystemResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorFileSystemNotFound,
      fSxErrorIncompatibleParameterError,
      fSxErrorInvalidNetworkSettings,
      fSxErrorMissingFileSystemConfiguration,
      fSxErrorServiceLimitExceeded,
      fSxErrorUnsupportedOperation,
      fSxErrorInternalServerError,
    ],
  }) as const;

const updateSharedVpcConfigurationOperation = () =>
  ({
    name: "UpdateSharedVpcConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSSimbaAPIService_v20180301.UpdateSharedVpcConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas.UpdateSharedVpcConfigurationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateSharedVpcConfigurationRequest,
    output: Schemas.UpdateSharedVpcConfigurationResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorIncompatibleParameterError,
      fSxErrorInternalServerError,
    ],
  }) as const;

const updateSnapshotOperation = () =>
  ({
    name: "UpdateSnapshot",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSimbaAPIService_v20180301.UpdateSnapshot",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas.UpdateSnapshotRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateSnapshotRequest,
    output: Schemas.UpdateSnapshotResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorSnapshotNotFound,
      fSxErrorInternalServerError,
    ],
  }) as const;

const updateStorageVirtualMachineOperation = () =>
  ({
    name: "UpdateStorageVirtualMachine",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSSimbaAPIService_v20180301.UpdateStorageVirtualMachine",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas.UpdateStorageVirtualMachineRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateStorageVirtualMachineRequest,
    output: Schemas.UpdateStorageVirtualMachineResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorIncompatibleParameterError,
      fSxErrorStorageVirtualMachineNotFound,
      fSxErrorUnsupportedOperation,
      fSxErrorInternalServerError,
    ],
  }) as const;

const updateVolumeOperation = () =>
  ({
    name: "UpdateVolume",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSimbaAPIService_v20180301.UpdateVolume",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas.UpdateVolumeRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateVolumeRequest,
    output: Schemas.UpdateVolumeResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorIncompatibleParameterError,
      fSxErrorMissingVolumeConfiguration,
      fSxErrorVolumeNotFound,
      fSxErrorInternalServerError,
    ],
  }) as const;

/** Use this action to associate one or more Domain Name Server (DNS) aliases with an existing Amazon FSx for Windows File Server file system. A file system can have a maximum of 50 DNS aliases associated with it at any one time. If you try to associate a DNS alias that is already associated with the file system, FSx takes no action on that alias in the request. For more information, see Working with DNS Aliases and Walkthrough 5: Using DNS aliases to access your file system, including additional steps you must take to be able to access your file system using a DNS alias. */
export const makeAssociateFileSystemAliases = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(fSxService)(associateFileSystemAliasesOperation()),
  );

/** Cancels an existing Amazon FSx for Lustre data repository task if that task is in either the PENDING or EXECUTING state. When you cancel an export task, Amazon FSx does the following. */
export const makeCancelDataRepositoryTask = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(fSxService)(cancelDataRepositoryTaskOperation()),
  );

/** Copies an existing backup within the same Amazon Web Services account to another Amazon Web Services Region (cross-Region copy) or within the same Amazon Web Services Region (in-Region copy). You can have up to five backup copy requests in progress to a single destination Region per account. */
export const makeCopyBackup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(fSxService)(copyBackupOperation()),
  );

/** Updates an existing volume by using a snapshot from another Amazon FSx for OpenZFS file system. For more information, see on-demand data replication in the Amazon FSx for OpenZFS User Guide. */
export const makeCopySnapshotAndUpdateVolume = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(fSxService)(copySnapshotAndUpdateVolumeOperation()),
  );

/** Creates an S3 access point and attaches it to an Amazon FSx volume. For FSx for OpenZFS file systems, the volume must be hosted on a high-availability file system, either Single-AZ or Multi-AZ. For more information, see Accessing your data using Amazon S3 access points. in the Amazon FSx for OpenZFS User Guide. */
export const makeCreateAndAttachS3AccessPoint = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(fSxService)(createAndAttachS3AccessPointOperation()),
  );

/** Creates a backup of an existing Amazon FSx for Windows File Server file system, Amazon FSx for Lustre file system, Amazon FSx for NetApp ONTAP volume, or Amazon FSx for OpenZFS file system. We recommend creating regular backups so that you can restore a file system or volume from a backup if an issue arises with the original file system or volume. */
export const makeCreateBackup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(fSxService)(createBackupOperation()),
  );

/** Creates an Amazon FSx for Lustre data repository association (DRA). A data repository association is a link between a directory on the file system and an Amazon S3 bucket or prefix. You can have a maximum of 8 data repository associations on a file system. Data repository associations are supported on all FSx for Lustre 2.12 and 2.15 file systems, excluding scratch_1 deployment type. */
export const makeCreateDataRepositoryAssociation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(fSxService)(createDataRepositoryAssociationOperation()),
  );

/** Creates an Amazon FSx for Lustre data repository task. A CreateDataRepositoryTask operation will fail if a data repository is not linked to the FSx file system. */
export const makeCreateDataRepositoryTask = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(fSxService)(createDataRepositoryTaskOperation()),
  );

/** Creates a new Amazon File Cache resource. */
export const makeCreateFileCache = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(fSxService)(createFileCacheOperation()),
  );

/** Creates a new, empty Amazon FSx file system. You can create the following supported Amazon FSx file systems using the CreateFileSystem API operation: */
export const makeCreateFileSystem = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(fSxService)(createFileSystemOperation()),
  );

/** Creates a new Amazon FSx for Lustre, Amazon FSx for Windows File Server, or Amazon FSx for OpenZFS file system from an existing Amazon FSx backup. */
export const makeCreateFileSystemFromBackup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(fSxService)(createFileSystemFromBackupOperation()),
  );

/** Creates a snapshot of an existing Amazon FSx for OpenZFS volume. With snapshots, you can easily undo file changes and compare file versions by restoring the volume to a previous version. */
export const makeCreateSnapshot = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(fSxService)(createSnapshotOperation()),
  );

/** Creates a storage virtual machine (SVM) for an Amazon FSx for ONTAP file system. */
export const makeCreateStorageVirtualMachine = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(fSxService)(createStorageVirtualMachineOperation()),
  );

/** Creates an FSx for ONTAP or Amazon FSx for OpenZFS storage volume. */
export const makeCreateVolume = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(fSxService)(createVolumeOperation()),
  );

/** Creates a new Amazon FSx for NetApp ONTAP volume from an existing Amazon FSx volume backup. */
export const makeCreateVolumeFromBackup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(fSxService)(createVolumeFromBackupOperation()),
  );

/** Deletes an Amazon FSx backup. After deletion, the backup no longer exists, and its data is gone. */
export const makeDeleteBackup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(fSxService)(deleteBackupOperation()),
  );

/** Deletes a data repository association on an Amazon FSx for Lustre file system. Deleting the data repository association unlinks the file system from the Amazon S3 bucket. When deleting a data repository association, you have the option of deleting the data in the file system that corresponds to the data repository association. Data repository associations are supported on all FSx for Lustre 2.12 and 2.15 file systems, excluding scratch_1 deployment type. */
export const makeDeleteDataRepositoryAssociation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(fSxService)(deleteDataRepositoryAssociationOperation()),
  );

/** Deletes an Amazon File Cache resource. After deletion, the cache no longer exists, and its data is gone. */
export const makeDeleteFileCache = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(fSxService)(deleteFileCacheOperation()),
  );

/** Deletes a file system. After deletion, the file system no longer exists, and its data is gone. Any existing automatic backups and snapshots are also deleted. */
export const makeDeleteFileSystem = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(fSxService)(deleteFileSystemOperation()),
  );

/** Deletes an Amazon FSx for OpenZFS snapshot. After deletion, the snapshot no longer exists, and its data is gone. Deleting a snapshot doesn't affect snapshots stored in a file system backup. */
export const makeDeleteSnapshot = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(fSxService)(deleteSnapshotOperation()),
  );

/** Deletes an existing Amazon FSx for ONTAP storage virtual machine (SVM). Prior to deleting an SVM, you must delete all non-root volumes in the SVM, otherwise the operation will fail. */
export const makeDeleteStorageVirtualMachine = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(fSxService)(deleteStorageVirtualMachineOperation()),
  );

/** Deletes an Amazon FSx for NetApp ONTAP or Amazon FSx for OpenZFS volume. */
export const makeDeleteVolume = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(fSxService)(deleteVolumeOperation()),
  );

/** Returns the description of a specific Amazon FSx backup, if a BackupIds value is provided for that backup. Otherwise, it returns all backups owned by your Amazon Web Services account in the Amazon Web Services Region of the endpoint that you're calling. This call returns one page. Use describeBackupsPages to read subsequent pages. */
export const makeDescribeBackups = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(fSxService)(describeBackupsOperation()),
  );

/** Returns the description of specific Amazon FSx for Lustre or Amazon File Cache data repository associations, if one or more AssociationIds values are provided in the request, or if filters are used in the request. Data repository associations are supported on Amazon File Cache resources and all FSx for Lustre 2.12 and 2,15 file systems, excluding scratch_1 deployment type. This call returns one page. Use describeDataRepositoryAssociationsPages to read subsequent pages. */
export const makeDescribeDataRepositoryAssociations = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(fSxService)(
      describeDataRepositoryAssociationsOperation(),
    ),
  );

/** Returns the description of specific Amazon FSx for Lustre or Amazon File Cache data repository tasks, if one or more TaskIds values are provided in the request, or if filters are used in the request. You can use filters to narrow the response to include just tasks for specific file systems or caches, or tasks in a specific lifecycle state. Otherwise, it returns all data repository tasks owned by your Amazon Web Services account in the Amazon Web Services Region of the endpoint that you're calling. This call returns one page. Use describeDataRepositoryTasksPages to read subsequent pages. */
export const makeDescribeDataRepositoryTasks = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(fSxService)(describeDataRepositoryTasksOperation()),
  );

/** Returns the description of a specific Amazon File Cache resource, if a FileCacheIds value is provided for that cache. Otherwise, it returns descriptions of all caches owned by your Amazon Web Services account in the Amazon Web Services Region of the endpoint that you're calling. This call returns one page. Use describeFileCachesPages to read subsequent pages. */
export const makeDescribeFileCaches = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(fSxService)(describeFileCachesOperation()),
  );

/** Returns the DNS aliases that are associated with the specified Amazon FSx for Windows File Server file system. A history of all DNS aliases that have been associated with and disassociated from the file system is available in the list of AdministrativeAction provided in the DescribeFileSystems operation response. This call returns one page. Use describeFileSystemAliasesPages to read subsequent pages. */
export const makeDescribeFileSystemAliases = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(fSxService)(describeFileSystemAliasesOperation()),
  );

/** Returns the description of specific Amazon FSx file systems, if a FileSystemIds value is provided for that file system. Otherwise, it returns descriptions of all file systems owned by your Amazon Web Services account in the Amazon Web Services Region of the endpoint that you're calling. This call returns one page. Use describeFileSystemsPages to read subsequent pages. */
export const makeDescribeFileSystems = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(fSxService)(describeFileSystemsOperation()),
  );

/** Describes one or more S3 access points attached to Amazon FSx volumes. This call returns one page. Use describeS3AccessPointAttachmentsPages to read subsequent pages. */
export const makeDescribeS3AccessPointAttachments = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(fSxService)(describeS3AccessPointAttachmentsOperation()),
  );

/** Indicates whether participant accounts in your organization can create Amazon FSx for NetApp ONTAP Multi-AZ file systems in subnets that are shared by a virtual private cloud (VPC) owner. For more information, see Creating FSx for ONTAP file systems in shared subnets. */
export const makeDescribeSharedVpcConfiguration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(fSxService)(describeSharedVpcConfigurationOperation()),
  );

/** Returns the description of specific Amazon FSx for OpenZFS snapshots, if a SnapshotIds value is provided. Otherwise, this operation returns all snapshots owned by your Amazon Web Services account in the Amazon Web Services Region of the endpoint that you're calling. This call returns one page. Use describeSnapshotsPages to read subsequent pages. */
export const makeDescribeSnapshots = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(fSxService)(describeSnapshotsOperation()),
  );

/** Describes one or more Amazon FSx for NetApp ONTAP storage virtual machines (SVMs). This call returns one page. Use describeStorageVirtualMachinesPages to read subsequent pages. */
export const makeDescribeStorageVirtualMachines = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(fSxService)(describeStorageVirtualMachinesOperation()),
  );

/** Describes one or more Amazon FSx for NetApp ONTAP or Amazon FSx for OpenZFS volumes. This call returns one page. Use describeVolumesPages to read subsequent pages. */
export const makeDescribeVolumes = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(fSxService)(describeVolumesOperation()),
  );

/** Detaches an S3 access point from an Amazon FSx volume and deletes the S3 access point. */
export const makeDetachAndDeleteS3AccessPoint = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(fSxService)(detachAndDeleteS3AccessPointOperation()),
  );

/** Use this action to disassociate, or remove, one or more Domain Name Service (DNS) aliases from an Amazon FSx for Windows File Server file system. If you attempt to disassociate a DNS alias that is not associated with the file system, Amazon FSx responds with an HTTP status code 400 (Bad Request). For more information, see Working with DNS Aliases. */
export const makeDisassociateFileSystemAliases = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(fSxService)(disassociateFileSystemAliasesOperation()),
  );

/** Lists tags for Amazon FSx resources. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
export const makeListTagsForResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(fSxService)(listTagsForResourceOperation()),
  );

/** Releases the file system lock from an Amazon FSx for OpenZFS file system. */
export const makeReleaseFileSystemNfsV3Locks = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(fSxService)(releaseFileSystemNfsV3LocksOperation()),
  );

/** Returns an Amazon FSx for OpenZFS volume to the state saved by the specified snapshot. */
export const makeRestoreVolumeFromSnapshot = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(fSxService)(restoreVolumeFromSnapshotOperation()),
  );

/** After performing steps to repair the Active Directory configuration of an FSx for Windows File Server file system, use this action to initiate the process of Amazon FSx attempting to reconnect to the file system. */
export const makeStartMisconfiguredStateRecovery = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(fSxService)(startMisconfiguredStateRecoveryOperation()),
  );

/** Tags an Amazon FSx resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(fSxService)(tagResourceOperation()),
  );

/** This action removes a tag from an Amazon FSx resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(fSxService)(untagResourceOperation()),
  );

/** Updates the configuration of an existing data repository association on an Amazon FSx for Lustre file system. Data repository associations are supported on all FSx for Lustre 2.12 and 2.15 file systems, excluding scratch_1 deployment type. */
export const makeUpdateDataRepositoryAssociation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(fSxService)(updateDataRepositoryAssociationOperation()),
  );

/** Updates the configuration of an existing Amazon File Cache resource. You can update multiple properties in a single request. */
export const makeUpdateFileCache = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(fSxService)(updateFileCacheOperation()),
  );

/** Use this operation to update the configuration of an existing Amazon FSx file system. You can update multiple properties in a single request. */
export const makeUpdateFileSystem = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(fSxService)(updateFileSystemOperation()),
  );

/** Configures whether participant accounts in your organization can create Amazon FSx for NetApp ONTAP Multi-AZ file systems in subnets that are shared by a virtual private cloud (VPC) owner. For more information, see the Amazon FSx for NetApp ONTAP User Guide. */
export const makeUpdateSharedVpcConfiguration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(fSxService)(updateSharedVpcConfigurationOperation()),
  );

/** Updates the name of an Amazon FSx for OpenZFS snapshot. */
export const makeUpdateSnapshot = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(fSxService)(updateSnapshotOperation()),
  );

/** Updates an FSx for ONTAP storage virtual machine (SVM). */
export const makeUpdateStorageVirtualMachine = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(fSxService)(updateStorageVirtualMachineOperation()),
  );

/** Updates the configuration of an Amazon FSx for NetApp ONTAP or Amazon FSx for OpenZFS volume. */
export const makeUpdateVolume = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(fSxService)(updateVolumeOperation()),
  );

/** The makeFSxClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeFSxClient = /* @__PURE__ */ FxEffect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(fSxService);
  const bindOperationPages = aws.bindOperationPages(fSxService);
  const describeBackupsOperationDefinition = describeBackupsOperation();
  const describeDataRepositoryAssociationsOperationDefinition =
    describeDataRepositoryAssociationsOperation();
  const describeDataRepositoryTasksOperationDefinition =
    describeDataRepositoryTasksOperation();
  const describeFileCachesOperationDefinition = describeFileCachesOperation();
  const describeFileSystemAliasesOperationDefinition =
    describeFileSystemAliasesOperation();
  const describeFileSystemsOperationDefinition = describeFileSystemsOperation();
  const describeS3AccessPointAttachmentsOperationDefinition =
    describeS3AccessPointAttachmentsOperation();
  const describeSnapshotsOperationDefinition = describeSnapshotsOperation();
  const describeStorageVirtualMachinesOperationDefinition =
    describeStorageVirtualMachinesOperation();
  const describeVolumesOperationDefinition = describeVolumesOperation();
  const listTagsForResourceOperationDefinition = listTagsForResourceOperation();
  return {
    /** Use this action to associate one or more Domain Name Server (DNS) aliases with an existing Amazon FSx for Windows File Server file system. A file system can have a maximum of 50 DNS aliases associated with it at any one time. If you try to associate a DNS alias that is already associated with the file system, FSx takes no action on that alias in the request. For more information, see Working with DNS Aliases and Walkthrough 5: Using DNS aliases to access your file system, including additional steps you must take to be able to access your file system using a DNS alias. */
    associateFileSystemAliases: bindOperation(
      associateFileSystemAliasesOperation(),
    ),
    /** Cancels an existing Amazon FSx for Lustre data repository task if that task is in either the PENDING or EXECUTING state. When you cancel an export task, Amazon FSx does the following. */
    cancelDataRepositoryTask: bindOperation(
      cancelDataRepositoryTaskOperation(),
    ),
    /** Copies an existing backup within the same Amazon Web Services account to another Amazon Web Services Region (cross-Region copy) or within the same Amazon Web Services Region (in-Region copy). You can have up to five backup copy requests in progress to a single destination Region per account. */
    copyBackup: bindOperation(copyBackupOperation()),
    /** Updates an existing volume by using a snapshot from another Amazon FSx for OpenZFS file system. For more information, see on-demand data replication in the Amazon FSx for OpenZFS User Guide. */
    copySnapshotAndUpdateVolume: bindOperation(
      copySnapshotAndUpdateVolumeOperation(),
    ),
    /** Creates an S3 access point and attaches it to an Amazon FSx volume. For FSx for OpenZFS file systems, the volume must be hosted on a high-availability file system, either Single-AZ or Multi-AZ. For more information, see Accessing your data using Amazon S3 access points. in the Amazon FSx for OpenZFS User Guide. */
    createAndAttachS3AccessPoint: bindOperation(
      createAndAttachS3AccessPointOperation(),
    ),
    /** Creates a backup of an existing Amazon FSx for Windows File Server file system, Amazon FSx for Lustre file system, Amazon FSx for NetApp ONTAP volume, or Amazon FSx for OpenZFS file system. We recommend creating regular backups so that you can restore a file system or volume from a backup if an issue arises with the original file system or volume. */
    createBackup: bindOperation(createBackupOperation()),
    /** Creates an Amazon FSx for Lustre data repository association (DRA). A data repository association is a link between a directory on the file system and an Amazon S3 bucket or prefix. You can have a maximum of 8 data repository associations on a file system. Data repository associations are supported on all FSx for Lustre 2.12 and 2.15 file systems, excluding scratch_1 deployment type. */
    createDataRepositoryAssociation: bindOperation(
      createDataRepositoryAssociationOperation(),
    ),
    /** Creates an Amazon FSx for Lustre data repository task. A CreateDataRepositoryTask operation will fail if a data repository is not linked to the FSx file system. */
    createDataRepositoryTask: bindOperation(
      createDataRepositoryTaskOperation(),
    ),
    /** Creates a new Amazon File Cache resource. */
    createFileCache: bindOperation(createFileCacheOperation()),
    /** Creates a new, empty Amazon FSx file system. You can create the following supported Amazon FSx file systems using the CreateFileSystem API operation: */
    createFileSystem: bindOperation(createFileSystemOperation()),
    /** Creates a new Amazon FSx for Lustre, Amazon FSx for Windows File Server, or Amazon FSx for OpenZFS file system from an existing Amazon FSx backup. */
    createFileSystemFromBackup: bindOperation(
      createFileSystemFromBackupOperation(),
    ),
    /** Creates a snapshot of an existing Amazon FSx for OpenZFS volume. With snapshots, you can easily undo file changes and compare file versions by restoring the volume to a previous version. */
    createSnapshot: bindOperation(createSnapshotOperation()),
    /** Creates a storage virtual machine (SVM) for an Amazon FSx for ONTAP file system. */
    createStorageVirtualMachine: bindOperation(
      createStorageVirtualMachineOperation(),
    ),
    /** Creates an FSx for ONTAP or Amazon FSx for OpenZFS storage volume. */
    createVolume: bindOperation(createVolumeOperation()),
    /** Creates a new Amazon FSx for NetApp ONTAP volume from an existing Amazon FSx volume backup. */
    createVolumeFromBackup: bindOperation(createVolumeFromBackupOperation()),
    /** Deletes an Amazon FSx backup. After deletion, the backup no longer exists, and its data is gone. */
    deleteBackup: bindOperation(deleteBackupOperation()),
    /** Deletes a data repository association on an Amazon FSx for Lustre file system. Deleting the data repository association unlinks the file system from the Amazon S3 bucket. When deleting a data repository association, you have the option of deleting the data in the file system that corresponds to the data repository association. Data repository associations are supported on all FSx for Lustre 2.12 and 2.15 file systems, excluding scratch_1 deployment type. */
    deleteDataRepositoryAssociation: bindOperation(
      deleteDataRepositoryAssociationOperation(),
    ),
    /** Deletes an Amazon File Cache resource. After deletion, the cache no longer exists, and its data is gone. */
    deleteFileCache: bindOperation(deleteFileCacheOperation()),
    /** Deletes a file system. After deletion, the file system no longer exists, and its data is gone. Any existing automatic backups and snapshots are also deleted. */
    deleteFileSystem: bindOperation(deleteFileSystemOperation()),
    /** Deletes an Amazon FSx for OpenZFS snapshot. After deletion, the snapshot no longer exists, and its data is gone. Deleting a snapshot doesn't affect snapshots stored in a file system backup. */
    deleteSnapshot: bindOperation(deleteSnapshotOperation()),
    /** Deletes an existing Amazon FSx for ONTAP storage virtual machine (SVM). Prior to deleting an SVM, you must delete all non-root volumes in the SVM, otherwise the operation will fail. */
    deleteStorageVirtualMachine: bindOperation(
      deleteStorageVirtualMachineOperation(),
    ),
    /** Deletes an Amazon FSx for NetApp ONTAP or Amazon FSx for OpenZFS volume. */
    deleteVolume: bindOperation(deleteVolumeOperation()),
    /** Returns the description of a specific Amazon FSx backup, if a BackupIds value is provided for that backup. Otherwise, it returns all backups owned by your Amazon Web Services account in the Amazon Web Services Region of the endpoint that you're calling. This call returns one page. Use describeBackupsPages to read subsequent pages. */
    describeBackups: bindOperation(describeBackupsOperationDefinition),
    /** Returns the description of specific Amazon FSx for Lustre or Amazon File Cache data repository associations, if one or more AssociationIds values are provided in the request, or if filters are used in the request. Data repository associations are supported on Amazon File Cache resources and all FSx for Lustre 2.12 and 2,15 file systems, excluding scratch_1 deployment type. This call returns one page. Use describeDataRepositoryAssociationsPages to read subsequent pages. */
    describeDataRepositoryAssociations: bindOperation(
      describeDataRepositoryAssociationsOperationDefinition,
    ),
    /** Returns the description of specific Amazon FSx for Lustre or Amazon File Cache data repository tasks, if one or more TaskIds values are provided in the request, or if filters are used in the request. You can use filters to narrow the response to include just tasks for specific file systems or caches, or tasks in a specific lifecycle state. Otherwise, it returns all data repository tasks owned by your Amazon Web Services account in the Amazon Web Services Region of the endpoint that you're calling. This call returns one page. Use describeDataRepositoryTasksPages to read subsequent pages. */
    describeDataRepositoryTasks: bindOperation(
      describeDataRepositoryTasksOperationDefinition,
    ),
    /** Returns the description of a specific Amazon File Cache resource, if a FileCacheIds value is provided for that cache. Otherwise, it returns descriptions of all caches owned by your Amazon Web Services account in the Amazon Web Services Region of the endpoint that you're calling. This call returns one page. Use describeFileCachesPages to read subsequent pages. */
    describeFileCaches: bindOperation(describeFileCachesOperationDefinition),
    /** Returns the DNS aliases that are associated with the specified Amazon FSx for Windows File Server file system. A history of all DNS aliases that have been associated with and disassociated from the file system is available in the list of AdministrativeAction provided in the DescribeFileSystems operation response. This call returns one page. Use describeFileSystemAliasesPages to read subsequent pages. */
    describeFileSystemAliases: bindOperation(
      describeFileSystemAliasesOperationDefinition,
    ),
    /** Returns the description of specific Amazon FSx file systems, if a FileSystemIds value is provided for that file system. Otherwise, it returns descriptions of all file systems owned by your Amazon Web Services account in the Amazon Web Services Region of the endpoint that you're calling. This call returns one page. Use describeFileSystemsPages to read subsequent pages. */
    describeFileSystems: bindOperation(describeFileSystemsOperationDefinition),
    /** Describes one or more S3 access points attached to Amazon FSx volumes. This call returns one page. Use describeS3AccessPointAttachmentsPages to read subsequent pages. */
    describeS3AccessPointAttachments: bindOperation(
      describeS3AccessPointAttachmentsOperationDefinition,
    ),
    /** Indicates whether participant accounts in your organization can create Amazon FSx for NetApp ONTAP Multi-AZ file systems in subnets that are shared by a virtual private cloud (VPC) owner. For more information, see Creating FSx for ONTAP file systems in shared subnets. */
    describeSharedVpcConfiguration: bindOperation(
      describeSharedVpcConfigurationOperation(),
    ),
    /** Returns the description of specific Amazon FSx for OpenZFS snapshots, if a SnapshotIds value is provided. Otherwise, this operation returns all snapshots owned by your Amazon Web Services account in the Amazon Web Services Region of the endpoint that you're calling. This call returns one page. Use describeSnapshotsPages to read subsequent pages. */
    describeSnapshots: bindOperation(describeSnapshotsOperationDefinition),
    /** Describes one or more Amazon FSx for NetApp ONTAP storage virtual machines (SVMs). This call returns one page. Use describeStorageVirtualMachinesPages to read subsequent pages. */
    describeStorageVirtualMachines: bindOperation(
      describeStorageVirtualMachinesOperationDefinition,
    ),
    /** Describes one or more Amazon FSx for NetApp ONTAP or Amazon FSx for OpenZFS volumes. This call returns one page. Use describeVolumesPages to read subsequent pages. */
    describeVolumes: bindOperation(describeVolumesOperationDefinition),
    /** Detaches an S3 access point from an Amazon FSx volume and deletes the S3 access point. */
    detachAndDeleteS3AccessPoint: bindOperation(
      detachAndDeleteS3AccessPointOperation(),
    ),
    /** Use this action to disassociate, or remove, one or more Domain Name Service (DNS) aliases from an Amazon FSx for Windows File Server file system. If you attempt to disassociate a DNS alias that is not associated with the file system, Amazon FSx responds with an HTTP status code 400 (Bad Request). For more information, see Working with DNS Aliases. */
    disassociateFileSystemAliases: bindOperation(
      disassociateFileSystemAliasesOperation(),
    ),
    /** Lists tags for Amazon FSx resources. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
    listTagsForResource: bindOperation(listTagsForResourceOperationDefinition),
    /** Releases the file system lock from an Amazon FSx for OpenZFS file system. */
    releaseFileSystemNfsV3Locks: bindOperation(
      releaseFileSystemNfsV3LocksOperation(),
    ),
    /** Returns an Amazon FSx for OpenZFS volume to the state saved by the specified snapshot. */
    restoreVolumeFromSnapshot: bindOperation(
      restoreVolumeFromSnapshotOperation(),
    ),
    /** After performing steps to repair the Active Directory configuration of an FSx for Windows File Server file system, use this action to initiate the process of Amazon FSx attempting to reconnect to the file system. */
    startMisconfiguredStateRecovery: bindOperation(
      startMisconfiguredStateRecoveryOperation(),
    ),
    /** Tags an Amazon FSx resource. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** This action removes a tag from an Amazon FSx resource. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Updates the configuration of an existing data repository association on an Amazon FSx for Lustre file system. Data repository associations are supported on all FSx for Lustre 2.12 and 2.15 file systems, excluding scratch_1 deployment type. */
    updateDataRepositoryAssociation: bindOperation(
      updateDataRepositoryAssociationOperation(),
    ),
    /** Updates the configuration of an existing Amazon File Cache resource. You can update multiple properties in a single request. */
    updateFileCache: bindOperation(updateFileCacheOperation()),
    /** Use this operation to update the configuration of an existing Amazon FSx file system. You can update multiple properties in a single request. */
    updateFileSystem: bindOperation(updateFileSystemOperation()),
    /** Configures whether participant accounts in your organization can create Amazon FSx for NetApp ONTAP Multi-AZ file systems in subnets that are shared by a virtual private cloud (VPC) owner. For more information, see the Amazon FSx for NetApp ONTAP User Guide. */
    updateSharedVpcConfiguration: bindOperation(
      updateSharedVpcConfigurationOperation(),
    ),
    /** Updates the name of an Amazon FSx for OpenZFS snapshot. */
    updateSnapshot: bindOperation(updateSnapshotOperation()),
    /** Updates an FSx for ONTAP storage virtual machine (SVM). */
    updateStorageVirtualMachine: bindOperation(
      updateStorageVirtualMachineOperation(),
    ),
    /** Updates the configuration of an Amazon FSx for NetApp ONTAP or Amazon FSx for OpenZFS volume. */
    updateVolume: bindOperation(updateVolumeOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeBackupsPages: bindOperationPages(
      describeBackupsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeDataRepositoryAssociationsPages: bindOperationPages(
      describeDataRepositoryAssociationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeDataRepositoryTasksPages: bindOperationPages(
      describeDataRepositoryTasksOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeFileCachesPages: bindOperationPages(
      describeFileCachesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeFileSystemAliasesPages: bindOperationPages(
      describeFileSystemAliasesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeFileSystemsPages: bindOperationPages(
      describeFileSystemsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeS3AccessPointAttachmentsPages: bindOperationPages(
      describeS3AccessPointAttachmentsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeSnapshotsPages: bindOperationPages(
      describeSnapshotsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeStorageVirtualMachinesPages: bindOperationPages(
      describeStorageVirtualMachinesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeVolumesPages: bindOperationPages(
      describeVolumesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTagsForResourcePages: bindOperationPages(
      listTagsForResourceOperationDefinition,
    ),
  };
});
