import { awsHttpApiClient as AwsClient } from "@nomoss/aws-sdk-core";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import * as FxEffect from "effect/Effect";
import * as HttpApiSchema from "effect/http-api/HttpApiSchema";
import * as FxStruct from "effect/Struct";
import * as Schemas from "./schemas.js";

export const s3TablesService: AwsServiceDefinition = {
  service: "com.amazonaws.s3tables#S3TableBuckets",
  version: "2018-05-10",
  protocol: "restJson1",
  signingName: "s3tables",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://s3tables.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://s3tables.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://s3tables.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://s3tables.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://s3tables.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://s3tables.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://s3tables-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://s3tables-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://s3tables-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://s3tables-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://s3tables-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://s3tables-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://s3tables.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://s3tables.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://s3tables.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://s3tables.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://s3tables.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://s3tables.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://s3tables-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://s3tables-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://s3tables-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://s3tables-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://s3tables-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://s3tables-fips.{region}.api.amazonwebservices.eu",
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

const s3TablesErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: Schemas.BadRequestException,
};

const s3TablesErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas.ConflictException,
};

const s3TablesErrorForbiddenException = {
  name: "ForbiddenException",
  retryable: null,
  schema: Schemas.ForbiddenException,
};

const s3TablesErrorInternalServerErrorException = {
  name: "InternalServerErrorException",
  retryable: null,
  schema: Schemas.InternalServerErrorException,
};

const s3TablesErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: Schemas.NotFoundException,
};

const s3TablesErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: null,
  schema: Schemas.TooManyRequestsException,
};

const s3TablesErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas.AccessDeniedException,
};

const s3TablesErrorMethodNotAllowedException = {
  name: "MethodNotAllowedException",
  retryable: null,
  schema: Schemas.MethodNotAllowedException,
};

const createNamespaceOperation = () =>
  ({
    name: "CreateNamespace",
    method: "PUT",
    path: "/namespaces/:tableBucketARN",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.CreateNamespaceRequest.mapFields(
        FxStruct.pick(["tableBucketARN"]),
      ),
      payload: Schemas.CreateNamespaceRequest.mapFields(
        FxStruct.pick(["namespace"]),
      ),
    },
    input: Schemas.CreateNamespaceRequest,
    output: Schemas.CreateNamespaceResponseContent,
    errors: [
      s3TablesErrorBadRequestException,
      s3TablesErrorConflictException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const createTableOperation = () =>
  ({
    name: "CreateTable",
    method: "PUT",
    path: "/tables/:tableBucketARN/:namespace",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.CreateTableRequest.mapFields(
        FxStruct.pick(["tableBucketARN", "namespace"]),
      ),
      payload: Schemas.CreateTableRequest.mapFields(
        FxStruct.pick([
          "metadata",
          "name",
          "format",
          "encryptionConfiguration",
          "storageClassConfiguration",
          "tags",
        ]),
      ),
    },
    input: Schemas.CreateTableRequest,
    output: Schemas.CreateTableResponseContent,
    errors: [
      s3TablesErrorBadRequestException,
      s3TablesErrorConflictException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const createTableBucketOperation = () =>
  ({
    name: "CreateTableBucket",
    method: "PUT",
    path: "/buckets",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas.CreateTableBucketRequest.mapFields(
        FxStruct.pick([
          "name",
          "encryptionConfiguration",
          "storageClassConfiguration",
          "tags",
        ]),
      ),
    },
    input: Schemas.CreateTableBucketRequest,
    output: Schemas.CreateTableBucketResponseContent,
    errors: [
      s3TablesErrorBadRequestException,
      s3TablesErrorConflictException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const deleteNamespaceOperation = () =>
  ({
    name: "DeleteNamespace",
    method: "DELETE",
    path: "/namespaces/:tableBucketARN/:namespace",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.DeleteNamespaceRequest.mapFields(
        FxStruct.pick(["tableBucketARN", "namespace"]),
      ),
    },
    input: Schemas.DeleteNamespaceRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      s3TablesErrorBadRequestException,
      s3TablesErrorConflictException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const deleteTableOperation = () =>
  ({
    name: "DeleteTable",
    method: "DELETE",
    path: "/tables/:tableBucketARN/:namespace/:name",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.DeleteTableRequest.mapFields(
        FxStruct.pick(["tableBucketARN", "namespace", "name"]),
      ),
      query: Schemas.DeleteTableRequest.mapFields(
        FxStruct.pick(["versionToken"]),
      ),
    },
    input: Schemas.DeleteTableRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      s3TablesErrorBadRequestException,
      s3TablesErrorConflictException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const deleteTableBucketOperation = () =>
  ({
    name: "DeleteTableBucket",
    method: "DELETE",
    path: "/buckets/:tableBucketARN",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.DeleteTableBucketRequest.mapFields(
        FxStruct.pick(["tableBucketARN"]),
      ),
    },
    input: Schemas.DeleteTableBucketRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      s3TablesErrorBadRequestException,
      s3TablesErrorConflictException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const deleteTableBucketEncryptionOperation = () =>
  ({
    name: "DeleteTableBucketEncryption",
    method: "DELETE",
    path: "/buckets/:tableBucketARN/encryption",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.DeleteTableBucketEncryptionRequest.mapFields(
        FxStruct.pick(["tableBucketARN"]),
      ),
    },
    input: Schemas.DeleteTableBucketEncryptionRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      s3TablesErrorBadRequestException,
      s3TablesErrorConflictException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const deleteTableBucketMetricsConfigurationOperation = () =>
  ({
    name: "DeleteTableBucketMetricsConfiguration",
    method: "DELETE",
    path: "/buckets/:tableBucketARN/metrics",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.DeleteTableBucketMetricsConfigurationRequest.mapFields(
        FxStruct.pick(["tableBucketARN"]),
      ),
    },
    input: Schemas.DeleteTableBucketMetricsConfigurationRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      s3TablesErrorBadRequestException,
      s3TablesErrorConflictException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const deleteTableBucketPolicyOperation = () =>
  ({
    name: "DeleteTableBucketPolicy",
    method: "DELETE",
    path: "/buckets/:tableBucketARN/policy",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.DeleteTableBucketPolicyRequest.mapFields(
        FxStruct.pick(["tableBucketARN"]),
      ),
    },
    input: Schemas.DeleteTableBucketPolicyRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      s3TablesErrorBadRequestException,
      s3TablesErrorConflictException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const deleteTableBucketReplicationOperation = () =>
  ({
    name: "DeleteTableBucketReplication",
    method: "DELETE",
    path: "/table-bucket-replication",
    rest: {
      status: 204,
    },
    requestFields: {
      query: Schemas.DeleteTableBucketReplicationRequest.mapFields(
        FxStruct.pick(["versionToken", "tableBucketARN"]),
      ),
    },
    input: Schemas.DeleteTableBucketReplicationRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      s3TablesErrorAccessDeniedException,
      s3TablesErrorBadRequestException,
      s3TablesErrorConflictException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const deleteTablePolicyOperation = () =>
  ({
    name: "DeleteTablePolicy",
    method: "DELETE",
    path: "/tables/:tableBucketARN/:namespace/:name/policy",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.DeleteTablePolicyRequest.mapFields(
        FxStruct.pick(["tableBucketARN", "namespace", "name"]),
      ),
    },
    input: Schemas.DeleteTablePolicyRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      s3TablesErrorBadRequestException,
      s3TablesErrorConflictException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const deleteTableReplicationOperation = () =>
  ({
    name: "DeleteTableReplication",
    method: "DELETE",
    path: "/table-replication",
    rest: {
      status: 204,
    },
    requestFields: {
      query: Schemas.DeleteTableReplicationRequest.mapFields(
        FxStruct.pick(["versionToken", "tableArn"]),
      ),
    },
    input: Schemas.DeleteTableReplicationRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      s3TablesErrorAccessDeniedException,
      s3TablesErrorBadRequestException,
      s3TablesErrorConflictException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const getNamespaceOperation = () =>
  ({
    name: "GetNamespace",
    method: "GET",
    path: "/namespaces/:tableBucketARN/:namespace",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetNamespaceRequest.mapFields(
        FxStruct.pick(["tableBucketARN", "namespace"]),
      ),
    },
    input: Schemas.GetNamespaceRequest,
    output: Schemas.GetNamespaceResponseContent,
    errors: [
      s3TablesErrorAccessDeniedException,
      s3TablesErrorBadRequestException,
      s3TablesErrorConflictException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const getTableOperation = () =>
  ({
    name: "GetTable",
    method: "GET",
    path: "/get-table",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas.GetTableRequest.mapFields(
        FxStruct.pick(["tableBucketARN", "namespace", "name", "tableArn"]),
      ),
    },
    input: Schemas.GetTableRequest,
    output: Schemas.GetTableResponseContent,
    errors: [
      s3TablesErrorAccessDeniedException,
      s3TablesErrorBadRequestException,
      s3TablesErrorConflictException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const getTableBucketOperation = () =>
  ({
    name: "GetTableBucket",
    method: "GET",
    path: "/buckets/:tableBucketARN",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetTableBucketRequest.mapFields(
        FxStruct.pick(["tableBucketARN"]),
      ),
    },
    input: Schemas.GetTableBucketRequest,
    output: Schemas.GetTableBucketResponseContent,
    errors: [
      s3TablesErrorAccessDeniedException,
      s3TablesErrorBadRequestException,
      s3TablesErrorConflictException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const getTableBucketEncryptionOperation = () =>
  ({
    name: "GetTableBucketEncryption",
    method: "GET",
    path: "/buckets/:tableBucketARN/encryption",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetTableBucketEncryptionRequest.mapFields(
        FxStruct.pick(["tableBucketARN"]),
      ),
    },
    input: Schemas.GetTableBucketEncryptionRequest,
    output: Schemas.GetTableBucketEncryptionResponseContent,
    errors: [
      s3TablesErrorAccessDeniedException,
      s3TablesErrorBadRequestException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const getTableBucketMaintenanceConfigurationOperation = () =>
  ({
    name: "GetTableBucketMaintenanceConfiguration",
    method: "GET",
    path: "/buckets/:tableBucketARN/maintenance",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetTableBucketMaintenanceConfigurationRequest.mapFields(
        FxStruct.pick(["tableBucketARN"]),
      ),
    },
    input: Schemas.GetTableBucketMaintenanceConfigurationRequest,
    output: Schemas.GetTableBucketMaintenanceConfigurationResponseContent,
    errors: [
      s3TablesErrorBadRequestException,
      s3TablesErrorConflictException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const getTableBucketMetricsConfigurationOperation = () =>
  ({
    name: "GetTableBucketMetricsConfiguration",
    method: "GET",
    path: "/buckets/:tableBucketARN/metrics",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetTableBucketMetricsConfigurationRequest.mapFields(
        FxStruct.pick(["tableBucketARN"]),
      ),
    },
    input: Schemas.GetTableBucketMetricsConfigurationRequest,
    output: Schemas.GetTableBucketMetricsConfigurationResponseContent,
    errors: [
      s3TablesErrorBadRequestException,
      s3TablesErrorConflictException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const getTableBucketPolicyOperation = () =>
  ({
    name: "GetTableBucketPolicy",
    method: "GET",
    path: "/buckets/:tableBucketARN/policy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetTableBucketPolicyRequest.mapFields(
        FxStruct.pick(["tableBucketARN"]),
      ),
    },
    input: Schemas.GetTableBucketPolicyRequest,
    output: Schemas.GetTableBucketPolicyResponseContent,
    errors: [
      s3TablesErrorBadRequestException,
      s3TablesErrorConflictException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const getTableBucketReplicationOperation = () =>
  ({
    name: "GetTableBucketReplication",
    method: "GET",
    path: "/table-bucket-replication",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas.GetTableBucketReplicationRequest.mapFields(
        FxStruct.pick(["tableBucketARN"]),
      ),
    },
    input: Schemas.GetTableBucketReplicationRequest,
    output: Schemas.GetTableBucketReplicationResponseContent,
    errors: [
      s3TablesErrorAccessDeniedException,
      s3TablesErrorBadRequestException,
      s3TablesErrorConflictException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const getTableBucketStorageClassOperation = () =>
  ({
    name: "GetTableBucketStorageClass",
    method: "GET",
    path: "/buckets/:tableBucketARN/storage-class",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetTableBucketStorageClassRequest.mapFields(
        FxStruct.pick(["tableBucketARN"]),
      ),
    },
    input: Schemas.GetTableBucketStorageClassRequest,
    output: Schemas.GetTableBucketStorageClassResponseContent,
    errors: [
      s3TablesErrorAccessDeniedException,
      s3TablesErrorBadRequestException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const getTableEncryptionOperation = () =>
  ({
    name: "GetTableEncryption",
    method: "GET",
    path: "/tables/:tableBucketARN/:namespace/:name/encryption",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetTableEncryptionRequest.mapFields(
        FxStruct.pick(["tableBucketARN", "namespace", "name"]),
      ),
    },
    input: Schemas.GetTableEncryptionRequest,
    output: Schemas.GetTableEncryptionResponseContent,
    errors: [
      s3TablesErrorAccessDeniedException,
      s3TablesErrorBadRequestException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const getTableMaintenanceConfigurationOperation = () =>
  ({
    name: "GetTableMaintenanceConfiguration",
    method: "GET",
    path: "/tables/:tableBucketARN/:namespace/:name/maintenance",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetTableMaintenanceConfigurationRequest.mapFields(
        FxStruct.pick(["tableBucketARN", "namespace", "name"]),
      ),
    },
    input: Schemas.GetTableMaintenanceConfigurationRequest,
    output: Schemas.GetTableMaintenanceConfigurationResponseContent,
    errors: [
      s3TablesErrorBadRequestException,
      s3TablesErrorConflictException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const getTableMaintenanceJobStatusOperation = () =>
  ({
    name: "GetTableMaintenanceJobStatus",
    method: "GET",
    path: "/tables/:tableBucketARN/:namespace/:name/maintenance-job-status",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetTableMaintenanceJobStatusRequest.mapFields(
        FxStruct.pick(["tableBucketARN", "namespace", "name"]),
      ),
    },
    input: Schemas.GetTableMaintenanceJobStatusRequest,
    output: Schemas.GetTableMaintenanceJobStatusResponseContent,
    errors: [
      s3TablesErrorBadRequestException,
      s3TablesErrorConflictException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const getTableMetadataLocationOperation = () =>
  ({
    name: "GetTableMetadataLocation",
    method: "GET",
    path: "/tables/:tableBucketARN/:namespace/:name/metadata-location",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetTableMetadataLocationRequest.mapFields(
        FxStruct.pick(["tableBucketARN", "namespace", "name"]),
      ),
    },
    input: Schemas.GetTableMetadataLocationRequest,
    output: Schemas.GetTableMetadataLocationResponseContent,
    errors: [
      s3TablesErrorBadRequestException,
      s3TablesErrorConflictException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const getTablePolicyOperation = () =>
  ({
    name: "GetTablePolicy",
    method: "GET",
    path: "/tables/:tableBucketARN/:namespace/:name/policy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetTablePolicyRequest.mapFields(
        FxStruct.pick(["tableBucketARN", "namespace", "name"]),
      ),
    },
    input: Schemas.GetTablePolicyRequest,
    output: Schemas.GetTablePolicyResponseContent,
    errors: [
      s3TablesErrorBadRequestException,
      s3TablesErrorConflictException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const getTableRecordExpirationConfigurationOperation = () =>
  ({
    name: "GetTableRecordExpirationConfiguration",
    method: "GET",
    path: "/table-record-expiration",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas.GetTableRecordExpirationConfigurationRequest.mapFields(
        FxStruct.pick(["tableArn"]),
      ),
    },
    input: Schemas.GetTableRecordExpirationConfigurationRequest,
    output: Schemas.GetTableRecordExpirationConfigurationResponseContent,
    errors: [
      s3TablesErrorBadRequestException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorMethodNotAllowedException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const getTableRecordExpirationJobStatusOperation = () =>
  ({
    name: "GetTableRecordExpirationJobStatus",
    method: "GET",
    path: "/table-record-expiration-job-status",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas.GetTableRecordExpirationJobStatusRequest.mapFields(
        FxStruct.pick(["tableArn"]),
      ),
    },
    input: Schemas.GetTableRecordExpirationJobStatusRequest,
    output: Schemas.GetTableRecordExpirationJobStatusResponseContent,
    errors: [
      s3TablesErrorBadRequestException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorMethodNotAllowedException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const getTableReplicationOperation = () =>
  ({
    name: "GetTableReplication",
    method: "GET",
    path: "/table-replication",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas.GetTableReplicationRequest.mapFields(
        FxStruct.pick(["tableArn"]),
      ),
    },
    input: Schemas.GetTableReplicationRequest,
    output: Schemas.GetTableReplicationResponseContent,
    errors: [
      s3TablesErrorAccessDeniedException,
      s3TablesErrorBadRequestException,
      s3TablesErrorConflictException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const getTableReplicationStatusOperation = () =>
  ({
    name: "GetTableReplicationStatus",
    method: "GET",
    path: "/replication-status",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas.GetTableReplicationStatusRequest.mapFields(
        FxStruct.pick(["tableArn"]),
      ),
    },
    input: Schemas.GetTableReplicationStatusRequest,
    output: Schemas.GetTableReplicationStatusResponseContent,
    errors: [
      s3TablesErrorBadRequestException,
      s3TablesErrorConflictException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const getTableStorageClassOperation = () =>
  ({
    name: "GetTableStorageClass",
    method: "GET",
    path: "/tables/:tableBucketARN/:namespace/:name/storage-class",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetTableStorageClassRequest.mapFields(
        FxStruct.pick(["tableBucketARN", "namespace", "name"]),
      ),
    },
    input: Schemas.GetTableStorageClassRequest,
    output: Schemas.GetTableStorageClassResponseContent,
    errors: [
      s3TablesErrorAccessDeniedException,
      s3TablesErrorBadRequestException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const listNamespacesOperation = () =>
  ({
    name: "ListNamespaces",
    method: "GET",
    path: "/namespaces/:tableBucketARN",
    pagination: {
      inputToken: "continuationToken",
      outputToken: "continuationToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.ListNamespacesRequest.mapFields(
        FxStruct.pick(["tableBucketARN"]),
      ),
      query: Schemas.ListNamespacesRequest.mapFields(
        FxStruct.pick(["prefix", "maxNamespaces", "continuationToken"]),
      ),
    },
    input: Schemas.ListNamespacesRequest,
    output: Schemas.ListNamespacesResponseContent,
    errors: [
      s3TablesErrorAccessDeniedException,
      s3TablesErrorBadRequestException,
      s3TablesErrorConflictException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const listTableBucketsOperation = () =>
  ({
    name: "ListTableBuckets",
    method: "GET",
    path: "/buckets",
    pagination: {
      inputToken: "continuationToken",
      outputToken: "continuationToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas.ListTableBucketsRequest.mapFields(
        FxStruct.pick(["maxBuckets", "prefix", "type", "continuationToken"]),
      ),
    },
    input: Schemas.ListTableBucketsRequest,
    output: Schemas.ListTableBucketsResponseContent,
    errors: [
      s3TablesErrorAccessDeniedException,
      s3TablesErrorBadRequestException,
      s3TablesErrorConflictException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const listTablesOperation = () =>
  ({
    name: "ListTables",
    method: "GET",
    path: "/tables/:tableBucketARN",
    pagination: {
      inputToken: "continuationToken",
      outputToken: "continuationToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.ListTablesRequest.mapFields(
        FxStruct.pick(["tableBucketARN"]),
      ),
      query: Schemas.ListTablesRequest.mapFields(
        FxStruct.pick([
          "maxTables",
          "prefix",
          "namespace",
          "continuationToken",
        ]),
      ),
    },
    input: Schemas.ListTablesRequest,
    output: Schemas.ListTablesResponseContent,
    errors: [
      s3TablesErrorBadRequestException,
      s3TablesErrorConflictException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tag/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.ListTagsForResourceRequest.mapFields(
        FxStruct.pick(["resourceArn"]),
      ),
    },
    input: Schemas.ListTagsForResourceRequest,
    output: Schemas.ListTagsForResourceResponseContent,
    errors: [
      s3TablesErrorBadRequestException,
      s3TablesErrorConflictException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const putTableBucketEncryptionOperation = () =>
  ({
    name: "PutTableBucketEncryption",
    method: "PUT",
    path: "/buckets/:tableBucketARN/encryption",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.PutTableBucketEncryptionRequest.mapFields(
        FxStruct.pick(["tableBucketARN"]),
      ),
      payload: Schemas.PutTableBucketEncryptionRequest.mapFields(
        FxStruct.pick(["encryptionConfiguration"]),
      ),
    },
    input: Schemas.PutTableBucketEncryptionRequest,
    output: HttpApiSchema.Empty(200),
    errors: [
      s3TablesErrorBadRequestException,
      s3TablesErrorConflictException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const putTableBucketMaintenanceConfigurationOperation = () =>
  ({
    name: "PutTableBucketMaintenanceConfiguration",
    method: "PUT",
    path: "/buckets/:tableBucketARN/maintenance/:type",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.PutTableBucketMaintenanceConfigurationRequest.mapFields(
        FxStruct.pick(["tableBucketARN", "type"]),
      ),
      payload: Schemas.PutTableBucketMaintenanceConfigurationRequest.mapFields(
        FxStruct.pick(["value"]),
      ),
    },
    input: Schemas.PutTableBucketMaintenanceConfigurationRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      s3TablesErrorBadRequestException,
      s3TablesErrorConflictException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const putTableBucketMetricsConfigurationOperation = () =>
  ({
    name: "PutTableBucketMetricsConfiguration",
    method: "PUT",
    path: "/buckets/:tableBucketARN/metrics",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.PutTableBucketMetricsConfigurationRequest.mapFields(
        FxStruct.pick(["tableBucketARN"]),
      ),
    },
    input: Schemas.PutTableBucketMetricsConfigurationRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      s3TablesErrorBadRequestException,
      s3TablesErrorConflictException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const putTableBucketPolicyOperation = () =>
  ({
    name: "PutTableBucketPolicy",
    method: "PUT",
    path: "/buckets/:tableBucketARN/policy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.PutTableBucketPolicyRequest.mapFields(
        FxStruct.pick(["tableBucketARN"]),
      ),
      payload: Schemas.PutTableBucketPolicyRequest.mapFields(
        FxStruct.pick(["resourcePolicy"]),
      ),
    },
    input: Schemas.PutTableBucketPolicyRequest,
    output: HttpApiSchema.Empty(200),
    errors: [
      s3TablesErrorBadRequestException,
      s3TablesErrorConflictException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const putTableBucketReplicationOperation = () =>
  ({
    name: "PutTableBucketReplication",
    method: "PUT",
    path: "/table-bucket-replication",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas.PutTableBucketReplicationRequest.mapFields(
        FxStruct.pick(["versionToken", "tableBucketARN"]),
      ),
      payload: Schemas.PutTableBucketReplicationRequest.mapFields(
        FxStruct.pick(["configuration"]),
      ),
    },
    input: Schemas.PutTableBucketReplicationRequest,
    output: Schemas.PutTableBucketReplicationResponseContent,
    errors: [
      s3TablesErrorAccessDeniedException,
      s3TablesErrorBadRequestException,
      s3TablesErrorConflictException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const putTableBucketStorageClassOperation = () =>
  ({
    name: "PutTableBucketStorageClass",
    method: "PUT",
    path: "/buckets/:tableBucketARN/storage-class",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.PutTableBucketStorageClassRequest.mapFields(
        FxStruct.pick(["tableBucketARN"]),
      ),
      payload: Schemas.PutTableBucketStorageClassRequest.mapFields(
        FxStruct.pick(["storageClassConfiguration"]),
      ),
    },
    input: Schemas.PutTableBucketStorageClassRequest,
    output: HttpApiSchema.Empty(200),
    errors: [
      s3TablesErrorBadRequestException,
      s3TablesErrorConflictException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const putTableMaintenanceConfigurationOperation = () =>
  ({
    name: "PutTableMaintenanceConfiguration",
    method: "PUT",
    path: "/tables/:tableBucketARN/:namespace/:name/maintenance/:type",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.PutTableMaintenanceConfigurationRequest.mapFields(
        FxStruct.pick(["tableBucketARN", "namespace", "name", "type"]),
      ),
      payload: Schemas.PutTableMaintenanceConfigurationRequest.mapFields(
        FxStruct.pick(["value"]),
      ),
    },
    input: Schemas.PutTableMaintenanceConfigurationRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      s3TablesErrorBadRequestException,
      s3TablesErrorConflictException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const putTablePolicyOperation = () =>
  ({
    name: "PutTablePolicy",
    method: "PUT",
    path: "/tables/:tableBucketARN/:namespace/:name/policy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.PutTablePolicyRequest.mapFields(
        FxStruct.pick(["tableBucketARN", "namespace", "name"]),
      ),
      payload: Schemas.PutTablePolicyRequest.mapFields(
        FxStruct.pick(["resourcePolicy"]),
      ),
    },
    input: Schemas.PutTablePolicyRequest,
    output: HttpApiSchema.Empty(200),
    errors: [
      s3TablesErrorBadRequestException,
      s3TablesErrorConflictException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const putTableRecordExpirationConfigurationOperation = () =>
  ({
    name: "PutTableRecordExpirationConfiguration",
    method: "PUT",
    path: "/table-record-expiration",
    rest: {
      status: 204,
    },
    requestFields: {
      query: Schemas.PutTableRecordExpirationConfigurationRequest.mapFields(
        FxStruct.pick(["tableArn"]),
      ),
      payload: Schemas.PutTableRecordExpirationConfigurationRequest.mapFields(
        FxStruct.pick(["value"]),
      ),
    },
    input: Schemas.PutTableRecordExpirationConfigurationRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      s3TablesErrorBadRequestException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorMethodNotAllowedException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const putTableReplicationOperation = () =>
  ({
    name: "PutTableReplication",
    method: "PUT",
    path: "/table-replication",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas.PutTableReplicationRequest.mapFields(
        FxStruct.pick(["versionToken", "tableArn"]),
      ),
      payload: Schemas.PutTableReplicationRequest.mapFields(
        FxStruct.pick(["configuration"]),
      ),
    },
    input: Schemas.PutTableReplicationRequest,
    output: Schemas.PutTableReplicationResponseContent,
    errors: [
      s3TablesErrorAccessDeniedException,
      s3TablesErrorBadRequestException,
      s3TablesErrorConflictException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const renameTableOperation = () =>
  ({
    name: "RenameTable",
    method: "PUT",
    path: "/tables/:tableBucketARN/:namespace/:name/rename",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.RenameTableRequest.mapFields(
        FxStruct.pick(["tableBucketARN", "namespace", "name"]),
      ),
      payload: Schemas.RenameTableRequest.mapFields(
        FxStruct.pick(["newName", "versionToken", "newNamespaceName"]),
      ),
    },
    input: Schemas.RenameTableRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      s3TablesErrorBadRequestException,
      s3TablesErrorConflictException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tag/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.TagResourceRequest.mapFields(
        FxStruct.pick(["resourceArn"]),
      ),
      payload: Schemas.TagResourceRequest.mapFields(FxStruct.pick(["tags"])),
    },
    input: Schemas.TagResourceRequest,
    output: HttpApiSchema.Empty(200),
    errors: [
      s3TablesErrorBadRequestException,
      s3TablesErrorConflictException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tag/:resourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.UntagResourceRequest.mapFields(
        FxStruct.pick(["resourceArn"]),
      ),
      query: Schemas.UntagResourceRequest.mapFields(FxStruct.pick(["tagKeys"])),
    },
    input: Schemas.UntagResourceRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      s3TablesErrorBadRequestException,
      s3TablesErrorConflictException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const updateTableMetadataLocationOperation = () =>
  ({
    name: "UpdateTableMetadataLocation",
    method: "PUT",
    path: "/tables/:tableBucketARN/:namespace/:name/metadata-location",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.UpdateTableMetadataLocationRequest.mapFields(
        FxStruct.pick(["tableBucketARN", "namespace", "name"]),
      ),
      payload: Schemas.UpdateTableMetadataLocationRequest.mapFields(
        FxStruct.pick(["versionToken", "metadataLocation"]),
      ),
    },
    input: Schemas.UpdateTableMetadataLocationRequest,
    output: Schemas.UpdateTableMetadataLocationResponseContent,
    errors: [
      s3TablesErrorBadRequestException,
      s3TablesErrorConflictException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

/** Creates a namespace. A namespace is a logical grouping of tables within your table bucket, which you can use to organize tables. For more information, see Create a namespace in the Amazon Simple Storage Service User Guide. */
export const makeCreateNamespace = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3TablesService)(createNamespaceOperation()),
  );

/** Creates a new table associated with the given namespace in a table bucket. For more information, see Creating an Amazon S3 table in the Amazon Simple Storage Service User Guide. */
export const makeCreateTable = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3TablesService)(createTableOperation()),
  );

/** Creates a table bucket. For more information, see Creating a table bucket in the Amazon Simple Storage Service User Guide. */
export const makeCreateTableBucket = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3TablesService)(createTableBucketOperation()),
  );

/** Deletes a namespace. For more information, see Delete a namespace in the Amazon Simple Storage Service User Guide. Success means AWS accepted the request. */
export const makeDeleteNamespace = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3TablesService)(deleteNamespaceOperation()),
  );

/** Deletes a table. For more information, see Deleting an Amazon S3 table in the Amazon Simple Storage Service User Guide. Success means AWS accepted the request. */
export const makeDeleteTable = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3TablesService)(deleteTableOperation()),
  );

/** Deletes a table bucket. For more information, see Deleting a table bucket in the Amazon Simple Storage Service User Guide. Success means AWS accepted the request. */
export const makeDeleteTableBucket = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3TablesService)(deleteTableBucketOperation()),
  );

/** Deletes the encryption configuration for a table bucket. Success means AWS accepted the request. */
export const makeDeleteTableBucketEncryption = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3TablesService)(deleteTableBucketEncryptionOperation()),
  );

/** Deletes the metrics configuration for a table bucket. Success means AWS accepted the request. */
export const makeDeleteTableBucketMetricsConfiguration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3TablesService)(
      deleteTableBucketMetricsConfigurationOperation(),
    ),
  );

/** Deletes a table bucket policy. For more information, see Deleting a table bucket policy in the Amazon Simple Storage Service User Guide. Success means AWS accepted the request. */
export const makeDeleteTableBucketPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3TablesService)(deleteTableBucketPolicyOperation()),
  );

/** Deletes the replication configuration for a table bucket. After deletion, new table updates will no longer be replicated to destination buckets, though existing replicated tables will remain in destination buckets. Success means AWS accepted the request. */
export const makeDeleteTableBucketReplication = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3TablesService)(deleteTableBucketReplicationOperation()),
  );

/** Deletes a table policy. For more information, see Deleting a table policy in the Amazon Simple Storage Service User Guide. Success means AWS accepted the request. */
export const makeDeleteTablePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3TablesService)(deleteTablePolicyOperation()),
  );

/** Deletes the replication configuration for a specific table. After deletion, new updates to this table will no longer be replicated to destination tables, though existing replicated copies will remain in destination buckets. Success means AWS accepted the request. */
export const makeDeleteTableReplication = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3TablesService)(deleteTableReplicationOperation()),
  );

/** Gets details about a namespace. For more information, see Table namespaces in the Amazon Simple Storage Service User Guide. */
export const makeGetNamespace = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3TablesService)(getNamespaceOperation()),
  );

/** Gets details about a table. For more information, see S3 Tables in the Amazon Simple Storage Service User Guide. */
export const makeGetTable = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3TablesService)(getTableOperation()),
  );

/** Gets details on a table bucket. For more information, see Viewing details about an Amazon S3 table bucket in the Amazon Simple Storage Service User Guide. */
export const makeGetTableBucket = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3TablesService)(getTableBucketOperation()),
  );

/** Gets the encryption configuration for a table bucket. */
export const makeGetTableBucketEncryption = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3TablesService)(getTableBucketEncryptionOperation()),
  );

/** Gets details about a maintenance configuration for a given table bucket. For more information, see Amazon S3 table bucket maintenance in the Amazon Simple Storage Service User Guide. */
export const makeGetTableBucketMaintenanceConfiguration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3TablesService)(
      getTableBucketMaintenanceConfigurationOperation(),
    ),
  );

/** Gets the metrics configuration for a table bucket. */
export const makeGetTableBucketMetricsConfiguration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3TablesService)(
      getTableBucketMetricsConfigurationOperation(),
    ),
  );

/** Gets details about a table bucket policy. For more information, see Viewing a table bucket policy in the Amazon Simple Storage Service User Guide. */
export const makeGetTableBucketPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3TablesService)(getTableBucketPolicyOperation()),
  );

/** Retrieves the replication configuration for a table bucket.This operation returns the IAM role, versionToken, and replication rules that define how tables in this bucket are replicated to other buckets. */
export const makeGetTableBucketReplication = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3TablesService)(getTableBucketReplicationOperation()),
  );

/** Retrieves the storage class configuration for a specific table. This allows you to view the storage class settings that apply to an individual table, which may differ from the table bucket's default configuration. */
export const makeGetTableBucketStorageClass = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3TablesService)(getTableBucketStorageClassOperation()),
  );

/** Gets the encryption configuration for a table. */
export const makeGetTableEncryption = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3TablesService)(getTableEncryptionOperation()),
  );

/** Gets details about the maintenance configuration of a table. For more information, see S3 Tables maintenance in the Amazon Simple Storage Service User Guide. */
export const makeGetTableMaintenanceConfiguration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3TablesService)(
      getTableMaintenanceConfigurationOperation(),
    ),
  );

/** Gets the status of a maintenance job for a table. For more information, see S3 Tables maintenance in the Amazon Simple Storage Service User Guide. */
export const makeGetTableMaintenanceJobStatus = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3TablesService)(getTableMaintenanceJobStatusOperation()),
  );

/** Gets the location of the table metadata. */
export const makeGetTableMetadataLocation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3TablesService)(getTableMetadataLocationOperation()),
  );

/** Gets details about a table policy. For more information, see Viewing a table policy in the Amazon Simple Storage Service User Guide. */
export const makeGetTablePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3TablesService)(getTablePolicyOperation()),
  );

/** Retrieves the expiration configuration settings for records in a table, and the status of the configuration. If the status of the configuration is enabled, records expire and are automatically removed from the table after the specified number of days. */
export const makeGetTableRecordExpirationConfiguration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3TablesService)(
      getTableRecordExpirationConfigurationOperation(),
    ),
  );

/** Retrieves the status, metrics, and details of the latest record expiration job for a table. This includes when the job ran, and whether it succeeded or failed. If the job ran successfully, this also includes statistics about the records that were removed. */
export const makeGetTableRecordExpirationJobStatus = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3TablesService)(
      getTableRecordExpirationJobStatusOperation(),
    ),
  );

/** Retrieves the replication configuration for a specific table. */
export const makeGetTableReplication = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3TablesService)(getTableReplicationOperation()),
  );

/** Retrieves the replication status for a table, including the status of replication to each destination. This operation provides visibility into replication health and progress. */
export const makeGetTableReplicationStatus = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3TablesService)(getTableReplicationStatusOperation()),
  );

/** Retrieves the storage class configuration for a specific table. This allows you to view the storage class settings that apply to an individual table, which may differ from the table bucket's default configuration. */
export const makeGetTableStorageClass = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3TablesService)(getTableStorageClassOperation()),
  );

/** Lists the namespaces within a table bucket. For more information, see Table namespaces in the Amazon Simple Storage Service User Guide. This call returns one page. Use listNamespacesPages to read subsequent pages. */
export const makeListNamespaces = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3TablesService)(listNamespacesOperation()),
  );

/** Lists table buckets for your account. For more information, see S3 Table buckets in the Amazon Simple Storage Service User Guide. This call returns one page. Use listTableBucketsPages to read subsequent pages. */
export const makeListTableBuckets = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3TablesService)(listTableBucketsOperation()),
  );

/** List tables in the given table bucket. For more information, see S3 Tables in the Amazon Simple Storage Service User Guide. This call returns one page. Use listTablesPages to read subsequent pages. */
export const makeListTables = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3TablesService)(listTablesOperation()),
  );

/** Lists all of the tags applied to a specified Amazon S3 Tables resource. Each tag is a label consisting of a key and value pair. Tags can help you organize, track costs for, and control access to resources. */
export const makeListTagsForResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3TablesService)(listTagsForResourceOperation()),
  );

/** Sets the encryption configuration for a table bucket. Success means AWS accepted the request. */
export const makePutTableBucketEncryption = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3TablesService)(putTableBucketEncryptionOperation()),
  );

/** Creates a new maintenance configuration or replaces an existing maintenance configuration for a table bucket. For more information, see Amazon S3 table bucket maintenance in the Amazon Simple Storage Service User Guide. Success means AWS accepted the request. */
export const makePutTableBucketMaintenanceConfiguration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3TablesService)(
      putTableBucketMaintenanceConfigurationOperation(),
    ),
  );

/** Sets the metrics configuration for a table bucket. Success means AWS accepted the request. */
export const makePutTableBucketMetricsConfiguration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3TablesService)(
      putTableBucketMetricsConfigurationOperation(),
    ),
  );

/** Creates a new table bucket policy or replaces an existing table bucket policy for a table bucket. For more information, see Adding a table bucket policy in the Amazon Simple Storage Service User Guide. Success means AWS accepted the request. */
export const makePutTableBucketPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3TablesService)(putTableBucketPolicyOperation()),
  );

/** Creates or updates the replication configuration for a table bucket. This operation defines how tables in the source bucket are replicated to destination buckets. Replication helps ensure data availability and disaster recovery across regions or accounts. */
export const makePutTableBucketReplication = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3TablesService)(putTableBucketReplicationOperation()),
  );

/** Sets or updates the storage class configuration for a table bucket. This configuration serves as the default storage class for all new tables created in the bucket, allowing you to optimize storage costs at the bucket level. Success means AWS accepted the request. */
export const makePutTableBucketStorageClass = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3TablesService)(putTableBucketStorageClassOperation()),
  );

/** Creates a new maintenance configuration or replaces an existing maintenance configuration for a table. For more information, see S3 Tables maintenance in the Amazon Simple Storage Service User Guide. Success means AWS accepted the request. */
export const makePutTableMaintenanceConfiguration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3TablesService)(
      putTableMaintenanceConfigurationOperation(),
    ),
  );

/** Creates a new table policy or replaces an existing table policy for a table. For more information, see Adding a table policy in the Amazon Simple Storage Service User Guide. Success means AWS accepted the request. */
export const makePutTablePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3TablesService)(putTablePolicyOperation()),
  );

/** Creates or updates the expiration configuration settings for records in a table, including the status of the configuration. If you enable record expiration for a table, records expire and are automatically removed from the table after the number of days that you specify. Success means AWS accepted the request. */
export const makePutTableRecordExpirationConfiguration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3TablesService)(
      putTableRecordExpirationConfigurationOperation(),
    ),
  );

/** Creates or updates the replication configuration for a specific table. This operation allows you to define table-level replication independently of bucket-level replication, providing granular control over which tables are replicated and where. */
export const makePutTableReplication = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3TablesService)(putTableReplicationOperation()),
  );

/** Renames a table or a namespace. For more information, see S3 Tables in the Amazon Simple Storage Service User Guide. Success means AWS accepted the request. */
export const makeRenameTable = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3TablesService)(renameTableOperation()),
  );

/** Applies one or more user-defined tags to an Amazon S3 Tables resource or updates existing tags. Each tag is a label consisting of a key and value pair. Tags can help you organize, track costs for, and control access to your resources. You can add up to 50 tags for each S3 resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3TablesService)(tagResourceOperation()),
  );

/** Removes the specified user-defined tags from an Amazon S3 Tables resource. You can pass one or more tag keys. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3TablesService)(untagResourceOperation()),
  );

/** Updates the metadata location for a table. The metadata location of a table must be an S3 URI that begins with the table's warehouse location. The metadata location for an Apache Iceberg table must end with .metadata.json, or if the metadata file is Gzip-compressed, .metadata.json.gz. */
export const makeUpdateTableMetadataLocation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3TablesService)(updateTableMetadataLocationOperation()),
  );

/** The makeS3TablesClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeS3TablesClient = /* @__PURE__ */ FxEffect.map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(s3TablesService);
    const bindOperationPages = aws.bindOperationPages(s3TablesService);
    const listNamespacesOperationDefinition = listNamespacesOperation();
    const listTableBucketsOperationDefinition = listTableBucketsOperation();
    const listTablesOperationDefinition = listTablesOperation();
    return {
      /** Creates a namespace. A namespace is a logical grouping of tables within your table bucket, which you can use to organize tables. For more information, see Create a namespace in the Amazon Simple Storage Service User Guide. */
      createNamespace: bindOperation(createNamespaceOperation()),
      /** Creates a new table associated with the given namespace in a table bucket. For more information, see Creating an Amazon S3 table in the Amazon Simple Storage Service User Guide. */
      createTable: bindOperation(createTableOperation()),
      /** Creates a table bucket. For more information, see Creating a table bucket in the Amazon Simple Storage Service User Guide. */
      createTableBucket: bindOperation(createTableBucketOperation()),
      /** Deletes a namespace. For more information, see Delete a namespace in the Amazon Simple Storage Service User Guide. Success means AWS accepted the request. */
      deleteNamespace: bindOperation(deleteNamespaceOperation()),
      /** Deletes a table. For more information, see Deleting an Amazon S3 table in the Amazon Simple Storage Service User Guide. Success means AWS accepted the request. */
      deleteTable: bindOperation(deleteTableOperation()),
      /** Deletes a table bucket. For more information, see Deleting a table bucket in the Amazon Simple Storage Service User Guide. Success means AWS accepted the request. */
      deleteTableBucket: bindOperation(deleteTableBucketOperation()),
      /** Deletes the encryption configuration for a table bucket. Success means AWS accepted the request. */
      deleteTableBucketEncryption: bindOperation(
        deleteTableBucketEncryptionOperation(),
      ),
      /** Deletes the metrics configuration for a table bucket. Success means AWS accepted the request. */
      deleteTableBucketMetricsConfiguration: bindOperation(
        deleteTableBucketMetricsConfigurationOperation(),
      ),
      /** Deletes a table bucket policy. For more information, see Deleting a table bucket policy in the Amazon Simple Storage Service User Guide. Success means AWS accepted the request. */
      deleteTableBucketPolicy: bindOperation(
        deleteTableBucketPolicyOperation(),
      ),
      /** Deletes the replication configuration for a table bucket. After deletion, new table updates will no longer be replicated to destination buckets, though existing replicated tables will remain in destination buckets. Success means AWS accepted the request. */
      deleteTableBucketReplication: bindOperation(
        deleteTableBucketReplicationOperation(),
      ),
      /** Deletes a table policy. For more information, see Deleting a table policy in the Amazon Simple Storage Service User Guide. Success means AWS accepted the request. */
      deleteTablePolicy: bindOperation(deleteTablePolicyOperation()),
      /** Deletes the replication configuration for a specific table. After deletion, new updates to this table will no longer be replicated to destination tables, though existing replicated copies will remain in destination buckets. Success means AWS accepted the request. */
      deleteTableReplication: bindOperation(deleteTableReplicationOperation()),
      /** Gets details about a namespace. For more information, see Table namespaces in the Amazon Simple Storage Service User Guide. */
      getNamespace: bindOperation(getNamespaceOperation()),
      /** Gets details about a table. For more information, see S3 Tables in the Amazon Simple Storage Service User Guide. */
      getTable: bindOperation(getTableOperation()),
      /** Gets details on a table bucket. For more information, see Viewing details about an Amazon S3 table bucket in the Amazon Simple Storage Service User Guide. */
      getTableBucket: bindOperation(getTableBucketOperation()),
      /** Gets the encryption configuration for a table bucket. */
      getTableBucketEncryption: bindOperation(
        getTableBucketEncryptionOperation(),
      ),
      /** Gets details about a maintenance configuration for a given table bucket. For more information, see Amazon S3 table bucket maintenance in the Amazon Simple Storage Service User Guide. */
      getTableBucketMaintenanceConfiguration: bindOperation(
        getTableBucketMaintenanceConfigurationOperation(),
      ),
      /** Gets the metrics configuration for a table bucket. */
      getTableBucketMetricsConfiguration: bindOperation(
        getTableBucketMetricsConfigurationOperation(),
      ),
      /** Gets details about a table bucket policy. For more information, see Viewing a table bucket policy in the Amazon Simple Storage Service User Guide. */
      getTableBucketPolicy: bindOperation(getTableBucketPolicyOperation()),
      /** Retrieves the replication configuration for a table bucket.This operation returns the IAM role, versionToken, and replication rules that define how tables in this bucket are replicated to other buckets. */
      getTableBucketReplication: bindOperation(
        getTableBucketReplicationOperation(),
      ),
      /** Retrieves the storage class configuration for a specific table. This allows you to view the storage class settings that apply to an individual table, which may differ from the table bucket's default configuration. */
      getTableBucketStorageClass: bindOperation(
        getTableBucketStorageClassOperation(),
      ),
      /** Gets the encryption configuration for a table. */
      getTableEncryption: bindOperation(getTableEncryptionOperation()),
      /** Gets details about the maintenance configuration of a table. For more information, see S3 Tables maintenance in the Amazon Simple Storage Service User Guide. */
      getTableMaintenanceConfiguration: bindOperation(
        getTableMaintenanceConfigurationOperation(),
      ),
      /** Gets the status of a maintenance job for a table. For more information, see S3 Tables maintenance in the Amazon Simple Storage Service User Guide. */
      getTableMaintenanceJobStatus: bindOperation(
        getTableMaintenanceJobStatusOperation(),
      ),
      /** Gets the location of the table metadata. */
      getTableMetadataLocation: bindOperation(
        getTableMetadataLocationOperation(),
      ),
      /** Gets details about a table policy. For more information, see Viewing a table policy in the Amazon Simple Storage Service User Guide. */
      getTablePolicy: bindOperation(getTablePolicyOperation()),
      /** Retrieves the expiration configuration settings for records in a table, and the status of the configuration. If the status of the configuration is enabled, records expire and are automatically removed from the table after the specified number of days. */
      getTableRecordExpirationConfiguration: bindOperation(
        getTableRecordExpirationConfigurationOperation(),
      ),
      /** Retrieves the status, metrics, and details of the latest record expiration job for a table. This includes when the job ran, and whether it succeeded or failed. If the job ran successfully, this also includes statistics about the records that were removed. */
      getTableRecordExpirationJobStatus: bindOperation(
        getTableRecordExpirationJobStatusOperation(),
      ),
      /** Retrieves the replication configuration for a specific table. */
      getTableReplication: bindOperation(getTableReplicationOperation()),
      /** Retrieves the replication status for a table, including the status of replication to each destination. This operation provides visibility into replication health and progress. */
      getTableReplicationStatus: bindOperation(
        getTableReplicationStatusOperation(),
      ),
      /** Retrieves the storage class configuration for a specific table. This allows you to view the storage class settings that apply to an individual table, which may differ from the table bucket's default configuration. */
      getTableStorageClass: bindOperation(getTableStorageClassOperation()),
      /** Lists the namespaces within a table bucket. For more information, see Table namespaces in the Amazon Simple Storage Service User Guide. This call returns one page. Use listNamespacesPages to read subsequent pages. */
      listNamespaces: bindOperation(listNamespacesOperationDefinition),
      /** Lists table buckets for your account. For more information, see S3 Table buckets in the Amazon Simple Storage Service User Guide. This call returns one page. Use listTableBucketsPages to read subsequent pages. */
      listTableBuckets: bindOperation(listTableBucketsOperationDefinition),
      /** List tables in the given table bucket. For more information, see S3 Tables in the Amazon Simple Storage Service User Guide. This call returns one page. Use listTablesPages to read subsequent pages. */
      listTables: bindOperation(listTablesOperationDefinition),
      /** Lists all of the tags applied to a specified Amazon S3 Tables resource. Each tag is a label consisting of a key and value pair. Tags can help you organize, track costs for, and control access to resources. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Sets the encryption configuration for a table bucket. Success means AWS accepted the request. */
      putTableBucketEncryption: bindOperation(
        putTableBucketEncryptionOperation(),
      ),
      /** Creates a new maintenance configuration or replaces an existing maintenance configuration for a table bucket. For more information, see Amazon S3 table bucket maintenance in the Amazon Simple Storage Service User Guide. Success means AWS accepted the request. */
      putTableBucketMaintenanceConfiguration: bindOperation(
        putTableBucketMaintenanceConfigurationOperation(),
      ),
      /** Sets the metrics configuration for a table bucket. Success means AWS accepted the request. */
      putTableBucketMetricsConfiguration: bindOperation(
        putTableBucketMetricsConfigurationOperation(),
      ),
      /** Creates a new table bucket policy or replaces an existing table bucket policy for a table bucket. For more information, see Adding a table bucket policy in the Amazon Simple Storage Service User Guide. Success means AWS accepted the request. */
      putTableBucketPolicy: bindOperation(putTableBucketPolicyOperation()),
      /** Creates or updates the replication configuration for a table bucket. This operation defines how tables in the source bucket are replicated to destination buckets. Replication helps ensure data availability and disaster recovery across regions or accounts. */
      putTableBucketReplication: bindOperation(
        putTableBucketReplicationOperation(),
      ),
      /** Sets or updates the storage class configuration for a table bucket. This configuration serves as the default storage class for all new tables created in the bucket, allowing you to optimize storage costs at the bucket level. Success means AWS accepted the request. */
      putTableBucketStorageClass: bindOperation(
        putTableBucketStorageClassOperation(),
      ),
      /** Creates a new maintenance configuration or replaces an existing maintenance configuration for a table. For more information, see S3 Tables maintenance in the Amazon Simple Storage Service User Guide. Success means AWS accepted the request. */
      putTableMaintenanceConfiguration: bindOperation(
        putTableMaintenanceConfigurationOperation(),
      ),
      /** Creates a new table policy or replaces an existing table policy for a table. For more information, see Adding a table policy in the Amazon Simple Storage Service User Guide. Success means AWS accepted the request. */
      putTablePolicy: bindOperation(putTablePolicyOperation()),
      /** Creates or updates the expiration configuration settings for records in a table, including the status of the configuration. If you enable record expiration for a table, records expire and are automatically removed from the table after the number of days that you specify. Success means AWS accepted the request. */
      putTableRecordExpirationConfiguration: bindOperation(
        putTableRecordExpirationConfigurationOperation(),
      ),
      /** Creates or updates the replication configuration for a specific table. This operation allows you to define table-level replication independently of bucket-level replication, providing granular control over which tables are replicated and where. */
      putTableReplication: bindOperation(putTableReplicationOperation()),
      /** Renames a table or a namespace. For more information, see S3 Tables in the Amazon Simple Storage Service User Guide. Success means AWS accepted the request. */
      renameTable: bindOperation(renameTableOperation()),
      /** Applies one or more user-defined tags to an Amazon S3 Tables resource or updates existing tags. Each tag is a label consisting of a key and value pair. Tags can help you organize, track costs for, and control access to your resources. You can add up to 50 tags for each S3 resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes the specified user-defined tags from an Amazon S3 Tables resource. You can pass one or more tag keys. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the metadata location for a table. The metadata location of a table must be an S3 URI that begins with the table's warehouse location. The metadata location for an Apache Iceberg table must end with .metadata.json, or if the metadata file is Gzip-compressed, .metadata.json.gz. */
      updateTableMetadataLocation: bindOperation(
        updateTableMetadataLocationOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listNamespacesPages: bindOperationPages(
        listNamespacesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTableBucketsPages: bindOperationPages(
        listTableBucketsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTablesPages: bindOperationPages(listTablesOperationDefinition),
    };
  },
);
