import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
import {
  BackupInUseException,
  BackupNotFoundException,
  BatchExecuteStatementInput,
  BatchExecuteStatementOutput,
  BatchGetItemInput,
  BatchGetItemOutput,
  BatchWriteItemInput,
  BatchWriteItemOutput,
  CancelBulkOperationInput,
  CancelBulkOperationOutput,
  ConditionalCheckFailedException,
  ContinuousBackupsUnavailableException,
  CreateBackupInput,
  CreateBackupOutput,
  CreateGlobalTableInput,
  CreateGlobalTableOutput,
  CreateTableInput,
  CreateTableOutput,
  DeleteBackupInput,
  DeleteBackupOutput,
  DeleteItemInput,
  DeleteItemOutput,
  DeleteResourcePolicyInput,
  DeleteResourcePolicyOutput,
  DeleteTableInput,
  DeleteTableOutput,
  DescribeBackupInput,
  DescribeBackupOutput,
  DescribeBulkOperationInput,
  DescribeBulkOperationOutput,
  DescribeContinuousBackupsInput,
  DescribeContinuousBackupsOutput,
  DescribeContributorInsightsInput,
  DescribeContributorInsightsOutput,
  DescribeEndpointsRequest,
  DescribeEndpointsResponse,
  DescribeExportInput,
  DescribeExportOutput,
  DescribeGlobalTableInput,
  DescribeGlobalTableOutput,
  DescribeGlobalTableSettingsInput,
  DescribeGlobalTableSettingsOutput,
  DescribeImportInput,
  DescribeImportOutput,
  DescribeKinesisStreamingDestinationInput,
  DescribeKinesisStreamingDestinationOutput,
  DescribeLimitsInput,
  DescribeLimitsOutput,
  DescribeTableInput,
  DescribeTableOutput,
  DescribeTableReplicaAutoScalingInput,
  DescribeTableReplicaAutoScalingOutput,
  DescribeTimeToLiveInput,
  DescribeTimeToLiveOutput,
  DuplicateItemException,
  ExecuteStatementInput,
  ExecuteStatementOutput,
  ExecuteTransactionInput,
  ExecuteTransactionOutput,
  ExportConflictException,
  ExportNotFoundException,
  ExportTableToPointInTimeInput,
  ExportTableToPointInTimeOutput,
  GetItemInput,
  GetItemOutput,
  GetResourcePolicyInput,
  GetResourcePolicyOutput,
  GlobalTableAlreadyExistsException,
  GlobalTableNotFoundException,
  IdempotentParameterMismatchException,
  ImportConflictException,
  ImportNotFoundException,
  ImportTableInput,
  ImportTableOutput,
  IndexNotFoundException,
  InternalServerError,
  InvalidEndpointException,
  InvalidExportTimeException,
  InvalidRestoreTimeException,
  ItemCollectionSizeLimitExceededException,
  KinesisStreamingDestinationInput,
  KinesisStreamingDestinationOutput,
  LimitExceededException,
  ListBackupsInput,
  ListBackupsOutput,
  ListBulkOperationsInput,
  ListBulkOperationsOutput,
  ListContributorInsightsInput,
  ListContributorInsightsOutput,
  ListExportsInput,
  ListExportsOutput,
  ListGlobalTablesInput,
  ListGlobalTablesOutput,
  ListImportsInput,
  ListImportsOutput,
  ListTablesInput,
  ListTablesOutput,
  ListTagsOfResourceInput,
  ListTagsOfResourceOutput,
  PointInTimeRecoveryUnavailableException,
  PolicyNotFoundException,
  ProvisionedThroughputExceededException,
  PutItemInput,
  PutItemOutput,
  PutResourcePolicyInput,
  PutResourcePolicyOutput,
  QueryInput,
  QueryOutput,
  ReplicaAlreadyExistsException,
  ReplicaNotFoundException,
  ReplicatedWriteConflictException,
  RequestLimitExceeded,
  ResourceInUseException,
  ResourceNotFoundException,
  RestoreTableFromBackupInput,
  RestoreTableFromBackupOutput,
  RestoreTableToPointInTimeInput,
  RestoreTableToPointInTimeOutput,
  ScanInput,
  ScanOutput,
  SearchVectorsInput,
  SearchVectorsOutput,
  StartBulkPutItemsInput,
  StartBulkPutItemsOutput,
  TableAlreadyExistsException,
  TableInUseException,
  TableNotFoundException,
  TagResourceInput,
  ThrottlingException,
  TransactGetItemsInput,
  TransactGetItemsOutput,
  TransactionCanceledException,
  TransactionConflictException,
  TransactionInProgressException,
  TransactWriteItemsInput,
  TransactWriteItemsOutput,
  UntagResourceInput,
  UpdateContinuousBackupsInput,
  UpdateContinuousBackupsOutput,
  UpdateContributorInsightsInput,
  UpdateContributorInsightsOutput,
  UpdateGlobalTableInput,
  UpdateGlobalTableOutput,
  UpdateGlobalTableSettingsInput,
  UpdateGlobalTableSettingsOutput,
  UpdateItemInput,
  UpdateItemOutput,
  UpdateKinesisStreamingDestinationInput,
  UpdateKinesisStreamingDestinationOutput,
  UpdateTableInput,
  UpdateTableOutput,
  UpdateTableReplicaAutoScalingInput,
  UpdateTableReplicaAutoScalingOutput,
  UpdateTimeToLiveInput,
  UpdateTimeToLiveOutput,
} from "./schemas.js";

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
        "ListBulkOperations",
        "ListGlobalTables",
        "ListTables",
        "BatchGetItem",
        "BatchWriteItem",
        "CancelBulkOperation",
        "CreateBackup",
        "CreateGlobalTable",
        "CreateTable",
        "DeleteBackup",
        "DeleteItem",
        "DeleteResourcePolicy",
        "DeleteTable",
        "DescribeBackup",
        "DescribeBulkOperation",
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
        "StartBulkPutItems",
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
  schema: RequestLimitExceeded,
};

const dynamoDbErrorThrottlingException = {
  name: "ThrottlingException",
  code: "Throttling",
  retryable: null,
  schema: ThrottlingException,
};

const dynamoDbErrorInternalServerError = {
  name: "InternalServerError",
  retryable: null,
  schema: InternalServerError,
};

const dynamoDbErrorProvisionedThroughputExceededException = {
  name: "ProvisionedThroughputExceededException",
  retryable: null,
  schema: ProvisionedThroughputExceededException,
};

const dynamoDbErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const dynamoDbErrorInvalidEndpointException = {
  name: "InvalidEndpointException",
  retryable: null,
  schema: InvalidEndpointException,
};

const dynamoDbErrorItemCollectionSizeLimitExceededException = {
  name: "ItemCollectionSizeLimitExceededException",
  retryable: null,
  schema: ItemCollectionSizeLimitExceededException,
};

const dynamoDbErrorReplicatedWriteConflictException = {
  name: "ReplicatedWriteConflictException",
  retryable: {},
  schema: ReplicatedWriteConflictException,
};

const dynamoDbErrorBackupInUseException = {
  name: "BackupInUseException",
  retryable: null,
  schema: BackupInUseException,
};

const dynamoDbErrorContinuousBackupsUnavailableException = {
  name: "ContinuousBackupsUnavailableException",
  retryable: null,
  schema: ContinuousBackupsUnavailableException,
};

const dynamoDbErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: LimitExceededException,
};

const dynamoDbErrorTableInUseException = {
  name: "TableInUseException",
  retryable: null,
  schema: TableInUseException,
};

const dynamoDbErrorTableNotFoundException = {
  name: "TableNotFoundException",
  retryable: null,
  schema: TableNotFoundException,
};

const dynamoDbErrorGlobalTableAlreadyExistsException = {
  name: "GlobalTableAlreadyExistsException",
  retryable: null,
  schema: GlobalTableAlreadyExistsException,
};

const dynamoDbErrorResourceInUseException = {
  name: "ResourceInUseException",
  retryable: null,
  schema: ResourceInUseException,
};

const dynamoDbErrorBackupNotFoundException = {
  name: "BackupNotFoundException",
  retryable: null,
  schema: BackupNotFoundException,
};

const dynamoDbErrorConditionalCheckFailedException = {
  name: "ConditionalCheckFailedException",
  retryable: null,
  schema: ConditionalCheckFailedException,
};

const dynamoDbErrorTransactionConflictException = {
  name: "TransactionConflictException",
  retryable: null,
  schema: TransactionConflictException,
};

const dynamoDbErrorPolicyNotFoundException = {
  name: "PolicyNotFoundException",
  retryable: null,
  schema: PolicyNotFoundException,
};

const dynamoDbErrorExportNotFoundException = {
  name: "ExportNotFoundException",
  retryable: null,
  schema: ExportNotFoundException,
};

const dynamoDbErrorGlobalTableNotFoundException = {
  name: "GlobalTableNotFoundException",
  retryable: null,
  schema: GlobalTableNotFoundException,
};

const dynamoDbErrorImportNotFoundException = {
  name: "ImportNotFoundException",
  retryable: null,
  schema: ImportNotFoundException,
};

const dynamoDbErrorDuplicateItemException = {
  name: "DuplicateItemException",
  retryable: null,
  schema: DuplicateItemException,
};

const dynamoDbErrorIdempotentParameterMismatchException = {
  name: "IdempotentParameterMismatchException",
  retryable: null,
  schema: IdempotentParameterMismatchException,
};

const dynamoDbErrorTransactionCanceledException = {
  name: "TransactionCanceledException",
  retryable: null,
  schema: TransactionCanceledException,
};

const dynamoDbErrorTransactionInProgressException = {
  name: "TransactionInProgressException",
  retryable: null,
  schema: TransactionInProgressException,
};

const dynamoDbErrorExportConflictException = {
  name: "ExportConflictException",
  retryable: null,
  schema: ExportConflictException,
};

const dynamoDbErrorInvalidExportTimeException = {
  name: "InvalidExportTimeException",
  retryable: null,
  schema: InvalidExportTimeException,
};

const dynamoDbErrorPointInTimeRecoveryUnavailableException = {
  name: "PointInTimeRecoveryUnavailableException",
  retryable: null,
  schema: PointInTimeRecoveryUnavailableException,
};

const dynamoDbErrorImportConflictException = {
  name: "ImportConflictException",
  retryable: null,
  schema: ImportConflictException,
};

const dynamoDbErrorTableAlreadyExistsException = {
  name: "TableAlreadyExistsException",
  retryable: null,
  schema: TableAlreadyExistsException,
};

const dynamoDbErrorInvalidRestoreTimeException = {
  name: "InvalidRestoreTimeException",
  retryable: null,
  schema: InvalidRestoreTimeException,
};

const dynamoDbErrorReplicaAlreadyExistsException = {
  name: "ReplicaAlreadyExistsException",
  retryable: null,
  schema: ReplicaAlreadyExistsException,
};

const dynamoDbErrorReplicaNotFoundException = {
  name: "ReplicaNotFoundException",
  retryable: null,
  schema: ReplicaNotFoundException,
};

const dynamoDbErrorIndexNotFoundException = {
  name: "IndexNotFoundException",
  retryable: null,
  schema: IndexNotFoundException,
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
      payload: BatchExecuteStatementInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: BatchExecuteStatementInput,
    output: BatchExecuteStatementOutput,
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
      payload: BatchGetItemInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: BatchGetItemInput,
    output: BatchGetItemOutput,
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
      payload: BatchWriteItemInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: BatchWriteItemInput,
    output: BatchWriteItemOutput,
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

const cancelBulkOperationOperation = () =>
  ({
    name: "CancelBulkOperation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.CancelBulkOperation",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: CancelBulkOperationInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CancelBulkOperationInput,
    output: CancelBulkOperationOutput,
    errors: [
      dynamoDbErrorResourceNotFoundException,
      dynamoDbErrorInvalidEndpointException,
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
      payload: CreateBackupInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateBackupInput,
    output: CreateBackupOutput,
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
      payload: CreateGlobalTableInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateGlobalTableInput,
    output: CreateGlobalTableOutput,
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
      payload: CreateTableInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateTableInput,
    output: CreateTableOutput,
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
      payload: DeleteBackupInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteBackupInput,
    output: DeleteBackupOutput,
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
      payload: DeleteItemInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteItemInput,
    output: DeleteItemOutput,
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
      payload: DeleteResourcePolicyInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteResourcePolicyInput,
    output: DeleteResourcePolicyOutput,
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
      payload: DeleteTableInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteTableInput,
    output: DeleteTableOutput,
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
      payload: DescribeBackupInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeBackupInput,
    output: DescribeBackupOutput,
    errors: [
      dynamoDbErrorBackupNotFoundException,
      dynamoDbErrorInvalidEndpointException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const describeBulkOperationOperation = () =>
  ({
    name: "DescribeBulkOperation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.DescribeBulkOperation",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: DescribeBulkOperationInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeBulkOperationInput,
    output: DescribeBulkOperationOutput,
    errors: [
      dynamoDbErrorResourceNotFoundException,
      dynamoDbErrorInvalidEndpointException,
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
      payload: DescribeContinuousBackupsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeContinuousBackupsInput,
    output: DescribeContinuousBackupsOutput,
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
      payload: DescribeContributorInsightsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeContributorInsightsInput,
    output: DescribeContributorInsightsOutput,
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
      payload: DescribeEndpointsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeEndpointsRequest,
    output: DescribeEndpointsResponse,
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
      payload: DescribeExportInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeExportInput,
    output: DescribeExportOutput,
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
      payload: DescribeGlobalTableInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeGlobalTableInput,
    output: DescribeGlobalTableOutput,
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
      payload: DescribeGlobalTableSettingsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeGlobalTableSettingsInput,
    output: DescribeGlobalTableSettingsOutput,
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
      payload: DescribeImportInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeImportInput,
    output: DescribeImportOutput,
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
      payload: DescribeKinesisStreamingDestinationInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeKinesisStreamingDestinationInput,
    output: DescribeKinesisStreamingDestinationOutput,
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
      payload: DescribeLimitsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeLimitsInput,
    output: DescribeLimitsOutput,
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
      payload: DescribeTableInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeTableInput,
    output: DescribeTableOutput,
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
      payload: DescribeTableReplicaAutoScalingInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeTableReplicaAutoScalingInput,
    output: DescribeTableReplicaAutoScalingOutput,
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
      payload: DescribeTimeToLiveInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeTimeToLiveInput,
    output: DescribeTimeToLiveOutput,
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
      payload: KinesisStreamingDestinationInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: KinesisStreamingDestinationInput,
    output: KinesisStreamingDestinationOutput,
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
      payload: KinesisStreamingDestinationInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: KinesisStreamingDestinationInput,
    output: KinesisStreamingDestinationOutput,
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
      payload: ExecuteStatementInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ExecuteStatementInput,
    output: ExecuteStatementOutput,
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
      payload: ExecuteTransactionInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ExecuteTransactionInput,
    output: ExecuteTransactionOutput,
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
      payload: ExportTableToPointInTimeInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ExportTableToPointInTimeInput,
    output: ExportTableToPointInTimeOutput,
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
      payload: GetItemInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetItemInput,
    output: GetItemOutput,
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
      payload: GetResourcePolicyInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetResourcePolicyInput,
    output: GetResourcePolicyOutput,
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
      payload: ImportTableInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ImportTableInput,
    output: ImportTableOutput,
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
      payload: ListBackupsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListBackupsInput,
    output: ListBackupsOutput,
    errors: [
      dynamoDbErrorInvalidEndpointException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const listBulkOperationsOperation = () =>
  ({
    name: "ListBulkOperations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.ListBulkOperations",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListBulkOperationsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListBulkOperationsInput,
    output: ListBulkOperationsOutput,
    errors: [dynamoDbErrorInvalidEndpointException],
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
      payload: ListContributorInsightsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListContributorInsightsInput,
    output: ListContributorInsightsOutput,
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
      payload: ListExportsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListExportsInput,
    output: ListExportsOutput,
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
      payload: ListGlobalTablesInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListGlobalTablesInput,
    output: ListGlobalTablesOutput,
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
      payload: ListImportsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListImportsInput,
    output: ListImportsOutput,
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
      payload: ListTablesInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListTablesInput,
    output: ListTablesOutput,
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
      payload: ListTagsOfResourceInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListTagsOfResourceInput,
    output: ListTagsOfResourceOutput,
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
      payload: PutItemInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: PutItemInput,
    output: PutItemOutput,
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
      payload: PutResourcePolicyInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: PutResourcePolicyInput,
    output: PutResourcePolicyOutput,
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
      payload: QueryInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: QueryInput,
    output: QueryOutput,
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
      payload: RestoreTableFromBackupInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: RestoreTableFromBackupInput,
    output: RestoreTableFromBackupOutput,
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
      payload: RestoreTableToPointInTimeInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: RestoreTableToPointInTimeInput,
    output: RestoreTableToPointInTimeOutput,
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
      payload: ScanInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ScanInput,
    output: ScanOutput,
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
      payload: SearchVectorsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: SearchVectorsInput,
    output: SearchVectorsOutput,
    errors: [
      dynamoDbErrorRequestLimitExceeded,
      dynamoDbErrorResourceNotFoundException,
      dynamoDbErrorThrottlingException,
      dynamoDbErrorInternalServerError,
    ],
  }) as const;

const startBulkPutItemsOperation = () =>
  ({
    name: "StartBulkPutItems",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDB_20120810.StartBulkPutItems",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: StartBulkPutItemsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: StartBulkPutItemsInput,
    output: StartBulkPutItemsOutput,
    errors: [
      dynamoDbErrorIdempotentParameterMismatchException,
      dynamoDbErrorLimitExceededException,
      dynamoDbErrorResourceInUseException,
      dynamoDbErrorResourceNotFoundException,
      dynamoDbErrorInvalidEndpointException,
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
      payload: TagResourceInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: TagResourceInput,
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
      payload: TransactGetItemsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: TransactGetItemsInput,
    output: TransactGetItemsOutput,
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
      payload: TransactWriteItemsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: TransactWriteItemsInput,
    output: TransactWriteItemsOutput,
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
      payload: UntagResourceInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UntagResourceInput,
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
      payload: UpdateContinuousBackupsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateContinuousBackupsInput,
    output: UpdateContinuousBackupsOutput,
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
      payload: UpdateContributorInsightsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateContributorInsightsInput,
    output: UpdateContributorInsightsOutput,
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
      payload: UpdateGlobalTableInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateGlobalTableInput,
    output: UpdateGlobalTableOutput,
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
      payload: UpdateGlobalTableSettingsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateGlobalTableSettingsInput,
    output: UpdateGlobalTableSettingsOutput,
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
      payload: UpdateItemInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateItemInput,
    output: UpdateItemOutput,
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
      payload: UpdateKinesisStreamingDestinationInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateKinesisStreamingDestinationInput,
    output: UpdateKinesisStreamingDestinationOutput,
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
      payload: UpdateTableInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateTableInput,
    output: UpdateTableOutput,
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
      payload: UpdateTableReplicaAutoScalingInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateTableReplicaAutoScalingInput,
    output: UpdateTableReplicaAutoScalingOutput,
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
      payload: UpdateTimeToLiveInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateTimeToLiveInput,
    output: UpdateTimeToLiveOutput,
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
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(batchExecuteStatementOperation()),
  );

/** The BatchGetItem operation returns the attributes of one or more items from one or more tables. You identify requested items by primary key. */
export const makeBatchGetItem = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(batchGetItemOperation()),
  );

/** The BatchWriteItem operation puts or deletes multiple items in one or more tables. A single call to BatchWriteItem can transmit up to 16MB of data over the network, consisting of up to 25 item put or delete operations. While individual items can be up to 400 KB once stored, it's important to note that an item's representation might be greater than 400KB while being sent in DynamoDB's JSON format for the API call. For more details on this distinction, see Naming Rules and Data Types. */
export const makeBatchWriteItem = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(batchWriteItemOperation()),
  );

/** Cancels an in-progress bulk operation asynchronously. Cancellation doesn't remove items that the operation has already written. Use DescribeBulkOperation to monitor the operation until it reaches a terminal status. */
export const makeCancelBulkOperation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(cancelBulkOperationOperation()),
  );

/** Creates a backup for an existing table. */
export const makeCreateBackup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(createBackupOperation()),
  );

/** Creates a global table from an existing table. A global table creates a replication relationship between two or more DynamoDB tables with the same table name in the provided Regions. */
export const makeCreateGlobalTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(createGlobalTableOperation()),
  );

/** The CreateTable operation adds a new table to your account. In an Amazon Web Services account, table names must be unique within each Region. That is, you can have two tables with same name if you create the tables in different Regions. */
export const makeCreateTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(createTableOperation()),
  );

/** Deletes an existing backup of a table. */
export const makeDeleteBackup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(deleteBackupOperation()),
  );

/** Deletes a single item in a table by primary key. You can perform a conditional delete operation that deletes the item if it exists, or if it has an expected attribute value. */
export const makeDeleteItem = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(deleteItemOperation()),
  );

/** Deletes the resource-based policy attached to the resource, which can be a table or stream. */
export const makeDeleteResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(deleteResourcePolicyOperation()),
  );

/** The DeleteTable operation deletes a table and all of its items. After a DeleteTable request, the specified table is in the DELETING state until DynamoDB completes the deletion. If the table is in the ACTIVE state, you can delete it. If a table is in CREATING or UPDATING states, then DynamoDB returns a ResourceInUseException. If the specified table does not exist, DynamoDB returns a ResourceNotFoundException. If table is already in the DELETING state, no error is returned. */
export const makeDeleteTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(deleteTableOperation()),
  );

/** Describes an existing backup of a table. */
export const makeDescribeBackup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(describeBackupOperation()),
  );

/** Describes the specified bulk operation. */
export const makeDescribeBulkOperation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(describeBulkOperationOperation()),
  );

/** Checks the status of continuous backups and point in time recovery on the specified table. Continuous backups are ENABLED on all tables at table creation. If point in time recovery is enabled, PointInTimeRecoveryStatus will be set to ENABLED. */
export const makeDescribeContinuousBackups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(describeContinuousBackupsOperation()),
  );

/** Returns information about contributor insights for a given table or global secondary index. */
export const makeDescribeContributorInsights = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(describeContributorInsightsOperation()),
  );

/** Returns the regional endpoint information. For more information on policy permissions, please see Internetwork traffic privacy. */
export const makeDescribeEndpoints = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(describeEndpointsOperation()),
  );

/** Describes an existing table export. */
export const makeDescribeExport = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(describeExportOperation()),
  );

/** Returns information about the specified global table. */
export const makeDescribeGlobalTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(describeGlobalTableOperation()),
  );

/** Describes Region-specific settings for a global table. */
export const makeDescribeGlobalTableSettings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(describeGlobalTableSettingsOperation()),
  );

/** Represents the properties of the import. */
export const makeDescribeImport = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(describeImportOperation()),
  );

/** Returns information about the status of Kinesis streaming. */
export const makeDescribeKinesisStreamingDestination = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(
      describeKinesisStreamingDestinationOperation(),
    ),
  );

/** Returns the current provisioned-capacity quotas for your Amazon Web Services account in a Region, both for the Region as a whole and for any one DynamoDB table that you create there. */
export const makeDescribeLimits = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(describeLimitsOperation()),
  );

/** Returns information about the table, including the current status of the table, when it was created, the primary key schema, and any indexes on the table. */
export const makeDescribeTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(describeTableOperation()),
  );

/** Describes auto scaling settings across replicas of the global table at once. */
export const makeDescribeTableReplicaAutoScaling = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(
      describeTableReplicaAutoScalingOperation(),
    ),
  );

/** Gives a description of the Time to Live (TTL) status on the specified table. */
export const makeDescribeTimeToLive = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(describeTimeToLiveOperation()),
  );

/** Stops replication from the DynamoDB table to the Kinesis data stream. This is done without deleting either of the resources. */
export const makeDisableKinesisStreamingDestination = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(
      disableKinesisStreamingDestinationOperation(),
    ),
  );

/** Starts table data replication to the specified Kinesis data stream at a timestamp chosen during the enable workflow. If this operation doesn't return results immediately, use DescribeKinesisStreamingDestination to check if streaming to the Kinesis data stream is ACTIVE. */
export const makeEnableKinesisStreamingDestination = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(
      enableKinesisStreamingDestinationOperation(),
    ),
  );

/** This operation allows you to perform reads and singleton writes on data stored in DynamoDB, using PartiQL. */
export const makeExecuteStatement = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(executeStatementOperation()),
  );

/** This operation allows you to perform transactional reads or writes on data stored in DynamoDB, using PartiQL. */
export const makeExecuteTransaction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(executeTransactionOperation()),
  );

/** Exports table data to an S3 bucket. The table must have point in time recovery enabled, and you can export data from any time within the point in time recovery window. */
export const makeExportTableToPointInTime = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(exportTableToPointInTimeOperation()),
  );

/** The GetItem operation returns a set of attributes for the item with the given primary key. If there is no matching item, GetItem does not return any data and there will be no Item element in the response. */
export const makeGetItem = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(getItemOperation()),
  );

/** Returns the resource-based policy document attached to the resource, which can be a table or stream, in JSON format. */
export const makeGetResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(getResourcePolicyOperation()),
  );

/** Imports table data from an S3 bucket. */
export const makeImportTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(importTableOperation()),
  );

/** List DynamoDB backups that are associated with an Amazon Web Services account and weren't made with Amazon Web Services Backup. To list these backups for a given table, specify TableName. ListBackups returns a paginated list of results with at most 1 MB worth of items in a page. You can also specify a maximum number of entries to be returned in a page. */
export const makeListBackups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(listBackupsOperation()),
  );

/** Lists bulk operations that started within the past 90 days for the current Amazon Web Services account and Amazon Web Services Region, with the most recent operations first. Results are paginated. Use the NextToken parameter to retrieve additional results. This call returns one page. Use listBulkOperationsPages to read subsequent pages. */
export const makeListBulkOperations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(listBulkOperationsOperation()),
  );

/** Returns a list of ContributorInsightsSummary for a table and all its global secondary indexes. This call returns one page. Use listContributorInsightsPages to read subsequent pages. */
export const makeListContributorInsights = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(listContributorInsightsOperation()),
  );

/** Lists completed exports within the past 90 days, in reverse alphanumeric order of ExportArn. This call returns one page. Use listExportsPages to read subsequent pages. */
export const makeListExports = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(listExportsOperation()),
  );

/** Lists all global tables that have a replica in the specified Region. */
export const makeListGlobalTables = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(listGlobalTablesOperation()),
  );

/** Lists completed imports within the past 90 days. This call returns one page. Use listImportsPages to read subsequent pages. */
export const makeListImports = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(listImportsOperation()),
  );

/** Returns an array of table names associated with the current account and endpoint. The output from ListTables is paginated, with each page returning a maximum of 100 table names. This call returns one page. Use listTablesPages to read subsequent pages. */
export const makeListTables = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(listTablesOperation()),
  );

/** List all tags on an Amazon DynamoDB resource. You can call ListTagsOfResource up to 10 times per second, per account. */
export const makeListTagsOfResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(listTagsOfResourceOperation()),
  );

/** Creates a new item, or replaces an old item with a new item. If an item that has the same primary key as the new item already exists in the specified table, the new item completely replaces the existing item. You can perform a conditional put operation (add a new item if one with the specified primary key doesn't exist), or replace an existing item if it has certain attribute values. You can return the item's attribute values in the same operation, using the ReturnValues parameter. */
export const makePutItem = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(putItemOperation()),
  );

/** Attaches a resource-based policy document to the resource, which can be a table or stream. When you attach a resource-based policy using this API, the policy application is eventually consistent . */
export const makePutResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(putResourcePolicyOperation()),
  );

/** You must provide the name of the partition key attribute and a single value for that attribute. Query returns all items with that partition key value. Optionally, you can provide a sort key attribute and use a comparison operator to refine the search results. This call returns one page. Use queryPages to read subsequent pages. */
export const makeQuery = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(queryOperation()),
  );

/** Creates a new table from an existing backup. Any number of users can execute up to 50 concurrent restores (any type of restore) in a given account. */
export const makeRestoreTableFromBackup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(restoreTableFromBackupOperation()),
  );

/** Restores the specified table to the specified point in time within EarliestRestorableDateTime and LatestRestorableDateTime. You can restore your table to any point in time in the last 35 days. You can set the recovery period to any value between 1 and 35 days. Any number of users can execute up to 50 concurrent restores (any type of restore) in a given account. */
export const makeRestoreTableToPointInTime = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(restoreTableToPointInTimeOperation()),
  );

/** The Scan operation returns one or more items and item attributes by accessing every item in a table or a secondary index. To have DynamoDB return fewer items, you can provide a FilterExpression operation. This call returns one page. Use scanPages to read subsequent pages. */
export const makeScan = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(scanOperation()),
  );

/** Performs a vector similarity search on a vector index associated with an Amazon DynamoDB table, and returns the most similar items sorted by similarity score based on the distance function configured for the index. */
export const makeSearchVectors = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(searchVectorsOperation()),
  );

/** Starts an asynchronous bulk operation that reads items from Amazon S3 and writes them to an existing DynamoDB table, so you can efficiently load or migrate large datasets. */
export const makeStartBulkPutItems = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(startBulkPutItemsOperation()),
  );

/** Associate a set of tags with an Amazon DynamoDB resource. You can then activate these user-defined tags so that they appear on the Billing and Cost Management console for cost allocation tracking. You can call TagResource up to five times per second, per account. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(tagResourceOperation()),
  );

/** TransactGetItems is a synchronous operation that atomically retrieves multiple items from one or more tables (but not from indexes) in a single account and Region. A TransactGetItems call can contain up to 100 TransactGetItem objects, each of which contains a Get structure that specifies an item to retrieve from a table in the account and Region. A call to TransactGetItems cannot retrieve items from tables in more than one Amazon Web Services account or Region. The aggregate size of the items in the transaction cannot exceed 4 MB. */
export const makeTransactGetItems = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(transactGetItemsOperation()),
  );

/** TransactWriteItems is a synchronous write operation that groups up to 100 action requests. These actions can target items in different tables, but not in different Amazon Web Services accounts or Regions, and no two actions can target the same item. For example, you cannot both ConditionCheck and Update the same item. The aggregate size of the items in the transaction cannot exceed 4 MB. */
export const makeTransactWriteItems = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(transactWriteItemsOperation()),
  );

/** Removes the association of tags from an Amazon DynamoDB resource. You can call UntagResource up to five times per second, per account. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(untagResourceOperation()),
  );

/** UpdateContinuousBackups enables or disables point in time recovery for the specified table. A successful UpdateContinuousBackups call returns the current ContinuousBackupsDescription. Continuous backups are ENABLED on all tables at table creation. If point in time recovery is enabled, PointInTimeRecoveryStatus will be set to ENABLED. */
export const makeUpdateContinuousBackups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(updateContinuousBackupsOperation()),
  );

/** Updates the status for contributor insights for a specific table or index. CloudWatch Contributor Insights for DynamoDB graphs display the partition key and (if applicable) sort key of frequently accessed items and frequently throttled items in plaintext. If you require the use of Amazon Web Services Key Management Service (KMS) to encrypt this table’s partition key and sort key data with an Amazon Web Services managed key or customer managed key, you should not enable CloudWatch Contributor Insights for DynamoDB for this table. */
export const makeUpdateContributorInsights = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(updateContributorInsightsOperation()),
  );

/** Adds or removes replicas in the specified global table. The global table must already exist to be able to use this operation. Any replica to be added must be empty, have the same name as the global table, have the same key schema, have DynamoDB Streams enabled, and have the same provisioned and maximum write capacity units. */
export const makeUpdateGlobalTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(updateGlobalTableOperation()),
  );

/** Updates settings for a global table. */
export const makeUpdateGlobalTableSettings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(updateGlobalTableSettingsOperation()),
  );

/** Edits an existing item's attributes, or adds a new item to the table if it does not already exist. You can put, delete, or add attribute values. You can also perform a conditional update on an existing item (insert a new attribute name-value pair if it doesn't exist, or replace an existing name-value pair if it has certain expected attribute values). */
export const makeUpdateItem = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(updateItemOperation()),
  );

/** The command to update the Kinesis stream destination. */
export const makeUpdateKinesisStreamingDestination = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(
      updateKinesisStreamingDestinationOperation(),
    ),
  );

/** Modifies the provisioned throughput settings, global secondary indexes, DynamoDB Streams settings, or global table replica settings for a given table. */
export const makeUpdateTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(updateTableOperation()),
  );

/** Updates auto scaling settings on your global tables at once. */
export const makeUpdateTableReplicaAutoScaling = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(
      updateTableReplicaAutoScalingOperation(),
    ),
  );

/** The UpdateTimeToLive method enables or disables Time to Live (TTL) for the specified table. A successful UpdateTimeToLive call returns the current TimeToLiveSpecification. It can take up to one hour for the change to fully process. Any additional UpdateTimeToLive calls for the same table during this one hour duration result in a ValidationException. */
export const makeUpdateTimeToLive = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dynamoDbService)(updateTimeToLiveOperation()),
  );

/** The makeDynamoDBClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeDynamoDBClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(dynamoDbService);
  const bindOperationPages = aws.bindOperationPages(dynamoDbService);
  const listBulkOperationsOperationDefinition = listBulkOperationsOperation();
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
    /** Cancels an in-progress bulk operation asynchronously. Cancellation doesn't remove items that the operation has already written. Use DescribeBulkOperation to monitor the operation until it reaches a terminal status. */
    cancelBulkOperation: bindOperation(cancelBulkOperationOperation()),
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
    /** Describes the specified bulk operation. */
    describeBulkOperation: bindOperation(describeBulkOperationOperation()),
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
    /** Lists bulk operations that started within the past 90 days for the current Amazon Web Services account and Amazon Web Services Region, with the most recent operations first. Results are paginated. Use the NextToken parameter to retrieve additional results. This call returns one page. Use listBulkOperationsPages to read subsequent pages. */
    listBulkOperations: bindOperation(listBulkOperationsOperationDefinition),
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
    /** Starts an asynchronous bulk operation that reads items from Amazon S3 and writes them to an existing DynamoDB table, so you can efficiently load or migrate large datasets. */
    startBulkPutItems: bindOperation(startBulkPutItemsOperation()),
    /** Associate a set of tags with an Amazon DynamoDB resource. You can then activate these user-defined tags so that they appear on the Billing and Cost Management console for cost allocation tracking. You can call TagResource up to five times per second, per account. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** TransactGetItems is a synchronous operation that atomically retrieves multiple items from one or more tables (but not from indexes) in a single account and Region. A TransactGetItems call can contain up to 100 TransactGetItem objects, each of which contains a Get structure that specifies an item to retrieve from a table in the account and Region. A call to TransactGetItems cannot retrieve items from tables in more than one Amazon Web Services account or Region. The aggregate size of the items in the transaction cannot exceed 4 MB. */
    transactGetItems: bindOperation(transactGetItemsOperation()),
    /** TransactWriteItems is a synchronous write operation that groups up to 100 action requests. These actions can target items in different tables, but not in different Amazon Web Services accounts or Regions, and no two actions can target the same item. For example, you cannot both ConditionCheck and Update the same item. The aggregate size of the items in the transaction cannot exceed 4 MB. */
    transactWriteItems: bindOperation(transactWriteItemsOperation()),
    /** Removes the association of tags from an Amazon DynamoDB resource. You can call UntagResource up to five times per second, per account. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** UpdateContinuousBackups enables or disables point in time recovery for the specified table. A successful UpdateContinuousBackups call returns the current ContinuousBackupsDescription. Continuous backups are ENABLED on all tables at table creation. If point in time recovery is enabled, PointInTimeRecoveryStatus will be set to ENABLED. */
    updateContinuousBackups: bindOperation(updateContinuousBackupsOperation()),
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
    listBulkOperationsPages: bindOperationPages(
      listBulkOperationsOperationDefinition,
    ),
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
});
