import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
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
  ClusterPeerNotFound,
  CopyBackupRequest,
  CopyBackupResponse,
  CopySnapshotAndUpdateVolumeRequest,
  CopySnapshotAndUpdateVolumeResponse,
  CreateAndAttachS3AccessPointRequest,
  CreateAndAttachS3AccessPointResponse,
  CreateBackupRequest,
  CreateBackupResponse,
  CreateClusterPeerRequest,
  CreateClusterPeerResponse,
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
  CreateSnapmirrorPolicyRequest,
  CreateSnapmirrorPolicyResponse,
  CreateSnapmirrorRelationshipRequest,
  CreateSnapmirrorRelationshipResponse,
  CreateSnapshotPolicyRequest,
  CreateSnapshotPolicyResponse,
  CreateSnapshotRequest,
  CreateSnapshotResponse,
  CreateStorageVirtualMachinePeerRequest,
  CreateStorageVirtualMachinePeerResponse,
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
  DeleteClusterPeerRequest,
  DeleteClusterPeerResponse,
  DeleteDataRepositoryAssociationRequest,
  DeleteDataRepositoryAssociationResponse,
  DeleteFileCacheRequest,
  DeleteFileCacheResponse,
  DeleteFileSystemRequest,
  DeleteFileSystemResponse,
  DeleteSnapmirrorPolicyRequest,
  DeleteSnapmirrorPolicyResponse,
  DeleteSnapmirrorRelationshipRequest,
  DeleteSnapmirrorRelationshipResponse,
  DeleteSnapshotPolicyRequest,
  DeleteSnapshotPolicyResponse,
  DeleteSnapshotRequest,
  DeleteSnapshotResponse,
  DeleteStorageVirtualMachinePeerRequest,
  DeleteStorageVirtualMachinePeerResponse,
  DeleteStorageVirtualMachineRequest,
  DeleteStorageVirtualMachineResponse,
  DeleteVolumeRequest,
  DeleteVolumeResponse,
  DescribeBackupsRequest,
  DescribeBackupsResponse,
  DescribeClusterPeersRequest,
  DescribeClusterPeersResponse,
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
  DescribeSnapmirrorPoliciesRequest,
  DescribeSnapmirrorPoliciesResponse,
  DescribeSnapmirrorRelationshipsRequest,
  DescribeSnapmirrorRelationshipsResponse,
  DescribeSnapshotPoliciesRequest,
  DescribeSnapshotPoliciesResponse,
  DescribeSnapshotsRequest,
  DescribeSnapshotsResponse,
  DescribeStorageVirtualMachinePeersRequest,
  DescribeStorageVirtualMachinePeersResponse,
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
  SnapmirrorPolicyNotFound,
  SnapmirrorRelationshipNotFound,
  SnapshotNotFound,
  SnapshotPolicyNotFound,
  SourceBackupUnavailable,
  StartMisconfiguredStateRecoveryRequest,
  StartMisconfiguredStateRecoveryResponse,
  StorageVirtualMachineNotFound,
  StorageVirtualMachinePeerNotFound,
  TagResourceRequest,
  TooManyAccessPoints,
  UnsupportedOperation,
  UntagResourceRequest,
  UpdateClusterPeerRequest,
  UpdateClusterPeerResponse,
  UpdateDataRepositoryAssociationRequest,
  UpdateDataRepositoryAssociationResponse,
  UpdateFileCacheRequest,
  UpdateFileCacheResponse,
  UpdateFileSystemRequest,
  UpdateFileSystemResponse,
  UpdateSharedVpcConfigurationRequest,
  UpdateSharedVpcConfigurationResponse,
  UpdateSnapmirrorPolicyRequest,
  UpdateSnapmirrorPolicyResponse,
  UpdateSnapmirrorRelationshipRequest,
  UpdateSnapmirrorRelationshipResponse,
  UpdateSnapshotPolicyRequest,
  UpdateSnapshotPolicyResponse,
  UpdateSnapshotRequest,
  UpdateSnapshotResponse,
  UpdateStorageVirtualMachinePeerRequest,
  UpdateStorageVirtualMachinePeerResponse,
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

const fSxErrorBadRequest = {
  name: "BadRequest",
  retryable: null,
  schema: BadRequest,
};

const fSxErrorFileSystemNotFound = {
  name: "FileSystemNotFound",
  retryable: null,
  schema: FileSystemNotFound,
};

const fSxErrorInternalServerError = {
  name: "InternalServerError",
  retryable: null,
  schema: InternalServerError,
};

const fSxErrorDataRepositoryTaskEnded = {
  name: "DataRepositoryTaskEnded",
  retryable: null,
  schema: DataRepositoryTaskEnded,
};

const fSxErrorDataRepositoryTaskNotFound = {
  name: "DataRepositoryTaskNotFound",
  retryable: null,
  schema: DataRepositoryTaskNotFound,
};

const fSxErrorUnsupportedOperation = {
  name: "UnsupportedOperation",
  retryable: null,
  schema: UnsupportedOperation,
};

const fSxErrorBackupNotFound = {
  name: "BackupNotFound",
  retryable: null,
  schema: BackupNotFound,
};

const fSxErrorIncompatibleParameterError = {
  name: "IncompatibleParameterError",
  retryable: null,
  schema: IncompatibleParameterError,
};

const fSxErrorIncompatibleRegionForMultiAZ = {
  name: "IncompatibleRegionForMultiAZ",
  retryable: null,
  schema: IncompatibleRegionForMultiAZ,
};

const fSxErrorInvalidDestinationKmsKey = {
  name: "InvalidDestinationKmsKey",
  retryable: null,
  schema: InvalidDestinationKmsKey,
};

const fSxErrorInvalidRegion = {
  name: "InvalidRegion",
  retryable: null,
  schema: InvalidRegion,
};

const fSxErrorInvalidSourceKmsKey = {
  name: "InvalidSourceKmsKey",
  retryable: null,
  schema: InvalidSourceKmsKey,
};

const fSxErrorServiceLimitExceeded = {
  name: "ServiceLimitExceeded",
  retryable: null,
  schema: ServiceLimitExceeded,
};

const fSxErrorSourceBackupUnavailable = {
  name: "SourceBackupUnavailable",
  retryable: null,
  schema: SourceBackupUnavailable,
};

const fSxErrorInvalidAccessPoint = {
  name: "InvalidAccessPoint",
  retryable: null,
  schema: InvalidAccessPoint,
};

const fSxErrorInvalidRequest = {
  name: "InvalidRequest",
  retryable: null,
  schema: InvalidRequest,
};

const fSxErrorTooManyAccessPoints = {
  name: "TooManyAccessPoints",
  retryable: null,
  schema: TooManyAccessPoints,
};

const fSxErrorVolumeNotFound = {
  name: "VolumeNotFound",
  retryable: null,
  schema: VolumeNotFound,
};

const fSxErrorAccessPointAlreadyOwnedByYou = {
  name: "AccessPointAlreadyOwnedByYou",
  retryable: null,
  schema: AccessPointAlreadyOwnedByYou,
};

const fSxErrorBackupInProgress = {
  name: "BackupInProgress",
  retryable: null,
  schema: BackupInProgress,
};

const fSxErrorDataRepositoryTaskExecuting = {
  name: "DataRepositoryTaskExecuting",
  retryable: null,
  schema: DataRepositoryTaskExecuting,
};

const fSxErrorInvalidNetworkSettings = {
  name: "InvalidNetworkSettings",
  retryable: null,
  schema: InvalidNetworkSettings,
};

const fSxErrorInvalidPerUnitStorageThroughput = {
  name: "InvalidPerUnitStorageThroughput",
  retryable: null,
  schema: InvalidPerUnitStorageThroughput,
};

const fSxErrorMissingFileCacheConfiguration = {
  name: "MissingFileCacheConfiguration",
  retryable: null,
  schema: MissingFileCacheConfiguration,
};

const fSxErrorActiveDirectoryError = {
  name: "ActiveDirectoryError",
  retryable: null,
  schema: ActiveDirectoryError,
};

const fSxErrorInvalidExportPath = {
  name: "InvalidExportPath",
  retryable: null,
  schema: InvalidExportPath,
};

const fSxErrorInvalidImportPath = {
  name: "InvalidImportPath",
  retryable: null,
  schema: InvalidImportPath,
};

const fSxErrorMissingFileSystemConfiguration = {
  name: "MissingFileSystemConfiguration",
  retryable: null,
  schema: MissingFileSystemConfiguration,
};

const fSxErrorStorageVirtualMachineNotFound = {
  name: "StorageVirtualMachineNotFound",
  retryable: null,
  schema: StorageVirtualMachineNotFound,
};

const fSxErrorMissingVolumeConfiguration = {
  name: "MissingVolumeConfiguration",
  retryable: null,
  schema: MissingVolumeConfiguration,
};

const fSxErrorBackupBeingCopied = {
  name: "BackupBeingCopied",
  retryable: null,
  schema: BackupBeingCopied,
};

const fSxErrorBackupRestoring = {
  name: "BackupRestoring",
  retryable: null,
  schema: BackupRestoring,
};

const fSxErrorClusterPeerNotFound = {
  name: "ClusterPeerNotFound",
  retryable: null,
  schema: ClusterPeerNotFound,
};

const fSxErrorDataRepositoryAssociationNotFound = {
  name: "DataRepositoryAssociationNotFound",
  retryable: null,
  schema: DataRepositoryAssociationNotFound,
};

const fSxErrorFileCacheNotFound = {
  name: "FileCacheNotFound",
  retryable: null,
  schema: FileCacheNotFound,
};

const fSxErrorSnapmirrorPolicyNotFound = {
  name: "SnapmirrorPolicyNotFound",
  retryable: null,
  schema: SnapmirrorPolicyNotFound,
};

const fSxErrorSnapmirrorRelationshipNotFound = {
  name: "SnapmirrorRelationshipNotFound",
  retryable: null,
  schema: SnapmirrorRelationshipNotFound,
};

const fSxErrorSnapshotNotFound = {
  name: "SnapshotNotFound",
  retryable: null,
  schema: SnapshotNotFound,
};

const fSxErrorSnapshotPolicyNotFound = {
  name: "SnapshotPolicyNotFound",
  retryable: null,
  schema: SnapshotPolicyNotFound,
};

const fSxErrorStorageVirtualMachinePeerNotFound = {
  name: "StorageVirtualMachinePeerNotFound",
  retryable: null,
  schema: StorageVirtualMachinePeerNotFound,
};

const fSxErrorInvalidDataRepositoryType = {
  name: "InvalidDataRepositoryType",
  retryable: null,
  schema: InvalidDataRepositoryType,
};

const fSxErrorS3AccessPointAttachmentNotFound = {
  name: "S3AccessPointAttachmentNotFound",
  retryable: null,
  schema: S3AccessPointAttachmentNotFound,
};

const fSxErrorNotServiceResourceError = {
  name: "NotServiceResourceError",
  retryable: null,
  schema: NotServiceResourceError,
};

const fSxErrorResourceDoesNotSupportTagging = {
  name: "ResourceDoesNotSupportTagging",
  retryable: null,
  schema: ResourceDoesNotSupportTagging,
};

const fSxErrorResourceNotFound = {
  name: "ResourceNotFound",
  retryable: null,
  schema: ResourceNotFound,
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
      payload: AssociateFileSystemAliasesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AssociateFileSystemAliasesRequest,
    output: AssociateFileSystemAliasesResponse,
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
      payload: CancelDataRepositoryTaskRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CancelDataRepositoryTaskRequest,
    output: CancelDataRepositoryTaskResponse,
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
      payload: CopyBackupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CopyBackupRequest,
    output: CopyBackupResponse,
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
      payload: CopySnapshotAndUpdateVolumeRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CopySnapshotAndUpdateVolumeRequest,
    output: CopySnapshotAndUpdateVolumeResponse,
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
      payload: CreateAndAttachS3AccessPointRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateAndAttachS3AccessPointRequest,
    output: CreateAndAttachS3AccessPointResponse,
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
      payload: CreateBackupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateBackupRequest,
    output: CreateBackupResponse,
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

const createClusterPeerOperation = () =>
  ({
    name: "CreateClusterPeer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSimbaAPIService_v20180301.CreateClusterPeer",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: CreateClusterPeerRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateClusterPeerRequest,
    output: CreateClusterPeerResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorFileSystemNotFound,
      fSxErrorIncompatibleParameterError,
      fSxErrorServiceLimitExceeded,
      fSxErrorUnsupportedOperation,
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
      payload: CreateDataRepositoryAssociationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateDataRepositoryAssociationRequest,
    output: CreateDataRepositoryAssociationResponse,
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
      payload: CreateDataRepositoryTaskRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateDataRepositoryTaskRequest,
    output: CreateDataRepositoryTaskResponse,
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
      payload: CreateFileCacheRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateFileCacheRequest,
    output: CreateFileCacheResponse,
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
      payload: CreateFileSystemRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateFileSystemRequest,
    output: CreateFileSystemResponse,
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
      payload: CreateFileSystemFromBackupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateFileSystemFromBackupRequest,
    output: CreateFileSystemFromBackupResponse,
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

const createSnapmirrorPolicyOperation = () =>
  ({
    name: "CreateSnapmirrorPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSimbaAPIService_v20180301.CreateSnapmirrorPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: CreateSnapmirrorPolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateSnapmirrorPolicyRequest,
    output: CreateSnapmirrorPolicyResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorFileSystemNotFound,
      fSxErrorIncompatibleParameterError,
      fSxErrorServiceLimitExceeded,
      fSxErrorStorageVirtualMachineNotFound,
      fSxErrorInternalServerError,
    ],
  }) as const;

const createSnapmirrorRelationshipOperation = () =>
  ({
    name: "CreateSnapmirrorRelationship",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSSimbaAPIService_v20180301.CreateSnapmirrorRelationship",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: CreateSnapmirrorRelationshipRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateSnapmirrorRelationshipRequest,
    output: CreateSnapmirrorRelationshipResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorIncompatibleParameterError,
      fSxErrorServiceLimitExceeded,
      fSxErrorUnsupportedOperation,
      fSxErrorVolumeNotFound,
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
      payload: CreateSnapshotRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateSnapshotRequest,
    output: CreateSnapshotResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorIncompatibleParameterError,
      fSxErrorServiceLimitExceeded,
      fSxErrorVolumeNotFound,
      fSxErrorInternalServerError,
    ],
  }) as const;

const createSnapshotPolicyOperation = () =>
  ({
    name: "CreateSnapshotPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSimbaAPIService_v20180301.CreateSnapshotPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: CreateSnapshotPolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateSnapshotPolicyRequest,
    output: CreateSnapshotPolicyResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorFileSystemNotFound,
      fSxErrorIncompatibleParameterError,
      fSxErrorServiceLimitExceeded,
      fSxErrorStorageVirtualMachineNotFound,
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
      payload: CreateStorageVirtualMachineRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateStorageVirtualMachineRequest,
    output: CreateStorageVirtualMachineResponse,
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

const createStorageVirtualMachinePeerOperation = () =>
  ({
    name: "CreateStorageVirtualMachinePeer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSSimbaAPIService_v20180301.CreateStorageVirtualMachinePeer",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: CreateStorageVirtualMachinePeerRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateStorageVirtualMachinePeerRequest,
    output: CreateStorageVirtualMachinePeerResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorIncompatibleParameterError,
      fSxErrorServiceLimitExceeded,
      fSxErrorStorageVirtualMachineNotFound,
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
      payload: CreateVolumeRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateVolumeRequest,
    output: CreateVolumeResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorFileSystemNotFound,
      fSxErrorIncompatibleParameterError,
      fSxErrorMissingVolumeConfiguration,
      fSxErrorServiceLimitExceeded,
      fSxErrorStorageVirtualMachineNotFound,
      fSxErrorUnsupportedOperation,
      fSxErrorVolumeNotFound,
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
      payload: CreateVolumeFromBackupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateVolumeFromBackupRequest,
    output: CreateVolumeFromBackupResponse,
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
      payload: DeleteBackupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteBackupRequest,
    output: DeleteBackupResponse,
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

const deleteClusterPeerOperation = () =>
  ({
    name: "DeleteClusterPeer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSimbaAPIService_v20180301.DeleteClusterPeer",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: DeleteClusterPeerRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteClusterPeerRequest,
    output: DeleteClusterPeerResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorClusterPeerNotFound,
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
      payload: DeleteDataRepositoryAssociationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteDataRepositoryAssociationRequest,
    output: DeleteDataRepositoryAssociationResponse,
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
      payload: DeleteFileCacheRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteFileCacheRequest,
    output: DeleteFileCacheResponse,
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
      payload: DeleteFileSystemRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteFileSystemRequest,
    output: DeleteFileSystemResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorFileSystemNotFound,
      fSxErrorIncompatibleParameterError,
      fSxErrorServiceLimitExceeded,
      fSxErrorInternalServerError,
    ],
  }) as const;

const deleteSnapmirrorPolicyOperation = () =>
  ({
    name: "DeleteSnapmirrorPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSimbaAPIService_v20180301.DeleteSnapmirrorPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: DeleteSnapmirrorPolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteSnapmirrorPolicyRequest,
    output: DeleteSnapmirrorPolicyResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorIncompatibleParameterError,
      fSxErrorSnapmirrorPolicyNotFound,
      fSxErrorInternalServerError,
    ],
  }) as const;

const deleteSnapmirrorRelationshipOperation = () =>
  ({
    name: "DeleteSnapmirrorRelationship",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSSimbaAPIService_v20180301.DeleteSnapmirrorRelationship",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: DeleteSnapmirrorRelationshipRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteSnapmirrorRelationshipRequest,
    output: DeleteSnapmirrorRelationshipResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorIncompatibleParameterError,
      fSxErrorSnapmirrorRelationshipNotFound,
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
      payload: DeleteSnapshotRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteSnapshotRequest,
    output: DeleteSnapshotResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorIncompatibleParameterError,
      fSxErrorSnapshotNotFound,
      fSxErrorInternalServerError,
    ],
  }) as const;

const deleteSnapshotPolicyOperation = () =>
  ({
    name: "DeleteSnapshotPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSimbaAPIService_v20180301.DeleteSnapshotPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: DeleteSnapshotPolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteSnapshotPolicyRequest,
    output: DeleteSnapshotPolicyResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorIncompatibleParameterError,
      fSxErrorSnapshotPolicyNotFound,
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
      payload: DeleteStorageVirtualMachineRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteStorageVirtualMachineRequest,
    output: DeleteStorageVirtualMachineResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorIncompatibleParameterError,
      fSxErrorStorageVirtualMachineNotFound,
      fSxErrorInternalServerError,
    ],
  }) as const;

const deleteStorageVirtualMachinePeerOperation = () =>
  ({
    name: "DeleteStorageVirtualMachinePeer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSSimbaAPIService_v20180301.DeleteStorageVirtualMachinePeer",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: DeleteStorageVirtualMachinePeerRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteStorageVirtualMachinePeerRequest,
    output: DeleteStorageVirtualMachinePeerResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorIncompatibleParameterError,
      fSxErrorStorageVirtualMachinePeerNotFound,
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
      payload: DeleteVolumeRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteVolumeRequest,
    output: DeleteVolumeResponse,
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
      payload: DescribeBackupsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeBackupsRequest,
    output: DescribeBackupsResponse,
    errors: [
      fSxErrorBackupNotFound,
      fSxErrorBadRequest,
      fSxErrorFileSystemNotFound,
      fSxErrorVolumeNotFound,
      fSxErrorInternalServerError,
    ],
  }) as const;

const describeClusterPeersOperation = () =>
  ({
    name: "DescribeClusterPeers",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSimbaAPIService_v20180301.DescribeClusterPeers",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeClusterPeersRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeClusterPeersRequest,
    output: DescribeClusterPeersResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorClusterPeerNotFound,
      fSxErrorFileSystemNotFound,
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
      payload: DescribeDataRepositoryAssociationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeDataRepositoryAssociationsRequest,
    output: DescribeDataRepositoryAssociationsResponse,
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
      payload: DescribeDataRepositoryTasksRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeDataRepositoryTasksRequest,
    output: DescribeDataRepositoryTasksResponse,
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
      payload: DescribeFileCachesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeFileCachesRequest,
    output: DescribeFileCachesResponse,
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
      payload: DescribeFileSystemAliasesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeFileSystemAliasesRequest,
    output: DescribeFileSystemAliasesResponse,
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
      payload: DescribeFileSystemsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeFileSystemsRequest,
    output: DescribeFileSystemsResponse,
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
      payload: DescribeS3AccessPointAttachmentsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeS3AccessPointAttachmentsRequest,
    output: DescribeS3AccessPointAttachmentsResponse,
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
      payload: DescribeSharedVpcConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeSharedVpcConfigurationRequest,
    output: DescribeSharedVpcConfigurationResponse,
    errors: [fSxErrorBadRequest, fSxErrorInternalServerError],
  }) as const;

const describeSnapmirrorPoliciesOperation = () =>
  ({
    name: "DescribeSnapmirrorPolicies",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSimbaAPIService_v20180301.DescribeSnapmirrorPolicies",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeSnapmirrorPoliciesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeSnapmirrorPoliciesRequest,
    output: DescribeSnapmirrorPoliciesResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorSnapmirrorPolicyNotFound,
      fSxErrorInternalServerError,
    ],
  }) as const;

const describeSnapmirrorRelationshipsOperation = () =>
  ({
    name: "DescribeSnapmirrorRelationships",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSSimbaAPIService_v20180301.DescribeSnapmirrorRelationships",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeSnapmirrorRelationshipsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeSnapmirrorRelationshipsRequest,
    output: DescribeSnapmirrorRelationshipsResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorSnapmirrorRelationshipNotFound,
      fSxErrorVolumeNotFound,
      fSxErrorInternalServerError,
    ],
  }) as const;

const describeSnapshotPoliciesOperation = () =>
  ({
    name: "DescribeSnapshotPolicies",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSimbaAPIService_v20180301.DescribeSnapshotPolicies",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeSnapshotPoliciesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeSnapshotPoliciesRequest,
    output: DescribeSnapshotPoliciesResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorSnapshotPolicyNotFound,
      fSxErrorInternalServerError,
    ],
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
      payload: DescribeSnapshotsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeSnapshotsRequest,
    output: DescribeSnapshotsResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorSnapshotNotFound,
      fSxErrorInternalServerError,
    ],
  }) as const;

const describeStorageVirtualMachinePeersOperation = () =>
  ({
    name: "DescribeStorageVirtualMachinePeers",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSSimbaAPIService_v20180301.DescribeStorageVirtualMachinePeers",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeStorageVirtualMachinePeersRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeStorageVirtualMachinePeersRequest,
    output: DescribeStorageVirtualMachinePeersResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorFileSystemNotFound,
      fSxErrorStorageVirtualMachineNotFound,
      fSxErrorStorageVirtualMachinePeerNotFound,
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
      payload: DescribeStorageVirtualMachinesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeStorageVirtualMachinesRequest,
    output: DescribeStorageVirtualMachinesResponse,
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
      payload: DescribeVolumesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeVolumesRequest,
    output: DescribeVolumesResponse,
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
      payload: DetachAndDeleteS3AccessPointRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DetachAndDeleteS3AccessPointRequest,
    output: DetachAndDeleteS3AccessPointResponse,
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
      payload: DisassociateFileSystemAliasesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DisassociateFileSystemAliasesRequest,
    output: DisassociateFileSystemAliasesResponse,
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
      payload: ListTagsForResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponse,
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
      payload: ReleaseFileSystemNfsV3LocksRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ReleaseFileSystemNfsV3LocksRequest,
    output: ReleaseFileSystemNfsV3LocksResponse,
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
      payload: RestoreVolumeFromSnapshotRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RestoreVolumeFromSnapshotRequest,
    output: RestoreVolumeFromSnapshotResponse,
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
      payload: StartMisconfiguredStateRecoveryRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartMisconfiguredStateRecoveryRequest,
    output: StartMisconfiguredStateRecoveryResponse,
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
      payload: TagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: TagResourceRequest,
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
      payload: UntagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UntagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      fSxErrorBadRequest,
      fSxErrorNotServiceResourceError,
      fSxErrorResourceDoesNotSupportTagging,
      fSxErrorResourceNotFound,
      fSxErrorInternalServerError,
    ],
  }) as const;

const updateClusterPeerOperation = () =>
  ({
    name: "UpdateClusterPeer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSimbaAPIService_v20180301.UpdateClusterPeer",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: UpdateClusterPeerRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateClusterPeerRequest,
    output: UpdateClusterPeerResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorClusterPeerNotFound,
      fSxErrorIncompatibleParameterError,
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
      payload: UpdateDataRepositoryAssociationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateDataRepositoryAssociationRequest,
    output: UpdateDataRepositoryAssociationResponse,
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
      payload: UpdateFileCacheRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateFileCacheRequest,
    output: UpdateFileCacheResponse,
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
      payload: UpdateFileSystemRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateFileSystemRequest,
    output: UpdateFileSystemResponse,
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
      payload: UpdateSharedVpcConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateSharedVpcConfigurationRequest,
    output: UpdateSharedVpcConfigurationResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorIncompatibleParameterError,
      fSxErrorInternalServerError,
    ],
  }) as const;

const updateSnapmirrorPolicyOperation = () =>
  ({
    name: "UpdateSnapmirrorPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSimbaAPIService_v20180301.UpdateSnapmirrorPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: UpdateSnapmirrorPolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateSnapmirrorPolicyRequest,
    output: UpdateSnapmirrorPolicyResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorIncompatibleParameterError,
      fSxErrorSnapmirrorPolicyNotFound,
      fSxErrorInternalServerError,
    ],
  }) as const;

const updateSnapmirrorRelationshipOperation = () =>
  ({
    name: "UpdateSnapmirrorRelationship",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSSimbaAPIService_v20180301.UpdateSnapmirrorRelationship",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: UpdateSnapmirrorRelationshipRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateSnapmirrorRelationshipRequest,
    output: UpdateSnapmirrorRelationshipResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorIncompatibleParameterError,
      fSxErrorSnapmirrorRelationshipNotFound,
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
      payload: UpdateSnapshotRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateSnapshotRequest,
    output: UpdateSnapshotResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorIncompatibleParameterError,
      fSxErrorSnapshotNotFound,
      fSxErrorInternalServerError,
    ],
  }) as const;

const updateSnapshotPolicyOperation = () =>
  ({
    name: "UpdateSnapshotPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSimbaAPIService_v20180301.UpdateSnapshotPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: UpdateSnapshotPolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateSnapshotPolicyRequest,
    output: UpdateSnapshotPolicyResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorIncompatibleParameterError,
      fSxErrorSnapshotPolicyNotFound,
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
      payload: UpdateStorageVirtualMachineRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateStorageVirtualMachineRequest,
    output: UpdateStorageVirtualMachineResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorIncompatibleParameterError,
      fSxErrorStorageVirtualMachineNotFound,
      fSxErrorUnsupportedOperation,
      fSxErrorInternalServerError,
    ],
  }) as const;

const updateStorageVirtualMachinePeerOperation = () =>
  ({
    name: "UpdateStorageVirtualMachinePeer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSSimbaAPIService_v20180301.UpdateStorageVirtualMachinePeer",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: UpdateStorageVirtualMachinePeerRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateStorageVirtualMachinePeerRequest,
    output: UpdateStorageVirtualMachinePeerResponse,
    errors: [
      fSxErrorBadRequest,
      fSxErrorIncompatibleParameterError,
      fSxErrorStorageVirtualMachinePeerNotFound,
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
      payload: UpdateVolumeRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateVolumeRequest,
    output: UpdateVolumeResponse,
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
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(associateFileSystemAliasesOperation()),
  );

/** Cancels an existing Amazon FSx for Lustre data repository task if that task is in either the PENDING or EXECUTING state. When you cancel an export task, Amazon FSx does the following. */
export const makeCancelDataRepositoryTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(cancelDataRepositoryTaskOperation()),
  );

/** Copies an existing backup within the same Amazon Web Services account to another Amazon Web Services Region (cross-Region copy) or within the same Amazon Web Services Region (in-Region copy). You can have up to five backup copy requests in progress to a single destination Region per account. */
export const makeCopyBackup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(copyBackupOperation()),
  );

/** Updates an existing volume by using a snapshot from another Amazon FSx for OpenZFS file system. For more information, see on-demand data replication in the Amazon FSx for OpenZFS User Guide. */
export const makeCopySnapshotAndUpdateVolume = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(copySnapshotAndUpdateVolumeOperation()),
  );

/** Creates an S3 access point and attaches it to an Amazon FSx volume. For FSx for OpenZFS file systems, the volume must be hosted on a high-availability file system, either Single-AZ or Multi-AZ. For more information, see Accessing your data using Amazon S3 access points in the Amazon FSx for OpenZFS User Guide. For FSx for ONTAP file systems, see Accessing data using Amazon S3 access points in the Amazon FSx for NetApp ONTAP User Guide. */
export const makeCreateAndAttachS3AccessPoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(createAndAttachS3AccessPointOperation()),
  );

/** Creates a backup of an existing Amazon FSx for Windows File Server file system, Amazon FSx for Lustre file system, Amazon FSx for NetApp ONTAP volume, or Amazon FSx for OpenZFS file system. We recommend creating regular backups so that you can restore a file system or volume from a backup if an issue arises with the original file system or volume. */
export const makeCreateBackup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(createBackupOperation()),
  );

/** Creates a cluster peer relationship between an Amazon FSx for NetApp ONTAP file system and another ONTAP cluster. */
export const makeCreateClusterPeer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(createClusterPeerOperation()),
  );

/** Creates an Amazon FSx for Lustre data repository association (DRA). A data repository association is a link between a directory on the file system and an Amazon S3 bucket or prefix. You can have a maximum of 8 data repository associations on a file system. Data repository associations are supported on all FSx for Lustre 2.12 and 2.15 file systems, excluding scratch_1 deployment type. */
export const makeCreateDataRepositoryAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(createDataRepositoryAssociationOperation()),
  );

/** Creates an Amazon FSx for Lustre data repository task. A CreateDataRepositoryTask operation will fail if a data repository is not linked to the FSx file system. */
export const makeCreateDataRepositoryTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(createDataRepositoryTaskOperation()),
  );

/** Creates a new Amazon File Cache resource. */
export const makeCreateFileCache = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(createFileCacheOperation()),
  );

/** Creates a new, empty Amazon FSx file system. You can create the following supported Amazon FSx file systems using the CreateFileSystem API operation: */
export const makeCreateFileSystem = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(createFileSystemOperation()),
  );

/** Creates a new Amazon FSx for Lustre, Amazon FSx for Windows File Server, or Amazon FSx for OpenZFS file system from an existing Amazon FSx backup. */
export const makeCreateFileSystemFromBackup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(createFileSystemFromBackupOperation()),
  );

/** Creates a SnapMirror policy for an Amazon FSx for NetApp ONTAP file system or storage virtual machine (SVM). A SnapMirror policy defines how the SnapMirror relationships that use the policy replicate data, including which snapshots to transfer, the maximum number of snapshots to retain on the destination volume, and when to transfer data. */
export const makeCreateSnapmirrorPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(createSnapmirrorPolicyOperation()),
  );

/** Creates a SnapMirror relationship that replicates data from a source volume to a destination volume on an Amazon FSx for NetApp ONTAP file system. */
export const makeCreateSnapmirrorRelationship = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(createSnapmirrorRelationshipOperation()),
  );

/** Creates a snapshot of an existing Amazon FSx for OpenZFS or Amazon FSx for NetApp ONTAP volume. With snapshots, you can easily undo file changes and compare file versions by restoring the volume to a previous version. */
export const makeCreateSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(createSnapshotOperation()),
  );

/** Creates a snapshot policy for an Amazon FSx for NetApp ONTAP file system or storage virtual machine (SVM). A snapshot policy defines the schedules on which ONTAP automatically creates snapshots of the volumes that use the policy, and the maximum number of snapshots to retain for each schedule. */
export const makeCreateSnapshotPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(createSnapshotPolicyOperation()),
  );

/** Creates a storage virtual machine (SVM) for an Amazon FSx for ONTAP file system. */
export const makeCreateStorageVirtualMachine = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(createStorageVirtualMachineOperation()),
  );

/** Creates a storage virtual machine (SVM) peer relationship between an SVM on an Amazon FSx for NetApp ONTAP file system and another SVM. */
export const makeCreateStorageVirtualMachinePeer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(createStorageVirtualMachinePeerOperation()),
  );

/** Creates an FSx for ONTAP or Amazon FSx for OpenZFS storage volume. */
export const makeCreateVolume = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(createVolumeOperation()),
  );

/** Creates a new Amazon FSx for NetApp ONTAP volume from an existing Amazon FSx volume backup. */
export const makeCreateVolumeFromBackup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(createVolumeFromBackupOperation()),
  );

/** Deletes an Amazon FSx backup. After deletion, the backup no longer exists, and its data is gone. */
export const makeDeleteBackup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(deleteBackupOperation()),
  );

/** Deletes an Amazon FSx for NetApp ONTAP cluster peer relationship. */
export const makeDeleteClusterPeer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(deleteClusterPeerOperation()),
  );

/** Deletes a data repository association on an Amazon FSx for Lustre file system. Deleting the data repository association unlinks the file system from the Amazon S3 bucket. When deleting a data repository association, you have the option of deleting the data in the file system that corresponds to the data repository association. Data repository associations are supported on all FSx for Lustre 2.12 and 2.15 file systems, excluding scratch_1 deployment type. */
export const makeDeleteDataRepositoryAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(deleteDataRepositoryAssociationOperation()),
  );

/** Deletes an Amazon File Cache resource. After deletion, the cache no longer exists, and its data is gone. */
export const makeDeleteFileCache = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(deleteFileCacheOperation()),
  );

/** Deletes a file system. After deletion, the file system no longer exists, and its data is gone. Any existing automatic backups and snapshots are also deleted. */
export const makeDeleteFileSystem = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(deleteFileSystemOperation()),
  );

/** Deletes an Amazon FSx for NetApp ONTAP SnapMirror policy. */
export const makeDeleteSnapmirrorPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(deleteSnapmirrorPolicyOperation()),
  );

/** Deletes an Amazon FSx for NetApp ONTAP SnapMirror relationship. */
export const makeDeleteSnapmirrorRelationship = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(deleteSnapmirrorRelationshipOperation()),
  );

/** Deletes an Amazon FSx for OpenZFS or Amazon FSx for NetApp ONTAP snapshot. After deletion, the snapshot no longer exists, and its data is gone. Deleting a snapshot doesn't affect snapshots stored in a file system backup. */
export const makeDeleteSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(deleteSnapshotOperation()),
  );

/** Deletes an Amazon FSx for NetApp ONTAP snapshot policy. */
export const makeDeleteSnapshotPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(deleteSnapshotPolicyOperation()),
  );

/** Deletes an existing Amazon FSx for ONTAP storage virtual machine (SVM). Prior to deleting an SVM, you must delete all non-root volumes in the SVM, otherwise the operation will fail. */
export const makeDeleteStorageVirtualMachine = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(deleteStorageVirtualMachineOperation()),
  );

/** Deletes an Amazon FSx for NetApp ONTAP storage virtual machine (SVM) peer relationship. */
export const makeDeleteStorageVirtualMachinePeer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(deleteStorageVirtualMachinePeerOperation()),
  );

/** Deletes an Amazon FSx for NetApp ONTAP or Amazon FSx for OpenZFS volume. */
export const makeDeleteVolume = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(deleteVolumeOperation()),
  );

/** Returns the description of a specific Amazon FSx backup, if a BackupIds value is provided for that backup. Otherwise, it returns all backups owned by your Amazon Web Services account in the Amazon Web Services Region of the endpoint that you're calling. This call returns one page. Use describeBackupsPages to read subsequent pages. */
export const makeDescribeBackups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(describeBackupsOperation()),
  );

/** Returns the description of specific Amazon FSx for NetApp ONTAP cluster peers, if a ClusterPeerIds value is provided. Otherwise, this operation returns all cluster peers owned by your Amazon Web Services account in the Amazon Web Services Region of the endpoint that you're calling. This call returns one page. Use describeClusterPeersPages to read subsequent pages. */
export const makeDescribeClusterPeers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(describeClusterPeersOperation()),
  );

/** Returns the description of specific Amazon FSx for Lustre or Amazon File Cache data repository associations, if one or more AssociationIds values are provided in the request, or if filters are used in the request. Data repository associations are supported on Amazon File Cache resources and all FSx for Lustre 2.12 and 2,15 file systems, excluding scratch_1 deployment type. This call returns one page. Use describeDataRepositoryAssociationsPages to read subsequent pages. */
export const makeDescribeDataRepositoryAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(
      describeDataRepositoryAssociationsOperation(),
    ),
  );

/** Returns the description of specific Amazon FSx for Lustre or Amazon File Cache data repository tasks, if one or more TaskIds values are provided in the request, or if filters are used in the request. You can use filters to narrow the response to include just tasks for specific file systems or caches, or tasks in a specific lifecycle state. Otherwise, it returns all data repository tasks owned by your Amazon Web Services account in the Amazon Web Services Region of the endpoint that you're calling. This call returns one page. Use describeDataRepositoryTasksPages to read subsequent pages. */
export const makeDescribeDataRepositoryTasks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(describeDataRepositoryTasksOperation()),
  );

/** Returns the description of a specific Amazon File Cache resource, if a FileCacheIds value is provided for that cache. Otherwise, it returns descriptions of all caches owned by your Amazon Web Services account in the Amazon Web Services Region of the endpoint that you're calling. This call returns one page. Use describeFileCachesPages to read subsequent pages. */
export const makeDescribeFileCaches = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(describeFileCachesOperation()),
  );

/** Returns the DNS aliases that are associated with the specified Amazon FSx for Windows File Server file system. A history of all DNS aliases that have been associated with and disassociated from the file system is available in the list of AdministrativeAction provided in the DescribeFileSystems operation response. This call returns one page. Use describeFileSystemAliasesPages to read subsequent pages. */
export const makeDescribeFileSystemAliases = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(describeFileSystemAliasesOperation()),
  );

/** Returns the description of specific Amazon FSx file systems, if a FileSystemIds value is provided for that file system. Otherwise, it returns descriptions of all file systems owned by your Amazon Web Services account in the Amazon Web Services Region of the endpoint that you're calling. This call returns one page. Use describeFileSystemsPages to read subsequent pages. */
export const makeDescribeFileSystems = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(describeFileSystemsOperation()),
  );

/** Describes one or more S3 access points attached to Amazon FSx volumes. This call returns one page. Use describeS3AccessPointAttachmentsPages to read subsequent pages. */
export const makeDescribeS3AccessPointAttachments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(describeS3AccessPointAttachmentsOperation()),
  );

/** Indicates whether participant accounts in your organization can create Amazon FSx for NetApp ONTAP Multi-AZ file systems in subnets that are shared by a virtual private cloud (VPC) owner. For more information, see Creating FSx for ONTAP file systems in shared subnets. */
export const makeDescribeSharedVpcConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(describeSharedVpcConfigurationOperation()),
  );

/** Returns the description of specific Amazon FSx for NetApp ONTAP SnapMirror policies, if a SnapmirrorPolicyIds value is provided. Otherwise, this operation returns all SnapMirror policies owned by your Amazon Web Services account in the Amazon Web Services Region of the endpoint that you're calling. This call returns one page. Use describeSnapmirrorPoliciesPages to read subsequent pages. */
export const makeDescribeSnapmirrorPolicies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(describeSnapmirrorPoliciesOperation()),
  );

/** Returns the description of specific Amazon FSx for NetApp ONTAP SnapMirror relationships, if a SnapmirrorRelationshipIds value is provided. Otherwise, this operation returns all SnapMirror relationships owned by your Amazon Web Services account in the Amazon Web Services Region of the endpoint that you're calling. This call returns one page. Use describeSnapmirrorRelationshipsPages to read subsequent pages. */
export const makeDescribeSnapmirrorRelationships = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(describeSnapmirrorRelationshipsOperation()),
  );

/** Returns the description of specific Amazon FSx for NetApp ONTAP snapshot policies, if a SnapshotPolicyIds value is provided. Otherwise, this operation returns all snapshot policies owned by your Amazon Web Services account in the Amazon Web Services Region of the endpoint that you're calling. This call returns one page. Use describeSnapshotPoliciesPages to read subsequent pages. */
export const makeDescribeSnapshotPolicies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(describeSnapshotPoliciesOperation()),
  );

/** Returns the description of specific Amazon FSx for OpenZFS and Amazon FSx for NetApp ONTAP snapshots, if a SnapshotIds value is provided. Otherwise, this operation returns all snapshots owned by your Amazon Web Services account in the Amazon Web Services Region of the endpoint that you're calling. This call returns one page. Use describeSnapshotsPages to read subsequent pages. */
export const makeDescribeSnapshots = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(describeSnapshotsOperation()),
  );

/** Returns the description of specific Amazon FSx for NetApp ONTAP storage virtual machine (SVM) peers, if a StorageVirtualMachinePeerIds value is provided. Otherwise, this operation returns all SVM peers owned by your Amazon Web Services account in the Amazon Web Services Region of the endpoint that you're calling. This call returns one page. Use describeStorageVirtualMachinePeersPages to read subsequent pages. */
export const makeDescribeStorageVirtualMachinePeers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(
      describeStorageVirtualMachinePeersOperation(),
    ),
  );

/** Describes one or more Amazon FSx for NetApp ONTAP storage virtual machines (SVMs). This call returns one page. Use describeStorageVirtualMachinesPages to read subsequent pages. */
export const makeDescribeStorageVirtualMachines = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(describeStorageVirtualMachinesOperation()),
  );

/** Describes one or more Amazon FSx for NetApp ONTAP or Amazon FSx for OpenZFS volumes. This call returns one page. Use describeVolumesPages to read subsequent pages. */
export const makeDescribeVolumes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(describeVolumesOperation()),
  );

/** Detaches an S3 access point from an Amazon FSx volume and deletes the S3 access point. */
export const makeDetachAndDeleteS3AccessPoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(detachAndDeleteS3AccessPointOperation()),
  );

/** Use this action to disassociate, or remove, one or more Domain Name Service (DNS) aliases from an Amazon FSx for Windows File Server file system. If you attempt to disassociate a DNS alias that is not associated with the file system, Amazon FSx responds with an HTTP status code 400 (Bad Request). For more information, see Working with DNS Aliases. */
export const makeDisassociateFileSystemAliases = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(disassociateFileSystemAliasesOperation()),
  );

/** Lists tags for Amazon FSx resources. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(listTagsForResourceOperation()),
  );

/** Releases the file system lock from an Amazon FSx for OpenZFS file system. */
export const makeReleaseFileSystemNfsV3Locks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(releaseFileSystemNfsV3LocksOperation()),
  );

/** Returns an Amazon FSx for OpenZFS volume to the state saved by the specified snapshot. */
export const makeRestoreVolumeFromSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(restoreVolumeFromSnapshotOperation()),
  );

/** After performing steps to repair the Active Directory configuration of an FSx for Windows File Server file system, use this action to initiate the process of Amazon FSx attempting to reconnect to the file system. */
export const makeStartMisconfiguredStateRecovery = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(startMisconfiguredStateRecoveryOperation()),
  );

/** Tags an Amazon FSx resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(tagResourceOperation()),
  );

/** This action removes a tag from an Amazon FSx resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(untagResourceOperation()),
  );

/** Updates an Amazon FSx for NetApp ONTAP cluster peer relationship. */
export const makeUpdateClusterPeer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(updateClusterPeerOperation()),
  );

/** Updates the configuration of an existing data repository association on an Amazon FSx for Lustre file system. Data repository associations are supported on all FSx for Lustre 2.12 and 2.15 file systems, excluding scratch_1 deployment type. */
export const makeUpdateDataRepositoryAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(updateDataRepositoryAssociationOperation()),
  );

/** Updates the configuration of an existing Amazon File Cache resource. You can update multiple properties in a single request. */
export const makeUpdateFileCache = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(updateFileCacheOperation()),
  );

/** Use this operation to update the configuration of an existing Amazon FSx file system. You can update multiple properties in a single request. */
export const makeUpdateFileSystem = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(updateFileSystemOperation()),
  );

/** Configures whether participant accounts in your organization can create Amazon FSx for NetApp ONTAP Multi-AZ file systems in subnets that are shared by a virtual private cloud (VPC) owner. For more information, see the Amazon FSx for NetApp ONTAP User Guide. */
export const makeUpdateSharedVpcConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(updateSharedVpcConfigurationOperation()),
  );

/** Updates an Amazon FSx for NetApp ONTAP SnapMirror policy. */
export const makeUpdateSnapmirrorPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(updateSnapmirrorPolicyOperation()),
  );

/** Updates an Amazon FSx for NetApp ONTAP SnapMirror relationship. */
export const makeUpdateSnapmirrorRelationship = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(updateSnapmirrorRelationshipOperation()),
  );

/** Updates an Amazon FSx for OpenZFS or Amazon FSx for NetApp ONTAP snapshot. */
export const makeUpdateSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(updateSnapshotOperation()),
  );

/** Updates an Amazon FSx for NetApp ONTAP snapshot policy. You can enable or disable the snapshot policy. */
export const makeUpdateSnapshotPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(updateSnapshotPolicyOperation()),
  );

/** Updates an FSx for ONTAP storage virtual machine (SVM). */
export const makeUpdateStorageVirtualMachine = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(updateStorageVirtualMachineOperation()),
  );

/** Updates an Amazon FSx for NetApp ONTAP storage virtual machine (SVM) peer relationship. */
export const makeUpdateStorageVirtualMachinePeer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(updateStorageVirtualMachinePeerOperation()),
  );

/** Updates the configuration of an Amazon FSx for NetApp ONTAP or Amazon FSx for OpenZFS volume. */
export const makeUpdateVolume = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(fSxService)(updateVolumeOperation()),
  );

/** The makeFSxClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeFSxClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(fSxService);
  const bindOperationPages = aws.bindOperationPages(fSxService);
  const describeBackupsOperationDefinition = describeBackupsOperation();
  const describeClusterPeersOperationDefinition =
    describeClusterPeersOperation();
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
  const describeSnapmirrorPoliciesOperationDefinition =
    describeSnapmirrorPoliciesOperation();
  const describeSnapmirrorRelationshipsOperationDefinition =
    describeSnapmirrorRelationshipsOperation();
  const describeSnapshotPoliciesOperationDefinition =
    describeSnapshotPoliciesOperation();
  const describeSnapshotsOperationDefinition = describeSnapshotsOperation();
  const describeStorageVirtualMachinePeersOperationDefinition =
    describeStorageVirtualMachinePeersOperation();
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
    /** Creates an S3 access point and attaches it to an Amazon FSx volume. For FSx for OpenZFS file systems, the volume must be hosted on a high-availability file system, either Single-AZ or Multi-AZ. For more information, see Accessing your data using Amazon S3 access points in the Amazon FSx for OpenZFS User Guide. For FSx for ONTAP file systems, see Accessing data using Amazon S3 access points in the Amazon FSx for NetApp ONTAP User Guide. */
    createAndAttachS3AccessPoint: bindOperation(
      createAndAttachS3AccessPointOperation(),
    ),
    /** Creates a backup of an existing Amazon FSx for Windows File Server file system, Amazon FSx for Lustre file system, Amazon FSx for NetApp ONTAP volume, or Amazon FSx for OpenZFS file system. We recommend creating regular backups so that you can restore a file system or volume from a backup if an issue arises with the original file system or volume. */
    createBackup: bindOperation(createBackupOperation()),
    /** Creates a cluster peer relationship between an Amazon FSx for NetApp ONTAP file system and another ONTAP cluster. */
    createClusterPeer: bindOperation(createClusterPeerOperation()),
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
    /** Creates a SnapMirror policy for an Amazon FSx for NetApp ONTAP file system or storage virtual machine (SVM). A SnapMirror policy defines how the SnapMirror relationships that use the policy replicate data, including which snapshots to transfer, the maximum number of snapshots to retain on the destination volume, and when to transfer data. */
    createSnapmirrorPolicy: bindOperation(createSnapmirrorPolicyOperation()),
    /** Creates a SnapMirror relationship that replicates data from a source volume to a destination volume on an Amazon FSx for NetApp ONTAP file system. */
    createSnapmirrorRelationship: bindOperation(
      createSnapmirrorRelationshipOperation(),
    ),
    /** Creates a snapshot of an existing Amazon FSx for OpenZFS or Amazon FSx for NetApp ONTAP volume. With snapshots, you can easily undo file changes and compare file versions by restoring the volume to a previous version. */
    createSnapshot: bindOperation(createSnapshotOperation()),
    /** Creates a snapshot policy for an Amazon FSx for NetApp ONTAP file system or storage virtual machine (SVM). A snapshot policy defines the schedules on which ONTAP automatically creates snapshots of the volumes that use the policy, and the maximum number of snapshots to retain for each schedule. */
    createSnapshotPolicy: bindOperation(createSnapshotPolicyOperation()),
    /** Creates a storage virtual machine (SVM) for an Amazon FSx for ONTAP file system. */
    createStorageVirtualMachine: bindOperation(
      createStorageVirtualMachineOperation(),
    ),
    /** Creates a storage virtual machine (SVM) peer relationship between an SVM on an Amazon FSx for NetApp ONTAP file system and another SVM. */
    createStorageVirtualMachinePeer: bindOperation(
      createStorageVirtualMachinePeerOperation(),
    ),
    /** Creates an FSx for ONTAP or Amazon FSx for OpenZFS storage volume. */
    createVolume: bindOperation(createVolumeOperation()),
    /** Creates a new Amazon FSx for NetApp ONTAP volume from an existing Amazon FSx volume backup. */
    createVolumeFromBackup: bindOperation(createVolumeFromBackupOperation()),
    /** Deletes an Amazon FSx backup. After deletion, the backup no longer exists, and its data is gone. */
    deleteBackup: bindOperation(deleteBackupOperation()),
    /** Deletes an Amazon FSx for NetApp ONTAP cluster peer relationship. */
    deleteClusterPeer: bindOperation(deleteClusterPeerOperation()),
    /** Deletes a data repository association on an Amazon FSx for Lustre file system. Deleting the data repository association unlinks the file system from the Amazon S3 bucket. When deleting a data repository association, you have the option of deleting the data in the file system that corresponds to the data repository association. Data repository associations are supported on all FSx for Lustre 2.12 and 2.15 file systems, excluding scratch_1 deployment type. */
    deleteDataRepositoryAssociation: bindOperation(
      deleteDataRepositoryAssociationOperation(),
    ),
    /** Deletes an Amazon File Cache resource. After deletion, the cache no longer exists, and its data is gone. */
    deleteFileCache: bindOperation(deleteFileCacheOperation()),
    /** Deletes a file system. After deletion, the file system no longer exists, and its data is gone. Any existing automatic backups and snapshots are also deleted. */
    deleteFileSystem: bindOperation(deleteFileSystemOperation()),
    /** Deletes an Amazon FSx for NetApp ONTAP SnapMirror policy. */
    deleteSnapmirrorPolicy: bindOperation(deleteSnapmirrorPolicyOperation()),
    /** Deletes an Amazon FSx for NetApp ONTAP SnapMirror relationship. */
    deleteSnapmirrorRelationship: bindOperation(
      deleteSnapmirrorRelationshipOperation(),
    ),
    /** Deletes an Amazon FSx for OpenZFS or Amazon FSx for NetApp ONTAP snapshot. After deletion, the snapshot no longer exists, and its data is gone. Deleting a snapshot doesn't affect snapshots stored in a file system backup. */
    deleteSnapshot: bindOperation(deleteSnapshotOperation()),
    /** Deletes an Amazon FSx for NetApp ONTAP snapshot policy. */
    deleteSnapshotPolicy: bindOperation(deleteSnapshotPolicyOperation()),
    /** Deletes an existing Amazon FSx for ONTAP storage virtual machine (SVM). Prior to deleting an SVM, you must delete all non-root volumes in the SVM, otherwise the operation will fail. */
    deleteStorageVirtualMachine: bindOperation(
      deleteStorageVirtualMachineOperation(),
    ),
    /** Deletes an Amazon FSx for NetApp ONTAP storage virtual machine (SVM) peer relationship. */
    deleteStorageVirtualMachinePeer: bindOperation(
      deleteStorageVirtualMachinePeerOperation(),
    ),
    /** Deletes an Amazon FSx for NetApp ONTAP or Amazon FSx for OpenZFS volume. */
    deleteVolume: bindOperation(deleteVolumeOperation()),
    /** Returns the description of a specific Amazon FSx backup, if a BackupIds value is provided for that backup. Otherwise, it returns all backups owned by your Amazon Web Services account in the Amazon Web Services Region of the endpoint that you're calling. This call returns one page. Use describeBackupsPages to read subsequent pages. */
    describeBackups: bindOperation(describeBackupsOperationDefinition),
    /** Returns the description of specific Amazon FSx for NetApp ONTAP cluster peers, if a ClusterPeerIds value is provided. Otherwise, this operation returns all cluster peers owned by your Amazon Web Services account in the Amazon Web Services Region of the endpoint that you're calling. This call returns one page. Use describeClusterPeersPages to read subsequent pages. */
    describeClusterPeers: bindOperation(
      describeClusterPeersOperationDefinition,
    ),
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
    /** Returns the description of specific Amazon FSx for NetApp ONTAP SnapMirror policies, if a SnapmirrorPolicyIds value is provided. Otherwise, this operation returns all SnapMirror policies owned by your Amazon Web Services account in the Amazon Web Services Region of the endpoint that you're calling. This call returns one page. Use describeSnapmirrorPoliciesPages to read subsequent pages. */
    describeSnapmirrorPolicies: bindOperation(
      describeSnapmirrorPoliciesOperationDefinition,
    ),
    /** Returns the description of specific Amazon FSx for NetApp ONTAP SnapMirror relationships, if a SnapmirrorRelationshipIds value is provided. Otherwise, this operation returns all SnapMirror relationships owned by your Amazon Web Services account in the Amazon Web Services Region of the endpoint that you're calling. This call returns one page. Use describeSnapmirrorRelationshipsPages to read subsequent pages. */
    describeSnapmirrorRelationships: bindOperation(
      describeSnapmirrorRelationshipsOperationDefinition,
    ),
    /** Returns the description of specific Amazon FSx for NetApp ONTAP snapshot policies, if a SnapshotPolicyIds value is provided. Otherwise, this operation returns all snapshot policies owned by your Amazon Web Services account in the Amazon Web Services Region of the endpoint that you're calling. This call returns one page. Use describeSnapshotPoliciesPages to read subsequent pages. */
    describeSnapshotPolicies: bindOperation(
      describeSnapshotPoliciesOperationDefinition,
    ),
    /** Returns the description of specific Amazon FSx for OpenZFS and Amazon FSx for NetApp ONTAP snapshots, if a SnapshotIds value is provided. Otherwise, this operation returns all snapshots owned by your Amazon Web Services account in the Amazon Web Services Region of the endpoint that you're calling. This call returns one page. Use describeSnapshotsPages to read subsequent pages. */
    describeSnapshots: bindOperation(describeSnapshotsOperationDefinition),
    /** Returns the description of specific Amazon FSx for NetApp ONTAP storage virtual machine (SVM) peers, if a StorageVirtualMachinePeerIds value is provided. Otherwise, this operation returns all SVM peers owned by your Amazon Web Services account in the Amazon Web Services Region of the endpoint that you're calling. This call returns one page. Use describeStorageVirtualMachinePeersPages to read subsequent pages. */
    describeStorageVirtualMachinePeers: bindOperation(
      describeStorageVirtualMachinePeersOperationDefinition,
    ),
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
    /** Updates an Amazon FSx for NetApp ONTAP cluster peer relationship. */
    updateClusterPeer: bindOperation(updateClusterPeerOperation()),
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
    /** Updates an Amazon FSx for NetApp ONTAP SnapMirror policy. */
    updateSnapmirrorPolicy: bindOperation(updateSnapmirrorPolicyOperation()),
    /** Updates an Amazon FSx for NetApp ONTAP SnapMirror relationship. */
    updateSnapmirrorRelationship: bindOperation(
      updateSnapmirrorRelationshipOperation(),
    ),
    /** Updates an Amazon FSx for OpenZFS or Amazon FSx for NetApp ONTAP snapshot. */
    updateSnapshot: bindOperation(updateSnapshotOperation()),
    /** Updates an Amazon FSx for NetApp ONTAP snapshot policy. You can enable or disable the snapshot policy. */
    updateSnapshotPolicy: bindOperation(updateSnapshotPolicyOperation()),
    /** Updates an FSx for ONTAP storage virtual machine (SVM). */
    updateStorageVirtualMachine: bindOperation(
      updateStorageVirtualMachineOperation(),
    ),
    /** Updates an Amazon FSx for NetApp ONTAP storage virtual machine (SVM) peer relationship. */
    updateStorageVirtualMachinePeer: bindOperation(
      updateStorageVirtualMachinePeerOperation(),
    ),
    /** Updates the configuration of an Amazon FSx for NetApp ONTAP or Amazon FSx for OpenZFS volume. */
    updateVolume: bindOperation(updateVolumeOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeBackupsPages: bindOperationPages(
      describeBackupsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeClusterPeersPages: bindOperationPages(
      describeClusterPeersOperationDefinition,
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
    describeSnapmirrorPoliciesPages: bindOperationPages(
      describeSnapmirrorPoliciesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeSnapmirrorRelationshipsPages: bindOperationPages(
      describeSnapmirrorRelationshipsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeSnapshotPoliciesPages: bindOperationPages(
      describeSnapshotPoliciesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeSnapshotsPages: bindOperationPages(
      describeSnapshotsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeStorageVirtualMachinePeersPages: bindOperationPages(
      describeStorageVirtualMachinePeersOperationDefinition,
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
