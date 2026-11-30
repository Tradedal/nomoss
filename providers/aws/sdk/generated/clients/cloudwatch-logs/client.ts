import { AwsClient } from "@nomoss/aws";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws/http-operation";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import { HttpApiSchema } from "effect/http-api";
import {
  AccessDeniedException,
  AssociateKmsKeyRequest,
  AssociateSourceToS3TableIntegrationRequest,
  AssociateSourceToS3TableIntegrationResponse,
  CancelExportTaskRequest,
  CancelImportTaskRequest,
  CancelImportTaskResponse,
  ConflictException,
  CreateDeliveryRequest,
  CreateDeliveryResponse,
  CreateExportTaskRequest,
  CreateExportTaskResponse,
  CreateImportTaskRequest,
  CreateImportTaskResponse,
  CreateLogAnomalyDetectorRequest,
  CreateLogAnomalyDetectorResponse,
  CreateLogGroupRequest,
  CreateLogStreamRequest,
  CreateLookupTableRequest,
  CreateLookupTableResponse,
  CreateScheduledQueryRequest,
  CreateScheduledQueryResponse,
  DataAlreadyAcceptedException,
  DeleteAccountPolicyRequest,
  DeleteAccountPolicyResponse,
  DeleteDataProtectionPolicyRequest,
  DeleteDeliveryDestinationPolicyRequest,
  DeleteDeliveryDestinationRequest,
  DeleteDeliveryRequest,
  DeleteDeliverySourceRequest,
  DeleteDestinationRequest,
  DeleteIndexPolicyRequest,
  DeleteIntegrationRequest,
  DeleteLogAnomalyDetectorRequest,
  DeleteLogGroupRequest,
  DeleteLogStreamRequest,
  DeleteLookupTableRequest,
  DeleteMetricFilterRequest,
  DeleteQueryDefinitionRequest,
  DeleteQueryDefinitionResponse,
  DeleteResourcePolicyRequest,
  DeleteRetentionPolicyRequest,
  DeleteScheduledQueryRequest,
  DeleteSubscriptionFilterRequest,
  DeleteSyslogConfigurationRequest,
  DeleteTransformerRequest,
  DescribeAccountPoliciesRequest,
  DescribeAccountPoliciesResponse,
  DescribeConfigurationTemplatesRequest,
  DescribeConfigurationTemplatesResponse,
  DescribeDeliveriesRequest,
  DescribeDeliveriesResponse,
  DescribeDeliveryDestinationsRequest,
  DescribeDeliveryDestinationsResponse,
  DescribeDeliverySourcesRequest,
  DescribeDeliverySourcesResponse,
  DescribeDestinationsRequest,
  DescribeDestinationsResponse,
  DescribeExportTasksRequest,
  DescribeExportTasksResponse,
  DescribeFieldIndexesRequest,
  DescribeFieldIndexesResponse,
  DescribeImportTaskBatchesRequest,
  DescribeImportTaskBatchesResponse,
  DescribeImportTasksRequest,
  DescribeImportTasksResponse,
  DescribeIndexPoliciesRequest,
  DescribeIndexPoliciesResponse,
  DescribeLogGroupsRequest,
  DescribeLogGroupsResponse,
  DescribeLogStreamsRequest,
  DescribeLogStreamsResponse,
  DescribeLookupTablesRequest,
  DescribeLookupTablesResponse,
  DescribeMetricFiltersRequest,
  DescribeMetricFiltersResponse,
  DescribeQueriesRequest,
  DescribeQueriesResponse,
  DescribeQueryDefinitionsRequest,
  DescribeQueryDefinitionsResponse,
  DescribeResourcePoliciesRequest,
  DescribeResourcePoliciesResponse,
  DescribeSubscriptionFiltersRequest,
  DescribeSubscriptionFiltersResponse,
  DisassociateKmsKeyRequest,
  DisassociateSourceFromS3TableIntegrationRequest,
  DisassociateSourceFromS3TableIntegrationResponse,
  FilterLogEventsRequest,
  FilterLogEventsResponse,
  GetDataProtectionPolicyRequest,
  GetDataProtectionPolicyResponse,
  GetDeliveryDestinationPolicyRequest,
  GetDeliveryDestinationPolicyResponse,
  GetDeliveryDestinationRequest,
  GetDeliveryDestinationResponse,
  GetDeliveryRequest,
  GetDeliveryResponse,
  GetDeliverySourceRequest,
  GetDeliverySourceResponse,
  GetIntegrationRequest,
  GetIntegrationResponse,
  GetLogAnomalyDetectorRequest,
  GetLogAnomalyDetectorResponse,
  GetLogEventsRequest,
  GetLogEventsResponse,
  GetLogFieldsRequest,
  GetLogFieldsResponse,
  GetLogGroupFieldsRequest,
  GetLogGroupFieldsResponse,
  GetLogObjectRequest,
  GetLogObjectResponse,
  GetLogRecordRequest,
  GetLogRecordResponse,
  GetLookupTableRequest,
  GetLookupTableResponse,
  GetQueryResultsRequest,
  GetQueryResultsResponse,
  GetScheduledQueryHistoryRequest,
  GetScheduledQueryHistoryResponse,
  GetScheduledQueryRequest,
  GetScheduledQueryResponse,
  GetStorageTierPolicyRequest,
  GetStorageTierPolicyResponse,
  GetTransformerRequest,
  GetTransformerResponse,
  InternalServerException,
  InvalidOperationException,
  InvalidParameterException,
  InvalidSequenceTokenException,
  LimitExceededException,
  ListAggregateLogGroupSummariesRequest,
  ListAggregateLogGroupSummariesResponse,
  ListAnomaliesRequest,
  ListAnomaliesResponse,
  ListIntegrationsRequest,
  ListIntegrationsResponse,
  ListLogAnomalyDetectorsRequest,
  ListLogAnomalyDetectorsResponse,
  ListLogGroupsForQueryRequest,
  ListLogGroupsForQueryResponse,
  ListLogGroupsRequest,
  ListLogGroupsResponse,
  ListScheduledQueriesRequest,
  ListScheduledQueriesResponse,
  ListSourcesForS3TableIntegrationRequest,
  ListSourcesForS3TableIntegrationResponse,
  ListSyslogConfigurationsRequest,
  ListSyslogConfigurationsResponse,
  ListTagsForResourceRequest,
  ListTagsForResourceResponse,
  ListTagsLogGroupRequest,
  ListTagsLogGroupResponse,
  MalformedQueryException,
  OperationAbortedException,
  PutAccountPolicyRequest,
  PutAccountPolicyResponse,
  PutBearerTokenAuthenticationRequest,
  PutDataProtectionPolicyRequest,
  PutDataProtectionPolicyResponse,
  PutDeliveryDestinationPolicyRequest,
  PutDeliveryDestinationPolicyResponse,
  PutDeliveryDestinationRequest,
  PutDeliveryDestinationResponse,
  PutDeliverySourceRequest,
  PutDeliverySourceResponse,
  PutDestinationPolicyRequest,
  PutDestinationRequest,
  PutDestinationResponse,
  PutIndexPolicyRequest,
  PutIndexPolicyResponse,
  PutIntegrationRequest,
  PutIntegrationResponse,
  PutLogEventsRequest,
  PutLogEventsResponse,
  PutLogGroupDeletionProtectionRequest,
  PutMetricFilterRequest,
  PutQueryDefinitionRequest,
  PutQueryDefinitionResponse,
  PutResourcePolicyRequest,
  PutResourcePolicyResponse,
  PutRetentionPolicyRequest,
  PutStorageTierPolicyRequest,
  PutStorageTierPolicyResponse,
  PutSubscriptionFilterRequest,
  PutSyslogConfigurationRequest,
  PutTransformerRequest,
  ResourceAlreadyExistsException,
  ResourceNotFoundException,
  ServiceQuotaExceededException,
  ServiceUnavailableException,
  StartLiveTailRequest,
  StartLiveTailResponse,
  StartQueryRequest,
  StartQueryResponse,
  StopQueryRequest,
  StopQueryResponse,
  TagLogGroupRequest,
  TagResourceRequest,
  TestMetricFilterRequest,
  TestMetricFilterResponse,
  TestTransformerRequest,
  TestTransformerResponse,
  ThrottlingException,
  TooManyTagsException,
  UnrecognizedClientException,
  UntagLogGroupRequest,
  UntagResourceRequest,
  UpdateAnomalyRequest,
  UpdateDeliveryConfigurationRequest,
  UpdateLogAnomalyDetectorRequest,
  UpdateLookupTableRequest,
  UpdateLookupTableResponse,
  UpdateScheduledQueryRequest,
  UpdateScheduledQueryResponse,
  ValidationException,
} from "./schemas.js";

export const cloudWatchLogsService: AwsServiceDefinition = {
  service: "com.amazonaws.cloudwatchlogs#Logs_20140328",
  version: "2014-03-28",
  protocol: "awsJson1_1",
  signingName: "logs",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://logs.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://logs.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://logs.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://logs.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://logs.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://logs.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov-global"],
        url: "https://logs-fips.{region}.amazonaws.com",
      },
      {
        locations: ["us-gov-west-1", "us-gov-east-1"],
        url: "https://logs.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://logs-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://logs-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://logs-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://logs-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://logs-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://logs.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://logs.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://logs.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://logs.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://logs.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://logs.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://logs-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://logs-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://logs-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://logs-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://logs-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://logs-fips.{region}.api.amazonwebservices.eu",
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

const cloudWatchLogsErrors = {
  InvalidParameterException: {
    name: "InvalidParameterException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidParameterException,
  },
  OperationAbortedException: {
    name: "OperationAbortedException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: OperationAbortedException,
  },
  ResourceNotFoundException: {
    name: "ResourceNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ResourceNotFoundException,
  },
  ServiceUnavailableException: {
    name: "ServiceUnavailableException",
    fault: "server",
    httpStatus: 500,
    retryable: null,
    schema: ServiceUnavailableException,
  },
  AccessDeniedException: {
    name: "AccessDeniedException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: AccessDeniedException,
  },
  ThrottlingException: {
    name: "ThrottlingException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ThrottlingException,
  },
  ValidationException: {
    name: "ValidationException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ValidationException,
  },
  InternalServerException: {
    name: "InternalServerException",
    fault: "server",
    httpStatus: 500,
    retryable: null,
    schema: InternalServerException,
  },
  InvalidOperationException: {
    name: "InvalidOperationException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidOperationException,
  },
  ConflictException: {
    name: "ConflictException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ConflictException,
  },
  ServiceQuotaExceededException: {
    name: "ServiceQuotaExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ServiceQuotaExceededException,
  },
  LimitExceededException: {
    name: "LimitExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: LimitExceededException,
  },
  ResourceAlreadyExistsException: {
    name: "ResourceAlreadyExistsException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ResourceAlreadyExistsException,
  },
  DataAlreadyAcceptedException: {
    name: "DataAlreadyAcceptedException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DataAlreadyAcceptedException,
  },
  InvalidSequenceTokenException: {
    name: "InvalidSequenceTokenException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidSequenceTokenException,
  },
  UnrecognizedClientException: {
    name: "UnrecognizedClientException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: UnrecognizedClientException,
  },
  MalformedQueryException: {
    name: "MalformedQueryException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: MalformedQueryException,
  },
  TooManyTagsException: {
    name: "TooManyTagsException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: TooManyTagsException,
  },
};

const associateKmsKeyOperation = {
  name: "AssociateKmsKey",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.AssociateKmsKey",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AssociateKmsKeyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AssociateKmsKeyRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.OperationAbortedException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const associateSourceToS3TableIntegrationOperation = {
  name: "AssociateSourceToS3TableIntegration",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.AssociateSourceToS3TableIntegration",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AssociateSourceToS3TableIntegrationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AssociateSourceToS3TableIntegrationRequest,
  output: AssociateSourceToS3TableIntegrationResponse,
  errors: [
    cloudWatchLogsErrors.AccessDeniedException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ThrottlingException,
    cloudWatchLogsErrors.ValidationException,
    cloudWatchLogsErrors.InternalServerException,
  ],
} as const;

const cancelExportTaskOperation = {
  name: "CancelExportTask",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.CancelExportTask",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CancelExportTaskRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CancelExportTaskRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cloudWatchLogsErrors.InvalidOperationException,
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const cancelImportTaskOperation = {
  name: "CancelImportTask",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.CancelImportTask",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CancelImportTaskRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CancelImportTaskRequest,
  output: CancelImportTaskResponse,
  errors: [
    cloudWatchLogsErrors.AccessDeniedException,
    cloudWatchLogsErrors.InvalidOperationException,
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ThrottlingException,
  ],
} as const;

const createDeliveryOperation = {
  name: "CreateDelivery",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.CreateDelivery",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateDeliveryRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateDeliveryRequest,
  output: CreateDeliveryResponse,
  errors: [
    cloudWatchLogsErrors.AccessDeniedException,
    cloudWatchLogsErrors.ConflictException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceQuotaExceededException,
    cloudWatchLogsErrors.ThrottlingException,
    cloudWatchLogsErrors.ValidationException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const createExportTaskOperation = {
  name: "CreateExportTask",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.CreateExportTask",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateExportTaskRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateExportTaskRequest,
  output: CreateExportTaskResponse,
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.LimitExceededException,
    cloudWatchLogsErrors.OperationAbortedException,
    cloudWatchLogsErrors.ResourceAlreadyExistsException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const createImportTaskOperation = {
  name: "CreateImportTask",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.CreateImportTask",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateImportTaskRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateImportTaskRequest,
  output: CreateImportTaskResponse,
  errors: [
    cloudWatchLogsErrors.AccessDeniedException,
    cloudWatchLogsErrors.ConflictException,
    cloudWatchLogsErrors.InvalidOperationException,
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ThrottlingException,
    cloudWatchLogsErrors.ValidationException,
  ],
} as const;

const createLogAnomalyDetectorOperation = {
  name: "CreateLogAnomalyDetector",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.CreateLogAnomalyDetector",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateLogAnomalyDetectorRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateLogAnomalyDetectorRequest,
  output: CreateLogAnomalyDetectorResponse,
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.LimitExceededException,
    cloudWatchLogsErrors.OperationAbortedException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const createLogGroupOperation = {
  name: "CreateLogGroup",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.CreateLogGroup",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateLogGroupRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateLogGroupRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.LimitExceededException,
    cloudWatchLogsErrors.OperationAbortedException,
    cloudWatchLogsErrors.ResourceAlreadyExistsException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const createLogStreamOperation = {
  name: "CreateLogStream",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.CreateLogStream",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateLogStreamRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateLogStreamRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.ResourceAlreadyExistsException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const createLookupTableOperation = {
  name: "CreateLookupTable",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.CreateLookupTable",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateLookupTableRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateLookupTableRequest,
  output: CreateLookupTableResponse,
  errors: [
    cloudWatchLogsErrors.AccessDeniedException,
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.LimitExceededException,
    cloudWatchLogsErrors.ResourceAlreadyExistsException,
    cloudWatchLogsErrors.ValidationException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const createScheduledQueryOperation = {
  name: "CreateScheduledQuery",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.CreateScheduledQuery",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateScheduledQueryRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateScheduledQueryRequest,
  output: CreateScheduledQueryResponse,
  errors: [
    cloudWatchLogsErrors.AccessDeniedException,
    cloudWatchLogsErrors.ConflictException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceQuotaExceededException,
    cloudWatchLogsErrors.ThrottlingException,
    cloudWatchLogsErrors.ValidationException,
    cloudWatchLogsErrors.InternalServerException,
  ],
} as const;

const deleteAccountPolicyOperation = {
  name: "DeleteAccountPolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.DeleteAccountPolicy",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteAccountPolicyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteAccountPolicyRequest,
  output: DeleteAccountPolicyResponse,
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.OperationAbortedException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const deleteDataProtectionPolicyOperation = {
  name: "DeleteDataProtectionPolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.DeleteDataProtectionPolicy",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteDataProtectionPolicyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteDataProtectionPolicyRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.OperationAbortedException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const deleteDeliveryOperation = {
  name: "DeleteDelivery",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.DeleteDelivery",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteDeliveryRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteDeliveryRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cloudWatchLogsErrors.ConflictException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceQuotaExceededException,
    cloudWatchLogsErrors.ThrottlingException,
    cloudWatchLogsErrors.ValidationException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const deleteDeliveryDestinationOperation = {
  name: "DeleteDeliveryDestination",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.DeleteDeliveryDestination",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteDeliveryDestinationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteDeliveryDestinationRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cloudWatchLogsErrors.ConflictException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceQuotaExceededException,
    cloudWatchLogsErrors.ThrottlingException,
    cloudWatchLogsErrors.ValidationException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const deleteDeliveryDestinationPolicyOperation = {
  name: "DeleteDeliveryDestinationPolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.DeleteDeliveryDestinationPolicy",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteDeliveryDestinationPolicyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteDeliveryDestinationPolicyRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cloudWatchLogsErrors.ConflictException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ValidationException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const deleteDeliverySourceOperation = {
  name: "DeleteDeliverySource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.DeleteDeliverySource",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteDeliverySourceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteDeliverySourceRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cloudWatchLogsErrors.ConflictException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceQuotaExceededException,
    cloudWatchLogsErrors.ThrottlingException,
    cloudWatchLogsErrors.ValidationException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const deleteDestinationOperation = {
  name: "DeleteDestination",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.DeleteDestination",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteDestinationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteDestinationRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.OperationAbortedException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const deleteIndexPolicyOperation = {
  name: "DeleteIndexPolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.DeleteIndexPolicy",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteIndexPolicyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteIndexPolicyRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.LimitExceededException,
    cloudWatchLogsErrors.OperationAbortedException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const deleteIntegrationOperation = {
  name: "DeleteIntegration",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.DeleteIntegration",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteIntegrationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteIntegrationRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ValidationException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const deleteLogAnomalyDetectorOperation = {
  name: "DeleteLogAnomalyDetector",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.DeleteLogAnomalyDetector",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteLogAnomalyDetectorRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteLogAnomalyDetectorRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.OperationAbortedException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const deleteLogGroupOperation = {
  name: "DeleteLogGroup",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.DeleteLogGroup",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteLogGroupRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteLogGroupRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.OperationAbortedException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ValidationException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const deleteLogStreamOperation = {
  name: "DeleteLogStream",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.DeleteLogStream",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteLogStreamRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteLogStreamRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.OperationAbortedException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ValidationException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const deleteLookupTableOperation = {
  name: "DeleteLookupTable",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.DeleteLookupTable",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteLookupTableRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteLookupTableRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cloudWatchLogsErrors.AccessDeniedException,
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const deleteMetricFilterOperation = {
  name: "DeleteMetricFilter",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.DeleteMetricFilter",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteMetricFilterRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteMetricFilterRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.OperationAbortedException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const deleteQueryDefinitionOperation = {
  name: "DeleteQueryDefinition",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.DeleteQueryDefinition",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteQueryDefinitionRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteQueryDefinitionRequest,
  output: DeleteQueryDefinitionResponse,
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const deleteResourcePolicyOperation = {
  name: "DeleteResourcePolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.DeleteResourcePolicy",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteResourcePolicyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteResourcePolicyRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.OperationAbortedException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const deleteRetentionPolicyOperation = {
  name: "DeleteRetentionPolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.DeleteRetentionPolicy",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteRetentionPolicyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteRetentionPolicyRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.OperationAbortedException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const deleteScheduledQueryOperation = {
  name: "DeleteScheduledQuery",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.DeleteScheduledQuery",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteScheduledQueryRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteScheduledQueryRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cloudWatchLogsErrors.AccessDeniedException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ThrottlingException,
    cloudWatchLogsErrors.ValidationException,
    cloudWatchLogsErrors.InternalServerException,
  ],
} as const;

const deleteSubscriptionFilterOperation = {
  name: "DeleteSubscriptionFilter",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.DeleteSubscriptionFilter",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteSubscriptionFilterRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteSubscriptionFilterRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.OperationAbortedException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const deleteSyslogConfigurationOperation = {
  name: "DeleteSyslogConfiguration",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.DeleteSyslogConfiguration",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteSyslogConfigurationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteSyslogConfigurationRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cloudWatchLogsErrors.AccessDeniedException,
    cloudWatchLogsErrors.InvalidOperationException,
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.OperationAbortedException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ThrottlingException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const deleteTransformerOperation = {
  name: "DeleteTransformer",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.DeleteTransformer",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteTransformerRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteTransformerRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cloudWatchLogsErrors.InvalidOperationException,
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.OperationAbortedException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const describeAccountPoliciesOperation = {
  name: "DescribeAccountPolicies",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.DescribeAccountPolicies",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeAccountPoliciesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeAccountPoliciesRequest,
  output: DescribeAccountPoliciesResponse,
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.OperationAbortedException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const describeConfigurationTemplatesOperation = {
  name: "DescribeConfigurationTemplates",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.DescribeConfigurationTemplates",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "configurationTemplates",
    pageSize: "limit",
  },
  requestFields: {
    payload: DescribeConfigurationTemplatesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeConfigurationTemplatesRequest,
  output: DescribeConfigurationTemplatesResponse,
  errors: [
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ThrottlingException,
    cloudWatchLogsErrors.ValidationException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const describeDeliveriesOperation = {
  name: "DescribeDeliveries",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.DescribeDeliveries",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "deliveries",
    pageSize: "limit",
  },
  requestFields: {
    payload: DescribeDeliveriesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeDeliveriesRequest,
  output: DescribeDeliveriesResponse,
  errors: [
    cloudWatchLogsErrors.ServiceQuotaExceededException,
    cloudWatchLogsErrors.ThrottlingException,
    cloudWatchLogsErrors.ValidationException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const describeDeliveryDestinationsOperation = {
  name: "DescribeDeliveryDestinations",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.DescribeDeliveryDestinations",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "deliveryDestinations",
    pageSize: "limit",
  },
  requestFields: {
    payload: DescribeDeliveryDestinationsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeDeliveryDestinationsRequest,
  output: DescribeDeliveryDestinationsResponse,
  errors: [
    cloudWatchLogsErrors.ServiceQuotaExceededException,
    cloudWatchLogsErrors.ThrottlingException,
    cloudWatchLogsErrors.ValidationException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const describeDeliverySourcesOperation = {
  name: "DescribeDeliverySources",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.DescribeDeliverySources",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "deliverySources",
    pageSize: "limit",
  },
  requestFields: {
    payload: DescribeDeliverySourcesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeDeliverySourcesRequest,
  output: DescribeDeliverySourcesResponse,
  errors: [
    cloudWatchLogsErrors.ServiceQuotaExceededException,
    cloudWatchLogsErrors.ThrottlingException,
    cloudWatchLogsErrors.ValidationException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const describeDestinationsOperation = {
  name: "DescribeDestinations",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.DescribeDestinations",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "destinations",
    pageSize: "limit",
  },
  requestFields: {
    payload: DescribeDestinationsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeDestinationsRequest,
  output: DescribeDestinationsResponse,
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const describeExportTasksOperation = {
  name: "DescribeExportTasks",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.DescribeExportTasks",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeExportTasksRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeExportTasksRequest,
  output: DescribeExportTasksResponse,
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const describeFieldIndexesOperation = {
  name: "DescribeFieldIndexes",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.DescribeFieldIndexes",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeFieldIndexesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeFieldIndexesRequest,
  output: DescribeFieldIndexesResponse,
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.LimitExceededException,
    cloudWatchLogsErrors.OperationAbortedException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const describeImportTaskBatchesOperation = {
  name: "DescribeImportTaskBatches",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.DescribeImportTaskBatches",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeImportTaskBatchesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeImportTaskBatchesRequest,
  output: DescribeImportTaskBatchesResponse,
  errors: [
    cloudWatchLogsErrors.AccessDeniedException,
    cloudWatchLogsErrors.InvalidOperationException,
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ThrottlingException,
  ],
} as const;

const describeImportTasksOperation = {
  name: "DescribeImportTasks",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.DescribeImportTasks",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeImportTasksRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeImportTasksRequest,
  output: DescribeImportTasksResponse,
  errors: [
    cloudWatchLogsErrors.AccessDeniedException,
    cloudWatchLogsErrors.InvalidOperationException,
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ThrottlingException,
  ],
} as const;

const describeIndexPoliciesOperation = {
  name: "DescribeIndexPolicies",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.DescribeIndexPolicies",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeIndexPoliciesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeIndexPoliciesRequest,
  output: DescribeIndexPoliciesResponse,
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.LimitExceededException,
    cloudWatchLogsErrors.OperationAbortedException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const describeLogGroupsOperation = {
  name: "DescribeLogGroups",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.DescribeLogGroups",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "logGroups",
    pageSize: "limit",
  },
  requestFields: {
    payload: DescribeLogGroupsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeLogGroupsRequest,
  output: DescribeLogGroupsResponse,
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const describeLogStreamsOperation = {
  name: "DescribeLogStreams",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.DescribeLogStreams",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "logStreams",
    pageSize: "limit",
  },
  requestFields: {
    payload: DescribeLogStreamsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeLogStreamsRequest,
  output: DescribeLogStreamsResponse,
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const describeLookupTablesOperation = {
  name: "DescribeLookupTables",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.DescribeLookupTables",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeLookupTablesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeLookupTablesRequest,
  output: DescribeLookupTablesResponse,
  errors: [
    cloudWatchLogsErrors.AccessDeniedException,
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const describeMetricFiltersOperation = {
  name: "DescribeMetricFilters",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.DescribeMetricFilters",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "metricFilters",
    pageSize: "limit",
  },
  requestFields: {
    payload: DescribeMetricFiltersRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeMetricFiltersRequest,
  output: DescribeMetricFiltersResponse,
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const describeQueriesOperation = {
  name: "DescribeQueries",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.DescribeQueries",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeQueriesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeQueriesRequest,
  output: DescribeQueriesResponse,
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const describeQueryDefinitionsOperation = {
  name: "DescribeQueryDefinitions",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.DescribeQueryDefinitions",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeQueryDefinitionsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeQueryDefinitionsRequest,
  output: DescribeQueryDefinitionsResponse,
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const describeResourcePoliciesOperation = {
  name: "DescribeResourcePolicies",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.DescribeResourcePolicies",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeResourcePoliciesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeResourcePoliciesRequest,
  output: DescribeResourcePoliciesResponse,
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const describeSubscriptionFiltersOperation = {
  name: "DescribeSubscriptionFilters",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.DescribeSubscriptionFilters",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "subscriptionFilters",
    pageSize: "limit",
  },
  requestFields: {
    payload: DescribeSubscriptionFiltersRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeSubscriptionFiltersRequest,
  output: DescribeSubscriptionFiltersResponse,
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const disassociateKmsKeyOperation = {
  name: "DisassociateKmsKey",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.DisassociateKmsKey",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DisassociateKmsKeyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DisassociateKmsKeyRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.OperationAbortedException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const disassociateSourceFromS3TableIntegrationOperation = {
  name: "DisassociateSourceFromS3TableIntegration",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.DisassociateSourceFromS3TableIntegration",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DisassociateSourceFromS3TableIntegrationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DisassociateSourceFromS3TableIntegrationRequest,
  output: DisassociateSourceFromS3TableIntegrationResponse,
  errors: [
    cloudWatchLogsErrors.AccessDeniedException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ThrottlingException,
    cloudWatchLogsErrors.ValidationException,
    cloudWatchLogsErrors.InternalServerException,
  ],
} as const;

const filterLogEventsOperation = {
  name: "FilterLogEvents",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.FilterLogEvents",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    pageSize: "limit",
  },
  requestFields: {
    payload: FilterLogEventsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: FilterLogEventsRequest,
  output: FilterLogEventsResponse,
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const getDataProtectionPolicyOperation = {
  name: "GetDataProtectionPolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.GetDataProtectionPolicy",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetDataProtectionPolicyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetDataProtectionPolicyRequest,
  output: GetDataProtectionPolicyResponse,
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.OperationAbortedException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const getDeliveryOperation = {
  name: "GetDelivery",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.GetDelivery",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetDeliveryRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetDeliveryRequest,
  output: GetDeliveryResponse,
  errors: [
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceQuotaExceededException,
    cloudWatchLogsErrors.ThrottlingException,
    cloudWatchLogsErrors.ValidationException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const getDeliveryDestinationOperation = {
  name: "GetDeliveryDestination",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.GetDeliveryDestination",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetDeliveryDestinationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetDeliveryDestinationRequest,
  output: GetDeliveryDestinationResponse,
  errors: [
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceQuotaExceededException,
    cloudWatchLogsErrors.ThrottlingException,
    cloudWatchLogsErrors.ValidationException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const getDeliveryDestinationPolicyOperation = {
  name: "GetDeliveryDestinationPolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.GetDeliveryDestinationPolicy",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetDeliveryDestinationPolicyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetDeliveryDestinationPolicyRequest,
  output: GetDeliveryDestinationPolicyResponse,
  errors: [
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ValidationException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const getDeliverySourceOperation = {
  name: "GetDeliverySource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.GetDeliverySource",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetDeliverySourceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetDeliverySourceRequest,
  output: GetDeliverySourceResponse,
  errors: [
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceQuotaExceededException,
    cloudWatchLogsErrors.ThrottlingException,
    cloudWatchLogsErrors.ValidationException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const getIntegrationOperation = {
  name: "GetIntegration",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.GetIntegration",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetIntegrationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetIntegrationRequest,
  output: GetIntegrationResponse,
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const getLogAnomalyDetectorOperation = {
  name: "GetLogAnomalyDetector",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.GetLogAnomalyDetector",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetLogAnomalyDetectorRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetLogAnomalyDetectorRequest,
  output: GetLogAnomalyDetectorResponse,
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.OperationAbortedException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const getLogEventsOperation = {
  name: "GetLogEvents",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.GetLogEvents",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextForwardToken",
    items: "events",
    pageSize: "limit",
  },
  requestFields: {
    payload: GetLogEventsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetLogEventsRequest,
  output: GetLogEventsResponse,
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const getLogFieldsOperation = {
  name: "GetLogFields",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.GetLogFields",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetLogFieldsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetLogFieldsRequest,
  output: GetLogFieldsResponse,
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.OperationAbortedException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const getLogGroupFieldsOperation = {
  name: "GetLogGroupFields",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.GetLogGroupFields",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetLogGroupFieldsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetLogGroupFieldsRequest,
  output: GetLogGroupFieldsResponse,
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.LimitExceededException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const getLogObjectOperation = {
  hostPrefix: "stream-",
  name: "GetLogObject",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.GetLogObject",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetLogObjectRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetLogObjectRequest,
  output: GetLogObjectResponse,
  errors: [
    cloudWatchLogsErrors.AccessDeniedException,
    cloudWatchLogsErrors.InvalidOperationException,
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.LimitExceededException,
    cloudWatchLogsErrors.ResourceNotFoundException,
  ],
} as const;

const getLogRecordOperation = {
  name: "GetLogRecord",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.GetLogRecord",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetLogRecordRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetLogRecordRequest,
  output: GetLogRecordResponse,
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.LimitExceededException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const getLookupTableOperation = {
  name: "GetLookupTable",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.GetLookupTable",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetLookupTableRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetLookupTableRequest,
  output: GetLookupTableResponse,
  errors: [
    cloudWatchLogsErrors.AccessDeniedException,
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const getQueryResultsOperation = {
  name: "GetQueryResults",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.GetQueryResults",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetQueryResultsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetQueryResultsRequest,
  output: GetQueryResultsResponse,
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const getScheduledQueryOperation = {
  name: "GetScheduledQuery",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.GetScheduledQuery",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetScheduledQueryRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetScheduledQueryRequest,
  output: GetScheduledQueryResponse,
  errors: [
    cloudWatchLogsErrors.AccessDeniedException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ThrottlingException,
    cloudWatchLogsErrors.ValidationException,
    cloudWatchLogsErrors.InternalServerException,
  ],
} as const;

const getScheduledQueryHistoryOperation = {
  name: "GetScheduledQueryHistory",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.GetScheduledQueryHistory",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "triggerHistory",
    pageSize: "maxResults",
  },
  requestFields: {
    payload: GetScheduledQueryHistoryRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetScheduledQueryHistoryRequest,
  output: GetScheduledQueryHistoryResponse,
  errors: [
    cloudWatchLogsErrors.AccessDeniedException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ThrottlingException,
    cloudWatchLogsErrors.ValidationException,
    cloudWatchLogsErrors.InternalServerException,
  ],
} as const;

const getStorageTierPolicyOperation = {
  name: "GetStorageTierPolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.GetStorageTierPolicy",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetStorageTierPolicyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetStorageTierPolicyRequest,
  output: GetStorageTierPolicyResponse,
  errors: [
    cloudWatchLogsErrors.AccessDeniedException,
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.OperationAbortedException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const getTransformerOperation = {
  name: "GetTransformer",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.GetTransformer",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetTransformerRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetTransformerRequest,
  output: GetTransformerResponse,
  errors: [
    cloudWatchLogsErrors.InvalidOperationException,
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const listAggregateLogGroupSummariesOperation = {
  name: "ListAggregateLogGroupSummaries",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.ListAggregateLogGroupSummaries",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "aggregateLogGroupSummaries",
    pageSize: "limit",
  },
  requestFields: {
    payload: ListAggregateLogGroupSummariesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListAggregateLogGroupSummariesRequest,
  output: ListAggregateLogGroupSummariesResponse,
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.ValidationException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const listAnomaliesOperation = {
  name: "ListAnomalies",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.ListAnomalies",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "anomalies",
    pageSize: "limit",
  },
  requestFields: {
    payload: ListAnomaliesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListAnomaliesRequest,
  output: ListAnomaliesResponse,
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.OperationAbortedException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const listIntegrationsOperation = {
  name: "ListIntegrations",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.ListIntegrations",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ListIntegrationsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListIntegrationsRequest,
  output: ListIntegrationsResponse,
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const listLogAnomalyDetectorsOperation = {
  name: "ListLogAnomalyDetectors",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.ListLogAnomalyDetectors",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "anomalyDetectors",
    pageSize: "limit",
  },
  requestFields: {
    payload: ListLogAnomalyDetectorsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListLogAnomalyDetectorsRequest,
  output: ListLogAnomalyDetectorsResponse,
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.OperationAbortedException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const listLogGroupsOperation = {
  name: "ListLogGroups",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.ListLogGroups",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ListLogGroupsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListLogGroupsRequest,
  output: ListLogGroupsResponse,
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const listLogGroupsForQueryOperation = {
  name: "ListLogGroupsForQuery",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.ListLogGroupsForQuery",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "logGroupIdentifiers",
    pageSize: "maxResults",
  },
  requestFields: {
    payload: ListLogGroupsForQueryRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListLogGroupsForQueryRequest,
  output: ListLogGroupsForQueryResponse,
  errors: [
    cloudWatchLogsErrors.AccessDeniedException,
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const listScheduledQueriesOperation = {
  name: "ListScheduledQueries",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.ListScheduledQueries",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "scheduledQueries",
    pageSize: "maxResults",
  },
  requestFields: {
    payload: ListScheduledQueriesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListScheduledQueriesRequest,
  output: ListScheduledQueriesResponse,
  errors: [
    cloudWatchLogsErrors.AccessDeniedException,
    cloudWatchLogsErrors.ThrottlingException,
    cloudWatchLogsErrors.ValidationException,
    cloudWatchLogsErrors.InternalServerException,
  ],
} as const;

const listSourcesForS3TableIntegrationOperation = {
  name: "ListSourcesForS3TableIntegration",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.ListSourcesForS3TableIntegration",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "sources",
    pageSize: "maxResults",
  },
  requestFields: {
    payload: ListSourcesForS3TableIntegrationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListSourcesForS3TableIntegrationRequest,
  output: ListSourcesForS3TableIntegrationResponse,
  errors: [
    cloudWatchLogsErrors.AccessDeniedException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ThrottlingException,
    cloudWatchLogsErrors.ValidationException,
    cloudWatchLogsErrors.InternalServerException,
  ],
} as const;

const listSyslogConfigurationsOperation = {
  name: "ListSyslogConfigurations",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.ListSyslogConfigurations",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ListSyslogConfigurationsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListSyslogConfigurationsRequest,
  output: ListSyslogConfigurationsResponse,
  errors: [
    cloudWatchLogsErrors.AccessDeniedException,
    cloudWatchLogsErrors.InvalidOperationException,
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ThrottlingException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const listTagsForResourceOperation = {
  name: "ListTagsForResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.ListTagsForResource",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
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
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const listTagsLogGroupOperation = {
  name: "ListTagsLogGroup",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.ListTagsLogGroup",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ListTagsLogGroupRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListTagsLogGroupRequest,
  output: ListTagsLogGroupResponse,
  errors: [
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const putAccountPolicyOperation = {
  name: "PutAccountPolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.PutAccountPolicy",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutAccountPolicyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutAccountPolicyRequest,
  output: PutAccountPolicyResponse,
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.LimitExceededException,
    cloudWatchLogsErrors.OperationAbortedException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const putBearerTokenAuthenticationOperation = {
  name: "PutBearerTokenAuthentication",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.PutBearerTokenAuthentication",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutBearerTokenAuthenticationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutBearerTokenAuthenticationRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cloudWatchLogsErrors.AccessDeniedException,
    cloudWatchLogsErrors.InvalidOperationException,
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.OperationAbortedException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const putDataProtectionPolicyOperation = {
  name: "PutDataProtectionPolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.PutDataProtectionPolicy",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutDataProtectionPolicyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutDataProtectionPolicyRequest,
  output: PutDataProtectionPolicyResponse,
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.LimitExceededException,
    cloudWatchLogsErrors.OperationAbortedException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const putDeliveryDestinationOperation = {
  name: "PutDeliveryDestination",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.PutDeliveryDestination",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutDeliveryDestinationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutDeliveryDestinationRequest,
  output: PutDeliveryDestinationResponse,
  errors: [
    cloudWatchLogsErrors.ConflictException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceQuotaExceededException,
    cloudWatchLogsErrors.ThrottlingException,
    cloudWatchLogsErrors.ValidationException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const putDeliveryDestinationPolicyOperation = {
  name: "PutDeliveryDestinationPolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.PutDeliveryDestinationPolicy",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutDeliveryDestinationPolicyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutDeliveryDestinationPolicyRequest,
  output: PutDeliveryDestinationPolicyResponse,
  errors: [
    cloudWatchLogsErrors.ConflictException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ValidationException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const putDeliverySourceOperation = {
  name: "PutDeliverySource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.PutDeliverySource",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutDeliverySourceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutDeliverySourceRequest,
  output: PutDeliverySourceResponse,
  errors: [
    cloudWatchLogsErrors.ConflictException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceQuotaExceededException,
    cloudWatchLogsErrors.ThrottlingException,
    cloudWatchLogsErrors.ValidationException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const putDestinationOperation = {
  name: "PutDestination",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.PutDestination",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutDestinationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutDestinationRequest,
  output: PutDestinationResponse,
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.OperationAbortedException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const putDestinationPolicyOperation = {
  name: "PutDestinationPolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.PutDestinationPolicy",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutDestinationPolicyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutDestinationPolicyRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.OperationAbortedException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const putIndexPolicyOperation = {
  name: "PutIndexPolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.PutIndexPolicy",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutIndexPolicyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutIndexPolicyRequest,
  output: PutIndexPolicyResponse,
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.LimitExceededException,
    cloudWatchLogsErrors.OperationAbortedException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const putIntegrationOperation = {
  name: "PutIntegration",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.PutIntegration",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutIntegrationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutIntegrationRequest,
  output: PutIntegrationResponse,
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.LimitExceededException,
    cloudWatchLogsErrors.ValidationException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const putLogEventsOperation = {
  name: "PutLogEvents",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.PutLogEvents",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutLogEventsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutLogEventsRequest,
  output: PutLogEventsResponse,
  errors: [
    cloudWatchLogsErrors.DataAlreadyAcceptedException,
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.InvalidSequenceTokenException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.UnrecognizedClientException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const putLogGroupDeletionProtectionOperation = {
  name: "PutLogGroupDeletionProtection",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.PutLogGroupDeletionProtection",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutLogGroupDeletionProtectionRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutLogGroupDeletionProtectionRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cloudWatchLogsErrors.AccessDeniedException,
    cloudWatchLogsErrors.InvalidOperationException,
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.OperationAbortedException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const putMetricFilterOperation = {
  name: "PutMetricFilter",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.PutMetricFilter",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutMetricFilterRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutMetricFilterRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cloudWatchLogsErrors.InvalidOperationException,
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.LimitExceededException,
    cloudWatchLogsErrors.OperationAbortedException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const putQueryDefinitionOperation = {
  name: "PutQueryDefinition",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.PutQueryDefinition",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: ["clientToken"],
  pagination: {},
  requestFields: {
    payload: PutQueryDefinitionRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutQueryDefinitionRequest,
  output: PutQueryDefinitionResponse,
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.LimitExceededException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const putResourcePolicyOperation = {
  name: "PutResourcePolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.PutResourcePolicy",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutResourcePolicyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutResourcePolicyRequest,
  output: PutResourcePolicyResponse,
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.LimitExceededException,
    cloudWatchLogsErrors.OperationAbortedException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const putRetentionPolicyOperation = {
  name: "PutRetentionPolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.PutRetentionPolicy",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutRetentionPolicyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutRetentionPolicyRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.OperationAbortedException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const putStorageTierPolicyOperation = {
  name: "PutStorageTierPolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.PutStorageTierPolicy",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutStorageTierPolicyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutStorageTierPolicyRequest,
  output: PutStorageTierPolicyResponse,
  errors: [
    cloudWatchLogsErrors.AccessDeniedException,
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.OperationAbortedException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const putSubscriptionFilterOperation = {
  name: "PutSubscriptionFilter",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.PutSubscriptionFilter",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutSubscriptionFilterRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutSubscriptionFilterRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cloudWatchLogsErrors.InvalidOperationException,
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.LimitExceededException,
    cloudWatchLogsErrors.OperationAbortedException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const putSyslogConfigurationOperation = {
  name: "PutSyslogConfiguration",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.PutSyslogConfiguration",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutSyslogConfigurationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutSyslogConfigurationRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cloudWatchLogsErrors.AccessDeniedException,
    cloudWatchLogsErrors.InvalidOperationException,
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.OperationAbortedException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ThrottlingException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const putTransformerOperation = {
  name: "PutTransformer",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.PutTransformer",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutTransformerRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutTransformerRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cloudWatchLogsErrors.InvalidOperationException,
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.LimitExceededException,
    cloudWatchLogsErrors.OperationAbortedException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const startLiveTailOperation = {
  hostPrefix: "stream-",
  name: "StartLiveTail",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.StartLiveTail",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: StartLiveTailRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: StartLiveTailRequest,
  output: StartLiveTailResponse,
  errors: [
    cloudWatchLogsErrors.AccessDeniedException,
    cloudWatchLogsErrors.InvalidOperationException,
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.LimitExceededException,
    cloudWatchLogsErrors.ResourceNotFoundException,
  ],
} as const;

const startQueryOperation = {
  name: "StartQuery",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.StartQuery",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: StartQueryRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: StartQueryRequest,
  output: StartQueryResponse,
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.LimitExceededException,
    cloudWatchLogsErrors.MalformedQueryException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const stopQueryOperation = {
  name: "StopQuery",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.StopQuery",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: StopQueryRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: StopQueryRequest,
  output: StopQueryResponse,
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const tagLogGroupOperation = {
  name: "TagLogGroup",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.TagLogGroup",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: TagLogGroupRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: TagLogGroupRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.ResourceNotFoundException,
  ],
} as const;

const tagResourceOperation = {
  name: "TagResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.TagResource",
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
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.TooManyTagsException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const testMetricFilterOperation = {
  name: "TestMetricFilter",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.TestMetricFilter",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: TestMetricFilterRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: TestMetricFilterRequest,
  output: TestMetricFilterResponse,
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const testTransformerOperation = {
  name: "TestTransformer",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.TestTransformer",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: TestTransformerRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: TestTransformerRequest,
  output: TestTransformerResponse,
  errors: [
    cloudWatchLogsErrors.InvalidOperationException,
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const untagLogGroupOperation = {
  name: "UntagLogGroup",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.UntagLogGroup",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UntagLogGroupRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UntagLogGroupRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [cloudWatchLogsErrors.ResourceNotFoundException],
} as const;

const untagResourceOperation = {
  name: "UntagResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.UntagResource",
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
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const updateAnomalyOperation = {
  name: "UpdateAnomaly",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.UpdateAnomaly",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateAnomalyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateAnomalyRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.OperationAbortedException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const updateDeliveryConfigurationOperation = {
  name: "UpdateDeliveryConfiguration",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.UpdateDeliveryConfiguration",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateDeliveryConfigurationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateDeliveryConfigurationRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cloudWatchLogsErrors.AccessDeniedException,
    cloudWatchLogsErrors.ConflictException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ThrottlingException,
    cloudWatchLogsErrors.ValidationException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const updateLogAnomalyDetectorOperation = {
  name: "UpdateLogAnomalyDetector",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.UpdateLogAnomalyDetector",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateLogAnomalyDetectorRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateLogAnomalyDetectorRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.OperationAbortedException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const updateLookupTableOperation = {
  name: "UpdateLookupTable",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.UpdateLookupTable",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateLookupTableRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateLookupTableRequest,
  output: UpdateLookupTableResponse,
  errors: [
    cloudWatchLogsErrors.AccessDeniedException,
    cloudWatchLogsErrors.InvalidParameterException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ValidationException,
    cloudWatchLogsErrors.ServiceUnavailableException,
  ],
} as const;

const updateScheduledQueryOperation = {
  name: "UpdateScheduledQuery",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Logs_20140328.UpdateScheduledQuery",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateScheduledQueryRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateScheduledQueryRequest,
  output: UpdateScheduledQueryResponse,
  errors: [
    cloudWatchLogsErrors.AccessDeniedException,
    cloudWatchLogsErrors.ConflictException,
    cloudWatchLogsErrors.ResourceNotFoundException,
    cloudWatchLogsErrors.ThrottlingException,
    cloudWatchLogsErrors.ValidationException,
    cloudWatchLogsErrors.InternalServerException,
  ],
} as const;

/** The makeCloudWatchLogsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCloudWatchLogsClient = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(cloudWatchLogsService);
  const bindOperationPages = aws.bindOperationPages(cloudWatchLogsService);
  return {
    /** Associates the specified KMS key with either one log group in the account, or with all stored CloudWatch Logs query insights results in the account. Success means AWS accepted the request. */
    associateKmsKey: bindOperation(associateKmsKeyOperation),
    /** Associates a data source with an S3 Table Integration for query access in the 'logs' namespace. This enables querying log data using analytics engines that support Iceberg such as Amazon Athena, Amazon Redshift, and Apache Spark. */
    associateSourceToS3TableIntegration: bindOperation(
      associateSourceToS3TableIntegrationOperation,
    ),
    /** Cancels the specified export task. Success means AWS accepted the request. */
    cancelExportTask: bindOperation(cancelExportTaskOperation),
    /** Cancels an active import task and stops importing data from the CloudTrail Lake Event Data Store. */
    cancelImportTask: bindOperation(cancelImportTaskOperation),
    /** Creates a delivery. A delivery is a connection between a logical delivery source and a logical delivery destination that you have already created. */
    createDelivery: bindOperation(createDeliveryOperation),
    /** Creates an export task so that you can efficiently export data from a log group to an Amazon S3 bucket. When you perform a CreateExportTask operation, you must use credentials that have permission to write to the S3 bucket that you specify as the destination. */
    createExportTask: bindOperation(createExportTaskOperation),
    /** Starts an import from a data source to CloudWatch Log and creates a managed log group as the destination for the imported data. Currently, CloudTrail Event Data Store is the only supported data source. */
    createImportTask: bindOperation(createImportTaskOperation),
    /** Creates an anomaly detector that regularly scans one or more log groups and look for patterns and anomalies in the logs. */
    createLogAnomalyDetector: bindOperation(createLogAnomalyDetectorOperation),
    /** Creates a log group with the specified name. You can create up to 1,000,000 log groups per Region per account. Success means AWS accepted the request. */
    createLogGroup: bindOperation(createLogGroupOperation),
    /** Creates a log stream for the specified log group. A log stream is a sequence of log events that originate from a single source, such as an application instance or a resource that is being monitored. Success means AWS accepted the request. */
    createLogStream: bindOperation(createLogStreamOperation),
    /** Creates a lookup table by uploading CSV data or from CloudWatch Logs query results. You can use lookup tables to enrich log data in CloudWatch Logs queries with reference data such as user details, application names, or error descriptions. */
    createLookupTable: bindOperation(createLookupTableOperation),
    /** Creates a scheduled query that runs CloudWatch Logs Insights queries at regular intervals. Scheduled queries enable proactive monitoring by automatically executing queries to detect patterns and anomalies in your log data. Query results can be delivered to Amazon S3 for analysis or further processing. */
    createScheduledQuery: bindOperation(createScheduledQueryOperation),
    /** Deletes a CloudWatch Logs account policy. This stops the account-wide policy from applying to log groups or data sources in the account. If you delete a data protection policy or subscription filter policy, any log-group level policies of those types remain in effect. This operation supports deletion of data source-based field index policies, including facet configurations, in addition to log group-based policies. */
    deleteAccountPolicy: bindOperation(deleteAccountPolicyOperation),
    /** Deletes the data protection policy from the specified log group. Success means AWS accepted the request. */
    deleteDataProtectionPolicy: bindOperation(
      deleteDataProtectionPolicyOperation,
    ),
    /** Deletes a delivery. A delivery is a connection between a logical delivery source and a logical delivery destination. Deleting a delivery only deletes the connection between the delivery source and delivery destination. It does not delete the delivery destination or the delivery source. Success means AWS accepted the request. */
    deleteDelivery: bindOperation(deleteDeliveryOperation),
    /** Deletes a delivery destination. A delivery is a connection between a logical delivery source and a logical delivery destination. Success means AWS accepted the request. */
    deleteDeliveryDestination: bindOperation(
      deleteDeliveryDestinationOperation,
    ),
    /** Deletes a delivery destination policy. For more information about these policies, see PutDeliveryDestinationPolicy. Success means AWS accepted the request. */
    deleteDeliveryDestinationPolicy: bindOperation(
      deleteDeliveryDestinationPolicyOperation,
    ),
    /** Deletes a delivery source. A delivery is a connection between a logical delivery source and a logical delivery destination. Success means AWS accepted the request. */
    deleteDeliverySource: bindOperation(deleteDeliverySourceOperation),
    /** Deletes the specified destination, and eventually disables all the subscription filters that publish to it. This operation does not delete the physical resource encapsulated by the destination. Success means AWS accepted the request. */
    deleteDestination: bindOperation(deleteDestinationOperation),
    /** Deletes a log-group level field index policy that was applied to a single log group. The indexing of the log events that happened before you delete the policy will still be used for as many as 30 days to improve CloudWatch Logs Insights queries. Success means AWS accepted the request. */
    deleteIndexPolicy: bindOperation(deleteIndexPolicyOperation),
    /** Deletes the integration between CloudWatch Logs and OpenSearch Service. If your integration has active vended logs dashboards, you must specify true for the force parameter, otherwise the operation will fail. If you delete the integration by setting force to true, all your vended logs dashboards powered by OpenSearch Service will be deleted and the data that was on them will no longer be accessible. Success means AWS accepted the request. */
    deleteIntegration: bindOperation(deleteIntegrationOperation),
    /** Deletes the specified CloudWatch Logs anomaly detector. Success means AWS accepted the request. */
    deleteLogAnomalyDetector: bindOperation(deleteLogAnomalyDetectorOperation),
    /** Deletes the specified log group and permanently deletes all the archived log events associated with the log group. Success means AWS accepted the request. */
    deleteLogGroup: bindOperation(deleteLogGroupOperation),
    /** Deletes the specified log stream and permanently deletes all the archived log events associated with the log stream. Success means AWS accepted the request. */
    deleteLogStream: bindOperation(deleteLogStreamOperation),
    /** Deletes a lookup table permanently. This operation cannot be undone. Success means AWS accepted the request. */
    deleteLookupTable: bindOperation(deleteLookupTableOperation),
    /** Deletes the specified metric filter. Success means AWS accepted the request. */
    deleteMetricFilter: bindOperation(deleteMetricFilterOperation),
    /** Deletes a saved CloudWatch Logs Insights query definition. A query definition contains details about a saved CloudWatch Logs Insights query. */
    deleteQueryDefinition: bindOperation(deleteQueryDefinitionOperation),
    /** Deletes a resource policy from this account. This revokes the access of the identities in that policy to put log events to this account. Success means AWS accepted the request. */
    deleteResourcePolicy: bindOperation(deleteResourcePolicyOperation),
    /** Deletes the specified retention policy. Success means AWS accepted the request. */
    deleteRetentionPolicy: bindOperation(deleteRetentionPolicyOperation),
    /** Deletes a scheduled query and stops all future executions. This operation also removes any configured actions and associated resources. Success means AWS accepted the request. */
    deleteScheduledQuery: bindOperation(deleteScheduledQueryOperation),
    /** Deletes the specified subscription filter. Success means AWS accepted the request. */
    deleteSubscriptionFilter: bindOperation(deleteSubscriptionFilterOperation),
    /** Deletes a syslog configuration for a log group. After deletion, syslog data is no longer ingested through the specified VPC endpoint. Success means AWS accepted the request. */
    deleteSyslogConfiguration: bindOperation(
      deleteSyslogConfigurationOperation,
    ),
    /** Deletes the log transformer for the specified log group. As soon as you do this, the transformation of incoming log events according to that transformer stops. If this account has an account-level transformer that applies to this log group, the log group begins using that account-level transformer when this log-group level transformer is deleted. Success means AWS accepted the request. */
    deleteTransformer: bindOperation(deleteTransformerOperation),
    /** Returns a list of all CloudWatch Logs account policies in the account. */
    describeAccountPolicies: bindOperation(describeAccountPoliciesOperation),
    /** Use this operation to return the valid and default values that are used when creating delivery sources, delivery destinations, and deliveries. For more information about deliveries, see CreateDelivery. This call returns one page. Use describeConfigurationTemplatesPages to read subsequent pages. */
    describeConfigurationTemplates: bindOperation(
      describeConfigurationTemplatesOperation,
    ),
    /** Retrieves a list of the deliveries that have been created in the account. This call returns one page. Use describeDeliveriesPages to read subsequent pages. */
    describeDeliveries: bindOperation(describeDeliveriesOperation),
    /** Retrieves a list of the delivery destinations that have been created in the account. This call returns one page. Use describeDeliveryDestinationsPages to read subsequent pages. */
    describeDeliveryDestinations: bindOperation(
      describeDeliveryDestinationsOperation,
    ),
    /** Retrieves a list of the delivery sources that have been created in the account. This call returns one page. Use describeDeliverySourcesPages to read subsequent pages. */
    describeDeliverySources: bindOperation(describeDeliverySourcesOperation),
    /** Lists all your destinations. The results are ASCII-sorted by destination name. This call returns one page. Use describeDestinationsPages to read subsequent pages. */
    describeDestinations: bindOperation(describeDestinationsOperation),
    /** Lists the specified export tasks. You can list all your export tasks or filter the results based on task ID or task status. */
    describeExportTasks: bindOperation(describeExportTasksOperation),
    /** Returns a list of field indexes discovered in log data. By default, the response includes the DEFAULT, CUSTOM, and INACTIVE index categories. To return indexes from other categories, use the indexCategories parameter. */
    describeFieldIndexes: bindOperation(describeFieldIndexesOperation),
    /** Gets detailed information about the individual batches within an import task, including their status and any error messages. For CloudTrail Event Data Store sources, a batch refers to a subset of stored events grouped by their eventTime. */
    describeImportTaskBatches: bindOperation(
      describeImportTaskBatchesOperation,
    ),
    /** Lists and describes import tasks, with optional filtering by import status and source ARN. */
    describeImportTasks: bindOperation(describeImportTasksOperation),
    /** Returns the field index policies of the specified log group. For more information about field index policies, see PutIndexPolicy. */
    describeIndexPolicies: bindOperation(describeIndexPoliciesOperation),
    /** Returns information about log groups, including data sources that ingest into each log group. You can return all your log groups or filter the results by prefix. The results are ASCII-sorted by log group name. This call returns one page. Use describeLogGroupsPages to read subsequent pages. */
    describeLogGroups: bindOperation(describeLogGroupsOperation),
    /** Lists the log streams for the specified log group. You can list all the log streams or filter the results by prefix. You can also control how the results are ordered. This call returns one page. Use describeLogStreamsPages to read subsequent pages. */
    describeLogStreams: bindOperation(describeLogStreamsOperation),
    /** Retrieves metadata about lookup tables in your account. You can optionally filter the results by table name prefix. Results are sorted by table name in ascending order. */
    describeLookupTables: bindOperation(describeLookupTablesOperation),
    /** Lists the specified metric filters. You can list all of the metric filters or filter the results by log name, prefix, metric name, or metric namespace. The results are ASCII-sorted by filter name. This call returns one page. Use describeMetricFiltersPages to read subsequent pages. */
    describeMetricFilters: bindOperation(describeMetricFiltersOperation),
    /** Returns a list of CloudWatch Logs Insights queries that are scheduled, running, or have been run recently in this account. You can request all queries or limit it to queries of a specific log group or queries with a certain status. */
    describeQueries: bindOperation(describeQueriesOperation),
    /** This operation returns a paginated list of your saved CloudWatch Logs Insights query definitions. You can retrieve query definitions from the current account or from a source account that is linked to the current account. */
    describeQueryDefinitions: bindOperation(describeQueryDefinitionsOperation),
    /** Lists the resource policies in this account. */
    describeResourcePolicies: bindOperation(describeResourcePoliciesOperation),
    /** Lists the subscription filters for the specified log group. You can list all the subscription filters or filter the results by prefix. The results are ASCII-sorted by filter name. This call returns one page. Use describeSubscriptionFiltersPages to read subsequent pages. */
    describeSubscriptionFilters: bindOperation(
      describeSubscriptionFiltersOperation,
    ),
    /** Disassociates the specified KMS key from the specified log group or from all CloudWatch Logs Insights query results in the account. Success means AWS accepted the request. */
    disassociateKmsKey: bindOperation(disassociateKmsKeyOperation),
    /** Disassociates a data source from an S3 Table Integration, removing query access and deleting all associated data from the integration. */
    disassociateSourceFromS3TableIntegration: bindOperation(
      disassociateSourceFromS3TableIntegrationOperation,
    ),
    /** Lists log events from the specified log group. You can list all the log events or filter the results using one or more of the following: This call returns one page. Use filterLogEventsPages to read subsequent pages. */
    filterLogEvents: bindOperation(filterLogEventsOperation),
    /** Returns information about a log group data protection policy. */
    getDataProtectionPolicy: bindOperation(getDataProtectionPolicyOperation),
    /** Returns complete information about one logical delivery. A delivery is a connection between a delivery source and a delivery destination . */
    getDelivery: bindOperation(getDeliveryOperation),
    /** Retrieves complete information about one delivery destination. */
    getDeliveryDestination: bindOperation(getDeliveryDestinationOperation),
    /** Retrieves the delivery destination policy assigned to the delivery destination that you specify. For more information about delivery destinations and their policies, see PutDeliveryDestinationPolicy. */
    getDeliveryDestinationPolicy: bindOperation(
      getDeliveryDestinationPolicyOperation,
    ),
    /** Retrieves complete information about one delivery source. */
    getDeliverySource: bindOperation(getDeliverySourceOperation),
    /** Returns information about one integration between CloudWatch Logs and OpenSearch Service. */
    getIntegration: bindOperation(getIntegrationOperation),
    /** Retrieves information about the log anomaly detector that you specify. The KMS key ARN detected is valid. */
    getLogAnomalyDetector: bindOperation(getLogAnomalyDetectorOperation),
    /** Lists log events from the specified log stream. You can list all of the log events or filter using a time range. This call returns one page. Use getLogEventsPages to read subsequent pages. */
    getLogEvents: bindOperation(getLogEventsOperation),
    /** Discovers available fields for a specific data source and type. The response includes any field modifications introduced through pipelines, such as new fields or changed field types. */
    getLogFields: bindOperation(getLogFieldsOperation),
    /** Returns a list of the fields that are included in log events in the specified log group. Includes the percentage of log events that contain each field. The search is limited to a time period that you specify. */
    getLogGroupFields: bindOperation(getLogGroupFieldsOperation),
    /** Retrieves a large logging object (LLO) and streams it back. This API is used to fetch the content of large portions of log events that have been ingested through the PutOpenTelemetryLogs API. When log events contain fields that would cause the total event size to exceed 1MB, CloudWatch Logs automatically processes up to 10 fields, starting with the largest fields. Each field is truncated as needed to keep the total event size as close to 1MB as possible. The excess portions are stored as Large Log Objects (LLOs) and these fields are processed separately and LLO reference system fields (in the format @ptr.$[path.to.field]) are added. The path in the reference field reflects the original JSON structure where the large field was located. For example, this could be @ptr.$['input']['message'], @ptr.$['AAA']['BBB']['CCC']['DDD'], @ptr.$['AAA'], or any other path matching your log structure. */
    getLogObject: bindOperation(getLogObjectOperation),
    /** Retrieves all of the fields and values of a single log event. All fields are retrieved, even if the original query that produced the logRecordPointer retrieved only a subset of fields. Fields are returned as field name/field value pairs. */
    getLogRecord: bindOperation(getLogRecordOperation),
    /** Retrieves the full content of a lookup table, including the CSV data. */
    getLookupTable: bindOperation(getLookupTableOperation),
    /** Returns the results from the specified query. */
    getQueryResults: bindOperation(getQueryResultsOperation),
    /** Retrieves details about a specific scheduled query, including its configuration, execution status, and metadata. */
    getScheduledQuery: bindOperation(getScheduledQueryOperation),
    /** Retrieves the execution history of a scheduled query within a specified time range, including query results and destination processing status. This call returns one page. Use getScheduledQueryHistoryPages to read subsequent pages. */
    getScheduledQueryHistory: bindOperation(getScheduledQueryHistoryOperation),
    /** Returns the storage tier policy for the account. */
    getStorageTierPolicy: bindOperation(getStorageTierPolicyOperation),
    /** Returns the information about the log transformer associated with this log group. */
    getTransformer: bindOperation(getTransformerOperation),
    /** Returns an aggregate summary of all log groups in the Region grouped by specified data source characteristics. Supports optional filtering by log group class, name patterns, and data sources. If you perform this action in a monitoring account, you can also return aggregated summaries of log groups from source accounts that are linked to the monitoring account. For more information about using cross-account observability to set up monitoring accounts and source accounts, see CloudWatch cross-account observability. This call returns one page. Use listAggregateLogGroupSummariesPages to read subsequent pages. */
    listAggregateLogGroupSummaries: bindOperation(
      listAggregateLogGroupSummariesOperation,
    ),
    /** Returns a list of anomalies that log anomaly detectors have found. For details about the structure format of each anomaly object that is returned, see the example in this section. This call returns one page. Use listAnomaliesPages to read subsequent pages. */
    listAnomalies: bindOperation(listAnomaliesOperation),
    /** Returns a list of integrations between CloudWatch Logs and other services in this account. Currently, only one integration can be created in an account, and this integration must be with OpenSearch Service. */
    listIntegrations: bindOperation(listIntegrationsOperation),
    /** Retrieves a list of the log anomaly detectors in the account. This call returns one page. Use listLogAnomalyDetectorsPages to read subsequent pages. */
    listLogAnomalyDetectors: bindOperation(listLogAnomalyDetectorsOperation),
    /** Returns a list of log groups in the Region in your account. If you are performing this action in a monitoring account, you can choose to also return log groups from source accounts that are linked to the monitoring account. For more information about using cross-account observability to set up monitoring accounts and source accounts, see CloudWatch cross-account observability. */
    listLogGroups: bindOperation(listLogGroupsOperation),
    /** Returns a list of the log groups that were analyzed during a single CloudWatch Logs Insights query. This can be useful for queries that use log group name prefixes or the filterIndex command, because the log groups are dynamically selected in these cases. This call returns one page. Use listLogGroupsForQueryPages to read subsequent pages. */
    listLogGroupsForQuery: bindOperation(listLogGroupsForQueryOperation),
    /** Lists all scheduled queries in your account and region. You can filter results by state to show only enabled or disabled queries. This call returns one page. Use listScheduledQueriesPages to read subsequent pages. */
    listScheduledQueries: bindOperation(listScheduledQueriesOperation),
    /** Returns a list of data source associations for a specified S3 Table Integration, showing which data sources are currently associated for query access. This call returns one page. Use listSourcesForS3TableIntegrationPages to read subsequent pages. */
    listSourcesForS3TableIntegration: bindOperation(
      listSourcesForS3TableIntegrationOperation,
    ),
    /** Returns a list of syslog configurations. You can optionally filter the results by log group or VPC endpoint. */
    listSyslogConfigurations: bindOperation(listSyslogConfigurationsOperation),
    /** Displays the tags associated with a CloudWatch Logs resource. Currently, log groups and destinations support tagging. */
    listTagsForResource: bindOperation(listTagsForResourceOperation),
    /** The ListTagsLogGroup operation is on the path to deprecation. We recommend that you use ListTagsForResource instead. */
    listTagsLogGroup: bindOperation(listTagsLogGroupOperation),
    /** Creates an account-level data protection policy, subscription filter policy, field index policy, transformer policy, or metric extraction policy that applies to all log groups, a subset of log groups, or a data source name and type combination in the account. Account-level policies are Region-specific: a policy applies only to log groups in the Region where you create it. To apply a policy across multiple Regions, create the policy separately in each Region. */
    putAccountPolicy: bindOperation(putAccountPolicyOperation),
    /** Enables or disables bearer token authentication for the specified log group. When enabled on a log group, bearer token authentication is enabled on operations until it is explicitly disabled. Success means AWS accepted the request. */
    putBearerTokenAuthentication: bindOperation(
      putBearerTokenAuthenticationOperation,
    ),
    /** Creates a data protection policy for the specified log group. A data protection policy can help safeguard sensitive data that's ingested by the log group by auditing and masking the sensitive log data. */
    putDataProtectionPolicy: bindOperation(putDataProtectionPolicyOperation),
    /** Creates or updates a logical delivery destination. A delivery destination is an Amazon Web Services resource that represents an Amazon Web Services service that logs can be sent to. CloudWatch Logs, Amazon S3, and Firehose are supported as logs delivery destinations and X-Ray as the trace delivery destination. */
    putDeliveryDestination: bindOperation(putDeliveryDestinationOperation),
    /** Creates and assigns an IAM policy that grants permissions to CloudWatch Logs to deliver logs cross-account to a specified destination in this account. To configure the delivery of logs from an Amazon Web Services service in another account to a logs delivery destination in the current account, you must do the following: */
    putDeliveryDestinationPolicy: bindOperation(
      putDeliveryDestinationPolicyOperation,
    ),
    /** Creates or updates a logical delivery source. A delivery source represents an Amazon Web Services resource that sends logs to an logs delivery destination. The destination can be CloudWatch Logs, Amazon S3, Firehose or X-Ray for sending traces. */
    putDeliverySource: bindOperation(putDeliverySourceOperation),
    /** Creates or updates a destination. This operation is used only to create destinations for cross-account subscriptions. */
    putDestination: bindOperation(putDestinationOperation),
    /** Creates or updates an access policy associated with an existing destination. An access policy is an IAM policy document that is used to authorize claims to register a subscription filter against a given destination. Success means AWS accepted the request. */
    putDestinationPolicy: bindOperation(putDestinationPolicyOperation),
    /** Creates or updates a field index policy for the specified log group. Only log groups in the Standard log class support field index policies. For more information about log classes, see Log classes. */
    putIndexPolicy: bindOperation(putIndexPolicyOperation),
    /** Creates an integration between CloudWatch Logs and another service in this account. Currently, only integrations with OpenSearch Service are supported, and currently you can have only one integration in your account. */
    putIntegration: bindOperation(putIntegrationOperation),
    /** Uploads a batch of log events to the specified log stream. */
    putLogEvents: bindOperation(putLogEventsOperation),
    /** Enables or disables deletion protection for the specified log group. When enabled on a log group, deletion protection blocks all deletion operations until it is explicitly disabled. Success means AWS accepted the request. */
    putLogGroupDeletionProtection: bindOperation(
      putLogGroupDeletionProtectionOperation,
    ),
    /** Creates or updates a metric filter and associates it with the specified log group. With metric filters, you can configure rules to extract metric data from log events ingested through PutLogEvents. Success means AWS accepted the request. */
    putMetricFilter: bindOperation(putMetricFilterOperation),
    /** Creates or updates a query definition for CloudWatch Logs Insights. For more information, see Analyzing Log Data with CloudWatch Logs Insights. */
    putQueryDefinition: bindOperation(putQueryDefinitionOperation),
    /** Creates or updates a resource policy allowing other Amazon Web Services services to put log events to this account, such as Amazon Route 53. This API has the following restrictions: */
    putResourcePolicy: bindOperation(putResourcePolicyOperation),
    /** Sets the retention of the specified log group. With a retention policy, you can configure the number of days for which to retain log events in the specified log group. Success means AWS accepted the request. */
    putRetentionPolicy: bindOperation(putRetentionPolicyOperation),
    /** Sets the storage tier policy for the account. When you set the storage tier to INTELLIGENT_TIERING, the service automatically moves log data to the most cost-effective storage tier based on access frequency. */
    putStorageTierPolicy: bindOperation(putStorageTierPolicyOperation),
    /** Creates or updates a subscription filter and associates it with the specified log group. With subscription filters, you can subscribe to a real-time stream of log events ingested through PutLogEvents and have them delivered to a specific destination. When log events are sent to the receiving service, they are Base64 encoded and compressed with the GZIP format. Success means AWS accepted the request. */
    putSubscriptionFilter: bindOperation(putSubscriptionFilterOperation),
    /** Creates or updates a syslog configuration for a log group. This enables ingestion of syslog data through the specified VPC endpoint into the log group. Success means AWS accepted the request. */
    putSyslogConfiguration: bindOperation(putSyslogConfigurationOperation),
    /** Creates or updates a log transformer for a single log group. You use log transformers to transform log events into a different format, making them easier for you to process and analyze. You can also transform logs from different sources into standardized formats that contains relevant, source-specific information. Success means AWS accepted the request. */
    putTransformer: bindOperation(putTransformerOperation),
    /** Starts a Live Tail streaming session for one or more log groups. A Live Tail session returns a stream of log events that have been recently ingested in the log groups. For more information, see Use Live Tail to view logs in near real time. */
    startLiveTail: bindOperation(startLiveTailOperation),
    /** Starts a query of one or more log groups or data sources using CloudWatch Logs Insights. You specify the log groups or data sources and time range to query and the query string to use. You can query up to 10 data sources in a single query. */
    startQuery: bindOperation(startQueryOperation),
    /** Stops a CloudWatch Logs Insights query that is in progress. If the query has already ended, the operation returns an error indicating that the specified query is not running. */
    stopQuery: bindOperation(stopQueryOperation),
    /** The TagLogGroup operation is on the path to deprecation. We recommend that you use TagResource instead. Success means AWS accepted the request. */
    tagLogGroup: bindOperation(tagLogGroupOperation),
    /** Assigns one or more tags (key-value pairs) to the specified CloudWatch Logs resource. Currently, the only CloudWatch Logs resources that can be tagged are log groups and destinations. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation),
    /** Tests the filter pattern of a metric filter against a sample of log event messages. You can use this operation to validate the correctness of a metric filter pattern. */
    testMetricFilter: bindOperation(testMetricFilterOperation),
    /** Use this operation to test a log transformer. You enter the transformer configuration and a set of log events to test with. The operation responds with an array that includes the original log events and the transformed versions. */
    testTransformer: bindOperation(testTransformerOperation),
    /** The UntagLogGroup operation is on the path to deprecation. We recommend that you use UntagResource instead. Success means AWS accepted the request. */
    untagLogGroup: bindOperation(untagLogGroupOperation),
    /** Removes one or more tags from the specified resource. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation),
    /** Use this operation to suppress anomaly detection for a specified anomaly or pattern. If you suppress an anomaly, CloudWatch Logs won't report new occurrences of that anomaly and won't update that anomaly with new data. If you suppress a pattern, CloudWatch Logs won't report any anomalies related to that pattern. Success means AWS accepted the request. */
    updateAnomaly: bindOperation(updateAnomalyOperation),
    /** Use this operation to update the configuration of a delivery to change either the S3 path pattern or the format of the delivered logs. You can't use this operation to change the source or destination of the delivery. Success means AWS accepted the request. */
    updateDeliveryConfiguration: bindOperation(
      updateDeliveryConfigurationOperation,
    ),
    /** Updates an existing log anomaly detector. Success means AWS accepted the request. */
    updateLogAnomalyDetector: bindOperation(updateLogAnomalyDetectorOperation),
    /** Updates an existing lookup table by replacing all of its content with new CSV data or CloudWatch Logs query results. After the update completes, queries that use this table use the new data. */
    updateLookupTable: bindOperation(updateLookupTableOperation),
    /** Updates an existing scheduled query with new configuration. This operation uses PUT semantics, allowing modification of query parameters, schedule, and destinations. */
    updateScheduledQuery: bindOperation(updateScheduledQueryOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeConfigurationTemplatesPages: bindOperationPages(
      describeConfigurationTemplatesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeDeliveriesPages: bindOperationPages(describeDeliveriesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeDeliveryDestinationsPages: bindOperationPages(
      describeDeliveryDestinationsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeDeliverySourcesPages: bindOperationPages(
      describeDeliverySourcesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeDestinationsPages: bindOperationPages(
      describeDestinationsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeLogGroupsPages: bindOperationPages(describeLogGroupsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeLogStreamsPages: bindOperationPages(describeLogStreamsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeMetricFiltersPages: bindOperationPages(
      describeMetricFiltersOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeSubscriptionFiltersPages: bindOperationPages(
      describeSubscriptionFiltersOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    filterLogEventsPages: bindOperationPages(filterLogEventsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getLogEventsPages: bindOperationPages(getLogEventsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getScheduledQueryHistoryPages: bindOperationPages(
      getScheduledQueryHistoryOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAggregateLogGroupSummariesPages: bindOperationPages(
      listAggregateLogGroupSummariesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAnomaliesPages: bindOperationPages(listAnomaliesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listLogAnomalyDetectorsPages: bindOperationPages(
      listLogAnomalyDetectorsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listLogGroupsForQueryPages: bindOperationPages(
      listLogGroupsForQueryOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listScheduledQueriesPages: bindOperationPages(
      listScheduledQueriesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSourcesForS3TableIntegrationPages: bindOperationPages(
      listSourcesForS3TableIntegrationOperation,
    ),
  };
});
