import { awsHttpApiClient as AwsClient } from "@nomoss/aws-sdk-core";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import * as FxEffect from "effect/Effect";
import * as HttpApiSchema from "effect/http-api/HttpApiSchema";
import * as Schemas from "./schemas.js";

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

const secretsManagerErrorDecryptionFailure = {
  name: "DecryptionFailure",
  retryable: null,
  schema: Schemas.DecryptionFailure,
};

const secretsManagerErrorInvalidNextTokenException = {
  name: "InvalidNextTokenException",
  retryable: null,
  schema: Schemas.InvalidNextTokenException,
};

const secretsManagerErrorInvalidParameterException = {
  name: "InvalidParameterException",
  retryable: null,
  schema: Schemas.InvalidParameterException,
};

const secretsManagerErrorInvalidRequestException = {
  name: "InvalidRequestException",
  retryable: null,
  schema: Schemas.InvalidRequestException,
};

const secretsManagerErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas.ResourceNotFoundException,
};

const secretsManagerErrorInternalServiceError = {
  name: "InternalServiceError",
  retryable: null,
  schema: Schemas.InternalServiceError,
};

const secretsManagerErrorEncryptionFailure = {
  name: "EncryptionFailure",
  retryable: null,
  schema: Schemas.EncryptionFailure,
};

const secretsManagerErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas.LimitExceededException,
};

const secretsManagerErrorMalformedPolicyDocumentException = {
  name: "MalformedPolicyDocumentException",
  retryable: null,
  schema: Schemas.MalformedPolicyDocumentException,
};

const secretsManagerErrorPreconditionNotMetException = {
  name: "PreconditionNotMetException",
  retryable: null,
  schema: Schemas.PreconditionNotMetException,
};

const secretsManagerErrorResourceExistsException = {
  name: "ResourceExistsException",
  retryable: null,
  schema: Schemas.ResourceExistsException,
};

const secretsManagerErrorPublicPolicyException = {
  name: "PublicPolicyException",
  retryable: null,
  schema: Schemas.PublicPolicyException,
};

const batchGetSecretValueOperation = () =>
  ({
    name: "BatchGetSecretValue",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "secretsmanager.BatchGetSecretValue",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.BatchGetSecretValueRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.BatchGetSecretValueRequest,
    output: Schemas.BatchGetSecretValueResponse,
    errors: [
      secretsManagerErrorDecryptionFailure,
      secretsManagerErrorInvalidNextTokenException,
      secretsManagerErrorInvalidParameterException,
      secretsManagerErrorInvalidRequestException,
      secretsManagerErrorResourceNotFoundException,
      secretsManagerErrorInternalServiceError,
    ],
  }) as const;

const cancelRotateSecretOperation = () =>
  ({
    name: "CancelRotateSecret",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "secretsmanager.CancelRotateSecret",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CancelRotateSecretRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CancelRotateSecretRequest,
    output: Schemas.CancelRotateSecretResponse,
    errors: [
      secretsManagerErrorInvalidParameterException,
      secretsManagerErrorInvalidRequestException,
      secretsManagerErrorResourceNotFoundException,
      secretsManagerErrorInternalServiceError,
    ],
  }) as const;

const createSecretOperation = () =>
  ({
    name: "CreateSecret",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "secretsmanager.CreateSecret",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas.CreateSecretRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateSecretRequest,
    output: Schemas.CreateSecretResponse,
    errors: [
      secretsManagerErrorDecryptionFailure,
      secretsManagerErrorEncryptionFailure,
      secretsManagerErrorInvalidParameterException,
      secretsManagerErrorInvalidRequestException,
      secretsManagerErrorLimitExceededException,
      secretsManagerErrorMalformedPolicyDocumentException,
      secretsManagerErrorPreconditionNotMetException,
      secretsManagerErrorResourceExistsException,
      secretsManagerErrorResourceNotFoundException,
      secretsManagerErrorInternalServiceError,
    ],
  }) as const;

const deleteResourcePolicyOperation = () =>
  ({
    name: "DeleteResourcePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "secretsmanager.DeleteResourcePolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteResourcePolicyRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteResourcePolicyRequest,
    output: Schemas.DeleteResourcePolicyResponse,
    errors: [
      secretsManagerErrorInvalidParameterException,
      secretsManagerErrorInvalidRequestException,
      secretsManagerErrorResourceNotFoundException,
      secretsManagerErrorInternalServiceError,
    ],
  }) as const;

const deleteSecretOperation = () =>
  ({
    name: "DeleteSecret",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "secretsmanager.DeleteSecret",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteSecretRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteSecretRequest,
    output: Schemas.DeleteSecretResponse,
    errors: [
      secretsManagerErrorInvalidParameterException,
      secretsManagerErrorInvalidRequestException,
      secretsManagerErrorResourceNotFoundException,
      secretsManagerErrorInternalServiceError,
    ],
  }) as const;

const describeSecretOperation = () =>
  ({
    name: "DescribeSecret",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "secretsmanager.DescribeSecret",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeSecretRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeSecretRequest,
    output: Schemas.DescribeSecretResponse,
    errors: [
      secretsManagerErrorInvalidParameterException,
      secretsManagerErrorResourceNotFoundException,
      secretsManagerErrorInternalServiceError,
    ],
  }) as const;

const getRandomPasswordOperation = () =>
  ({
    name: "GetRandomPassword",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "secretsmanager.GetRandomPassword",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetRandomPasswordRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetRandomPasswordRequest,
    output: Schemas.GetRandomPasswordResponse,
    errors: [
      secretsManagerErrorInvalidParameterException,
      secretsManagerErrorInvalidRequestException,
      secretsManagerErrorInternalServiceError,
    ],
  }) as const;

const getResourcePolicyOperation = () =>
  ({
    name: "GetResourcePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "secretsmanager.GetResourcePolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetResourcePolicyRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetResourcePolicyRequest,
    output: Schemas.GetResourcePolicyResponse,
    errors: [
      secretsManagerErrorInvalidParameterException,
      secretsManagerErrorInvalidRequestException,
      secretsManagerErrorResourceNotFoundException,
      secretsManagerErrorInternalServiceError,
    ],
  }) as const;

const getSecretValueOperation = () =>
  ({
    name: "GetSecretValue",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "secretsmanager.GetSecretValue",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetSecretValueRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetSecretValueRequest,
    output: Schemas.GetSecretValueResponse,
    errors: [
      secretsManagerErrorDecryptionFailure,
      secretsManagerErrorInvalidParameterException,
      secretsManagerErrorInvalidRequestException,
      secretsManagerErrorResourceNotFoundException,
      secretsManagerErrorInternalServiceError,
    ],
  }) as const;

const listSecretVersionIdsOperation = () =>
  ({
    name: "ListSecretVersionIds",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "secretsmanager.ListSecretVersionIds",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListSecretVersionIdsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListSecretVersionIdsRequest,
    output: Schemas.ListSecretVersionIdsResponse,
    errors: [
      secretsManagerErrorInvalidNextTokenException,
      secretsManagerErrorInvalidParameterException,
      secretsManagerErrorResourceNotFoundException,
      secretsManagerErrorInternalServiceError,
    ],
  }) as const;

const listSecretsOperation = () =>
  ({
    name: "ListSecrets",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "secretsmanager.ListSecrets",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListSecretsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListSecretsRequest,
    output: Schemas.ListSecretsResponse,
    errors: [
      secretsManagerErrorInvalidNextTokenException,
      secretsManagerErrorInvalidParameterException,
      secretsManagerErrorInvalidRequestException,
      secretsManagerErrorInternalServiceError,
    ],
  }) as const;

const putResourcePolicyOperation = () =>
  ({
    name: "PutResourcePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "secretsmanager.PutResourcePolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.PutResourcePolicyRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.PutResourcePolicyRequest,
    output: Schemas.PutResourcePolicyResponse,
    errors: [
      secretsManagerErrorInvalidParameterException,
      secretsManagerErrorInvalidRequestException,
      secretsManagerErrorMalformedPolicyDocumentException,
      secretsManagerErrorPublicPolicyException,
      secretsManagerErrorResourceNotFoundException,
      secretsManagerErrorInternalServiceError,
    ],
  }) as const;

const putSecretValueOperation = () =>
  ({
    name: "PutSecretValue",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "secretsmanager.PutSecretValue",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas.PutSecretValueRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.PutSecretValueRequest,
    output: Schemas.PutSecretValueResponse,
    errors: [
      secretsManagerErrorDecryptionFailure,
      secretsManagerErrorEncryptionFailure,
      secretsManagerErrorInvalidParameterException,
      secretsManagerErrorInvalidRequestException,
      secretsManagerErrorLimitExceededException,
      secretsManagerErrorResourceExistsException,
      secretsManagerErrorResourceNotFoundException,
      secretsManagerErrorInternalServiceError,
    ],
  }) as const;

const removeRegionsFromReplicationOperation = () =>
  ({
    name: "RemoveRegionsFromReplication",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "secretsmanager.RemoveRegionsFromReplication",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.RemoveRegionsFromReplicationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.RemoveRegionsFromReplicationRequest,
    output: Schemas.RemoveRegionsFromReplicationResponse,
    errors: [
      secretsManagerErrorInvalidParameterException,
      secretsManagerErrorInvalidRequestException,
      secretsManagerErrorResourceNotFoundException,
      secretsManagerErrorInternalServiceError,
    ],
  }) as const;

const replicateSecretToRegionsOperation = () =>
  ({
    name: "ReplicateSecretToRegions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "secretsmanager.ReplicateSecretToRegions",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ReplicateSecretToRegionsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ReplicateSecretToRegionsRequest,
    output: Schemas.ReplicateSecretToRegionsResponse,
    errors: [
      secretsManagerErrorInvalidParameterException,
      secretsManagerErrorInvalidRequestException,
      secretsManagerErrorResourceNotFoundException,
      secretsManagerErrorInternalServiceError,
    ],
  }) as const;

const restoreSecretOperation = () =>
  ({
    name: "RestoreSecret",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "secretsmanager.RestoreSecret",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.RestoreSecretRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.RestoreSecretRequest,
    output: Schemas.RestoreSecretResponse,
    errors: [
      secretsManagerErrorInvalidParameterException,
      secretsManagerErrorInvalidRequestException,
      secretsManagerErrorResourceNotFoundException,
      secretsManagerErrorInternalServiceError,
    ],
  }) as const;

const rotateSecretOperation = () =>
  ({
    name: "RotateSecret",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "secretsmanager.RotateSecret",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas.RotateSecretRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.RotateSecretRequest,
    output: Schemas.RotateSecretResponse,
    errors: [
      secretsManagerErrorInvalidParameterException,
      secretsManagerErrorInvalidRequestException,
      secretsManagerErrorResourceNotFoundException,
      secretsManagerErrorInternalServiceError,
    ],
  }) as const;

const stopReplicationToReplicaOperation = () =>
  ({
    name: "StopReplicationToReplica",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "secretsmanager.StopReplicationToReplica",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.StopReplicationToReplicaRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.StopReplicationToReplicaRequest,
    output: Schemas.StopReplicationToReplicaResponse,
    errors: [
      secretsManagerErrorInvalidParameterException,
      secretsManagerErrorInvalidRequestException,
      secretsManagerErrorResourceNotFoundException,
      secretsManagerErrorInternalServiceError,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "secretsmanager.TagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.TagResourceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.TagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      secretsManagerErrorInvalidParameterException,
      secretsManagerErrorInvalidRequestException,
      secretsManagerErrorResourceNotFoundException,
      secretsManagerErrorInternalServiceError,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "secretsmanager.UntagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UntagResourceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UntagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      secretsManagerErrorInvalidParameterException,
      secretsManagerErrorInvalidRequestException,
      secretsManagerErrorResourceNotFoundException,
      secretsManagerErrorInternalServiceError,
    ],
  }) as const;

const updateSecretOperation = () =>
  ({
    name: "UpdateSecret",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "secretsmanager.UpdateSecret",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas.UpdateSecretRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateSecretRequest,
    output: Schemas.UpdateSecretResponse,
    errors: [
      secretsManagerErrorDecryptionFailure,
      secretsManagerErrorEncryptionFailure,
      secretsManagerErrorInvalidParameterException,
      secretsManagerErrorInvalidRequestException,
      secretsManagerErrorLimitExceededException,
      secretsManagerErrorMalformedPolicyDocumentException,
      secretsManagerErrorPreconditionNotMetException,
      secretsManagerErrorResourceExistsException,
      secretsManagerErrorResourceNotFoundException,
      secretsManagerErrorInternalServiceError,
    ],
  }) as const;

const updateSecretVersionStageOperation = () =>
  ({
    name: "UpdateSecretVersionStage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "secretsmanager.UpdateSecretVersionStage",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateSecretVersionStageRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateSecretVersionStageRequest,
    output: Schemas.UpdateSecretVersionStageResponse,
    errors: [
      secretsManagerErrorInvalidParameterException,
      secretsManagerErrorInvalidRequestException,
      secretsManagerErrorLimitExceededException,
      secretsManagerErrorResourceNotFoundException,
      secretsManagerErrorInternalServiceError,
    ],
  }) as const;

const validateResourcePolicyOperation = () =>
  ({
    name: "ValidateResourcePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "secretsmanager.ValidateResourcePolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ValidateResourcePolicyRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ValidateResourcePolicyRequest,
    output: Schemas.ValidateResourcePolicyResponse,
    errors: [
      secretsManagerErrorInvalidParameterException,
      secretsManagerErrorInvalidRequestException,
      secretsManagerErrorMalformedPolicyDocumentException,
      secretsManagerErrorResourceNotFoundException,
      secretsManagerErrorInternalServiceError,
    ],
  }) as const;

/** Retrieves the contents of the encrypted fields SecretString or SecretBinary for up to 20 secrets. To retrieve a single secret, call GetSecretValue. This call returns one page. Use batchGetSecretValuePages to read subsequent pages. */
export const makeBatchGetSecretValue = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(secretsManagerService)(batchGetSecretValueOperation()),
  );

/** Turns off automatic rotation, and if a rotation is currently in progress, cancels the rotation. */
export const makeCancelRotateSecret = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(secretsManagerService)(cancelRotateSecretOperation()),
  );

/** Creates a new secret. A secret can be a password, a set of credentials such as a user name and password, an OAuth token, or other secret information that you store in an encrypted form in Secrets Manager. The secret also includes the connection information to access a database or other service, which Secrets Manager doesn't encrypt. A secret in Secrets Manager consists of both the protected secret data and the important information needed to manage the secret. */
export const makeCreateSecret = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(secretsManagerService)(createSecretOperation()),
  );

/** Deletes the resource-based permission policy attached to the secret. To attach a policy to a secret, use PutResourcePolicy. */
export const makeDeleteResourcePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(secretsManagerService)(deleteResourcePolicyOperation()),
  );

/** Deletes a secret and all of its versions. You can specify a recovery window during which you can restore the secret. The minimum recovery window is 7 days. The default recovery window is 30 days. Secrets Manager attaches a DeletionDate stamp to the secret that specifies the end of the recovery window. At the end of the recovery window, Secrets Manager deletes the secret permanently. */
export const makeDeleteSecret = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(secretsManagerService)(deleteSecretOperation()),
  );

/** Retrieves the details of a secret. It does not include the encrypted secret value. Secrets Manager only returns fields that have a value in the response. */
export const makeDescribeSecret = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(secretsManagerService)(describeSecretOperation()),
  );

/** Generates a random password. We recommend that you specify the maximum length and include every character type that the system you are generating a password for can support. By default, Secrets Manager uses uppercase and lowercase letters, numbers, and the following characters in passwords: !\"#$%&'()*+,-./:;?@[\\]^_`{|}~ */
export const makeGetRandomPassword = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(secretsManagerService)(getRandomPasswordOperation()),
  );

/** Retrieves the JSON text of the resource-based policy document attached to the secret. For more information about permissions policies attached to a secret, see Permissions policies attached to a secret. */
export const makeGetResourcePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(secretsManagerService)(getResourcePolicyOperation()),
  );

/** Retrieves the contents of the encrypted fields SecretString or SecretBinary from the specified version of a secret, whichever contains content. */
export const makeGetSecretValue = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(secretsManagerService)(getSecretValueOperation()),
  );

/** Lists the versions of a secret. Secrets Manager uses staging labels to indicate the different versions of a secret. For more information, see Secrets Manager concepts: Versions. This call returns one page. Use listSecretVersionIdsPages to read subsequent pages. */
export const makeListSecretVersionIds = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(secretsManagerService)(listSecretVersionIdsOperation()),
  );

/** Lists the secrets that are stored by Secrets Manager in the Amazon Web Services account, not including secrets that are marked for deletion. To see secrets marked for deletion, use the Secrets Manager console. This call returns one page. Use listSecretsPages to read subsequent pages. */
export const makeListSecrets = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(secretsManagerService)(listSecretsOperation()),
  );

/** Attaches a resource-based permission policy to a secret. A resource-based policy is optional. For more information, see Authentication and access control for Secrets Manager */
export const makePutResourcePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(secretsManagerService)(putResourcePolicyOperation()),
  );

/** Creates a new version of your secret by creating a new encrypted value and attaching it to the secret. version can contain a new SecretString value or a new SecretBinary value. */
export const makePutSecretValue = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(secretsManagerService)(putSecretValueOperation()),
  );

/** For a secret that is replicated to other Regions, deletes the secret replicas from the Regions you specify. */
export const makeRemoveRegionsFromReplication = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(secretsManagerService)(
      removeRegionsFromReplicationOperation(),
    ),
  );

/** Replicates the secret to a new Regions. See Multi-Region secrets. */
export const makeReplicateSecretToRegions = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(secretsManagerService)(
      replicateSecretToRegionsOperation(),
    ),
  );

/** Cancels the scheduled deletion of a secret by removing the DeletedDate time stamp. You can access a secret again after it has been restored. */
export const makeRestoreSecret = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(secretsManagerService)(restoreSecretOperation()),
  );

/** Configures and starts the asynchronous process of rotating the secret. For information about rotation, see Rotate secrets in the Secrets Manager User Guide. If you include the configuration parameters, the operation sets the values for the secret and then immediately starts a rotation. If you don't include the configuration parameters, the operation starts a rotation with the values already stored in the secret. */
export const makeRotateSecret = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(secretsManagerService)(rotateSecretOperation()),
  );

/** Removes the link between the replica secret and the primary secret and promotes the replica to a primary secret in the replica Region. */
export const makeStopReplicationToReplica = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(secretsManagerService)(
      stopReplicationToReplicaOperation(),
    ),
  );

/** Attaches tags to a secret. Tags consist of a key name and a value. Tags are part of the secret's metadata. They are not associated with specific versions of the secret. This operation appends tags to the existing list of tags. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(secretsManagerService)(tagResourceOperation()),
  );

/** Removes specific tags from a secret. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(secretsManagerService)(untagResourceOperation()),
  );

/** Modifies the details of a secret, including metadata and the secret value. To change the secret value, you can also use PutSecretValue. */
export const makeUpdateSecret = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(secretsManagerService)(updateSecretOperation()),
  );

/** Modifies the staging labels attached to a version of a secret. Secrets Manager uses staging labels to track a version as it progresses through the secret rotation process. Each staging label can be attached to only one version at a time. To add a staging label to a version when it is already attached to another version, Secrets Manager first removes it from the other version first and then attaches it to this one. For more information about versions and staging labels, see Concepts: Version. */
export const makeUpdateSecretVersionStage = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(secretsManagerService)(
      updateSecretVersionStageOperation(),
    ),
  );

/** Validates that a resource policy does not grant a wide range of principals access to your secret. A resource-based policy is optional for secrets. */
export const makeValidateResourcePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(secretsManagerService)(validateResourcePolicyOperation()),
  );

/** The makeSecretsManagerClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSecretsManagerClient = /* @__PURE__ */ FxEffect.map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(secretsManagerService);
    const bindOperationPages = aws.bindOperationPages(secretsManagerService);
    const batchGetSecretValueOperationDefinition =
      batchGetSecretValueOperation();
    const listSecretVersionIdsOperationDefinition =
      listSecretVersionIdsOperation();
    const listSecretsOperationDefinition = listSecretsOperation();
    return {
      /** Retrieves the contents of the encrypted fields SecretString or SecretBinary for up to 20 secrets. To retrieve a single secret, call GetSecretValue. This call returns one page. Use batchGetSecretValuePages to read subsequent pages. */
      batchGetSecretValue: bindOperation(
        batchGetSecretValueOperationDefinition,
      ),
      /** Turns off automatic rotation, and if a rotation is currently in progress, cancels the rotation. */
      cancelRotateSecret: bindOperation(cancelRotateSecretOperation()),
      /** Creates a new secret. A secret can be a password, a set of credentials such as a user name and password, an OAuth token, or other secret information that you store in an encrypted form in Secrets Manager. The secret also includes the connection information to access a database or other service, which Secrets Manager doesn't encrypt. A secret in Secrets Manager consists of both the protected secret data and the important information needed to manage the secret. */
      createSecret: bindOperation(createSecretOperation()),
      /** Deletes the resource-based permission policy attached to the secret. To attach a policy to a secret, use PutResourcePolicy. */
      deleteResourcePolicy: bindOperation(deleteResourcePolicyOperation()),
      /** Deletes a secret and all of its versions. You can specify a recovery window during which you can restore the secret. The minimum recovery window is 7 days. The default recovery window is 30 days. Secrets Manager attaches a DeletionDate stamp to the secret that specifies the end of the recovery window. At the end of the recovery window, Secrets Manager deletes the secret permanently. */
      deleteSecret: bindOperation(deleteSecretOperation()),
      /** Retrieves the details of a secret. It does not include the encrypted secret value. Secrets Manager only returns fields that have a value in the response. */
      describeSecret: bindOperation(describeSecretOperation()),
      /** Generates a random password. We recommend that you specify the maximum length and include every character type that the system you are generating a password for can support. By default, Secrets Manager uses uppercase and lowercase letters, numbers, and the following characters in passwords: !\"#$%&'()*+,-./:;?@[\\]^_`{|}~ */
      getRandomPassword: bindOperation(getRandomPasswordOperation()),
      /** Retrieves the JSON text of the resource-based policy document attached to the secret. For more information about permissions policies attached to a secret, see Permissions policies attached to a secret. */
      getResourcePolicy: bindOperation(getResourcePolicyOperation()),
      /** Retrieves the contents of the encrypted fields SecretString or SecretBinary from the specified version of a secret, whichever contains content. */
      getSecretValue: bindOperation(getSecretValueOperation()),
      /** Lists the versions of a secret. Secrets Manager uses staging labels to indicate the different versions of a secret. For more information, see Secrets Manager concepts: Versions. This call returns one page. Use listSecretVersionIdsPages to read subsequent pages. */
      listSecretVersionIds: bindOperation(
        listSecretVersionIdsOperationDefinition,
      ),
      /** Lists the secrets that are stored by Secrets Manager in the Amazon Web Services account, not including secrets that are marked for deletion. To see secrets marked for deletion, use the Secrets Manager console. This call returns one page. Use listSecretsPages to read subsequent pages. */
      listSecrets: bindOperation(listSecretsOperationDefinition),
      /** Attaches a resource-based permission policy to a secret. A resource-based policy is optional. For more information, see Authentication and access control for Secrets Manager */
      putResourcePolicy: bindOperation(putResourcePolicyOperation()),
      /** Creates a new version of your secret by creating a new encrypted value and attaching it to the secret. version can contain a new SecretString value or a new SecretBinary value. */
      putSecretValue: bindOperation(putSecretValueOperation()),
      /** For a secret that is replicated to other Regions, deletes the secret replicas from the Regions you specify. */
      removeRegionsFromReplication: bindOperation(
        removeRegionsFromReplicationOperation(),
      ),
      /** Replicates the secret to a new Regions. See Multi-Region secrets. */
      replicateSecretToRegions: bindOperation(
        replicateSecretToRegionsOperation(),
      ),
      /** Cancels the scheduled deletion of a secret by removing the DeletedDate time stamp. You can access a secret again after it has been restored. */
      restoreSecret: bindOperation(restoreSecretOperation()),
      /** Configures and starts the asynchronous process of rotating the secret. For information about rotation, see Rotate secrets in the Secrets Manager User Guide. If you include the configuration parameters, the operation sets the values for the secret and then immediately starts a rotation. If you don't include the configuration parameters, the operation starts a rotation with the values already stored in the secret. */
      rotateSecret: bindOperation(rotateSecretOperation()),
      /** Removes the link between the replica secret and the primary secret and promotes the replica to a primary secret in the replica Region. */
      stopReplicationToReplica: bindOperation(
        stopReplicationToReplicaOperation(),
      ),
      /** Attaches tags to a secret. Tags consist of a key name and a value. Tags are part of the secret's metadata. They are not associated with specific versions of the secret. This operation appends tags to the existing list of tags. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes specific tags from a secret. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Modifies the details of a secret, including metadata and the secret value. To change the secret value, you can also use PutSecretValue. */
      updateSecret: bindOperation(updateSecretOperation()),
      /** Modifies the staging labels attached to a version of a secret. Secrets Manager uses staging labels to track a version as it progresses through the secret rotation process. Each staging label can be attached to only one version at a time. To add a staging label to a version when it is already attached to another version, Secrets Manager first removes it from the other version first and then attaches it to this one. For more information about versions and staging labels, see Concepts: Version. */
      updateSecretVersionStage: bindOperation(
        updateSecretVersionStageOperation(),
      ),
      /** Validates that a resource policy does not grant a wide range of principals access to your secret. A resource-based policy is optional for secrets. */
      validateResourcePolicy: bindOperation(validateResourcePolicyOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      batchGetSecretValuePages: bindOperationPages(
        batchGetSecretValueOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSecretVersionIdsPages: bindOperationPages(
        listSecretVersionIdsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSecretsPages: bindOperationPages(listSecretsOperationDefinition),
    };
  },
);
