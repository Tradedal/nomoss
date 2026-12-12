import { awsHttpApiClient as AwsClient } from "@nomoss/aws-sdk-core";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import * as FxEffect from "effect/Effect";
import * as HttpApiSchema from "effect/http-api/HttpApiSchema";
import * as Schemas from "./schemas.js";

export const dynamoDbService: AwsServiceDefinition = {
  service: "com.amazonaws.dynamodb#DynamoDB_20120810",
  version: "2012-08-10",
  protocol: "awsJson1_0",
  signingName: "dynamodb",
  routes: [
    {
      operations: [
        "BatchExecuteStatement",
        "DescribeEndpoints",
        "DescribeLimits",
        "ExecuteStatement",
        "ExecuteTransaction",
        "ListGlobalTables",
        "ListTables",
        "BatchGetItem",
        "BatchWriteItem",
        "CreateBackup",
        "CreateGlobalTable",
        "CreateTable",
        "DeleteBackup",
        "DeleteItem",
        "DeleteResourcePolicy",
        "DeleteTable",
        "DescribeBackup",
        "DescribeContinuousBackups",
        "DescribeContributorInsights",
        "DescribeExport",
        "DescribeGlobalTable",
        "DescribeGlobalTableSettings",
        "DescribeImport",
        "DescribeKinesisStreamingDestination",
        "DescribeTable",
        "DescribeTableReplicaAutoScaling",
        "DescribeTimeToLive",
        "DisableKinesisStreamingDestination",
        "EnableKinesisStreamingDestination",
        "ExportTableToPointInTime",
        "GetItem",
        "GetResourcePolicy",
        "ImportTable",
        "ListBackups",
        "ListContributorInsights",
        "ListExports",
        "ListImports",
        "ListTagsOfResource",
        "PutItem",
        "PutResourcePolicy",
        "Query",
        "RestoreTableFromBackup",
        "RestoreTableToPointInTime",
        "Scan",
        "TagResource",
        "TransactGetItems",
        "TransactWriteItems",
        "UntagResource",
        "UpdateContinuousBackups",
        "UpdateContributorInsights",
        "UpdateGlobalTable",
        "UpdateGlobalTableSettings",
        "UpdateItem",
        "UpdateKinesisStreamingDestination",
        "UpdateTable",
        "UpdateTableReplicaAutoScaling",
        "UpdateTimeToLive",
      ],
      routes: {
        standard: [
          {
            locations: ["aws", "aws-us-gov"],
            url: "https://dynamodb.{region}.amazonaws.com",
          },
          {
            locations: ["aws-cn"],
            url: "https://dynamodb.{region}.amazonaws.com.cn",
          },
          {
            locations: ["aws-iso"],
            url: "https://dynamodb.{region}.c2s.ic.gov",
          },
          {
            locations: ["aws-iso-b"],
            url: "https://dynamodb.{region}.sc2s.sgov.gov",
          },
          {
            locations: ["aws-iso-f"],
            url: "https://dynamodb.{region}.csp.hci.ic.gov",
          },
          {
            locations: ["aws-eusc"],
            url: "https://dynamodb.{region}.amazonaws.eu",
          },
        ],
        fips: [
          {
            locations: ["aws"],
            url: "https://dynamodb-fips.{region}.amazonaws.com",
          },
          {
            locations: ["aws-us-gov"],
            url: "https://dynamodb.{region}.amazonaws.com",
          },
          {
            locations: ["aws-cn"],
            url: "https://dynamodb-fips.{region}.amazonaws.com.cn",
          },
          {
            locations: ["aws-iso"],
            url: "https://dynamodb-fips.{region}.c2s.ic.gov",
          },
          {
            locations: ["aws-iso-b"],
            url: "https://dynamodb-fips.{region}.sc2s.sgov.gov",
          },
          {
            locations: ["aws-iso-f"],
            url: "https://dynamodb-fips.{region}.csp.hci.ic.gov",
          },
          {
            locations: ["aws-eusc"],
            url: "https://dynamodb-fips.{region}.amazonaws.eu",
          },
        ],
        dualStack: [
          {
            locations: ["aws", "aws-us-gov"],
            url: "https://dynamodb.{region}.api.aws",
          },
          {
            locations: ["aws-cn"],
            url: "https://dynamodb.{region}.api.amazonwebservices.com.cn",
          },
          {
            locations: ["aws-iso"],
            url: "https://dynamodb.{region}.api.aws.ic.gov",
          },
          {
            locations: ["aws-iso-b"],
            url: "https://dynamodb.{region}.api.aws.scloud",
          },
          {
            locations: ["aws-iso-f"],
            url: "https://dynamodb.{region}.api.aws.hci.ic.gov",
          },
          {
            locations: ["aws-eusc"],
            url: "https://dynamodb.{region}.api.amazonwebservices.eu",
          },
        ],
        fipsDualStack: [
          {
            locations: ["aws", "aws-us-gov"],
            url: "https://dynamodb-fips.{region}.api.aws",
          },
          {
            locations: ["aws-cn"],
            url: "https://dynamodb-fips.{region}.api.amazonwebservices.com.cn",
          },
          {
            locations: ["aws-iso"],
            url: "https://dynamodb-fips.{region}.api.aws.ic.gov",
          },
          {
            locations: ["aws-iso-b"],
            url: "https://dynamodb-fips.{region}.api.aws.scloud",
          },
          {
            locations: ["aws-iso-f"],
            url: "https://dynamodb-fips.{region}.api.aws.hci.ic.gov",
          },
          {
            locations: ["aws-eusc"],
            url: "https://dynamodb-fips.{region}.api.amazonwebservices.eu",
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
      operations: ["SearchVectors"],
      routes: {
        standard: [
          {
            locations: ["aws", "aws-us-gov"],
            url: "https://search-dynamodb.{region}.amazonaws.com",
          },
          {
            locations: ["aws-cn"],
            url: "https://search-dynamodb.{region}.amazonaws.com.cn",
          },
          {
            locations: ["aws-iso"],
            url: "https://search-dynamodb.{region}.c2s.ic.gov",
          },
          {
            locations: ["aws-iso-b"],
            url: "https://search-dynamodb.{region}.sc2s.sgov.gov",
          },
          {
            locations: ["aws-iso-f"],
            url: "https://search-dynamodb.{region}.csp.hci.ic.gov",
          },
          {
            locations: ["aws-eusc"],
            url: "https://search-dynamodb.{region}.amazonaws.eu",
          },
        ],
        fips: [
          {
            locations: ["aws"],
            url: "https://search-dynamodb-fips.{region}.amazonaws.com",
          },
          {
            locations: ["aws-us-gov"],
            url: "https://search-dynamodb.{region}.amazonaws.com",
          },
          {
            locations: ["aws-cn"],
            url: "https://search-dynamodb-fips.{region}.amazonaws.com.cn",
          },
          {
            locations: ["aws-iso"],
            url: "https://search-dynamodb-fips.{region}.c2s.ic.gov",
          },
          {
            locations: ["aws-iso-b"],
            url: "https://search-dynamodb-fips.{region}.sc2s.sgov.gov",
          },
          {
            locations: ["aws-iso-f"],
            url: "https://search-dynamodb-fips.{region}.csp.hci.ic.gov",
          },
          {
            locations: ["aws-eusc"],
            url: "https://search-dynamodb-fips.{region}.amazonaws.eu",
          },
        ],
        dualStack: [
          {
            locations: ["aws", "aws-us-gov"],
            url: "https://search-dynamodb.{region}.api.aws",
          },
          {
            locations: ["aws-cn"],
            url: "https://search-dynamodb.{region}.api.amazonwebservices.com.cn",
          },
          {
            locations: ["aws-iso"],
            url: "https://search-dynamodb.{region}.api.aws.ic.gov",
          },
          {
            locations: ["aws-iso-b"],
            url: "https://search-dynamodb.{region}.api.aws.scloud",
          },
          {
            locations: ["aws-iso-f"],
            url: "https://search-dynamodb.{region}.api.aws.hci.ic.gov",
          },
          {
            locations: ["aws-eusc"],
            url: "https://search-dynamodb.{region}.api.amazonwebservices.eu",
          },
        ],
        fipsDualStack: [
          {
            locations: ["aws", "aws-us-gov"],
            url: "https://search-dynamodb-fips.{region}.api.aws",
          },
          {
            locations: ["aws-cn"],
            url: "https://search-dynamodb-fips.{region}.api.amazonwebservices.com.cn",
          },
          {
            locations: ["aws-iso"],
            url: "https://search-dynamodb-fips.{region}.api.aws.ic.gov",
          },
          {
            locations: ["aws-iso-b"],
            url: "https://search-dynamodb-fips.{region}.api.aws.scloud",
          },
          {
            locations: ["aws-iso-f"],
            url: "https://search-dynamodb-fips.{region}.api.aws.hci.ic.gov",
          },
          {
            locations: ["aws-eusc"],
            url: "https://search-dynamodb-fips.{region}.api.amazonwebservices.eu",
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
  ],
};

const dynamoDbErrorRequestLimitExceeded = {
  name: "RequestLimitExceeded",
  retryable: null,
  schema: Schemas.RequestLimitExceeded,
};

const dynamoDbErrorThrottlingException = {
  name: "ThrottlingException",
  code: "Throttling",
  retryable: null,
  schema: Schemas.ThrottlingException,
};

const dynamoDbErrorInternalServerError = {
  name: "InternalServerError",
  retryable: null,
  schema: Schemas.InternalServerError,
};

const dynamoDbErrorProvisionedThroughputExceededException = {
  name: "ProvisionedThroughputExceededException",
  retryable: null,
  schema: Schemas.ProvisionedThroughputExceededException,
};

const dynamoDbErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas.ResourceNotFoundException,
};

const dynamoDbErrorInvalidEndpointException = {
  name: "InvalidEndpointException",
  retryable: null,
  schema: Schemas.InvalidEndpointException,
};

const dynamoDbErrorItemCollectionSizeLimitExceededException = {
  name: "ItemCollectionSizeLimitExceededException",
  retryable: null,
  schema: Schemas.ItemCollectionSizeLimitExceededException,
};

const dynamoDbErrorReplicatedWriteConflictException = {
  name: "ReplicatedWriteConflictException",
  retryable: {},
  schema: Schemas.ReplicatedWriteConflictException,
};

const dynamoDbErrorBackupInUseException = {
  name: "BackupInUseException",
  retryable: null,
  schema: Schemas.BackupInUseException,
};

const dynamoDbErrorContinuousBackupsUnavailableException = {
  name: "ContinuousBackupsUnavailableException",
  retryable: null,
  schema: Schemas.ContinuousBackupsUnavailableException,
};

const dynamoDbErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas.LimitExceededException,
};

const dynamoDbErrorTableInUseException = {
  name: "TableInUseException",
  retryable: null,
  schema: Schemas.TableInUseException,
};

const dynamoDbErrorTableNotFoundException = {
  name: "TableNotFoundException",
  retryable: null,
  schema: Schemas.TableNotFoundException,
};

const dynamoDbErrorGlobalTableAlreadyExistsException = {
  name: "GlobalTableAlreadyExistsException",
  retryable: null,
  schema: Schemas.GlobalTableAlreadyExistsException,
};

const dynamoDbErrorResourceInUseException = {
  name: "ResourceInUseException",
  retryable: null,
  schema: Schemas.ResourceInUseException,
};

const dynamoDbErrorBackupNotFoundException = {
  name: "BackupNotFoundException",
  retryable: null,
  schema: Schemas.BackupNotFoundException,
};

const dynamoDbErrorConditionalCheckFailedException = {
  name: "ConditionalCheckFailedException",
  retryable: null,
  schema: Schemas.ConditionalCheckFailedException,
};

const dynamoDbErrorTransactionConflictException = {
  name: "TransactionConflictException",
  retryable: null,
  schema: Schemas.TransactionConflictException,
};

const dynamoDbErrorPolicyNotFoundException = {
  name: "PolicyNotFoundException",
  retryable: null,
  schema: Schemas.PolicyNotFoundException,
};

const dynamoDbErrorExportNotFoundException = {
  name: "ExportNotFoundException",
  retryable: null,
  schema: Schemas.ExportNotFoundException,
};

const dynamoDbErrorGlobalTableNotFoundException = {
  name: "GlobalTableNotFoundException",
  retryable: null,
  schema: Schemas.GlobalTableNotFoundException,
};

const dynamoDbErrorImportNotFoundException = {
  name: "ImportNotFoundException",
  retryable: null,
  schema: Schemas.ImportNotFoundException,
};

const dynamoDbErrorDuplicateItemException = {
  name: "DuplicateItemException",
  retryable: null,
  schema: Schemas.DuplicateItemException,
};

const dynamoDbErrorIdempotentParameterMismatchException = {
  name: "IdempotentParameterMismatchException",
  retryable: null,
  schema: Schemas.IdempotentParameterMismatchException,
};

const dynamoDbErrorTransactionCanceledException = {
  name: "TransactionCanceledException",
  retryable: null,
  schema: Schemas.TransactionCanceledException,
};

const dynamoDbErrorTransactionInProgressException = {
  name: "TransactionInProgressException",
  retryable: null,
  schema: Schemas.TransactionInProgressException,
};

const dynamoDbErrorExportConflictException = {
  name: "ExportConflictException",
  retryable: null,
  schema: Schemas.ExportConflictException,
};

const dynamoDbErrorInvalidExportTimeException = {
  name: "InvalidExportTimeException",
  retryable: null,
  schema: Schemas.InvalidExportTimeException,
};

const dynamoDbErrorPointInTimeRecoveryUnavailableException = {
  name: "PointInTimeRecoveryUnavailableException",
  retryable: null,
  schema: Schemas.PointInTimeRecoveryUnavailableException,
};

const dynamoDbErrorImportConflictException = {
  name: "ImportConflictException",
  retryable: null,
  schema: Schemas.ImportConflictException,
};

const dynamoDbErrorTableAlreadyExistsException = {
  name: "TableAlreadyExistsException",
  retryable: null,
  schema: Schemas.TableAlreadyExistsException,
};

const dynamoDbErrorInvalidRestoreTimeException = {
  name: "InvalidRestoreTimeException",
  retryable: null,
  schema: Schemas.InvalidRestoreTimeException,
};

const dynamoDbErrorReplicaAlreadyExistsException = {
  name: "ReplicaAlreadyExistsException",
  retryable: null,
  schema: Schemas.ReplicaAlreadyExistsException,
};

const dynamoDbErrorReplicaNotFoundException = {
  name: "ReplicaNotFoundException",
  retryable: null,
  schema: Schemas.ReplicaNotFoundException,
};

const dynamoDbErrorIndexNotFoundException = {
  name: "IndexNotFoundException",
  retryable: null,
  schema: Schemas.IndexNotFoundException,
};

const batchExecuteStatementOperation = () =>
  ({
    name: "BatchExecuteStatement",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.BatchExecuteStatement",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.BatchExecuteStatementInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.BatchExecuteStatementInput,
    output: Schemas.BatchExecuteStatementOutput,
    errors: [
      dynamoDbErrorRequestLimitExceeded,
      dynamoDbErrorThrottlingException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const batchGetItemOperation = () =>
  ({
    name: "BatchGetItem",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.BatchGetItem",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.BatchGetItemInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.BatchGetItemInput,
    output: Schemas.BatchGetItemOutput,
    errors: [
      dynamoDbErrorProvisionedThroughputExceededException,
      dynamoDbErrorRequestLimitExceeded,
      dynamoDbErrorResourceNotFoundException,
      dynamoDbErrorThrottlingException,
      dynamoDbErrorInvalidEndpointException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const batchWriteItemOperation = () =>
  ({
    name: "BatchWriteItem",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.BatchWriteItem",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.BatchWriteItemInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.BatchWriteItemInput,
    output: Schemas.BatchWriteItemOutput,
    errors: [
      dynamoDbErrorItemCollectionSizeLimitExceededException,
      dynamoDbErrorProvisionedThroughputExceededException,
      dynamoDbErrorReplicatedWriteConflictException,
      dynamoDbErrorRequestLimitExceeded,
      dynamoDbErrorResourceNotFoundException,
      dynamoDbErrorThrottlingException,
      dynamoDbErrorInvalidEndpointException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const createBackupOperation = () =>
  ({
    name: "CreateBackup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.CreateBackup",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.CreateBackupInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.CreateBackupInput,
    output: Schemas.CreateBackupOutput,
    errors: [
      dynamoDbErrorBackupInUseException,
      dynamoDbErrorContinuousBackupsUnavailableException,
      dynamoDbErrorLimitExceededException,
      dynamoDbErrorTableInUseException,
      dynamoDbErrorTableNotFoundException,
      dynamoDbErrorInvalidEndpointException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const createGlobalTableOperation = () =>
  ({
    name: "CreateGlobalTable",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.CreateGlobalTable",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.CreateGlobalTableInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.CreateGlobalTableInput,
    output: Schemas.CreateGlobalTableOutput,
    errors: [
      dynamoDbErrorGlobalTableAlreadyExistsException,
      dynamoDbErrorLimitExceededException,
      dynamoDbErrorTableNotFoundException,
      dynamoDbErrorInvalidEndpointException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const createTableOperation = () =>
  ({
    name: "CreateTable",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.CreateTable",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.CreateTableInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.CreateTableInput,
    output: Schemas.CreateTableOutput,
    errors: [
      dynamoDbErrorLimitExceededException,
      dynamoDbErrorResourceInUseException,
      dynamoDbErrorInvalidEndpointException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const deleteBackupOperation = () =>
  ({
    name: "DeleteBackup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.DeleteBackup",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.DeleteBackupInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.DeleteBackupInput,
    output: Schemas.DeleteBackupOutput,
    errors: [
      dynamoDbErrorBackupInUseException,
      dynamoDbErrorBackupNotFoundException,
      dynamoDbErrorLimitExceededException,
      dynamoDbErrorInvalidEndpointException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const deleteItemOperation = () =>
  ({
    name: "DeleteItem",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.DeleteItem",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.DeleteItemInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.DeleteItemInput,
    output: Schemas.DeleteItemOutput,
    errors: [
      dynamoDbErrorConditionalCheckFailedException,
      dynamoDbErrorItemCollectionSizeLimitExceededException,
      dynamoDbErrorProvisionedThroughputExceededException,
      dynamoDbErrorReplicatedWriteConflictException,
      dynamoDbErrorRequestLimitExceeded,
      dynamoDbErrorResourceNotFoundException,
      dynamoDbErrorThrottlingException,
      dynamoDbErrorTransactionConflictException,
      dynamoDbErrorInvalidEndpointException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const deleteResourcePolicyOperation = () =>
  ({
    name: "DeleteResourcePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.DeleteResourcePolicy",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.DeleteResourcePolicyInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.DeleteResourcePolicyInput,
    output: Schemas.DeleteResourcePolicyOutput,
    errors: [
      dynamoDbErrorLimitExceededException,
      dynamoDbErrorPolicyNotFoundException,
      dynamoDbErrorResourceInUseException,
      dynamoDbErrorResourceNotFoundException,
      dynamoDbErrorInvalidEndpointException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const deleteTableOperation = () =>
  ({
    name: "DeleteTable",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.DeleteTable",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.DeleteTableInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.DeleteTableInput,
    output: Schemas.DeleteTableOutput,
    errors: [
      dynamoDbErrorLimitExceededException,
      dynamoDbErrorResourceInUseException,
      dynamoDbErrorResourceNotFoundException,
      dynamoDbErrorInvalidEndpointException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const describeBackupOperation = () =>
  ({
    name: "DescribeBackup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.DescribeBackup",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.DescribeBackupInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.DescribeBackupInput,
    output: Schemas.DescribeBackupOutput,
    errors: [
      dynamoDbErrorBackupNotFoundException,
      dynamoDbErrorInvalidEndpointException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const describeContinuousBackupsOperation = () =>
  ({
    name: "DescribeContinuousBackups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.DescribeContinuousBackups",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.DescribeContinuousBackupsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.DescribeContinuousBackupsInput,
    output: Schemas.DescribeContinuousBackupsOutput,
    errors: [
      dynamoDbErrorTableNotFoundException,
      dynamoDbErrorInvalidEndpointException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const describeContributorInsightsOperation = () =>
  ({
    name: "DescribeContributorInsights",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.DescribeContributorInsights",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.DescribeContributorInsightsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.DescribeContributorInsightsInput,
    output: Schemas.DescribeContributorInsightsOutput,
    errors: [
      dynamoDbErrorResourceNotFoundException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const describeEndpointsOperation = () =>
  ({
    name: "DescribeEndpoints",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.DescribeEndpoints",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.DescribeEndpointsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.DescribeEndpointsRequest,
    output: Schemas.DescribeEndpointsResponse,
    errors: [],
  }) as const;

const describeExportOperation = () =>
  ({
    name: "DescribeExport",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.DescribeExport",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.DescribeExportInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.DescribeExportInput,
    output: Schemas.DescribeExportOutput,
    errors: [
      dynamoDbErrorExportNotFoundException,
      dynamoDbErrorLimitExceededException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const describeGlobalTableOperation = () =>
  ({
    name: "DescribeGlobalTable",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.DescribeGlobalTable",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.DescribeGlobalTableInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.DescribeGlobalTableInput,
    output: Schemas.DescribeGlobalTableOutput,
    errors: [
      dynamoDbErrorGlobalTableNotFoundException,
      dynamoDbErrorInvalidEndpointException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const describeGlobalTableSettingsOperation = () =>
  ({
    name: "DescribeGlobalTableSettings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.DescribeGlobalTableSettings",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.DescribeGlobalTableSettingsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.DescribeGlobalTableSettingsInput,
    output: Schemas.DescribeGlobalTableSettingsOutput,
    errors: [
      dynamoDbErrorGlobalTableNotFoundException,
      dynamoDbErrorInvalidEndpointException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const describeImportOperation = () =>
  ({
    name: "DescribeImport",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.DescribeImport",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.DescribeImportInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.DescribeImportInput,
    output: Schemas.DescribeImportOutput,
    errors: [dynamoDbErrorImportNotFoundException],
  }) as const;

const describeKinesisStreamingDestinationOperation = () =>
  ({
    name: "DescribeKinesisStreamingDestination",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.DescribeKinesisStreamingDestination",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.DescribeKinesisStreamingDestinationInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.DescribeKinesisStreamingDestinationInput,
    output: Schemas.DescribeKinesisStreamingDestinationOutput,
    errors: [
      dynamoDbErrorResourceNotFoundException,
      dynamoDbErrorInvalidEndpointException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const describeLimitsOperation = () =>
  ({
    name: "DescribeLimits",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.DescribeLimits",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.DescribeLimitsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.DescribeLimitsInput,
    output: Schemas.DescribeLimitsOutput,
    errors: [
      dynamoDbErrorInvalidEndpointException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const describeTableOperation = () =>
  ({
    name: "DescribeTable",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.DescribeTable",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.DescribeTableInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.DescribeTableInput,
    output: Schemas.DescribeTableOutput,
    errors: [
      dynamoDbErrorResourceNotFoundException,
      dynamoDbErrorInvalidEndpointException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const describeTableReplicaAutoScalingOperation = () =>
  ({
    name: "DescribeTableReplicaAutoScaling",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.DescribeTableReplicaAutoScaling",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.DescribeTableReplicaAutoScalingInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.DescribeTableReplicaAutoScalingInput,
    output: Schemas.DescribeTableReplicaAutoScalingOutput,
    errors: [
      dynamoDbErrorResourceNotFoundException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const describeTimeToLiveOperation = () =>
  ({
    name: "DescribeTimeToLive",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.DescribeTimeToLive",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.DescribeTimeToLiveInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.DescribeTimeToLiveInput,
    output: Schemas.DescribeTimeToLiveOutput,
    errors: [
      dynamoDbErrorResourceNotFoundException,
      dynamoDbErrorInvalidEndpointException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const disableKinesisStreamingDestinationOperation = () =>
  ({
    name: "DisableKinesisStreamingDestination",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.DisableKinesisStreamingDestination",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.KinesisStreamingDestinationInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.KinesisStreamingDestinationInput,
    output: Schemas.KinesisStreamingDestinationOutput,
    errors: [
      dynamoDbErrorLimitExceededException,
      dynamoDbErrorResourceInUseException,
      dynamoDbErrorResourceNotFoundException,
      dynamoDbErrorInvalidEndpointException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const enableKinesisStreamingDestinationOperation = () =>
  ({
    name: "EnableKinesisStreamingDestination",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.EnableKinesisStreamingDestination",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.KinesisStreamingDestinationInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.KinesisStreamingDestinationInput,
    output: Schemas.KinesisStreamingDestinationOutput,
    errors: [
      dynamoDbErrorLimitExceededException,
      dynamoDbErrorResourceInUseException,
      dynamoDbErrorResourceNotFoundException,
      dynamoDbErrorInvalidEndpointException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const executeStatementOperation = () =>
  ({
    name: "ExecuteStatement",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.ExecuteStatement",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.ExecuteStatementInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.ExecuteStatementInput,
    output: Schemas.ExecuteStatementOutput,
    errors: [
      dynamoDbErrorConditionalCheckFailedException,
      dynamoDbErrorDuplicateItemException,
      dynamoDbErrorItemCollectionSizeLimitExceededException,
      dynamoDbErrorProvisionedThroughputExceededException,
      dynamoDbErrorRequestLimitExceeded,
      dynamoDbErrorResourceNotFoundException,
      dynamoDbErrorThrottlingException,
      dynamoDbErrorTransactionConflictException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const executeTransactionOperation = () =>
  ({
    name: "ExecuteTransaction",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.ExecuteTransaction",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas.ExecuteTransactionInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.ExecuteTransactionInput,
    output: Schemas.ExecuteTransactionOutput,
    errors: [
      dynamoDbErrorIdempotentParameterMismatchException,
      dynamoDbErrorProvisionedThroughputExceededException,
      dynamoDbErrorRequestLimitExceeded,
      dynamoDbErrorResourceNotFoundException,
      dynamoDbErrorThrottlingException,
      dynamoDbErrorTransactionCanceledException,
      dynamoDbErrorTransactionInProgressException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const exportTableToPointInTimeOperation = () =>
  ({
    name: "ExportTableToPointInTime",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.ExportTableToPointInTime",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas.ExportTableToPointInTimeInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.ExportTableToPointInTimeInput,
    output: Schemas.ExportTableToPointInTimeOutput,
    errors: [
      dynamoDbErrorExportConflictException,
      dynamoDbErrorInvalidExportTimeException,
      dynamoDbErrorLimitExceededException,
      dynamoDbErrorPointInTimeRecoveryUnavailableException,
      dynamoDbErrorTableNotFoundException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const getItemOperation = () =>
  ({
    name: "GetItem",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.GetItem",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.GetItemInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.GetItemInput,
    output: Schemas.GetItemOutput,
    errors: [
      dynamoDbErrorProvisionedThroughputExceededException,
      dynamoDbErrorRequestLimitExceeded,
      dynamoDbErrorResourceNotFoundException,
      dynamoDbErrorThrottlingException,
      dynamoDbErrorInvalidEndpointException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const getResourcePolicyOperation = () =>
  ({
    name: "GetResourcePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.GetResourcePolicy",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.GetResourcePolicyInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.GetResourcePolicyInput,
    output: Schemas.GetResourcePolicyOutput,
    errors: [
      dynamoDbErrorPolicyNotFoundException,
      dynamoDbErrorResourceNotFoundException,
      dynamoDbErrorInvalidEndpointException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const importTableOperation = () =>
  ({
    name: "ImportTable",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.ImportTable",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas.ImportTableInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.ImportTableInput,
    output: Schemas.ImportTableOutput,
    errors: [
      dynamoDbErrorImportConflictException,
      dynamoDbErrorLimitExceededException,
      dynamoDbErrorResourceInUseException,
    ],
  }) as const;

const listBackupsOperation = () =>
  ({
    name: "ListBackups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.ListBackups",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.ListBackupsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.ListBackupsInput,
    output: Schemas.ListBackupsOutput,
    errors: [
      dynamoDbErrorInvalidEndpointException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const listContributorInsightsOperation = () =>
  ({
    name: "ListContributorInsights",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.ListContributorInsights",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListContributorInsightsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.ListContributorInsightsInput,
    output: Schemas.ListContributorInsightsOutput,
    errors: [
      dynamoDbErrorResourceNotFoundException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const listExportsOperation = () =>
  ({
    name: "ListExports",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.ListExports",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListExportsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.ListExportsInput,
    output: Schemas.ListExportsOutput,
    errors: [
      dynamoDbErrorLimitExceededException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const listGlobalTablesOperation = () =>
  ({
    name: "ListGlobalTables",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.ListGlobalTables",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.ListGlobalTablesInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.ListGlobalTablesInput,
    output: Schemas.ListGlobalTablesOutput,
    errors: [
      dynamoDbErrorInvalidEndpointException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const listImportsOperation = () =>
  ({
    name: "ListImports",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.ListImports",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListImportsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.ListImportsInput,
    output: Schemas.ListImportsOutput,
    errors: [dynamoDbErrorLimitExceededException],
  }) as const;

const listTablesOperation = () =>
  ({
    name: "ListTables",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.ListTables",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "ExclusiveStartTableName",
      outputToken: "LastEvaluatedTableName",
    },
    requestFields: {
      payload: Schemas.ListTablesInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.ListTablesInput,
    output: Schemas.ListTablesOutput,
    errors: [
      dynamoDbErrorInvalidEndpointException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const listTagsOfResourceOperation = () =>
  ({
    name: "ListTagsOfResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.ListTagsOfResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.ListTagsOfResourceInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.ListTagsOfResourceInput,
    output: Schemas.ListTagsOfResourceOutput,
    errors: [
      dynamoDbErrorResourceNotFoundException,
      dynamoDbErrorInvalidEndpointException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const putItemOperation = () =>
  ({
    name: "PutItem",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.PutItem",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.PutItemInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.PutItemInput,
    output: Schemas.PutItemOutput,
    errors: [
      dynamoDbErrorConditionalCheckFailedException,
      dynamoDbErrorItemCollectionSizeLimitExceededException,
      dynamoDbErrorProvisionedThroughputExceededException,
      dynamoDbErrorReplicatedWriteConflictException,
      dynamoDbErrorRequestLimitExceeded,
      dynamoDbErrorResourceNotFoundException,
      dynamoDbErrorThrottlingException,
      dynamoDbErrorTransactionConflictException,
      dynamoDbErrorInvalidEndpointException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const putResourcePolicyOperation = () =>
  ({
    name: "PutResourcePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.PutResourcePolicy",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.PutResourcePolicyInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.PutResourcePolicyInput,
    output: Schemas.PutResourcePolicyOutput,
    errors: [
      dynamoDbErrorLimitExceededException,
      dynamoDbErrorPolicyNotFoundException,
      dynamoDbErrorResourceInUseException,
      dynamoDbErrorResourceNotFoundException,
      dynamoDbErrorInvalidEndpointException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const queryOperation = () =>
  ({
    name: "Query",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.Query",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "ExclusiveStartKey",
      outputToken: "LastEvaluatedKey",
    },
    requestFields: {
      payload: Schemas.QueryInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.QueryInput,
    output: Schemas.QueryOutput,
    errors: [
      dynamoDbErrorProvisionedThroughputExceededException,
      dynamoDbErrorRequestLimitExceeded,
      dynamoDbErrorResourceNotFoundException,
      dynamoDbErrorThrottlingException,
      dynamoDbErrorInvalidEndpointException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const restoreTableFromBackupOperation = () =>
  ({
    name: "RestoreTableFromBackup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.RestoreTableFromBackup",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.RestoreTableFromBackupInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.RestoreTableFromBackupInput,
    output: Schemas.RestoreTableFromBackupOutput,
    errors: [
      dynamoDbErrorBackupInUseException,
      dynamoDbErrorBackupNotFoundException,
      dynamoDbErrorLimitExceededException,
      dynamoDbErrorTableAlreadyExistsException,
      dynamoDbErrorTableInUseException,
      dynamoDbErrorInvalidEndpointException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const restoreTableToPointInTimeOperation = () =>
  ({
    name: "RestoreTableToPointInTime",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.RestoreTableToPointInTime",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.RestoreTableToPointInTimeInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.RestoreTableToPointInTimeInput,
    output: Schemas.RestoreTableToPointInTimeOutput,
    errors: [
      dynamoDbErrorInvalidRestoreTimeException,
      dynamoDbErrorLimitExceededException,
      dynamoDbErrorPointInTimeRecoveryUnavailableException,
      dynamoDbErrorTableAlreadyExistsException,
      dynamoDbErrorTableInUseException,
      dynamoDbErrorTableNotFoundException,
      dynamoDbErrorInvalidEndpointException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const scanOperation = () =>
  ({
    name: "Scan",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.Scan",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "ExclusiveStartKey",
      outputToken: "LastEvaluatedKey",
    },
    requestFields: {
      payload: Schemas.ScanInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.ScanInput,
    output: Schemas.ScanOutput,
    errors: [
      dynamoDbErrorProvisionedThroughputExceededException,
      dynamoDbErrorRequestLimitExceeded,
      dynamoDbErrorResourceNotFoundException,
      dynamoDbErrorThrottlingException,
      dynamoDbErrorInvalidEndpointException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const searchVectorsOperation = () =>
  ({
    name: "SearchVectors",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.SearchVectors",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.SearchVectorsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.SearchVectorsInput,
    output: Schemas.SearchVectorsOutput,
    errors: [
      dynamoDbErrorRequestLimitExceeded,
      dynamoDbErrorResourceNotFoundException,
      dynamoDbErrorThrottlingException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.TagResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.TagResourceInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.TagResourceInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      dynamoDbErrorLimitExceededException,
      dynamoDbErrorResourceInUseException,
      dynamoDbErrorResourceNotFoundException,
      dynamoDbErrorInvalidEndpointException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const transactGetItemsOperation = () =>
  ({
    name: "TransactGetItems",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.TransactGetItems",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.TransactGetItemsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.TransactGetItemsInput,
    output: Schemas.TransactGetItemsOutput,
    errors: [
      dynamoDbErrorProvisionedThroughputExceededException,
      dynamoDbErrorRequestLimitExceeded,
      dynamoDbErrorResourceNotFoundException,
      dynamoDbErrorThrottlingException,
      dynamoDbErrorTransactionCanceledException,
      dynamoDbErrorInvalidEndpointException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const transactWriteItemsOperation = () =>
  ({
    name: "TransactWriteItems",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.TransactWriteItems",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas.TransactWriteItemsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.TransactWriteItemsInput,
    output: Schemas.TransactWriteItemsOutput,
    errors: [
      dynamoDbErrorIdempotentParameterMismatchException,
      dynamoDbErrorProvisionedThroughputExceededException,
      dynamoDbErrorRequestLimitExceeded,
      dynamoDbErrorResourceNotFoundException,
      dynamoDbErrorThrottlingException,
      dynamoDbErrorTransactionCanceledException,
      dynamoDbErrorTransactionInProgressException,
      dynamoDbErrorInvalidEndpointException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.UntagResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.UntagResourceInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.UntagResourceInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      dynamoDbErrorLimitExceededException,
      dynamoDbErrorResourceInUseException,
      dynamoDbErrorResourceNotFoundException,
      dynamoDbErrorInvalidEndpointException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const updateContinuousBackupsOperation = () =>
  ({
    name: "UpdateContinuousBackups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.UpdateContinuousBackups",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.UpdateContinuousBackupsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.UpdateContinuousBackupsInput,
    output: Schemas.UpdateContinuousBackupsOutput,
    errors: [
      dynamoDbErrorContinuousBackupsUnavailableException,
      dynamoDbErrorTableNotFoundException,
      dynamoDbErrorInvalidEndpointException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const updateContributorInsightsOperation = () =>
  ({
    name: "UpdateContributorInsights",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.UpdateContributorInsights",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.UpdateContributorInsightsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.UpdateContributorInsightsInput,
    output: Schemas.UpdateContributorInsightsOutput,
    errors: [
      dynamoDbErrorResourceNotFoundException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const updateGlobalTableOperation = () =>
  ({
    name: "UpdateGlobalTable",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.UpdateGlobalTable",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.UpdateGlobalTableInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.UpdateGlobalTableInput,
    output: Schemas.UpdateGlobalTableOutput,
    errors: [
      dynamoDbErrorGlobalTableNotFoundException,
      dynamoDbErrorReplicaAlreadyExistsException,
      dynamoDbErrorReplicaNotFoundException,
      dynamoDbErrorTableNotFoundException,
      dynamoDbErrorInvalidEndpointException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const updateGlobalTableSettingsOperation = () =>
  ({
    name: "UpdateGlobalTableSettings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.UpdateGlobalTableSettings",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.UpdateGlobalTableSettingsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.UpdateGlobalTableSettingsInput,
    output: Schemas.UpdateGlobalTableSettingsOutput,
    errors: [
      dynamoDbErrorGlobalTableNotFoundException,
      dynamoDbErrorIndexNotFoundException,
      dynamoDbErrorLimitExceededException,
      dynamoDbErrorReplicaNotFoundException,
      dynamoDbErrorResourceInUseException,
      dynamoDbErrorInvalidEndpointException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const updateItemOperation = () =>
  ({
    name: "UpdateItem",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.UpdateItem",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.UpdateItemInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.UpdateItemInput,
    output: Schemas.UpdateItemOutput,
    errors: [
      dynamoDbErrorConditionalCheckFailedException,
      dynamoDbErrorItemCollectionSizeLimitExceededException,
      dynamoDbErrorProvisionedThroughputExceededException,
      dynamoDbErrorReplicatedWriteConflictException,
      dynamoDbErrorRequestLimitExceeded,
      dynamoDbErrorResourceNotFoundException,
      dynamoDbErrorThrottlingException,
      dynamoDbErrorTransactionConflictException,
      dynamoDbErrorInvalidEndpointException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const updateKinesisStreamingDestinationOperation = () =>
  ({
    name: "UpdateKinesisStreamingDestination",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.UpdateKinesisStreamingDestination",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.UpdateKinesisStreamingDestinationInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.UpdateKinesisStreamingDestinationInput,
    output: Schemas.UpdateKinesisStreamingDestinationOutput,
    errors: [
      dynamoDbErrorLimitExceededException,
      dynamoDbErrorResourceInUseException,
      dynamoDbErrorResourceNotFoundException,
      dynamoDbErrorInvalidEndpointException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const updateTableOperation = () =>
  ({
    name: "UpdateTable",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.UpdateTable",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.UpdateTableInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.UpdateTableInput,
    output: Schemas.UpdateTableOutput,
    errors: [
      dynamoDbErrorLimitExceededException,
      dynamoDbErrorResourceInUseException,
      dynamoDbErrorResourceNotFoundException,
      dynamoDbErrorInvalidEndpointException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const updateTableReplicaAutoScalingOperation = () =>
  ({
    name: "UpdateTableReplicaAutoScaling",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.UpdateTableReplicaAutoScaling",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.UpdateTableReplicaAutoScalingInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.UpdateTableReplicaAutoScalingInput,
    output: Schemas.UpdateTableReplicaAutoScalingOutput,
    errors: [
      dynamoDbErrorLimitExceededException,
      dynamoDbErrorResourceInUseException,
      dynamoDbErrorResourceNotFoundException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const updateTimeToLiveOperation = () =>
  ({
    name: "UpdateTimeToLive",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.UpdateTimeToLive",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.UpdateTimeToLiveInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.UpdateTimeToLiveInput,
    output: Schemas.UpdateTimeToLiveOutput,
    errors: [
      dynamoDbErrorLimitExceededException,
      dynamoDbErrorResourceInUseException,
      dynamoDbErrorResourceNotFoundException,
      dynamoDbErrorInvalidEndpointException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

/** This operation allows you to perform batch reads or writes on data stored in DynamoDB, using PartiQL. Each read statement in a BatchExecuteStatement must specify an equality condition on all key attributes. This enforces that each SELECT statement in a batch returns at most a single item. For more information, see Running batch operations with PartiQL for DynamoDB . */
export const makeBatchExecuteStatement = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(batchExecuteStatementOperation()),
  );

/** The BatchGetItem operation returns the attributes of one or more items from one or more tables. You identify requested items by primary key. */
export const makeBatchGetItem = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(batchGetItemOperation()),
  );

/** The BatchWriteItem operation puts or deletes multiple items in one or more tables. A single call to BatchWriteItem can transmit up to 16MB of data over the network, consisting of up to 25 item put or delete operations. While individual items can be up to 400 KB once stored, it's important to note that an item's representation might be greater than 400KB while being sent in DynamoDB's JSON format for the API call. For more details on this distinction, see Naming Rules and Data Types. */
export const makeBatchWriteItem = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(batchWriteItemOperation()),
  );

/** Creates a backup for an existing table. */
export const makeCreateBackup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(createBackupOperation()),
  );

/** Creates a global table from an existing table. A global table creates a replication relationship between two or more DynamoDB tables with the same table name in the provided Regions. */
export const makeCreateGlobalTable = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(createGlobalTableOperation()),
  );

/** The CreateTable operation adds a new table to your account. In an Amazon Web Services account, table names must be unique within each Region. That is, you can have two tables with same name if you create the tables in different Regions. */
export const makeCreateTable = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(createTableOperation()),
  );

/** Deletes an existing backup of a table. */
export const makeDeleteBackup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(deleteBackupOperation()),
  );

/** Deletes a single item in a table by primary key. You can perform a conditional delete operation that deletes the item if it exists, or if it has an expected attribute value. */
export const makeDeleteItem = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(deleteItemOperation()),
  );

/** Deletes the resource-based policy attached to the resource, which can be a table or stream. */
export const makeDeleteResourcePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(deleteResourcePolicyOperation()),
  );

/** The DeleteTable operation deletes a table and all of its items. After a DeleteTable request, the specified table is in the DELETING state until DynamoDB completes the deletion. If the table is in the ACTIVE state, you can delete it. If a table is in CREATING or UPDATING states, then DynamoDB returns a ResourceInUseException. If the specified table does not exist, DynamoDB returns a ResourceNotFoundException. If table is already in the DELETING state, no error is returned. */
export const makeDeleteTable = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(deleteTableOperation()),
  );

/** Describes an existing backup of a table. */
export const makeDescribeBackup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(describeBackupOperation()),
  );

/** Checks the status of continuous backups and point in time recovery on the specified table. Continuous backups are ENABLED on all tables at table creation. If point in time recovery is enabled, PointInTimeRecoveryStatus will be set to ENABLED. */
export const makeDescribeContinuousBackups = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(describeContinuousBackupsOperation()),
  );

/** Returns information about contributor insights for a given table or global secondary index. */
export const makeDescribeContributorInsights = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(describeContributorInsightsOperation()),
  );

/** Returns the regional endpoint information. For more information on policy permissions, please see Internetwork traffic privacy. */
export const makeDescribeEndpoints = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(describeEndpointsOperation()),
  );

/** Describes an existing table export. */
export const makeDescribeExport = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(describeExportOperation()),
  );

/** Returns information about the specified global table. */
export const makeDescribeGlobalTable = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(describeGlobalTableOperation()),
  );

/** Describes Region-specific settings for a global table. */
export const makeDescribeGlobalTableSettings = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(describeGlobalTableSettingsOperation()),
  );

/** Represents the properties of the import. */
export const makeDescribeImport = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(describeImportOperation()),
  );

/** Returns information about the status of Kinesis streaming. */
export const makeDescribeKinesisStreamingDestination = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(
      describeKinesisStreamingDestinationOperation(),
    ),
  );

/** Returns the current provisioned-capacity quotas for your Amazon Web Services account in a Region, both for the Region as a whole and for any one DynamoDB table that you create there. */
export const makeDescribeLimits = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(describeLimitsOperation()),
  );

/** Returns information about the table, including the current status of the table, when it was created, the primary key schema, and any indexes on the table. */
export const makeDescribeTable = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(describeTableOperation()),
  );

/** Describes auto scaling settings across replicas of the global table at once. */
export const makeDescribeTableReplicaAutoScaling = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(
      describeTableReplicaAutoScalingOperation(),
    ),
  );

/** Gives a description of the Time to Live (TTL) status on the specified table. */
export const makeDescribeTimeToLive = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(describeTimeToLiveOperation()),
  );

/** Stops replication from the DynamoDB table to the Kinesis data stream. This is done without deleting either of the resources. */
export const makeDisableKinesisStreamingDestination = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(
      disableKinesisStreamingDestinationOperation(),
    ),
  );

/** Starts table data replication to the specified Kinesis data stream at a timestamp chosen during the enable workflow. If this operation doesn't return results immediately, use DescribeKinesisStreamingDestination to check if streaming to the Kinesis data stream is ACTIVE. */
export const makeEnableKinesisStreamingDestination = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(
      enableKinesisStreamingDestinationOperation(),
    ),
  );

/** This operation allows you to perform reads and singleton writes on data stored in DynamoDB, using PartiQL. */
export const makeExecuteStatement = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(executeStatementOperation()),
  );

/** This operation allows you to perform transactional reads or writes on data stored in DynamoDB, using PartiQL. */
export const makeExecuteTransaction = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(executeTransactionOperation()),
  );

/** Exports table data to an S3 bucket. The table must have point in time recovery enabled, and you can export data from any time within the point in time recovery window. */
export const makeExportTableToPointInTime = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(exportTableToPointInTimeOperation()),
  );

/** The GetItem operation returns a set of attributes for the item with the given primary key. If there is no matching item, GetItem does not return any data and there will be no Item element in the response. */
export const makeGetItem = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(getItemOperation()),
  );

/** Returns the resource-based policy document attached to the resource, which can be a table or stream, in JSON format. */
export const makeGetResourcePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(getResourcePolicyOperation()),
  );

/** Imports table data from an S3 bucket. */
export const makeImportTable = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(importTableOperation()),
  );

/** List DynamoDB backups that are associated with an Amazon Web Services account and weren't made with Amazon Web Services Backup. To list these backups for a given table, specify TableName. ListBackups returns a paginated list of results with at most 1 MB worth of items in a page. You can also specify a maximum number of entries to be returned in a page. */
export const makeListBackups = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(listBackupsOperation()),
  );

/** Returns a list of ContributorInsightsSummary for a table and all its global secondary indexes. This call returns one page. Use listContributorInsightsPages to read subsequent pages. */
export const makeListContributorInsights = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(listContributorInsightsOperation()),
  );

/** Lists completed exports within the past 90 days, in reverse alphanumeric order of ExportArn. This call returns one page. Use listExportsPages to read subsequent pages. */
export const makeListExports = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(listExportsOperation()),
  );

/** Lists all global tables that have a replica in the specified Region. */
export const makeListGlobalTables = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(listGlobalTablesOperation()),
  );

/** Lists completed imports within the past 90 days. This call returns one page. Use listImportsPages to read subsequent pages. */
export const makeListImports = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(listImportsOperation()),
  );

/** Returns an array of table names associated with the current account and endpoint. The output from ListTables is paginated, with each page returning a maximum of 100 table names. This call returns one page. Use listTablesPages to read subsequent pages. */
export const makeListTables = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(listTablesOperation()),
  );

/** List all tags on an Amazon DynamoDB resource. You can call ListTagsOfResource up to 10 times per second, per account. */
export const makeListTagsOfResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(listTagsOfResourceOperation()),
  );

/** Creates a new item, or replaces an old item with a new item. If an item that has the same primary key as the new item already exists in the specified table, the new item completely replaces the existing item. You can perform a conditional put operation (add a new item if one with the specified primary key doesn't exist), or replace an existing item if it has certain attribute values. You can return the item's attribute values in the same operation, using the ReturnValues parameter. */
export const makePutItem = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(putItemOperation()),
  );

/** Attaches a resource-based policy document to the resource, which can be a table or stream. When you attach a resource-based policy using this API, the policy application is eventually consistent . */
export const makePutResourcePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(putResourcePolicyOperation()),
  );

/** You must provide the name of the partition key attribute and a single value for that attribute. Query returns all items with that partition key value. Optionally, you can provide a sort key attribute and use a comparison operator to refine the search results. This call returns one page. Use queryPages to read subsequent pages. */
export const makeQuery = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(queryOperation()),
  );

/** Creates a new table from an existing backup. Any number of users can execute up to 50 concurrent restores (any type of restore) in a given account. */
export const makeRestoreTableFromBackup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(restoreTableFromBackupOperation()),
  );

/** Restores the specified table to the specified point in time within EarliestRestorableDateTime and LatestRestorableDateTime. You can restore your table to any point in time in the last 35 days. You can set the recovery period to any value between 1 and 35 days. Any number of users can execute up to 50 concurrent restores (any type of restore) in a given account. */
export const makeRestoreTableToPointInTime = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(restoreTableToPointInTimeOperation()),
  );

/** The Scan operation returns one or more items and item attributes by accessing every item in a table or a secondary index. To have DynamoDB return fewer items, you can provide a FilterExpression operation. This call returns one page. Use scanPages to read subsequent pages. */
export const makeScan = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(scanOperation()),
  );

/** Performs a vector similarity search on a vector index associated with an Amazon DynamoDB table, and returns the most similar items sorted by similarity score based on the distance function configured for the index. */
export const makeSearchVectors = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(searchVectorsOperation()),
  );

/** Associate a set of tags with an Amazon DynamoDB resource. You can then activate these user-defined tags so that they appear on the Billing and Cost Management console for cost allocation tracking. You can call TagResource up to five times per second, per account. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(tagResourceOperation()),
  );

/** TransactGetItems is a synchronous operation that atomically retrieves multiple items from one or more tables (but not from indexes) in a single account and Region. A TransactGetItems call can contain up to 100 TransactGetItem objects, each of which contains a Get structure that specifies an item to retrieve from a table in the account and Region. A call to TransactGetItems cannot retrieve items from tables in more than one Amazon Web Services account or Region. The aggregate size of the items in the transaction cannot exceed 4 MB. */
export const makeTransactGetItems = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(transactGetItemsOperation()),
  );

/** TransactWriteItems is a synchronous write operation that groups up to 100 action requests. These actions can target items in different tables, but not in different Amazon Web Services accounts or Regions, and no two actions can target the same item. For example, you cannot both ConditionCheck and Update the same item. The aggregate size of the items in the transaction cannot exceed 4 MB. */
export const makeTransactWriteItems = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(transactWriteItemsOperation()),
  );

/** Removes the association of tags from an Amazon DynamoDB resource. You can call UntagResource up to five times per second, per account. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(untagResourceOperation()),
  );

/** UpdateContinuousBackups enables or disables point in time recovery for the specified table. A successful UpdateContinuousBackups call returns the current ContinuousBackupsDescription. Continuous backups are ENABLED on all tables at table creation. If point in time recovery is enabled, PointInTimeRecoveryStatus will be set to ENABLED. */
export const makeUpdateContinuousBackups = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(updateContinuousBackupsOperation()),
  );

/** Updates the status for contributor insights for a specific table or index. CloudWatch Contributor Insights for DynamoDB graphs display the partition key and (if applicable) sort key of frequently accessed items and frequently throttled items in plaintext. If you require the use of Amazon Web Services Key Management Service (KMS) to encrypt this table’s partition key and sort key data with an Amazon Web Services managed key or customer managed key, you should not enable CloudWatch Contributor Insights for DynamoDB for this table. */
export const makeUpdateContributorInsights = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(updateContributorInsightsOperation()),
  );

/** Adds or removes replicas in the specified global table. The global table must already exist to be able to use this operation. Any replica to be added must be empty, have the same name as the global table, have the same key schema, have DynamoDB Streams enabled, and have the same provisioned and maximum write capacity units. */
export const makeUpdateGlobalTable = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(updateGlobalTableOperation()),
  );

/** Updates settings for a global table. */
export const makeUpdateGlobalTableSettings = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(updateGlobalTableSettingsOperation()),
  );

/** Edits an existing item's attributes, or adds a new item to the table if it does not already exist. You can put, delete, or add attribute values. You can also perform a conditional update on an existing item (insert a new attribute name-value pair if it doesn't exist, or replace an existing name-value pair if it has certain expected attribute values). */
export const makeUpdateItem = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(updateItemOperation()),
  );

/** The command to update the Kinesis stream destination. */
export const makeUpdateKinesisStreamingDestination = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(
      updateKinesisStreamingDestinationOperation(),
    ),
  );

/** Modifies the provisioned throughput settings, global secondary indexes, DynamoDB Streams settings, or global table replica settings for a given table. */
export const makeUpdateTable = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(updateTableOperation()),
  );

/** Updates auto scaling settings on your global tables at once. */
export const makeUpdateTableReplicaAutoScaling = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(
      updateTableReplicaAutoScalingOperation(),
    ),
  );

/** The UpdateTimeToLive method enables or disables Time to Live (TTL) for the specified table. A successful UpdateTimeToLive call returns the current TimeToLiveSpecification. It can take up to one hour for the change to fully process. Any additional UpdateTimeToLive calls for the same table during this one hour duration result in a ValidationException. */
export const makeUpdateTimeToLive = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbService)(updateTimeToLiveOperation()),
  );

/** The makeDynamoDBClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeDynamoDBClient = /* @__PURE__ */ FxEffect.map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(dynamoDbService);
    const bindOperationPages = aws.bindOperationPages(dynamoDbService);
    const listContributorInsightsOperationDefinition =
      listContributorInsightsOperation();
    const listExportsOperationDefinition = listExportsOperation();
    const listImportsOperationDefinition = listImportsOperation();
    const listTablesOperationDefinition = listTablesOperation();
    const queryOperationDefinition = queryOperation();
    const scanOperationDefinition = scanOperation();
    return {
      /** This operation allows you to perform batch reads or writes on data stored in DynamoDB, using PartiQL. Each read statement in a BatchExecuteStatement must specify an equality condition on all key attributes. This enforces that each SELECT statement in a batch returns at most a single item. For more information, see Running batch operations with PartiQL for DynamoDB . */
      batchExecuteStatement: bindOperation(batchExecuteStatementOperation()),
      /** The BatchGetItem operation returns the attributes of one or more items from one or more tables. You identify requested items by primary key. */
      batchGetItem: bindOperation(batchGetItemOperation()),
      /** The BatchWriteItem operation puts or deletes multiple items in one or more tables. A single call to BatchWriteItem can transmit up to 16MB of data over the network, consisting of up to 25 item put or delete operations. While individual items can be up to 400 KB once stored, it's important to note that an item's representation might be greater than 400KB while being sent in DynamoDB's JSON format for the API call. For more details on this distinction, see Naming Rules and Data Types. */
      batchWriteItem: bindOperation(batchWriteItemOperation()),
      /** Creates a backup for an existing table. */
      createBackup: bindOperation(createBackupOperation()),
      /** Creates a global table from an existing table. A global table creates a replication relationship between two or more DynamoDB tables with the same table name in the provided Regions. */
      createGlobalTable: bindOperation(createGlobalTableOperation()),
      /** The CreateTable operation adds a new table to your account. In an Amazon Web Services account, table names must be unique within each Region. That is, you can have two tables with same name if you create the tables in different Regions. */
      createTable: bindOperation(createTableOperation()),
      /** Deletes an existing backup of a table. */
      deleteBackup: bindOperation(deleteBackupOperation()),
      /** Deletes a single item in a table by primary key. You can perform a conditional delete operation that deletes the item if it exists, or if it has an expected attribute value. */
      deleteItem: bindOperation(deleteItemOperation()),
      /** Deletes the resource-based policy attached to the resource, which can be a table or stream. */
      deleteResourcePolicy: bindOperation(deleteResourcePolicyOperation()),
      /** The DeleteTable operation deletes a table and all of its items. After a DeleteTable request, the specified table is in the DELETING state until DynamoDB completes the deletion. If the table is in the ACTIVE state, you can delete it. If a table is in CREATING or UPDATING states, then DynamoDB returns a ResourceInUseException. If the specified table does not exist, DynamoDB returns a ResourceNotFoundException. If table is already in the DELETING state, no error is returned. */
      deleteTable: bindOperation(deleteTableOperation()),
      /** Describes an existing backup of a table. */
      describeBackup: bindOperation(describeBackupOperation()),
      /** Checks the status of continuous backups and point in time recovery on the specified table. Continuous backups are ENABLED on all tables at table creation. If point in time recovery is enabled, PointInTimeRecoveryStatus will be set to ENABLED. */
      describeContinuousBackups: bindOperation(
        describeContinuousBackupsOperation(),
      ),
      /** Returns information about contributor insights for a given table or global secondary index. */
      describeContributorInsights: bindOperation(
        describeContributorInsightsOperation(),
      ),
      /** Returns the regional endpoint information. For more information on policy permissions, please see Internetwork traffic privacy. */
      describeEndpoints: bindOperation(describeEndpointsOperation()),
      /** Describes an existing table export. */
      describeExport: bindOperation(describeExportOperation()),
      /** Returns information about the specified global table. */
      describeGlobalTable: bindOperation(describeGlobalTableOperation()),
      /** Describes Region-specific settings for a global table. */
      describeGlobalTableSettings: bindOperation(
        describeGlobalTableSettingsOperation(),
      ),
      /** Represents the properties of the import. */
      describeImport: bindOperation(describeImportOperation()),
      /** Returns information about the status of Kinesis streaming. */
      describeKinesisStreamingDestination: bindOperation(
        describeKinesisStreamingDestinationOperation(),
      ),
      /** Returns the current provisioned-capacity quotas for your Amazon Web Services account in a Region, both for the Region as a whole and for any one DynamoDB table that you create there. */
      describeLimits: bindOperation(describeLimitsOperation()),
      /** Returns information about the table, including the current status of the table, when it was created, the primary key schema, and any indexes on the table. */
      describeTable: bindOperation(describeTableOperation()),
      /** Describes auto scaling settings across replicas of the global table at once. */
      describeTableReplicaAutoScaling: bindOperation(
        describeTableReplicaAutoScalingOperation(),
      ),
      /** Gives a description of the Time to Live (TTL) status on the specified table. */
      describeTimeToLive: bindOperation(describeTimeToLiveOperation()),
      /** Stops replication from the DynamoDB table to the Kinesis data stream. This is done without deleting either of the resources. */
      disableKinesisStreamingDestination: bindOperation(
        disableKinesisStreamingDestinationOperation(),
      ),
      /** Starts table data replication to the specified Kinesis data stream at a timestamp chosen during the enable workflow. If this operation doesn't return results immediately, use DescribeKinesisStreamingDestination to check if streaming to the Kinesis data stream is ACTIVE. */
      enableKinesisStreamingDestination: bindOperation(
        enableKinesisStreamingDestinationOperation(),
      ),
      /** This operation allows you to perform reads and singleton writes on data stored in DynamoDB, using PartiQL. */
      executeStatement: bindOperation(executeStatementOperation()),
      /** This operation allows you to perform transactional reads or writes on data stored in DynamoDB, using PartiQL. */
      executeTransaction: bindOperation(executeTransactionOperation()),
      /** Exports table data to an S3 bucket. The table must have point in time recovery enabled, and you can export data from any time within the point in time recovery window. */
      exportTableToPointInTime: bindOperation(
        exportTableToPointInTimeOperation(),
      ),
      /** The GetItem operation returns a set of attributes for the item with the given primary key. If there is no matching item, GetItem does not return any data and there will be no Item element in the response. */
      getItem: bindOperation(getItemOperation()),
      /** Returns the resource-based policy document attached to the resource, which can be a table or stream, in JSON format. */
      getResourcePolicy: bindOperation(getResourcePolicyOperation()),
      /** Imports table data from an S3 bucket. */
      importTable: bindOperation(importTableOperation()),
      /** List DynamoDB backups that are associated with an Amazon Web Services account and weren't made with Amazon Web Services Backup. To list these backups for a given table, specify TableName. ListBackups returns a paginated list of results with at most 1 MB worth of items in a page. You can also specify a maximum number of entries to be returned in a page. */
      listBackups: bindOperation(listBackupsOperation()),
      /** Returns a list of ContributorInsightsSummary for a table and all its global secondary indexes. This call returns one page. Use listContributorInsightsPages to read subsequent pages. */
      listContributorInsights: bindOperation(
        listContributorInsightsOperationDefinition,
      ),
      /** Lists completed exports within the past 90 days, in reverse alphanumeric order of ExportArn. This call returns one page. Use listExportsPages to read subsequent pages. */
      listExports: bindOperation(listExportsOperationDefinition),
      /** Lists all global tables that have a replica in the specified Region. */
      listGlobalTables: bindOperation(listGlobalTablesOperation()),
      /** Lists completed imports within the past 90 days. This call returns one page. Use listImportsPages to read subsequent pages. */
      listImports: bindOperation(listImportsOperationDefinition),
      /** Returns an array of table names associated with the current account and endpoint. The output from ListTables is paginated, with each page returning a maximum of 100 table names. This call returns one page. Use listTablesPages to read subsequent pages. */
      listTables: bindOperation(listTablesOperationDefinition),
      /** List all tags on an Amazon DynamoDB resource. You can call ListTagsOfResource up to 10 times per second, per account. */
      listTagsOfResource: bindOperation(listTagsOfResourceOperation()),
      /** Creates a new item, or replaces an old item with a new item. If an item that has the same primary key as the new item already exists in the specified table, the new item completely replaces the existing item. You can perform a conditional put operation (add a new item if one with the specified primary key doesn't exist), or replace an existing item if it has certain attribute values. You can return the item's attribute values in the same operation, using the ReturnValues parameter. */
      putItem: bindOperation(putItemOperation()),
      /** Attaches a resource-based policy document to the resource, which can be a table or stream. When you attach a resource-based policy using this API, the policy application is eventually consistent . */
      putResourcePolicy: bindOperation(putResourcePolicyOperation()),
      /** You must provide the name of the partition key attribute and a single value for that attribute. Query returns all items with that partition key value. Optionally, you can provide a sort key attribute and use a comparison operator to refine the search results. This call returns one page. Use queryPages to read subsequent pages. */
      query: bindOperation(queryOperationDefinition),
      /** Creates a new table from an existing backup. Any number of users can execute up to 50 concurrent restores (any type of restore) in a given account. */
      restoreTableFromBackup: bindOperation(restoreTableFromBackupOperation()),
      /** Restores the specified table to the specified point in time within EarliestRestorableDateTime and LatestRestorableDateTime. You can restore your table to any point in time in the last 35 days. You can set the recovery period to any value between 1 and 35 days. Any number of users can execute up to 50 concurrent restores (any type of restore) in a given account. */
      restoreTableToPointInTime: bindOperation(
        restoreTableToPointInTimeOperation(),
      ),
      /** The Scan operation returns one or more items and item attributes by accessing every item in a table or a secondary index. To have DynamoDB return fewer items, you can provide a FilterExpression operation. This call returns one page. Use scanPages to read subsequent pages. */
      scan: bindOperation(scanOperationDefinition),
      /** Performs a vector similarity search on a vector index associated with an Amazon DynamoDB table, and returns the most similar items sorted by similarity score based on the distance function configured for the index. */
      searchVectors: bindOperation(searchVectorsOperation()),
      /** Associate a set of tags with an Amazon DynamoDB resource. You can then activate these user-defined tags so that they appear on the Billing and Cost Management console for cost allocation tracking. You can call TagResource up to five times per second, per account. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** TransactGetItems is a synchronous operation that atomically retrieves multiple items from one or more tables (but not from indexes) in a single account and Region. A TransactGetItems call can contain up to 100 TransactGetItem objects, each of which contains a Get structure that specifies an item to retrieve from a table in the account and Region. A call to TransactGetItems cannot retrieve items from tables in more than one Amazon Web Services account or Region. The aggregate size of the items in the transaction cannot exceed 4 MB. */
      transactGetItems: bindOperation(transactGetItemsOperation()),
      /** TransactWriteItems is a synchronous write operation that groups up to 100 action requests. These actions can target items in different tables, but not in different Amazon Web Services accounts or Regions, and no two actions can target the same item. For example, you cannot both ConditionCheck and Update the same item. The aggregate size of the items in the transaction cannot exceed 4 MB. */
      transactWriteItems: bindOperation(transactWriteItemsOperation()),
      /** Removes the association of tags from an Amazon DynamoDB resource. You can call UntagResource up to five times per second, per account. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** UpdateContinuousBackups enables or disables point in time recovery for the specified table. A successful UpdateContinuousBackups call returns the current ContinuousBackupsDescription. Continuous backups are ENABLED on all tables at table creation. If point in time recovery is enabled, PointInTimeRecoveryStatus will be set to ENABLED. */
      updateContinuousBackups: bindOperation(
        updateContinuousBackupsOperation(),
      ),
      /** Updates the status for contributor insights for a specific table or index. CloudWatch Contributor Insights for DynamoDB graphs display the partition key and (if applicable) sort key of frequently accessed items and frequently throttled items in plaintext. If you require the use of Amazon Web Services Key Management Service (KMS) to encrypt this table’s partition key and sort key data with an Amazon Web Services managed key or customer managed key, you should not enable CloudWatch Contributor Insights for DynamoDB for this table. */
      updateContributorInsights: bindOperation(
        updateContributorInsightsOperation(),
      ),
      /** Adds or removes replicas in the specified global table. The global table must already exist to be able to use this operation. Any replica to be added must be empty, have the same name as the global table, have the same key schema, have DynamoDB Streams enabled, and have the same provisioned and maximum write capacity units. */
      updateGlobalTable: bindOperation(updateGlobalTableOperation()),
      /** Updates settings for a global table. */
      updateGlobalTableSettings: bindOperation(
        updateGlobalTableSettingsOperation(),
      ),
      /** Edits an existing item's attributes, or adds a new item to the table if it does not already exist. You can put, delete, or add attribute values. You can also perform a conditional update on an existing item (insert a new attribute name-value pair if it doesn't exist, or replace an existing name-value pair if it has certain expected attribute values). */
      updateItem: bindOperation(updateItemOperation()),
      /** The command to update the Kinesis stream destination. */
      updateKinesisStreamingDestination: bindOperation(
        updateKinesisStreamingDestinationOperation(),
      ),
      /** Modifies the provisioned throughput settings, global secondary indexes, DynamoDB Streams settings, or global table replica settings for a given table. */
      updateTable: bindOperation(updateTableOperation()),
      /** Updates auto scaling settings on your global tables at once. */
      updateTableReplicaAutoScaling: bindOperation(
        updateTableReplicaAutoScalingOperation(),
      ),
      /** The UpdateTimeToLive method enables or disables Time to Live (TTL) for the specified table. A successful UpdateTimeToLive call returns the current TimeToLiveSpecification. It can take up to one hour for the change to fully process. Any additional UpdateTimeToLive calls for the same table during this one hour duration result in a ValidationException. */
      updateTimeToLive: bindOperation(updateTimeToLiveOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listContributorInsightsPages: bindOperationPages(
        listContributorInsightsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listExportsPages: bindOperationPages(listExportsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listImportsPages: bindOperationPages(listImportsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTablesPages: bindOperationPages(listTablesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      queryPages: bindOperationPages(queryOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      scanPages: bindOperationPages(scanOperationDefinition),
    };
  },
);
