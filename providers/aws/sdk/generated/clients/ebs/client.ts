import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsHttpBlobRequest } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { flow as FxFunction_flow } from "effect/Function";
import {
  Empty as HttpApiSchema_Empty,
  StreamUint8Array as HttpApiSchema_StreamUint8Array,
  WithHeaders as HttpApiSchema_WithHeaders,
} from "effect/http-api/HttpApiSchema";
import {
  encodeKeys as FxSchema_encodeKeys,
  toCodecStringTree as FxSchema_toCodecStringTree,
  Uint8Array as FxSchema_Uint8Array,
} from "effect/Schema";
import {
  assign as FxStruct_assign,
  pick as FxStruct_pick,
} from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  CompleteSnapshotRequest as Schemas_CompleteSnapshotRequest,
  CompleteSnapshotResponseContent as Schemas_CompleteSnapshotResponseContent,
  ConcurrentLimitExceededException as Schemas_ConcurrentLimitExceededException,
  ConflictException as Schemas_ConflictException,
  GetSnapshotBlockRequest as Schemas_GetSnapshotBlockRequest,
  GetSnapshotBlockResponse as Schemas_GetSnapshotBlockResponse,
  InternalServerException as Schemas_InternalServerException,
  ListChangedBlocksRequest as Schemas_ListChangedBlocksRequest,
  ListChangedBlocksResponseContent as Schemas_ListChangedBlocksResponseContent,
  ListSnapshotBlocksRequest as Schemas_ListSnapshotBlocksRequest,
  ListSnapshotBlocksResponseContent as Schemas_ListSnapshotBlocksResponseContent,
  PutSnapshotBlockRequest as Schemas_PutSnapshotBlockRequest,
  RequestThrottledException as Schemas_RequestThrottledException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartSnapshotRequest as Schemas_StartSnapshotRequest,
  StartSnapshotResponseContent as Schemas_StartSnapshotResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const ebsService: AwsServiceDefinition = {
  service: "com.amazonaws.ebs#Ebs",
  version: "2019-11-02",
  protocol: "restJson1",
  signingName: "ebs",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ebs.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://ebs.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ebs.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ebs.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ebs.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ebs.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ebs-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://ebs-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ebs-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ebs-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ebs-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ebs-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ebs.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://ebs.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ebs.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ebs.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ebs.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ebs.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ebs-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://ebs-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ebs-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ebs-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ebs-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ebs-fips.{region}.api.amazonwebservices.eu",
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

const ebsErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const ebsErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const ebsErrorRequestThrottledException = {
  name: "RequestThrottledException",
  retryable: null,
  schema: Schemas_RequestThrottledException,
};

const ebsErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const ebsErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const ebsErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const ebsErrorConcurrentLimitExceededException = {
  name: "ConcurrentLimitExceededException",
  retryable: null,
  schema: Schemas_ConcurrentLimitExceededException,
};

const ebsErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const completeSnapshotOperation = () =>
  ({
    name: "CompleteSnapshot",
    method: "POST",
    path: "/snapshots/completion/:SnapshotId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_CompleteSnapshotRequest.mapFields(
        FxStruct_pick(["SnapshotId"]),
      ),
      headers: Schemas_CompleteSnapshotRequest.mapFields(
        FxStruct_pick([
          "ChecksumAggregationMethod",
          "Checksum",
          "ChecksumAlgorithm",
          "ChangedBlocksCount",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          ChecksumAggregationMethod: "x-amz-Checksum-Aggregation-Method",
          Checksum: "x-amz-Checksum",
          ChecksumAlgorithm: "x-amz-Checksum-Algorithm",
          ChangedBlocksCount: "x-amz-ChangedBlocksCount",
        }),
      ),
    },
    input: Schemas_CompleteSnapshotRequest,
    output: Schemas_CompleteSnapshotResponseContent,
    errors: [
      ebsErrorAccessDeniedException,
      ebsErrorInternalServerException,
      ebsErrorRequestThrottledException,
      ebsErrorResourceNotFoundException,
      ebsErrorServiceQuotaExceededException,
      ebsErrorValidationException,
    ],
  }) as const;

const getSnapshotBlockOperation = () =>
  ({
    name: "GetSnapshotBlock",
    method: "GET",
    path: "/snapshots/:SnapshotId/blocks/:BlockIndex",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSnapshotBlockRequest.mapFields(
        FxStruct_pick(["SnapshotId", "BlockIndex"]),
      ),
      query: Schemas_GetSnapshotBlockRequest.mapFields(
        FxStruct_pick(["BlockToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          BlockToken: "blockToken",
        }),
      ),
    },
    input: Schemas_GetSnapshotBlockRequest,
    output: HttpApiSchema_WithHeaders(
      HttpApiSchema_StreamUint8Array({
        contentType: "application/octet-stream",
      }),
      FxSchema_toCodecStringTree(
        Schemas_GetSnapshotBlockResponse.mapFields(
          FxStruct_pick(["DataLength", "Checksum", "ChecksumAlgorithm"]),
        ).pipe(
          FxSchema_encodeKeys({
            DataLength: "x-amz-data-length",
            Checksum: "x-amz-checksum",
            ChecksumAlgorithm: "x-amz-checksum-algorithm",
          }),
        ),
      ),
    ),
    errors: [
      ebsErrorAccessDeniedException,
      ebsErrorInternalServerException,
      ebsErrorRequestThrottledException,
      ebsErrorResourceNotFoundException,
      ebsErrorServiceQuotaExceededException,
      ebsErrorValidationException,
    ],
  }) as const;

const listChangedBlocksOperation = () =>
  ({
    name: "ListChangedBlocks",
    method: "GET",
    path: "/snapshots/:SecondSnapshotId/changedblocks",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListChangedBlocksRequest.mapFields(
        FxStruct_pick(["SecondSnapshotId"]),
      ),
      query: Schemas_ListChangedBlocksRequest.mapFields(
        FxStruct_pick([
          "FirstSnapshotId",
          "NextToken",
          "MaxResults",
          "StartingBlockIndex",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          FirstSnapshotId: "firstSnapshotId",
          NextToken: "pageToken",
          MaxResults: "maxResults",
          StartingBlockIndex: "startingBlockIndex",
        }),
      ),
    },
    input: Schemas_ListChangedBlocksRequest,
    output: Schemas_ListChangedBlocksResponseContent,
    errors: [
      ebsErrorAccessDeniedException,
      ebsErrorInternalServerException,
      ebsErrorRequestThrottledException,
      ebsErrorResourceNotFoundException,
      ebsErrorServiceQuotaExceededException,
      ebsErrorValidationException,
    ],
  }) as const;

const listSnapshotBlocksOperation = () =>
  ({
    name: "ListSnapshotBlocks",
    method: "GET",
    path: "/snapshots/:SnapshotId/blocks",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListSnapshotBlocksRequest.mapFields(
        FxStruct_pick(["SnapshotId"]),
      ),
      query: Schemas_ListSnapshotBlocksRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "StartingBlockIndex"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "pageToken",
          MaxResults: "maxResults",
          StartingBlockIndex: "startingBlockIndex",
        }),
      ),
    },
    input: Schemas_ListSnapshotBlocksRequest,
    output: Schemas_ListSnapshotBlocksResponseContent,
    errors: [
      ebsErrorAccessDeniedException,
      ebsErrorInternalServerException,
      ebsErrorRequestThrottledException,
      ebsErrorResourceNotFoundException,
      ebsErrorServiceQuotaExceededException,
      ebsErrorValidationException,
    ],
  }) as const;

const putSnapshotBlockOperation = () =>
  ({
    name: "PutSnapshotBlock",
    method: "PUT",
    path: "/snapshots/:SnapshotId/blocks/:BlockIndex",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_PutSnapshotBlockRequest.mapFields(
        FxStruct_pick(["SnapshotId", "BlockIndex"]),
      ),
      headers: Schemas_PutSnapshotBlockRequest.mapFields(
        FxStruct_pick([
          "Progress",
          "Checksum",
          "ChecksumAlgorithm",
          "DataLength",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          Progress: "x-amz-Progress",
          Checksum: "x-amz-Checksum",
          ChecksumAlgorithm: "x-amz-Checksum-Algorithm",
          DataLength: "x-amz-Data-Length",
        }),
      ),
      payload: awsHttpBlobRequest(
        Schemas_PutSnapshotBlockRequest.mapFields(
          FxStruct_assign({ BlockData: FxSchema_Uint8Array }),
        ),
        (value) => value.BlockData,
        "application/octet-stream",
      ),
      streamPayload: {
        member: "BlockData",
        input: Schemas_PutSnapshotBlockRequest,
        schema: HttpApiSchema_StreamUint8Array({
          contentType: "application/octet-stream",
        }),
      },
    },
    input: Schemas_PutSnapshotBlockRequest,
    output: HttpApiSchema_Empty(201),
    errors: [
      ebsErrorAccessDeniedException,
      ebsErrorInternalServerException,
      ebsErrorRequestThrottledException,
      ebsErrorResourceNotFoundException,
      ebsErrorServiceQuotaExceededException,
      ebsErrorValidationException,
    ],
  }) as const;

const startSnapshotOperation = () =>
  ({
    name: "StartSnapshot",
    method: "POST",
    path: "/snapshots",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_StartSnapshotRequest.mapFields(
        FxStruct_pick([
          "Description",
          "KmsKeyArn",
          "Encrypted",
          "Timeout",
          "ParentSnapshotId",
          "ClientToken",
          "VolumeSize",
          "Tags",
        ]),
      ),
    },
    input: Schemas_StartSnapshotRequest,
    output: Schemas_StartSnapshotResponseContent,
    errors: [
      ebsErrorAccessDeniedException,
      ebsErrorConcurrentLimitExceededException,
      ebsErrorConflictException,
      ebsErrorInternalServerException,
      ebsErrorRequestThrottledException,
      ebsErrorResourceNotFoundException,
      ebsErrorServiceQuotaExceededException,
      ebsErrorValidationException,
    ],
  }) as const;

/** Seals and completes the snapshot after all of the required blocks of data have been written to it. Completing the snapshot changes the status to completed. You cannot write new blocks to a snapshot after it has been completed. */
export const makeCompleteSnapshot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ebsService)(completeSnapshotOperation()),
  );

/** Returns the data in a block in an Amazon Elastic Block Store snapshot. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
export const makeGetSnapshotBlock = () =>
  FxEffect_map(AwsClient, (aws) =>
    FxFunction_flow(
      aws.bindStreamingOperation(ebsService)(getSnapshotBlockOperation()),
      FxEffect_map((response) =>
        FxStruct_assign(response.headers, { BlockData: response.body }),
      ),
    ),
  );

/** Returns information about the blocks that are different between two Amazon Elastic Block Store snapshots of the same volume/snapshot lineage. This call returns one page. Use listChangedBlocksPages to read subsequent pages. */
export const makeListChangedBlocks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ebsService)(listChangedBlocksOperation()),
  );

/** Returns information about the blocks in an Amazon Elastic Block Store snapshot. This call returns one page. Use listSnapshotBlocksPages to read subsequent pages. */
export const makeListSnapshotBlocks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ebsService)(listSnapshotBlocksOperation()),
  );

/** Writes a block of data to a snapshot. If the specified block contains data, the existing data is overwritten. The target snapshot must be in the pending state. Success means AWS accepted the request. */
export const makePutSnapshotBlock = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ebsService)(putSnapshotBlockOperation()),
  );

/** Creates a new Amazon EBS snapshot. The new snapshot enters the pending state after the request completes. */
export const makeStartSnapshot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ebsService)(startSnapshotOperation()),
  );

/** The makeEBSClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeEBSClient = /* @__PURE__ */ FxEffect_map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(ebsService);
  const bindStreamingOperation = aws.bindStreamingOperation(ebsService);
  const bindOperationPages = aws.bindOperationPages(ebsService);
  const listChangedBlocksOperationDefinition = listChangedBlocksOperation();
  const listSnapshotBlocksOperationDefinition = listSnapshotBlocksOperation();
  return {
    /** Seals and completes the snapshot after all of the required blocks of data have been written to it. Completing the snapshot changes the status to completed. You cannot write new blocks to a snapshot after it has been completed. */
    completeSnapshot: bindOperation(completeSnapshotOperation()),
    /** Returns the data in a block in an Amazon Elastic Block Store snapshot. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
    getSnapshotBlock: FxFunction_flow(
      bindStreamingOperation(getSnapshotBlockOperation()),
      FxEffect_map((response) =>
        FxStruct_assign(response.headers, { BlockData: response.body }),
      ),
    ),
    /** Returns information about the blocks that are different between two Amazon Elastic Block Store snapshots of the same volume/snapshot lineage. This call returns one page. Use listChangedBlocksPages to read subsequent pages. */
    listChangedBlocks: bindOperation(listChangedBlocksOperationDefinition),
    /** Returns information about the blocks in an Amazon Elastic Block Store snapshot. This call returns one page. Use listSnapshotBlocksPages to read subsequent pages. */
    listSnapshotBlocks: bindOperation(listSnapshotBlocksOperationDefinition),
    /** Writes a block of data to a snapshot. If the specified block contains data, the existing data is overwritten. The target snapshot must be in the pending state. Success means AWS accepted the request. */
    putSnapshotBlock: bindOperation(putSnapshotBlockOperation()),
    /** Creates a new Amazon EBS snapshot. The new snapshot enters the pending state after the request completes. */
    startSnapshot: bindOperation(startSnapshotOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listChangedBlocksPages: bindOperationPages(
      listChangedBlocksOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSnapshotBlocksPages: bindOperationPages(
      listSnapshotBlocksOperationDefinition,
    ),
  };
});
