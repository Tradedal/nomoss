import { AwsClient } from "@nomoss/aws";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import { Schema } from "effect";
import { HttpApiSchema } from "effect/http-api";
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

const efsErrors = {
  AccessPointAlreadyExists: {
    name: "AccessPointAlreadyExists",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: AccessPointAlreadyExists,
  },
  AccessPointLimitExceeded: {
    name: "AccessPointLimitExceeded",
    fault: "client",
    httpStatus: 403,
    retryable: null,
    schema: AccessPointLimitExceeded,
  },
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
    httpStatus: 404,
    retryable: null,
    schema: FileSystemNotFound,
  },
  IncorrectFileSystemLifeCycleState: {
    name: "IncorrectFileSystemLifeCycleState",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: IncorrectFileSystemLifeCycleState,
  },
  InternalServerError: {
    name: "InternalServerError",
    fault: "server",
    httpStatus: 500,
    retryable: null,
    schema: InternalServerError,
  },
  ThrottlingException: {
    name: "ThrottlingException",
    fault: "client",
    httpStatus: 429,
    retryable: null,
    schema: ThrottlingException,
  },
  FileSystemAlreadyExists: {
    name: "FileSystemAlreadyExists",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: FileSystemAlreadyExists,
  },
  FileSystemLimitExceeded: {
    name: "FileSystemLimitExceeded",
    fault: "client",
    httpStatus: 403,
    retryable: null,
    schema: FileSystemLimitExceeded,
  },
  InsufficientThroughputCapacity: {
    name: "InsufficientThroughputCapacity",
    fault: "server",
    httpStatus: 503,
    retryable: null,
    schema: InsufficientThroughputCapacity,
  },
  ThroughputLimitExceeded: {
    name: "ThroughputLimitExceeded",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ThroughputLimitExceeded,
  },
  UnsupportedAvailabilityZone: {
    name: "UnsupportedAvailabilityZone",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: UnsupportedAvailabilityZone,
  },
  AvailabilityZonesMismatch: {
    name: "AvailabilityZonesMismatch",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: AvailabilityZonesMismatch,
  },
  IpAddressInUse: {
    name: "IpAddressInUse",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: IpAddressInUse,
  },
  MountTargetConflict: {
    name: "MountTargetConflict",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: MountTargetConflict,
  },
  NetworkInterfaceLimitExceeded: {
    name: "NetworkInterfaceLimitExceeded",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: NetworkInterfaceLimitExceeded,
  },
  NoFreeAddressesInSubnet: {
    name: "NoFreeAddressesInSubnet",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: NoFreeAddressesInSubnet,
  },
  SecurityGroupLimitExceeded: {
    name: "SecurityGroupLimitExceeded",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: SecurityGroupLimitExceeded,
  },
  SecurityGroupNotFound: {
    name: "SecurityGroupNotFound",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: SecurityGroupNotFound,
  },
  SubnetNotFound: {
    name: "SubnetNotFound",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: SubnetNotFound,
  },
  ConflictException: {
    name: "ConflictException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: ConflictException,
  },
  ReplicationNotFound: {
    name: "ReplicationNotFound",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: ReplicationNotFound,
  },
  ValidationException: {
    name: "ValidationException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ValidationException,
  },
  AccessPointNotFound: {
    name: "AccessPointNotFound",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: AccessPointNotFound,
  },
  FileSystemInUse: {
    name: "FileSystemInUse",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: FileSystemInUse,
  },
  DependencyTimeout: {
    name: "DependencyTimeout",
    fault: "server",
    httpStatus: 504,
    retryable: null,
    schema: DependencyTimeout,
  },
  MountTargetNotFound: {
    name: "MountTargetNotFound",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: MountTargetNotFound,
  },
  PolicyNotFound: {
    name: "PolicyNotFound",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: PolicyNotFound,
  },
  IncorrectMountTargetState: {
    name: "IncorrectMountTargetState",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: IncorrectMountTargetState,
  },
  InvalidPolicyException: {
    name: "InvalidPolicyException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidPolicyException,
  },
  TooManyRequests: {
    name: "TooManyRequests",
    fault: "client",
    httpStatus: 429,
    retryable: null,
    schema: TooManyRequests,
  },
  ReplicationAlreadyExists: {
    name: "ReplicationAlreadyExists",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: ReplicationAlreadyExists,
  },
};

const createAccessPointOperation = {
  name: "CreateAccessPoint",
  method: "POST",
  path: "/2015-02-01/access-points",
  headers: {},
  idempotencyTokens: ["ClientToken"],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    payload: CreateAccessPointRequest.mapFields(
      Fx.Struct.pick([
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
    efsErrors.AccessPointAlreadyExists,
    efsErrors.AccessPointLimitExceeded,
    efsErrors.BadRequest,
    efsErrors.FileSystemNotFound,
    efsErrors.IncorrectFileSystemLifeCycleState,
    efsErrors.InternalServerError,
    efsErrors.ThrottlingException,
  ],
} as const;

const createFileSystemOperation = {
  name: "CreateFileSystem",
  method: "POST",
  path: "/2015-02-01/file-systems",
  headers: {},
  idempotencyTokens: ["CreationToken"],
  pagination: {},
  rest: {
    status: 201,
    body: true,
  },
  requestFields: {
    payload: CreateFileSystemRequest.mapFields(
      Fx.Struct.pick([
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
    efsErrors.BadRequest,
    efsErrors.FileSystemAlreadyExists,
    efsErrors.FileSystemLimitExceeded,
    efsErrors.InsufficientThroughputCapacity,
    efsErrors.InternalServerError,
    efsErrors.ThroughputLimitExceeded,
    efsErrors.UnsupportedAvailabilityZone,
  ],
} as const;

const createMountTargetOperation = {
  name: "CreateMountTarget",
  method: "POST",
  path: "/2015-02-01/mount-targets",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    payload: CreateMountTargetRequest.mapFields(
      Fx.Struct.pick([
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
    efsErrors.AvailabilityZonesMismatch,
    efsErrors.BadRequest,
    efsErrors.FileSystemNotFound,
    efsErrors.IncorrectFileSystemLifeCycleState,
    efsErrors.InternalServerError,
    efsErrors.IpAddressInUse,
    efsErrors.MountTargetConflict,
    efsErrors.NetworkInterfaceLimitExceeded,
    efsErrors.NoFreeAddressesInSubnet,
    efsErrors.SecurityGroupLimitExceeded,
    efsErrors.SecurityGroupNotFound,
    efsErrors.SubnetNotFound,
    efsErrors.UnsupportedAvailabilityZone,
  ],
} as const;

const createReplicationConfigurationOperation = {
  name: "CreateReplicationConfiguration",
  method: "POST",
  path: "/2015-02-01/file-systems/:SourceFileSystemId/replication-configuration",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: CreateReplicationConfigurationRequest.mapFields(
      Fx.Struct.pick(["SourceFileSystemId"]),
    ),
    payload: CreateReplicationConfigurationRequest.mapFields(
      Fx.Struct.pick(["Destinations"]),
    ),
  },
  input: CreateReplicationConfigurationRequest,
  output: CreateReplicationConfigurationResponseContent,
  errors: [
    efsErrors.BadRequest,
    efsErrors.ConflictException,
    efsErrors.FileSystemLimitExceeded,
    efsErrors.FileSystemNotFound,
    efsErrors.IncorrectFileSystemLifeCycleState,
    efsErrors.InsufficientThroughputCapacity,
    efsErrors.InternalServerError,
    efsErrors.ReplicationNotFound,
    efsErrors.ThroughputLimitExceeded,
    efsErrors.UnsupportedAvailabilityZone,
    efsErrors.ValidationException,
  ],
} as const;

const createTagsOperation = {
  name: "CreateTags",
  method: "POST",
  path: "/2015-02-01/create-tags/:FileSystemId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 204,
    body: true,
  },
  requestFields: {
    params: CreateTagsRequest.mapFields(Fx.Struct.pick(["FileSystemId"])),
    payload: CreateTagsRequest.mapFields(Fx.Struct.pick(["Tags"])),
  },
  input: CreateTagsRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    efsErrors.BadRequest,
    efsErrors.FileSystemNotFound,
    efsErrors.InternalServerError,
  ],
} as const;

const deleteAccessPointOperation = {
  name: "DeleteAccessPoint",
  method: "DELETE",
  path: "/2015-02-01/access-points/:AccessPointId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 204,
    body: false,
  },
  requestFields: {
    params: DeleteAccessPointRequest.mapFields(
      Fx.Struct.pick(["AccessPointId"]),
    ),
  },
  input: DeleteAccessPointRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    efsErrors.AccessPointNotFound,
    efsErrors.BadRequest,
    efsErrors.InternalServerError,
  ],
} as const;

const deleteFileSystemOperation = {
  name: "DeleteFileSystem",
  method: "DELETE",
  path: "/2015-02-01/file-systems/:FileSystemId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 204,
    body: false,
  },
  requestFields: {
    params: DeleteFileSystemRequest.mapFields(Fx.Struct.pick(["FileSystemId"])),
  },
  input: DeleteFileSystemRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    efsErrors.BadRequest,
    efsErrors.FileSystemInUse,
    efsErrors.FileSystemNotFound,
    efsErrors.InternalServerError,
  ],
} as const;

const deleteFileSystemPolicyOperation = {
  name: "DeleteFileSystemPolicy",
  method: "DELETE",
  path: "/2015-02-01/file-systems/:FileSystemId/policy",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: DeleteFileSystemPolicyRequest.mapFields(
      Fx.Struct.pick(["FileSystemId"]),
    ),
  },
  input: DeleteFileSystemPolicyRequest,
  output: HttpApiSchema.Empty(200),
  errors: [
    efsErrors.BadRequest,
    efsErrors.FileSystemNotFound,
    efsErrors.IncorrectFileSystemLifeCycleState,
    efsErrors.InternalServerError,
  ],
} as const;

const deleteMountTargetOperation = {
  name: "DeleteMountTarget",
  method: "DELETE",
  path: "/2015-02-01/mount-targets/:MountTargetId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 204,
    body: false,
  },
  requestFields: {
    params: DeleteMountTargetRequest.mapFields(
      Fx.Struct.pick(["MountTargetId"]),
    ),
  },
  input: DeleteMountTargetRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    efsErrors.BadRequest,
    efsErrors.DependencyTimeout,
    efsErrors.InternalServerError,
    efsErrors.MountTargetNotFound,
  ],
} as const;

const deleteReplicationConfigurationOperation = {
  name: "DeleteReplicationConfiguration",
  method: "DELETE",
  path: "/2015-02-01/file-systems/:SourceFileSystemId/replication-configuration",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 204,
    body: false,
  },
  requestFields: {
    params: DeleteReplicationConfigurationRequest.mapFields(
      Fx.Struct.pick(["SourceFileSystemId"]),
    ),
    query: DeleteReplicationConfigurationRequest.mapFields(
      Fx.Struct.pick(["DeletionMode"]),
    ).pipe(
      Schema.encodeKeys({
        DeletionMode: "deletionMode",
      }),
    ),
  },
  input: DeleteReplicationConfigurationRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    efsErrors.BadRequest,
    efsErrors.FileSystemNotFound,
    efsErrors.InternalServerError,
    efsErrors.ReplicationNotFound,
  ],
} as const;

const deleteTagsOperation = {
  name: "DeleteTags",
  method: "POST",
  path: "/2015-02-01/delete-tags/:FileSystemId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 204,
    body: true,
  },
  requestFields: {
    params: DeleteTagsRequest.mapFields(Fx.Struct.pick(["FileSystemId"])),
    payload: DeleteTagsRequest.mapFields(Fx.Struct.pick(["TagKeys"])),
  },
  input: DeleteTagsRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    efsErrors.BadRequest,
    efsErrors.FileSystemNotFound,
    efsErrors.InternalServerError,
  ],
} as const;

const describeAccessPointsOperation = {
  name: "DescribeAccessPoints",
  method: "GET",
  path: "/2015-02-01/access-points",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "AccessPoints",
    pageSize: "MaxResults",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    query: DescribeAccessPointsRequest.mapFields(
      Fx.Struct.pick([
        "NextToken",
        "MaxResults",
        "AccessPointId",
        "FileSystemId",
      ]),
    ),
  },
  input: DescribeAccessPointsRequest,
  output: DescribeAccessPointsResponseContent,
  errors: [
    efsErrors.AccessPointNotFound,
    efsErrors.BadRequest,
    efsErrors.FileSystemNotFound,
    efsErrors.InternalServerError,
  ],
} as const;

const describeAccountPreferencesOperation = {
  name: "DescribeAccountPreferences",
  method: "GET",
  path: "/2015-02-01/account-preferences",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    payload: DescribeAccountPreferencesRequest.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults"]),
    ),
  },
  input: DescribeAccountPreferencesRequest,
  output: DescribeAccountPreferencesResponseContent,
  errors: [efsErrors.InternalServerError],
} as const;

const describeBackupPolicyOperation = {
  name: "DescribeBackupPolicy",
  method: "GET",
  path: "/2015-02-01/file-systems/:FileSystemId/backup-policy",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: DescribeBackupPolicyRequest.mapFields(
      Fx.Struct.pick(["FileSystemId"]),
    ),
  },
  input: DescribeBackupPolicyRequest,
  output: DescribeBackupPolicyResponseContent,
  errors: [
    efsErrors.BadRequest,
    efsErrors.FileSystemNotFound,
    efsErrors.InternalServerError,
    efsErrors.PolicyNotFound,
    efsErrors.ValidationException,
  ],
} as const;

const describeFileSystemPolicyOperation = {
  name: "DescribeFileSystemPolicy",
  method: "GET",
  path: "/2015-02-01/file-systems/:FileSystemId/policy",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: DescribeFileSystemPolicyRequest.mapFields(
      Fx.Struct.pick(["FileSystemId"]),
    ),
  },
  input: DescribeFileSystemPolicyRequest,
  output: DescribeFileSystemPolicyResponseContent,
  errors: [
    efsErrors.BadRequest,
    efsErrors.FileSystemNotFound,
    efsErrors.InternalServerError,
    efsErrors.PolicyNotFound,
  ],
} as const;

const describeFileSystemsOperation = {
  name: "DescribeFileSystems",
  method: "GET",
  path: "/2015-02-01/file-systems",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "NextMarker",
    items: "FileSystems",
    pageSize: "MaxItems",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    query: DescribeFileSystemsRequest.mapFields(
      Fx.Struct.pick(["CreationToken", "FileSystemId", "MaxItems", "Marker"]),
    ),
  },
  input: DescribeFileSystemsRequest,
  output: DescribeFileSystemsResponseContent,
  errors: [
    efsErrors.BadRequest,
    efsErrors.FileSystemNotFound,
    efsErrors.InternalServerError,
  ],
} as const;

const describeLifecycleConfigurationOperation = {
  name: "DescribeLifecycleConfiguration",
  method: "GET",
  path: "/2015-02-01/file-systems/:FileSystemId/lifecycle-configuration",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: DescribeLifecycleConfigurationRequest.mapFields(
      Fx.Struct.pick(["FileSystemId"]),
    ),
  },
  input: DescribeLifecycleConfigurationRequest,
  output: DescribeLifecycleConfigurationResponseContent,
  errors: [
    efsErrors.BadRequest,
    efsErrors.FileSystemNotFound,
    efsErrors.InternalServerError,
  ],
} as const;

const describeMountTargetSecurityGroupsOperation = {
  name: "DescribeMountTargetSecurityGroups",
  method: "GET",
  path: "/2015-02-01/mount-targets/:MountTargetId/security-groups",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: DescribeMountTargetSecurityGroupsRequest.mapFields(
      Fx.Struct.pick(["MountTargetId"]),
    ),
  },
  input: DescribeMountTargetSecurityGroupsRequest,
  output: DescribeMountTargetSecurityGroupsResponseContent,
  errors: [
    efsErrors.BadRequest,
    efsErrors.IncorrectMountTargetState,
    efsErrors.InternalServerError,
    efsErrors.MountTargetNotFound,
  ],
} as const;

const describeMountTargetsOperation = {
  name: "DescribeMountTargets",
  method: "GET",
  path: "/2015-02-01/mount-targets",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "NextMarker",
    items: "MountTargets",
    pageSize: "MaxItems",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    query: DescribeMountTargetsRequest.mapFields(
      Fx.Struct.pick([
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
    efsErrors.AccessPointNotFound,
    efsErrors.BadRequest,
    efsErrors.FileSystemNotFound,
    efsErrors.InternalServerError,
    efsErrors.MountTargetNotFound,
  ],
} as const;

const describeReplicationConfigurationsOperation = {
  name: "DescribeReplicationConfigurations",
  method: "GET",
  path: "/2015-02-01/file-systems/replication-configurations",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "Replications",
    pageSize: "MaxResults",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    query: DescribeReplicationConfigurationsRequest.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults", "FileSystemId"]),
    ),
  },
  input: DescribeReplicationConfigurationsRequest,
  output: DescribeReplicationConfigurationsResponseContent,
  errors: [
    efsErrors.BadRequest,
    efsErrors.FileSystemNotFound,
    efsErrors.InternalServerError,
    efsErrors.ReplicationNotFound,
    efsErrors.ValidationException,
  ],
} as const;

const describeTagsOperation = {
  name: "DescribeTags",
  method: "GET",
  path: "/2015-02-01/tags/:FileSystemId",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "NextMarker",
    items: "Tags",
    pageSize: "MaxItems",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: DescribeTagsRequest.mapFields(Fx.Struct.pick(["FileSystemId"])),
    query: DescribeTagsRequest.mapFields(
      Fx.Struct.pick(["MaxItems", "Marker"]),
    ),
  },
  input: DescribeTagsRequest,
  output: DescribeTagsResponseContent,
  errors: [
    efsErrors.BadRequest,
    efsErrors.FileSystemNotFound,
    efsErrors.InternalServerError,
  ],
} as const;

const listTagsForResourceOperation = {
  name: "ListTagsForResource",
  method: "GET",
  path: "/2015-02-01/resource-tags/:ResourceId",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxResults",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: ListTagsForResourceRequest.mapFields(
      Fx.Struct.pick(["ResourceId"]),
    ),
    query: ListTagsForResourceRequest.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults"]),
    ),
  },
  input: ListTagsForResourceRequest,
  output: ListTagsForResourceResponseContent,
  errors: [
    efsErrors.AccessPointNotFound,
    efsErrors.BadRequest,
    efsErrors.FileSystemNotFound,
    efsErrors.InternalServerError,
  ],
} as const;

const modifyMountTargetSecurityGroupsOperation = {
  name: "ModifyMountTargetSecurityGroups",
  method: "PUT",
  path: "/2015-02-01/mount-targets/:MountTargetId/security-groups",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 204,
    body: true,
  },
  requestFields: {
    params: ModifyMountTargetSecurityGroupsRequest.mapFields(
      Fx.Struct.pick(["MountTargetId"]),
    ),
    payload: ModifyMountTargetSecurityGroupsRequest.mapFields(
      Fx.Struct.pick(["SecurityGroups"]),
    ),
  },
  input: ModifyMountTargetSecurityGroupsRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    efsErrors.BadRequest,
    efsErrors.IncorrectMountTargetState,
    efsErrors.InternalServerError,
    efsErrors.MountTargetNotFound,
    efsErrors.SecurityGroupLimitExceeded,
    efsErrors.SecurityGroupNotFound,
  ],
} as const;

const putAccountPreferencesOperation = {
  name: "PutAccountPreferences",
  method: "PUT",
  path: "/2015-02-01/account-preferences",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    payload: PutAccountPreferencesRequest.mapFields(
      Fx.Struct.pick(["ResourceIdType"]),
    ),
  },
  input: PutAccountPreferencesRequest,
  output: PutAccountPreferencesResponseContent,
  errors: [efsErrors.BadRequest, efsErrors.InternalServerError],
} as const;

const putBackupPolicyOperation = {
  name: "PutBackupPolicy",
  method: "PUT",
  path: "/2015-02-01/file-systems/:FileSystemId/backup-policy",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: PutBackupPolicyRequest.mapFields(Fx.Struct.pick(["FileSystemId"])),
    payload: PutBackupPolicyRequest.mapFields(Fx.Struct.pick(["BackupPolicy"])),
  },
  input: PutBackupPolicyRequest,
  output: PutBackupPolicyResponseContent,
  errors: [
    efsErrors.BadRequest,
    efsErrors.FileSystemNotFound,
    efsErrors.IncorrectFileSystemLifeCycleState,
    efsErrors.InternalServerError,
    efsErrors.ValidationException,
  ],
} as const;

const putFileSystemPolicyOperation = {
  name: "PutFileSystemPolicy",
  method: "PUT",
  path: "/2015-02-01/file-systems/:FileSystemId/policy",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: PutFileSystemPolicyRequest.mapFields(
      Fx.Struct.pick(["FileSystemId"]),
    ),
    payload: PutFileSystemPolicyRequest.mapFields(
      Fx.Struct.pick(["Policy", "BypassPolicyLockoutSafetyCheck"]),
    ),
  },
  input: PutFileSystemPolicyRequest,
  output: PutFileSystemPolicyResponseContent,
  errors: [
    efsErrors.BadRequest,
    efsErrors.FileSystemNotFound,
    efsErrors.IncorrectFileSystemLifeCycleState,
    efsErrors.InternalServerError,
    efsErrors.InvalidPolicyException,
  ],
} as const;

const putLifecycleConfigurationOperation = {
  name: "PutLifecycleConfiguration",
  method: "PUT",
  path: "/2015-02-01/file-systems/:FileSystemId/lifecycle-configuration",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: PutLifecycleConfigurationRequest.mapFields(
      Fx.Struct.pick(["FileSystemId"]),
    ),
    payload: PutLifecycleConfigurationRequest.mapFields(
      Fx.Struct.pick(["LifecyclePolicies"]),
    ),
  },
  input: PutLifecycleConfigurationRequest,
  output: PutLifecycleConfigurationResponseContent,
  errors: [
    efsErrors.BadRequest,
    efsErrors.FileSystemNotFound,
    efsErrors.IncorrectFileSystemLifeCycleState,
    efsErrors.InternalServerError,
  ],
} as const;

const tagResourceOperation = {
  name: "TagResource",
  method: "POST",
  path: "/2015-02-01/resource-tags/:ResourceId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: TagResourceRequest.mapFields(Fx.Struct.pick(["ResourceId"])),
    payload: TagResourceRequest.mapFields(Fx.Struct.pick(["Tags"])),
  },
  input: TagResourceRequest,
  output: HttpApiSchema.Empty(200),
  errors: [
    efsErrors.AccessPointNotFound,
    efsErrors.BadRequest,
    efsErrors.FileSystemNotFound,
    efsErrors.InternalServerError,
  ],
} as const;

const untagResourceOperation = {
  name: "UntagResource",
  method: "DELETE",
  path: "/2015-02-01/resource-tags/:ResourceId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: UntagResourceRequest.mapFields(Fx.Struct.pick(["ResourceId"])),
    query: UntagResourceRequest.mapFields(Fx.Struct.pick(["TagKeys"])).pipe(
      Schema.encodeKeys({
        TagKeys: "tagKeys",
      }),
    ),
  },
  input: UntagResourceRequest,
  output: HttpApiSchema.Empty(200),
  errors: [
    efsErrors.AccessPointNotFound,
    efsErrors.BadRequest,
    efsErrors.FileSystemNotFound,
    efsErrors.InternalServerError,
  ],
} as const;

const updateFileSystemOperation = {
  name: "UpdateFileSystem",
  method: "PUT",
  path: "/2015-02-01/file-systems/:FileSystemId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 202,
    body: true,
  },
  requestFields: {
    params: UpdateFileSystemRequest.mapFields(Fx.Struct.pick(["FileSystemId"])),
    payload: UpdateFileSystemRequest.mapFields(
      Fx.Struct.pick(["ProvisionedThroughputInMibps", "ThroughputMode"]),
    ),
  },
  input: UpdateFileSystemRequest,
  output: UpdateFileSystemResponseContent,
  errors: [
    efsErrors.BadRequest,
    efsErrors.FileSystemNotFound,
    efsErrors.IncorrectFileSystemLifeCycleState,
    efsErrors.InsufficientThroughputCapacity,
    efsErrors.InternalServerError,
    efsErrors.ThroughputLimitExceeded,
    efsErrors.TooManyRequests,
  ],
} as const;

const updateFileSystemProtectionOperation = {
  name: "UpdateFileSystemProtection",
  method: "PUT",
  path: "/2015-02-01/file-systems/:FileSystemId/protection",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: UpdateFileSystemProtectionRequest.mapFields(
      Fx.Struct.pick(["FileSystemId"]),
    ),
    payload: UpdateFileSystemProtectionRequest.mapFields(
      Fx.Struct.pick(["ReplicationOverwriteProtection"]),
    ),
  },
  input: UpdateFileSystemProtectionRequest,
  output: UpdateFileSystemProtectionResponseContent,
  errors: [
    efsErrors.BadRequest,
    efsErrors.FileSystemNotFound,
    efsErrors.IncorrectFileSystemLifeCycleState,
    efsErrors.InsufficientThroughputCapacity,
    efsErrors.InternalServerError,
    efsErrors.ReplicationAlreadyExists,
    efsErrors.ThroughputLimitExceeded,
    efsErrors.TooManyRequests,
  ],
} as const;

/** The makeEFSClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeEFSClient = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(efsService);
  const bindOperationPages = aws.bindOperationPages(efsService);
  return {
    /** Creates an EFS access point. An access point is an application-specific view into an EFS file system that applies an operating system user and group, and a file system path, to any file system request made through the access point. The operating system user and group override any identity information provided by the NFS client. The file system path is exposed as the access point's root directory. Applications using the access point can only access data in the application's own directory and any subdirectories. A file system can have a maximum of 10,000 access points unless you request an increase. To learn more, see Mounting a file system using EFS access points. */
    createAccessPoint: bindOperation(createAccessPointOperation),
    /** Creates a new, empty file system. The operation requires a creation token in the request that Amazon EFS uses to ensure idempotent creation (calling the operation with same creation token has no effect). If a file system does not currently exist that is owned by the caller's Amazon Web Services account with the specified creation token, this operation does the following: */
    createFileSystem: bindOperation(createFileSystemOperation),
    /** Creates a mount target for a file system. You can then mount the file system on EC2 instances by using the mount target. */
    createMountTarget: bindOperation(createMountTargetOperation),
    /** Creates a replication conﬁguration to either a new or existing EFS file system. For more information, see Amazon EFS replication in the Amazon EFS User Guide. The replication configuration specifies the following: */
    createReplicationConfiguration: bindOperation(
      createReplicationConfigurationOperation,
    ),
    /** DEPRECATED - CreateTags is deprecated and not maintained. To create tags for EFS resources, use the API action. Success means AWS accepted the request. */
    createTags: bindOperation(createTagsOperation),
    /** Deletes the specified access point. After deletion is complete, new clients can no longer connect to the access points. Clients connected to the access point at the time of deletion will continue to function until they terminate their connection. Success means AWS accepted the request. */
    deleteAccessPoint: bindOperation(deleteAccessPointOperation),
    /** Deletes a file system, permanently severing access to its contents. Upon return, the file system no longer exists and you can't access any contents of the deleted file system. Success means AWS accepted the request. */
    deleteFileSystem: bindOperation(deleteFileSystemOperation),
    /** Deletes the FileSystemPolicy for the specified file system. The default FileSystemPolicy goes into effect once the existing policy is deleted. For more information about the default file system policy, see Using Resource-based Policies with EFS. Success means AWS accepted the request. */
    deleteFileSystemPolicy: bindOperation(deleteFileSystemPolicyOperation),
    /** Deletes the specified mount target. Success means AWS accepted the request. */
    deleteMountTarget: bindOperation(deleteMountTargetOperation),
    /** Deletes a replication configuration. Deleting a replication configuration ends the replication process. After a replication configuration is deleted, the destination file system becomes Writeable and its replication overwrite protection is re-enabled. For more information, see Delete a replication configuration. Success means AWS accepted the request. */
    deleteReplicationConfiguration: bindOperation(
      deleteReplicationConfigurationOperation,
    ),
    /** DEPRECATED - DeleteTags is deprecated and not maintained. To remove tags from EFS resources, use the API action. Success means AWS accepted the request. */
    deleteTags: bindOperation(deleteTagsOperation),
    /** Returns the description of a specific Amazon EFS access point if the AccessPointId is provided. If you provide an EFS FileSystemId, it returns descriptions of all access points for that file system. You can provide either an AccessPointId or a FileSystemId in the request, but not both. This call returns one page. Use describeAccessPointsPages to read subsequent pages. */
    describeAccessPoints: bindOperation(describeAccessPointsOperation),
    /** Returns the account preferences settings for the Amazon Web Services account associated with the user making the request, in the current Amazon Web Services Region. */
    describeAccountPreferences: bindOperation(
      describeAccountPreferencesOperation,
    ),
    /** Returns the backup policy for the specified EFS file system. */
    describeBackupPolicy: bindOperation(describeBackupPolicyOperation),
    /** Returns the FileSystemPolicy for the specified EFS file system. */
    describeFileSystemPolicy: bindOperation(describeFileSystemPolicyOperation),
    /** Returns the description of a specific Amazon EFS file system if either the file system CreationToken or the FileSystemId is provided. Otherwise, it returns descriptions of all file systems owned by the caller's Amazon Web Services account in the Amazon Web Services Region of the endpoint that you're calling. This call returns one page. Use describeFileSystemsPages to read subsequent pages. */
    describeFileSystems: bindOperation(describeFileSystemsOperation),
    /** Returns the current LifecycleConfiguration object for the specified EFS file system. Lifecycle management uses the LifecycleConfiguration object to identify when to move files between storage classes. For a file system without a LifecycleConfiguration object, the call returns an empty array in the response. */
    describeLifecycleConfiguration: bindOperation(
      describeLifecycleConfigurationOperation,
    ),
    /** Returns the security groups currently in effect for a mount target. This operation requires that the network interface of the mount target has been created and the lifecycle state of the mount target is not deleted. */
    describeMountTargetSecurityGroups: bindOperation(
      describeMountTargetSecurityGroupsOperation,
    ),
    /** Returns the descriptions of all the current mount targets, or a specific mount target, for a file system. When requesting all of the current mount targets, the order of mount targets returned in the response is unspecified. This call returns one page. Use describeMountTargetsPages to read subsequent pages. */
    describeMountTargets: bindOperation(describeMountTargetsOperation),
    /** Retrieves the replication configuration for a specific file system. If a file system is not specified, all of the replication configurations for the Amazon Web Services account in an Amazon Web Services Region are retrieved. This call returns one page. Use describeReplicationConfigurationsPages to read subsequent pages. */
    describeReplicationConfigurations: bindOperation(
      describeReplicationConfigurationsOperation,
    ),
    /** DEPRECATED - The DescribeTags action is deprecated and not maintained. To view tags associated with EFS resources, use the ListTagsForResource API action. This call returns one page. Use describeTagsPages to read subsequent pages. */
    describeTags: bindOperation(describeTagsOperation),
    /** Lists all tags for a top-level EFS resource. You must provide the ID of the resource that you want to retrieve the tags for. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
    listTagsForResource: bindOperation(listTagsForResourceOperation),
    /** Modifies the set of security groups in effect for a mount target. Success means AWS accepted the request. */
    modifyMountTargetSecurityGroups: bindOperation(
      modifyMountTargetSecurityGroupsOperation,
    ),
    /** Use this operation to set the account preference in the current Amazon Web Services Region to use long 17 character (63 bit) or short 8 character (32 bit) resource IDs for new EFS file system and mount target resources. All existing resource IDs are not affected by any changes you make. You can set the ID preference during the opt-in period as EFS transitions to long resource IDs. For more information, see Managing Amazon EFS resource IDs. */
    putAccountPreferences: bindOperation(putAccountPreferencesOperation),
    /** Updates the file system's backup policy. Use this action to start or stop automatic backups of the file system. */
    putBackupPolicy: bindOperation(putBackupPolicyOperation),
    /** Applies an Amazon EFS FileSystemPolicy to an Amazon EFS file system. A file system policy is an IAM resource-based policy and can contain multiple policy statements. A file system always has exactly one file system policy, which can be the default policy or an explicit policy set or updated using this API operation. EFS file system policies have a 20,000 character limit. When an explicit policy is set, it overrides the default policy. For more information about the default file system policy, see Default EFS file system policy. */
    putFileSystemPolicy: bindOperation(putFileSystemPolicyOperation),
    /** Use this action to manage storage for your file system. A LifecycleConfiguration consists of one or more LifecyclePolicy objects that define the following: */
    putLifecycleConfiguration: bindOperation(
      putLifecycleConfigurationOperation,
    ),
    /** Creates a tag for an EFS resource. You can create tags for EFS file systems and access points using this API operation. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation),
    /** Removes tags from an EFS resource. You can remove tags from EFS file systems and access points using this API operation. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation),
    /** Updates the throughput mode or the amount of provisioned throughput of an existing file system. */
    updateFileSystem: bindOperation(updateFileSystemOperation),
    /** Updates protection on the file system. */
    updateFileSystemProtection: bindOperation(
      updateFileSystemProtectionOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeAccessPointsPages: bindOperationPages(
      describeAccessPointsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeFileSystemsPages: bindOperationPages(describeFileSystemsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeMountTargetsPages: bindOperationPages(
      describeMountTargetsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeReplicationConfigurationsPages: bindOperationPages(
      describeReplicationConfigurationsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeTagsPages: bindOperationPages(describeTagsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTagsForResourcePages: bindOperationPages(listTagsForResourceOperation),
  };
});
