import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import { pick } from "effect/Struct";
import {
  AccessDeniedException,
  ConflictException,
  CreateIndexInput,
  CreateIndexResponseContent,
  CreateVectorBucketInput,
  CreateVectorBucketResponseContent,
  DeleteIndexInput,
  DeleteVectorBucketInput,
  DeleteVectorBucketPolicyInput,
  DeleteVectorsInput,
  GetIndexInput,
  GetIndexResponseContent,
  GetVectorBucketInput,
  GetVectorBucketLoggingInput,
  GetVectorBucketLoggingResponseContent,
  GetVectorBucketPolicyInput,
  GetVectorBucketPolicyResponseContent,
  GetVectorBucketResponseContent,
  GetVectorsInput,
  GetVectorsResponseContent,
  InternalServerException,
  KmsDisabledException,
  KmsInvalidKeyUsageException,
  KmsInvalidStateException,
  KmsNotFoundException,
  ListIndexesInput,
  ListIndexesResponseContent,
  ListTagsForResourceInput,
  ListTagsForResourceResponseContent,
  ListVectorBucketsInput,
  ListVectorBucketsResponseContent,
  ListVectorsInput,
  ListVectorsResponseContent,
  NotFoundException,
  PutVectorBucketDefaultIndexModeInput,
  PutVectorBucketLoggingInput,
  PutVectorBucketPolicyInput,
  PutVectorsInput,
  QueryVectorsInput,
  QueryVectorsResponseContent,
  RequestTimeoutException,
  ServiceQuotaExceededException,
  ServiceUnavailableException,
  TagResourceInput,
  TooManyRequestsException,
  UntagResourceInput,
  UpdateIndexModeInput,
  UpdateMetadataConfigurationInput,
  UpdateMetadataConfigurationResponseContent,
  ValidationException,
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
  schema: ConflictException,
};

const s3VectorsErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: NotFoundException,
};

const s3VectorsErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const s3VectorsErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: {},
  schema: ServiceUnavailableException,
};

const s3VectorsErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const s3VectorsErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: InternalServerException,
};

const s3VectorsErrorRequestTimeoutException = {
  name: "RequestTimeoutException",
  retryable: {},
  schema: RequestTimeoutException,
};

const s3VectorsErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: {
    throttling: true,
  },
  schema: TooManyRequestsException,
};

const s3VectorsErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const s3VectorsErrorKmsDisabledException = {
  name: "KmsDisabledException",
  retryable: null,
  schema: KmsDisabledException,
};

const s3VectorsErrorKmsInvalidKeyUsageException = {
  name: "KmsInvalidKeyUsageException",
  retryable: null,
  schema: KmsInvalidKeyUsageException,
};

const s3VectorsErrorKmsInvalidStateException = {
  name: "KmsInvalidStateException",
  retryable: null,
  schema: KmsInvalidStateException,
};

const s3VectorsErrorKmsNotFoundException = {
  name: "KmsNotFoundException",
  retryable: null,
  schema: KmsNotFoundException,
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
      payload: CreateIndexInput.mapFields(
        pick([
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
    input: CreateIndexInput,
    output: CreateIndexResponseContent,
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
      payload: CreateVectorBucketInput.mapFields(
        pick(["encryptionConfiguration", "vectorBucketName", "tags"]),
      ),
    },
    input: CreateVectorBucketInput,
    output: CreateVectorBucketResponseContent,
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
      payload: DeleteIndexInput.mapFields(
        pick(["indexName", "vectorBucketName", "indexArn"]),
      ),
    },
    input: DeleteIndexInput,
    output: Empty(200),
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
      payload: DeleteVectorBucketInput.mapFields(
        pick(["vectorBucketName", "vectorBucketArn"]),
      ),
    },
    input: DeleteVectorBucketInput,
    output: Empty(200),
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
      payload: DeleteVectorBucketPolicyInput.mapFields(
        pick(["vectorBucketName", "vectorBucketArn"]),
      ),
    },
    input: DeleteVectorBucketPolicyInput,
    output: Empty(200),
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
      payload: DeleteVectorsInput.mapFields(
        pick(["indexName", "keys", "vectorBucketName", "indexArn"]),
      ),
    },
    input: DeleteVectorsInput,
    output: Empty(200),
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
      payload: GetIndexInput.mapFields(
        pick(["indexName", "vectorBucketName", "indexArn"]),
      ),
    },
    input: GetIndexInput,
    output: GetIndexResponseContent,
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
      payload: GetVectorBucketInput.mapFields(
        pick(["vectorBucketName", "vectorBucketArn"]),
      ),
    },
    input: GetVectorBucketInput,
    output: GetVectorBucketResponseContent,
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

const getVectorBucketLoggingOperation = () =>
  ({
    name: "GetVectorBucketLogging",
    method: "POST",
    path: "/GetVectorBucketLogging",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetVectorBucketLoggingInput.mapFields(
        pick(["vectorBucketName", "vectorBucketArn"]),
      ),
    },
    input: GetVectorBucketLoggingInput,
    output: GetVectorBucketLoggingResponseContent,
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
      payload: GetVectorBucketPolicyInput.mapFields(
        pick(["vectorBucketName", "vectorBucketArn"]),
      ),
    },
    input: GetVectorBucketPolicyInput,
    output: GetVectorBucketPolicyResponseContent,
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
      payload: GetVectorsInput.mapFields(
        pick([
          "returnMetadata",
          "indexName",
          "keys",
          "returnData",
          "vectorBucketName",
          "indexArn",
        ]),
      ),
    },
    input: GetVectorsInput,
    output: GetVectorsResponseContent,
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
      payload: ListIndexesInput.mapFields(
        pick([
          "maxResults",
          "nextToken",
          "prefix",
          "vectorBucketName",
          "vectorBucketArn",
        ]),
      ),
    },
    input: ListIndexesInput,
    output: ListIndexesResponseContent,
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
      params: ListTagsForResourceInput.mapFields(pick(["resourceArn"])),
    },
    input: ListTagsForResourceInput,
    output: ListTagsForResourceResponseContent,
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
      payload: ListVectorBucketsInput.mapFields(
        pick(["maxResults", "nextToken", "prefix"]),
      ),
    },
    input: ListVectorBucketsInput,
    output: ListVectorBucketsResponseContent,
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
      payload: ListVectorsInput.mapFields(
        pick([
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
    input: ListVectorsInput,
    output: ListVectorsResponseContent,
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
      payload: PutVectorBucketDefaultIndexModeInput.mapFields(
        pick(["defaultIndexMode", "vectorBucketName", "vectorBucketArn"]),
      ),
    },
    input: PutVectorBucketDefaultIndexModeInput,
    output: Empty(200),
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

const putVectorBucketLoggingOperation = () =>
  ({
    name: "PutVectorBucketLogging",
    method: "POST",
    path: "/PutVectorBucketLogging",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: PutVectorBucketLoggingInput.mapFields(
        pick([
          "vectorBucketLoggingStatus",
          "vectorBucketName",
          "vectorBucketArn",
        ]),
      ),
    },
    input: PutVectorBucketLoggingInput,
    output: Empty(200),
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

const putVectorBucketPolicyOperation = () =>
  ({
    name: "PutVectorBucketPolicy",
    method: "POST",
    path: "/PutVectorBucketPolicy",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: PutVectorBucketPolicyInput.mapFields(
        pick(["vectorBucketName", "vectorBucketArn", "policy"]),
      ),
    },
    input: PutVectorBucketPolicyInput,
    output: Empty(200),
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
      payload: PutVectorsInput.mapFields(
        pick(["vectors", "indexName", "vectorBucketName", "indexArn"]),
      ),
    },
    input: PutVectorsInput,
    output: Empty(200),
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
      payload: QueryVectorsInput.mapFields(
        pick([
          "topK",
          "filter",
          "returnScores",
          "queryVector",
          "queryMode",
          "returnMetadata",
          "returnDistance",
          "indexName",
          "queryTexts",
          "nextToken",
          "vectorBucketName",
          "indexArn",
        ]),
      ),
    },
    input: QueryVectorsInput,
    output: QueryVectorsResponseContent,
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
      params: TagResourceInput.mapFields(pick(["resourceArn"])),
      payload: TagResourceInput.mapFields(pick(["tags"])),
    },
    input: TagResourceInput,
    output: Empty(200),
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
      params: UntagResourceInput.mapFields(pick(["resourceArn"])),
      query: UntagResourceInput.mapFields(pick(["tagKeys"])),
    },
    input: UntagResourceInput,
    output: Empty(200),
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
      payload: UpdateIndexModeInput.mapFields(
        pick(["indexName", "vectorBucketName", "indexMode", "indexArn"]),
      ),
    },
    input: UpdateIndexModeInput,
    output: Empty(200),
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

const updateMetadataConfigurationOperation = () =>
  ({
    name: "UpdateMetadataConfiguration",
    method: "POST",
    path: "/UpdateMetadataConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateMetadataConfigurationInput.mapFields(
        pick(["add", "indexName", "vectorBucketName", "delete", "indexArn"]),
      ),
    },
    input: UpdateMetadataConfigurationInput,
    output: UpdateMetadataConfigurationResponseContent,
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

/** Creates a vector index within a vector bucket. To specify the vector bucket, you must use either the vector bucket name or the vector bucket Amazon Resource Name (ARN). */
export const makeCreateIndex = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3VectorsService)(createIndexOperation()),
  );

/** Creates a vector bucket in the Amazon Web Services Region that you want your bucket to be in. */
export const makeCreateVectorBucket = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3VectorsService)(createVectorBucketOperation()),
  );

/** Deletes a vector index. To specify the vector index, you can either use both the vector bucket name and vector index name, or use the vector index Amazon Resource Name (ARN). Success means AWS accepted the request. */
export const makeDeleteIndex = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3VectorsService)(deleteIndexOperation()),
  );

/** Deletes a vector bucket. All vector indexes in the vector bucket must be deleted before the vector bucket can be deleted. To perform this operation, you must use either the vector bucket name or the vector bucket Amazon Resource Name (ARN). Success means AWS accepted the request. */
export const makeDeleteVectorBucket = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3VectorsService)(deleteVectorBucketOperation()),
  );

/** Deletes a vector bucket policy. To specify the bucket, you must use either the vector bucket name or the vector bucket Amazon Resource Name (ARN). Success means AWS accepted the request. */
export const makeDeleteVectorBucketPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3VectorsService)(deleteVectorBucketPolicyOperation()),
  );

/** Deletes one or more vectors in a vector index. To specify the vector index, you can either use both the vector bucket name and vector index name, or use the vector index Amazon Resource Name (ARN). Success means AWS accepted the request. */
export const makeDeleteVectors = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3VectorsService)(deleteVectorsOperation()),
  );

/** Returns vector index attributes. To specify the vector index, you can either use both the vector bucket name and the vector index name, or use the vector index Amazon Resource Name (ARN). */
export const makeGetIndex = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3VectorsService)(getIndexOperation()),
  );

/** Returns vector bucket attributes. To specify the bucket, you must use either the vector bucket name or the vector bucket Amazon Resource Name (ARN). */
export const makeGetVectorBucket = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3VectorsService)(getVectorBucketOperation()),
  );

/** Gets the server access logging configuration for a vector bucket. To specify the bucket, use either the vector bucket name or the vector bucket Amazon Resource Name (ARN). For more information, see Server access logging for vector buckets in the Amazon Simple Storage Service User Guide. */
export const makeGetVectorBucketLogging = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3VectorsService)(getVectorBucketLoggingOperation()),
  );

/** Gets details about a vector bucket policy. To specify the bucket, you must use either the vector bucket name or the vector bucket Amazon Resource Name (ARN). */
export const makeGetVectorBucketPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3VectorsService)(getVectorBucketPolicyOperation()),
  );

/** Returns vector attributes. To specify the vector index, you can either use both the vector bucket name and the vector index name, or use the vector index Amazon Resource Name (ARN). */
export const makeGetVectors = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3VectorsService)(getVectorsOperation()),
  );

/** Returns a list of all the vector indexes within the specified vector bucket. To specify the bucket, you must use either the vector bucket name or the vector bucket Amazon Resource Name (ARN). This call returns one page. Use listIndexesPages to read subsequent pages. */
export const makeListIndexes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3VectorsService)(listIndexesOperation()),
  );

/** Lists all of the tags applied to a specified Amazon S3 Vectors resource. Each tag is a label consisting of a key and value pair. Tags can help you organize, track costs for, and control access to resources. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3VectorsService)(listTagsForResourceOperation()),
  );

/** Returns a list of all the vector buckets that are owned by the authenticated sender of the request. This call returns one page. Use listVectorBucketsPages to read subsequent pages. */
export const makeListVectorBuckets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3VectorsService)(listVectorBucketsOperation()),
  );

/** List vectors in the specified vector index. To specify the vector index, you can either use both the vector bucket name and the vector index name, or use the vector index Amazon Resource Name (ARN). This call returns one page. Use listVectorsPages to read subsequent pages. */
export const makeListVectors = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3VectorsService)(listVectorsOperation()),
  );

/** Updates the default index mode for a vector bucket. The updated default applies to vector indexes that you create after the request succeeds. The operation doesn't change existing vector indexes. To specify the vector bucket, you must use either the vector bucket name or the vector bucket Amazon Resource Name (ARN). Success means AWS accepted the request. */
export const makePutVectorBucketDefaultIndexMode = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3VectorsService)(
      putVectorBucketDefaultIndexModeOperation(),
    ),
  );

/** Sets, updates, or removes the server access logging configuration for a vector bucket. When logging is enabled, Amazon S3 delivers a record of the requests made to the vector bucket and its vector indexes to the target general purpose bucket that you specify. To disable logging, call this operation with an empty vectorBucketLoggingStatus. For more information, see Server access logging for vector buckets in the Amazon Simple Storage Service User Guide. Success means AWS accepted the request. */
export const makePutVectorBucketLogging = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3VectorsService)(putVectorBucketLoggingOperation()),
  );

/** Creates a bucket policy for a vector bucket. To specify the bucket, you must use either the vector bucket name or the vector bucket Amazon Resource Name (ARN). Success means AWS accepted the request. */
export const makePutVectorBucketPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3VectorsService)(putVectorBucketPolicyOperation()),
  );

/** Adds one or more vectors to a vector index. To specify the vector index, you can either use both the vector bucket name and the vector index name, or use the vector index Amazon Resource Name (ARN). Success means AWS accepted the request. */
export const makePutVectors = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3VectorsService)(putVectorsOperation()),
  );

/** Returns matching vector keys from a vector index ranked by vector similarity, full-text relevance, or both. Specify queryVector to perform a vector search, specify queryTexts to perform a full-text search, or specify both to perform a hybrid search. Full-text search ranks results using BM25. Hybrid search combines the vector and full-text rankings using Reciprocal Rank Fusion (RRF). This call returns one page. Use queryVectorsPages to read subsequent pages. */
export const makeQueryVectors = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3VectorsService)(queryVectorsOperation()),
  );

/** Applies one or more user-defined tags to an Amazon S3 Vectors resource or updates existing tags. Each tag is a label consisting of a key and value pair. Tags can help you organize, track costs for, and control access to your resources. You can add up to 50 tags for each resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3VectorsService)(tagResourceOperation()),
  );

/** Removes the specified user-defined tags from an Amazon S3 Vectors resource. You can pass one or more tag keys. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3VectorsService)(untagResourceOperation()),
  );

/** Updates the mode for an existing vector index. You can set the mode to ENHANCED for any vector index. You can set the mode to CLASSIC only for a vector index in a vector bucket created before September 30, 2026. This operation doesn't change the default index mode of the vector bucket or the mode of other vector indexes. Specify the vector index by using its Amazon Resource Name (ARN) or both the vector bucket name and vector index name. Success means AWS accepted the request. */
export const makeUpdateIndexMode = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3VectorsService)(updateIndexModeOperation()),
  );

/** Adds or deletes text search configurations on a vector index. Specify either add or delete, but not both. The vector index must be in ENHANCED mode. */
export const makeUpdateMetadataConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3VectorsService)(updateMetadataConfigurationOperation()),
  );

/** The makeS3VectorsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeS3VectorsClient = /* @__PURE__ */ map(AwsClient, (aws) => {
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
    /** Gets the server access logging configuration for a vector bucket. To specify the bucket, use either the vector bucket name or the vector bucket Amazon Resource Name (ARN). For more information, see Server access logging for vector buckets in the Amazon Simple Storage Service User Guide. */
    getVectorBucketLogging: bindOperation(getVectorBucketLoggingOperation()),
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
    /** Sets, updates, or removes the server access logging configuration for a vector bucket. When logging is enabled, Amazon S3 delivers a record of the requests made to the vector bucket and its vector indexes to the target general purpose bucket that you specify. To disable logging, call this operation with an empty vectorBucketLoggingStatus. For more information, see Server access logging for vector buckets in the Amazon Simple Storage Service User Guide. Success means AWS accepted the request. */
    putVectorBucketLogging: bindOperation(putVectorBucketLoggingOperation()),
    /** Creates a bucket policy for a vector bucket. To specify the bucket, you must use either the vector bucket name or the vector bucket Amazon Resource Name (ARN). Success means AWS accepted the request. */
    putVectorBucketPolicy: bindOperation(putVectorBucketPolicyOperation()),
    /** Adds one or more vectors to a vector index. To specify the vector index, you can either use both the vector bucket name and the vector index name, or use the vector index Amazon Resource Name (ARN). Success means AWS accepted the request. */
    putVectors: bindOperation(putVectorsOperation()),
    /** Returns matching vector keys from a vector index ranked by vector similarity, full-text relevance, or both. Specify queryVector to perform a vector search, specify queryTexts to perform a full-text search, or specify both to perform a hybrid search. Full-text search ranks results using BM25. Hybrid search combines the vector and full-text rankings using Reciprocal Rank Fusion (RRF). This call returns one page. Use queryVectorsPages to read subsequent pages. */
    queryVectors: bindOperation(queryVectorsOperationDefinition),
    /** Applies one or more user-defined tags to an Amazon S3 Vectors resource or updates existing tags. Each tag is a label consisting of a key and value pair. Tags can help you organize, track costs for, and control access to your resources. You can add up to 50 tags for each resource. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Removes the specified user-defined tags from an Amazon S3 Vectors resource. You can pass one or more tag keys. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Updates the mode for an existing vector index. You can set the mode to ENHANCED for any vector index. You can set the mode to CLASSIC only for a vector index in a vector bucket created before September 30, 2026. This operation doesn't change the default index mode of the vector bucket or the mode of other vector indexes. Specify the vector index by using its Amazon Resource Name (ARN) or both the vector bucket name and vector index name. Success means AWS accepted the request. */
    updateIndexMode: bindOperation(updateIndexModeOperation()),
    /** Adds or deletes text search configurations on a vector index. Specify either add or delete, but not both. The vector index must be in ENHANCED mode. */
    updateMetadataConfiguration: bindOperation(
      updateMetadataConfigurationOperation(),
    ),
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
});
