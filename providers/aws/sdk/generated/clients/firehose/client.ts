import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  ConcurrentModificationException as Schemas_ConcurrentModificationException,
  CreateDeliveryStreamInput as Schemas_CreateDeliveryStreamInput,
  CreateDeliveryStreamOutput as Schemas_CreateDeliveryStreamOutput,
  DeleteDeliveryStreamInput as Schemas_DeleteDeliveryStreamInput,
  DescribeDeliveryStreamInput as Schemas_DescribeDeliveryStreamInput,
  DescribeDeliveryStreamOutput as Schemas_DescribeDeliveryStreamOutput,
  InvalidArgumentException as Schemas_InvalidArgumentException,
  InvalidKMSResourceException as Schemas_InvalidKMSResourceException,
  InvalidSourceException as Schemas_InvalidSourceException,
  LimitExceededException as Schemas_LimitExceededException,
  ListDeliveryStreamsInput as Schemas_ListDeliveryStreamsInput,
  ListDeliveryStreamsOutput as Schemas_ListDeliveryStreamsOutput,
  ListTagsForDeliveryStreamInput as Schemas_ListTagsForDeliveryStreamInput,
  ListTagsForDeliveryStreamOutput as Schemas_ListTagsForDeliveryStreamOutput,
  PutRecordBatchInput as Schemas_PutRecordBatchInput,
  PutRecordBatchOutput as Schemas_PutRecordBatchOutput,
  PutRecordInput as Schemas_PutRecordInput,
  PutRecordOutput as Schemas_PutRecordOutput,
  ResourceInUseException as Schemas_ResourceInUseException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceUnavailableException as Schemas_ServiceUnavailableException,
  StartDeliveryStreamEncryptionInput as Schemas_StartDeliveryStreamEncryptionInput,
  StopDeliveryStreamEncryptionInput as Schemas_StopDeliveryStreamEncryptionInput,
  TagDeliveryStreamInput as Schemas_TagDeliveryStreamInput,
  UntagDeliveryStreamInput as Schemas_UntagDeliveryStreamInput,
  UpdateDestinationInput as Schemas_UpdateDestinationInput,
} from "./schemas.js";

export const firehoseService: AwsServiceDefinition = {
  service: "com.amazonaws.firehose#Firehose_20150804",
  version: "2015-08-04",
  protocol: "awsJson1_1",
  signingName: "firehose",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://firehose.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://firehose.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://firehose.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://firehose.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://firehose.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://firehose.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://firehose-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://firehose-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://firehose-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://firehose-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://firehose-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://firehose-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://firehose.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://firehose.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://firehose.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://firehose.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://firehose.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://firehose.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://firehose-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://firehose-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://firehose-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://firehose-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://firehose-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://firehose-fips.{region}.api.amazonwebservices.eu",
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

const firehoseErrorInvalidArgumentException = {
  name: "InvalidArgumentException",
  retryable: null,
  schema: Schemas_InvalidArgumentException,
};

const firehoseErrorInvalidKMSResourceException = {
  name: "InvalidKMSResourceException",
  retryable: null,
  schema: Schemas_InvalidKMSResourceException,
};

const firehoseErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const firehoseErrorResourceInUseException = {
  name: "ResourceInUseException",
  retryable: null,
  schema: Schemas_ResourceInUseException,
};

const firehoseErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const firehoseErrorInvalidSourceException = {
  name: "InvalidSourceException",
  retryable: null,
  schema: Schemas_InvalidSourceException,
};

const firehoseErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: null,
  schema: Schemas_ServiceUnavailableException,
};

const firehoseErrorConcurrentModificationException = {
  name: "ConcurrentModificationException",
  retryable: null,
  schema: Schemas_ConcurrentModificationException,
};

const createDeliveryStreamOperation = () =>
  ({
    name: "CreateDeliveryStream",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Firehose_20150804.CreateDeliveryStream",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateDeliveryStreamInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateDeliveryStreamInput,
    output: Schemas_CreateDeliveryStreamOutput,
    errors: [
      firehoseErrorInvalidArgumentException,
      firehoseErrorInvalidKMSResourceException,
      firehoseErrorLimitExceededException,
      firehoseErrorResourceInUseException,
    ],
  }) as const;

const deleteDeliveryStreamOperation = () =>
  ({
    name: "DeleteDeliveryStream",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Firehose_20150804.DeleteDeliveryStream",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteDeliveryStreamInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteDeliveryStreamInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      firehoseErrorResourceInUseException,
      firehoseErrorResourceNotFoundException,
    ],
  }) as const;

const describeDeliveryStreamOperation = () =>
  ({
    name: "DescribeDeliveryStream",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Firehose_20150804.DescribeDeliveryStream",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeDeliveryStreamInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeDeliveryStreamInput,
    output: Schemas_DescribeDeliveryStreamOutput,
    errors: [firehoseErrorResourceNotFoundException],
  }) as const;

const listDeliveryStreamsOperation = () =>
  ({
    name: "ListDeliveryStreams",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Firehose_20150804.ListDeliveryStreams",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListDeliveryStreamsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListDeliveryStreamsInput,
    output: Schemas_ListDeliveryStreamsOutput,
    errors: [],
  }) as const;

const listTagsForDeliveryStreamOperation = () =>
  ({
    name: "ListTagsForDeliveryStream",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Firehose_20150804.ListTagsForDeliveryStream",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListTagsForDeliveryStreamInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListTagsForDeliveryStreamInput,
    output: Schemas_ListTagsForDeliveryStreamOutput,
    errors: [
      firehoseErrorInvalidArgumentException,
      firehoseErrorLimitExceededException,
      firehoseErrorResourceNotFoundException,
    ],
  }) as const;

const putRecordOperation = () =>
  ({
    name: "PutRecord",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Firehose_20150804.PutRecord",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PutRecordInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PutRecordInput,
    output: Schemas_PutRecordOutput,
    errors: [
      firehoseErrorInvalidArgumentException,
      firehoseErrorInvalidKMSResourceException,
      firehoseErrorInvalidSourceException,
      firehoseErrorResourceNotFoundException,
      firehoseErrorServiceUnavailableException,
    ],
  }) as const;

const putRecordBatchOperation = () =>
  ({
    name: "PutRecordBatch",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Firehose_20150804.PutRecordBatch",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PutRecordBatchInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PutRecordBatchInput,
    output: Schemas_PutRecordBatchOutput,
    errors: [
      firehoseErrorInvalidArgumentException,
      firehoseErrorInvalidKMSResourceException,
      firehoseErrorInvalidSourceException,
      firehoseErrorResourceNotFoundException,
      firehoseErrorServiceUnavailableException,
    ],
  }) as const;

const startDeliveryStreamEncryptionOperation = () =>
  ({
    name: "StartDeliveryStreamEncryption",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Firehose_20150804.StartDeliveryStreamEncryption",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartDeliveryStreamEncryptionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartDeliveryStreamEncryptionInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      firehoseErrorInvalidArgumentException,
      firehoseErrorInvalidKMSResourceException,
      firehoseErrorLimitExceededException,
      firehoseErrorResourceInUseException,
      firehoseErrorResourceNotFoundException,
    ],
  }) as const;

const stopDeliveryStreamEncryptionOperation = () =>
  ({
    name: "StopDeliveryStreamEncryption",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Firehose_20150804.StopDeliveryStreamEncryption",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StopDeliveryStreamEncryptionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StopDeliveryStreamEncryptionInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      firehoseErrorInvalidArgumentException,
      firehoseErrorLimitExceededException,
      firehoseErrorResourceInUseException,
      firehoseErrorResourceNotFoundException,
    ],
  }) as const;

const tagDeliveryStreamOperation = () =>
  ({
    name: "TagDeliveryStream",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Firehose_20150804.TagDeliveryStream",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_TagDeliveryStreamInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_TagDeliveryStreamInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      firehoseErrorInvalidArgumentException,
      firehoseErrorLimitExceededException,
      firehoseErrorResourceInUseException,
      firehoseErrorResourceNotFoundException,
    ],
  }) as const;

const untagDeliveryStreamOperation = () =>
  ({
    name: "UntagDeliveryStream",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Firehose_20150804.UntagDeliveryStream",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UntagDeliveryStreamInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UntagDeliveryStreamInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      firehoseErrorInvalidArgumentException,
      firehoseErrorLimitExceededException,
      firehoseErrorResourceInUseException,
      firehoseErrorResourceNotFoundException,
    ],
  }) as const;

const updateDestinationOperation = () =>
  ({
    name: "UpdateDestination",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Firehose_20150804.UpdateDestination",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateDestinationInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateDestinationInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      firehoseErrorConcurrentModificationException,
      firehoseErrorInvalidArgumentException,
      firehoseErrorResourceInUseException,
      firehoseErrorResourceNotFoundException,
    ],
  }) as const;

/** Creates a Firehose stream. */
export const makeCreateDeliveryStream = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(firehoseService)(createDeliveryStreamOperation()),
  );

/** Deletes a Firehose stream and its data. Success means AWS accepted the request. */
export const makeDeleteDeliveryStream = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(firehoseService)(deleteDeliveryStreamOperation()),
  );

/** Describes the specified Firehose stream and its status. For example, after your Firehose stream is created, call DescribeDeliveryStream to see whether the Firehose stream is ACTIVE and therefore ready for data to be sent to it. */
export const makeDescribeDeliveryStream = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(firehoseService)(describeDeliveryStreamOperation()),
  );

/** Lists your Firehose streams in alphabetical order of their names. */
export const makeListDeliveryStreams = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(firehoseService)(listDeliveryStreamsOperation()),
  );

/** Lists the tags for the specified Firehose stream. This operation has a limit of five transactions per second per account. */
export const makeListTagsForDeliveryStream = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(firehoseService)(listTagsForDeliveryStreamOperation()),
  );

/** Writes a single data record into an Firehose stream. To write multiple data records into a Firehose stream, use PutRecordBatch. Applications using these operations are referred to as producers. */
export const makePutRecord = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(firehoseService)(putRecordOperation()),
  );

/** Writes multiple data records into a Firehose stream in a single call, which can achieve higher throughput per producer than when writing single records. To write single data records into a Firehose stream, use PutRecord. Applications using these operations are referred to as producers. */
export const makePutRecordBatch = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(firehoseService)(putRecordBatchOperation()),
  );

/** Enables server-side encryption (SSE) for the Firehose stream. Success means AWS accepted the request. */
export const makeStartDeliveryStreamEncryption = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(firehoseService)(
      startDeliveryStreamEncryptionOperation(),
    ),
  );

/** Disables server-side encryption (SSE) for the Firehose stream. Success means AWS accepted the request. */
export const makeStopDeliveryStreamEncryption = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(firehoseService)(stopDeliveryStreamEncryptionOperation()),
  );

/** Adds or updates tags for the specified Firehose stream. A tag is a key-value pair that you can define and assign to Amazon Web Services resources. If you specify a tag that already exists, the tag value is replaced with the value that you specify in the request. Tags are metadata. For example, you can add friendly names and descriptions or other types of information that can help you distinguish the Firehose stream. For more information about tags, see Using Cost Allocation Tags in the Amazon Web Services Billing and Cost Management User Guide. Success means AWS accepted the request. */
export const makeTagDeliveryStream = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(firehoseService)(tagDeliveryStreamOperation()),
  );

/** Removes tags from the specified Firehose stream. Removed tags are deleted, and you can't recover them after this operation successfully completes. Success means AWS accepted the request. */
export const makeUntagDeliveryStream = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(firehoseService)(untagDeliveryStreamOperation()),
  );

/** Updates the specified destination of the specified Firehose stream. Success means AWS accepted the request. */
export const makeUpdateDestination = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(firehoseService)(updateDestinationOperation()),
  );

/** The makeFirehoseClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeFirehoseClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(firehoseService);
    return {
      /** Creates a Firehose stream. */
      createDeliveryStream: bindOperation(createDeliveryStreamOperation()),
      /** Deletes a Firehose stream and its data. Success means AWS accepted the request. */
      deleteDeliveryStream: bindOperation(deleteDeliveryStreamOperation()),
      /** Describes the specified Firehose stream and its status. For example, after your Firehose stream is created, call DescribeDeliveryStream to see whether the Firehose stream is ACTIVE and therefore ready for data to be sent to it. */
      describeDeliveryStream: bindOperation(describeDeliveryStreamOperation()),
      /** Lists your Firehose streams in alphabetical order of their names. */
      listDeliveryStreams: bindOperation(listDeliveryStreamsOperation()),
      /** Lists the tags for the specified Firehose stream. This operation has a limit of five transactions per second per account. */
      listTagsForDeliveryStream: bindOperation(
        listTagsForDeliveryStreamOperation(),
      ),
      /** Writes a single data record into an Firehose stream. To write multiple data records into a Firehose stream, use PutRecordBatch. Applications using these operations are referred to as producers. */
      putRecord: bindOperation(putRecordOperation()),
      /** Writes multiple data records into a Firehose stream in a single call, which can achieve higher throughput per producer than when writing single records. To write single data records into a Firehose stream, use PutRecord. Applications using these operations are referred to as producers. */
      putRecordBatch: bindOperation(putRecordBatchOperation()),
      /** Enables server-side encryption (SSE) for the Firehose stream. Success means AWS accepted the request. */
      startDeliveryStreamEncryption: bindOperation(
        startDeliveryStreamEncryptionOperation(),
      ),
      /** Disables server-side encryption (SSE) for the Firehose stream. Success means AWS accepted the request. */
      stopDeliveryStreamEncryption: bindOperation(
        stopDeliveryStreamEncryptionOperation(),
      ),
      /** Adds or updates tags for the specified Firehose stream. A tag is a key-value pair that you can define and assign to Amazon Web Services resources. If you specify a tag that already exists, the tag value is replaced with the value that you specify in the request. Tags are metadata. For example, you can add friendly names and descriptions or other types of information that can help you distinguish the Firehose stream. For more information about tags, see Using Cost Allocation Tags in the Amazon Web Services Billing and Cost Management User Guide. Success means AWS accepted the request. */
      tagDeliveryStream: bindOperation(tagDeliveryStreamOperation()),
      /** Removes tags from the specified Firehose stream. Removed tags are deleted, and you can't recover them after this operation successfully completes. Success means AWS accepted the request. */
      untagDeliveryStream: bindOperation(untagDeliveryStreamOperation()),
      /** Updates the specified destination of the specified Firehose stream. Success means AWS accepted the request. */
      updateDestination: bindOperation(updateDestinationOperation()),
    };
  },
);
