import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsHttpBlobRequest } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import { encodeKeys } from "effect/Schema";
import { pick } from "effect/Struct";
import {
  AccessDeniedException,
  BadRequestException,
  CompleteTableMigrationRequest,
  ConflictException,
  CreateNamespaceRequest,
  CreateNamespaceResponseContent,
  CreateTableBucketRequest,
  CreateTableBucketResponseContent,
  CreateTableRequest,
  CreateTableResponseContent,
  DeleteNamespaceRequest,
  DeleteStorageLensConfigurationRequest,
  DeleteTableBucketEncryptionRequest,
  DeleteTableBucketMetricsConfigurationRequest,
  DeleteTableBucketPolicyRequest,
  DeleteTableBucketReplicationRequest,
  DeleteTableBucketRequest,
  DeleteTablePolicyRequest,
  DeleteTableReplicationRequest,
  DeleteTableRequest,
  DisassociateTableReplicationRequest,
  ForbiddenException,
  GetChannelRequest,
  GetChannelResponseContent,
  GetNamespaceRequest,
  GetNamespaceResponseContent,
  GetStorageLensConfigurationRequest,
  GetStorageLensConfigurationResponseContent,
  GetTableBucketEncryptionRequest,
  GetTableBucketEncryptionResponseContent,
  GetTableBucketLoggingRequest,
  GetTableBucketLoggingResponseContent,
  GetTableBucketMaintenanceConfigurationRequest,
  GetTableBucketMaintenanceConfigurationResponseContent,
  GetTableBucketMetricsConfigurationRequest,
  GetTableBucketMetricsConfigurationResponseContent,
  GetTableBucketPolicyRequest,
  GetTableBucketPolicyResponseContent,
  GetTableBucketReplicationRequest,
  GetTableBucketReplicationResponseContent,
  GetTableBucketRequest,
  GetTableBucketResponseContent,
  GetTableBucketStorageClassRequest,
  GetTableBucketStorageClassResponseContent,
  GetTableEncryptionRequest,
  GetTableEncryptionResponseContent,
  GetTableMaintenanceConfigurationRequest,
  GetTableMaintenanceConfigurationResponseContent,
  GetTableMaintenanceJobStatusRequest,
  GetTableMaintenanceJobStatusResponseContent,
  GetTableMetadataLocationRequest,
  GetTableMetadataLocationResponseContent,
  GetTableMigrationRequest,
  GetTableMigrationResponseContent,
  GetTablePolicyRequest,
  GetTablePolicyResponseContent,
  GetTableRecordExpirationConfigurationRequest,
  GetTableRecordExpirationConfigurationResponseContent,
  GetTableRecordExpirationJobStatusRequest,
  GetTableRecordExpirationJobStatusResponseContent,
  GetTableReplicationRequest,
  GetTableReplicationResponseContent,
  GetTableReplicationStatusRequest,
  GetTableReplicationStatusResponseContent,
  GetTableRequest,
  GetTableResponseContent,
  GetTableStorageClassRequest,
  GetTableStorageClassResponseContent,
  InternalServerErrorException,
  ListNamespacesRequest,
  ListNamespacesResponseContent,
  ListStorageLensConfigurationsRequest,
  ListStorageLensConfigurationsResponseContent,
  ListTableBucketsRequest,
  ListTableBucketsResponseContent,
  ListTableMigrationsRequest,
  ListTableMigrationsResponseContent,
  ListTablesRequest,
  ListTablesResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  MethodNotAllowedException,
  NotFoundException,
  PutRowsRequest,
  PutRowsResponseContent,
  PutStorageLensConfigurationRequest,
  PutStorageLensConfigurationResponseContent,
  PutTableBucketEncryptionRequest,
  PutTableBucketLoggingRequest,
  PutTableBucketMaintenanceConfigurationRequest,
  PutTableBucketMetricsConfigurationRequest,
  PutTableBucketPolicyRequest,
  PutTableBucketReplicationRequest,
  PutTableBucketReplicationResponseContent,
  PutTableBucketStorageClassRequest,
  PutTableMaintenanceConfigurationRequest,
  PutTablePolicyRequest,
  PutTableRecordExpirationConfigurationRequest,
  PutTableReplicationRequest,
  PutTableReplicationResponseContent,
  RenameTableRequest,
  ServiceUnavailableException,
  StartTableMigrationRequest,
  StartTableMigrationResponseContent,
  SyncTableMigrationRequest,
  SyncTableMigrationResponseContent,
  TagResourceRequest,
  TooManyRequestsException,
  UntagResourceRequest,
  UpdateTableMetadataLocationRequest,
  UpdateTableMetadataLocationResponseContent,
  UpdateTableMigrationRequest,
  UpdateTableMigrationResponseContent,
} from "./schemas.js";

export const s3TablesService: AwsServiceDefinition = {
  service: "com.amazonaws.s3tables#S3TableBuckets",
  version: "2018-05-10",
  protocol: "restJson1",
  signingName: "s3tables",
  routes: [
    {
      operations: [
        "CompleteTableMigration",
        "CreateNamespace",
        "CreateTable",
        "CreateTableBucket",
        "DeleteNamespace",
        "DeleteStorageLensConfiguration",
        "DeleteTable",
        "DeleteTableBucket",
        "DeleteTableBucketEncryption",
        "DeleteTableBucketMetricsConfiguration",
        "DeleteTableBucketPolicy",
        "DeleteTableBucketReplication",
        "DeleteTablePolicy",
        "DeleteTableReplication",
        "DisassociateTableReplication",
        "GetNamespace",
        "GetStorageLensConfiguration",
        "GetTable",
        "GetTableBucket",
        "GetTableBucketEncryption",
        "GetTableBucketLogging",
        "GetTableBucketMaintenanceConfiguration",
        "GetTableBucketMetricsConfiguration",
        "GetTableBucketPolicy",
        "GetTableBucketReplication",
        "GetTableBucketStorageClass",
        "GetTableEncryption",
        "GetTableMaintenanceConfiguration",
        "GetTableMaintenanceJobStatus",
        "GetTableMetadataLocation",
        "GetTableMigration",
        "GetTablePolicy",
        "GetTableRecordExpirationConfiguration",
        "GetTableRecordExpirationJobStatus",
        "GetTableReplication",
        "GetTableReplicationStatus",
        "GetTableStorageClass",
        "ListNamespaces",
        "ListStorageLensConfigurations",
        "ListTableBuckets",
        "ListTableMigrations",
        "ListTables",
        "ListTagsForResource",
        "PutStorageLensConfiguration",
        "PutTableBucketEncryption",
        "PutTableBucketLogging",
        "PutTableBucketMaintenanceConfiguration",
        "PutTableBucketMetricsConfiguration",
        "PutTableBucketPolicy",
        "PutTableBucketReplication",
        "PutTableBucketStorageClass",
        "PutTableMaintenanceConfiguration",
        "PutTablePolicy",
        "PutTableRecordExpirationConfiguration",
        "PutTableReplication",
        "RenameTable",
        "StartTableMigration",
        "SyncTableMigration",
        "TagResource",
        "UntagResource",
        "UpdateTableMetadataLocation",
        "UpdateTableMigration",
      ],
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
    },
    {
      operations: ["GetChannel", "PutRows"],
      routes: {
        _tag: "ArnAccount",
        member: "tableARN",
        service: "s3tables",
        routes: {
          standard: [
            {
              locations: ["aws", "aws-us-gov"],
              url: "https://{account}.putrows.s3tables-data.{region}.api.aws",
            },
            {
              locations: ["aws-cn"],
              url: "https://{account}.putrows.s3tables-data.{region}.api.amazonwebservices.com.cn",
            },
            {
              locations: ["aws-iso"],
              url: "https://{account}.putrows.s3tables-data.{region}.api.aws.ic.gov",
            },
            {
              locations: ["aws-iso-b"],
              url: "https://{account}.putrows.s3tables-data.{region}.api.aws.scloud",
            },
            {
              locations: ["aws-iso-f"],
              url: "https://{account}.putrows.s3tables-data.{region}.api.aws.hci.ic.gov",
            },
            {
              locations: ["aws-eusc"],
              url: "https://{account}.putrows.s3tables-data.{region}.api.amazonwebservices.eu",
            },
          ],
          fips: [
            {
              locations: ["aws", "aws-us-gov"],
              url: "https://{account}.putrows.s3tables-data-fips.{region}.api.aws",
            },
            {
              locations: ["aws-cn"],
              url: "https://{account}.putrows.s3tables-data-fips.{region}.api.amazonwebservices.com.cn",
            },
            {
              locations: ["aws-iso"],
              url: "https://{account}.putrows.s3tables-data-fips.{region}.api.aws.ic.gov",
            },
            {
              locations: ["aws-iso-b"],
              url: "https://{account}.putrows.s3tables-data-fips.{region}.api.aws.scloud",
            },
            {
              locations: ["aws-iso-f"],
              url: "https://{account}.putrows.s3tables-data-fips.{region}.api.aws.hci.ic.gov",
            },
            {
              locations: ["aws-eusc"],
              url: "https://{account}.putrows.s3tables-data-fips.{region}.api.amazonwebservices.eu",
            },
          ],
          dualStack: [
            {
              locations: ["aws", "aws-us-gov"],
              url: "https://{account}.putrows.s3tables-data.{region}.api.aws",
            },
            {
              locations: ["aws-cn"],
              url: "https://{account}.putrows.s3tables-data.{region}.api.amazonwebservices.com.cn",
            },
            {
              locations: ["aws-iso"],
              url: "https://{account}.putrows.s3tables-data.{region}.api.aws.ic.gov",
            },
            {
              locations: ["aws-iso-b"],
              url: "https://{account}.putrows.s3tables-data.{region}.api.aws.scloud",
            },
            {
              locations: ["aws-iso-f"],
              url: "https://{account}.putrows.s3tables-data.{region}.api.aws.hci.ic.gov",
            },
            {
              locations: ["aws-eusc"],
              url: "https://{account}.putrows.s3tables-data.{region}.api.amazonwebservices.eu",
            },
          ],
          fipsDualStack: [
            {
              locations: ["aws", "aws-us-gov"],
              url: "https://{account}.putrows.s3tables-data-fips.{region}.api.aws",
            },
            {
              locations: ["aws-cn"],
              url: "https://{account}.putrows.s3tables-data-fips.{region}.api.amazonwebservices.com.cn",
            },
            {
              locations: ["aws-iso"],
              url: "https://{account}.putrows.s3tables-data-fips.{region}.api.aws.ic.gov",
            },
            {
              locations: ["aws-iso-b"],
              url: "https://{account}.putrows.s3tables-data-fips.{region}.api.aws.scloud",
            },
            {
              locations: ["aws-iso-f"],
              url: "https://{account}.putrows.s3tables-data-fips.{region}.api.aws.hci.ic.gov",
            },
            {
              locations: ["aws-eusc"],
              url: "https://{account}.putrows.s3tables-data-fips.{region}.api.amazonwebservices.eu",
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
        customPrefix: "putrows.",
        prefixedCustom: {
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
              hostPrefix: "{account}.",
            },
          ],
          customFips: [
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
              hostPrefix: "{account}.",
            },
          ],
          customDualStack: [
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
              hostPrefix: "{account}.",
            },
          ],
          customFipsDualStack: [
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
              hostPrefix: "{account}.",
            },
          ],
        },
      },
    },
  ],
};

const s3TablesErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const s3TablesErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: BadRequestException,
};

const s3TablesErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const s3TablesErrorForbiddenException = {
  name: "ForbiddenException",
  retryable: null,
  schema: ForbiddenException,
};

const s3TablesErrorInternalServerErrorException = {
  name: "InternalServerErrorException",
  retryable: null,
  schema: InternalServerErrorException,
};

const s3TablesErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: NotFoundException,
};

const s3TablesErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: null,
  schema: TooManyRequestsException,
};

const s3TablesErrorMethodNotAllowedException = {
  name: "MethodNotAllowedException",
  retryable: null,
  schema: MethodNotAllowedException,
};

const s3TablesErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: {},
  schema: ServiceUnavailableException,
};

const completeTableMigrationOperation = () =>
  ({
    name: "CompleteTableMigration",
    method: "POST",
    path: "/complete-table-migration",
    rest: {
      status: 204,
    },
    requestFields: {
      query: CompleteTableMigrationRequest.mapFields(pick(["tableARN"])),
    },
    input: CompleteTableMigrationRequest,
    output: Empty(204),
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

const createNamespaceOperation = () =>
  ({
    name: "CreateNamespace",
    method: "PUT",
    path: "/namespaces/:tableBucketARN",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateNamespaceRequest.mapFields(pick(["tableBucketARN"])),
      payload: CreateNamespaceRequest.mapFields(pick(["namespace"])),
    },
    input: CreateNamespaceRequest,
    output: CreateNamespaceResponseContent,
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
      params: CreateTableRequest.mapFields(
        pick(["tableBucketARN", "namespace"]),
      ),
      payload: CreateTableRequest.mapFields(
        pick([
          "metadata",
          "name",
          "format",
          "encryptionConfiguration",
          "storageClassConfiguration",
          "tags",
        ]),
      ),
    },
    input: CreateTableRequest,
    output: CreateTableResponseContent,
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
      payload: CreateTableBucketRequest.mapFields(
        pick([
          "name",
          "encryptionConfiguration",
          "storageClassConfiguration",
          "tags",
        ]),
      ),
    },
    input: CreateTableBucketRequest,
    output: CreateTableBucketResponseContent,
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
      params: DeleteNamespaceRequest.mapFields(
        pick(["tableBucketARN", "namespace"]),
      ),
    },
    input: DeleteNamespaceRequest,
    output: Empty(204),
    errors: [
      s3TablesErrorBadRequestException,
      s3TablesErrorConflictException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const deleteStorageLensConfigurationOperation = () =>
  ({
    name: "DeleteStorageLensConfiguration",
    method: "DELETE",
    path: "/storagelens/:storageLensId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteStorageLensConfigurationRequest.mapFields(
        pick(["storageLensId"]),
      ),
    },
    input: DeleteStorageLensConfigurationRequest,
    output: Empty(200),
    errors: [
      s3TablesErrorAccessDeniedException,
      s3TablesErrorBadRequestException,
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
      params: DeleteTableRequest.mapFields(
        pick(["tableBucketARN", "namespace", "name"]),
      ),
      query: DeleteTableRequest.mapFields(pick(["versionToken"])),
    },
    input: DeleteTableRequest,
    output: Empty(204),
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
      params: DeleteTableBucketRequest.mapFields(pick(["tableBucketARN"])),
    },
    input: DeleteTableBucketRequest,
    output: Empty(204),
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
      params: DeleteTableBucketEncryptionRequest.mapFields(
        pick(["tableBucketARN"]),
      ),
    },
    input: DeleteTableBucketEncryptionRequest,
    output: Empty(204),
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
      params: DeleteTableBucketMetricsConfigurationRequest.mapFields(
        pick(["tableBucketARN"]),
      ),
    },
    input: DeleteTableBucketMetricsConfigurationRequest,
    output: Empty(204),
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
      params: DeleteTableBucketPolicyRequest.mapFields(
        pick(["tableBucketARN"]),
      ),
    },
    input: DeleteTableBucketPolicyRequest,
    output: Empty(204),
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
      query: DeleteTableBucketReplicationRequest.mapFields(
        pick(["versionToken", "tableBucketARN"]),
      ),
    },
    input: DeleteTableBucketReplicationRequest,
    output: Empty(204),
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
      params: DeleteTablePolicyRequest.mapFields(
        pick(["tableBucketARN", "namespace", "name"]),
      ),
    },
    input: DeleteTablePolicyRequest,
    output: Empty(204),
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
      query: DeleteTableReplicationRequest.mapFields(
        pick(["versionToken", "tableArn"]),
      ),
    },
    input: DeleteTableReplicationRequest,
    output: Empty(204),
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

const disassociateTableReplicationOperation = () =>
  ({
    name: "DisassociateTableReplication",
    method: "PUT",
    path: "/table-replication/disassociate",
    rest: {
      status: 200,
    },
    requestFields: {
      query: DisassociateTableReplicationRequest.mapFields(pick(["tableArn"])),
    },
    input: DisassociateTableReplicationRequest,
    output: Empty(200),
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

const getChannelOperation = () =>
  ({
    name: "GetChannel",
    method: "GET",
    path: "/tables/channel",
    rest: {
      status: 200,
    },
    requestFields: {
      query: GetChannelRequest.mapFields(pick(["channelId", "tableARN"])).pipe(
        encodeKeys({
          tableARN: "tableArn",
        }),
      ),
    },
    input: GetChannelRequest,
    output: GetChannelResponseContent,
    errors: [
      s3TablesErrorAccessDeniedException,
      s3TablesErrorBadRequestException,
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
      params: GetNamespaceRequest.mapFields(
        pick(["tableBucketARN", "namespace"]),
      ),
    },
    input: GetNamespaceRequest,
    output: GetNamespaceResponseContent,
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

const getStorageLensConfigurationOperation = () =>
  ({
    name: "GetStorageLensConfiguration",
    method: "GET",
    path: "/storagelens/:storageLensId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetStorageLensConfigurationRequest.mapFields(
        pick(["storageLensId"]),
      ),
    },
    input: GetStorageLensConfigurationRequest,
    output: GetStorageLensConfigurationResponseContent,
    errors: [
      s3TablesErrorAccessDeniedException,
      s3TablesErrorBadRequestException,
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
      query: GetTableRequest.mapFields(
        pick(["tableBucketARN", "namespace", "name", "tableArn"]),
      ),
    },
    input: GetTableRequest,
    output: GetTableResponseContent,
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
      params: GetTableBucketRequest.mapFields(pick(["tableBucketARN"])),
    },
    input: GetTableBucketRequest,
    output: GetTableBucketResponseContent,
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
      params: GetTableBucketEncryptionRequest.mapFields(
        pick(["tableBucketARN"]),
      ),
    },
    input: GetTableBucketEncryptionRequest,
    output: GetTableBucketEncryptionResponseContent,
    errors: [
      s3TablesErrorAccessDeniedException,
      s3TablesErrorBadRequestException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const getTableBucketLoggingOperation = () =>
  ({
    name: "GetTableBucketLogging",
    method: "GET",
    path: "/buckets/:tableBucketARN/logging",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetTableBucketLoggingRequest.mapFields(pick(["tableBucketARN"])),
    },
    input: GetTableBucketLoggingRequest,
    output: GetTableBucketLoggingResponseContent,
    errors: [
      s3TablesErrorBadRequestException,
      s3TablesErrorConflictException,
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
      params: GetTableBucketMaintenanceConfigurationRequest.mapFields(
        pick(["tableBucketARN"]),
      ),
    },
    input: GetTableBucketMaintenanceConfigurationRequest,
    output: GetTableBucketMaintenanceConfigurationResponseContent,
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
      params: GetTableBucketMetricsConfigurationRequest.mapFields(
        pick(["tableBucketARN"]),
      ),
    },
    input: GetTableBucketMetricsConfigurationRequest,
    output: GetTableBucketMetricsConfigurationResponseContent,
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
      params: GetTableBucketPolicyRequest.mapFields(pick(["tableBucketARN"])),
    },
    input: GetTableBucketPolicyRequest,
    output: GetTableBucketPolicyResponseContent,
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
      query: GetTableBucketReplicationRequest.mapFields(
        pick(["tableBucketARN"]),
      ),
    },
    input: GetTableBucketReplicationRequest,
    output: GetTableBucketReplicationResponseContent,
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
      params: GetTableBucketStorageClassRequest.mapFields(
        pick(["tableBucketARN"]),
      ),
    },
    input: GetTableBucketStorageClassRequest,
    output: GetTableBucketStorageClassResponseContent,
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
      params: GetTableEncryptionRequest.mapFields(
        pick(["tableBucketARN", "namespace", "name"]),
      ),
    },
    input: GetTableEncryptionRequest,
    output: GetTableEncryptionResponseContent,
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
      params: GetTableMaintenanceConfigurationRequest.mapFields(
        pick(["tableBucketARN", "namespace", "name"]),
      ),
    },
    input: GetTableMaintenanceConfigurationRequest,
    output: GetTableMaintenanceConfigurationResponseContent,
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
      params: GetTableMaintenanceJobStatusRequest.mapFields(
        pick(["tableBucketARN", "namespace", "name"]),
      ),
    },
    input: GetTableMaintenanceJobStatusRequest,
    output: GetTableMaintenanceJobStatusResponseContent,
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
      params: GetTableMetadataLocationRequest.mapFields(
        pick(["tableBucketARN", "namespace", "name"]),
      ),
    },
    input: GetTableMetadataLocationRequest,
    output: GetTableMetadataLocationResponseContent,
    errors: [
      s3TablesErrorBadRequestException,
      s3TablesErrorConflictException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const getTableMigrationOperation = () =>
  ({
    name: "GetTableMigration",
    method: "GET",
    path: "/get-table-migration",
    rest: {
      status: 200,
    },
    requestFields: {
      query: GetTableMigrationRequest.mapFields(
        pick(["migrationId", "tableARN"]),
      ),
    },
    input: GetTableMigrationRequest,
    output: GetTableMigrationResponseContent,
    errors: [
      s3TablesErrorAccessDeniedException,
      s3TablesErrorBadRequestException,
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
      params: GetTablePolicyRequest.mapFields(
        pick(["tableBucketARN", "namespace", "name"]),
      ),
    },
    input: GetTablePolicyRequest,
    output: GetTablePolicyResponseContent,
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
      query: GetTableRecordExpirationConfigurationRequest.mapFields(
        pick(["tableArn"]),
      ),
    },
    input: GetTableRecordExpirationConfigurationRequest,
    output: GetTableRecordExpirationConfigurationResponseContent,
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
      query: GetTableRecordExpirationJobStatusRequest.mapFields(
        pick(["tableArn"]),
      ),
    },
    input: GetTableRecordExpirationJobStatusRequest,
    output: GetTableRecordExpirationJobStatusResponseContent,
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
      query: GetTableReplicationRequest.mapFields(pick(["tableArn"])),
    },
    input: GetTableReplicationRequest,
    output: GetTableReplicationResponseContent,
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
      query: GetTableReplicationStatusRequest.mapFields(pick(["tableArn"])),
    },
    input: GetTableReplicationStatusRequest,
    output: GetTableReplicationStatusResponseContent,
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
      params: GetTableStorageClassRequest.mapFields(
        pick(["tableBucketARN", "namespace", "name"]),
      ),
    },
    input: GetTableStorageClassRequest,
    output: GetTableStorageClassResponseContent,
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
      params: ListNamespacesRequest.mapFields(pick(["tableBucketARN"])),
      query: ListNamespacesRequest.mapFields(
        pick(["prefix", "maxNamespaces", "continuationToken"]),
      ),
    },
    input: ListNamespacesRequest,
    output: ListNamespacesResponseContent,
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

const listStorageLensConfigurationsOperation = () =>
  ({
    name: "ListStorageLensConfigurations",
    method: "GET",
    path: "/storagelens",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListStorageLensConfigurationsRequest.mapFields(
        pick(["nextToken"]),
      ),
    },
    input: ListStorageLensConfigurationsRequest,
    output: ListStorageLensConfigurationsResponseContent,
    errors: [
      s3TablesErrorAccessDeniedException,
      s3TablesErrorBadRequestException,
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
      query: ListTableBucketsRequest.mapFields(
        pick(["maxBuckets", "prefix", "type", "continuationToken"]),
      ),
    },
    input: ListTableBucketsRequest,
    output: ListTableBucketsResponseContent,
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

const listTableMigrationsOperation = () =>
  ({
    name: "ListTableMigrations",
    method: "GET",
    path: "/list-table-migrations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListTableMigrationsRequest.mapFields(
        pick([
          "maxResults",
          "nextToken",
          "tableBucketARN",
          "namespace",
          "name",
          "state",
          "hasValidPlan",
          "tableARN",
        ]),
      ),
    },
    input: ListTableMigrationsRequest,
    output: ListTableMigrationsResponseContent,
    errors: [
      s3TablesErrorAccessDeniedException,
      s3TablesErrorBadRequestException,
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
      params: ListTablesRequest.mapFields(pick(["tableBucketARN"])),
      query: ListTablesRequest.mapFields(
        pick(["maxTables", "prefix", "namespace", "continuationToken"]),
      ),
    },
    input: ListTablesRequest,
    output: ListTablesResponseContent,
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
      params: ListTagsForResourceRequest.mapFields(pick(["resourceArn"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
    errors: [
      s3TablesErrorBadRequestException,
      s3TablesErrorConflictException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const putRowsOperation = () =>
  ({
    name: "PutRows",
    unsignedPayload: true,
    method: "POST",
    path: "/tables/rows",
    requestChecksum: {
      algorithmHeader: "x-amz-sdk-checksum-algorithm",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: PutRowsRequest.mapFields(pick(["channelId", "tableARN"])).pipe(
        encodeKeys({
          tableARN: "tableArn",
        }),
      ),
      headers: PutRowsRequest.mapFields(
        pick(["checksumAlgorithm", "payloadFormat"]),
      ).pipe(
        encodeKeys({
          checksumAlgorithm: "x-amz-sdk-checksum-algorithm",
          payloadFormat: "x-amz-payload-format",
        }),
      ),
      payload: awsHttpBlobRequest(
        PutRowsRequest,
        (value) => value.payload,
        "application/octet-stream",
      ),
    },
    input: PutRowsRequest,
    output: PutRowsResponseContent,
    errors: [
      s3TablesErrorAccessDeniedException,
      s3TablesErrorBadRequestException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorNotFoundException,
      s3TablesErrorServiceUnavailableException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const putStorageLensConfigurationOperation = () =>
  ({
    name: "PutStorageLensConfiguration",
    method: "PUT",
    path: "/storagelens/:storageLensId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: PutStorageLensConfigurationRequest.mapFields(
        pick(["storageLensId"]),
      ),
      payload: PutStorageLensConfigurationRequest.mapFields(
        pick(["storageLensConfiguration", "tags"]),
      ),
    },
    input: PutStorageLensConfigurationRequest,
    output: PutStorageLensConfigurationResponseContent,
    errors: [
      s3TablesErrorAccessDeniedException,
      s3TablesErrorBadRequestException,
      s3TablesErrorConflictException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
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
      params: PutTableBucketEncryptionRequest.mapFields(
        pick(["tableBucketARN"]),
      ),
      payload: PutTableBucketEncryptionRequest.mapFields(
        pick(["encryptionConfiguration"]),
      ),
    },
    input: PutTableBucketEncryptionRequest,
    output: Empty(200),
    errors: [
      s3TablesErrorBadRequestException,
      s3TablesErrorConflictException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const putTableBucketLoggingOperation = () =>
  ({
    name: "PutTableBucketLogging",
    method: "PUT",
    path: "/buckets/:tableBucketARN/logging",
    rest: {
      status: 204,
    },
    requestFields: {
      params: PutTableBucketLoggingRequest.mapFields(pick(["tableBucketARN"])),
      payload: PutTableBucketLoggingRequest.mapFields(
        pick(["tableBucketLoggingStatus"]),
      ),
    },
    input: PutTableBucketLoggingRequest,
    output: Empty(204),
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
      params: PutTableBucketMaintenanceConfigurationRequest.mapFields(
        pick(["tableBucketARN", "type"]),
      ),
      payload: PutTableBucketMaintenanceConfigurationRequest.mapFields(
        pick(["value"]),
      ),
    },
    input: PutTableBucketMaintenanceConfigurationRequest,
    output: Empty(204),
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
      params: PutTableBucketMetricsConfigurationRequest.mapFields(
        pick(["tableBucketARN"]),
      ),
    },
    input: PutTableBucketMetricsConfigurationRequest,
    output: Empty(204),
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
      params: PutTableBucketPolicyRequest.mapFields(pick(["tableBucketARN"])),
      payload: PutTableBucketPolicyRequest.mapFields(pick(["resourcePolicy"])),
    },
    input: PutTableBucketPolicyRequest,
    output: Empty(200),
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
      query: PutTableBucketReplicationRequest.mapFields(
        pick(["versionToken", "tableBucketARN"]),
      ),
      payload: PutTableBucketReplicationRequest.mapFields(
        pick(["configuration"]),
      ),
    },
    input: PutTableBucketReplicationRequest,
    output: PutTableBucketReplicationResponseContent,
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
      params: PutTableBucketStorageClassRequest.mapFields(
        pick(["tableBucketARN"]),
      ),
      payload: PutTableBucketStorageClassRequest.mapFields(
        pick(["storageClassConfiguration"]),
      ),
    },
    input: PutTableBucketStorageClassRequest,
    output: Empty(200),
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
      params: PutTableMaintenanceConfigurationRequest.mapFields(
        pick(["tableBucketARN", "namespace", "name", "type"]),
      ),
      payload: PutTableMaintenanceConfigurationRequest.mapFields(
        pick(["value"]),
      ),
    },
    input: PutTableMaintenanceConfigurationRequest,
    output: Empty(204),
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
      params: PutTablePolicyRequest.mapFields(
        pick(["tableBucketARN", "namespace", "name"]),
      ),
      payload: PutTablePolicyRequest.mapFields(pick(["resourcePolicy"])),
    },
    input: PutTablePolicyRequest,
    output: Empty(200),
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
      query: PutTableRecordExpirationConfigurationRequest.mapFields(
        pick(["tableArn"]),
      ),
      payload: PutTableRecordExpirationConfigurationRequest.mapFields(
        pick(["value"]),
      ),
    },
    input: PutTableRecordExpirationConfigurationRequest,
    output: Empty(204),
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
      query: PutTableReplicationRequest.mapFields(
        pick(["versionToken", "tableArn"]),
      ),
      payload: PutTableReplicationRequest.mapFields(pick(["configuration"])),
    },
    input: PutTableReplicationRequest,
    output: PutTableReplicationResponseContent,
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
      params: RenameTableRequest.mapFields(
        pick(["tableBucketARN", "namespace", "name"]),
      ),
      payload: RenameTableRequest.mapFields(
        pick(["newName", "versionToken", "newNamespaceName"]),
      ),
    },
    input: RenameTableRequest,
    output: Empty(204),
    errors: [
      s3TablesErrorBadRequestException,
      s3TablesErrorConflictException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const startTableMigrationOperation = () =>
  ({
    name: "StartTableMigration",
    method: "POST",
    path: "/start-table-migration",
    rest: {
      status: 202,
    },
    requestFields: {
      payload: StartTableMigrationRequest.mapFields(
        pick([
          "migrationOutput",
          "destinationTable",
          "sourceType",
          "roleARN",
          "reviewMigrationPlan",
          "source",
          "dataMigration",
        ]),
      ),
    },
    input: StartTableMigrationRequest,
    output: StartTableMigrationResponseContent,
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

const syncTableMigrationOperation = () =>
  ({
    name: "SyncTableMigration",
    method: "POST",
    path: "/sync-table-migration",
    rest: {
      status: 202,
    },
    requestFields: {
      payload: SyncTableMigrationRequest.mapFields(
        pick(["migrationOutput", "roleARN", "reviewMigrationPlan", "tableARN"]),
      ),
    },
    input: SyncTableMigrationRequest,
    output: SyncTableMigrationResponseContent,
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

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tag/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: TagResourceRequest.mapFields(pick(["resourceArn"])),
      payload: TagResourceRequest.mapFields(pick(["tags"])),
    },
    input: TagResourceRequest,
    output: Empty(200),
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
      params: UntagResourceRequest.mapFields(pick(["resourceArn"])),
      query: UntagResourceRequest.mapFields(pick(["tagKeys"])),
    },
    input: UntagResourceRequest,
    output: Empty(204),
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
      params: UpdateTableMetadataLocationRequest.mapFields(
        pick(["tableBucketARN", "namespace", "name"]),
      ),
      payload: UpdateTableMetadataLocationRequest.mapFields(
        pick(["versionToken", "metadataLocation"]),
      ),
    },
    input: UpdateTableMetadataLocationRequest,
    output: UpdateTableMetadataLocationResponseContent,
    errors: [
      s3TablesErrorBadRequestException,
      s3TablesErrorConflictException,
      s3TablesErrorForbiddenException,
      s3TablesErrorInternalServerErrorException,
      s3TablesErrorNotFoundException,
      s3TablesErrorTooManyRequestsException,
    ],
  }) as const;

const updateTableMigrationOperation = () =>
  ({
    name: "UpdateTableMigration",
    method: "POST",
    path: "/update-table-migration",
    rest: {
      status: 200,
    },
    requestFields: {
      query: UpdateTableMigrationRequest.mapFields(
        pick(["migrationId", "tableARN"]),
      ),
      payload: UpdateTableMigrationRequest.mapFields(
        pick(["requestedState", "updateDescription"]),
      ),
    },
    input: UpdateTableMigrationRequest,
    output: UpdateTableMigrationResponseContent,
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

/** Completes the migration of a table. The table's most recent migration must be in the succeeded, failed or cancelled state. After you complete the migration, you can't sync the table again, and you can write to and maintain the table as you do any other table: compaction starts, and unreferenced file removal follows the table bucket's configuration. You can't undo this operation. Calling it again for the same table returns a ConflictException. Success means AWS accepted the request. */
export const makeCompleteTableMigration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(completeTableMigrationOperation()),
  );

/** Creates a namespace. A namespace is a logical grouping of tables within your table bucket, which you can use to organize tables. For more information, see Create a namespace in the Amazon Simple Storage Service User Guide. */
export const makeCreateNamespace = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(createNamespaceOperation()),
  );

/** Creates a new table associated with the given namespace in a table bucket. For more information, see Creating an Amazon S3 table in the Amazon Simple Storage Service User Guide. */
export const makeCreateTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(createTableOperation()),
  );

/** Creates a table bucket. For more information, see Creating a table bucket in the Amazon Simple Storage Service User Guide. */
export const makeCreateTableBucket = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(createTableBucketOperation()),
  );

/** Deletes a namespace. For more information, see Delete a namespace in the Amazon Simple Storage Service User Guide. Success means AWS accepted the request. */
export const makeDeleteNamespace = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(deleteNamespaceOperation()),
  );

/** Deletes an Amazon S3 Storage Lens for Tables configuration. Send the request to the configuration's home Region. For more information, see Gaining visibility into your S3 Tables storage activity and usage with Amazon S3 Storage Lens for Tables in the Amazon Simple Storage Service User Guide. Success means AWS accepted the request. */
export const makeDeleteStorageLensConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(
      deleteStorageLensConfigurationOperation(),
    ),
  );

/** Deletes a table. For more information, see Deleting an Amazon S3 table in the Amazon Simple Storage Service User Guide. Success means AWS accepted the request. */
export const makeDeleteTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(deleteTableOperation()),
  );

/** Deletes a table bucket. For more information, see Deleting a table bucket in the Amazon Simple Storage Service User Guide. Success means AWS accepted the request. */
export const makeDeleteTableBucket = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(deleteTableBucketOperation()),
  );

/** Deletes the encryption configuration for a table bucket. Success means AWS accepted the request. */
export const makeDeleteTableBucketEncryption = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(deleteTableBucketEncryptionOperation()),
  );

/** Deletes the metrics configuration for a table bucket. Success means AWS accepted the request. */
export const makeDeleteTableBucketMetricsConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(
      deleteTableBucketMetricsConfigurationOperation(),
    ),
  );

/** Deletes a table bucket policy. For more information, see Deleting a table bucket policy in the Amazon Simple Storage Service User Guide. Success means AWS accepted the request. */
export const makeDeleteTableBucketPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(deleteTableBucketPolicyOperation()),
  );

/** Deletes the replication configuration for a table bucket. After deletion, new table updates will no longer be replicated to destination buckets, though existing replicated tables will remain in destination buckets. Success means AWS accepted the request. */
export const makeDeleteTableBucketReplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(deleteTableBucketReplicationOperation()),
  );

/** Deletes a table policy. For more information, see Deleting a table policy in the Amazon Simple Storage Service User Guide. Success means AWS accepted the request. */
export const makeDeleteTablePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(deleteTablePolicyOperation()),
  );

/** Deletes the replication configuration for a specific table. After deletion, new updates to this table will no longer be replicated to destination tables, though existing replicated copies will remain in destination buckets. Success means AWS accepted the request. */
export const makeDeleteTableReplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(deleteTableReplicationOperation()),
  );

/** Disassociates a replica table from replication, making it a standalone writable table. Any in-progress replication to the table stops, and in-flight commits fail without being committed to the table. Disassociating a table from replication is permanent and can't be reversed. Success means AWS accepted the request. */
export const makeDisassociateTableReplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(disassociateTableReplicationOperation()),
  );

/** Gets the current state of a table's channel in Amazon S3 Tables. */
export const makeGetChannel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(getChannelOperation()),
  );

/** Gets details about a namespace. For more information, see Table namespaces in the Amazon Simple Storage Service User Guide. */
export const makeGetNamespace = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(getNamespaceOperation()),
  );

/** Gets an Amazon S3 Storage Lens for Tables configuration. Send the request to the configuration's home Region. For more information, see Gaining visibility into your S3 Tables storage activity and usage with Amazon S3 Storage Lens for Tables in the Amazon Simple Storage Service User Guide. For a complete list of S3 Storage Lens for Tables metrics, see Amazon S3 Storage Lens for Tables metrics glossary in the Amazon Simple Storage Service User Guide. */
export const makeGetStorageLensConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(getStorageLensConfigurationOperation()),
  );

/** Gets details about a table. For more information, see S3 Tables in the Amazon Simple Storage Service User Guide. */
export const makeGetTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(getTableOperation()),
  );

/** Gets details on a table bucket. For more information, see Viewing details about an Amazon S3 table bucket in the Amazon Simple Storage Service User Guide. */
export const makeGetTableBucket = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(getTableBucketOperation()),
  );

/** Gets the encryption configuration for a table bucket. */
export const makeGetTableBucketEncryption = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(getTableBucketEncryptionOperation()),
  );

/** Gets the server access logging configuration for a table bucket. For more information, see Server access logging for table buckets in the Amazon Simple Storage Service User Guide. */
export const makeGetTableBucketLogging = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(getTableBucketLoggingOperation()),
  );

/** Gets details about a maintenance configuration for a given table bucket. For more information, see Amazon S3 table bucket maintenance in the Amazon Simple Storage Service User Guide. */
export const makeGetTableBucketMaintenanceConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(
      getTableBucketMaintenanceConfigurationOperation(),
    ),
  );

/** Gets the metrics configuration for a table bucket. */
export const makeGetTableBucketMetricsConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(
      getTableBucketMetricsConfigurationOperation(),
    ),
  );

/** Gets details about a table bucket policy. For more information, see Viewing a table bucket policy in the Amazon Simple Storage Service User Guide. */
export const makeGetTableBucketPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(getTableBucketPolicyOperation()),
  );

/** Retrieves the replication configuration for a table bucket.This operation returns the IAM role, versionToken, and replication rules that define how tables in this bucket are replicated to other buckets. */
export const makeGetTableBucketReplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(getTableBucketReplicationOperation()),
  );

/** Retrieves the storage class configuration for a specific table. This allows you to view the storage class settings that apply to an individual table, which may differ from the table bucket's default configuration. */
export const makeGetTableBucketStorageClass = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(getTableBucketStorageClassOperation()),
  );

/** Gets the encryption configuration for a table. */
export const makeGetTableEncryption = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(getTableEncryptionOperation()),
  );

/** Gets details about the maintenance configuration of a table. For more information, see S3 Tables maintenance in the Amazon Simple Storage Service User Guide. */
export const makeGetTableMaintenanceConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(
      getTableMaintenanceConfigurationOperation(),
    ),
  );

/** Gets the status of a maintenance job for a table. For more information, see S3 Tables maintenance in the Amazon Simple Storage Service User Guide. */
export const makeGetTableMaintenanceJobStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(getTableMaintenanceJobStatusOperation()),
  );

/** Gets the location of the table metadata. */
export const makeGetTableMetadataLocation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(getTableMetadataLocationOperation()),
  );

/** Gets the details of a migration, including its state, the reason it failed, its statistics and the location of its reports. Identify the migration by its migrationId, or specify the tableARN of a destination table to get that table's most recent migration. */
export const makeGetTableMigration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(getTableMigrationOperation()),
  );

/** Gets details about a table policy. For more information, see Viewing a table policy in the Amazon Simple Storage Service User Guide. */
export const makeGetTablePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(getTablePolicyOperation()),
  );

/** Retrieves the expiration configuration settings for records in a table, and the status of the configuration. If the status of the configuration is enabled, records expire and are automatically removed from the table after the specified number of days. */
export const makeGetTableRecordExpirationConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(
      getTableRecordExpirationConfigurationOperation(),
    ),
  );

/** Retrieves the status, metrics, and details of the latest record expiration job for a table. This includes when the job ran, and whether it succeeded or failed. If the job ran successfully, this also includes statistics about the records that were removed. */
export const makeGetTableRecordExpirationJobStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(
      getTableRecordExpirationJobStatusOperation(),
    ),
  );

/** Retrieves the replication configuration for a specific table. */
export const makeGetTableReplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(getTableReplicationOperation()),
  );

/** Retrieves the replication status for a table, including the status of replication to each destination. This operation provides visibility into replication health and progress. */
export const makeGetTableReplicationStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(getTableReplicationStatusOperation()),
  );

/** Retrieves the storage class configuration for a specific table. This allows you to view the storage class settings that apply to an individual table, which may differ from the table bucket's default configuration. */
export const makeGetTableStorageClass = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(getTableStorageClassOperation()),
  );

/** Lists the namespaces within a table bucket. For more information, see Table namespaces in the Amazon Simple Storage Service User Guide. This call returns one page. Use listNamespacesPages to read subsequent pages. */
export const makeListNamespaces = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(listNamespacesOperation()),
  );

/** Lists the Amazon S3 Storage Lens for Tables configurations in your account whose home Region is the Region that you send the request to. For more information, see Gaining visibility into your S3 Tables storage activity and usage with Amazon S3 Storage Lens for Tables in the Amazon Simple Storage Service User Guide. This call returns one page. Use listStorageLensConfigurationsPages to read subsequent pages. */
export const makeListStorageLensConfigurations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(
      listStorageLensConfigurationsOperation(),
    ),
  );

/** Lists table buckets for your account. For more information, see S3 Table buckets in the Amazon Simple Storage Service User Guide. This call returns one page. Use listTableBucketsPages to read subsequent pages. */
export const makeListTableBuckets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(listTableBucketsOperation()),
  );

/** Lists the migrations whose destination is in a table bucket, a namespace or a table. Specify a tableBucketARN to list the migrations into a table bucket, and add a namespace, or a namespace and a name, to narrow the list. Or specify a tableARN to list the migrations into a table. This call returns one page. Use listTableMigrationsPages to read subsequent pages. */
export const makeListTableMigrations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(listTableMigrationsOperation()),
  );

/** List tables in the given table bucket. For more information, see S3 Tables in the Amazon Simple Storage Service User Guide. This call returns one page. Use listTablesPages to read subsequent pages. */
export const makeListTables = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(listTablesOperation()),
  );

/** Lists all of the tags applied to a specified Amazon S3 Tables resource. Each tag is a label consisting of a key and value pair. Tags can help you organize, track costs for, and control access to resources. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(listTagsForResourceOperation()),
  );

/** The PutRows operation writes rows to a channel of a table in Amazon S3 Tables, so that you can stream data into the table. */
export const makePutRows = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(putRowsOperation()),
  );

/** Creates a new Amazon S3 Storage Lens for Tables configuration, or replaces an existing configuration that has the same ID. A configuration reports daily metrics about how the data in your table buckets is stored, accessed, and maintained. For more information, see Gaining visibility into your S3 Tables storage activity and usage with Amazon S3 Storage Lens for Tables in the Amazon Simple Storage Service User Guide. For a complete list of S3 Storage Lens for Tables metrics, see Amazon S3 Storage Lens for Tables metrics glossary in the Amazon Simple Storage Service User Guide. */
export const makePutStorageLensConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(putStorageLensConfigurationOperation()),
  );

/** Sets the encryption configuration for a table bucket. Success means AWS accepted the request. */
export const makePutTableBucketEncryption = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(putTableBucketEncryptionOperation()),
  );

/** Sets, updates, or removes the server access logging configuration for a table bucket. When logging is enabled, Amazon S3 delivers a record of the requests made to the table bucket and its tables to the target general purpose bucket that you specify. To disable logging, call this operation with an empty tableBucketLoggingStatus. For more information, see Server access logging for table buckets in the Amazon Simple Storage Service User Guide. Success means AWS accepted the request. */
export const makePutTableBucketLogging = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(putTableBucketLoggingOperation()),
  );

/** Creates a new maintenance configuration or replaces an existing maintenance configuration for a table bucket. For more information, see Amazon S3 table bucket maintenance in the Amazon Simple Storage Service User Guide. Success means AWS accepted the request. */
export const makePutTableBucketMaintenanceConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(
      putTableBucketMaintenanceConfigurationOperation(),
    ),
  );

/** Sets the metrics configuration for a table bucket. Success means AWS accepted the request. */
export const makePutTableBucketMetricsConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(
      putTableBucketMetricsConfigurationOperation(),
    ),
  );

/** Creates a new table bucket policy or replaces an existing table bucket policy for a table bucket. For more information, see Adding a table bucket policy in the Amazon Simple Storage Service User Guide. Success means AWS accepted the request. */
export const makePutTableBucketPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(putTableBucketPolicyOperation()),
  );

/** Creates or updates the replication configuration for a table bucket. This operation defines how tables in the source bucket are replicated to destination buckets. Replication helps ensure data availability and disaster recovery across regions or accounts. */
export const makePutTableBucketReplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(putTableBucketReplicationOperation()),
  );

/** Sets or updates the storage class configuration for a table bucket. This configuration serves as the default storage class for all new tables created in the bucket, allowing you to optimize storage costs at the bucket level. Success means AWS accepted the request. */
export const makePutTableBucketStorageClass = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(putTableBucketStorageClassOperation()),
  );

/** Creates a new maintenance configuration or replaces an existing maintenance configuration for a table. For more information, see S3 Tables maintenance in the Amazon Simple Storage Service User Guide. Success means AWS accepted the request. */
export const makePutTableMaintenanceConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(
      putTableMaintenanceConfigurationOperation(),
    ),
  );

/** Creates a new table policy or replaces an existing table policy for a table. For more information, see Adding a table policy in the Amazon Simple Storage Service User Guide. Success means AWS accepted the request. */
export const makePutTablePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(putTablePolicyOperation()),
  );

/** Creates or updates the expiration configuration settings for records in a table, including the status of the configuration. If you enable record expiration for a table, records expire and are automatically removed from the table after the number of days that you specify. Success means AWS accepted the request. */
export const makePutTableRecordExpirationConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(
      putTableRecordExpirationConfigurationOperation(),
    ),
  );

/** Creates or updates the replication configuration for a specific table. This operation allows you to define table-level replication independently of bucket-level replication, providing granular control over which tables are replicated and where. */
export const makePutTableReplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(putTableReplicationOperation()),
  );

/** Renames a table or a namespace. For more information, see S3 Tables in the Amazon Simple Storage Service User Guide. Success means AWS accepted the request. */
export const makeRenameTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(renameTableOperation()),
  );

/** Starts migrating an Amazon Web Services Glue Data Catalog table into a new table in a table bucket. The migration runs asynchronously: this operation returns the migration ID and its initial state, and you track progress with GetTableMigration. */
export const makeStartTableMigration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(startTableMigrationOperation()),
  );

/** Migrates the changes in the source table since the previous start or sync, such as added and deleted source objects, into the destination table. The sync runs asynchronously: this operation returns the migration ID of the sync and its initial state, and you track progress with GetTableMigration. */
export const makeSyncTableMigration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(syncTableMigrationOperation()),
  );

/** Applies one or more user-defined tags to an Amazon S3 Tables resource or updates existing tags. Each tag is a label consisting of a key and value pair. Tags can help you organize, track costs for, and control access to your resources. You can add up to 50 tags for each S3 resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(tagResourceOperation()),
  );

/** Removes the specified user-defined tags from an Amazon S3 Tables resource. You can pass one or more tag keys. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(untagResourceOperation()),
  );

/** Updates the metadata location for a table. The metadata location of a table must be an S3 URI that begins with the table's warehouse location. The metadata location for an Apache Iceberg table must end with .metadata.json, or if the metadata file is Gzip-compressed, .metadata.json.gz. */
export const makeUpdateTableMetadataLocation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(updateTableMetadataLocationOperation()),
  );

/** Requests a state change for a migration. Identify the migration by its migrationId or by the tableARN of its destination table. */
export const makeUpdateTableMigration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3TablesService)(updateTableMigrationOperation()),
  );

/** The makeS3TablesClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeS3TablesClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(s3TablesService);
  const bindOperationPages = aws.bindOperationPages(s3TablesService);
  const listNamespacesOperationDefinition = listNamespacesOperation();
  const listStorageLensConfigurationsOperationDefinition =
    listStorageLensConfigurationsOperation();
  const listTableBucketsOperationDefinition = listTableBucketsOperation();
  const listTableMigrationsOperationDefinition = listTableMigrationsOperation();
  const listTablesOperationDefinition = listTablesOperation();
  return {
    /** Completes the migration of a table. The table's most recent migration must be in the succeeded, failed or cancelled state. After you complete the migration, you can't sync the table again, and you can write to and maintain the table as you do any other table: compaction starts, and unreferenced file removal follows the table bucket's configuration. You can't undo this operation. Calling it again for the same table returns a ConflictException. Success means AWS accepted the request. */
    completeTableMigration: bindOperation(completeTableMigrationOperation()),
    /** Creates a namespace. A namespace is a logical grouping of tables within your table bucket, which you can use to organize tables. For more information, see Create a namespace in the Amazon Simple Storage Service User Guide. */
    createNamespace: bindOperation(createNamespaceOperation()),
    /** Creates a new table associated with the given namespace in a table bucket. For more information, see Creating an Amazon S3 table in the Amazon Simple Storage Service User Guide. */
    createTable: bindOperation(createTableOperation()),
    /** Creates a table bucket. For more information, see Creating a table bucket in the Amazon Simple Storage Service User Guide. */
    createTableBucket: bindOperation(createTableBucketOperation()),
    /** Deletes a namespace. For more information, see Delete a namespace in the Amazon Simple Storage Service User Guide. Success means AWS accepted the request. */
    deleteNamespace: bindOperation(deleteNamespaceOperation()),
    /** Deletes an Amazon S3 Storage Lens for Tables configuration. Send the request to the configuration's home Region. For more information, see Gaining visibility into your S3 Tables storage activity and usage with Amazon S3 Storage Lens for Tables in the Amazon Simple Storage Service User Guide. Success means AWS accepted the request. */
    deleteStorageLensConfiguration: bindOperation(
      deleteStorageLensConfigurationOperation(),
    ),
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
    deleteTableBucketPolicy: bindOperation(deleteTableBucketPolicyOperation()),
    /** Deletes the replication configuration for a table bucket. After deletion, new table updates will no longer be replicated to destination buckets, though existing replicated tables will remain in destination buckets. Success means AWS accepted the request. */
    deleteTableBucketReplication: bindOperation(
      deleteTableBucketReplicationOperation(),
    ),
    /** Deletes a table policy. For more information, see Deleting a table policy in the Amazon Simple Storage Service User Guide. Success means AWS accepted the request. */
    deleteTablePolicy: bindOperation(deleteTablePolicyOperation()),
    /** Deletes the replication configuration for a specific table. After deletion, new updates to this table will no longer be replicated to destination tables, though existing replicated copies will remain in destination buckets. Success means AWS accepted the request. */
    deleteTableReplication: bindOperation(deleteTableReplicationOperation()),
    /** Disassociates a replica table from replication, making it a standalone writable table. Any in-progress replication to the table stops, and in-flight commits fail without being committed to the table. Disassociating a table from replication is permanent and can't be reversed. Success means AWS accepted the request. */
    disassociateTableReplication: bindOperation(
      disassociateTableReplicationOperation(),
    ),
    /** Gets the current state of a table's channel in Amazon S3 Tables. */
    getChannel: bindOperation(getChannelOperation()),
    /** Gets details about a namespace. For more information, see Table namespaces in the Amazon Simple Storage Service User Guide. */
    getNamespace: bindOperation(getNamespaceOperation()),
    /** Gets an Amazon S3 Storage Lens for Tables configuration. Send the request to the configuration's home Region. For more information, see Gaining visibility into your S3 Tables storage activity and usage with Amazon S3 Storage Lens for Tables in the Amazon Simple Storage Service User Guide. For a complete list of S3 Storage Lens for Tables metrics, see Amazon S3 Storage Lens for Tables metrics glossary in the Amazon Simple Storage Service User Guide. */
    getStorageLensConfiguration: bindOperation(
      getStorageLensConfigurationOperation(),
    ),
    /** Gets details about a table. For more information, see S3 Tables in the Amazon Simple Storage Service User Guide. */
    getTable: bindOperation(getTableOperation()),
    /** Gets details on a table bucket. For more information, see Viewing details about an Amazon S3 table bucket in the Amazon Simple Storage Service User Guide. */
    getTableBucket: bindOperation(getTableBucketOperation()),
    /** Gets the encryption configuration for a table bucket. */
    getTableBucketEncryption: bindOperation(
      getTableBucketEncryptionOperation(),
    ),
    /** Gets the server access logging configuration for a table bucket. For more information, see Server access logging for table buckets in the Amazon Simple Storage Service User Guide. */
    getTableBucketLogging: bindOperation(getTableBucketLoggingOperation()),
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
    /** Gets the details of a migration, including its state, the reason it failed, its statistics and the location of its reports. Identify the migration by its migrationId, or specify the tableARN of a destination table to get that table's most recent migration. */
    getTableMigration: bindOperation(getTableMigrationOperation()),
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
    /** Lists the Amazon S3 Storage Lens for Tables configurations in your account whose home Region is the Region that you send the request to. For more information, see Gaining visibility into your S3 Tables storage activity and usage with Amazon S3 Storage Lens for Tables in the Amazon Simple Storage Service User Guide. This call returns one page. Use listStorageLensConfigurationsPages to read subsequent pages. */
    listStorageLensConfigurations: bindOperation(
      listStorageLensConfigurationsOperationDefinition,
    ),
    /** Lists table buckets for your account. For more information, see S3 Table buckets in the Amazon Simple Storage Service User Guide. This call returns one page. Use listTableBucketsPages to read subsequent pages. */
    listTableBuckets: bindOperation(listTableBucketsOperationDefinition),
    /** Lists the migrations whose destination is in a table bucket, a namespace or a table. Specify a tableBucketARN to list the migrations into a table bucket, and add a namespace, or a namespace and a name, to narrow the list. Or specify a tableARN to list the migrations into a table. This call returns one page. Use listTableMigrationsPages to read subsequent pages. */
    listTableMigrations: bindOperation(listTableMigrationsOperationDefinition),
    /** List tables in the given table bucket. For more information, see S3 Tables in the Amazon Simple Storage Service User Guide. This call returns one page. Use listTablesPages to read subsequent pages. */
    listTables: bindOperation(listTablesOperationDefinition),
    /** Lists all of the tags applied to a specified Amazon S3 Tables resource. Each tag is a label consisting of a key and value pair. Tags can help you organize, track costs for, and control access to resources. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** The PutRows operation writes rows to a channel of a table in Amazon S3 Tables, so that you can stream data into the table. */
    putRows: bindOperation(putRowsOperation()),
    /** Creates a new Amazon S3 Storage Lens for Tables configuration, or replaces an existing configuration that has the same ID. A configuration reports daily metrics about how the data in your table buckets is stored, accessed, and maintained. For more information, see Gaining visibility into your S3 Tables storage activity and usage with Amazon S3 Storage Lens for Tables in the Amazon Simple Storage Service User Guide. For a complete list of S3 Storage Lens for Tables metrics, see Amazon S3 Storage Lens for Tables metrics glossary in the Amazon Simple Storage Service User Guide. */
    putStorageLensConfiguration: bindOperation(
      putStorageLensConfigurationOperation(),
    ),
    /** Sets the encryption configuration for a table bucket. Success means AWS accepted the request. */
    putTableBucketEncryption: bindOperation(
      putTableBucketEncryptionOperation(),
    ),
    /** Sets, updates, or removes the server access logging configuration for a table bucket. When logging is enabled, Amazon S3 delivers a record of the requests made to the table bucket and its tables to the target general purpose bucket that you specify. To disable logging, call this operation with an empty tableBucketLoggingStatus. For more information, see Server access logging for table buckets in the Amazon Simple Storage Service User Guide. Success means AWS accepted the request. */
    putTableBucketLogging: bindOperation(putTableBucketLoggingOperation()),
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
    /** Starts migrating an Amazon Web Services Glue Data Catalog table into a new table in a table bucket. The migration runs asynchronously: this operation returns the migration ID and its initial state, and you track progress with GetTableMigration. */
    startTableMigration: bindOperation(startTableMigrationOperation()),
    /** Migrates the changes in the source table since the previous start or sync, such as added and deleted source objects, into the destination table. The sync runs asynchronously: this operation returns the migration ID of the sync and its initial state, and you track progress with GetTableMigration. */
    syncTableMigration: bindOperation(syncTableMigrationOperation()),
    /** Applies one or more user-defined tags to an Amazon S3 Tables resource or updates existing tags. Each tag is a label consisting of a key and value pair. Tags can help you organize, track costs for, and control access to your resources. You can add up to 50 tags for each S3 resource. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Removes the specified user-defined tags from an Amazon S3 Tables resource. You can pass one or more tag keys. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Updates the metadata location for a table. The metadata location of a table must be an S3 URI that begins with the table's warehouse location. The metadata location for an Apache Iceberg table must end with .metadata.json, or if the metadata file is Gzip-compressed, .metadata.json.gz. */
    updateTableMetadataLocation: bindOperation(
      updateTableMetadataLocationOperation(),
    ),
    /** Requests a state change for a migration. Identify the migration by its migrationId or by the tableARN of its destination table. */
    updateTableMigration: bindOperation(updateTableMigrationOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listNamespacesPages: bindOperationPages(listNamespacesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listStorageLensConfigurationsPages: bindOperationPages(
      listStorageLensConfigurationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTableBucketsPages: bindOperationPages(
      listTableBucketsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTableMigrationsPages: bindOperationPages(
      listTableMigrationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTablesPages: bindOperationPages(listTablesOperationDefinition),
  };
});
