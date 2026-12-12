import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  ConflictException as Schemas_ConflictException,
  CreateIndexInput as Schemas_CreateIndexInput,
  CreateIndexResponseContent as Schemas_CreateIndexResponseContent,
  CreateVectorBucketInput as Schemas_CreateVectorBucketInput,
  CreateVectorBucketResponseContent as Schemas_CreateVectorBucketResponseContent,
  DeleteIndexInput as Schemas_DeleteIndexInput,
  DeleteVectorBucketInput as Schemas_DeleteVectorBucketInput,
  DeleteVectorBucketPolicyInput as Schemas_DeleteVectorBucketPolicyInput,
  DeleteVectorsInput as Schemas_DeleteVectorsInput,
  GetIndexInput as Schemas_GetIndexInput,
  GetIndexResponseContent as Schemas_GetIndexResponseContent,
  GetVectorBucketInput as Schemas_GetVectorBucketInput,
  GetVectorBucketPolicyInput as Schemas_GetVectorBucketPolicyInput,
  GetVectorBucketPolicyResponseContent as Schemas_GetVectorBucketPolicyResponseContent,
  GetVectorBucketResponseContent as Schemas_GetVectorBucketResponseContent,
  GetVectorsInput as Schemas_GetVectorsInput,
  GetVectorsResponseContent as Schemas_GetVectorsResponseContent,
  InternalServerException as Schemas_InternalServerException,
  KmsDisabledException as Schemas_KmsDisabledException,
  KmsInvalidKeyUsageException as Schemas_KmsInvalidKeyUsageException,
  KmsInvalidStateException as Schemas_KmsInvalidStateException,
  KmsNotFoundException as Schemas_KmsNotFoundException,
  ListIndexesInput as Schemas_ListIndexesInput,
  ListIndexesResponseContent as Schemas_ListIndexesResponseContent,
  ListTagsForResourceInput as Schemas_ListTagsForResourceInput,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ListVectorBucketsInput as Schemas_ListVectorBucketsInput,
  ListVectorBucketsResponseContent as Schemas_ListVectorBucketsResponseContent,
  ListVectorsInput as Schemas_ListVectorsInput,
  ListVectorsResponseContent as Schemas_ListVectorsResponseContent,
  NotFoundException as Schemas_NotFoundException,
  PutVectorBucketDefaultIndexModeInput as Schemas_PutVectorBucketDefaultIndexModeInput,
  PutVectorBucketPolicyInput as Schemas_PutVectorBucketPolicyInput,
  PutVectorsInput as Schemas_PutVectorsInput,
  QueryVectorsInput as Schemas_QueryVectorsInput,
  QueryVectorsResponseContent as Schemas_QueryVectorsResponseContent,
  RequestTimeoutException as Schemas_RequestTimeoutException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  ServiceUnavailableException as Schemas_ServiceUnavailableException,
  TagResourceInput as Schemas_TagResourceInput,
  TooManyRequestsException as Schemas_TooManyRequestsException,
  UntagResourceInput as Schemas_UntagResourceInput,
  UpdateIndexModeInput as Schemas_UpdateIndexModeInput,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const s3VectorsService: AwsServiceDefinition = {
  service: "com.amazonaws.s3vectors#S3Vectors",
  version: "2025-07-15",
  protocol: "restJson1",
  signingName: "s3vectors",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://s3vectors.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://s3vectors.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://s3vectors.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://s3vectors.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://s3vectors.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://s3vectors.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://s3vectors-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://s3vectors-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://s3vectors-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://s3vectors-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://s3vectors-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://s3vectors-fips.{region}.api.amazonwebservices.eu",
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

const s3VectorsErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const s3VectorsErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: Schemas_NotFoundException,
};

const s3VectorsErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const s3VectorsErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: {},
  schema: Schemas_ServiceUnavailableException,
};

const s3VectorsErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const s3VectorsErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const s3VectorsErrorRequestTimeoutException = {
  name: "RequestTimeoutException",
  retryable: {},
  schema: Schemas_RequestTimeoutException,
};

const s3VectorsErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_TooManyRequestsException,
};

const s3VectorsErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const s3VectorsErrorKmsDisabledException = {
  name: "KmsDisabledException",
  retryable: null,
  schema: Schemas_KmsDisabledException,
};

const s3VectorsErrorKmsInvalidKeyUsageException = {
  name: "KmsInvalidKeyUsageException",
  retryable: null,
  schema: Schemas_KmsInvalidKeyUsageException,
};

const s3VectorsErrorKmsInvalidStateException = {
  name: "KmsInvalidStateException",
  retryable: null,
  schema: Schemas_KmsInvalidStateException,
};

const s3VectorsErrorKmsNotFoundException = {
  name: "KmsNotFoundException",
  retryable: null,
  schema: Schemas_KmsNotFoundException,
};

const createIndexOperation = () =>
  ({
    name: "CreateIndex",
    method: "POST",
    path: "/CreateIndex",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateIndexInput.mapFields(
        FxStruct_pick([
          "indexName",
          "dataType",
          "encryptionConfiguration",
          "metadataConfiguration",
          "distanceMetric",
          "vectorBucketName",
          "dimension",
          "vectorBucketArn",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateIndexInput,
    output: Schemas_CreateIndexResponseContent,
    errors: [
      s3VectorsErrorConflictException,
      s3VectorsErrorNotFoundException,
      s3VectorsErrorServiceQuotaExceededException,
      s3VectorsErrorServiceUnavailableException,
      s3VectorsErrorAccessDeniedException,
      s3VectorsErrorInternalServerException,
      s3VectorsErrorRequestTimeoutException,
      s3VectorsErrorTooManyRequestsException,
      s3VectorsErrorValidationException,
    ],
  }) as const;

const createVectorBucketOperation = () =>
  ({
    name: "CreateVectorBucket",
    method: "POST",
    path: "/CreateVectorBucket",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateVectorBucketInput.mapFields(
        FxStruct_pick(["encryptionConfiguration", "vectorBucketName", "tags"]),
      ),
    },
    input: Schemas_CreateVectorBucketInput,
    output: Schemas_CreateVectorBucketResponseContent,
    errors: [
      s3VectorsErrorConflictException,
      s3VectorsErrorServiceQuotaExceededException,
      s3VectorsErrorServiceUnavailableException,
      s3VectorsErrorAccessDeniedException,
      s3VectorsErrorInternalServerException,
      s3VectorsErrorRequestTimeoutException,
      s3VectorsErrorTooManyRequestsException,
      s3VectorsErrorValidationException,
    ],
  }) as const;

const deleteIndexOperation = () =>
  ({
    name: "DeleteIndex",
    method: "POST",
    path: "/DeleteIndex",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteIndexInput.mapFields(
        FxStruct_pick(["indexName", "vectorBucketName", "indexArn"]),
      ),
    },
    input: Schemas_DeleteIndexInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      s3VectorsErrorNotFoundException,
      s3VectorsErrorServiceUnavailableException,
      s3VectorsErrorAccessDeniedException,
      s3VectorsErrorInternalServerException,
      s3VectorsErrorRequestTimeoutException,
      s3VectorsErrorTooManyRequestsException,
      s3VectorsErrorValidationException,
    ],
  }) as const;

const deleteVectorBucketOperation = () =>
  ({
    name: "DeleteVectorBucket",
    method: "POST",
    path: "/DeleteVectorBucket",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteVectorBucketInput.mapFields(
        FxStruct_pick(["vectorBucketName", "vectorBucketArn"]),
      ),
    },
    input: Schemas_DeleteVectorBucketInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      s3VectorsErrorConflictException,
      s3VectorsErrorNotFoundException,
      s3VectorsErrorServiceUnavailableException,
      s3VectorsErrorAccessDeniedException,
      s3VectorsErrorInternalServerException,
      s3VectorsErrorRequestTimeoutException,
      s3VectorsErrorTooManyRequestsException,
      s3VectorsErrorValidationException,
    ],
  }) as const;

const deleteVectorBucketPolicyOperation = () =>
  ({
    name: "DeleteVectorBucketPolicy",
    method: "POST",
    path: "/DeleteVectorBucketPolicy",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteVectorBucketPolicyInput.mapFields(
        FxStruct_pick(["vectorBucketName", "vectorBucketArn"]),
      ),
    },
    input: Schemas_DeleteVectorBucketPolicyInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      s3VectorsErrorNotFoundException,
      s3VectorsErrorServiceUnavailableException,
      s3VectorsErrorAccessDeniedException,
      s3VectorsErrorInternalServerException,
      s3VectorsErrorRequestTimeoutException,
      s3VectorsErrorTooManyRequestsException,
      s3VectorsErrorValidationException,
    ],
  }) as const;

const deleteVectorsOperation = () =>
  ({
    name: "DeleteVectors",
    method: "POST",
    path: "/DeleteVectors",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteVectorsInput.mapFields(
        FxStruct_pick(["indexName", "keys", "vectorBucketName", "indexArn"]),
      ),
    },
    input: Schemas_DeleteVectorsInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      s3VectorsErrorAccessDeniedException,
      s3VectorsErrorKmsDisabledException,
      s3VectorsErrorKmsInvalidKeyUsageException,
      s3VectorsErrorKmsInvalidStateException,
      s3VectorsErrorKmsNotFoundException,
      s3VectorsErrorNotFoundException,
      s3VectorsErrorServiceUnavailableException,
      s3VectorsErrorInternalServerException,
      s3VectorsErrorRequestTimeoutException,
      s3VectorsErrorTooManyRequestsException,
      s3VectorsErrorValidationException,
    ],
  }) as const;

const getIndexOperation = () =>
  ({
    name: "GetIndex",
    method: "POST",
    path: "/GetIndex",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetIndexInput.mapFields(
        FxStruct_pick(["indexName", "vectorBucketName", "indexArn"]),
      ),
    },
    input: Schemas_GetIndexInput,
    output: Schemas_GetIndexResponseContent,
    errors: [
      s3VectorsErrorNotFoundException,
      s3VectorsErrorServiceUnavailableException,
      s3VectorsErrorAccessDeniedException,
      s3VectorsErrorInternalServerException,
      s3VectorsErrorRequestTimeoutException,
      s3VectorsErrorTooManyRequestsException,
      s3VectorsErrorValidationException,
    ],
  }) as const;

const getVectorBucketOperation = () =>
  ({
    name: "GetVectorBucket",
    method: "POST",
    path: "/GetVectorBucket",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetVectorBucketInput.mapFields(
        FxStruct_pick(["vectorBucketName", "vectorBucketArn"]),
      ),
    },
    input: Schemas_GetVectorBucketInput,
    output: Schemas_GetVectorBucketResponseContent,
    errors: [
      s3VectorsErrorNotFoundException,
      s3VectorsErrorServiceUnavailableException,
      s3VectorsErrorAccessDeniedException,
      s3VectorsErrorInternalServerException,
      s3VectorsErrorRequestTimeoutException,
      s3VectorsErrorTooManyRequestsException,
      s3VectorsErrorValidationException,
    ],
  }) as const;

const getVectorBucketPolicyOperation = () =>
  ({
    name: "GetVectorBucketPolicy",
    method: "POST",
    path: "/GetVectorBucketPolicy",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetVectorBucketPolicyInput.mapFields(
        FxStruct_pick(["vectorBucketName", "vectorBucketArn"]),
      ),
    },
    input: Schemas_GetVectorBucketPolicyInput,
    output: Schemas_GetVectorBucketPolicyResponseContent,
    errors: [
      s3VectorsErrorNotFoundException,
      s3VectorsErrorServiceUnavailableException,
      s3VectorsErrorAccessDeniedException,
      s3VectorsErrorInternalServerException,
      s3VectorsErrorRequestTimeoutException,
      s3VectorsErrorTooManyRequestsException,
      s3VectorsErrorValidationException,
    ],
  }) as const;

const getVectorsOperation = () =>
  ({
    name: "GetVectors",
    method: "POST",
    path: "/GetVectors",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetVectorsInput.mapFields(
        FxStruct_pick([
          "returnMetadata",
          "indexName",
          "keys",
          "returnData",
          "vectorBucketName",
          "indexArn",
        ]),
      ),
    },
    input: Schemas_GetVectorsInput,
    output: Schemas_GetVectorsResponseContent,
    errors: [
      s3VectorsErrorKmsDisabledException,
      s3VectorsErrorKmsInvalidKeyUsageException,
      s3VectorsErrorKmsInvalidStateException,
      s3VectorsErrorKmsNotFoundException,
      s3VectorsErrorNotFoundException,
      s3VectorsErrorServiceUnavailableException,
      s3VectorsErrorAccessDeniedException,
      s3VectorsErrorInternalServerException,
      s3VectorsErrorRequestTimeoutException,
      s3VectorsErrorTooManyRequestsException,
      s3VectorsErrorValidationException,
    ],
  }) as const;

const listIndexesOperation = () =>
  ({
    name: "ListIndexes",
    method: "POST",
    path: "/ListIndexes",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListIndexesInput.mapFields(
        FxStruct_pick([
          "maxResults",
          "nextToken",
          "prefix",
          "vectorBucketName",
          "vectorBucketArn",
        ]),
      ),
    },
    input: Schemas_ListIndexesInput,
    output: Schemas_ListIndexesResponseContent,
    errors: [
      s3VectorsErrorNotFoundException,
      s3VectorsErrorServiceUnavailableException,
      s3VectorsErrorAccessDeniedException,
      s3VectorsErrorInternalServerException,
      s3VectorsErrorRequestTimeoutException,
      s3VectorsErrorTooManyRequestsException,
      s3VectorsErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTagsForResourceInput.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceInput,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      s3VectorsErrorNotFoundException,
      s3VectorsErrorServiceUnavailableException,
      s3VectorsErrorAccessDeniedException,
      s3VectorsErrorInternalServerException,
      s3VectorsErrorRequestTimeoutException,
      s3VectorsErrorTooManyRequestsException,
      s3VectorsErrorValidationException,
    ],
  }) as const;

const listVectorBucketsOperation = () =>
  ({
    name: "ListVectorBuckets",
    method: "POST",
    path: "/ListVectorBuckets",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListVectorBucketsInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "prefix"]),
      ),
    },
    input: Schemas_ListVectorBucketsInput,
    output: Schemas_ListVectorBucketsResponseContent,
    errors: [
      s3VectorsErrorServiceUnavailableException,
      s3VectorsErrorAccessDeniedException,
      s3VectorsErrorInternalServerException,
      s3VectorsErrorRequestTimeoutException,
      s3VectorsErrorTooManyRequestsException,
      s3VectorsErrorValidationException,
    ],
  }) as const;

const listVectorsOperation = () =>
  ({
    name: "ListVectors",
    method: "POST",
    path: "/ListVectors",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListVectorsInput.mapFields(
        FxStruct_pick([
          "returnMetadata",
          "indexName",
          "maxResults",
          "nextToken",
          "returnData",
          "segmentIndex",
          "vectorBucketName",
          "segmentCount",
          "indexArn",
        ]),
      ),
    },
    input: Schemas_ListVectorsInput,
    output: Schemas_ListVectorsResponseContent,
    errors: [
      s3VectorsErrorAccessDeniedException,
      s3VectorsErrorNotFoundException,
      s3VectorsErrorServiceUnavailableException,
      s3VectorsErrorInternalServerException,
      s3VectorsErrorRequestTimeoutException,
      s3VectorsErrorTooManyRequestsException,
      s3VectorsErrorValidationException,
    ],
  }) as const;

const putVectorBucketDefaultIndexModeOperation = () =>
  ({
    name: "PutVectorBucketDefaultIndexMode",
    method: "POST",
    path: "/PutVectorBucketDefaultIndexMode",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_PutVectorBucketDefaultIndexModeInput.mapFields(
        FxStruct_pick([
          "defaultIndexMode",
          "vectorBucketName",
          "vectorBucketArn",
        ]),
      ),
    },
    input: Schemas_PutVectorBucketDefaultIndexModeInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      s3VectorsErrorNotFoundException,
      s3VectorsErrorServiceUnavailableException,
      s3VectorsErrorAccessDeniedException,
      s3VectorsErrorInternalServerException,
      s3VectorsErrorRequestTimeoutException,
      s3VectorsErrorTooManyRequestsException,
      s3VectorsErrorValidationException,
    ],
  }) as const;

const putVectorBucketPolicyOperation = () =>
  ({
    name: "PutVectorBucketPolicy",
    method: "POST",
    path: "/PutVectorBucketPolicy",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_PutVectorBucketPolicyInput.mapFields(
        FxStruct_pick(["vectorBucketName", "vectorBucketArn", "policy"]),
      ),
    },
    input: Schemas_PutVectorBucketPolicyInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      s3VectorsErrorNotFoundException,
      s3VectorsErrorServiceUnavailableException,
      s3VectorsErrorAccessDeniedException,
      s3VectorsErrorInternalServerException,
      s3VectorsErrorRequestTimeoutException,
      s3VectorsErrorTooManyRequestsException,
      s3VectorsErrorValidationException,
    ],
  }) as const;

const putVectorsOperation = () =>
  ({
    name: "PutVectors",
    method: "POST",
    path: "/PutVectors",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_PutVectorsInput.mapFields(
        FxStruct_pick(["vectors", "indexName", "vectorBucketName", "indexArn"]),
      ),
    },
    input: Schemas_PutVectorsInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      s3VectorsErrorAccessDeniedException,
      s3VectorsErrorKmsDisabledException,
      s3VectorsErrorKmsInvalidKeyUsageException,
      s3VectorsErrorKmsInvalidStateException,
      s3VectorsErrorKmsNotFoundException,
      s3VectorsErrorNotFoundException,
      s3VectorsErrorServiceQuotaExceededException,
      s3VectorsErrorServiceUnavailableException,
      s3VectorsErrorInternalServerException,
      s3VectorsErrorRequestTimeoutException,
      s3VectorsErrorTooManyRequestsException,
      s3VectorsErrorValidationException,
    ],
  }) as const;

const queryVectorsOperation = () =>
  ({
    name: "QueryVectors",
    method: "POST",
    path: "/QueryVectors",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_QueryVectorsInput.mapFields(
        FxStruct_pick([
          "topK",
          "filter",
          "queryVector",
          "queryMode",
          "returnMetadata",
          "returnDistance",
          "indexName",
          "nextToken",
          "vectorBucketName",
          "indexArn",
        ]),
      ),
    },
    input: Schemas_QueryVectorsInput,
    output: Schemas_QueryVectorsResponseContent,
    errors: [
      s3VectorsErrorKmsDisabledException,
      s3VectorsErrorKmsInvalidKeyUsageException,
      s3VectorsErrorKmsInvalidStateException,
      s3VectorsErrorKmsNotFoundException,
      s3VectorsErrorNotFoundException,
      s3VectorsErrorServiceUnavailableException,
      s3VectorsErrorAccessDeniedException,
      s3VectorsErrorInternalServerException,
      s3VectorsErrorRequestTimeoutException,
      s3VectorsErrorTooManyRequestsException,
      s3VectorsErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_TagResourceInput.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_TagResourceInput.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      s3VectorsErrorConflictException,
      s3VectorsErrorNotFoundException,
      s3VectorsErrorServiceUnavailableException,
      s3VectorsErrorAccessDeniedException,
      s3VectorsErrorInternalServerException,
      s3VectorsErrorRequestTimeoutException,
      s3VectorsErrorTooManyRequestsException,
      s3VectorsErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UntagResourceInput.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      query: Schemas_UntagResourceInput.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      s3VectorsErrorConflictException,
      s3VectorsErrorNotFoundException,
      s3VectorsErrorServiceUnavailableException,
      s3VectorsErrorAccessDeniedException,
      s3VectorsErrorInternalServerException,
      s3VectorsErrorRequestTimeoutException,
      s3VectorsErrorTooManyRequestsException,
      s3VectorsErrorValidationException,
    ],
  }) as const;

const updateIndexModeOperation = () =>
  ({
    name: "UpdateIndexMode",
    method: "POST",
    path: "/UpdateIndexMode",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateIndexModeInput.mapFields(
        FxStruct_pick([
          "indexName",
          "vectorBucketName",
          "indexMode",
          "indexArn",
        ]),
      ),
    },
    input: Schemas_UpdateIndexModeInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      s3VectorsErrorNotFoundException,
      s3VectorsErrorServiceUnavailableException,
      s3VectorsErrorAccessDeniedException,
      s3VectorsErrorInternalServerException,
      s3VectorsErrorRequestTimeoutException,
      s3VectorsErrorTooManyRequestsException,
      s3VectorsErrorValidationException,
    ],
  }) as const;

/** Creates a vector index within a vector bucket. To specify the vector bucket, you must use either the vector bucket name or the vector bucket Amazon Resource Name (ARN). */
export const makeCreateIndex = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3VectorsService)(createIndexOperation()),
  );

/** Creates a vector bucket in the Amazon Web Services Region that you want your bucket to be in. */
export const makeCreateVectorBucket = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3VectorsService)(createVectorBucketOperation()),
  );

/** Deletes a vector index. To specify the vector index, you can either use both the vector bucket name and vector index name, or use the vector index Amazon Resource Name (ARN). Success means AWS accepted the request. */
export const makeDeleteIndex = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3VectorsService)(deleteIndexOperation()),
  );

/** Deletes a vector bucket. All vector indexes in the vector bucket must be deleted before the vector bucket can be deleted. To perform this operation, you must use either the vector bucket name or the vector bucket Amazon Resource Name (ARN). Success means AWS accepted the request. */
export const makeDeleteVectorBucket = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3VectorsService)(deleteVectorBucketOperation()),
  );

/** Deletes a vector bucket policy. To specify the bucket, you must use either the vector bucket name or the vector bucket Amazon Resource Name (ARN). Success means AWS accepted the request. */
export const makeDeleteVectorBucketPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3VectorsService)(deleteVectorBucketPolicyOperation()),
  );

/** Deletes one or more vectors in a vector index. To specify the vector index, you can either use both the vector bucket name and vector index name, or use the vector index Amazon Resource Name (ARN). Success means AWS accepted the request. */
export const makeDeleteVectors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3VectorsService)(deleteVectorsOperation()),
  );

/** Returns vector index attributes. To specify the vector index, you can either use both the vector bucket name and the vector index name, or use the vector index Amazon Resource Name (ARN). */
export const makeGetIndex = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3VectorsService)(getIndexOperation()),
  );

/** Returns vector bucket attributes. To specify the bucket, you must use either the vector bucket name or the vector bucket Amazon Resource Name (ARN). */
export const makeGetVectorBucket = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3VectorsService)(getVectorBucketOperation()),
  );

/** Gets details about a vector bucket policy. To specify the bucket, you must use either the vector bucket name or the vector bucket Amazon Resource Name (ARN). */
export const makeGetVectorBucketPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3VectorsService)(getVectorBucketPolicyOperation()),
  );

/** Returns vector attributes. To specify the vector index, you can either use both the vector bucket name and the vector index name, or use the vector index Amazon Resource Name (ARN). */
export const makeGetVectors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3VectorsService)(getVectorsOperation()),
  );

/** Returns a list of all the vector indexes within the specified vector bucket. To specify the bucket, you must use either the vector bucket name or the vector bucket Amazon Resource Name (ARN). This call returns one page. Use listIndexesPages to read subsequent pages. */
export const makeListIndexes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3VectorsService)(listIndexesOperation()),
  );

/** Lists all of the tags applied to a specified Amazon S3 Vectors resource. Each tag is a label consisting of a key and value pair. Tags can help you organize, track costs for, and control access to resources. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3VectorsService)(listTagsForResourceOperation()),
  );

/** Returns a list of all the vector buckets that are owned by the authenticated sender of the request. This call returns one page. Use listVectorBucketsPages to read subsequent pages. */
export const makeListVectorBuckets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3VectorsService)(listVectorBucketsOperation()),
  );

/** List vectors in the specified vector index. To specify the vector index, you can either use both the vector bucket name and the vector index name, or use the vector index Amazon Resource Name (ARN). This call returns one page. Use listVectorsPages to read subsequent pages. */
export const makeListVectors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3VectorsService)(listVectorsOperation()),
  );

/** Updates the default index mode for a vector bucket. The updated default applies to vector indexes that you create after the request succeeds. The operation doesn't change existing vector indexes. To specify the vector bucket, you must use either the vector bucket name or the vector bucket Amazon Resource Name (ARN). Success means AWS accepted the request. */
export const makePutVectorBucketDefaultIndexMode = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3VectorsService)(
      putVectorBucketDefaultIndexModeOperation(),
    ),
  );

/** Creates a bucket policy for a vector bucket. To specify the bucket, you must use either the vector bucket name or the vector bucket Amazon Resource Name (ARN). Success means AWS accepted the request. */
export const makePutVectorBucketPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3VectorsService)(putVectorBucketPolicyOperation()),
  );

/** Adds one or more vectors to a vector index. To specify the vector index, you can either use both the vector bucket name and the vector index name, or use the vector index Amazon Resource Name (ARN). Success means AWS accepted the request. */
export const makePutVectors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3VectorsService)(putVectorsOperation()),
  );

/** Performs an approximate nearest neighbor search query in a vector index using a query vector. By default, it returns the keys of approximate nearest neighbors. You can optionally include the computed distance (between the query vector and each vector in the response) and metadata of each vector in the response. This call returns one page. Use queryVectorsPages to read subsequent pages. */
export const makeQueryVectors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3VectorsService)(queryVectorsOperation()),
  );

/** Applies one or more user-defined tags to an Amazon S3 Vectors resource or updates existing tags. Each tag is a label consisting of a key and value pair. Tags can help you organize, track costs for, and control access to your resources. You can add up to 50 tags for each resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3VectorsService)(tagResourceOperation()),
  );

/** Removes the specified user-defined tags from an Amazon S3 Vectors resource. You can pass one or more tag keys. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3VectorsService)(untagResourceOperation()),
  );

/** Updates the mode for an existing vector index. You can set the mode to ENHANCED for any vector index. You can set the mode to CLASSIC only for a vector index in a vector bucket created before September 30, 2026. This operation doesn't change the default index mode of the vector bucket or the mode of other vector indexes. Specify the vector index by using its Amazon Resource Name (ARN) or both the vector bucket name and vector index name. Success means AWS accepted the request. */
export const makeUpdateIndexMode = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3VectorsService)(updateIndexModeOperation()),
  );

/** The makeS3VectorsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeS3VectorsClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(s3VectorsService);
    const bindOperationPages = aws.bindOperationPages(s3VectorsService);
    const listIndexesOperationDefinition = listIndexesOperation();
    const listVectorBucketsOperationDefinition = listVectorBucketsOperation();
    const listVectorsOperationDefinition = listVectorsOperation();
    const queryVectorsOperationDefinition = queryVectorsOperation();
    return {
      /** Creates a vector index within a vector bucket. To specify the vector bucket, you must use either the vector bucket name or the vector bucket Amazon Resource Name (ARN). */
      createIndex: bindOperation(createIndexOperation()),
      /** Creates a vector bucket in the Amazon Web Services Region that you want your bucket to be in. */
      createVectorBucket: bindOperation(createVectorBucketOperation()),
      /** Deletes a vector index. To specify the vector index, you can either use both the vector bucket name and vector index name, or use the vector index Amazon Resource Name (ARN). Success means AWS accepted the request. */
      deleteIndex: bindOperation(deleteIndexOperation()),
      /** Deletes a vector bucket. All vector indexes in the vector bucket must be deleted before the vector bucket can be deleted. To perform this operation, you must use either the vector bucket name or the vector bucket Amazon Resource Name (ARN). Success means AWS accepted the request. */
      deleteVectorBucket: bindOperation(deleteVectorBucketOperation()),
      /** Deletes a vector bucket policy. To specify the bucket, you must use either the vector bucket name or the vector bucket Amazon Resource Name (ARN). Success means AWS accepted the request. */
      deleteVectorBucketPolicy: bindOperation(
        deleteVectorBucketPolicyOperation(),
      ),
      /** Deletes one or more vectors in a vector index. To specify the vector index, you can either use both the vector bucket name and vector index name, or use the vector index Amazon Resource Name (ARN). Success means AWS accepted the request. */
      deleteVectors: bindOperation(deleteVectorsOperation()),
      /** Returns vector index attributes. To specify the vector index, you can either use both the vector bucket name and the vector index name, or use the vector index Amazon Resource Name (ARN). */
      getIndex: bindOperation(getIndexOperation()),
      /** Returns vector bucket attributes. To specify the bucket, you must use either the vector bucket name or the vector bucket Amazon Resource Name (ARN). */
      getVectorBucket: bindOperation(getVectorBucketOperation()),
      /** Gets details about a vector bucket policy. To specify the bucket, you must use either the vector bucket name or the vector bucket Amazon Resource Name (ARN). */
      getVectorBucketPolicy: bindOperation(getVectorBucketPolicyOperation()),
      /** Returns vector attributes. To specify the vector index, you can either use both the vector bucket name and the vector index name, or use the vector index Amazon Resource Name (ARN). */
      getVectors: bindOperation(getVectorsOperation()),
      /** Returns a list of all the vector indexes within the specified vector bucket. To specify the bucket, you must use either the vector bucket name or the vector bucket Amazon Resource Name (ARN). This call returns one page. Use listIndexesPages to read subsequent pages. */
      listIndexes: bindOperation(listIndexesOperationDefinition),
      /** Lists all of the tags applied to a specified Amazon S3 Vectors resource. Each tag is a label consisting of a key and value pair. Tags can help you organize, track costs for, and control access to resources. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Returns a list of all the vector buckets that are owned by the authenticated sender of the request. This call returns one page. Use listVectorBucketsPages to read subsequent pages. */
      listVectorBuckets: bindOperation(listVectorBucketsOperationDefinition),
      /** List vectors in the specified vector index. To specify the vector index, you can either use both the vector bucket name and the vector index name, or use the vector index Amazon Resource Name (ARN). This call returns one page. Use listVectorsPages to read subsequent pages. */
      listVectors: bindOperation(listVectorsOperationDefinition),
      /** Updates the default index mode for a vector bucket. The updated default applies to vector indexes that you create after the request succeeds. The operation doesn't change existing vector indexes. To specify the vector bucket, you must use either the vector bucket name or the vector bucket Amazon Resource Name (ARN). Success means AWS accepted the request. */
      putVectorBucketDefaultIndexMode: bindOperation(
        putVectorBucketDefaultIndexModeOperation(),
      ),
      /** Creates a bucket policy for a vector bucket. To specify the bucket, you must use either the vector bucket name or the vector bucket Amazon Resource Name (ARN). Success means AWS accepted the request. */
      putVectorBucketPolicy: bindOperation(putVectorBucketPolicyOperation()),
      /** Adds one or more vectors to a vector index. To specify the vector index, you can either use both the vector bucket name and the vector index name, or use the vector index Amazon Resource Name (ARN). Success means AWS accepted the request. */
      putVectors: bindOperation(putVectorsOperation()),
      /** Performs an approximate nearest neighbor search query in a vector index using a query vector. By default, it returns the keys of approximate nearest neighbors. You can optionally include the computed distance (between the query vector and each vector in the response) and metadata of each vector in the response. This call returns one page. Use queryVectorsPages to read subsequent pages. */
      queryVectors: bindOperation(queryVectorsOperationDefinition),
      /** Applies one or more user-defined tags to an Amazon S3 Vectors resource or updates existing tags. Each tag is a label consisting of a key and value pair. Tags can help you organize, track costs for, and control access to your resources. You can add up to 50 tags for each resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes the specified user-defined tags from an Amazon S3 Vectors resource. You can pass one or more tag keys. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the mode for an existing vector index. You can set the mode to ENHANCED for any vector index. You can set the mode to CLASSIC only for a vector index in a vector bucket created before September 30, 2026. This operation doesn't change the default index mode of the vector bucket or the mode of other vector indexes. Specify the vector index by using its Amazon Resource Name (ARN) or both the vector bucket name and vector index name. Success means AWS accepted the request. */
      updateIndexMode: bindOperation(updateIndexModeOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listIndexesPages: bindOperationPages(listIndexesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listVectorBucketsPages: bindOperationPages(
        listVectorBucketsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listVectorsPages: bindOperationPages(listVectorsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      queryVectorsPages: bindOperationPages(queryVectorsOperationDefinition),
    };
  },
);
