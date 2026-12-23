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
  AccessPointAlreadyExists,
  AccessPointLimitExceeded,
  AccessPointNotFound,
  AvailabilityZonesMismatch,
  BadRequest,
  ConflictException,
  CreateAccessPointRequest,
  CreateAccessPointResponseContent,
  CreateFileSystemRequest,
  CreateFileSystemResponseContent,
  CreateMountSessionRequest,
  CreateMountSessionResponseContent,
  CreateMountTargetRequest,
  CreateMountTargetResponseContent,
  CreateReplicationConfigurationRequest,
  CreateReplicationConfigurationResponseContent,
  CreateTagsRequest,
  DeleteAccessPointRequest,
  DeleteFileSystemPolicyRequest,
  DeleteFileSystemRequest,
  DeleteMountTargetRequest,
  DeleteReplicationConfigurationRequest,
  DeleteTagsRequest,
  DependencyTimeout,
  DescribeAccessPointsRequest,
  DescribeAccessPointsResponseContent,
  DescribeAccountPreferencesRequest,
  DescribeAccountPreferencesResponseContent,
  DescribeBackupPolicyRequest,
  DescribeBackupPolicyResponseContent,
  DescribeFileSystemPolicyRequest,
  DescribeFileSystemPolicyResponseContent,
  DescribeFileSystemsRequest,
  DescribeFileSystemsResponseContent,
  DescribeLifecycleConfigurationRequest,
  DescribeLifecycleConfigurationResponseContent,
  DescribeMountTargetSecurityGroupsRequest,
  DescribeMountTargetSecurityGroupsResponseContent,
  DescribeMountTargetsRequest,
  DescribeMountTargetsResponseContent,
  DescribeReplicationConfigurationsRequest,
  DescribeReplicationConfigurationsResponseContent,
  DescribeTagsRequest,
  DescribeTagsResponseContent,
  FileSystemAlreadyExists,
  FileSystemInUse,
  FileSystemLimitExceeded,
  FileSystemNotFound,
  IncorrectFileSystemLifeCycleState,
  IncorrectMountTargetState,
  InsufficientThroughputCapacity,
  InternalServerError,
  InvalidPolicyException,
  IpAddressInUse,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  ModifyMountTargetSecurityGroupsRequest,
  MountTargetConflict,
  MountTargetNotFound,
  NetworkInterfaceLimitExceeded,
  NoFreeAddressesInSubnet,
  PolicyNotFound,
  PutAccountPreferencesRequest,
  PutAccountPreferencesResponseContent,
  PutBackupPolicyRequest,
  PutBackupPolicyResponseContent,
  PutFileSystemPolicyRequest,
  PutFileSystemPolicyResponseContent,
  PutLifecycleConfigurationRequest,
  PutLifecycleConfigurationResponseContent,
  ReplicationAlreadyExists,
  ReplicationNotFound,
  SecurityGroupLimitExceeded,
  SecurityGroupNotFound,
  SubnetNotFound,
  TagResourceRequest,
  ThrottlingException,
  ThroughputLimitExceeded,
  TooManyRequests,
  UnsupportedAvailabilityZone,
  UntagResourceRequest,
  UpdateFileSystemProtectionRequest,
  UpdateFileSystemProtectionResponseContent,
  UpdateFileSystemRequest,
  UpdateFileSystemResponseContent,
  ValidationException,
} from "./schemas.js";

export const efsService: AwsServiceDefinition = {
  service: "com.amazonaws.efs#MagnolioAPIService_v20150201",
  version: "2015-02-01",
  protocol: "restJson1",
  signingName: "elasticfilesystem",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://elasticfilesystem.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://elasticfilesystem.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://elasticfilesystem.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://elasticfilesystem.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://elasticfilesystem.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://elasticfilesystem.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://elasticfilesystem-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://elasticfilesystem-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://elasticfilesystem-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://elasticfilesystem-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://elasticfilesystem-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://elasticfilesystem-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://efs.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://efs.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://elasticfilesystem.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://elasticfilesystem.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://elasticfilesystem.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://elasticfilesystem.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://efs-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://efs-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://elasticfilesystem-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://elasticfilesystem-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://elasticfilesystem-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://elasticfilesystem-fips.{region}.api.amazonwebservices.eu",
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

const efsErrorAccessPointAlreadyExists = {
  name: "AccessPointAlreadyExists",
  retryable: null,
  schema: AccessPointAlreadyExists,
};

const efsErrorAccessPointLimitExceeded = {
  name: "AccessPointLimitExceeded",
  retryable: null,
  schema: AccessPointLimitExceeded,
};

const efsErrorBadRequest = {
  name: "BadRequest",
  retryable: null,
  schema: BadRequest,
};

const efsErrorFileSystemNotFound = {
  name: "FileSystemNotFound",
  retryable: null,
  schema: FileSystemNotFound,
};

const efsErrorIncorrectFileSystemLifeCycleState = {
  name: "IncorrectFileSystemLifeCycleState",
  retryable: null,
  schema: IncorrectFileSystemLifeCycleState,
};

const efsErrorInternalServerError = {
  name: "InternalServerError",
  retryable: null,
  schema: InternalServerError,
};

const efsErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const efsErrorFileSystemAlreadyExists = {
  name: "FileSystemAlreadyExists",
  retryable: null,
  schema: FileSystemAlreadyExists,
};

const efsErrorFileSystemLimitExceeded = {
  name: "FileSystemLimitExceeded",
  retryable: null,
  schema: FileSystemLimitExceeded,
};

const efsErrorInsufficientThroughputCapacity = {
  name: "InsufficientThroughputCapacity",
  retryable: null,
  schema: InsufficientThroughputCapacity,
};

const efsErrorThroughputLimitExceeded = {
  name: "ThroughputLimitExceeded",
  retryable: null,
  schema: ThroughputLimitExceeded,
};

const efsErrorUnsupportedAvailabilityZone = {
  name: "UnsupportedAvailabilityZone",
  retryable: null,
  schema: UnsupportedAvailabilityZone,
};

const efsErrorAvailabilityZonesMismatch = {
  name: "AvailabilityZonesMismatch",
  retryable: null,
  schema: AvailabilityZonesMismatch,
};

const efsErrorIpAddressInUse = {
  name: "IpAddressInUse",
  retryable: null,
  schema: IpAddressInUse,
};

const efsErrorMountTargetConflict = {
  name: "MountTargetConflict",
  retryable: null,
  schema: MountTargetConflict,
};

const efsErrorNetworkInterfaceLimitExceeded = {
  name: "NetworkInterfaceLimitExceeded",
  retryable: null,
  schema: NetworkInterfaceLimitExceeded,
};

const efsErrorNoFreeAddressesInSubnet = {
  name: "NoFreeAddressesInSubnet",
  retryable: null,
  schema: NoFreeAddressesInSubnet,
};

const efsErrorSecurityGroupLimitExceeded = {
  name: "SecurityGroupLimitExceeded",
  retryable: null,
  schema: SecurityGroupLimitExceeded,
};

const efsErrorSecurityGroupNotFound = {
  name: "SecurityGroupNotFound",
  retryable: null,
  schema: SecurityGroupNotFound,
};

const efsErrorSubnetNotFound = {
  name: "SubnetNotFound",
  retryable: null,
  schema: SubnetNotFound,
};

const efsErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const efsErrorReplicationNotFound = {
  name: "ReplicationNotFound",
  retryable: null,
  schema: ReplicationNotFound,
};

const efsErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const efsErrorAccessPointNotFound = {
  name: "AccessPointNotFound",
  retryable: null,
  schema: AccessPointNotFound,
};

const efsErrorFileSystemInUse = {
  name: "FileSystemInUse",
  retryable: null,
  schema: FileSystemInUse,
};

const efsErrorDependencyTimeout = {
  name: "DependencyTimeout",
  retryable: null,
  schema: DependencyTimeout,
};

const efsErrorMountTargetNotFound = {
  name: "MountTargetNotFound",
  retryable: null,
  schema: MountTargetNotFound,
};

const efsErrorPolicyNotFound = {
  name: "PolicyNotFound",
  retryable: null,
  schema: PolicyNotFound,
};

const efsErrorIncorrectMountTargetState = {
  name: "IncorrectMountTargetState",
  retryable: null,
  schema: IncorrectMountTargetState,
};

const efsErrorInvalidPolicyException = {
  name: "InvalidPolicyException",
  retryable: null,
  schema: InvalidPolicyException,
};

const efsErrorTooManyRequests = {
  name: "TooManyRequests",
  retryable: null,
  schema: TooManyRequests,
};

const efsErrorReplicationAlreadyExists = {
  name: "ReplicationAlreadyExists",
  retryable: null,
  schema: ReplicationAlreadyExists,
};

const createAccessPointOperation = () =>
  ({
    name: "CreateAccessPoint",
    method: "POST",
    path: "/2015-02-01/access-points",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateAccessPointRequest.mapFields(
        pick([
          "FileSystemId",
          "RootDirectory",
          "ClientToken",
          "PosixUser",
          "Tags",
        ]),
      ),
    },
    input: CreateAccessPointRequest,
    output: CreateAccessPointResponseContent,
    errors: [
      efsErrorAccessPointAlreadyExists,
      efsErrorAccessPointLimitExceeded,
      efsErrorBadRequest,
      efsErrorFileSystemNotFound,
      efsErrorIncorrectFileSystemLifeCycleState,
      efsErrorInternalServerError,
      efsErrorThrottlingException,
    ],
  }) as const;

const createFileSystemOperation = () =>
  ({
    name: "CreateFileSystem",
    method: "POST",
    path: "/2015-02-01/file-systems",
    idempotencyTokens: ["CreationToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: CreateFileSystemRequest.mapFields(
        pick([
          "CreationToken",
          "KmsKeyId",
          "PerformanceMode",
          "Encrypted",
          "Backup",
          "ProvisionedThroughputInMibps",
          "AvailabilityZoneName",
          "ThroughputMode",
          "Tags",
        ]),
      ),
    },
    input: CreateFileSystemRequest,
    output: CreateFileSystemResponseContent,
    errors: [
      efsErrorBadRequest,
      efsErrorFileSystemAlreadyExists,
      efsErrorFileSystemLimitExceeded,
      efsErrorInsufficientThroughputCapacity,
      efsErrorInternalServerError,
      efsErrorThrottlingException,
      efsErrorThroughputLimitExceeded,
      efsErrorUnsupportedAvailabilityZone,
    ],
  }) as const;

const createMountSessionOperation = () =>
  ({
    name: "CreateMountSession",
    method: "POST",
    path: "/2015-02-01/file-systems/:FileSystemId/mount-sessions",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateMountSessionRequest.mapFields(pick(["FileSystemId"])),
      payload: CreateMountSessionRequest.mapFields(
        pick(["PreferredAvailabilityZoneId", "NetworkOrigin"]),
      ),
    },
    input: CreateMountSessionRequest,
    output: CreateMountSessionResponseContent,
    errors: [
      efsErrorBadRequest,
      efsErrorFileSystemNotFound,
      efsErrorIncorrectFileSystemLifeCycleState,
      efsErrorInternalServerError,
      efsErrorThrottlingException,
    ],
  }) as const;

const createMountTargetOperation = () =>
  ({
    name: "CreateMountTarget",
    method: "POST",
    path: "/2015-02-01/mount-targets",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateMountTargetRequest.mapFields(
        pick([
          "IpAddressType",
          "SecurityGroups",
          "FileSystemId",
          "IpAddress",
          "SubnetId",
          "Ipv6Address",
        ]),
      ),
    },
    input: CreateMountTargetRequest,
    output: CreateMountTargetResponseContent,
    errors: [
      efsErrorAvailabilityZonesMismatch,
      efsErrorBadRequest,
      efsErrorFileSystemNotFound,
      efsErrorIncorrectFileSystemLifeCycleState,
      efsErrorInternalServerError,
      efsErrorIpAddressInUse,
      efsErrorMountTargetConflict,
      efsErrorNetworkInterfaceLimitExceeded,
      efsErrorNoFreeAddressesInSubnet,
      efsErrorSecurityGroupLimitExceeded,
      efsErrorSecurityGroupNotFound,
      efsErrorSubnetNotFound,
      efsErrorThrottlingException,
      efsErrorUnsupportedAvailabilityZone,
    ],
  }) as const;

const createReplicationConfigurationOperation = () =>
  ({
    name: "CreateReplicationConfiguration",
    method: "POST",
    path: "/2015-02-01/file-systems/:SourceFileSystemId/replication-configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateReplicationConfigurationRequest.mapFields(
        pick(["SourceFileSystemId"]),
      ),
      payload: CreateReplicationConfigurationRequest.mapFields(
        pick(["Destinations"]),
      ),
    },
    input: CreateReplicationConfigurationRequest,
    output: CreateReplicationConfigurationResponseContent,
    errors: [
      efsErrorBadRequest,
      efsErrorConflictException,
      efsErrorFileSystemLimitExceeded,
      efsErrorFileSystemNotFound,
      efsErrorIncorrectFileSystemLifeCycleState,
      efsErrorInsufficientThroughputCapacity,
      efsErrorInternalServerError,
      efsErrorReplicationNotFound,
      efsErrorThroughputLimitExceeded,
      efsErrorUnsupportedAvailabilityZone,
      efsErrorValidationException,
    ],
  }) as const;

const createTagsOperation = () =>
  ({
    name: "CreateTags",
    method: "POST",
    path: "/2015-02-01/create-tags/:FileSystemId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: CreateTagsRequest.mapFields(pick(["FileSystemId"])),
      payload: CreateTagsRequest.mapFields(pick(["Tags"])),
    },
    input: CreateTagsRequest,
    output: Empty(204),
    errors: [
      efsErrorBadRequest,
      efsErrorFileSystemNotFound,
      efsErrorInternalServerError,
    ],
  }) as const;

const deleteAccessPointOperation = () =>
  ({
    name: "DeleteAccessPoint",
    method: "DELETE",
    path: "/2015-02-01/access-points/:AccessPointId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DeleteAccessPointRequest.mapFields(pick(["AccessPointId"])),
    },
    input: DeleteAccessPointRequest,
    output: Empty(204),
    errors: [
      efsErrorAccessPointNotFound,
      efsErrorBadRequest,
      efsErrorInternalServerError,
    ],
  }) as const;

const deleteFileSystemOperation = () =>
  ({
    name: "DeleteFileSystem",
    method: "DELETE",
    path: "/2015-02-01/file-systems/:FileSystemId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DeleteFileSystemRequest.mapFields(pick(["FileSystemId"])),
    },
    input: DeleteFileSystemRequest,
    output: Empty(204),
    errors: [
      efsErrorBadRequest,
      efsErrorFileSystemInUse,
      efsErrorFileSystemNotFound,
      efsErrorInternalServerError,
    ],
  }) as const;

const deleteFileSystemPolicyOperation = () =>
  ({
    name: "DeleteFileSystemPolicy",
    method: "DELETE",
    path: "/2015-02-01/file-systems/:FileSystemId/policy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteFileSystemPolicyRequest.mapFields(pick(["FileSystemId"])),
    },
    input: DeleteFileSystemPolicyRequest,
    output: Empty(200),
    errors: [
      efsErrorBadRequest,
      efsErrorFileSystemNotFound,
      efsErrorIncorrectFileSystemLifeCycleState,
      efsErrorInternalServerError,
    ],
  }) as const;

const deleteMountTargetOperation = () =>
  ({
    name: "DeleteMountTarget",
    method: "DELETE",
    path: "/2015-02-01/mount-targets/:MountTargetId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DeleteMountTargetRequest.mapFields(pick(["MountTargetId"])),
    },
    input: DeleteMountTargetRequest,
    output: Empty(204),
    errors: [
      efsErrorBadRequest,
      efsErrorDependencyTimeout,
      efsErrorInternalServerError,
      efsErrorMountTargetNotFound,
      efsErrorThrottlingException,
    ],
  }) as const;

const deleteReplicationConfigurationOperation = () =>
  ({
    name: "DeleteReplicationConfiguration",
    method: "DELETE",
    path: "/2015-02-01/file-systems/:SourceFileSystemId/replication-configuration",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DeleteReplicationConfigurationRequest.mapFields(
        pick(["SourceFileSystemId"]),
      ),
      query: DeleteReplicationConfigurationRequest.mapFields(
        pick(["DeletionMode"]),
      ).pipe(
        encodeKeys({
          DeletionMode: "deletionMode",
        }),
      ),
    },
    input: DeleteReplicationConfigurationRequest,
    output: Empty(204),
    errors: [
      efsErrorBadRequest,
      efsErrorFileSystemNotFound,
      efsErrorInternalServerError,
      efsErrorReplicationNotFound,
      efsErrorThrottlingException,
    ],
  }) as const;

const deleteTagsOperation = () =>
  ({
    name: "DeleteTags",
    method: "POST",
    path: "/2015-02-01/delete-tags/:FileSystemId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DeleteTagsRequest.mapFields(pick(["FileSystemId"])),
      payload: DeleteTagsRequest.mapFields(pick(["TagKeys"])),
    },
    input: DeleteTagsRequest,
    output: Empty(204),
    errors: [
      efsErrorBadRequest,
      efsErrorFileSystemNotFound,
      efsErrorInternalServerError,
    ],
  }) as const;

const describeAccessPointsOperation = () =>
  ({
    name: "DescribeAccessPoints",
    method: "GET",
    path: "/2015-02-01/access-points",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: DescribeAccessPointsRequest.mapFields(
        pick(["NextToken", "MaxResults", "AccessPointId", "FileSystemId"]),
      ),
    },
    input: DescribeAccessPointsRequest,
    output: DescribeAccessPointsResponseContent,
    errors: [
      efsErrorAccessPointNotFound,
      efsErrorBadRequest,
      efsErrorFileSystemNotFound,
      efsErrorInternalServerError,
    ],
  }) as const;

const describeAccountPreferencesOperation = () =>
  ({
    name: "DescribeAccountPreferences",
    method: "GET",
    path: "/2015-02-01/account-preferences",
    rest: {
      status: 200,
    },
    requestFields: {
      query: DescribeAccountPreferencesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ),
    },
    input: DescribeAccountPreferencesRequest,
    output: DescribeAccountPreferencesResponseContent,
    errors: [efsErrorInternalServerError],
  }) as const;

const describeBackupPolicyOperation = () =>
  ({
    name: "DescribeBackupPolicy",
    method: "GET",
    path: "/2015-02-01/file-systems/:FileSystemId/backup-policy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeBackupPolicyRequest.mapFields(pick(["FileSystemId"])),
    },
    input: DescribeBackupPolicyRequest,
    output: DescribeBackupPolicyResponseContent,
    errors: [
      efsErrorBadRequest,
      efsErrorFileSystemNotFound,
      efsErrorInternalServerError,
      efsErrorPolicyNotFound,
      efsErrorValidationException,
    ],
  }) as const;

const describeFileSystemPolicyOperation = () =>
  ({
    name: "DescribeFileSystemPolicy",
    method: "GET",
    path: "/2015-02-01/file-systems/:FileSystemId/policy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeFileSystemPolicyRequest.mapFields(pick(["FileSystemId"])),
    },
    input: DescribeFileSystemPolicyRequest,
    output: DescribeFileSystemPolicyResponseContent,
    errors: [
      efsErrorBadRequest,
      efsErrorFileSystemNotFound,
      efsErrorInternalServerError,
      efsErrorPolicyNotFound,
    ],
  }) as const;

const describeFileSystemsOperation = () =>
  ({
    name: "DescribeFileSystems",
    method: "GET",
    path: "/2015-02-01/file-systems",
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: DescribeFileSystemsRequest.mapFields(
        pick(["CreationToken", "FileSystemId", "MaxItems", "Marker"]),
      ),
    },
    input: DescribeFileSystemsRequest,
    output: DescribeFileSystemsResponseContent,
    errors: [
      efsErrorBadRequest,
      efsErrorFileSystemNotFound,
      efsErrorInternalServerError,
    ],
  }) as const;

const describeLifecycleConfigurationOperation = () =>
  ({
    name: "DescribeLifecycleConfiguration",
    method: "GET",
    path: "/2015-02-01/file-systems/:FileSystemId/lifecycle-configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeLifecycleConfigurationRequest.mapFields(
        pick(["FileSystemId"]),
      ),
    },
    input: DescribeLifecycleConfigurationRequest,
    output: DescribeLifecycleConfigurationResponseContent,
    errors: [
      efsErrorBadRequest,
      efsErrorFileSystemNotFound,
      efsErrorInternalServerError,
    ],
  }) as const;

const describeMountTargetSecurityGroupsOperation = () =>
  ({
    name: "DescribeMountTargetSecurityGroups",
    method: "GET",
    path: "/2015-02-01/mount-targets/:MountTargetId/security-groups",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeMountTargetSecurityGroupsRequest.mapFields(
        pick(["MountTargetId"]),
      ),
    },
    input: DescribeMountTargetSecurityGroupsRequest,
    output: DescribeMountTargetSecurityGroupsResponseContent,
    errors: [
      efsErrorBadRequest,
      efsErrorIncorrectMountTargetState,
      efsErrorInternalServerError,
      efsErrorMountTargetNotFound,
    ],
  }) as const;

const describeMountTargetsOperation = () =>
  ({
    name: "DescribeMountTargets",
    method: "GET",
    path: "/2015-02-01/mount-targets",
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: DescribeMountTargetsRequest.mapFields(
        pick([
          "AccessPointId",
          "FileSystemId",
          "MaxItems",
          "Marker",
          "MountTargetId",
        ]),
      ),
    },
    input: DescribeMountTargetsRequest,
    output: DescribeMountTargetsResponseContent,
    errors: [
      efsErrorAccessPointNotFound,
      efsErrorBadRequest,
      efsErrorFileSystemNotFound,
      efsErrorInternalServerError,
      efsErrorMountTargetNotFound,
    ],
  }) as const;

const describeReplicationConfigurationsOperation = () =>
  ({
    name: "DescribeReplicationConfigurations",
    method: "GET",
    path: "/2015-02-01/file-systems/replication-configurations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: DescribeReplicationConfigurationsRequest.mapFields(
        pick(["NextToken", "MaxResults", "FileSystemId"]),
      ),
    },
    input: DescribeReplicationConfigurationsRequest,
    output: DescribeReplicationConfigurationsResponseContent,
    errors: [
      efsErrorBadRequest,
      efsErrorFileSystemNotFound,
      efsErrorInternalServerError,
      efsErrorReplicationNotFound,
      efsErrorValidationException,
    ],
  }) as const;

const describeTagsOperation = () =>
  ({
    name: "DescribeTags",
    method: "GET",
    path: "/2015-02-01/tags/:FileSystemId",
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeTagsRequest.mapFields(pick(["FileSystemId"])),
      query: DescribeTagsRequest.mapFields(pick(["MaxItems", "Marker"])),
    },
    input: DescribeTagsRequest,
    output: DescribeTagsResponseContent,
    errors: [
      efsErrorBadRequest,
      efsErrorFileSystemNotFound,
      efsErrorInternalServerError,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/2015-02-01/resource-tags/:ResourceId",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListTagsForResourceRequest.mapFields(pick(["ResourceId"])),
      query: ListTagsForResourceRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
    errors: [
      efsErrorAccessPointNotFound,
      efsErrorBadRequest,
      efsErrorFileSystemNotFound,
      efsErrorInternalServerError,
    ],
  }) as const;

const modifyMountTargetSecurityGroupsOperation = () =>
  ({
    name: "ModifyMountTargetSecurityGroups",
    method: "PUT",
    path: "/2015-02-01/mount-targets/:MountTargetId/security-groups",
    rest: {
      status: 204,
    },
    requestFields: {
      params: ModifyMountTargetSecurityGroupsRequest.mapFields(
        pick(["MountTargetId"]),
      ),
      payload: ModifyMountTargetSecurityGroupsRequest.mapFields(
        pick(["SecurityGroups"]),
      ),
    },
    input: ModifyMountTargetSecurityGroupsRequest,
    output: Empty(204),
    errors: [
      efsErrorBadRequest,
      efsErrorIncorrectMountTargetState,
      efsErrorInternalServerError,
      efsErrorMountTargetNotFound,
      efsErrorSecurityGroupLimitExceeded,
      efsErrorSecurityGroupNotFound,
      efsErrorThrottlingException,
    ],
  }) as const;

const putAccountPreferencesOperation = () =>
  ({
    name: "PutAccountPreferences",
    method: "PUT",
    path: "/2015-02-01/account-preferences",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: PutAccountPreferencesRequest.mapFields(pick(["ResourceIdType"])),
    },
    input: PutAccountPreferencesRequest,
    output: PutAccountPreferencesResponseContent,
    errors: [efsErrorBadRequest, efsErrorInternalServerError],
  }) as const;

const putBackupPolicyOperation = () =>
  ({
    name: "PutBackupPolicy",
    method: "PUT",
    path: "/2015-02-01/file-systems/:FileSystemId/backup-policy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: PutBackupPolicyRequest.mapFields(pick(["FileSystemId"])),
      payload: PutBackupPolicyRequest.mapFields(pick(["BackupPolicy"])),
    },
    input: PutBackupPolicyRequest,
    output: PutBackupPolicyResponseContent,
    errors: [
      efsErrorBadRequest,
      efsErrorFileSystemNotFound,
      efsErrorIncorrectFileSystemLifeCycleState,
      efsErrorInternalServerError,
      efsErrorValidationException,
    ],
  }) as const;

const putFileSystemPolicyOperation = () =>
  ({
    name: "PutFileSystemPolicy",
    method: "PUT",
    path: "/2015-02-01/file-systems/:FileSystemId/policy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: PutFileSystemPolicyRequest.mapFields(pick(["FileSystemId"])),
      payload: PutFileSystemPolicyRequest.mapFields(
        pick(["Policy", "BypassPolicyLockoutSafetyCheck"]),
      ),
    },
    input: PutFileSystemPolicyRequest,
    output: PutFileSystemPolicyResponseContent,
    errors: [
      efsErrorBadRequest,
      efsErrorFileSystemNotFound,
      efsErrorIncorrectFileSystemLifeCycleState,
      efsErrorInternalServerError,
      efsErrorInvalidPolicyException,
    ],
  }) as const;

const putLifecycleConfigurationOperation = () =>
  ({
    name: "PutLifecycleConfiguration",
    method: "PUT",
    path: "/2015-02-01/file-systems/:FileSystemId/lifecycle-configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      params: PutLifecycleConfigurationRequest.mapFields(
        pick(["FileSystemId"]),
      ),
      payload: PutLifecycleConfigurationRequest.mapFields(
        pick(["LifecyclePolicies"]),
      ),
    },
    input: PutLifecycleConfigurationRequest,
    output: PutLifecycleConfigurationResponseContent,
    errors: [
      efsErrorBadRequest,
      efsErrorFileSystemNotFound,
      efsErrorIncorrectFileSystemLifeCycleState,
      efsErrorInternalServerError,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/2015-02-01/resource-tags/:ResourceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: TagResourceRequest.mapFields(pick(["ResourceId"])),
      payload: TagResourceRequest.mapFields(pick(["Tags"])),
    },
    input: TagResourceRequest,
    output: Empty(200),
    errors: [
      efsErrorAccessPointNotFound,
      efsErrorBadRequest,
      efsErrorFileSystemNotFound,
      efsErrorInternalServerError,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/2015-02-01/resource-tags/:ResourceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UntagResourceRequest.mapFields(pick(["ResourceId"])),
      query: UntagResourceRequest.mapFields(pick(["TagKeys"])).pipe(
        encodeKeys({
          TagKeys: "tagKeys",
        }),
      ),
    },
    input: UntagResourceRequest,
    output: Empty(200),
    errors: [
      efsErrorAccessPointNotFound,
      efsErrorBadRequest,
      efsErrorFileSystemNotFound,
      efsErrorInternalServerError,
    ],
  }) as const;

const updateFileSystemOperation = () =>
  ({
    name: "UpdateFileSystem",
    method: "PUT",
    path: "/2015-02-01/file-systems/:FileSystemId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: UpdateFileSystemRequest.mapFields(pick(["FileSystemId"])),
      payload: UpdateFileSystemRequest.mapFields(
        pick(["ProvisionedThroughputInMibps", "ThroughputMode"]),
      ),
    },
    input: UpdateFileSystemRequest,
    output: UpdateFileSystemResponseContent,
    errors: [
      efsErrorBadRequest,
      efsErrorFileSystemNotFound,
      efsErrorIncorrectFileSystemLifeCycleState,
      efsErrorInsufficientThroughputCapacity,
      efsErrorInternalServerError,
      efsErrorThroughputLimitExceeded,
      efsErrorTooManyRequests,
    ],
  }) as const;

const updateFileSystemProtectionOperation = () =>
  ({
    name: "UpdateFileSystemProtection",
    method: "PUT",
    path: "/2015-02-01/file-systems/:FileSystemId/protection",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateFileSystemProtectionRequest.mapFields(
        pick(["FileSystemId"]),
      ),
      payload: UpdateFileSystemProtectionRequest.mapFields(
        pick(["ReplicationOverwriteProtection"]),
      ),
    },
    input: UpdateFileSystemProtectionRequest,
    output: UpdateFileSystemProtectionResponseContent,
    errors: [
      efsErrorBadRequest,
      efsErrorFileSystemNotFound,
      efsErrorIncorrectFileSystemLifeCycleState,
      efsErrorInsufficientThroughputCapacity,
      efsErrorInternalServerError,
      efsErrorReplicationAlreadyExists,
      efsErrorThroughputLimitExceeded,
      efsErrorTooManyRequests,
    ],
  }) as const;

/** Creates an EFS access point. An access point is an application-specific view into an EFS file system that applies an operating system user and group, and a file system path, to any file system request made through the access point. The operating system user and group override any identity information provided by the NFS client. The file system path is exposed as the access point's root directory. Applications using the access point can only access data in the application's own directory and any subdirectories. A file system can have a maximum of 10,000 access points unless you request an increase. To learn more, see Mounting a file system using EFS access points. */
export const makeCreateAccessPoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(efsService)(createAccessPointOperation()),
  );

/** Creates a new, empty file system. The operation requires a creation token in the request that Amazon EFS uses to ensure idempotent creation (calling the operation with same creation token has no effect). If a file system does not currently exist that is owned by the caller's Amazon Web Services account with the specified creation token, this operation does the following: */
export const makeCreateFileSystem = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(efsService)(createFileSystemOperation()),
  );

/** Creates a mount session for an Amazon EFS file system and returns a set of endpoints that you can use to mount the file system. Each endpoint includes an IP address, a port, and a mount token that a client presents when it connects to the endpoint. */
export const makeCreateMountSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(efsService)(createMountSessionOperation()),
  );

/** Creates a mount target for a file system. You can then mount the file system on EC2 instances by using the mount target. For more information about mount targets, see Managing mount targets. */
export const makeCreateMountTarget = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(efsService)(createMountTargetOperation()),
  );

/** Creates a replication conﬁguration to either a new or existing EFS file system. For more information, see Amazon EFS replication in the Amazon EFS User Guide. The replication configuration specifies the following: */
export const makeCreateReplicationConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(efsService)(createReplicationConfigurationOperation()),
  );

/** DEPRECATED - CreateTags is deprecated and not maintained. To create tags for EFS resources, use the API action. Success means AWS accepted the request. */
export const makeCreateTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(efsService)(createTagsOperation()),
  );

/** Deletes the specified access point. After deletion is complete, new clients can no longer connect to the access points. Clients connected to the access point at the time of deletion will continue to function until they terminate their connection. Success means AWS accepted the request. */
export const makeDeleteAccessPoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(efsService)(deleteAccessPointOperation()),
  );

/** Deletes a file system, permanently severing access to its contents. Upon return, the file system no longer exists and you can't access any contents of the deleted file system. Success means AWS accepted the request. */
export const makeDeleteFileSystem = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(efsService)(deleteFileSystemOperation()),
  );

/** Deletes the FileSystemPolicy for the specified file system. The default FileSystemPolicy goes into effect once the existing policy is deleted. For more information about the default file system policy, see Using Resource-based Policies with EFS. Success means AWS accepted the request. */
export const makeDeleteFileSystemPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(efsService)(deleteFileSystemPolicyOperation()),
  );

/** Deletes the specified mount target. Success means AWS accepted the request. */
export const makeDeleteMountTarget = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(efsService)(deleteMountTargetOperation()),
  );

/** Deletes a replication configuration. Deleting a replication configuration ends the replication process. After a replication configuration is deleted, the destination file system becomes Writeable and its replication overwrite protection is re-enabled. For more information, see Delete a replication configuration. Success means AWS accepted the request. */
export const makeDeleteReplicationConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(efsService)(deleteReplicationConfigurationOperation()),
  );

/** DEPRECATED - DeleteTags is deprecated and not maintained. To remove tags from EFS resources, use the API action. Success means AWS accepted the request. */
export const makeDeleteTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(efsService)(deleteTagsOperation()),
  );

/** Returns the description of a specific Amazon EFS access point if the AccessPointId is provided. If you provide an EFS FileSystemId, it returns descriptions of all access points for that file system. You can provide either an AccessPointId or a FileSystemId in the request, but not both. This call returns one page. Use describeAccessPointsPages to read subsequent pages. */
export const makeDescribeAccessPoints = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(efsService)(describeAccessPointsOperation()),
  );

/** Returns the account preferences settings for the Amazon Web Services account associated with the user making the request, in the current Amazon Web Services Region. */
export const makeDescribeAccountPreferences = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(efsService)(describeAccountPreferencesOperation()),
  );

/** Returns the backup policy for the specified EFS file system. */
export const makeDescribeBackupPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(efsService)(describeBackupPolicyOperation()),
  );

/** Returns the FileSystemPolicy for the specified EFS file system. */
export const makeDescribeFileSystemPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(efsService)(describeFileSystemPolicyOperation()),
  );

/** Returns the description of a specific Amazon EFS file system if either the file system CreationToken or the FileSystemId is provided. Otherwise, it returns descriptions of all file systems owned by the caller's Amazon Web Services account in the Amazon Web Services Region of the endpoint that you're calling. This call returns one page. Use describeFileSystemsPages to read subsequent pages. */
export const makeDescribeFileSystems = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(efsService)(describeFileSystemsOperation()),
  );

/** Returns the current LifecycleConfiguration object for the specified EFS file system. Lifecycle management uses the LifecycleConfiguration object to identify when to move files between storage classes. For a file system without a LifecycleConfiguration object, the call returns an empty array in the response. */
export const makeDescribeLifecycleConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(efsService)(describeLifecycleConfigurationOperation()),
  );

/** Returns the security groups currently in effect for a mount target. This operation requires that the network interface of the mount target has been created and the lifecycle state of the mount target is not deleted. */
export const makeDescribeMountTargetSecurityGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(efsService)(describeMountTargetSecurityGroupsOperation()),
  );

/** Returns the descriptions of all the current mount targets, or a specific mount target, for a file system. When requesting all of the current mount targets, the order of mount targets returned in the response is unspecified. This call returns one page. Use describeMountTargetsPages to read subsequent pages. */
export const makeDescribeMountTargets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(efsService)(describeMountTargetsOperation()),
  );

/** Retrieves the replication configuration for a specific file system. If a file system is not specified, all of the replication configurations for the Amazon Web Services account in an Amazon Web Services Region are retrieved. This call returns one page. Use describeReplicationConfigurationsPages to read subsequent pages. */
export const makeDescribeReplicationConfigurations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(efsService)(describeReplicationConfigurationsOperation()),
  );

/** DEPRECATED - The DescribeTags action is deprecated and not maintained. To view tags associated with EFS resources, use the ListTagsForResource API action. This call returns one page. Use describeTagsPages to read subsequent pages. */
export const makeDescribeTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(efsService)(describeTagsOperation()),
  );

/** Lists all tags for a top-level EFS resource. You must provide the ID of the resource that you want to retrieve the tags for. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(efsService)(listTagsForResourceOperation()),
  );

/** Modifies the set of security groups in effect for a mount target. Success means AWS accepted the request. */
export const makeModifyMountTargetSecurityGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(efsService)(modifyMountTargetSecurityGroupsOperation()),
  );

/** Use this operation to set the account preference in the current Amazon Web Services Region to use long 17 character (63 bit) or short 8 character (32 bit) resource IDs for new EFS file system and mount target resources. All existing resource IDs are not affected by any changes you make. You can set the ID preference during the opt-in period as EFS transitions to long resource IDs. For more information, see Managing Amazon EFS resource IDs. */
export const makePutAccountPreferences = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(efsService)(putAccountPreferencesOperation()),
  );

/** Updates the file system's backup policy. Use this action to start or stop automatic backups of the file system. */
export const makePutBackupPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(efsService)(putBackupPolicyOperation()),
  );

/** Applies an Amazon EFS FileSystemPolicy to an Amazon EFS file system. A file system policy is an IAM resource-based policy and can contain multiple policy statements. A file system always has exactly one file system policy, which can be the default policy or an explicit policy set or updated using this API operation. EFS file system policies have a 20,000 character limit. When an explicit policy is set, it overrides the default policy. For more information about the default file system policy, see Default EFS file system policy. */
export const makePutFileSystemPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(efsService)(putFileSystemPolicyOperation()),
  );

/** Use this action to manage storage for your file system. A LifecycleConfiguration consists of one or more LifecyclePolicy objects that define the following: */
export const makePutLifecycleConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(efsService)(putLifecycleConfigurationOperation()),
  );

/** Creates a tag for an EFS resource. You can create tags for EFS file systems and access points using this API operation. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(efsService)(tagResourceOperation()),
  );

/** Removes tags from an EFS resource. You can remove tags from EFS file systems and access points using this API operation. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(efsService)(untagResourceOperation()),
  );

/** Updates the throughput mode or the amount of provisioned throughput of an existing file system. */
export const makeUpdateFileSystem = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(efsService)(updateFileSystemOperation()),
  );

/** Updates protection on the file system. */
export const makeUpdateFileSystemProtection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(efsService)(updateFileSystemProtectionOperation()),
  );

/** The makeEFSClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeEFSClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(efsService);
  const bindOperationPages = aws.bindOperationPages(efsService);
  const describeAccessPointsOperationDefinition =
    describeAccessPointsOperation();
  const describeFileSystemsOperationDefinition = describeFileSystemsOperation();
  const describeMountTargetsOperationDefinition =
    describeMountTargetsOperation();
  const describeReplicationConfigurationsOperationDefinition =
    describeReplicationConfigurationsOperation();
  const describeTagsOperationDefinition = describeTagsOperation();
  const listTagsForResourceOperationDefinition = listTagsForResourceOperation();
  return {
    /** Creates an EFS access point. An access point is an application-specific view into an EFS file system that applies an operating system user and group, and a file system path, to any file system request made through the access point. The operating system user and group override any identity information provided by the NFS client. The file system path is exposed as the access point's root directory. Applications using the access point can only access data in the application's own directory and any subdirectories. A file system can have a maximum of 10,000 access points unless you request an increase. To learn more, see Mounting a file system using EFS access points. */
    createAccessPoint: bindOperation(createAccessPointOperation()),
    /** Creates a new, empty file system. The operation requires a creation token in the request that Amazon EFS uses to ensure idempotent creation (calling the operation with same creation token has no effect). If a file system does not currently exist that is owned by the caller's Amazon Web Services account with the specified creation token, this operation does the following: */
    createFileSystem: bindOperation(createFileSystemOperation()),
    /** Creates a mount session for an Amazon EFS file system and returns a set of endpoints that you can use to mount the file system. Each endpoint includes an IP address, a port, and a mount token that a client presents when it connects to the endpoint. */
    createMountSession: bindOperation(createMountSessionOperation()),
    /** Creates a mount target for a file system. You can then mount the file system on EC2 instances by using the mount target. For more information about mount targets, see Managing mount targets. */
    createMountTarget: bindOperation(createMountTargetOperation()),
    /** Creates a replication conﬁguration to either a new or existing EFS file system. For more information, see Amazon EFS replication in the Amazon EFS User Guide. The replication configuration specifies the following: */
    createReplicationConfiguration: bindOperation(
      createReplicationConfigurationOperation(),
    ),
    /** DEPRECATED - CreateTags is deprecated and not maintained. To create tags for EFS resources, use the API action. Success means AWS accepted the request. */
    createTags: bindOperation(createTagsOperation()),
    /** Deletes the specified access point. After deletion is complete, new clients can no longer connect to the access points. Clients connected to the access point at the time of deletion will continue to function until they terminate their connection. Success means AWS accepted the request. */
    deleteAccessPoint: bindOperation(deleteAccessPointOperation()),
    /** Deletes a file system, permanently severing access to its contents. Upon return, the file system no longer exists and you can't access any contents of the deleted file system. Success means AWS accepted the request. */
    deleteFileSystem: bindOperation(deleteFileSystemOperation()),
    /** Deletes the FileSystemPolicy for the specified file system. The default FileSystemPolicy goes into effect once the existing policy is deleted. For more information about the default file system policy, see Using Resource-based Policies with EFS. Success means AWS accepted the request. */
    deleteFileSystemPolicy: bindOperation(deleteFileSystemPolicyOperation()),
    /** Deletes the specified mount target. Success means AWS accepted the request. */
    deleteMountTarget: bindOperation(deleteMountTargetOperation()),
    /** Deletes a replication configuration. Deleting a replication configuration ends the replication process. After a replication configuration is deleted, the destination file system becomes Writeable and its replication overwrite protection is re-enabled. For more information, see Delete a replication configuration. Success means AWS accepted the request. */
    deleteReplicationConfiguration: bindOperation(
      deleteReplicationConfigurationOperation(),
    ),
    /** DEPRECATED - DeleteTags is deprecated and not maintained. To remove tags from EFS resources, use the API action. Success means AWS accepted the request. */
    deleteTags: bindOperation(deleteTagsOperation()),
    /** Returns the description of a specific Amazon EFS access point if the AccessPointId is provided. If you provide an EFS FileSystemId, it returns descriptions of all access points for that file system. You can provide either an AccessPointId or a FileSystemId in the request, but not both. This call returns one page. Use describeAccessPointsPages to read subsequent pages. */
    describeAccessPoints: bindOperation(
      describeAccessPointsOperationDefinition,
    ),
    /** Returns the account preferences settings for the Amazon Web Services account associated with the user making the request, in the current Amazon Web Services Region. */
    describeAccountPreferences: bindOperation(
      describeAccountPreferencesOperation(),
    ),
    /** Returns the backup policy for the specified EFS file system. */
    describeBackupPolicy: bindOperation(describeBackupPolicyOperation()),
    /** Returns the FileSystemPolicy for the specified EFS file system. */
    describeFileSystemPolicy: bindOperation(
      describeFileSystemPolicyOperation(),
    ),
    /** Returns the description of a specific Amazon EFS file system if either the file system CreationToken or the FileSystemId is provided. Otherwise, it returns descriptions of all file systems owned by the caller's Amazon Web Services account in the Amazon Web Services Region of the endpoint that you're calling. This call returns one page. Use describeFileSystemsPages to read subsequent pages. */
    describeFileSystems: bindOperation(describeFileSystemsOperationDefinition),
    /** Returns the current LifecycleConfiguration object for the specified EFS file system. Lifecycle management uses the LifecycleConfiguration object to identify when to move files between storage classes. For a file system without a LifecycleConfiguration object, the call returns an empty array in the response. */
    describeLifecycleConfiguration: bindOperation(
      describeLifecycleConfigurationOperation(),
    ),
    /** Returns the security groups currently in effect for a mount target. This operation requires that the network interface of the mount target has been created and the lifecycle state of the mount target is not deleted. */
    describeMountTargetSecurityGroups: bindOperation(
      describeMountTargetSecurityGroupsOperation(),
    ),
    /** Returns the descriptions of all the current mount targets, or a specific mount target, for a file system. When requesting all of the current mount targets, the order of mount targets returned in the response is unspecified. This call returns one page. Use describeMountTargetsPages to read subsequent pages. */
    describeMountTargets: bindOperation(
      describeMountTargetsOperationDefinition,
    ),
    /** Retrieves the replication configuration for a specific file system. If a file system is not specified, all of the replication configurations for the Amazon Web Services account in an Amazon Web Services Region are retrieved. This call returns one page. Use describeReplicationConfigurationsPages to read subsequent pages. */
    describeReplicationConfigurations: bindOperation(
      describeReplicationConfigurationsOperationDefinition,
    ),
    /** DEPRECATED - The DescribeTags action is deprecated and not maintained. To view tags associated with EFS resources, use the ListTagsForResource API action. This call returns one page. Use describeTagsPages to read subsequent pages. */
    describeTags: bindOperation(describeTagsOperationDefinition),
    /** Lists all tags for a top-level EFS resource. You must provide the ID of the resource that you want to retrieve the tags for. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
    listTagsForResource: bindOperation(listTagsForResourceOperationDefinition),
    /** Modifies the set of security groups in effect for a mount target. Success means AWS accepted the request. */
    modifyMountTargetSecurityGroups: bindOperation(
      modifyMountTargetSecurityGroupsOperation(),
    ),
    /** Use this operation to set the account preference in the current Amazon Web Services Region to use long 17 character (63 bit) or short 8 character (32 bit) resource IDs for new EFS file system and mount target resources. All existing resource IDs are not affected by any changes you make. You can set the ID preference during the opt-in period as EFS transitions to long resource IDs. For more information, see Managing Amazon EFS resource IDs. */
    putAccountPreferences: bindOperation(putAccountPreferencesOperation()),
    /** Updates the file system's backup policy. Use this action to start or stop automatic backups of the file system. */
    putBackupPolicy: bindOperation(putBackupPolicyOperation()),
    /** Applies an Amazon EFS FileSystemPolicy to an Amazon EFS file system. A file system policy is an IAM resource-based policy and can contain multiple policy statements. A file system always has exactly one file system policy, which can be the default policy or an explicit policy set or updated using this API operation. EFS file system policies have a 20,000 character limit. When an explicit policy is set, it overrides the default policy. For more information about the default file system policy, see Default EFS file system policy. */
    putFileSystemPolicy: bindOperation(putFileSystemPolicyOperation()),
    /** Use this action to manage storage for your file system. A LifecycleConfiguration consists of one or more LifecyclePolicy objects that define the following: */
    putLifecycleConfiguration: bindOperation(
      putLifecycleConfigurationOperation(),
    ),
    /** Creates a tag for an EFS resource. You can create tags for EFS file systems and access points using this API operation. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Removes tags from an EFS resource. You can remove tags from EFS file systems and access points using this API operation. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Updates the throughput mode or the amount of provisioned throughput of an existing file system. */
    updateFileSystem: bindOperation(updateFileSystemOperation()),
    /** Updates protection on the file system. */
    updateFileSystemProtection: bindOperation(
      updateFileSystemProtectionOperation(),
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeAccessPointsPages: bindOperationPages(
      describeAccessPointsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeFileSystemsPages: bindOperationPages(
      describeFileSystemsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeMountTargetsPages: bindOperationPages(
      describeMountTargetsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeReplicationConfigurationsPages: bindOperationPages(
      describeReplicationConfigurationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeTagsPages: bindOperationPages(describeTagsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTagsForResourcePages: bindOperationPages(
      listTagsForResourceOperationDefinition,
    ),
  };
});
