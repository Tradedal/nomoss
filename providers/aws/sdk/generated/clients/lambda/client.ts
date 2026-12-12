import { readAwsEventStream } from "@nomoss/aws-sdk-core/event-stream";
import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import {
  awsHttpBlobBody,
  awsHttpBlobRequest,
  awsJsonEventPayload,
  awsJsonPayloadText,
} from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import * as FxEffect from "effect/Effect";
import * as FxFunction from "effect/Function";
import * as HttpApiSchema from "effect/http-api/HttpApiSchema";
import * as FxSchema from "effect/Schema";
import * as FxSchemaGetter from "effect/SchemaGetter";
import * as FxStruct from "effect/Struct";
import * as Schemas from "./schemas.js";

export const lambdaService: AwsServiceDefinition = {
  service: "com.amazonaws.lambda#AWSGirApiService",
  version: "2015-03-31",
  protocol: "restJson1",
  signingName: "lambda",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://lambda.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://lambda.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://lambda.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://lambda.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://lambda.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://lambda.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://lambda-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://lambda-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://lambda-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://lambda-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://lambda-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://lambda-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://lambda.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://lambda.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://lambda.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://lambda.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://lambda.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://lambda.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://lambda-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://lambda-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://lambda-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://lambda-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://lambda-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://lambda-fips.{region}.api.amazonwebservices.eu",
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

const lambdaErrorInvalidParameterValueException = {
  name: "InvalidParameterValueException",
  retryable: null,
  schema: Schemas.InvalidParameterValueException,
};

const lambdaErrorPolicyLengthExceededException = {
  name: "PolicyLengthExceededException",
  retryable: null,
  schema: Schemas.PolicyLengthExceededException,
};

const lambdaErrorPreconditionFailedException = {
  name: "PreconditionFailedException",
  retryable: null,
  schema: Schemas.PreconditionFailedException,
};

const lambdaErrorResourceConflictException = {
  name: "ResourceConflictException",
  retryable: null,
  schema: Schemas.ResourceConflictException,
};

const lambdaErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas.ResourceNotFoundException,
};

const lambdaErrorServiceException = {
  name: "ServiceException",
  retryable: null,
  schema: Schemas.ServiceException,
};

const lambdaErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: null,
  schema: Schemas.TooManyRequestsException,
};

const lambdaErrorPublicPolicyException = {
  name: "PublicPolicyException",
  retryable: null,
  schema: Schemas.PublicPolicyException,
};

const lambdaErrorKMSAccessDeniedException = {
  name: "KMSAccessDeniedException",
  retryable: null,
  schema: Schemas.KMSAccessDeniedException,
};

const lambdaErrorKMSDisabledException = {
  name: "KMSDisabledException",
  retryable: null,
  schema: Schemas.KMSDisabledException,
};

const lambdaErrorKMSInvalidStateException = {
  name: "KMSInvalidStateException",
  retryable: null,
  schema: Schemas.KMSInvalidStateException,
};

const lambdaErrorKMSNotFoundException = {
  name: "KMSNotFoundException",
  retryable: null,
  schema: Schemas.KMSNotFoundException,
};

const lambdaErrorAliasLimitExceededException = {
  name: "AliasLimitExceededException",
  retryable: null,
  schema: Schemas.AliasLimitExceededException,
};

const lambdaErrorCapacityProviderLimitExceededException = {
  name: "CapacityProviderLimitExceededException",
  retryable: null,
  schema: Schemas.CapacityProviderLimitExceededException,
};

const lambdaErrorCodeSigningConfigNotFoundException = {
  name: "CodeSigningConfigNotFoundException",
  retryable: null,
  schema: Schemas.CodeSigningConfigNotFoundException,
};

const lambdaErrorCodeStorageExceededException = {
  name: "CodeStorageExceededException",
  retryable: null,
  schema: Schemas.CodeStorageExceededException,
};

const lambdaErrorCodeVerificationFailedException = {
  name: "CodeVerificationFailedException",
  retryable: null,
  schema: Schemas.CodeVerificationFailedException,
};

const lambdaErrorFunctionVersionsPerCapacityProviderLimitExceededException = {
  name: "FunctionVersionsPerCapacityProviderLimitExceededException",
  retryable: null,
  schema: Schemas.FunctionVersionsPerCapacityProviderLimitExceededException,
};

const lambdaErrorInvalidCodeSignatureException = {
  name: "InvalidCodeSignatureException",
  retryable: null,
  schema: Schemas.InvalidCodeSignatureException,
};

const lambdaErrorResourceInUseException = {
  name: "ResourceInUseException",
  retryable: null,
  schema: Schemas.ResourceInUseException,
};

const lambdaErrorProvisionedConcurrencyConfigNotFoundException = {
  name: "ProvisionedConcurrencyConfigNotFoundException",
  retryable: null,
  schema: Schemas.ProvisionedConcurrencyConfigNotFoundException,
};

const lambdaErrorCodeArtifactUserDeletedException = {
  name: "CodeArtifactUserDeletedException",
  retryable: null,
  schema: Schemas.CodeArtifactUserDeletedException,
};

const lambdaErrorCodeArtifactUserFailedException = {
  name: "CodeArtifactUserFailedException",
  retryable: null,
  schema: Schemas.CodeArtifactUserFailedException,
};

const lambdaErrorCodeArtifactUserPendingException = {
  name: "CodeArtifactUserPendingException",
  retryable: null,
  schema: Schemas.CodeArtifactUserPendingException,
};

const lambdaErrorDurableExecutionAlreadyStartedException = {
  name: "DurableExecutionAlreadyStartedException",
  retryable: null,
  schema: Schemas.DurableExecutionAlreadyStartedException,
};

const lambdaErrorEC2AccessDeniedException = {
  name: "EC2AccessDeniedException",
  retryable: null,
  schema: Schemas.EC2AccessDeniedException,
};

const lambdaErrorEC2ThrottledException = {
  name: "EC2ThrottledException",
  retryable: null,
  schema: Schemas.EC2ThrottledException,
};

const lambdaErrorEC2UnexpectedException = {
  name: "EC2UnexpectedException",
  retryable: null,
  schema: Schemas.EC2UnexpectedException,
};

const lambdaErrorEFSIOException = {
  name: "EFSIOException",
  retryable: null,
  schema: Schemas.EFSIOException,
};

const lambdaErrorEFSMountConnectivityException = {
  name: "EFSMountConnectivityException",
  retryable: null,
  schema: Schemas.EFSMountConnectivityException,
};

const lambdaErrorEFSMountFailureException = {
  name: "EFSMountFailureException",
  retryable: null,
  schema: Schemas.EFSMountFailureException,
};

const lambdaErrorEFSMountTimeoutException = {
  name: "EFSMountTimeoutException",
  retryable: null,
  schema: Schemas.EFSMountTimeoutException,
};

const lambdaErrorENILimitReachedException = {
  name: "ENILimitReachedException",
  retryable: null,
  schema: Schemas.ENILimitReachedException,
};

const lambdaErrorENINotReadyException = {
  name: "ENINotReadyException",
  retryable: null,
  schema: Schemas.ENINotReadyException,
};

const lambdaErrorInvalidRequestContentException = {
  name: "InvalidRequestContentException",
  retryable: null,
  schema: Schemas.InvalidRequestContentException,
};

const lambdaErrorInvalidRuntimeException = {
  name: "InvalidRuntimeException",
  retryable: null,
  schema: Schemas.InvalidRuntimeException,
};

const lambdaErrorInvalidSecurityGroupIDException = {
  name: "InvalidSecurityGroupIDException",
  retryable: null,
  schema: Schemas.InvalidSecurityGroupIDException,
};

const lambdaErrorInvalidSubnetIDException = {
  name: "InvalidSubnetIDException",
  retryable: null,
  schema: Schemas.InvalidSubnetIDException,
};

const lambdaErrorInvalidZipFileException = {
  name: "InvalidZipFileException",
  retryable: null,
  schema: Schemas.InvalidZipFileException,
};

const lambdaErrorModeNotSupportedException = {
  name: "ModeNotSupportedException",
  retryable: null,
  schema: Schemas.ModeNotSupportedException,
};

const lambdaErrorNoPublishedVersionException = {
  name: "NoPublishedVersionException",
  retryable: null,
  schema: Schemas.NoPublishedVersionException,
};

const lambdaErrorRecursiveInvocationException = {
  name: "RecursiveInvocationException",
  retryable: null,
  schema: Schemas.RecursiveInvocationException,
};

const lambdaErrorRequestTooLargeException = {
  name: "RequestTooLargeException",
  retryable: null,
  schema: Schemas.RequestTooLargeException,
};

const lambdaErrorResourceNotReadyException = {
  name: "ResourceNotReadyException",
  retryable: null,
  schema: Schemas.ResourceNotReadyException,
};

const lambdaErrorS3FilesMountConnectivityException = {
  name: "S3FilesMountConnectivityException",
  retryable: null,
  schema: Schemas.S3FilesMountConnectivityException,
};

const lambdaErrorS3FilesMountFailureException = {
  name: "S3FilesMountFailureException",
  retryable: null,
  schema: Schemas.S3FilesMountFailureException,
};

const lambdaErrorS3FilesMountTimeoutException = {
  name: "S3FilesMountTimeoutException",
  retryable: null,
  schema: Schemas.S3FilesMountTimeoutException,
};

const lambdaErrorSerializedRequestEntityTooLargeException = {
  name: "SerializedRequestEntityTooLargeException",
  retryable: null,
  schema: Schemas.SerializedRequestEntityTooLargeException,
};

const lambdaErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas.ServiceQuotaExceededException,
};

const lambdaErrorSnapStartException = {
  name: "SnapStartException",
  retryable: null,
  schema: Schemas.SnapStartException,
};

const lambdaErrorSnapStartNotReadyException = {
  name: "SnapStartNotReadyException",
  retryable: null,
  schema: Schemas.SnapStartNotReadyException,
};

const lambdaErrorSnapStartRegenerationFailureException = {
  name: "SnapStartRegenerationFailureException",
  retryable: null,
  schema: Schemas.SnapStartRegenerationFailureException,
};

const lambdaErrorSnapStartTimeoutException = {
  name: "SnapStartTimeoutException",
  retryable: null,
  schema: Schemas.SnapStartTimeoutException,
};

const lambdaErrorSubnetIPAddressLimitReachedException = {
  name: "SubnetIPAddressLimitReachedException",
  retryable: null,
  schema: Schemas.SubnetIPAddressLimitReachedException,
};

const lambdaErrorUnsupportedMediaTypeException = {
  name: "UnsupportedMediaTypeException",
  retryable: null,
  schema: Schemas.UnsupportedMediaTypeException,
};

const lambdaErrorCallbackTimeoutException = {
  name: "CallbackTimeoutException",
  retryable: null,
  schema: Schemas.CallbackTimeoutException,
};

const addLayerVersionPermissionOperation = () =>
  ({
    name: "AddLayerVersionPermission",
    method: "POST",
    path: "/2018-10-31/layers/:LayerName/versions/:VersionNumber/policy",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas.AddLayerVersionPermissionRequest.mapFields(
        FxStruct.pick(["LayerName", "VersionNumber"]),
      ),
      query: Schemas.AddLayerVersionPermissionRequest.mapFields(
        FxStruct.pick(["RevisionId"]),
      ),
      payload: Schemas.AddLayerVersionPermissionRequest.mapFields(
        FxStruct.pick(["Action", "StatementId", "OrganizationId", "Principal"]),
      ),
    },
    input: Schemas.AddLayerVersionPermissionRequest,
    output: Schemas.AddLayerVersionPermissionResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorPolicyLengthExceededException,
      lambdaErrorPreconditionFailedException,
      lambdaErrorResourceConflictException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const addPermissionOperation = () =>
  ({
    name: "AddPermission",
    method: "POST",
    path: "/2015-03-31/functions/:FunctionName/policy",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas.AddPermissionRequest.mapFields(
        FxStruct.pick(["FunctionName"]),
      ),
      query: Schemas.AddPermissionRequest.mapFields(
        FxStruct.pick(["Qualifier"]),
      ),
      payload: Schemas.AddPermissionRequest.mapFields(
        FxStruct.pick([
          "Action",
          "InvokedViaFunctionUrl",
          "SourceArn",
          "FunctionUrlAuthType",
          "EventSourceToken",
          "StatementId",
          "SourceAccount",
          "PrincipalOrgID",
          "Principal",
          "RevisionId",
        ]),
      ),
    },
    input: Schemas.AddPermissionRequest,
    output: Schemas.AddPermissionResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorPolicyLengthExceededException,
      lambdaErrorPreconditionFailedException,
      lambdaErrorPublicPolicyException,
      lambdaErrorResourceConflictException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const checkpointDurableExecutionOperation = () =>
  ({
    name: "CheckpointDurableExecution",
    method: "POST",
    path: "/2025-12-01/durable-executions/:DurableExecutionArn/checkpoint",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.CheckpointDurableExecutionRequest.mapFields(
        FxStruct.pick(["DurableExecutionArn"]),
      ),
      payload: Schemas.CheckpointDurableExecutionRequest.mapFields(
        FxStruct.pick(["Updates", "ClientToken", "CheckpointToken"]),
      ),
    },
    input: Schemas.CheckpointDurableExecutionRequest,
    output: Schemas.CheckpointDurableExecutionResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorKMSAccessDeniedException,
      lambdaErrorKMSDisabledException,
      lambdaErrorKMSInvalidStateException,
      lambdaErrorKMSNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const createAliasOperation = () =>
  ({
    name: "CreateAlias",
    method: "POST",
    path: "/2015-03-31/functions/:FunctionName/aliases",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas.CreateAliasRequest.mapFields(
        FxStruct.pick(["FunctionName"]),
      ),
      payload: Schemas.CreateAliasRequest.mapFields(
        FxStruct.pick([
          "Description",
          "FunctionVersion",
          "RoutingConfig",
          "Name",
        ]),
      ),
    },
    input: Schemas.CreateAliasRequest,
    output: Schemas.CreateAliasResponseContent,
    errors: [
      lambdaErrorAliasLimitExceededException,
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceConflictException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const createCapacityProviderOperation = () =>
  ({
    name: "CreateCapacityProvider",
    method: "POST",
    path: "/2025-11-30/capacity-providers",
    rest: {
      status: 202,
    },
    requestFields: {
      payload: Schemas.CreateCapacityProviderRequest.mapFields(
        FxStruct.pick([
          "CapacityProviderScalingConfig",
          "KmsKeyArn",
          "VpcConfig",
          "PropagateTags",
          "CapacityProviderName",
          "InstanceRequirements",
          "PermissionsConfig",
          "Tags",
          "TelemetryConfig",
        ]),
      ),
    },
    input: Schemas.CreateCapacityProviderRequest,
    output: Schemas.CreateCapacityProviderResponseContent,
    errors: [
      lambdaErrorCapacityProviderLimitExceededException,
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceConflictException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const createCodeSigningConfigOperation = () =>
  ({
    name: "CreateCodeSigningConfig",
    method: "POST",
    path: "/2020-04-22/code-signing-configs",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas.CreateCodeSigningConfigRequest.mapFields(
        FxStruct.pick([
          "Description",
          "AllowedPublishers",
          "CodeSigningPolicies",
          "Tags",
        ]),
      ),
    },
    input: Schemas.CreateCodeSigningConfigRequest,
    output: Schemas.CreateCodeSigningConfigResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorServiceException,
    ],
  }) as const;

const createEventSourceMappingOperation = () =>
  ({
    name: "CreateEventSourceMapping",
    method: "POST",
    path: "/2015-03-31/event-source-mappings",
    rest: {
      status: 202,
    },
    requestFields: {
      payload: Schemas.CreateEventSourceMappingRequest.mapFields(
        FxStruct.pick([
          "StartingPosition",
          "SelfManagedEventSource",
          "ParallelizationFactor",
          "FilterCriteria",
          "ProvisionedPollerConfig",
          "MetricsConfig",
          "FunctionName",
          "DestinationConfig",
          "AmazonManagedKafkaEventSourceConfig",
          "SourceAccessConfigurations",
          "Tags",
          "MaximumBatchingWindowInSeconds",
          "BatchSize",
          "KMSKeyArn",
          "MaximumRetryAttempts",
          "ScalingConfig",
          "Topics",
          "Enabled",
          "EventSourceArn",
          "SelfManagedKafkaEventSourceConfig",
          "DocumentDBEventSourceConfig",
          "TumblingWindowInSeconds",
          "BisectBatchOnFunctionError",
          "LoggingConfig",
          "StartingPositionTimestamp",
          "MaximumRecordAgeInSeconds",
          "Queues",
          "FunctionResponseTypes",
        ]),
      ),
    },
    input: Schemas.CreateEventSourceMappingRequest,
    output: Schemas.CreateEventSourceMappingResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceConflictException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const createFunctionOperation = () =>
  ({
    name: "CreateFunction",
    method: "POST",
    path: "/2015-03-31/functions",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas.CreateFunctionRequest.mapFields(
        FxStruct.pick([
          "Description",
          "VpcConfig",
          "TracingConfig",
          "DurableConfig",
          "SnapStart",
          "FunctionName",
          "FileSystemConfigs",
          "Runtime",
          "PackageType",
          "CodeSigningConfigArn",
          "Layers",
          "TenancyConfig",
          "Publish",
          "Tags",
          "ImageConfig",
          "MemorySize",
          "KMSKeyArn",
          "Timeout",
          "DeadLetterConfig",
          "CapacityProviderConfig",
          "Handler",
          "Code",
          "Role",
          "LoggingConfig",
          "Environment",
          "EphemeralStorage",
          "PublishTo",
          "Architectures",
        ]),
      ),
    },
    input: Schemas.CreateFunctionRequest,
    output: Schemas.CreateFunctionResponseContent,
    errors: [
      lambdaErrorCodeSigningConfigNotFoundException,
      lambdaErrorCodeStorageExceededException,
      lambdaErrorCodeVerificationFailedException,
      lambdaErrorFunctionVersionsPerCapacityProviderLimitExceededException,
      lambdaErrorInvalidCodeSignatureException,
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceConflictException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const createFunctionUrlConfigOperation = () =>
  ({
    name: "CreateFunctionUrlConfig",
    method: "POST",
    path: "/2021-10-31/functions/:FunctionName/url",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas.CreateFunctionUrlConfigRequest.mapFields(
        FxStruct.pick(["FunctionName"]),
      ),
      query: Schemas.CreateFunctionUrlConfigRequest.mapFields(
        FxStruct.pick(["Qualifier"]),
      ),
      payload: Schemas.CreateFunctionUrlConfigRequest.mapFields(
        FxStruct.pick(["InvokeMode", "AuthType", "Cors"]),
      ),
    },
    input: Schemas.CreateFunctionUrlConfigRequest,
    output: Schemas.CreateFunctionUrlConfigResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceConflictException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const deleteAliasOperation = () =>
  ({
    name: "DeleteAlias",
    method: "DELETE",
    path: "/2015-03-31/functions/:FunctionName/aliases/:Name",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.DeleteAliasRequest.mapFields(
        FxStruct.pick(["FunctionName", "Name"]),
      ),
    },
    input: Schemas.DeleteAliasRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceConflictException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const deleteCapacityProviderOperation = () =>
  ({
    name: "DeleteCapacityProvider",
    method: "DELETE",
    path: "/2025-11-30/capacity-providers/:CapacityProviderName",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas.DeleteCapacityProviderRequest.mapFields(
        FxStruct.pick(["CapacityProviderName"]),
      ),
    },
    input: Schemas.DeleteCapacityProviderRequest,
    output: Schemas.DeleteCapacityProviderResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceConflictException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const deleteCodeSigningConfigOperation = () =>
  ({
    name: "DeleteCodeSigningConfig",
    method: "DELETE",
    path: "/2020-04-22/code-signing-configs/:CodeSigningConfigArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.DeleteCodeSigningConfigRequest.mapFields(
        FxStruct.pick(["CodeSigningConfigArn"]),
      ),
    },
    input: Schemas.DeleteCodeSigningConfigRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceConflictException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
    ],
  }) as const;

const deleteEventSourceMappingOperation = () =>
  ({
    name: "DeleteEventSourceMapping",
    method: "DELETE",
    path: "/2015-03-31/event-source-mappings/:UUID",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas.DeleteEventSourceMappingRequest.mapFields(
        FxStruct.pick(["UUID"]),
      ),
    },
    input: Schemas.DeleteEventSourceMappingRequest,
    output: Schemas.DeleteEventSourceMappingResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceConflictException,
      lambdaErrorResourceInUseException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const deleteFunctionOperation = () =>
  ({
    name: "DeleteFunction",
    method: "DELETE",
    path: "/2015-03-31/functions/:FunctionName",
    rest: {
      status: 204,
      responseCode: "StatusCode",
      responseCodeOnly: true,
    },
    requestFields: {
      params: Schemas.DeleteFunctionRequest.mapFields(
        FxStruct.pick(["FunctionName"]),
      ),
      query: Schemas.DeleteFunctionRequest.mapFields(
        FxStruct.pick(["Qualifier"]),
      ),
    },
    input: Schemas.DeleteFunctionRequest,
    output: Schemas.DeleteFunctionResponse,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceConflictException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const deleteFunctionCodeSigningConfigOperation = () =>
  ({
    name: "DeleteFunctionCodeSigningConfig",
    method: "DELETE",
    path: "/2020-06-30/functions/:FunctionName/code-signing-config",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.DeleteFunctionCodeSigningConfigRequest.mapFields(
        FxStruct.pick(["FunctionName"]),
      ),
    },
    input: Schemas.DeleteFunctionCodeSigningConfigRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      lambdaErrorCodeSigningConfigNotFoundException,
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceConflictException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const deleteFunctionConcurrencyOperation = () =>
  ({
    name: "DeleteFunctionConcurrency",
    method: "DELETE",
    path: "/2017-10-31/functions/:FunctionName/concurrency",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.DeleteFunctionConcurrencyRequest.mapFields(
        FxStruct.pick(["FunctionName"]),
      ),
    },
    input: Schemas.DeleteFunctionConcurrencyRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceConflictException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const deleteFunctionEventInvokeConfigOperation = () =>
  ({
    name: "DeleteFunctionEventInvokeConfig",
    method: "DELETE",
    path: "/2019-09-25/functions/:FunctionName/event-invoke-config",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.DeleteFunctionEventInvokeConfigRequest.mapFields(
        FxStruct.pick(["FunctionName"]),
      ),
      query: Schemas.DeleteFunctionEventInvokeConfigRequest.mapFields(
        FxStruct.pick(["Qualifier"]),
      ),
    },
    input: Schemas.DeleteFunctionEventInvokeConfigRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceConflictException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const deleteFunctionUrlConfigOperation = () =>
  ({
    name: "DeleteFunctionUrlConfig",
    method: "DELETE",
    path: "/2021-10-31/functions/:FunctionName/url",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.DeleteFunctionUrlConfigRequest.mapFields(
        FxStruct.pick(["FunctionName"]),
      ),
      query: Schemas.DeleteFunctionUrlConfigRequest.mapFields(
        FxStruct.pick(["Qualifier"]),
      ),
    },
    input: Schemas.DeleteFunctionUrlConfigRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceConflictException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const deleteLayerVersionOperation = () =>
  ({
    name: "DeleteLayerVersion",
    method: "DELETE",
    path: "/2018-10-31/layers/:LayerName/versions/:VersionNumber",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.DeleteLayerVersionRequest.mapFields(
        FxStruct.pick(["LayerName", "VersionNumber"]),
      ),
    },
    input: Schemas.DeleteLayerVersionRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const deleteProvisionedConcurrencyConfigOperation = () =>
  ({
    name: "DeleteProvisionedConcurrencyConfig",
    method: "DELETE",
    path: "/2019-09-30/functions/:FunctionName/provisioned-concurrency",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.DeleteProvisionedConcurrencyConfigRequest.mapFields(
        FxStruct.pick(["FunctionName"]),
      ),
      query: Schemas.DeleteProvisionedConcurrencyConfigRequest.mapFields(
        FxStruct.pick(["Qualifier"]),
      ),
    },
    input: Schemas.DeleteProvisionedConcurrencyConfigRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceConflictException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const deleteResourcePolicyOperation = () =>
  ({
    name: "DeleteResourcePolicy",
    method: "DELETE",
    path: "/2026-07-09/resource-policy/:ResourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.DeleteResourcePolicyRequest.mapFields(
        FxStruct.pick(["ResourceArn"]),
      ),
      query: Schemas.DeleteResourcePolicyRequest.mapFields(
        FxStruct.pick(["RevisionId"]),
      ),
    },
    input: Schemas.DeleteResourcePolicyRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorPreconditionFailedException,
      lambdaErrorResourceConflictException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const getAccountSettingsOperation = () =>
  ({
    name: "GetAccountSettings",
    method: "GET",
    path: "/2016-08-19/account-settings",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas.GetAccountSettingsRequest,
    output: Schemas.GetAccountSettingsResponseContent,
    errors: [lambdaErrorServiceException, lambdaErrorTooManyRequestsException],
  }) as const;

const getAliasOperation = () =>
  ({
    name: "GetAlias",
    method: "GET",
    path: "/2015-03-31/functions/:FunctionName/aliases/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetAliasRequest.mapFields(
        FxStruct.pick(["FunctionName", "Name"]),
      ),
    },
    input: Schemas.GetAliasRequest,
    output: Schemas.GetAliasResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const getCapacityProviderOperation = () =>
  ({
    name: "GetCapacityProvider",
    method: "GET",
    path: "/2025-11-30/capacity-providers/:CapacityProviderName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetCapacityProviderRequest.mapFields(
        FxStruct.pick(["CapacityProviderName"]),
      ),
    },
    input: Schemas.GetCapacityProviderRequest,
    output: Schemas.GetCapacityProviderResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const getCodeSigningConfigOperation = () =>
  ({
    name: "GetCodeSigningConfig",
    method: "GET",
    path: "/2020-04-22/code-signing-configs/:CodeSigningConfigArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetCodeSigningConfigRequest.mapFields(
        FxStruct.pick(["CodeSigningConfigArn"]),
      ),
    },
    input: Schemas.GetCodeSigningConfigRequest,
    output: Schemas.GetCodeSigningConfigResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
    ],
  }) as const;

const getDurableExecutionOperation = () =>
  ({
    name: "GetDurableExecution",
    method: "GET",
    path: "/2025-12-01/durable-executions/:DurableExecutionArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetDurableExecutionRequest.mapFields(
        FxStruct.pick(["DurableExecutionArn"]),
      ),
      query: Schemas.GetDurableExecutionRequest.mapFields(
        FxStruct.pick(["IncludeExecutionData"]),
      ),
    },
    input: Schemas.GetDurableExecutionRequest,
    output: Schemas.GetDurableExecutionResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorKMSAccessDeniedException,
      lambdaErrorKMSDisabledException,
      lambdaErrorKMSInvalidStateException,
      lambdaErrorKMSNotFoundException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const getDurableExecutionHistoryOperation = () =>
  ({
    name: "GetDurableExecutionHistory",
    method: "GET",
    path: "/2025-12-01/durable-executions/:DurableExecutionArn/history",
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetDurableExecutionHistoryRequest.mapFields(
        FxStruct.pick(["DurableExecutionArn"]),
      ),
      query: Schemas.GetDurableExecutionHistoryRequest.mapFields(
        FxStruct.pick([
          "IncludeExecutionData",
          "ReverseOrder",
          "MaxItems",
          "Marker",
        ]),
      ),
    },
    input: Schemas.GetDurableExecutionHistoryRequest,
    output: Schemas.GetDurableExecutionHistoryResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorKMSAccessDeniedException,
      lambdaErrorKMSDisabledException,
      lambdaErrorKMSInvalidStateException,
      lambdaErrorKMSNotFoundException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const getDurableExecutionStateOperation = () =>
  ({
    name: "GetDurableExecutionState",
    method: "GET",
    path: "/2025-12-01/durable-executions/:DurableExecutionArn/state",
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetDurableExecutionStateRequest.mapFields(
        FxStruct.pick(["DurableExecutionArn"]),
      ),
      query: Schemas.GetDurableExecutionStateRequest.mapFields(
        FxStruct.pick(["Marker", "MaxItems", "CheckpointToken"]),
      ),
    },
    input: Schemas.GetDurableExecutionStateRequest,
    output: Schemas.GetDurableExecutionStateResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorKMSAccessDeniedException,
      lambdaErrorKMSDisabledException,
      lambdaErrorKMSInvalidStateException,
      lambdaErrorKMSNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const getEventSourceMappingOperation = () =>
  ({
    name: "GetEventSourceMapping",
    method: "GET",
    path: "/2015-03-31/event-source-mappings/:UUID",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetEventSourceMappingRequest.mapFields(
        FxStruct.pick(["UUID"]),
      ),
    },
    input: Schemas.GetEventSourceMappingRequest,
    output: Schemas.GetEventSourceMappingResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const getFunctionOperation = () =>
  ({
    name: "GetFunction",
    method: "GET",
    path: "/2015-03-31/functions/:FunctionName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetFunctionRequest.mapFields(
        FxStruct.pick(["FunctionName"]),
      ),
      query: Schemas.GetFunctionRequest.mapFields(FxStruct.pick(["Qualifier"])),
    },
    input: Schemas.GetFunctionRequest,
    output: Schemas.GetFunctionResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const getFunctionCodeSigningConfigOperation = () =>
  ({
    name: "GetFunctionCodeSigningConfig",
    method: "GET",
    path: "/2020-06-30/functions/:FunctionName/code-signing-config",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetFunctionCodeSigningConfigRequest.mapFields(
        FxStruct.pick(["FunctionName"]),
      ),
    },
    input: Schemas.GetFunctionCodeSigningConfigRequest,
    output: Schemas.GetFunctionCodeSigningConfigResponseContent,
    errors: [
      lambdaErrorCodeSigningConfigNotFoundException,
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const getFunctionConcurrencyOperation = () =>
  ({
    name: "GetFunctionConcurrency",
    method: "GET",
    path: "/2019-09-30/functions/:FunctionName/concurrency",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetFunctionConcurrencyRequest.mapFields(
        FxStruct.pick(["FunctionName"]),
      ),
    },
    input: Schemas.GetFunctionConcurrencyRequest,
    output: Schemas.GetFunctionConcurrencyResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const getFunctionConfigurationOperation = () =>
  ({
    name: "GetFunctionConfiguration",
    method: "GET",
    path: "/2015-03-31/functions/:FunctionName/configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetFunctionConfigurationRequest.mapFields(
        FxStruct.pick(["FunctionName"]),
      ),
      query: Schemas.GetFunctionConfigurationRequest.mapFields(
        FxStruct.pick(["Qualifier"]),
      ),
    },
    input: Schemas.GetFunctionConfigurationRequest,
    output: Schemas.GetFunctionConfigurationResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const getFunctionEventInvokeConfigOperation = () =>
  ({
    name: "GetFunctionEventInvokeConfig",
    method: "GET",
    path: "/2019-09-25/functions/:FunctionName/event-invoke-config",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetFunctionEventInvokeConfigRequest.mapFields(
        FxStruct.pick(["FunctionName"]),
      ),
      query: Schemas.GetFunctionEventInvokeConfigRequest.mapFields(
        FxStruct.pick(["Qualifier"]),
      ),
    },
    input: Schemas.GetFunctionEventInvokeConfigRequest,
    output: Schemas.GetFunctionEventInvokeConfigResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const getFunctionRecursionConfigOperation = () =>
  ({
    name: "GetFunctionRecursionConfig",
    method: "GET",
    path: "/2024-08-31/functions/:FunctionName/recursion-config",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetFunctionRecursionConfigRequest.mapFields(
        FxStruct.pick(["FunctionName"]),
      ),
    },
    input: Schemas.GetFunctionRecursionConfigRequest,
    output: Schemas.GetFunctionRecursionConfigResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const getFunctionScalingConfigOperation = () =>
  ({
    name: "GetFunctionScalingConfig",
    method: "GET",
    path: "/2025-11-30/functions/:FunctionName/function-scaling-config",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetFunctionScalingConfigRequest.mapFields(
        FxStruct.pick(["FunctionName"]),
      ),
      query: Schemas.GetFunctionScalingConfigRequest.mapFields(
        FxStruct.pick(["Qualifier"]),
      ),
    },
    input: Schemas.GetFunctionScalingConfigRequest,
    output: Schemas.GetFunctionScalingConfigResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const getFunctionUrlConfigOperation = () =>
  ({
    name: "GetFunctionUrlConfig",
    method: "GET",
    path: "/2021-10-31/functions/:FunctionName/url",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetFunctionUrlConfigRequest.mapFields(
        FxStruct.pick(["FunctionName"]),
      ),
      query: Schemas.GetFunctionUrlConfigRequest.mapFields(
        FxStruct.pick(["Qualifier"]),
      ),
    },
    input: Schemas.GetFunctionUrlConfigRequest,
    output: Schemas.GetFunctionUrlConfigResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const getLayerVersionOperation = () =>
  ({
    name: "GetLayerVersion",
    method: "GET",
    path: "/2018-10-31/layers/:LayerName/versions/:VersionNumber",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetLayerVersionRequest.mapFields(
        FxStruct.pick(["LayerName", "VersionNumber"]),
      ),
    },
    input: Schemas.GetLayerVersionRequest,
    output: Schemas.GetLayerVersionResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const getLayerVersionByArnOperation = () =>
  ({
    name: "GetLayerVersionByArn",
    method: "GET",
    path: "/2018-10-31/layers?find=LayerVersion",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas.GetLayerVersionByArnRequest.mapFields(
        FxStruct.pick(["Arn"]),
      ),
    },
    input: Schemas.GetLayerVersionByArnRequest,
    output: Schemas.GetLayerVersionByArnResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const getLayerVersionPolicyOperation = () =>
  ({
    name: "GetLayerVersionPolicy",
    method: "GET",
    path: "/2018-10-31/layers/:LayerName/versions/:VersionNumber/policy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetLayerVersionPolicyRequest.mapFields(
        FxStruct.pick(["LayerName", "VersionNumber"]),
      ),
    },
    input: Schemas.GetLayerVersionPolicyRequest,
    output: Schemas.GetLayerVersionPolicyResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const getPolicyOperation = () =>
  ({
    name: "GetPolicy",
    method: "GET",
    path: "/2015-03-31/functions/:FunctionName/policy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetPolicyRequest.mapFields(
        FxStruct.pick(["FunctionName"]),
      ),
      query: Schemas.GetPolicyRequest.mapFields(FxStruct.pick(["Qualifier"])),
    },
    input: Schemas.GetPolicyRequest,
    output: Schemas.GetPolicyResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const getProvisionedConcurrencyConfigOperation = () =>
  ({
    name: "GetProvisionedConcurrencyConfig",
    method: "GET",
    path: "/2019-09-30/functions/:FunctionName/provisioned-concurrency",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetProvisionedConcurrencyConfigRequest.mapFields(
        FxStruct.pick(["FunctionName"]),
      ),
      query: Schemas.GetProvisionedConcurrencyConfigRequest.mapFields(
        FxStruct.pick(["Qualifier"]),
      ),
    },
    input: Schemas.GetProvisionedConcurrencyConfigRequest,
    output: Schemas.GetProvisionedConcurrencyConfigResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorProvisionedConcurrencyConfigNotFoundException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const getResourcePolicyOperation = () =>
  ({
    name: "GetResourcePolicy",
    method: "GET",
    path: "/2026-07-09/resource-policy/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetResourcePolicyRequest.mapFields(
        FxStruct.pick(["ResourceArn"]),
      ),
    },
    input: Schemas.GetResourcePolicyRequest,
    output: Schemas.GetResourcePolicyResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const getRuntimeManagementConfigOperation = () =>
  ({
    name: "GetRuntimeManagementConfig",
    method: "GET",
    path: "/2021-07-20/functions/:FunctionName/runtime-management-config",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetRuntimeManagementConfigRequest.mapFields(
        FxStruct.pick(["FunctionName"]),
      ),
      query: Schemas.GetRuntimeManagementConfigRequest.mapFields(
        FxStruct.pick(["Qualifier"]),
      ),
    },
    input: Schemas.GetRuntimeManagementConfigRequest,
    output: Schemas.GetRuntimeManagementConfigResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const invokeOperation = () =>
  ({
    name: "Invoke",
    method: "POST",
    path: "/2015-03-31/functions/:FunctionName/invocations",
    rest: {
      status: 200,
      responseCode: "StatusCode",
    },
    requestFields: {
      params: Schemas.InvocationRequest.mapFields(
        FxStruct.pick(["FunctionName"]),
      ),
      query: Schemas.InvocationRequest.mapFields(FxStruct.pick(["Qualifier"])),
      headers: Schemas.InvocationRequest.mapFields(
        FxStruct.pick([
          "DurableExecutionName",
          "TenantId",
          "ClientContext",
          "InvocationType",
          "LogType",
        ]),
      ).pipe(
        FxSchema.encodeKeys({
          DurableExecutionName: "X-Amz-Durable-Execution-Name",
          TenantId: "X-Amz-Tenant-Id",
          ClientContext: "X-Amz-Client-Context",
          InvocationType: "X-Amz-Invocation-Type",
          LogType: "X-Amz-Log-Type",
        }),
      ),
      payload: awsHttpBlobRequest(
        Schemas.InvocationRequest,
        (value) => value.Payload,
        "application/octet-stream",
      ),
    },
    input: Schemas.InvocationRequest,
    output: Schemas.InvocationResponse.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: awsHttpBlobBody("Payload", "application/octet-stream"),
          headers: {
            "x-amz-function-error": FxSchema.toCodecStringTree(
              Schemas.InvocationResponse.fields.FunctionError,
            ),
            "x-amz-log-result": FxSchema.toCodecStringTree(
              Schemas.InvocationResponse.fields.LogResult,
            ),
            "x-amz-executed-version": FxSchema.toCodecStringTree(
              Schemas.InvocationResponse.fields.ExecutedVersion,
            ),
            "x-amz-durable-execution-arn": FxSchema.toCodecStringTree(
              Schemas.InvocationResponse.fields.DurableExecutionArn,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                "x-amz-function-error": "FunctionError",
                "x-amz-log-result": "LogResult",
                "x-amz-executed-version": "ExecutedVersion",
                "x-amz-durable-execution-arn": "DurableExecutionArn",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["Payload"]),
            headers: FxStruct.renameKeys(value, {
              FunctionError: "x-amz-function-error",
              LogResult: "x-amz-log-result",
              ExecutedVersion: "x-amz-executed-version",
              DurableExecutionArn: "x-amz-durable-execution-arn",
            }),
          }),
        },
      ),
    ),
    errors: [
      lambdaErrorCodeArtifactUserDeletedException,
      lambdaErrorCodeArtifactUserFailedException,
      lambdaErrorCodeArtifactUserPendingException,
      lambdaErrorDurableExecutionAlreadyStartedException,
      lambdaErrorEC2AccessDeniedException,
      lambdaErrorEC2ThrottledException,
      lambdaErrorEC2UnexpectedException,
      lambdaErrorEFSIOException,
      lambdaErrorEFSMountConnectivityException,
      lambdaErrorEFSMountFailureException,
      lambdaErrorEFSMountTimeoutException,
      lambdaErrorENILimitReachedException,
      lambdaErrorENINotReadyException,
      lambdaErrorInvalidParameterValueException,
      lambdaErrorInvalidRequestContentException,
      lambdaErrorInvalidRuntimeException,
      lambdaErrorInvalidSecurityGroupIDException,
      lambdaErrorInvalidSubnetIDException,
      lambdaErrorInvalidZipFileException,
      lambdaErrorKMSAccessDeniedException,
      lambdaErrorKMSDisabledException,
      lambdaErrorKMSInvalidStateException,
      lambdaErrorKMSNotFoundException,
      lambdaErrorModeNotSupportedException,
      lambdaErrorNoPublishedVersionException,
      lambdaErrorRecursiveInvocationException,
      lambdaErrorRequestTooLargeException,
      lambdaErrorResourceConflictException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorResourceNotReadyException,
      lambdaErrorS3FilesMountConnectivityException,
      lambdaErrorS3FilesMountFailureException,
      lambdaErrorS3FilesMountTimeoutException,
      lambdaErrorSerializedRequestEntityTooLargeException,
      lambdaErrorServiceException,
      lambdaErrorServiceQuotaExceededException,
      lambdaErrorSnapStartException,
      lambdaErrorSnapStartNotReadyException,
      lambdaErrorSnapStartRegenerationFailureException,
      lambdaErrorSnapStartTimeoutException,
      lambdaErrorSubnetIPAddressLimitReachedException,
      lambdaErrorTooManyRequestsException,
      lambdaErrorUnsupportedMediaTypeException,
    ],
  }) as const;

const invokeAsyncOperation = () =>
  ({
    name: "InvokeAsync",
    method: "POST",
    path: "/2014-11-13/functions/:FunctionName/invoke-async",
    rest: {
      status: 202,
      responseCode: "Status",
      responseCodeOnly: true,
    },
    requestFields: {
      params: Schemas.InvokeAsyncRequest.mapFields(
        FxStruct.pick(["FunctionName"]),
      ),
      payload: awsHttpBlobRequest(
        Schemas.InvokeAsyncRequest.mapFields(
          FxStruct.assign({ InvokeArgs: FxSchema.Uint8Array }),
        ),
        (value) => value.InvokeArgs,
        "application/octet-stream",
      ),
      streamPayload: {
        member: "InvokeArgs",
        input: Schemas.InvokeAsyncRequest,
        schema: HttpApiSchema.StreamUint8Array({
          contentType: "application/octet-stream",
        }),
      },
    },
    input: Schemas.InvokeAsyncRequest,
    output: Schemas.InvokeAsyncResponse,
    errors: [
      lambdaErrorEC2AccessDeniedException,
      lambdaErrorEC2ThrottledException,
      lambdaErrorEC2UnexpectedException,
      lambdaErrorEFSIOException,
      lambdaErrorEFSMountConnectivityException,
      lambdaErrorEFSMountFailureException,
      lambdaErrorEFSMountTimeoutException,
      lambdaErrorENILimitReachedException,
      lambdaErrorInvalidRequestContentException,
      lambdaErrorInvalidRuntimeException,
      lambdaErrorInvalidSecurityGroupIDException,
      lambdaErrorInvalidSubnetIDException,
      lambdaErrorKMSAccessDeniedException,
      lambdaErrorKMSDisabledException,
      lambdaErrorKMSInvalidStateException,
      lambdaErrorKMSNotFoundException,
      lambdaErrorModeNotSupportedException,
      lambdaErrorResourceConflictException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorS3FilesMountConnectivityException,
      lambdaErrorS3FilesMountFailureException,
      lambdaErrorS3FilesMountTimeoutException,
      lambdaErrorServiceException,
      lambdaErrorServiceQuotaExceededException,
      lambdaErrorSnapStartException,
      lambdaErrorSnapStartNotReadyException,
      lambdaErrorSnapStartRegenerationFailureException,
      lambdaErrorSnapStartTimeoutException,
      lambdaErrorSubnetIPAddressLimitReachedException,
    ],
  }) as const;

const invokeWithResponseStreamOperation = () =>
  ({
    name: "InvokeWithResponseStream",
    method: "POST",
    path: "/2021-11-15/functions/:FunctionName/response-streaming-invocations",
    rest: {
      status: 200,
      responseCode: "StatusCode",
    },
    requestFields: {
      params: Schemas.InvokeWithResponseStreamRequest.mapFields(
        FxStruct.pick(["FunctionName"]),
      ),
      query: Schemas.InvokeWithResponseStreamRequest.mapFields(
        FxStruct.pick(["Qualifier"]),
      ),
      headers: Schemas.InvokeWithResponseStreamRequest.mapFields(
        FxStruct.pick([
          "TenantId",
          "ClientContext",
          "LogType",
          "InvocationType",
        ]),
      ).pipe(
        FxSchema.encodeKeys({
          TenantId: "X-Amz-Tenant-Id",
          ClientContext: "X-Amz-Client-Context",
          LogType: "X-Amz-Log-Type",
          InvocationType: "X-Amz-Invocation-Type",
        }),
      ),
      payload: awsHttpBlobRequest(
        Schemas.InvokeWithResponseStreamRequest,
        (value) => value.Payload,
        "application/octet-stream",
      ),
    },
    input: Schemas.InvokeWithResponseStreamRequest,
    output: HttpApiSchema.WithHeaders(
      HttpApiSchema.StreamUint8Array({
        contentType: "application/vnd.amazon.eventstream",
      }),
      FxSchema.toCodecStringTree(
        Schemas.InvokeWithResponseStreamResponse.mapFields(
          FxStruct.pick(["ExecutedVersion", "ResponseStreamContentType"]),
        ).pipe(
          FxSchema.encodeKeys({
            ExecutedVersion: "x-amz-executed-version",
            ResponseStreamContentType: "content-type",
          }),
        ),
      ),
    ),
    errors: [
      lambdaErrorCodeArtifactUserDeletedException,
      lambdaErrorCodeArtifactUserFailedException,
      lambdaErrorCodeArtifactUserPendingException,
      lambdaErrorEC2AccessDeniedException,
      lambdaErrorEC2ThrottledException,
      lambdaErrorEC2UnexpectedException,
      lambdaErrorEFSIOException,
      lambdaErrorEFSMountConnectivityException,
      lambdaErrorEFSMountFailureException,
      lambdaErrorEFSMountTimeoutException,
      lambdaErrorENILimitReachedException,
      lambdaErrorInvalidParameterValueException,
      lambdaErrorInvalidRequestContentException,
      lambdaErrorInvalidRuntimeException,
      lambdaErrorInvalidSecurityGroupIDException,
      lambdaErrorInvalidSubnetIDException,
      lambdaErrorInvalidZipFileException,
      lambdaErrorKMSAccessDeniedException,
      lambdaErrorKMSDisabledException,
      lambdaErrorKMSInvalidStateException,
      lambdaErrorKMSNotFoundException,
      lambdaErrorNoPublishedVersionException,
      lambdaErrorRecursiveInvocationException,
      lambdaErrorRequestTooLargeException,
      lambdaErrorResourceConflictException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorResourceNotReadyException,
      lambdaErrorS3FilesMountConnectivityException,
      lambdaErrorS3FilesMountFailureException,
      lambdaErrorS3FilesMountTimeoutException,
      lambdaErrorSerializedRequestEntityTooLargeException,
      lambdaErrorServiceException,
      lambdaErrorServiceQuotaExceededException,
      lambdaErrorSnapStartException,
      lambdaErrorSnapStartNotReadyException,
      lambdaErrorSnapStartRegenerationFailureException,
      lambdaErrorSnapStartTimeoutException,
      lambdaErrorSubnetIPAddressLimitReachedException,
      lambdaErrorTooManyRequestsException,
      lambdaErrorUnsupportedMediaTypeException,
    ],
  }) as const;

const listAliasesOperation = () =>
  ({
    name: "ListAliases",
    method: "GET",
    path: "/2015-03-31/functions/:FunctionName/aliases",
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.ListAliasesRequest.mapFields(
        FxStruct.pick(["FunctionName"]),
      ),
      query: Schemas.ListAliasesRequest.mapFields(
        FxStruct.pick(["FunctionVersion", "Marker", "MaxItems"]),
      ),
    },
    input: Schemas.ListAliasesRequest,
    output: Schemas.ListAliasesResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const listCapacityProvidersOperation = () =>
  ({
    name: "ListCapacityProviders",
    method: "GET",
    path: "/2025-11-30/capacity-providers",
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas.ListCapacityProvidersRequest.mapFields(
        FxStruct.pick(["State", "Marker", "MaxItems"]),
      ),
    },
    input: Schemas.ListCapacityProvidersRequest,
    output: Schemas.ListCapacityProvidersResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const listCodeSigningConfigsOperation = () =>
  ({
    name: "ListCodeSigningConfigs",
    method: "GET",
    path: "/2020-04-22/code-signing-configs",
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas.ListCodeSigningConfigsRequest.mapFields(
        FxStruct.pick(["Marker", "MaxItems"]),
      ),
    },
    input: Schemas.ListCodeSigningConfigsRequest,
    output: Schemas.ListCodeSigningConfigsResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorServiceException,
    ],
  }) as const;

const listDurableExecutionsByFunctionOperation = () =>
  ({
    name: "ListDurableExecutionsByFunction",
    method: "GET",
    path: "/2025-12-01/functions/:FunctionName/durable-executions",
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.ListDurableExecutionsByFunctionRequest.mapFields(
        FxStruct.pick(["FunctionName"]),
      ),
      query: Schemas.ListDurableExecutionsByFunctionRequest.mapFields(
        FxStruct.pick([
          "DurableExecutionName",
          "Statuses",
          "StartedAfter",
          "Qualifier",
          "ReverseOrder",
          "Marker",
          "MaxItems",
          "StartedBefore",
        ]),
      ),
    },
    input: Schemas.ListDurableExecutionsByFunctionRequest,
    output: Schemas.ListDurableExecutionsByFunctionResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const listEventSourceMappingsOperation = () =>
  ({
    name: "ListEventSourceMappings",
    method: "GET",
    path: "/2015-03-31/event-source-mappings",
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas.ListEventSourceMappingsRequest.mapFields(
        FxStruct.pick(["FunctionName", "Marker", "MaxItems", "EventSourceArn"]),
      ),
    },
    input: Schemas.ListEventSourceMappingsRequest,
    output: Schemas.ListEventSourceMappingsResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const listFunctionEventInvokeConfigsOperation = () =>
  ({
    name: "ListFunctionEventInvokeConfigs",
    method: "GET",
    path: "/2019-09-25/functions/:FunctionName/event-invoke-config/list",
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.ListFunctionEventInvokeConfigsRequest.mapFields(
        FxStruct.pick(["FunctionName"]),
      ),
      query: Schemas.ListFunctionEventInvokeConfigsRequest.mapFields(
        FxStruct.pick(["Marker", "MaxItems"]),
      ),
    },
    input: Schemas.ListFunctionEventInvokeConfigsRequest,
    output: Schemas.ListFunctionEventInvokeConfigsResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const listFunctionUrlConfigsOperation = () =>
  ({
    name: "ListFunctionUrlConfigs",
    method: "GET",
    path: "/2021-10-31/functions/:FunctionName/urls",
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.ListFunctionUrlConfigsRequest.mapFields(
        FxStruct.pick(["FunctionName"]),
      ),
      query: Schemas.ListFunctionUrlConfigsRequest.mapFields(
        FxStruct.pick(["Marker", "MaxItems"]),
      ),
    },
    input: Schemas.ListFunctionUrlConfigsRequest,
    output: Schemas.ListFunctionUrlConfigsResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const listFunctionVersionsByCapacityProviderOperation = () =>
  ({
    name: "ListFunctionVersionsByCapacityProvider",
    method: "GET",
    path: "/2025-11-30/capacity-providers/:CapacityProviderName/function-versions",
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.ListFunctionVersionsByCapacityProviderRequest.mapFields(
        FxStruct.pick(["CapacityProviderName"]),
      ),
      query: Schemas.ListFunctionVersionsByCapacityProviderRequest.mapFields(
        FxStruct.pick(["Marker", "MaxItems"]),
      ),
    },
    input: Schemas.ListFunctionVersionsByCapacityProviderRequest,
    output: Schemas.ListFunctionVersionsByCapacityProviderResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const listFunctionsOperation = () =>
  ({
    name: "ListFunctions",
    method: "GET",
    path: "/2015-03-31/functions",
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas.ListFunctionsRequest.mapFields(
        FxStruct.pick([
          "MasterRegion",
          "FunctionVersion",
          "Marker",
          "MaxItems",
        ]),
      ),
    },
    input: Schemas.ListFunctionsRequest,
    output: Schemas.ListFunctionsResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const listFunctionsByCodeSigningConfigOperation = () =>
  ({
    name: "ListFunctionsByCodeSigningConfig",
    method: "GET",
    path: "/2020-04-22/code-signing-configs/:CodeSigningConfigArn/functions",
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.ListFunctionsByCodeSigningConfigRequest.mapFields(
        FxStruct.pick(["CodeSigningConfigArn"]),
      ),
      query: Schemas.ListFunctionsByCodeSigningConfigRequest.mapFields(
        FxStruct.pick(["Marker", "MaxItems"]),
      ),
    },
    input: Schemas.ListFunctionsByCodeSigningConfigRequest,
    output: Schemas.ListFunctionsByCodeSigningConfigResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
    ],
  }) as const;

const listLayerVersionsOperation = () =>
  ({
    name: "ListLayerVersions",
    method: "GET",
    path: "/2018-10-31/layers/:LayerName/versions",
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.ListLayerVersionsRequest.mapFields(
        FxStruct.pick(["LayerName"]),
      ),
      query: Schemas.ListLayerVersionsRequest.mapFields(
        FxStruct.pick([
          "CompatibleRuntime",
          "CompatibleArchitecture",
          "Marker",
          "MaxItems",
        ]),
      ),
    },
    input: Schemas.ListLayerVersionsRequest,
    output: Schemas.ListLayerVersionsResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const listLayersOperation = () =>
  ({
    name: "ListLayers",
    method: "GET",
    path: "/2018-10-31/layers",
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas.ListLayersRequest.mapFields(
        FxStruct.pick([
          "CompatibleRuntime",
          "CompatibleArchitecture",
          "Marker",
          "MaxItems",
        ]),
      ),
    },
    input: Schemas.ListLayersRequest,
    output: Schemas.ListLayersResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const listProvisionedConcurrencyConfigsOperation = () =>
  ({
    name: "ListProvisionedConcurrencyConfigs",
    method: "GET",
    path: "/2019-09-30/functions/:FunctionName/provisioned-concurrency?List=ALL",
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.ListProvisionedConcurrencyConfigsRequest.mapFields(
        FxStruct.pick(["FunctionName"]),
      ),
      query: Schemas.ListProvisionedConcurrencyConfigsRequest.mapFields(
        FxStruct.pick(["Marker", "MaxItems"]),
      ),
    },
    input: Schemas.ListProvisionedConcurrencyConfigsRequest,
    output: Schemas.ListProvisionedConcurrencyConfigsResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const listTagsOperation = () =>
  ({
    name: "ListTags",
    method: "GET",
    path: "/2017-03-31/tags/:Resource",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.ListTagsRequest.mapFields(FxStruct.pick(["Resource"])),
    },
    input: Schemas.ListTagsRequest,
    output: Schemas.ListTagsResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const listVersionsByFunctionOperation = () =>
  ({
    name: "ListVersionsByFunction",
    method: "GET",
    path: "/2015-03-31/functions/:FunctionName/versions",
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.ListVersionsByFunctionRequest.mapFields(
        FxStruct.pick(["FunctionName"]),
      ),
      query: Schemas.ListVersionsByFunctionRequest.mapFields(
        FxStruct.pick(["Marker", "MaxItems"]),
      ),
    },
    input: Schemas.ListVersionsByFunctionRequest,
    output: Schemas.ListVersionsByFunctionResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const publishLayerVersionOperation = () =>
  ({
    name: "PublishLayerVersion",
    method: "POST",
    path: "/2018-10-31/layers/:LayerName/versions",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas.PublishLayerVersionRequest.mapFields(
        FxStruct.pick(["LayerName"]),
      ),
      payload: Schemas.PublishLayerVersionRequest.mapFields(
        FxStruct.pick([
          "CompatibleRuntimes",
          "LicenseInfo",
          "Description",
          "Content",
          "CompatibleArchitectures",
        ]),
      ),
    },
    input: Schemas.PublishLayerVersionRequest,
    output: Schemas.PublishLayerVersionResponseContent,
    errors: [
      lambdaErrorCodeStorageExceededException,
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const publishVersionOperation = () =>
  ({
    name: "PublishVersion",
    method: "POST",
    path: "/2015-03-31/functions/:FunctionName/versions",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas.PublishVersionRequest.mapFields(
        FxStruct.pick(["FunctionName"]),
      ),
      payload: Schemas.PublishVersionRequest.mapFields(
        FxStruct.pick(["Description", "CodeSha256", "PublishTo", "RevisionId"]),
      ),
    },
    input: Schemas.PublishVersionRequest,
    output: Schemas.PublishVersionResponseContent,
    errors: [
      lambdaErrorCodeStorageExceededException,
      lambdaErrorFunctionVersionsPerCapacityProviderLimitExceededException,
      lambdaErrorInvalidParameterValueException,
      lambdaErrorPreconditionFailedException,
      lambdaErrorResourceConflictException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const putFunctionCodeSigningConfigOperation = () =>
  ({
    name: "PutFunctionCodeSigningConfig",
    method: "PUT",
    path: "/2020-06-30/functions/:FunctionName/code-signing-config",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.PutFunctionCodeSigningConfigRequest.mapFields(
        FxStruct.pick(["FunctionName"]),
      ),
      payload: Schemas.PutFunctionCodeSigningConfigRequest.mapFields(
        FxStruct.pick(["CodeSigningConfigArn"]),
      ),
    },
    input: Schemas.PutFunctionCodeSigningConfigRequest,
    output: Schemas.PutFunctionCodeSigningConfigResponseContent,
    errors: [
      lambdaErrorCodeSigningConfigNotFoundException,
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceConflictException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const putFunctionConcurrencyOperation = () =>
  ({
    name: "PutFunctionConcurrency",
    method: "PUT",
    path: "/2017-10-31/functions/:FunctionName/concurrency",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.PutFunctionConcurrencyRequest.mapFields(
        FxStruct.pick(["FunctionName"]),
      ),
      payload: Schemas.PutFunctionConcurrencyRequest.mapFields(
        FxStruct.pick(["ReservedConcurrentExecutions"]),
      ),
    },
    input: Schemas.PutFunctionConcurrencyRequest,
    output: Schemas.PutFunctionConcurrencyResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceConflictException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const putFunctionEventInvokeConfigOperation = () =>
  ({
    name: "PutFunctionEventInvokeConfig",
    method: "PUT",
    path: "/2019-09-25/functions/:FunctionName/event-invoke-config",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.PutFunctionEventInvokeConfigRequest.mapFields(
        FxStruct.pick(["FunctionName"]),
      ),
      query: Schemas.PutFunctionEventInvokeConfigRequest.mapFields(
        FxStruct.pick(["Qualifier"]),
      ),
      payload: Schemas.PutFunctionEventInvokeConfigRequest.mapFields(
        FxStruct.pick([
          "MaximumRetryAttempts",
          "DestinationConfig",
          "MaximumEventAgeInSeconds",
        ]),
      ),
    },
    input: Schemas.PutFunctionEventInvokeConfigRequest,
    output: Schemas.PutFunctionEventInvokeConfigResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceConflictException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const putFunctionRecursionConfigOperation = () =>
  ({
    name: "PutFunctionRecursionConfig",
    method: "PUT",
    path: "/2024-08-31/functions/:FunctionName/recursion-config",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.PutFunctionRecursionConfigRequest.mapFields(
        FxStruct.pick(["FunctionName"]),
      ),
      payload: Schemas.PutFunctionRecursionConfigRequest.mapFields(
        FxStruct.pick(["RecursiveLoop"]),
      ),
    },
    input: Schemas.PutFunctionRecursionConfigRequest,
    output: Schemas.PutFunctionRecursionConfigResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceConflictException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const putFunctionScalingConfigOperation = () =>
  ({
    name: "PutFunctionScalingConfig",
    method: "PUT",
    path: "/2025-11-30/functions/:FunctionName/function-scaling-config",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas.PutFunctionScalingConfigRequest.mapFields(
        FxStruct.pick(["FunctionName"]),
      ),
      query: Schemas.PutFunctionScalingConfigRequest.mapFields(
        FxStruct.pick(["Qualifier"]),
      ),
      payload: Schemas.PutFunctionScalingConfigRequest.mapFields(
        FxStruct.pick(["FunctionScalingConfig"]),
      ),
    },
    input: Schemas.PutFunctionScalingConfigRequest,
    output: Schemas.PutFunctionScalingConfigResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceConflictException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const putProvisionedConcurrencyConfigOperation = () =>
  ({
    name: "PutProvisionedConcurrencyConfig",
    method: "PUT",
    path: "/2019-09-30/functions/:FunctionName/provisioned-concurrency",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas.PutProvisionedConcurrencyConfigRequest.mapFields(
        FxStruct.pick(["FunctionName"]),
      ),
      query: Schemas.PutProvisionedConcurrencyConfigRequest.mapFields(
        FxStruct.pick(["Qualifier"]),
      ),
      payload: Schemas.PutProvisionedConcurrencyConfigRequest.mapFields(
        FxStruct.pick(["ProvisionedConcurrentExecutions"]),
      ),
    },
    input: Schemas.PutProvisionedConcurrencyConfigRequest,
    output: Schemas.PutProvisionedConcurrencyConfigResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceConflictException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const putResourcePolicyOperation = () =>
  ({
    name: "PutResourcePolicy",
    method: "PUT",
    path: "/2026-07-09/resource-policy/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.PutResourcePolicyRequest.mapFields(
        FxStruct.pick(["ResourceArn"]),
      ),
      payload: Schemas.PutResourcePolicyRequest.mapFields(
        FxStruct.pick(["Policy", "RevisionId"]),
      ),
    },
    input: Schemas.PutResourcePolicyRequest,
    output: Schemas.PutResourcePolicyResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorPolicyLengthExceededException,
      lambdaErrorPreconditionFailedException,
      lambdaErrorPublicPolicyException,
      lambdaErrorResourceConflictException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const putRuntimeManagementConfigOperation = () =>
  ({
    name: "PutRuntimeManagementConfig",
    method: "PUT",
    path: "/2021-07-20/functions/:FunctionName/runtime-management-config",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.PutRuntimeManagementConfigRequest.mapFields(
        FxStruct.pick(["FunctionName"]),
      ),
      query: Schemas.PutRuntimeManagementConfigRequest.mapFields(
        FxStruct.pick(["Qualifier"]),
      ),
      payload: Schemas.PutRuntimeManagementConfigRequest.mapFields(
        FxStruct.pick(["UpdateRuntimeOn", "RuntimeVersionArn"]),
      ),
    },
    input: Schemas.PutRuntimeManagementConfigRequest,
    output: Schemas.PutRuntimeManagementConfigResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceConflictException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const removeLayerVersionPermissionOperation = () =>
  ({
    name: "RemoveLayerVersionPermission",
    method: "DELETE",
    path: "/2018-10-31/layers/:LayerName/versions/:VersionNumber/policy/:StatementId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.RemoveLayerVersionPermissionRequest.mapFields(
        FxStruct.pick(["LayerName", "StatementId", "VersionNumber"]),
      ),
      query: Schemas.RemoveLayerVersionPermissionRequest.mapFields(
        FxStruct.pick(["RevisionId"]),
      ),
    },
    input: Schemas.RemoveLayerVersionPermissionRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorPreconditionFailedException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const removePermissionOperation = () =>
  ({
    name: "RemovePermission",
    method: "DELETE",
    path: "/2015-03-31/functions/:FunctionName/policy/:StatementId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.RemovePermissionRequest.mapFields(
        FxStruct.pick(["FunctionName", "StatementId"]),
      ),
      query: Schemas.RemovePermissionRequest.mapFields(
        FxStruct.pick(["Qualifier", "RevisionId"]),
      ),
    },
    input: Schemas.RemovePermissionRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorPreconditionFailedException,
      lambdaErrorPublicPolicyException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const sendDurableExecutionCallbackFailureOperation = () =>
  ({
    name: "SendDurableExecutionCallbackFailure",
    method: "POST",
    path: "/2025-12-01/durable-execution-callbacks/:CallbackId/fail",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.SendDurableExecutionCallbackFailureRequest.mapFields(
        FxStruct.pick(["CallbackId"]),
      ),
      payload: Schemas.SendDurableExecutionCallbackFailureRequest.pipe(
        FxSchema.encodeTo(
          awsJsonPayloadText(
            Schemas.SendDurableExecutionCallbackFailureRequest.fields.Error,
          ),
          {
            encode: FxSchemaGetter.transform((value) => value.Error),
            decode: FxSchemaGetter.forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema.asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas.SendDurableExecutionCallbackFailureRequest,
    output: HttpApiSchema.Empty(200),
    errors: [
      lambdaErrorCallbackTimeoutException,
      lambdaErrorInvalidParameterValueException,
      lambdaErrorKMSAccessDeniedException,
      lambdaErrorKMSDisabledException,
      lambdaErrorKMSInvalidStateException,
      lambdaErrorKMSNotFoundException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const sendDurableExecutionCallbackHeartbeatOperation = () =>
  ({
    name: "SendDurableExecutionCallbackHeartbeat",
    method: "POST",
    path: "/2025-12-01/durable-execution-callbacks/:CallbackId/heartbeat",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.SendDurableExecutionCallbackHeartbeatRequest.mapFields(
        FxStruct.pick(["CallbackId"]),
      ),
    },
    input: Schemas.SendDurableExecutionCallbackHeartbeatRequest,
    output: HttpApiSchema.Empty(200),
    errors: [
      lambdaErrorCallbackTimeoutException,
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const sendDurableExecutionCallbackSuccessOperation = () =>
  ({
    name: "SendDurableExecutionCallbackSuccess",
    method: "POST",
    path: "/2025-12-01/durable-execution-callbacks/:CallbackId/succeed",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.SendDurableExecutionCallbackSuccessRequest.mapFields(
        FxStruct.pick(["CallbackId"]),
      ),
      payload: awsHttpBlobRequest(
        Schemas.SendDurableExecutionCallbackSuccessRequest,
        (value) => value.Result,
        "application/octet-stream",
      ),
    },
    input: Schemas.SendDurableExecutionCallbackSuccessRequest,
    output: HttpApiSchema.Empty(200),
    errors: [
      lambdaErrorCallbackTimeoutException,
      lambdaErrorInvalidParameterValueException,
      lambdaErrorKMSAccessDeniedException,
      lambdaErrorKMSDisabledException,
      lambdaErrorKMSInvalidStateException,
      lambdaErrorKMSNotFoundException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const stopDurableExecutionOperation = () =>
  ({
    name: "StopDurableExecution",
    method: "POST",
    path: "/2025-12-01/durable-executions/:DurableExecutionArn/stop",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.StopDurableExecutionRequest.mapFields(
        FxStruct.pick(["DurableExecutionArn"]),
      ),
      payload: Schemas.StopDurableExecutionRequest.pipe(
        FxSchema.encodeTo(
          awsJsonPayloadText(Schemas.StopDurableExecutionRequest.fields.Error),
          {
            encode: FxSchemaGetter.transform((value) => value.Error),
            decode: FxSchemaGetter.forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema.asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas.StopDurableExecutionRequest,
    output: Schemas.StopDurableExecutionResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorKMSAccessDeniedException,
      lambdaErrorKMSDisabledException,
      lambdaErrorKMSInvalidStateException,
      lambdaErrorKMSNotFoundException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/2017-03-31/tags/:Resource",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.TagResourceRequest.mapFields(FxStruct.pick(["Resource"])),
      payload: Schemas.TagResourceRequest.mapFields(FxStruct.pick(["Tags"])),
    },
    input: Schemas.TagResourceRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceConflictException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/2017-03-31/tags/:Resource",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.UntagResourceRequest.mapFields(
        FxStruct.pick(["Resource"]),
      ),
      query: Schemas.UntagResourceRequest.mapFields(
        FxStruct.pick(["TagKeys"]),
      ).pipe(
        FxSchema.encodeKeys({
          TagKeys: "tagKeys",
        }),
      ),
    },
    input: Schemas.UntagResourceRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceConflictException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const updateAliasOperation = () =>
  ({
    name: "UpdateAlias",
    method: "PUT",
    path: "/2015-03-31/functions/:FunctionName/aliases/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.UpdateAliasRequest.mapFields(
        FxStruct.pick(["FunctionName", "Name"]),
      ),
      payload: Schemas.UpdateAliasRequest.mapFields(
        FxStruct.pick([
          "Description",
          "FunctionVersion",
          "RoutingConfig",
          "RevisionId",
        ]),
      ),
    },
    input: Schemas.UpdateAliasRequest,
    output: Schemas.UpdateAliasResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorPreconditionFailedException,
      lambdaErrorResourceConflictException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const updateCapacityProviderOperation = () =>
  ({
    name: "UpdateCapacityProvider",
    method: "PUT",
    path: "/2025-11-30/capacity-providers/:CapacityProviderName",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas.UpdateCapacityProviderRequest.mapFields(
        FxStruct.pick(["CapacityProviderName"]),
      ),
      payload: Schemas.UpdateCapacityProviderRequest.mapFields(
        FxStruct.pick([
          "CapacityProviderScalingConfig",
          "PropagateTags",
          "TelemetryConfig",
        ]),
      ),
    },
    input: Schemas.UpdateCapacityProviderRequest,
    output: Schemas.UpdateCapacityProviderResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceConflictException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const updateCodeSigningConfigOperation = () =>
  ({
    name: "UpdateCodeSigningConfig",
    method: "PUT",
    path: "/2020-04-22/code-signing-configs/:CodeSigningConfigArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.UpdateCodeSigningConfigRequest.mapFields(
        FxStruct.pick(["CodeSigningConfigArn"]),
      ),
      payload: Schemas.UpdateCodeSigningConfigRequest.mapFields(
        FxStruct.pick([
          "Description",
          "AllowedPublishers",
          "CodeSigningPolicies",
        ]),
      ),
    },
    input: Schemas.UpdateCodeSigningConfigRequest,
    output: Schemas.UpdateCodeSigningConfigResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
    ],
  }) as const;

const updateEventSourceMappingOperation = () =>
  ({
    name: "UpdateEventSourceMapping",
    method: "PUT",
    path: "/2015-03-31/event-source-mappings/:UUID",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas.UpdateEventSourceMappingRequest.mapFields(
        FxStruct.pick(["UUID"]),
      ),
      payload: Schemas.UpdateEventSourceMappingRequest.mapFields(
        FxStruct.pick([
          "BatchSize",
          "KMSKeyArn",
          "MaximumRetryAttempts",
          "ScalingConfig",
          "ParallelizationFactor",
          "Enabled",
          "FilterCriteria",
          "ProvisionedPollerConfig",
          "SelfManagedKafkaEventSourceConfig",
          "MetricsConfig",
          "DocumentDBEventSourceConfig",
          "FunctionName",
          "TumblingWindowInSeconds",
          "DestinationConfig",
          "BisectBatchOnFunctionError",
          "AmazonManagedKafkaEventSourceConfig",
          "LoggingConfig",
          "MaximumRecordAgeInSeconds",
          "SourceAccessConfigurations",
          "FunctionResponseTypes",
          "MaximumBatchingWindowInSeconds",
        ]),
      ),
    },
    input: Schemas.UpdateEventSourceMappingRequest,
    output: Schemas.UpdateEventSourceMappingResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceConflictException,
      lambdaErrorResourceInUseException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const updateFunctionCodeOperation = () =>
  ({
    name: "UpdateFunctionCode",
    method: "PUT",
    path: "/2015-03-31/functions/:FunctionName/code",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.UpdateFunctionCodeRequest.mapFields(
        FxStruct.pick(["FunctionName"]),
      ),
      payload: Schemas.UpdateFunctionCodeRequest.mapFields(
        FxStruct.pick([
          "S3ObjectVersion",
          "DryRun",
          "ImageUri",
          "RevisionId",
          "SourceKMSKeyArn",
          "ZipFile",
          "S3Bucket",
          "S3Key",
          "S3ObjectStorageMode",
          "PublishTo",
          "Publish",
          "Architectures",
        ]),
      ),
    },
    input: Schemas.UpdateFunctionCodeRequest,
    output: Schemas.UpdateFunctionCodeResponseContent,
    errors: [
      lambdaErrorCodeSigningConfigNotFoundException,
      lambdaErrorCodeStorageExceededException,
      lambdaErrorCodeVerificationFailedException,
      lambdaErrorInvalidCodeSignatureException,
      lambdaErrorInvalidParameterValueException,
      lambdaErrorPreconditionFailedException,
      lambdaErrorResourceConflictException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const updateFunctionConfigurationOperation = () =>
  ({
    name: "UpdateFunctionConfiguration",
    method: "PUT",
    path: "/2015-03-31/functions/:FunctionName/configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.UpdateFunctionConfigurationRequest.mapFields(
        FxStruct.pick(["FunctionName"]),
      ),
      payload: Schemas.UpdateFunctionConfigurationRequest.mapFields(
        FxStruct.pick([
          "ImageConfig",
          "MemorySize",
          "KMSKeyArn",
          "Description",
          "VpcConfig",
          "TracingConfig",
          "Timeout",
          "DeadLetterConfig",
          "CapacityProviderConfig",
          "DurableConfig",
          "Handler",
          "SnapStart",
          "RevisionId",
          "Role",
          "FileSystemConfigs",
          "Runtime",
          "LoggingConfig",
          "Environment",
          "EphemeralStorage",
          "Layers",
        ]),
      ),
    },
    input: Schemas.UpdateFunctionConfigurationRequest,
    output: Schemas.UpdateFunctionConfigurationResponseContent,
    errors: [
      lambdaErrorCodeSigningConfigNotFoundException,
      lambdaErrorCodeVerificationFailedException,
      lambdaErrorInvalidCodeSignatureException,
      lambdaErrorInvalidParameterValueException,
      lambdaErrorPreconditionFailedException,
      lambdaErrorResourceConflictException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const updateFunctionEventInvokeConfigOperation = () =>
  ({
    name: "UpdateFunctionEventInvokeConfig",
    method: "POST",
    path: "/2019-09-25/functions/:FunctionName/event-invoke-config",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.UpdateFunctionEventInvokeConfigRequest.mapFields(
        FxStruct.pick(["FunctionName"]),
      ),
      query: Schemas.UpdateFunctionEventInvokeConfigRequest.mapFields(
        FxStruct.pick(["Qualifier"]),
      ),
      payload: Schemas.UpdateFunctionEventInvokeConfigRequest.mapFields(
        FxStruct.pick([
          "MaximumRetryAttempts",
          "DestinationConfig",
          "MaximumEventAgeInSeconds",
        ]),
      ),
    },
    input: Schemas.UpdateFunctionEventInvokeConfigRequest,
    output: Schemas.UpdateFunctionEventInvokeConfigResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceConflictException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const updateFunctionUrlConfigOperation = () =>
  ({
    name: "UpdateFunctionUrlConfig",
    method: "PUT",
    path: "/2021-10-31/functions/:FunctionName/url",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.UpdateFunctionUrlConfigRequest.mapFields(
        FxStruct.pick(["FunctionName"]),
      ),
      query: Schemas.UpdateFunctionUrlConfigRequest.mapFields(
        FxStruct.pick(["Qualifier"]),
      ),
      payload: Schemas.UpdateFunctionUrlConfigRequest.mapFields(
        FxStruct.pick(["InvokeMode", "AuthType", "Cors"]),
      ),
    },
    input: Schemas.UpdateFunctionUrlConfigRequest,
    output: Schemas.UpdateFunctionUrlConfigResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceConflictException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

/** Adds permissions to the resource-based policy of a version of an Lambda layer. Use this action to grant layer usage permission to other accounts. You can grant permission to a single account, all accounts in an organization, or all Amazon Web Services accounts. */
export const makeAddLayerVersionPermission = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(addLayerVersionPermissionOperation()),
  );

/** Grants a principal permission to use a function. You can apply the policy at the function level, or specify a qualifier to restrict access to a single version or alias. If you use a qualifier, the invoker must use the full Amazon Resource Name (ARN) of that version or alias to invoke the function. Note: Lambda does not support adding policies to version $LATEST. */
export const makeAddPermission = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(addPermissionOperation()),
  );

/** Saves the progress of a durable function execution during runtime. This API is used by the Lambda durable functions SDK to checkpoint completed steps and schedule asynchronous operations. You typically don't need to call this API directly as the SDK handles checkpointing automatically. */
export const makeCheckpointDurableExecution = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(checkpointDurableExecutionOperation()),
  );

/** Creates an alias for a Lambda Event Function version. Use aliases to provide clients with a function identifier that you can update to invoke a different version. */
export const makeCreateAlias = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(createAliasOperation()),
  );

/** Creates a capacity provider that manages compute resources for Lambda Event Functions */
export const makeCreateCapacityProvider = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(createCapacityProviderOperation()),
  );

/** Creates a code signing configuration. A code signing configuration defines a list of allowed signing profiles and defines the code-signing validation policy (action to be taken if deployment validation checks fail). */
export const makeCreateCodeSigningConfig = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(createCodeSigningConfigOperation()),
  );

/** Creates a mapping between an event source and an Lambda Event Function. Lambda reads items from the event source and invokes the function. */
export const makeCreateEventSourceMapping = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(createEventSourceMappingOperation()),
  );

/** Creates a Lambda Event Function. To create a function, you need a deployment package and an execution role. The deployment package is a .zip file archive or container image that contains your function code. The execution role grants the function permission to use Amazon Web Services services, such as Amazon CloudWatch Logs for log streaming and X-Ray for request tracing. */
export const makeCreateFunction = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(createFunctionOperation()),
  );

/** Creates a Lambda function URL with the specified configuration parameters. A function URL is a dedicated HTTP(S) endpoint that you can use to invoke your function. */
export const makeCreateFunctionUrlConfig = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(createFunctionUrlConfigOperation()),
  );

/** Deletes a Lambda Event Function alias. Success means AWS accepted the request. */
export const makeDeleteAlias = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(deleteAliasOperation()),
  );

/** Deletes a capacity provider. You cannot delete a capacity provider that is currently being used by Lambda functions. */
export const makeDeleteCapacityProvider = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(deleteCapacityProviderOperation()),
  );

/** Deletes the code signing configuration. You can delete the code signing configuration only if no function is using it. Success means AWS accepted the request. */
export const makeDeleteCodeSigningConfig = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(deleteCodeSigningConfigOperation()),
  );

/** Deletes an event source mapping. You can get the identifier of a mapping from the output of ListEventSourceMappings. */
export const makeDeleteEventSourceMapping = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(deleteEventSourceMappingOperation()),
  );

/** Deletes a Lambda Event Function. To delete a specific function version, use the Qualifier parameter. Otherwise, all versions and aliases are deleted. This doesn't require the user to have explicit permissions for DeleteAlias. */
export const makeDeleteFunction = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(deleteFunctionOperation()),
  );

/** Removes the code signing configuration from the function. Success means AWS accepted the request. */
export const makeDeleteFunctionCodeSigningConfig = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(
      deleteFunctionCodeSigningConfigOperation(),
    ),
  );

/** Removes a concurrent execution limit from a Lambda Event Function. Success means AWS accepted the request. */
export const makeDeleteFunctionConcurrency = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(deleteFunctionConcurrencyOperation()),
  );

/** Deletes the configuration for asynchronous invocation for a function, version, or alias. Success means AWS accepted the request. */
export const makeDeleteFunctionEventInvokeConfig = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(
      deleteFunctionEventInvokeConfigOperation(),
    ),
  );

/** Deletes a Lambda function URL. When you delete a function URL, you can't recover it. Creating a new function URL results in a different URL address. Success means AWS accepted the request. */
export const makeDeleteFunctionUrlConfig = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(deleteFunctionUrlConfigOperation()),
  );

/** Deletes a version of an Lambda layer. Deleted versions can no longer be viewed or added to functions. To avoid breaking functions, a copy of the version remains in Lambda until no functions refer to it. Success means AWS accepted the request. */
export const makeDeleteLayerVersion = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(deleteLayerVersionOperation()),
  );

/** Deletes the provisioned concurrency configuration for a function. Success means AWS accepted the request. */
export const makeDeleteProvisionedConcurrencyConfig = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(
      deleteProvisionedConcurrencyConfigOperation(),
    ),
  );

/** Deletes a resource-based policy from a Lambda resource. Success means AWS accepted the request. */
export const makeDeleteResourcePolicy = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(deleteResourcePolicyOperation()),
  );

/** Retrieves details about your account's limits and usage in an Amazon Web Services Region. */
export const makeGetAccountSettings = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(getAccountSettingsOperation()),
  );

/** Returns details about a Lambda Event Function alias. */
export const makeGetAlias = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(getAliasOperation()),
  );

/** Retrieves information about a specific capacity provider, including its configuration, state, and associated resources. */
export const makeGetCapacityProvider = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(getCapacityProviderOperation()),
  );

/** Returns information about the specified code signing configuration. */
export const makeGetCodeSigningConfig = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(getCodeSigningConfigOperation()),
  );

/** Retrieves detailed information about a specific durable execution, including its current status, input payload, result or error information, and execution metadata such as start time and usage statistics. */
export const makeGetDurableExecution = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(getDurableExecutionOperation()),
  );

/** Retrieves the execution history for a durable execution, showing all the steps, callbacks, and events that occurred during the execution. This provides a detailed audit trail of the execution's progress over time. This call returns one page. Use getDurableExecutionHistoryPages to read subsequent pages. */
export const makeGetDurableExecutionHistory = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(getDurableExecutionHistoryOperation()),
  );

/** Retrieves the current execution state required for the replay process during durable function execution. This API is used by the Lambda durable functions SDK to get state information needed for replay. You typically don't need to call this API directly as the SDK handles state management automatically. This call returns one page. Use getDurableExecutionStatePages to read subsequent pages. */
export const makeGetDurableExecutionState = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(getDurableExecutionStateOperation()),
  );

/** Returns details about an event source mapping. You can get the identifier of a mapping from the output of ListEventSourceMappings. */
export const makeGetEventSourceMapping = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(getEventSourceMappingOperation()),
  );

/** Returns information about a Lambda Event Function or function version, with a link to download the deployment package that's valid for 10 minutes. If you specify a function version, only details that are specific to that version are returned. */
export const makeGetFunction = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(getFunctionOperation()),
  );

/** Returns the code signing configuration for the specified function. */
export const makeGetFunctionCodeSigningConfig = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(getFunctionCodeSigningConfigOperation()),
  );

/** Returns details about the reserved concurrency configuration for a function. To set a concurrency limit for a function, use PutFunctionConcurrency. */
export const makeGetFunctionConcurrency = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(getFunctionConcurrencyOperation()),
  );

/** Returns the version-specific settings of a Lambda Event Function or version. The output includes only options that can vary between versions of a function. To modify these settings, use UpdateFunctionConfiguration. */
export const makeGetFunctionConfiguration = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(getFunctionConfigurationOperation()),
  );

/** Retrieves the configuration for asynchronous invocation for a function, version, or alias. */
export const makeGetFunctionEventInvokeConfig = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(getFunctionEventInvokeConfigOperation()),
  );

/** Returns your function's recursive loop detection configuration. */
export const makeGetFunctionRecursionConfig = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(getFunctionRecursionConfigOperation()),
  );

/** Retrieves the scaling configuration for a Lambda Managed Instances function. */
export const makeGetFunctionScalingConfig = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(getFunctionScalingConfigOperation()),
  );

/** Returns details about a Lambda function URL. */
export const makeGetFunctionUrlConfig = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(getFunctionUrlConfigOperation()),
  );

/** Returns information about a version of an Lambda layer, with a link to download the layer archive that's valid for 10 minutes. */
export const makeGetLayerVersion = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(getLayerVersionOperation()),
  );

/** Returns information about a version of an Lambda layer, with a link to download the layer archive that's valid for 10 minutes. */
export const makeGetLayerVersionByArn = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(getLayerVersionByArnOperation()),
  );

/** Returns the permission policy for a version of an Lambda layer. For more information, see AddLayerVersionPermission. */
export const makeGetLayerVersionPolicy = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(getLayerVersionPolicyOperation()),
  );

/** Returns the resource-based IAM policy for a function, version, or alias. */
export const makeGetPolicy = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(getPolicyOperation()),
  );

/** Retrieves the provisioned concurrency configuration for a function's alias or version. */
export const makeGetProvisionedConcurrencyConfig = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(
      getProvisionedConcurrencyConfigOperation(),
    ),
  );

/** Retrieves the resource-based policy attached to a Lambda resource. */
export const makeGetResourcePolicy = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(getResourcePolicyOperation()),
  );

/** Retrieves the runtime management configuration for a function's version. If the runtime update mode is Manual, this includes the ARN of the runtime version and the runtime update mode. If the runtime update mode is Auto or Function update, this includes the runtime update mode and null is returned for the ARN. For more information, see Runtime updates. */
export const makeGetRuntimeManagementConfig = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(getRuntimeManagementConfigOperation()),
  );

/** Invokes a Lambda Event Function. You can invoke a function synchronously (and wait for the response), or asynchronously. By default, Lambda invokes your function synchronously (i.e. theInvocationType is RequestResponse). To invoke a function asynchronously, set InvocationType to Event. Lambda passes the ClientContext object to your function for synchronous invocations only. */
export const makeInvoke = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(invokeOperation()),
  );

/** For asynchronous function invocation, use Invoke. */
export const makeInvokeAsync = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(invokeAsyncOperation()),
  );

/** Configure your Lambda Event Functions to stream response payloads back to clients. For more information, see Configuring a Lambda function to stream responses. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
export const makeInvokeWithResponseStream = () =>
  FxEffect.map(AwsClient, (aws) =>
    FxFunction.flow(
      aws.bindEventStreamResponseOperation(lambdaService)(
        invokeWithResponseStreamOperation(),
        FxSchema.Union([
          FxSchema.Struct({
            eventType: FxSchema.Literal("InvokeComplete"),
            payload: awsJsonEventPayload(
              Schemas.InvokeWithResponseStreamCompleteEvent,
            ),
          }),
          FxSchema.Struct({
            eventType: FxSchema.Literal("PayloadChunk"),
            payload: awsHttpBlobBody("Payload"),
          }),
        ]).pipe(FxSchema.toTaggedUnion("eventType")),
        readAwsEventStream,
      ),
      FxEffect.map((response) =>
        FxStruct.assign(response.headers, {
          EventStream: response.body,
          StatusCode: response.status,
        }),
      ),
    ),
  );

/** Returns a list of aliases for a Lambda Event Function. This call returns one page. Use listAliasesPages to read subsequent pages. */
export const makeListAliases = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(listAliasesOperation()),
  );

/** Returns a list of capacity providers in your account. This call returns one page. Use listCapacityProvidersPages to read subsequent pages. */
export const makeListCapacityProviders = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(listCapacityProvidersOperation()),
  );

/** Returns a list of code signing configurations. A request returns up to 10,000 configurations per call. You can use the MaxItems parameter to return fewer configurations per call. This call returns one page. Use listCodeSigningConfigsPages to read subsequent pages. */
export const makeListCodeSigningConfigs = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(listCodeSigningConfigsOperation()),
  );

/** Returns a list of durable executions for a specified Lambda function. You can filter the results by execution name, status, and start time range. This API supports pagination for large result sets. This call returns one page. Use listDurableExecutionsByFunctionPages to read subsequent pages. */
export const makeListDurableExecutionsByFunction = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(
      listDurableExecutionsByFunctionOperation(),
    ),
  );

/** Lists event source mappings. Specify an EventSourceArn to show only event source mappings for a single event source. This call returns one page. Use listEventSourceMappingsPages to read subsequent pages. */
export const makeListEventSourceMappings = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(listEventSourceMappingsOperation()),
  );

/** Retrieves a list of configurations for asynchronous invocation for a Lambda Event Function. To retrieve more configurations, use the Marker parameter. This call returns one page. Use listFunctionEventInvokeConfigsPages to read subsequent pages. */
export const makeListFunctionEventInvokeConfigs = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(listFunctionEventInvokeConfigsOperation()),
  );

/** Returns a list of Lambda function URLs for the specified function. This call returns one page. Use listFunctionUrlConfigsPages to read subsequent pages. */
export const makeListFunctionUrlConfigs = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(listFunctionUrlConfigsOperation()),
  );

/** Returns a list of function versions that are configured to use a specific capacity provider. This call returns one page. Use listFunctionVersionsByCapacityProviderPages to read subsequent pages. */
export const makeListFunctionVersionsByCapacityProvider = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(
      listFunctionVersionsByCapacityProviderOperation(),
    ),
  );

/** Returns a list of Lambda Event Functions, with the version-specific configuration of each. Lambda returns up to 50 functions per call. This call returns one page. Use listFunctionsPages to read subsequent pages. */
export const makeListFunctions = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(listFunctionsOperation()),
  );

/** List the functions that use the specified code signing configuration. You can use this method prior to deleting a code signing configuration, to verify that no functions are using it. This call returns one page. Use listFunctionsByCodeSigningConfigPages to read subsequent pages. */
export const makeListFunctionsByCodeSigningConfig = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(
      listFunctionsByCodeSigningConfigOperation(),
    ),
  );

/** Lists the versions of an Lambda layer. Versions that have been deleted aren't listed. Specify a runtime identifier to list only versions that indicate that they're compatible with that runtime. Specify a compatible architecture to include only layer versions that are compatible with that architecture. This call returns one page. Use listLayerVersionsPages to read subsequent pages. */
export const makeListLayerVersions = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(listLayerVersionsOperation()),
  );

/** Lists Lambda layers and shows information about the latest version of each. Specify a runtime identifier to list only layers that indicate that they're compatible with that runtime. Specify a compatible architecture to include only layers that are compatible with that instruction set architecture. This call returns one page. Use listLayersPages to read subsequent pages. */
export const makeListLayers = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(listLayersOperation()),
  );

/** Retrieves a list of provisioned concurrency configurations for a function. This call returns one page. Use listProvisionedConcurrencyConfigsPages to read subsequent pages. */
export const makeListProvisionedConcurrencyConfigs = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(
      listProvisionedConcurrencyConfigsOperation(),
    ),
  );

/** Returns a function, event source mapping, or code signing configuration's tags. You can also view function tags with GetFunction. */
export const makeListTags = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(listTagsOperation()),
  );

/** Returns a list of versions of a Lambda Event Function, with the version-specific configuration of each. Lambda returns up to 50 versions per call. This call returns one page. Use listVersionsByFunctionPages to read subsequent pages. */
export const makeListVersionsByFunction = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(listVersionsByFunctionOperation()),
  );

/** Creates an Lambda layer from a ZIP archive. Each time you call PublishLayerVersion with the same layer name, a new version is created. */
export const makePublishLayerVersion = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(publishLayerVersionOperation()),
  );

/** Creates a version from the current code and configuration of a Lambda Event Function. Use versions to create a snapshot of your function code and configuration that doesn't change. */
export const makePublishVersion = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(publishVersionOperation()),
  );

/** Update the code signing configuration for the function. Changes to the code signing configuration take effect the next time a user tries to deploy a code package to the function. */
export const makePutFunctionCodeSigningConfig = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(putFunctionCodeSigningConfigOperation()),
  );

/** Sets the maximum number of simultaneous executions for a Lambda Event Function, and reserves capacity for that concurrency level. */
export const makePutFunctionConcurrency = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(putFunctionConcurrencyOperation()),
  );

/** Configures options for asynchronous invocation on a function, version, or alias. If a configuration already exists for a function, version, or alias, this operation overwrites it. If you exclude any settings, they are removed. To set one option without affecting existing settings for other options, use UpdateFunctionEventInvokeConfig. */
export const makePutFunctionEventInvokeConfig = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(putFunctionEventInvokeConfigOperation()),
  );

/** Sets the recursive loop detection configuration for a Lambda Event Function. */
export const makePutFunctionRecursionConfig = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(putFunctionRecursionConfigOperation()),
  );

/** Sets the scaling configuration for a Lambda Managed Instances function. The scaling configuration defines the minimum and maximum number of execution environments that can be provisioned for the function, allowing you to control scaling behavior and resource allocation. */
export const makePutFunctionScalingConfig = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(putFunctionScalingConfigOperation()),
  );

/** Adds a provisioned concurrency configuration to a function's alias or version. */
export const makePutProvisionedConcurrencyConfig = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(
      putProvisionedConcurrencyConfigOperation(),
    ),
  );

/** Adds a resource-based policy to a Lambda resource. Resource-based policies grant access to other Amazon Web Services accounts, organizations, or services. Resource-based policies apply to a single Lambda resource (for example, a function, function version, or function alias). */
export const makePutResourcePolicy = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(putResourcePolicyOperation()),
  );

/** Sets the runtime management configuration for a function's version. For more information, see Runtime updates. */
export const makePutRuntimeManagementConfig = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(putRuntimeManagementConfigOperation()),
  );

/** Removes a statement from the permissions policy for a version of an Lambda layer. For more information, see AddLayerVersionPermission. Success means AWS accepted the request. */
export const makeRemoveLayerVersionPermission = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(removeLayerVersionPermissionOperation()),
  );

/** Revokes function-use permission from an Amazon Web Services service or another Amazon Web Services account. You can get the ID of the statement from the output of GetPolicy. Success means AWS accepted the request. */
export const makeRemovePermission = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(removePermissionOperation()),
  );

/** Sends a failure response for a callback operation in a durable execution. Use this API when an external system cannot complete a callback operation successfully. Success means AWS accepted the request. */
export const makeSendDurableExecutionCallbackFailure = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(
      sendDurableExecutionCallbackFailureOperation(),
    ),
  );

/** Sends a heartbeat signal for a long-running callback operation to prevent timeout. Use this API to extend the callback timeout period while the external operation is still in progress. Success means AWS accepted the request. */
export const makeSendDurableExecutionCallbackHeartbeat = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(
      sendDurableExecutionCallbackHeartbeatOperation(),
    ),
  );

/** Sends a successful completion response for a callback operation in a durable execution. Use this API when an external system has successfully completed a callback operation. Success means AWS accepted the request. */
export const makeSendDurableExecutionCallbackSuccess = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(
      sendDurableExecutionCallbackSuccessOperation(),
    ),
  );

/** Stops a running durable execution. The execution transitions to STOPPED status and cannot be resumed. Any in-progress operations are terminated. */
export const makeStopDurableExecution = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(stopDurableExecutionOperation()),
  );

/** Adds tags to a function, event source mapping, or code signing configuration. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(tagResourceOperation()),
  );

/** Removes tags from a function, event source mapping, or code signing configuration. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(untagResourceOperation()),
  );

/** Updates the configuration of a Lambda Event Function alias. */
export const makeUpdateAlias = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(updateAliasOperation()),
  );

/** Updates the configuration of an existing capacity provider. */
export const makeUpdateCapacityProvider = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(updateCapacityProviderOperation()),
  );

/** Update the code signing configuration. Changes to the code signing configuration take effect the next time a user tries to deploy a code package to the function. */
export const makeUpdateCodeSigningConfig = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(updateCodeSigningConfigOperation()),
  );

/** Updates an event source mapping. You can change the function that Lambda invokes, or pause invocation and resume later from the same location. */
export const makeUpdateEventSourceMapping = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(updateEventSourceMappingOperation()),
  );

/** Updates a Lambda Event Function's code. If code signing is enabled for the function, the code package must be signed by a trusted publisher. For more information, see Configuring code signing for Lambda. */
export const makeUpdateFunctionCode = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(updateFunctionCodeOperation()),
  );

/** Modifies the version-specific settings of a Lambda Event Function. */
export const makeUpdateFunctionConfiguration = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(updateFunctionConfigurationOperation()),
  );

/** Updates the configuration for asynchronous invocation for a function, version, or alias. */
export const makeUpdateFunctionEventInvokeConfig = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(
      updateFunctionEventInvokeConfigOperation(),
    ),
  );

/** Updates the configuration for a function URL of a Lambda Event Function. */
export const makeUpdateFunctionUrlConfig = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(updateFunctionUrlConfigOperation()),
  );

/** The makeLambdaClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeLambdaClient = /* @__PURE__ */ FxEffect.map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(lambdaService);
    const bindEventStreamResponseOperation =
      aws.bindEventStreamResponseOperation(lambdaService);
    const bindOperationPages = aws.bindOperationPages(lambdaService);
    const getDurableExecutionHistoryOperationDefinition =
      getDurableExecutionHistoryOperation();
    const getDurableExecutionStateOperationDefinition =
      getDurableExecutionStateOperation();
    const listAliasesOperationDefinition = listAliasesOperation();
    const listCapacityProvidersOperationDefinition =
      listCapacityProvidersOperation();
    const listCodeSigningConfigsOperationDefinition =
      listCodeSigningConfigsOperation();
    const listDurableExecutionsByFunctionOperationDefinition =
      listDurableExecutionsByFunctionOperation();
    const listEventSourceMappingsOperationDefinition =
      listEventSourceMappingsOperation();
    const listFunctionEventInvokeConfigsOperationDefinition =
      listFunctionEventInvokeConfigsOperation();
    const listFunctionUrlConfigsOperationDefinition =
      listFunctionUrlConfigsOperation();
    const listFunctionVersionsByCapacityProviderOperationDefinition =
      listFunctionVersionsByCapacityProviderOperation();
    const listFunctionsOperationDefinition = listFunctionsOperation();
    const listFunctionsByCodeSigningConfigOperationDefinition =
      listFunctionsByCodeSigningConfigOperation();
    const listLayerVersionsOperationDefinition = listLayerVersionsOperation();
    const listLayersOperationDefinition = listLayersOperation();
    const listProvisionedConcurrencyConfigsOperationDefinition =
      listProvisionedConcurrencyConfigsOperation();
    const listVersionsByFunctionOperationDefinition =
      listVersionsByFunctionOperation();
    return {
      /** Adds permissions to the resource-based policy of a version of an Lambda layer. Use this action to grant layer usage permission to other accounts. You can grant permission to a single account, all accounts in an organization, or all Amazon Web Services accounts. */
      addLayerVersionPermission: bindOperation(
        addLayerVersionPermissionOperation(),
      ),
      /** Grants a principal permission to use a function. You can apply the policy at the function level, or specify a qualifier to restrict access to a single version or alias. If you use a qualifier, the invoker must use the full Amazon Resource Name (ARN) of that version or alias to invoke the function. Note: Lambda does not support adding policies to version $LATEST. */
      addPermission: bindOperation(addPermissionOperation()),
      /** Saves the progress of a durable function execution during runtime. This API is used by the Lambda durable functions SDK to checkpoint completed steps and schedule asynchronous operations. You typically don't need to call this API directly as the SDK handles checkpointing automatically. */
      checkpointDurableExecution: bindOperation(
        checkpointDurableExecutionOperation(),
      ),
      /** Creates an alias for a Lambda Event Function version. Use aliases to provide clients with a function identifier that you can update to invoke a different version. */
      createAlias: bindOperation(createAliasOperation()),
      /** Creates a capacity provider that manages compute resources for Lambda Event Functions */
      createCapacityProvider: bindOperation(createCapacityProviderOperation()),
      /** Creates a code signing configuration. A code signing configuration defines a list of allowed signing profiles and defines the code-signing validation policy (action to be taken if deployment validation checks fail). */
      createCodeSigningConfig: bindOperation(
        createCodeSigningConfigOperation(),
      ),
      /** Creates a mapping between an event source and an Lambda Event Function. Lambda reads items from the event source and invokes the function. */
      createEventSourceMapping: bindOperation(
        createEventSourceMappingOperation(),
      ),
      /** Creates a Lambda Event Function. To create a function, you need a deployment package and an execution role. The deployment package is a .zip file archive or container image that contains your function code. The execution role grants the function permission to use Amazon Web Services services, such as Amazon CloudWatch Logs for log streaming and X-Ray for request tracing. */
      createFunction: bindOperation(createFunctionOperation()),
      /** Creates a Lambda function URL with the specified configuration parameters. A function URL is a dedicated HTTP(S) endpoint that you can use to invoke your function. */
      createFunctionUrlConfig: bindOperation(
        createFunctionUrlConfigOperation(),
      ),
      /** Deletes a Lambda Event Function alias. Success means AWS accepted the request. */
      deleteAlias: bindOperation(deleteAliasOperation()),
      /** Deletes a capacity provider. You cannot delete a capacity provider that is currently being used by Lambda functions. */
      deleteCapacityProvider: bindOperation(deleteCapacityProviderOperation()),
      /** Deletes the code signing configuration. You can delete the code signing configuration only if no function is using it. Success means AWS accepted the request. */
      deleteCodeSigningConfig: bindOperation(
        deleteCodeSigningConfigOperation(),
      ),
      /** Deletes an event source mapping. You can get the identifier of a mapping from the output of ListEventSourceMappings. */
      deleteEventSourceMapping: bindOperation(
        deleteEventSourceMappingOperation(),
      ),
      /** Deletes a Lambda Event Function. To delete a specific function version, use the Qualifier parameter. Otherwise, all versions and aliases are deleted. This doesn't require the user to have explicit permissions for DeleteAlias. */
      deleteFunction: bindOperation(deleteFunctionOperation()),
      /** Removes the code signing configuration from the function. Success means AWS accepted the request. */
      deleteFunctionCodeSigningConfig: bindOperation(
        deleteFunctionCodeSigningConfigOperation(),
      ),
      /** Removes a concurrent execution limit from a Lambda Event Function. Success means AWS accepted the request. */
      deleteFunctionConcurrency: bindOperation(
        deleteFunctionConcurrencyOperation(),
      ),
      /** Deletes the configuration for asynchronous invocation for a function, version, or alias. Success means AWS accepted the request. */
      deleteFunctionEventInvokeConfig: bindOperation(
        deleteFunctionEventInvokeConfigOperation(),
      ),
      /** Deletes a Lambda function URL. When you delete a function URL, you can't recover it. Creating a new function URL results in a different URL address. Success means AWS accepted the request. */
      deleteFunctionUrlConfig: bindOperation(
        deleteFunctionUrlConfigOperation(),
      ),
      /** Deletes a version of an Lambda layer. Deleted versions can no longer be viewed or added to functions. To avoid breaking functions, a copy of the version remains in Lambda until no functions refer to it. Success means AWS accepted the request. */
      deleteLayerVersion: bindOperation(deleteLayerVersionOperation()),
      /** Deletes the provisioned concurrency configuration for a function. Success means AWS accepted the request. */
      deleteProvisionedConcurrencyConfig: bindOperation(
        deleteProvisionedConcurrencyConfigOperation(),
      ),
      /** Deletes a resource-based policy from a Lambda resource. Success means AWS accepted the request. */
      deleteResourcePolicy: bindOperation(deleteResourcePolicyOperation()),
      /** Retrieves details about your account's limits and usage in an Amazon Web Services Region. */
      getAccountSettings: bindOperation(getAccountSettingsOperation()),
      /** Returns details about a Lambda Event Function alias. */
      getAlias: bindOperation(getAliasOperation()),
      /** Retrieves information about a specific capacity provider, including its configuration, state, and associated resources. */
      getCapacityProvider: bindOperation(getCapacityProviderOperation()),
      /** Returns information about the specified code signing configuration. */
      getCodeSigningConfig: bindOperation(getCodeSigningConfigOperation()),
      /** Retrieves detailed information about a specific durable execution, including its current status, input payload, result or error information, and execution metadata such as start time and usage statistics. */
      getDurableExecution: bindOperation(getDurableExecutionOperation()),
      /** Retrieves the execution history for a durable execution, showing all the steps, callbacks, and events that occurred during the execution. This provides a detailed audit trail of the execution's progress over time. This call returns one page. Use getDurableExecutionHistoryPages to read subsequent pages. */
      getDurableExecutionHistory: bindOperation(
        getDurableExecutionHistoryOperationDefinition,
      ),
      /** Retrieves the current execution state required for the replay process during durable function execution. This API is used by the Lambda durable functions SDK to get state information needed for replay. You typically don't need to call this API directly as the SDK handles state management automatically. This call returns one page. Use getDurableExecutionStatePages to read subsequent pages. */
      getDurableExecutionState: bindOperation(
        getDurableExecutionStateOperationDefinition,
      ),
      /** Returns details about an event source mapping. You can get the identifier of a mapping from the output of ListEventSourceMappings. */
      getEventSourceMapping: bindOperation(getEventSourceMappingOperation()),
      /** Returns information about a Lambda Event Function or function version, with a link to download the deployment package that's valid for 10 minutes. If you specify a function version, only details that are specific to that version are returned. */
      getFunction: bindOperation(getFunctionOperation()),
      /** Returns the code signing configuration for the specified function. */
      getFunctionCodeSigningConfig: bindOperation(
        getFunctionCodeSigningConfigOperation(),
      ),
      /** Returns details about the reserved concurrency configuration for a function. To set a concurrency limit for a function, use PutFunctionConcurrency. */
      getFunctionConcurrency: bindOperation(getFunctionConcurrencyOperation()),
      /** Returns the version-specific settings of a Lambda Event Function or version. The output includes only options that can vary between versions of a function. To modify these settings, use UpdateFunctionConfiguration. */
      getFunctionConfiguration: bindOperation(
        getFunctionConfigurationOperation(),
      ),
      /** Retrieves the configuration for asynchronous invocation for a function, version, or alias. */
      getFunctionEventInvokeConfig: bindOperation(
        getFunctionEventInvokeConfigOperation(),
      ),
      /** Returns your function's recursive loop detection configuration. */
      getFunctionRecursionConfig: bindOperation(
        getFunctionRecursionConfigOperation(),
      ),
      /** Retrieves the scaling configuration for a Lambda Managed Instances function. */
      getFunctionScalingConfig: bindOperation(
        getFunctionScalingConfigOperation(),
      ),
      /** Returns details about a Lambda function URL. */
      getFunctionUrlConfig: bindOperation(getFunctionUrlConfigOperation()),
      /** Returns information about a version of an Lambda layer, with a link to download the layer archive that's valid for 10 minutes. */
      getLayerVersion: bindOperation(getLayerVersionOperation()),
      /** Returns information about a version of an Lambda layer, with a link to download the layer archive that's valid for 10 minutes. */
      getLayerVersionByArn: bindOperation(getLayerVersionByArnOperation()),
      /** Returns the permission policy for a version of an Lambda layer. For more information, see AddLayerVersionPermission. */
      getLayerVersionPolicy: bindOperation(getLayerVersionPolicyOperation()),
      /** Returns the resource-based IAM policy for a function, version, or alias. */
      getPolicy: bindOperation(getPolicyOperation()),
      /** Retrieves the provisioned concurrency configuration for a function's alias or version. */
      getProvisionedConcurrencyConfig: bindOperation(
        getProvisionedConcurrencyConfigOperation(),
      ),
      /** Retrieves the resource-based policy attached to a Lambda resource. */
      getResourcePolicy: bindOperation(getResourcePolicyOperation()),
      /** Retrieves the runtime management configuration for a function's version. If the runtime update mode is Manual, this includes the ARN of the runtime version and the runtime update mode. If the runtime update mode is Auto or Function update, this includes the runtime update mode and null is returned for the ARN. For more information, see Runtime updates. */
      getRuntimeManagementConfig: bindOperation(
        getRuntimeManagementConfigOperation(),
      ),
      /** Invokes a Lambda Event Function. You can invoke a function synchronously (and wait for the response), or asynchronously. By default, Lambda invokes your function synchronously (i.e. theInvocationType is RequestResponse). To invoke a function asynchronously, set InvocationType to Event. Lambda passes the ClientContext object to your function for synchronous invocations only. */
      invoke: bindOperation(invokeOperation()),
      /** For asynchronous function invocation, use Invoke. */
      invokeAsync: bindOperation(invokeAsyncOperation()),
      /** Configure your Lambda Event Functions to stream response payloads back to clients. For more information, see Configuring a Lambda function to stream responses. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
      invokeWithResponseStream: FxFunction.flow(
        bindEventStreamResponseOperation(
          invokeWithResponseStreamOperation(),
          FxSchema.Union([
            FxSchema.Struct({
              eventType: FxSchema.Literal("InvokeComplete"),
              payload: awsJsonEventPayload(
                Schemas.InvokeWithResponseStreamCompleteEvent,
              ),
            }),
            FxSchema.Struct({
              eventType: FxSchema.Literal("PayloadChunk"),
              payload: awsHttpBlobBody("Payload"),
            }),
          ]).pipe(FxSchema.toTaggedUnion("eventType")),
          readAwsEventStream,
        ),
        FxEffect.map((response) =>
          FxStruct.assign(response.headers, {
            EventStream: response.body,
            StatusCode: response.status,
          }),
        ),
      ),
      /** Returns a list of aliases for a Lambda Event Function. This call returns one page. Use listAliasesPages to read subsequent pages. */
      listAliases: bindOperation(listAliasesOperationDefinition),
      /** Returns a list of capacity providers in your account. This call returns one page. Use listCapacityProvidersPages to read subsequent pages. */
      listCapacityProviders: bindOperation(
        listCapacityProvidersOperationDefinition,
      ),
      /** Returns a list of code signing configurations. A request returns up to 10,000 configurations per call. You can use the MaxItems parameter to return fewer configurations per call. This call returns one page. Use listCodeSigningConfigsPages to read subsequent pages. */
      listCodeSigningConfigs: bindOperation(
        listCodeSigningConfigsOperationDefinition,
      ),
      /** Returns a list of durable executions for a specified Lambda function. You can filter the results by execution name, status, and start time range. This API supports pagination for large result sets. This call returns one page. Use listDurableExecutionsByFunctionPages to read subsequent pages. */
      listDurableExecutionsByFunction: bindOperation(
        listDurableExecutionsByFunctionOperationDefinition,
      ),
      /** Lists event source mappings. Specify an EventSourceArn to show only event source mappings for a single event source. This call returns one page. Use listEventSourceMappingsPages to read subsequent pages. */
      listEventSourceMappings: bindOperation(
        listEventSourceMappingsOperationDefinition,
      ),
      /** Retrieves a list of configurations for asynchronous invocation for a Lambda Event Function. To retrieve more configurations, use the Marker parameter. This call returns one page. Use listFunctionEventInvokeConfigsPages to read subsequent pages. */
      listFunctionEventInvokeConfigs: bindOperation(
        listFunctionEventInvokeConfigsOperationDefinition,
      ),
      /** Returns a list of Lambda function URLs for the specified function. This call returns one page. Use listFunctionUrlConfigsPages to read subsequent pages. */
      listFunctionUrlConfigs: bindOperation(
        listFunctionUrlConfigsOperationDefinition,
      ),
      /** Returns a list of function versions that are configured to use a specific capacity provider. This call returns one page. Use listFunctionVersionsByCapacityProviderPages to read subsequent pages. */
      listFunctionVersionsByCapacityProvider: bindOperation(
        listFunctionVersionsByCapacityProviderOperationDefinition,
      ),
      /** Returns a list of Lambda Event Functions, with the version-specific configuration of each. Lambda returns up to 50 functions per call. This call returns one page. Use listFunctionsPages to read subsequent pages. */
      listFunctions: bindOperation(listFunctionsOperationDefinition),
      /** List the functions that use the specified code signing configuration. You can use this method prior to deleting a code signing configuration, to verify that no functions are using it. This call returns one page. Use listFunctionsByCodeSigningConfigPages to read subsequent pages. */
      listFunctionsByCodeSigningConfig: bindOperation(
        listFunctionsByCodeSigningConfigOperationDefinition,
      ),
      /** Lists the versions of an Lambda layer. Versions that have been deleted aren't listed. Specify a runtime identifier to list only versions that indicate that they're compatible with that runtime. Specify a compatible architecture to include only layer versions that are compatible with that architecture. This call returns one page. Use listLayerVersionsPages to read subsequent pages. */
      listLayerVersions: bindOperation(listLayerVersionsOperationDefinition),
      /** Lists Lambda layers and shows information about the latest version of each. Specify a runtime identifier to list only layers that indicate that they're compatible with that runtime. Specify a compatible architecture to include only layers that are compatible with that instruction set architecture. This call returns one page. Use listLayersPages to read subsequent pages. */
      listLayers: bindOperation(listLayersOperationDefinition),
      /** Retrieves a list of provisioned concurrency configurations for a function. This call returns one page. Use listProvisionedConcurrencyConfigsPages to read subsequent pages. */
      listProvisionedConcurrencyConfigs: bindOperation(
        listProvisionedConcurrencyConfigsOperationDefinition,
      ),
      /** Returns a function, event source mapping, or code signing configuration's tags. You can also view function tags with GetFunction. */
      listTags: bindOperation(listTagsOperation()),
      /** Returns a list of versions of a Lambda Event Function, with the version-specific configuration of each. Lambda returns up to 50 versions per call. This call returns one page. Use listVersionsByFunctionPages to read subsequent pages. */
      listVersionsByFunction: bindOperation(
        listVersionsByFunctionOperationDefinition,
      ),
      /** Creates an Lambda layer from a ZIP archive. Each time you call PublishLayerVersion with the same layer name, a new version is created. */
      publishLayerVersion: bindOperation(publishLayerVersionOperation()),
      /** Creates a version from the current code and configuration of a Lambda Event Function. Use versions to create a snapshot of your function code and configuration that doesn't change. */
      publishVersion: bindOperation(publishVersionOperation()),
      /** Update the code signing configuration for the function. Changes to the code signing configuration take effect the next time a user tries to deploy a code package to the function. */
      putFunctionCodeSigningConfig: bindOperation(
        putFunctionCodeSigningConfigOperation(),
      ),
      /** Sets the maximum number of simultaneous executions for a Lambda Event Function, and reserves capacity for that concurrency level. */
      putFunctionConcurrency: bindOperation(putFunctionConcurrencyOperation()),
      /** Configures options for asynchronous invocation on a function, version, or alias. If a configuration already exists for a function, version, or alias, this operation overwrites it. If you exclude any settings, they are removed. To set one option without affecting existing settings for other options, use UpdateFunctionEventInvokeConfig. */
      putFunctionEventInvokeConfig: bindOperation(
        putFunctionEventInvokeConfigOperation(),
      ),
      /** Sets the recursive loop detection configuration for a Lambda Event Function. */
      putFunctionRecursionConfig: bindOperation(
        putFunctionRecursionConfigOperation(),
      ),
      /** Sets the scaling configuration for a Lambda Managed Instances function. The scaling configuration defines the minimum and maximum number of execution environments that can be provisioned for the function, allowing you to control scaling behavior and resource allocation. */
      putFunctionScalingConfig: bindOperation(
        putFunctionScalingConfigOperation(),
      ),
      /** Adds a provisioned concurrency configuration to a function's alias or version. */
      putProvisionedConcurrencyConfig: bindOperation(
        putProvisionedConcurrencyConfigOperation(),
      ),
      /** Adds a resource-based policy to a Lambda resource. Resource-based policies grant access to other Amazon Web Services accounts, organizations, or services. Resource-based policies apply to a single Lambda resource (for example, a function, function version, or function alias). */
      putResourcePolicy: bindOperation(putResourcePolicyOperation()),
      /** Sets the runtime management configuration for a function's version. For more information, see Runtime updates. */
      putRuntimeManagementConfig: bindOperation(
        putRuntimeManagementConfigOperation(),
      ),
      /** Removes a statement from the permissions policy for a version of an Lambda layer. For more information, see AddLayerVersionPermission. Success means AWS accepted the request. */
      removeLayerVersionPermission: bindOperation(
        removeLayerVersionPermissionOperation(),
      ),
      /** Revokes function-use permission from an Amazon Web Services service or another Amazon Web Services account. You can get the ID of the statement from the output of GetPolicy. Success means AWS accepted the request. */
      removePermission: bindOperation(removePermissionOperation()),
      /** Sends a failure response for a callback operation in a durable execution. Use this API when an external system cannot complete a callback operation successfully. Success means AWS accepted the request. */
      sendDurableExecutionCallbackFailure: bindOperation(
        sendDurableExecutionCallbackFailureOperation(),
      ),
      /** Sends a heartbeat signal for a long-running callback operation to prevent timeout. Use this API to extend the callback timeout period while the external operation is still in progress. Success means AWS accepted the request. */
      sendDurableExecutionCallbackHeartbeat: bindOperation(
        sendDurableExecutionCallbackHeartbeatOperation(),
      ),
      /** Sends a successful completion response for a callback operation in a durable execution. Use this API when an external system has successfully completed a callback operation. Success means AWS accepted the request. */
      sendDurableExecutionCallbackSuccess: bindOperation(
        sendDurableExecutionCallbackSuccessOperation(),
      ),
      /** Stops a running durable execution. The execution transitions to STOPPED status and cannot be resumed. Any in-progress operations are terminated. */
      stopDurableExecution: bindOperation(stopDurableExecutionOperation()),
      /** Adds tags to a function, event source mapping, or code signing configuration. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes tags from a function, event source mapping, or code signing configuration. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the configuration of a Lambda Event Function alias. */
      updateAlias: bindOperation(updateAliasOperation()),
      /** Updates the configuration of an existing capacity provider. */
      updateCapacityProvider: bindOperation(updateCapacityProviderOperation()),
      /** Update the code signing configuration. Changes to the code signing configuration take effect the next time a user tries to deploy a code package to the function. */
      updateCodeSigningConfig: bindOperation(
        updateCodeSigningConfigOperation(),
      ),
      /** Updates an event source mapping. You can change the function that Lambda invokes, or pause invocation and resume later from the same location. */
      updateEventSourceMapping: bindOperation(
        updateEventSourceMappingOperation(),
      ),
      /** Updates a Lambda Event Function's code. If code signing is enabled for the function, the code package must be signed by a trusted publisher. For more information, see Configuring code signing for Lambda. */
      updateFunctionCode: bindOperation(updateFunctionCodeOperation()),
      /** Modifies the version-specific settings of a Lambda Event Function. */
      updateFunctionConfiguration: bindOperation(
        updateFunctionConfigurationOperation(),
      ),
      /** Updates the configuration for asynchronous invocation for a function, version, or alias. */
      updateFunctionEventInvokeConfig: bindOperation(
        updateFunctionEventInvokeConfigOperation(),
      ),
      /** Updates the configuration for a function URL of a Lambda Event Function. */
      updateFunctionUrlConfig: bindOperation(
        updateFunctionUrlConfigOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getDurableExecutionHistoryPages: bindOperationPages(
        getDurableExecutionHistoryOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getDurableExecutionStatePages: bindOperationPages(
        getDurableExecutionStateOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAliasesPages: bindOperationPages(listAliasesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCapacityProvidersPages: bindOperationPages(
        listCapacityProvidersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCodeSigningConfigsPages: bindOperationPages(
        listCodeSigningConfigsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDurableExecutionsByFunctionPages: bindOperationPages(
        listDurableExecutionsByFunctionOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEventSourceMappingsPages: bindOperationPages(
        listEventSourceMappingsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFunctionEventInvokeConfigsPages: bindOperationPages(
        listFunctionEventInvokeConfigsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFunctionUrlConfigsPages: bindOperationPages(
        listFunctionUrlConfigsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFunctionVersionsByCapacityProviderPages: bindOperationPages(
        listFunctionVersionsByCapacityProviderOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFunctionsPages: bindOperationPages(listFunctionsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFunctionsByCodeSigningConfigPages: bindOperationPages(
        listFunctionsByCodeSigningConfigOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listLayerVersionsPages: bindOperationPages(
        listLayerVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listLayersPages: bindOperationPages(listLayersOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listProvisionedConcurrencyConfigsPages: bindOperationPages(
        listProvisionedConcurrencyConfigsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listVersionsByFunctionPages: bindOperationPages(
        listVersionsByFunctionOperationDefinition,
      ),
    };
  },
);
