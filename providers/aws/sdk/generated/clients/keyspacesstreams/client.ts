import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  GetRecordsInput as Schemas_GetRecordsInput,
  GetRecordsOutput as Schemas_GetRecordsOutput,
  GetShardIteratorInput as Schemas_GetShardIteratorInput,
  GetShardIteratorOutput as Schemas_GetShardIteratorOutput,
  GetStreamInput as Schemas_GetStreamInput,
  GetStreamOutput as Schemas_GetStreamOutput,
  InternalServerException as Schemas_InternalServerException,
  ListStreamsInput as Schemas_ListStreamsInput,
  ListStreamsOutput as Schemas_ListStreamsOutput,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ThrottlingException as Schemas_ThrottlingException,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const keyspacesStreamsService: AwsServiceDefinition = {
  service: "com.amazonaws.keyspacesstreams#KeyspacesStreams",
  version: "2024-09-09",
  protocol: "awsJson1_0",
  signingName: "cassandra",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cassandra-streams.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://cassandra-streams.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cassandra-streams.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cassandra-streams.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cassandra-streams.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cassandra-streams.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cassandra-streams-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://cassandra-streams-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cassandra-streams-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cassandra-streams-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cassandra-streams-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cassandra-streams-fips.{region}.api.amazonwebservices.eu",
      },
    ],
    dualStack: [],
    fipsDualStack: [],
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

const keyspacesStreamsErrorValidationException = {
  name: "ValidationException",
  code: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const keyspacesStreamsErrorAccessDeniedException = {
  name: "AccessDeniedException",
  code: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const keyspacesStreamsErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  code: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const keyspacesStreamsErrorThrottlingException = {
  name: "ThrottlingException",
  code: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const keyspacesStreamsErrorInternalServerException = {
  name: "InternalServerException",
  code: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const getRecordsOperation = () =>
  ({
    name: "GetRecords",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KeyspacesStreams.GetRecords",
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
      keyspacesStreamsErrorValidationException,
      keyspacesStreamsErrorAccessDeniedException,
      keyspacesStreamsErrorResourceNotFoundException,
      keyspacesStreamsErrorThrottlingException,
      keyspacesStreamsErrorInternalServerException,
    ],
  }) as const;

const getShardIteratorOperation = () =>
  ({
    name: "GetShardIterator",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KeyspacesStreams.GetShardIterator",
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
      keyspacesStreamsErrorValidationException,
      keyspacesStreamsErrorAccessDeniedException,
      keyspacesStreamsErrorResourceNotFoundException,
      keyspacesStreamsErrorThrottlingException,
      keyspacesStreamsErrorInternalServerException,
    ],
  }) as const;

const getStreamOperation = () =>
  ({
    name: "GetStream",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KeyspacesStreams.GetStream",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_GetStreamInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetStreamInput,
    output: Schemas_GetStreamOutput,
    errors: [
      keyspacesStreamsErrorValidationException,
      keyspacesStreamsErrorAccessDeniedException,
      keyspacesStreamsErrorResourceNotFoundException,
      keyspacesStreamsErrorThrottlingException,
      keyspacesStreamsErrorInternalServerException,
    ],
  }) as const;

const listStreamsOperation = () =>
  ({
    name: "ListStreams",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KeyspacesStreams.ListStreams",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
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
      keyspacesStreamsErrorValidationException,
      keyspacesStreamsErrorAccessDeniedException,
      keyspacesStreamsErrorResourceNotFoundException,
      keyspacesStreamsErrorThrottlingException,
      keyspacesStreamsErrorInternalServerException,
    ],
  }) as const;

/** Retrieves data records from a specified shard in an Amazon Keyspaces data stream. This operation returns a collection of data records from the shard, including the primary key columns and information about modifications made to the captured table data. Each record represents a single data modification in the Amazon Keyspaces table and includes metadata about when the change occurred. */
export const makeGetRecords = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(keyspacesStreamsService)(getRecordsOperation()),
  );

/** Returns a shard iterator that serves as a bookmark for reading data from a specific position in an Amazon Keyspaces data stream's shard. The shard iterator specifies the shard position from which to start reading data records sequentially. You can specify whether to begin reading at the latest record, the oldest record, or at a particular sequence number within the shard. */
export const makeGetShardIterator = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(keyspacesStreamsService)(getShardIteratorOperation()),
  );

/** Returns detailed information about a specific data capture stream for an Amazon Keyspaces table. The information includes the stream's Amazon Resource Name (ARN), creation time, current status, retention period, shard composition, and associated table details. This operation helps you monitor and manage the configuration of your Amazon Keyspaces data streams. This call returns one page. Use getStreamPages to read subsequent pages. */
export const makeGetStream = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(keyspacesStreamsService)(getStreamOperation()),
  );

/** Returns a list of all data capture streams associated with your Amazon Keyspaces account or for a specific keyspace or table. The response includes information such as stream ARNs, table associations, creation timestamps, and current status. This operation helps you discover and manage all active data streams in your Amazon Keyspaces environment. This call returns one page. Use listStreamsPages to read subsequent pages. */
export const makeListStreams = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(keyspacesStreamsService)(listStreamsOperation()),
  );

/** The makeKeyspacesStreamsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeKeyspacesStreamsClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(keyspacesStreamsService);
    const bindOperationPages = aws.bindOperationPages(keyspacesStreamsService);
    const getStreamOperationDefinition = getStreamOperation();
    const listStreamsOperationDefinition = listStreamsOperation();
    return {
      /** Retrieves data records from a specified shard in an Amazon Keyspaces data stream. This operation returns a collection of data records from the shard, including the primary key columns and information about modifications made to the captured table data. Each record represents a single data modification in the Amazon Keyspaces table and includes metadata about when the change occurred. */
      getRecords: bindOperation(getRecordsOperation()),
      /** Returns a shard iterator that serves as a bookmark for reading data from a specific position in an Amazon Keyspaces data stream's shard. The shard iterator specifies the shard position from which to start reading data records sequentially. You can specify whether to begin reading at the latest record, the oldest record, or at a particular sequence number within the shard. */
      getShardIterator: bindOperation(getShardIteratorOperation()),
      /** Returns detailed information about a specific data capture stream for an Amazon Keyspaces table. The information includes the stream's Amazon Resource Name (ARN), creation time, current status, retention period, shard composition, and associated table details. This operation helps you monitor and manage the configuration of your Amazon Keyspaces data streams. This call returns one page. Use getStreamPages to read subsequent pages. */
      getStream: bindOperation(getStreamOperationDefinition),
      /** Returns a list of all data capture streams associated with your Amazon Keyspaces account or for a specific keyspace or table. The response includes information such as stream ARNs, table associations, creation timestamps, and current status. This operation helps you discover and manage all active data streams in your Amazon Keyspaces environment. This call returns one page. Use listStreamsPages to read subsequent pages. */
      listStreams: bindOperation(listStreamsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getStreamPages: bindOperationPages(getStreamOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listStreamsPages: bindOperationPages(listStreamsOperationDefinition),
    };
  },
);
