import { AwsClient } from "@nomoss/aws";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws/http-operation";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import { HttpApiSchema } from "effect/http-api";
import {
  BackupInUseException,
  BackupNotFoundException,
  BatchExecuteStatementInput,
  BatchExecuteStatementOutput,
  BatchGetItemInput,
  BatchGetItemOutput,
  BatchWriteItemInput,
  BatchWriteItemOutput,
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
};

const dynamoDbErrors = {
  RequestLimitExceeded: {
    name: "RequestLimitExceeded",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: RequestLimitExceeded,
  },
  ThrottlingException: {
    name: "ThrottlingException",
    code: "Throttling",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ThrottlingException,
  },
  InternalServerError: {
    name: "InternalServerError",
    fault: "server",
    httpStatus: 500,
    retryable: null,
    schema: InternalServerError,
  },
  ProvisionedThroughputExceededException: {
    name: "ProvisionedThroughputExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ProvisionedThroughputExceededException,
  },
  ResourceNotFoundException: {
    name: "ResourceNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ResourceNotFoundException,
  },
  InvalidEndpointException: {
    name: "InvalidEndpointException",
    fault: "client",
    httpStatus: 421,
    retryable: null,
    schema: InvalidEndpointException,
  },
  ItemCollectionSizeLimitExceededException: {
    name: "ItemCollectionSizeLimitExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ItemCollectionSizeLimitExceededException,
  },
  ReplicatedWriteConflictException: {
    name: "ReplicatedWriteConflictException",
    fault: "client",
    httpStatus: 400,
    retryable: {},
    schema: ReplicatedWriteConflictException,
  },
  BackupInUseException: {
    name: "BackupInUseException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: BackupInUseException,
  },
  ContinuousBackupsUnavailableException: {
    name: "ContinuousBackupsUnavailableException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ContinuousBackupsUnavailableException,
  },
  LimitExceededException: {
    name: "LimitExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: LimitExceededException,
  },
  TableInUseException: {
    name: "TableInUseException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: TableInUseException,
  },
  TableNotFoundException: {
    name: "TableNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: TableNotFoundException,
  },
  GlobalTableAlreadyExistsException: {
    name: "GlobalTableAlreadyExistsException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: GlobalTableAlreadyExistsException,
  },
  ResourceInUseException: {
    name: "ResourceInUseException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ResourceInUseException,
  },
  BackupNotFoundException: {
    name: "BackupNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: BackupNotFoundException,
  },
  ConditionalCheckFailedException: {
    name: "ConditionalCheckFailedException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ConditionalCheckFailedException,
  },
  TransactionConflictException: {
    name: "TransactionConflictException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: TransactionConflictException,
  },
  PolicyNotFoundException: {
    name: "PolicyNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: PolicyNotFoundException,
  },
  ExportNotFoundException: {
    name: "ExportNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ExportNotFoundException,
  },
  GlobalTableNotFoundException: {
    name: "GlobalTableNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: GlobalTableNotFoundException,
  },
  ImportNotFoundException: {
    name: "ImportNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ImportNotFoundException,
  },
  DuplicateItemException: {
    name: "DuplicateItemException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DuplicateItemException,
  },
  IdempotentParameterMismatchException: {
    name: "IdempotentParameterMismatchException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: IdempotentParameterMismatchException,
  },
  TransactionCanceledException: {
    name: "TransactionCanceledException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: TransactionCanceledException,
  },
  TransactionInProgressException: {
    name: "TransactionInProgressException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: TransactionInProgressException,
  },
  ExportConflictException: {
    name: "ExportConflictException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ExportConflictException,
  },
  InvalidExportTimeException: {
    name: "InvalidExportTimeException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidExportTimeException,
  },
  PointInTimeRecoveryUnavailableException: {
    name: "PointInTimeRecoveryUnavailableException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: PointInTimeRecoveryUnavailableException,
  },
  ImportConflictException: {
    name: "ImportConflictException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ImportConflictException,
  },
  TableAlreadyExistsException: {
    name: "TableAlreadyExistsException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: TableAlreadyExistsException,
  },
  InvalidRestoreTimeException: {
    name: "InvalidRestoreTimeException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidRestoreTimeException,
  },
  ReplicaAlreadyExistsException: {
    name: "ReplicaAlreadyExistsException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ReplicaAlreadyExistsException,
  },
  ReplicaNotFoundException: {
    name: "ReplicaNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ReplicaNotFoundException,
  },
  IndexNotFoundException: {
    name: "IndexNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: IndexNotFoundException,
  },
};

const batchExecuteStatementOperation = {
  name: "BatchExecuteStatement",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.BatchExecuteStatement",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: BatchExecuteStatementInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: BatchExecuteStatementInput,
  output: BatchExecuteStatementOutput,
  errors: [
    dynamoDbErrors.RequestLimitExceeded,
    dynamoDbErrors.ThrottlingException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const batchGetItemOperation = {
  name: "BatchGetItem",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.BatchGetItem",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: BatchGetItemInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: BatchGetItemInput,
  output: BatchGetItemOutput,
  errors: [
    dynamoDbErrors.ProvisionedThroughputExceededException,
    dynamoDbErrors.RequestLimitExceeded,
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.ThrottlingException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const batchWriteItemOperation = {
  name: "BatchWriteItem",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.BatchWriteItem",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: BatchWriteItemInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: BatchWriteItemInput,
  output: BatchWriteItemOutput,
  errors: [
    dynamoDbErrors.ItemCollectionSizeLimitExceededException,
    dynamoDbErrors.ProvisionedThroughputExceededException,
    dynamoDbErrors.ReplicatedWriteConflictException,
    dynamoDbErrors.RequestLimitExceeded,
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.ThrottlingException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const createBackupOperation = {
  name: "CreateBackup",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.CreateBackup",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateBackupInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: CreateBackupInput,
  output: CreateBackupOutput,
  errors: [
    dynamoDbErrors.BackupInUseException,
    dynamoDbErrors.ContinuousBackupsUnavailableException,
    dynamoDbErrors.LimitExceededException,
    dynamoDbErrors.TableInUseException,
    dynamoDbErrors.TableNotFoundException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const createGlobalTableOperation = {
  name: "CreateGlobalTable",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.CreateGlobalTable",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateGlobalTableInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: CreateGlobalTableInput,
  output: CreateGlobalTableOutput,
  errors: [
    dynamoDbErrors.GlobalTableAlreadyExistsException,
    dynamoDbErrors.LimitExceededException,
    dynamoDbErrors.TableNotFoundException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const createTableOperation = {
  name: "CreateTable",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.CreateTable",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateTableInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: CreateTableInput,
  output: CreateTableOutput,
  errors: [
    dynamoDbErrors.LimitExceededException,
    dynamoDbErrors.ResourceInUseException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const deleteBackupOperation = {
  name: "DeleteBackup",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.DeleteBackup",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteBackupInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DeleteBackupInput,
  output: DeleteBackupOutput,
  errors: [
    dynamoDbErrors.BackupInUseException,
    dynamoDbErrors.BackupNotFoundException,
    dynamoDbErrors.LimitExceededException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const deleteItemOperation = {
  name: "DeleteItem",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.DeleteItem",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteItemInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DeleteItemInput,
  output: DeleteItemOutput,
  errors: [
    dynamoDbErrors.ConditionalCheckFailedException,
    dynamoDbErrors.ItemCollectionSizeLimitExceededException,
    dynamoDbErrors.ProvisionedThroughputExceededException,
    dynamoDbErrors.ReplicatedWriteConflictException,
    dynamoDbErrors.RequestLimitExceeded,
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.ThrottlingException,
    dynamoDbErrors.TransactionConflictException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const deleteResourcePolicyOperation = {
  name: "DeleteResourcePolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.DeleteResourcePolicy",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteResourcePolicyInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DeleteResourcePolicyInput,
  output: DeleteResourcePolicyOutput,
  errors: [
    dynamoDbErrors.LimitExceededException,
    dynamoDbErrors.PolicyNotFoundException,
    dynamoDbErrors.ResourceInUseException,
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const deleteTableOperation = {
  name: "DeleteTable",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.DeleteTable",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteTableInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DeleteTableInput,
  output: DeleteTableOutput,
  errors: [
    dynamoDbErrors.LimitExceededException,
    dynamoDbErrors.ResourceInUseException,
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const describeBackupOperation = {
  name: "DescribeBackup",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.DescribeBackup",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeBackupInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DescribeBackupInput,
  output: DescribeBackupOutput,
  errors: [
    dynamoDbErrors.BackupNotFoundException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const describeContinuousBackupsOperation = {
  name: "DescribeContinuousBackups",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.DescribeContinuousBackups",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeContinuousBackupsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DescribeContinuousBackupsInput,
  output: DescribeContinuousBackupsOutput,
  errors: [
    dynamoDbErrors.TableNotFoundException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const describeContributorInsightsOperation = {
  name: "DescribeContributorInsights",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.DescribeContributorInsights",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeContributorInsightsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DescribeContributorInsightsInput,
  output: DescribeContributorInsightsOutput,
  errors: [
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const describeEndpointsOperation = {
  name: "DescribeEndpoints",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.DescribeEndpoints",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeEndpointsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DescribeEndpointsRequest,
  output: DescribeEndpointsResponse,
  errors: [],
} as const;

const describeExportOperation = {
  name: "DescribeExport",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.DescribeExport",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeExportInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DescribeExportInput,
  output: DescribeExportOutput,
  errors: [
    dynamoDbErrors.ExportNotFoundException,
    dynamoDbErrors.LimitExceededException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const describeGlobalTableOperation = {
  name: "DescribeGlobalTable",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.DescribeGlobalTable",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeGlobalTableInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DescribeGlobalTableInput,
  output: DescribeGlobalTableOutput,
  errors: [
    dynamoDbErrors.GlobalTableNotFoundException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const describeGlobalTableSettingsOperation = {
  name: "DescribeGlobalTableSettings",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.DescribeGlobalTableSettings",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeGlobalTableSettingsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DescribeGlobalTableSettingsInput,
  output: DescribeGlobalTableSettingsOutput,
  errors: [
    dynamoDbErrors.GlobalTableNotFoundException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const describeImportOperation = {
  name: "DescribeImport",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.DescribeImport",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeImportInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DescribeImportInput,
  output: DescribeImportOutput,
  errors: [dynamoDbErrors.ImportNotFoundException],
} as const;

const describeKinesisStreamingDestinationOperation = {
  name: "DescribeKinesisStreamingDestination",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.DescribeKinesisStreamingDestination",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeKinesisStreamingDestinationInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DescribeKinesisStreamingDestinationInput,
  output: DescribeKinesisStreamingDestinationOutput,
  errors: [
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const describeLimitsOperation = {
  name: "DescribeLimits",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.DescribeLimits",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeLimitsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DescribeLimitsInput,
  output: DescribeLimitsOutput,
  errors: [
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const describeTableOperation = {
  name: "DescribeTable",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.DescribeTable",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeTableInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DescribeTableInput,
  output: DescribeTableOutput,
  errors: [
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const describeTableReplicaAutoScalingOperation = {
  name: "DescribeTableReplicaAutoScaling",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.DescribeTableReplicaAutoScaling",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeTableReplicaAutoScalingInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DescribeTableReplicaAutoScalingInput,
  output: DescribeTableReplicaAutoScalingOutput,
  errors: [
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const describeTimeToLiveOperation = {
  name: "DescribeTimeToLive",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.DescribeTimeToLive",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeTimeToLiveInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DescribeTimeToLiveInput,
  output: DescribeTimeToLiveOutput,
  errors: [
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const disableKinesisStreamingDestinationOperation = {
  name: "DisableKinesisStreamingDestination",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.DisableKinesisStreamingDestination",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: KinesisStreamingDestinationInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: KinesisStreamingDestinationInput,
  output: KinesisStreamingDestinationOutput,
  errors: [
    dynamoDbErrors.LimitExceededException,
    dynamoDbErrors.ResourceInUseException,
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const enableKinesisStreamingDestinationOperation = {
  name: "EnableKinesisStreamingDestination",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.EnableKinesisStreamingDestination",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: KinesisStreamingDestinationInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: KinesisStreamingDestinationInput,
  output: KinesisStreamingDestinationOutput,
  errors: [
    dynamoDbErrors.LimitExceededException,
    dynamoDbErrors.ResourceInUseException,
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const executeStatementOperation = {
  name: "ExecuteStatement",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.ExecuteStatement",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ExecuteStatementInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: ExecuteStatementInput,
  output: ExecuteStatementOutput,
  errors: [
    dynamoDbErrors.ConditionalCheckFailedException,
    dynamoDbErrors.DuplicateItemException,
    dynamoDbErrors.ItemCollectionSizeLimitExceededException,
    dynamoDbErrors.ProvisionedThroughputExceededException,
    dynamoDbErrors.RequestLimitExceeded,
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.ThrottlingException,
    dynamoDbErrors.TransactionConflictException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const executeTransactionOperation = {
  name: "ExecuteTransaction",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.ExecuteTransaction",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: ["ClientRequestToken"],
  pagination: {},
  requestFields: {
    payload: ExecuteTransactionInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: ExecuteTransactionInput,
  output: ExecuteTransactionOutput,
  errors: [
    dynamoDbErrors.IdempotentParameterMismatchException,
    dynamoDbErrors.ProvisionedThroughputExceededException,
    dynamoDbErrors.RequestLimitExceeded,
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.ThrottlingException,
    dynamoDbErrors.TransactionCanceledException,
    dynamoDbErrors.TransactionInProgressException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const exportTableToPointInTimeOperation = {
  name: "ExportTableToPointInTime",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.ExportTableToPointInTime",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: ["ClientToken"],
  pagination: {},
  requestFields: {
    payload: ExportTableToPointInTimeInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: ExportTableToPointInTimeInput,
  output: ExportTableToPointInTimeOutput,
  errors: [
    dynamoDbErrors.ExportConflictException,
    dynamoDbErrors.InvalidExportTimeException,
    dynamoDbErrors.LimitExceededException,
    dynamoDbErrors.PointInTimeRecoveryUnavailableException,
    dynamoDbErrors.TableNotFoundException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const getItemOperation = {
  name: "GetItem",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.GetItem",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetItemInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: GetItemInput,
  output: GetItemOutput,
  errors: [
    dynamoDbErrors.ProvisionedThroughputExceededException,
    dynamoDbErrors.RequestLimitExceeded,
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.ThrottlingException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const getResourcePolicyOperation = {
  name: "GetResourcePolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.GetResourcePolicy",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetResourcePolicyInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: GetResourcePolicyInput,
  output: GetResourcePolicyOutput,
  errors: [
    dynamoDbErrors.PolicyNotFoundException,
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const importTableOperation = {
  name: "ImportTable",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.ImportTable",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: ["ClientToken"],
  pagination: {},
  requestFields: {
    payload: ImportTableInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: ImportTableInput,
  output: ImportTableOutput,
  errors: [
    dynamoDbErrors.ImportConflictException,
    dynamoDbErrors.LimitExceededException,
    dynamoDbErrors.ResourceInUseException,
  ],
} as const;

const listBackupsOperation = {
  name: "ListBackups",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.ListBackups",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ListBackupsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: ListBackupsInput,
  output: ListBackupsOutput,
  errors: [
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const listContributorInsightsOperation = {
  name: "ListContributorInsights",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.ListContributorInsights",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: ListContributorInsightsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: ListContributorInsightsInput,
  output: ListContributorInsightsOutput,
  errors: [
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const listExportsOperation = {
  name: "ListExports",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.ListExports",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: ListExportsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: ListExportsInput,
  output: ListExportsOutput,
  errors: [
    dynamoDbErrors.LimitExceededException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const listGlobalTablesOperation = {
  name: "ListGlobalTables",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.ListGlobalTables",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ListGlobalTablesInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: ListGlobalTablesInput,
  output: ListGlobalTablesOutput,
  errors: [
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const listImportsOperation = {
  name: "ListImports",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.ListImports",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "PageSize",
  },
  requestFields: {
    payload: ListImportsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: ListImportsInput,
  output: ListImportsOutput,
  errors: [dynamoDbErrors.LimitExceededException],
} as const;

const listTablesOperation = {
  name: "ListTables",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.ListTables",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "ExclusiveStartTableName",
    outputToken: "LastEvaluatedTableName",
    items: "TableNames",
    pageSize: "Limit",
  },
  requestFields: {
    payload: ListTablesInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: ListTablesInput,
  output: ListTablesOutput,
  errors: [
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const listTagsOfResourceOperation = {
  name: "ListTagsOfResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.ListTagsOfResource",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ListTagsOfResourceInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: ListTagsOfResourceInput,
  output: ListTagsOfResourceOutput,
  errors: [
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const putItemOperation = {
  name: "PutItem",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.PutItem",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutItemInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: PutItemInput,
  output: PutItemOutput,
  errors: [
    dynamoDbErrors.ConditionalCheckFailedException,
    dynamoDbErrors.ItemCollectionSizeLimitExceededException,
    dynamoDbErrors.ProvisionedThroughputExceededException,
    dynamoDbErrors.ReplicatedWriteConflictException,
    dynamoDbErrors.RequestLimitExceeded,
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.ThrottlingException,
    dynamoDbErrors.TransactionConflictException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const putResourcePolicyOperation = {
  name: "PutResourcePolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.PutResourcePolicy",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutResourcePolicyInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: PutResourcePolicyInput,
  output: PutResourcePolicyOutput,
  errors: [
    dynamoDbErrors.LimitExceededException,
    dynamoDbErrors.PolicyNotFoundException,
    dynamoDbErrors.ResourceInUseException,
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const queryOperation = {
  name: "Query",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.Query",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "ExclusiveStartKey",
    outputToken: "LastEvaluatedKey",
    items: "Items",
    pageSize: "Limit",
  },
  requestFields: {
    payload: QueryInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: QueryInput,
  output: QueryOutput,
  errors: [
    dynamoDbErrors.ProvisionedThroughputExceededException,
    dynamoDbErrors.RequestLimitExceeded,
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.ThrottlingException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const restoreTableFromBackupOperation = {
  name: "RestoreTableFromBackup",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.RestoreTableFromBackup",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: RestoreTableFromBackupInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: RestoreTableFromBackupInput,
  output: RestoreTableFromBackupOutput,
  errors: [
    dynamoDbErrors.BackupInUseException,
    dynamoDbErrors.BackupNotFoundException,
    dynamoDbErrors.LimitExceededException,
    dynamoDbErrors.TableAlreadyExistsException,
    dynamoDbErrors.TableInUseException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const restoreTableToPointInTimeOperation = {
  name: "RestoreTableToPointInTime",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.RestoreTableToPointInTime",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: RestoreTableToPointInTimeInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: RestoreTableToPointInTimeInput,
  output: RestoreTableToPointInTimeOutput,
  errors: [
    dynamoDbErrors.InvalidRestoreTimeException,
    dynamoDbErrors.LimitExceededException,
    dynamoDbErrors.PointInTimeRecoveryUnavailableException,
    dynamoDbErrors.TableAlreadyExistsException,
    dynamoDbErrors.TableInUseException,
    dynamoDbErrors.TableNotFoundException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const scanOperation = {
  name: "Scan",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.Scan",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "ExclusiveStartKey",
    outputToken: "LastEvaluatedKey",
    items: "Items",
    pageSize: "Limit",
  },
  requestFields: {
    payload: ScanInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: ScanInput,
  output: ScanOutput,
  errors: [
    dynamoDbErrors.ProvisionedThroughputExceededException,
    dynamoDbErrors.RequestLimitExceeded,
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.ThrottlingException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const searchVectorsOperation = {
  name: "SearchVectors",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.SearchVectors",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: SearchVectorsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: SearchVectorsInput,
  output: SearchVectorsOutput,
  errors: [
    dynamoDbErrors.RequestLimitExceeded,
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.ThrottlingException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const tagResourceOperation = {
  name: "TagResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.TagResource",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: TagResourceInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: TagResourceInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
  errors: [
    dynamoDbErrors.LimitExceededException,
    dynamoDbErrors.ResourceInUseException,
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const transactGetItemsOperation = {
  name: "TransactGetItems",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.TransactGetItems",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: TransactGetItemsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: TransactGetItemsInput,
  output: TransactGetItemsOutput,
  errors: [
    dynamoDbErrors.ProvisionedThroughputExceededException,
    dynamoDbErrors.RequestLimitExceeded,
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.ThrottlingException,
    dynamoDbErrors.TransactionCanceledException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const transactWriteItemsOperation = {
  name: "TransactWriteItems",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.TransactWriteItems",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: ["ClientRequestToken"],
  pagination: {},
  requestFields: {
    payload: TransactWriteItemsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: TransactWriteItemsInput,
  output: TransactWriteItemsOutput,
  errors: [
    dynamoDbErrors.IdempotentParameterMismatchException,
    dynamoDbErrors.ProvisionedThroughputExceededException,
    dynamoDbErrors.RequestLimitExceeded,
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.ThrottlingException,
    dynamoDbErrors.TransactionCanceledException,
    dynamoDbErrors.TransactionInProgressException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const untagResourceOperation = {
  name: "UntagResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.UntagResource",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UntagResourceInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: UntagResourceInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
  errors: [
    dynamoDbErrors.LimitExceededException,
    dynamoDbErrors.ResourceInUseException,
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const updateContinuousBackupsOperation = {
  name: "UpdateContinuousBackups",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.UpdateContinuousBackups",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateContinuousBackupsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: UpdateContinuousBackupsInput,
  output: UpdateContinuousBackupsOutput,
  errors: [
    dynamoDbErrors.ContinuousBackupsUnavailableException,
    dynamoDbErrors.TableNotFoundException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const updateContributorInsightsOperation = {
  name: "UpdateContributorInsights",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.UpdateContributorInsights",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateContributorInsightsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: UpdateContributorInsightsInput,
  output: UpdateContributorInsightsOutput,
  errors: [
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const updateGlobalTableOperation = {
  name: "UpdateGlobalTable",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.UpdateGlobalTable",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateGlobalTableInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: UpdateGlobalTableInput,
  output: UpdateGlobalTableOutput,
  errors: [
    dynamoDbErrors.GlobalTableNotFoundException,
    dynamoDbErrors.ReplicaAlreadyExistsException,
    dynamoDbErrors.ReplicaNotFoundException,
    dynamoDbErrors.TableNotFoundException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const updateGlobalTableSettingsOperation = {
  name: "UpdateGlobalTableSettings",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.UpdateGlobalTableSettings",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateGlobalTableSettingsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: UpdateGlobalTableSettingsInput,
  output: UpdateGlobalTableSettingsOutput,
  errors: [
    dynamoDbErrors.GlobalTableNotFoundException,
    dynamoDbErrors.IndexNotFoundException,
    dynamoDbErrors.LimitExceededException,
    dynamoDbErrors.ReplicaNotFoundException,
    dynamoDbErrors.ResourceInUseException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const updateItemOperation = {
  name: "UpdateItem",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.UpdateItem",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateItemInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: UpdateItemInput,
  output: UpdateItemOutput,
  errors: [
    dynamoDbErrors.ConditionalCheckFailedException,
    dynamoDbErrors.ItemCollectionSizeLimitExceededException,
    dynamoDbErrors.ProvisionedThroughputExceededException,
    dynamoDbErrors.ReplicatedWriteConflictException,
    dynamoDbErrors.RequestLimitExceeded,
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.ThrottlingException,
    dynamoDbErrors.TransactionConflictException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const updateKinesisStreamingDestinationOperation = {
  name: "UpdateKinesisStreamingDestination",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.UpdateKinesisStreamingDestination",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateKinesisStreamingDestinationInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: UpdateKinesisStreamingDestinationInput,
  output: UpdateKinesisStreamingDestinationOutput,
  errors: [
    dynamoDbErrors.LimitExceededException,
    dynamoDbErrors.ResourceInUseException,
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const updateTableOperation = {
  name: "UpdateTable",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.UpdateTable",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateTableInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: UpdateTableInput,
  output: UpdateTableOutput,
  errors: [
    dynamoDbErrors.LimitExceededException,
    dynamoDbErrors.ResourceInUseException,
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const updateTableReplicaAutoScalingOperation = {
  name: "UpdateTableReplicaAutoScaling",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.UpdateTableReplicaAutoScaling",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateTableReplicaAutoScalingInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: UpdateTableReplicaAutoScalingInput,
  output: UpdateTableReplicaAutoScalingOutput,
  errors: [
    dynamoDbErrors.LimitExceededException,
    dynamoDbErrors.ResourceInUseException,
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const updateTimeToLiveOperation = {
  name: "UpdateTimeToLive",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.UpdateTimeToLive",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateTimeToLiveInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: UpdateTimeToLiveInput,
  output: UpdateTimeToLiveOutput,
  errors: [
    dynamoDbErrors.LimitExceededException,
    dynamoDbErrors.ResourceInUseException,
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

/** The makeDynamoDBClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeDynamoDBClient = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(dynamoDbService);
  const bindOperationPages = aws.bindOperationPages(dynamoDbService);
  return {
    /** This operation allows you to perform batch reads or writes on data stored in DynamoDB, using PartiQL. Each read statement in a BatchExecuteStatement must specify an equality condition on all key attributes. This enforces that each SELECT statement in a batch returns at most a single item. For more information, see Running batch operations with PartiQL for DynamoDB . */
    batchExecuteStatement: bindOperation(batchExecuteStatementOperation),
    /** The BatchGetItem operation returns the attributes of one or more items from one or more tables. You identify requested items by primary key. */
    batchGetItem: bindOperation(batchGetItemOperation),
    /** The BatchWriteItem operation puts or deletes multiple items in one or more tables. A single call to BatchWriteItem can transmit up to 16MB of data over the network, consisting of up to 25 item put or delete operations. While individual items can be up to 400 KB once stored, it's important to note that an item's representation might be greater than 400KB while being sent in DynamoDB's JSON format for the API call. For more details on this distinction, see Naming Rules and Data Types. */
    batchWriteItem: bindOperation(batchWriteItemOperation),
    /** Creates a backup for an existing table. */
    createBackup: bindOperation(createBackupOperation),
    /** Creates a global table from an existing table. A global table creates a replication relationship between two or more DynamoDB tables with the same table name in the provided Regions. */
    createGlobalTable: bindOperation(createGlobalTableOperation),
    /** The CreateTable operation adds a new table to your account. In an Amazon Web Services account, table names must be unique within each Region. That is, you can have two tables with same name if you create the tables in different Regions. */
    createTable: bindOperation(createTableOperation),
    /** Deletes an existing backup of a table. */
    deleteBackup: bindOperation(deleteBackupOperation),
    /** Deletes a single item in a table by primary key. You can perform a conditional delete operation that deletes the item if it exists, or if it has an expected attribute value. */
    deleteItem: bindOperation(deleteItemOperation),
    /** Deletes the resource-based policy attached to the resource, which can be a table or stream. */
    deleteResourcePolicy: bindOperation(deleteResourcePolicyOperation),
    /** The DeleteTable operation deletes a table and all of its items. After a DeleteTable request, the specified table is in the DELETING state until DynamoDB completes the deletion. If the table is in the ACTIVE state, you can delete it. If a table is in CREATING or UPDATING states, then DynamoDB returns a ResourceInUseException. If the specified table does not exist, DynamoDB returns a ResourceNotFoundException. If table is already in the DELETING state, no error is returned. */
    deleteTable: bindOperation(deleteTableOperation),
    /** Describes an existing backup of a table. */
    describeBackup: bindOperation(describeBackupOperation),
    /** Checks the status of continuous backups and point in time recovery on the specified table. Continuous backups are ENABLED on all tables at table creation. If point in time recovery is enabled, PointInTimeRecoveryStatus will be set to ENABLED. */
    describeContinuousBackups: bindOperation(
      describeContinuousBackupsOperation,
    ),
    /** Returns information about contributor insights for a given table or global secondary index. */
    describeContributorInsights: bindOperation(
      describeContributorInsightsOperation,
    ),
    /** Returns the regional endpoint information. For more information on policy permissions, please see Internetwork traffic privacy. */
    describeEndpoints: bindOperation(describeEndpointsOperation),
    /** Describes an existing table export. */
    describeExport: bindOperation(describeExportOperation),
    /** Returns information about the specified global table. */
    describeGlobalTable: bindOperation(describeGlobalTableOperation),
    /** Describes Region-specific settings for a global table. */
    describeGlobalTableSettings: bindOperation(
      describeGlobalTableSettingsOperation,
    ),
    /** Represents the properties of the import. */
    describeImport: bindOperation(describeImportOperation),
    /** Returns information about the status of Kinesis streaming. */
    describeKinesisStreamingDestination: bindOperation(
      describeKinesisStreamingDestinationOperation,
    ),
    /** Returns the current provisioned-capacity quotas for your Amazon Web Services account in a Region, both for the Region as a whole and for any one DynamoDB table that you create there. */
    describeLimits: bindOperation(describeLimitsOperation),
    /** Returns information about the table, including the current status of the table, when it was created, the primary key schema, and any indexes on the table. */
    describeTable: bindOperation(describeTableOperation),
    /** Describes auto scaling settings across replicas of the global table at once. */
    describeTableReplicaAutoScaling: bindOperation(
      describeTableReplicaAutoScalingOperation,
    ),
    /** Gives a description of the Time to Live (TTL) status on the specified table. */
    describeTimeToLive: bindOperation(describeTimeToLiveOperation),
    /** Stops replication from the DynamoDB table to the Kinesis data stream. This is done without deleting either of the resources. */
    disableKinesisStreamingDestination: bindOperation(
      disableKinesisStreamingDestinationOperation,
    ),
    /** Starts table data replication to the specified Kinesis data stream at a timestamp chosen during the enable workflow. If this operation doesn't return results immediately, use DescribeKinesisStreamingDestination to check if streaming to the Kinesis data stream is ACTIVE. */
    enableKinesisStreamingDestination: bindOperation(
      enableKinesisStreamingDestinationOperation,
    ),
    /** This operation allows you to perform reads and singleton writes on data stored in DynamoDB, using PartiQL. */
    executeStatement: bindOperation(executeStatementOperation),
    /** This operation allows you to perform transactional reads or writes on data stored in DynamoDB, using PartiQL. */
    executeTransaction: bindOperation(executeTransactionOperation),
    /** Exports table data to an S3 bucket. The table must have point in time recovery enabled, and you can export data from any time within the point in time recovery window. */
    exportTableToPointInTime: bindOperation(exportTableToPointInTimeOperation),
    /** The GetItem operation returns a set of attributes for the item with the given primary key. If there is no matching item, GetItem does not return any data and there will be no Item element in the response. */
    getItem: bindOperation(getItemOperation),
    /** Returns the resource-based policy document attached to the resource, which can be a table or stream, in JSON format. */
    getResourcePolicy: bindOperation(getResourcePolicyOperation),
    /** Imports table data from an S3 bucket. */
    importTable: bindOperation(importTableOperation),
    /** List DynamoDB backups that are associated with an Amazon Web Services account and weren't made with Amazon Web Services Backup. To list these backups for a given table, specify TableName. ListBackups returns a paginated list of results with at most 1 MB worth of items in a page. You can also specify a maximum number of entries to be returned in a page. */
    listBackups: bindOperation(listBackupsOperation),
    /** Returns a list of ContributorInsightsSummary for a table and all its global secondary indexes. This call returns one page. Use listContributorInsightsPages to read subsequent pages. */
    listContributorInsights: bindOperation(listContributorInsightsOperation),
    /** Lists completed exports within the past 90 days, in reverse alphanumeric order of ExportArn. This call returns one page. Use listExportsPages to read subsequent pages. */
    listExports: bindOperation(listExportsOperation),
    /** Lists all global tables that have a replica in the specified Region. */
    listGlobalTables: bindOperation(listGlobalTablesOperation),
    /** Lists completed imports within the past 90 days. This call returns one page. Use listImportsPages to read subsequent pages. */
    listImports: bindOperation(listImportsOperation),
    /** Returns an array of table names associated with the current account and endpoint. The output from ListTables is paginated, with each page returning a maximum of 100 table names. This call returns one page. Use listTablesPages to read subsequent pages. */
    listTables: bindOperation(listTablesOperation),
    /** List all tags on an Amazon DynamoDB resource. You can call ListTagsOfResource up to 10 times per second, per account. */
    listTagsOfResource: bindOperation(listTagsOfResourceOperation),
    /** Creates a new item, or replaces an old item with a new item. If an item that has the same primary key as the new item already exists in the specified table, the new item completely replaces the existing item. You can perform a conditional put operation (add a new item if one with the specified primary key doesn't exist), or replace an existing item if it has certain attribute values. You can return the item's attribute values in the same operation, using the ReturnValues parameter. */
    putItem: bindOperation(putItemOperation),
    /** Attaches a resource-based policy document to the resource, which can be a table or stream. When you attach a resource-based policy using this API, the policy application is eventually consistent . */
    putResourcePolicy: bindOperation(putResourcePolicyOperation),
    /** You must provide the name of the partition key attribute and a single value for that attribute. Query returns all items with that partition key value. Optionally, you can provide a sort key attribute and use a comparison operator to refine the search results. This call returns one page. Use queryPages to read subsequent pages. */
    query: bindOperation(queryOperation),
    /** Creates a new table from an existing backup. Any number of users can execute up to 50 concurrent restores (any type of restore) in a given account. */
    restoreTableFromBackup: bindOperation(restoreTableFromBackupOperation),
    /** Restores the specified table to the specified point in time within EarliestRestorableDateTime and LatestRestorableDateTime. You can restore your table to any point in time in the last 35 days. You can set the recovery period to any value between 1 and 35 days. Any number of users can execute up to 50 concurrent restores (any type of restore) in a given account. */
    restoreTableToPointInTime: bindOperation(
      restoreTableToPointInTimeOperation,
    ),
    /** The Scan operation returns one or more items and item attributes by accessing every item in a table or a secondary index. To have DynamoDB return fewer items, you can provide a FilterExpression operation. This call returns one page. Use scanPages to read subsequent pages. */
    scan: bindOperation(scanOperation),
    /** Performs a vector similarity search on a vector index associated with an Amazon DynamoDB table, and returns the most similar items sorted by similarity score based on the distance function configured for the index. */
    searchVectors: bindOperation(searchVectorsOperation),
    /** Associate a set of tags with an Amazon DynamoDB resource. You can then activate these user-defined tags so that they appear on the Billing and Cost Management console for cost allocation tracking. You can call TagResource up to five times per second, per account. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation),
    /** TransactGetItems is a synchronous operation that atomically retrieves multiple items from one or more tables (but not from indexes) in a single account and Region. A TransactGetItems call can contain up to 100 TransactGetItem objects, each of which contains a Get structure that specifies an item to retrieve from a table in the account and Region. A call to TransactGetItems cannot retrieve items from tables in more than one Amazon Web Services account or Region. The aggregate size of the items in the transaction cannot exceed 4 MB. */
    transactGetItems: bindOperation(transactGetItemsOperation),
    /** TransactWriteItems is a synchronous write operation that groups up to 100 action requests. These actions can target items in different tables, but not in different Amazon Web Services accounts or Regions, and no two actions can target the same item. For example, you cannot both ConditionCheck and Update the same item. The aggregate size of the items in the transaction cannot exceed 4 MB. */
    transactWriteItems: bindOperation(transactWriteItemsOperation),
    /** Removes the association of tags from an Amazon DynamoDB resource. You can call UntagResource up to five times per second, per account. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation),
    /** UpdateContinuousBackups enables or disables point in time recovery for the specified table. A successful UpdateContinuousBackups call returns the current ContinuousBackupsDescription. Continuous backups are ENABLED on all tables at table creation. If point in time recovery is enabled, PointInTimeRecoveryStatus will be set to ENABLED. */
    updateContinuousBackups: bindOperation(updateContinuousBackupsOperation),
    /** Updates the status for contributor insights for a specific table or index. CloudWatch Contributor Insights for DynamoDB graphs display the partition key and (if applicable) sort key of frequently accessed items and frequently throttled items in plaintext. If you require the use of Amazon Web Services Key Management Service (KMS) to encrypt this table’s partition key and sort key data with an Amazon Web Services managed key or customer managed key, you should not enable CloudWatch Contributor Insights for DynamoDB for this table. */
    updateContributorInsights: bindOperation(
      updateContributorInsightsOperation,
    ),
    /** Adds or removes replicas in the specified global table. The global table must already exist to be able to use this operation. Any replica to be added must be empty, have the same name as the global table, have the same key schema, have DynamoDB Streams enabled, and have the same provisioned and maximum write capacity units. */
    updateGlobalTable: bindOperation(updateGlobalTableOperation),
    /** Updates settings for a global table. */
    updateGlobalTableSettings: bindOperation(
      updateGlobalTableSettingsOperation,
    ),
    /** Edits an existing item's attributes, or adds a new item to the table if it does not already exist. You can put, delete, or add attribute values. You can also perform a conditional update on an existing item (insert a new attribute name-value pair if it doesn't exist, or replace an existing name-value pair if it has certain expected attribute values). */
    updateItem: bindOperation(updateItemOperation),
    /** The command to update the Kinesis stream destination. */
    updateKinesisStreamingDestination: bindOperation(
      updateKinesisStreamingDestinationOperation,
    ),
    /** Modifies the provisioned throughput settings, global secondary indexes, DynamoDB Streams settings, or global table replica settings for a given table. */
    updateTable: bindOperation(updateTableOperation),
    /** Updates auto scaling settings on your global tables at once. */
    updateTableReplicaAutoScaling: bindOperation(
      updateTableReplicaAutoScalingOperation,
    ),
    /** The UpdateTimeToLive method enables or disables Time to Live (TTL) for the specified table. A successful UpdateTimeToLive call returns the current TimeToLiveSpecification. It can take up to one hour for the change to fully process. Any additional UpdateTimeToLive calls for the same table during this one hour duration result in a ValidationException. */
    updateTimeToLive: bindOperation(updateTimeToLiveOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listContributorInsightsPages: bindOperationPages(
      listContributorInsightsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listExportsPages: bindOperationPages(listExportsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listImportsPages: bindOperationPages(listImportsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTablesPages: bindOperationPages(listTablesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    queryPages: bindOperationPages(queryOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    scanPages: bindOperationPages(scanOperation),
  };
});
