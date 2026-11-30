import { AwsClient } from "@nomoss/aws";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws/http-operation";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import { HttpApiSchema } from "effect/http-api";
import {
  BatchGetSecretValueRequest,
  BatchGetSecretValueResponse,
  CancelRotateSecretRequest,
  CancelRotateSecretResponse,
  CreateSecretRequest,
  CreateSecretResponse,
  DecryptionFailure,
  DeleteResourcePolicyRequest,
  DeleteResourcePolicyResponse,
  DeleteSecretRequest,
  DeleteSecretResponse,
  DescribeSecretRequest,
  DescribeSecretResponse,
  EncryptionFailure,
  GetRandomPasswordRequest,
  GetRandomPasswordResponse,
  GetResourcePolicyRequest,
  GetResourcePolicyResponse,
  GetSecretValueRequest,
  GetSecretValueResponse,
  InternalServiceError,
  InvalidNextTokenException,
  InvalidParameterException,
  InvalidRequestException,
  LimitExceededException,
  ListSecretsRequest,
  ListSecretsResponse,
  ListSecretVersionIdsRequest,
  ListSecretVersionIdsResponse,
  MalformedPolicyDocumentException,
  PreconditionNotMetException,
  PublicPolicyException,
  PutResourcePolicyRequest,
  PutResourcePolicyResponse,
  PutSecretValueRequest,
  PutSecretValueResponse,
  RemoveRegionsFromReplicationRequest,
  RemoveRegionsFromReplicationResponse,
  ReplicateSecretToRegionsRequest,
  ReplicateSecretToRegionsResponse,
  ResourceExistsException,
  ResourceNotFoundException,
  RestoreSecretRequest,
  RestoreSecretResponse,
  RotateSecretRequest,
  RotateSecretResponse,
  StopReplicationToReplicaRequest,
  StopReplicationToReplicaResponse,
  TagResourceRequest,
  UntagResourceRequest,
  UpdateSecretRequest,
  UpdateSecretResponse,
  UpdateSecretVersionStageRequest,
  UpdateSecretVersionStageResponse,
  ValidateResourcePolicyRequest,
  ValidateResourcePolicyResponse,
} from "./schemas.js";

export const secretsManagerService: AwsServiceDefinition = {
  service: "com.amazonaws.secretsmanager#secretsmanager",
  version: "2017-10-17",
  protocol: "awsJson1_1",
  signingName: "secretsmanager",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://secretsmanager.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://secretsmanager.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://secretsmanager.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://secretsmanager.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://secretsmanager.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://secretsmanager.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://secretsmanager-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://secretsmanager-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://secretsmanager-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://secretsmanager-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://secretsmanager-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://secretsmanager-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://secretsmanager.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://secretsmanager.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://secretsmanager.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://secretsmanager.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://secretsmanager.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://secretsmanager.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://secretsmanager-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://secretsmanager-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://secretsmanager-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://secretsmanager-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://secretsmanager-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://secretsmanager-fips.{region}.api.amazonwebservices.eu",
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

const secretsManagerErrors = {
  DecryptionFailure: {
    name: "DecryptionFailure",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DecryptionFailure,
  },
  InvalidNextTokenException: {
    name: "InvalidNextTokenException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidNextTokenException,
  },
  InvalidParameterException: {
    name: "InvalidParameterException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidParameterException,
  },
  InvalidRequestException: {
    name: "InvalidRequestException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidRequestException,
  },
  ResourceNotFoundException: {
    name: "ResourceNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ResourceNotFoundException,
  },
  InternalServiceError: {
    name: "InternalServiceError",
    fault: "server",
    httpStatus: 500,
    retryable: null,
    schema: InternalServiceError,
  },
  EncryptionFailure: {
    name: "EncryptionFailure",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: EncryptionFailure,
  },
  LimitExceededException: {
    name: "LimitExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: LimitExceededException,
  },
  MalformedPolicyDocumentException: {
    name: "MalformedPolicyDocumentException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: MalformedPolicyDocumentException,
  },
  PreconditionNotMetException: {
    name: "PreconditionNotMetException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: PreconditionNotMetException,
  },
  ResourceExistsException: {
    name: "ResourceExistsException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ResourceExistsException,
  },
  PublicPolicyException: {
    name: "PublicPolicyException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: PublicPolicyException,
  },
};

const batchGetSecretValueOperation = {
  name: "BatchGetSecretValue",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "secretsmanager.BatchGetSecretValue",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: BatchGetSecretValueRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: BatchGetSecretValueRequest,
  output: BatchGetSecretValueResponse,
  errors: [
    secretsManagerErrors.DecryptionFailure,
    secretsManagerErrors.InvalidNextTokenException,
    secretsManagerErrors.InvalidParameterException,
    secretsManagerErrors.InvalidRequestException,
    secretsManagerErrors.ResourceNotFoundException,
    secretsManagerErrors.InternalServiceError,
  ],
} as const;

const cancelRotateSecretOperation = {
  name: "CancelRotateSecret",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "secretsmanager.CancelRotateSecret",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CancelRotateSecretRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CancelRotateSecretRequest,
  output: CancelRotateSecretResponse,
  errors: [
    secretsManagerErrors.InvalidParameterException,
    secretsManagerErrors.InvalidRequestException,
    secretsManagerErrors.ResourceNotFoundException,
    secretsManagerErrors.InternalServiceError,
  ],
} as const;

const createSecretOperation = {
  name: "CreateSecret",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "secretsmanager.CreateSecret",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: ["ClientRequestToken"],
  pagination: {},
  requestFields: {
    payload: CreateSecretRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateSecretRequest,
  output: CreateSecretResponse,
  errors: [
    secretsManagerErrors.DecryptionFailure,
    secretsManagerErrors.EncryptionFailure,
    secretsManagerErrors.InvalidParameterException,
    secretsManagerErrors.InvalidRequestException,
    secretsManagerErrors.LimitExceededException,
    secretsManagerErrors.MalformedPolicyDocumentException,
    secretsManagerErrors.PreconditionNotMetException,
    secretsManagerErrors.ResourceExistsException,
    secretsManagerErrors.ResourceNotFoundException,
    secretsManagerErrors.InternalServiceError,
  ],
} as const;

const deleteResourcePolicyOperation = {
  name: "DeleteResourcePolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "secretsmanager.DeleteResourcePolicy",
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
  output: DeleteResourcePolicyResponse,
  errors: [
    secretsManagerErrors.InvalidParameterException,
    secretsManagerErrors.InvalidRequestException,
    secretsManagerErrors.ResourceNotFoundException,
    secretsManagerErrors.InternalServiceError,
  ],
} as const;

const deleteSecretOperation = {
  name: "DeleteSecret",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "secretsmanager.DeleteSecret",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteSecretRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteSecretRequest,
  output: DeleteSecretResponse,
  errors: [
    secretsManagerErrors.InvalidParameterException,
    secretsManagerErrors.InvalidRequestException,
    secretsManagerErrors.ResourceNotFoundException,
    secretsManagerErrors.InternalServiceError,
  ],
} as const;

const describeSecretOperation = {
  name: "DescribeSecret",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "secretsmanager.DescribeSecret",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeSecretRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeSecretRequest,
  output: DescribeSecretResponse,
  errors: [
    secretsManagerErrors.InvalidParameterException,
    secretsManagerErrors.ResourceNotFoundException,
    secretsManagerErrors.InternalServiceError,
  ],
} as const;

const getRandomPasswordOperation = {
  name: "GetRandomPassword",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "secretsmanager.GetRandomPassword",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetRandomPasswordRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetRandomPasswordRequest,
  output: GetRandomPasswordResponse,
  errors: [
    secretsManagerErrors.InvalidParameterException,
    secretsManagerErrors.InvalidRequestException,
    secretsManagerErrors.InternalServiceError,
  ],
} as const;

const getResourcePolicyOperation = {
  name: "GetResourcePolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "secretsmanager.GetResourcePolicy",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetResourcePolicyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetResourcePolicyRequest,
  output: GetResourcePolicyResponse,
  errors: [
    secretsManagerErrors.InvalidParameterException,
    secretsManagerErrors.InvalidRequestException,
    secretsManagerErrors.ResourceNotFoundException,
    secretsManagerErrors.InternalServiceError,
  ],
} as const;

const getSecretValueOperation = {
  name: "GetSecretValue",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "secretsmanager.GetSecretValue",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetSecretValueRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetSecretValueRequest,
  output: GetSecretValueResponse,
  errors: [
    secretsManagerErrors.DecryptionFailure,
    secretsManagerErrors.InvalidParameterException,
    secretsManagerErrors.InvalidRequestException,
    secretsManagerErrors.ResourceNotFoundException,
    secretsManagerErrors.InternalServiceError,
  ],
} as const;

const listSecretVersionIdsOperation = {
  name: "ListSecretVersionIds",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "secretsmanager.ListSecretVersionIds",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: ListSecretVersionIdsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListSecretVersionIdsRequest,
  output: ListSecretVersionIdsResponse,
  errors: [
    secretsManagerErrors.InvalidNextTokenException,
    secretsManagerErrors.InvalidParameterException,
    secretsManagerErrors.ResourceNotFoundException,
    secretsManagerErrors.InternalServiceError,
  ],
} as const;

const listSecretsOperation = {
  name: "ListSecrets",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "secretsmanager.ListSecrets",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: ListSecretsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListSecretsRequest,
  output: ListSecretsResponse,
  errors: [
    secretsManagerErrors.InvalidNextTokenException,
    secretsManagerErrors.InvalidParameterException,
    secretsManagerErrors.InvalidRequestException,
    secretsManagerErrors.InternalServiceError,
  ],
} as const;

const putResourcePolicyOperation = {
  name: "PutResourcePolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "secretsmanager.PutResourcePolicy",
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
    secretsManagerErrors.InvalidParameterException,
    secretsManagerErrors.InvalidRequestException,
    secretsManagerErrors.MalformedPolicyDocumentException,
    secretsManagerErrors.PublicPolicyException,
    secretsManagerErrors.ResourceNotFoundException,
    secretsManagerErrors.InternalServiceError,
  ],
} as const;

const putSecretValueOperation = {
  name: "PutSecretValue",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "secretsmanager.PutSecretValue",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: ["ClientRequestToken"],
  pagination: {},
  requestFields: {
    payload: PutSecretValueRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutSecretValueRequest,
  output: PutSecretValueResponse,
  errors: [
    secretsManagerErrors.DecryptionFailure,
    secretsManagerErrors.EncryptionFailure,
    secretsManagerErrors.InvalidParameterException,
    secretsManagerErrors.InvalidRequestException,
    secretsManagerErrors.LimitExceededException,
    secretsManagerErrors.ResourceExistsException,
    secretsManagerErrors.ResourceNotFoundException,
    secretsManagerErrors.InternalServiceError,
  ],
} as const;

const removeRegionsFromReplicationOperation = {
  name: "RemoveRegionsFromReplication",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "secretsmanager.RemoveRegionsFromReplication",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: RemoveRegionsFromReplicationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: RemoveRegionsFromReplicationRequest,
  output: RemoveRegionsFromReplicationResponse,
  errors: [
    secretsManagerErrors.InvalidParameterException,
    secretsManagerErrors.InvalidRequestException,
    secretsManagerErrors.ResourceNotFoundException,
    secretsManagerErrors.InternalServiceError,
  ],
} as const;

const replicateSecretToRegionsOperation = {
  name: "ReplicateSecretToRegions",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "secretsmanager.ReplicateSecretToRegions",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ReplicateSecretToRegionsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ReplicateSecretToRegionsRequest,
  output: ReplicateSecretToRegionsResponse,
  errors: [
    secretsManagerErrors.InvalidParameterException,
    secretsManagerErrors.InvalidRequestException,
    secretsManagerErrors.ResourceNotFoundException,
    secretsManagerErrors.InternalServiceError,
  ],
} as const;

const restoreSecretOperation = {
  name: "RestoreSecret",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "secretsmanager.RestoreSecret",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: RestoreSecretRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: RestoreSecretRequest,
  output: RestoreSecretResponse,
  errors: [
    secretsManagerErrors.InvalidParameterException,
    secretsManagerErrors.InvalidRequestException,
    secretsManagerErrors.ResourceNotFoundException,
    secretsManagerErrors.InternalServiceError,
  ],
} as const;

const rotateSecretOperation = {
  name: "RotateSecret",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "secretsmanager.RotateSecret",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: ["ClientRequestToken"],
  pagination: {},
  requestFields: {
    payload: RotateSecretRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: RotateSecretRequest,
  output: RotateSecretResponse,
  errors: [
    secretsManagerErrors.InvalidParameterException,
    secretsManagerErrors.InvalidRequestException,
    secretsManagerErrors.ResourceNotFoundException,
    secretsManagerErrors.InternalServiceError,
  ],
} as const;

const stopReplicationToReplicaOperation = {
  name: "StopReplicationToReplica",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "secretsmanager.StopReplicationToReplica",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: StopReplicationToReplicaRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: StopReplicationToReplicaRequest,
  output: StopReplicationToReplicaResponse,
  errors: [
    secretsManagerErrors.InvalidParameterException,
    secretsManagerErrors.InvalidRequestException,
    secretsManagerErrors.ResourceNotFoundException,
    secretsManagerErrors.InternalServiceError,
  ],
} as const;

const tagResourceOperation = {
  name: "TagResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "secretsmanager.TagResource",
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
    secretsManagerErrors.InvalidParameterException,
    secretsManagerErrors.InvalidRequestException,
    secretsManagerErrors.ResourceNotFoundException,
    secretsManagerErrors.InternalServiceError,
  ],
} as const;

const untagResourceOperation = {
  name: "UntagResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "secretsmanager.UntagResource",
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
    secretsManagerErrors.InvalidParameterException,
    secretsManagerErrors.InvalidRequestException,
    secretsManagerErrors.ResourceNotFoundException,
    secretsManagerErrors.InternalServiceError,
  ],
} as const;

const updateSecretOperation = {
  name: "UpdateSecret",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "secretsmanager.UpdateSecret",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: ["ClientRequestToken"],
  pagination: {},
  requestFields: {
    payload: UpdateSecretRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateSecretRequest,
  output: UpdateSecretResponse,
  errors: [
    secretsManagerErrors.DecryptionFailure,
    secretsManagerErrors.EncryptionFailure,
    secretsManagerErrors.InvalidParameterException,
    secretsManagerErrors.InvalidRequestException,
    secretsManagerErrors.LimitExceededException,
    secretsManagerErrors.MalformedPolicyDocumentException,
    secretsManagerErrors.PreconditionNotMetException,
    secretsManagerErrors.ResourceExistsException,
    secretsManagerErrors.ResourceNotFoundException,
    secretsManagerErrors.InternalServiceError,
  ],
} as const;

const updateSecretVersionStageOperation = {
  name: "UpdateSecretVersionStage",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "secretsmanager.UpdateSecretVersionStage",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateSecretVersionStageRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateSecretVersionStageRequest,
  output: UpdateSecretVersionStageResponse,
  errors: [
    secretsManagerErrors.InvalidParameterException,
    secretsManagerErrors.InvalidRequestException,
    secretsManagerErrors.LimitExceededException,
    secretsManagerErrors.ResourceNotFoundException,
    secretsManagerErrors.InternalServiceError,
  ],
} as const;

const validateResourcePolicyOperation = {
  name: "ValidateResourcePolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "secretsmanager.ValidateResourcePolicy",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ValidateResourcePolicyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ValidateResourcePolicyRequest,
  output: ValidateResourcePolicyResponse,
  errors: [
    secretsManagerErrors.InvalidParameterException,
    secretsManagerErrors.InvalidRequestException,
    secretsManagerErrors.MalformedPolicyDocumentException,
    secretsManagerErrors.ResourceNotFoundException,
    secretsManagerErrors.InternalServiceError,
  ],
} as const;

/** The makeSecretsManagerClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSecretsManagerClient = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(secretsManagerService);
  const bindOperationPages = aws.bindOperationPages(secretsManagerService);
  return {
    /** Retrieves the contents of the encrypted fields SecretString or SecretBinary for up to 20 secrets. To retrieve a single secret, call GetSecretValue. This call returns one page. Use batchGetSecretValuePages to read subsequent pages. */
    batchGetSecretValue: bindOperation(batchGetSecretValueOperation),
    /** Turns off automatic rotation, and if a rotation is currently in progress, cancels the rotation. */
    cancelRotateSecret: bindOperation(cancelRotateSecretOperation),
    /** Creates a new secret. A secret can be a password, a set of credentials such as a user name and password, an OAuth token, or other secret information that you store in an encrypted form in Secrets Manager. The secret also includes the connection information to access a database or other service, which Secrets Manager doesn't encrypt. A secret in Secrets Manager consists of both the protected secret data and the important information needed to manage the secret. */
    createSecret: bindOperation(createSecretOperation),
    /** Deletes the resource-based permission policy attached to the secret. To attach a policy to a secret, use PutResourcePolicy. */
    deleteResourcePolicy: bindOperation(deleteResourcePolicyOperation),
    /** Deletes a secret and all of its versions. You can specify a recovery window during which you can restore the secret. The minimum recovery window is 7 days. The default recovery window is 30 days. Secrets Manager attaches a DeletionDate stamp to the secret that specifies the end of the recovery window. At the end of the recovery window, Secrets Manager deletes the secret permanently. */
    deleteSecret: bindOperation(deleteSecretOperation),
    /** Retrieves the details of a secret. It does not include the encrypted secret value. Secrets Manager only returns fields that have a value in the response. */
    describeSecret: bindOperation(describeSecretOperation),
    /** Generates a random password. We recommend that you specify the maximum length and include every character type that the system you are generating a password for can support. By default, Secrets Manager uses uppercase and lowercase letters, numbers, and the following characters in passwords: !\"#$%&'()*+,-./:;?@[\\]^_`{|}~ */
    getRandomPassword: bindOperation(getRandomPasswordOperation),
    /** Retrieves the JSON text of the resource-based policy document attached to the secret. For more information about permissions policies attached to a secret, see Permissions policies attached to a secret. */
    getResourcePolicy: bindOperation(getResourcePolicyOperation),
    /** Retrieves the contents of the encrypted fields SecretString or SecretBinary from the specified version of a secret, whichever contains content. */
    getSecretValue: bindOperation(getSecretValueOperation),
    /** Lists the versions of a secret. Secrets Manager uses staging labels to indicate the different versions of a secret. For more information, see Secrets Manager concepts: Versions. This call returns one page. Use listSecretVersionIdsPages to read subsequent pages. */
    listSecretVersionIds: bindOperation(listSecretVersionIdsOperation),
    /** Lists the secrets that are stored by Secrets Manager in the Amazon Web Services account, not including secrets that are marked for deletion. To see secrets marked for deletion, use the Secrets Manager console. This call returns one page. Use listSecretsPages to read subsequent pages. */
    listSecrets: bindOperation(listSecretsOperation),
    /** Attaches a resource-based permission policy to a secret. A resource-based policy is optional. For more information, see Authentication and access control for Secrets Manager */
    putResourcePolicy: bindOperation(putResourcePolicyOperation),
    /** Creates a new version of your secret by creating a new encrypted value and attaching it to the secret. version can contain a new SecretString value or a new SecretBinary value. */
    putSecretValue: bindOperation(putSecretValueOperation),
    /** For a secret that is replicated to other Regions, deletes the secret replicas from the Regions you specify. */
    removeRegionsFromReplication: bindOperation(
      removeRegionsFromReplicationOperation,
    ),
    /** Replicates the secret to a new Regions. See Multi-Region secrets. */
    replicateSecretToRegions: bindOperation(replicateSecretToRegionsOperation),
    /** Cancels the scheduled deletion of a secret by removing the DeletedDate time stamp. You can access a secret again after it has been restored. */
    restoreSecret: bindOperation(restoreSecretOperation),
    /** Configures and starts the asynchronous process of rotating the secret. For information about rotation, see Rotate secrets in the Secrets Manager User Guide. If you include the configuration parameters, the operation sets the values for the secret and then immediately starts a rotation. If you don't include the configuration parameters, the operation starts a rotation with the values already stored in the secret. */
    rotateSecret: bindOperation(rotateSecretOperation),
    /** Removes the link between the replica secret and the primary secret and promotes the replica to a primary secret in the replica Region. */
    stopReplicationToReplica: bindOperation(stopReplicationToReplicaOperation),
    /** Attaches tags to a secret. Tags consist of a key name and a value. Tags are part of the secret's metadata. They are not associated with specific versions of the secret. This operation appends tags to the existing list of tags. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation),
    /** Removes specific tags from a secret. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation),
    /** Modifies the details of a secret, including metadata and the secret value. To change the secret value, you can also use PutSecretValue. */
    updateSecret: bindOperation(updateSecretOperation),
    /** Modifies the staging labels attached to a version of a secret. Secrets Manager uses staging labels to track a version as it progresses through the secret rotation process. Each staging label can be attached to only one version at a time. To add a staging label to a version when it is already attached to another version, Secrets Manager first removes it from the other version first and then attaches it to this one. For more information about versions and staging labels, see Concepts: Version. */
    updateSecretVersionStage: bindOperation(updateSecretVersionStageOperation),
    /** Validates that a resource policy does not grant a wide range of principals access to your secret. A resource-based policy is optional for secrets. */
    validateResourcePolicy: bindOperation(validateResourcePolicyOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    batchGetSecretValuePages: bindOperationPages(batchGetSecretValueOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSecretVersionIdsPages: bindOperationPages(
      listSecretVersionIdsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSecretsPages: bindOperationPages(listSecretsOperation),
  };
});
