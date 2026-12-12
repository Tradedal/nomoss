import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  DescribeStreamInput as Schemas_DescribeStreamInput,
  DescribeStreamOutput as Schemas_DescribeStreamOutput,
  ExpiredIteratorException as Schemas_ExpiredIteratorException,
  GetRecordsInput as Schemas_GetRecordsInput,
  GetRecordsOutput as Schemas_GetRecordsOutput,
  GetShardIteratorInput as Schemas_GetShardIteratorInput,
  GetShardIteratorOutput as Schemas_GetShardIteratorOutput,
  InternalServerError as Schemas_InternalServerError,
  LimitExceededException as Schemas_LimitExceededException,
  ListStreamsInput as Schemas_ListStreamsInput,
  ListStreamsOutput as Schemas_ListStreamsOutput,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  TrimmedDataAccessException as Schemas_TrimmedDataAccessException,
} from "./schemas.js";

export const dynamoDbStreamsService: AwsServiceDefinition = {
  service: "com.amazonaws.dynamodbstreams#DynamoDBStreams_20120810",
  version: "2012-08-10",
  protocol: "awsJson1_0",
  signingName: "dynamodb",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://streams.dynamodb.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://streams.dynamodb.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://streams.dynamodb.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://streams.dynamodb.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://streams.dynamodb.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://streams.dynamodb.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://streams.dynamodb-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://streams.dynamodb.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://streams.dynamodb-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://streams.dynamodb-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://streams.dynamodb-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://streams.dynamodb-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://streams.dynamodb-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://streams-dynamodb.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://streams-dynamodb.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://streams.dynamodb.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://streams.dynamodb.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://streams.dynamodb.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://streams.dynamodb.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://streams-dynamodb-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://streams-dynamodb-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://streams.dynamodb-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://streams.dynamodb-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://streams.dynamodb-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://streams.dynamodb-fips.{region}.api.amazonwebservices.eu",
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

const dynamoDbStreamsErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const dynamoDbStreamsErrorInternalServerError = {
  name: "InternalServerError",
  retryable: null,
  schema: Schemas_InternalServerError,
};

const dynamoDbStreamsErrorExpiredIteratorException = {
  name: "ExpiredIteratorException",
  retryable: null,
  schema: Schemas_ExpiredIteratorException,
};

const dynamoDbStreamsErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const dynamoDbStreamsErrorTrimmedDataAccessException = {
  name: "TrimmedDataAccessException",
  retryable: null,
  schema: Schemas_TrimmedDataAccessException,
};

const describeStreamOperation = () =>
  ({
    name: "DescribeStream",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDBStreams_20120810.DescribeStream",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DescribeStreamInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeStreamInput,
    output: Schemas_DescribeStreamOutput,
    errors: [
      dynamoDbStreamsErrorResourceNotFoundException,
      dynamoDbStreamsErrorInternalServerError,
    ],
  }) as const;

const getRecordsOperation = () =>
  ({
    name: "GetRecords",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDBStreams_20120810.GetRecords",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetRecordsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetRecordsInput,
    output: Schemas_GetRecordsOutput,
    errors: [
      dynamoDbStreamsErrorExpiredIteratorException,
      dynamoDbStreamsErrorLimitExceededException,
      dynamoDbStreamsErrorResourceNotFoundException,
      dynamoDbStreamsErrorTrimmedDataAccessException,
      dynamoDbStreamsErrorInternalServerError,
    ],
  }) as const;

const getShardIteratorOperation = () =>
  ({
    name: "GetShardIterator",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDBStreams_20120810.GetShardIterator",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetShardIteratorInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetShardIteratorInput,
    output: Schemas_GetShardIteratorOutput,
    errors: [
      dynamoDbStreamsErrorResourceNotFoundException,
      dynamoDbStreamsErrorTrimmedDataAccessException,
      dynamoDbStreamsErrorInternalServerError,
    ],
  }) as const;

const listStreamsOperation = () =>
  ({
    name: "ListStreams",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DynamoDBStreams_20120810.ListStreams",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_ListStreamsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListStreamsInput,
    output: Schemas_ListStreamsOutput,
    errors: [
      dynamoDbStreamsErrorResourceNotFoundException,
      dynamoDbStreamsErrorInternalServerError,
    ],
  }) as const;

/** Returns information about a stream, including the current status of the stream, its Amazon Resource Name (ARN), the composition of its shards, and its corresponding DynamoDB table. */
export const makeDescribeStream = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbStreamsService)(describeStreamOperation()),
  );

/** Retrieves the stream records from a given shard. */
export const makeGetRecords = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbStreamsService)(getRecordsOperation()),
  );

/** Returns a shard iterator. A shard iterator provides information about how to retrieve the stream records from within a shard. Use the shard iterator in a subsequent GetRecords request to read the stream records from the shard. */
export const makeGetShardIterator = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbStreamsService)(getShardIteratorOperation()),
  );

/** Returns an array of stream ARNs associated with the current account and endpoint. If the TableName parameter is present, then ListStreams will return only the streams ARNs for that table. */
export const makeListStreams = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(dynamoDbStreamsService)(listStreamsOperation()),
  );

/** The makeDynamoDBStreamsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeDynamoDBStreamsClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(dynamoDbStreamsService);
    return {
      /** Returns information about a stream, including the current status of the stream, its Amazon Resource Name (ARN), the composition of its shards, and its corresponding DynamoDB table. */
      describeStream: bindOperation(describeStreamOperation()),
      /** Retrieves the stream records from a given shard. */
      getRecords: bindOperation(getRecordsOperation()),
      /** Returns a shard iterator. A shard iterator provides information about how to retrieve the stream records from within a shard. Use the shard iterator in a subsequent GetRecords request to read the stream records from the shard. */
      getShardIterator: bindOperation(getShardIteratorOperation()),
      /** Returns an array of stream ARNs associated with the current account and endpoint. If the TableName parameter is present, then ListStreams will return only the streams ARNs for that table. */
      listStreams: bindOperation(listStreamsOperation()),
    };
  },
);
