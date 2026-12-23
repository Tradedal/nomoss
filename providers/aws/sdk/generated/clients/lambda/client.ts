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
import { map } from "effect/Effect";
import { flow } from "effect/Function";
import {
  asText,
  Empty,
  encodeToWithHeaders,
  StreamUint8Array,
  WithHeaders,
} from "effect/http-api/HttpApiSchema";
import {
  encodeKeys,
  encodeTo,
  Uint8Array as FxSchema_Uint8Array,
  Literal,
  Struct,
  toCodecStringTree,
  toTaggedUnion,
  Union,
} from "effect/Schema";
import { forbidden, transform } from "effect/SchemaGetter";
import { assign, pick, renameKeys } from "effect/Struct";
import {
  AddLayerVersionPermissionRequest,
  AddLayerVersionPermissionResponseContent,
  AddPermissionRequest,
  AddPermissionResponseContent,
  AliasLimitExceededException,
  CallbackTimeoutException,
  CancelDurableExecutionJobRequest,
  CancelDurableExecutionJobResponseContent,
  CapacityProviderLimitExceededException,
  CheckpointDurableExecutionRequest,
  CheckpointDurableExecutionResponseContent,
  CodeArtifactUserDeletedException,
  CodeArtifactUserFailedException,
  CodeArtifactUserPendingException,
  CodeSigningConfigNotFoundException,
  CodeStorageExceededException,
  CodeVerificationFailedException,
  CreateAliasRequest,
  CreateAliasResponseContent,
  CreateCapacityProviderRequest,
  CreateCapacityProviderResponseContent,
  CreateCodeSigningConfigRequest,
  CreateCodeSigningConfigResponseContent,
  CreateEventSourceMappingRequest,
  CreateEventSourceMappingResponseContent,
  CreateFunctionRequest,
  CreateFunctionResponseContent,
  CreateFunctionUrlConfigRequest,
  CreateFunctionUrlConfigResponseContent,
  CreateLayerRequest,
  CreateLayerResponseContent,
  DeleteAliasRequest,
  DeleteCapacityProviderRequest,
  DeleteCapacityProviderResponseContent,
  DeleteCodeSigningConfigRequest,
  DeleteDurableExecutionRequest,
  DeleteDurableExecutionResponseContent,
  DeleteEventSourceMappingRequest,
  DeleteEventSourceMappingResponseContent,
  DeleteFunctionCodeSigningConfigRequest,
  DeleteFunctionConcurrencyRequest,
  DeleteFunctionEventInvokeConfigRequest,
  DeleteFunctionRequest,
  DeleteFunctionResponse,
  DeleteFunctionUrlConfigRequest,
  DeleteLayerRequest,
  DeleteLayerResponseContent,
  DeleteLayerVersionRequest,
  DeleteProvisionedConcurrencyConfigRequest,
  DeleteResourcePolicyRequest,
  DurableExecutionAlreadyStartedException,
  EC2AccessDeniedException,
  EC2ThrottledException,
  EC2UnexpectedException,
  EFSIOException,
  EFSMountConnectivityException,
  EFSMountFailureException,
  EFSMountTimeoutException,
  ENILimitReachedException,
  ENINotReadyException,
  FunctionVersionsPerCapacityProviderLimitExceededException,
  GetAccountSettingsRequest,
  GetAccountSettingsResponseContent,
  GetAliasRequest,
  GetAliasResponseContent,
  GetCapacityProviderRequest,
  GetCapacityProviderResponseContent,
  GetCodeSigningConfigRequest,
  GetCodeSigningConfigResponseContent,
  GetDurableExecutionHistoryRequest,
  GetDurableExecutionHistoryResponseContent,
  GetDurableExecutionJobRequest,
  GetDurableExecutionJobResponseContent,
  GetDurableExecutionRequest,
  GetDurableExecutionResponseContent,
  GetDurableExecutionStateRequest,
  GetDurableExecutionStateResponseContent,
  GetEventSourceMappingRequest,
  GetEventSourceMappingResponseContent,
  GetFunctionCodeSigningConfigRequest,
  GetFunctionCodeSigningConfigResponseContent,
  GetFunctionConcurrencyRequest,
  GetFunctionConcurrencyResponseContent,
  GetFunctionConfigurationRequest,
  GetFunctionConfigurationResponseContent,
  GetFunctionEventInvokeConfigRequest,
  GetFunctionEventInvokeConfigResponseContent,
  GetFunctionRecursionConfigRequest,
  GetFunctionRecursionConfigResponseContent,
  GetFunctionRequest,
  GetFunctionResponseContent,
  GetFunctionScalingConfigRequest,
  GetFunctionScalingConfigResponseContent,
  GetFunctionUrlConfigRequest,
  GetFunctionUrlConfigResponseContent,
  GetLayerRequest,
  GetLayerResponseContent,
  GetLayerVersionByArnRequest,
  GetLayerVersionByArnResponseContent,
  GetLayerVersionPolicyRequest,
  GetLayerVersionPolicyResponseContent,
  GetLayerVersionRequest,
  GetLayerVersionResponseContent,
  GetPolicyRequest,
  GetPolicyResponseContent,
  GetProvisionedConcurrencyConfigRequest,
  GetProvisionedConcurrencyConfigResponseContent,
  GetResourcePolicyRequest,
  GetResourcePolicyResponseContent,
  GetRuntimeManagementConfigRequest,
  GetRuntimeManagementConfigResponseContent,
  InvalidCodeSignatureException,
  InvalidParameterValueException,
  InvalidRequestContentException,
  InvalidRuntimeException,
  InvalidSecurityGroupIDException,
  InvalidSubnetIDException,
  InvalidZipFileException,
  InvocationRequest,
  InvocationResponse,
  InvokeAsyncRequest,
  InvokeAsyncResponse,
  InvokeWithResponseStreamCompleteEvent,
  InvokeWithResponseStreamRequest,
  InvokeWithResponseStreamResponse,
  KMSAccessDeniedException,
  KMSDisabledException,
  KMSInvalidStateException,
  KMSNotFoundException,
  ListAliasesRequest,
  ListAliasesResponseContent,
  ListCapacityProvidersRequest,
  ListCapacityProvidersResponseContent,
  ListCodeSigningConfigsRequest,
  ListCodeSigningConfigsResponseContent,
  ListDurableExecutionJobsRequest,
  ListDurableExecutionJobsResponseContent,
  ListDurableExecutionsByFunctionRequest,
  ListDurableExecutionsByFunctionResponseContent,
  ListEventSourceMappingsRequest,
  ListEventSourceMappingsResponseContent,
  ListFunctionEventInvokeConfigsRequest,
  ListFunctionEventInvokeConfigsResponseContent,
  ListFunctionsByCodeSigningConfigRequest,
  ListFunctionsByCodeSigningConfigResponseContent,
  ListFunctionsRequest,
  ListFunctionsResponseContent,
  ListFunctionUrlConfigsRequest,
  ListFunctionUrlConfigsResponseContent,
  ListFunctionVersionsByCapacityProviderRequest,
  ListFunctionVersionsByCapacityProviderResponseContent,
  ListLayersRequest,
  ListLayersResponseContent,
  ListLayerVersionsRequest,
  ListLayerVersionsResponseContent,
  ListProvisionedConcurrencyConfigsRequest,
  ListProvisionedConcurrencyConfigsResponseContent,
  ListTagsRequest,
  ListTagsResponseContent,
  ListVersionsByFunctionRequest,
  ListVersionsByFunctionResponseContent,
  ModeNotSupportedException,
  NoPublishedVersionException,
  PauseDurableExecutionRequest,
  PolicyLengthExceededException,
  PreconditionFailedException,
  ProvisionedConcurrencyConfigNotFoundException,
  PublicPolicyException,
  PublishLayerVersionRequest,
  PublishLayerVersionResponseContent,
  PublishVersionRequest,
  PublishVersionResponseContent,
  PutFunctionCodeSigningConfigRequest,
  PutFunctionCodeSigningConfigResponseContent,
  PutFunctionConcurrencyRequest,
  PutFunctionConcurrencyResponseContent,
  PutFunctionEventInvokeConfigRequest,
  PutFunctionEventInvokeConfigResponseContent,
  PutFunctionRecursionConfigRequest,
  PutFunctionRecursionConfigResponseContent,
  PutFunctionScalingConfigRequest,
  PutFunctionScalingConfigResponseContent,
  PutProvisionedConcurrencyConfigRequest,
  PutProvisionedConcurrencyConfigResponseContent,
  PutResourcePolicyRequest,
  PutResourcePolicyResponseContent,
  PutRuntimeManagementConfigRequest,
  PutRuntimeManagementConfigResponseContent,
  RecursiveInvocationException,
  RemoveLayerVersionPermissionRequest,
  RemovePermissionRequest,
  RequestTooLargeException,
  ResourceConflictException,
  ResourceInUseException,
  ResourceNotFoundException,
  ResourceNotReadyException,
  ResumeDurableExecutionRequest,
  RuntimeAliasDeletedException,
  RuntimeVersionDeletedException,
  S3FilesMountConnectivityException,
  S3FilesMountFailureException,
  S3FilesMountTimeoutException,
  SendDurableExecutionCallbackFailureRequest,
  SendDurableExecutionCallbackHeartbeatRequest,
  SendDurableExecutionCallbackSuccessRequest,
  SerializedRequestEntityTooLargeException,
  ServiceException,
  ServiceQuotaExceededException,
  SnapStartException,
  SnapStartNotReadyException,
  SnapStartRegenerationFailureException,
  SnapStartTimeoutException,
  StopDurableExecutionRequest,
  StopDurableExecutionResponseContent,
  StopDurableExecutionsByFunctionRequest,
  StopDurableExecutionsByFunctionResponseContent,
  SubnetIPAddressLimitReachedException,
  TagResourceRequest,
  TooManyRequestsException,
  UnsupportedMediaTypeException,
  UntagResourceRequest,
  UpdateAliasRequest,
  UpdateAliasResponseContent,
  UpdateCapacityProviderRequest,
  UpdateCapacityProviderResponseContent,
  UpdateCodeSigningConfigRequest,
  UpdateCodeSigningConfigResponseContent,
  UpdateEventSourceMappingRequest,
  UpdateEventSourceMappingResponseContent,
  UpdateFunctionCodeRequest,
  UpdateFunctionCodeResponseContent,
  UpdateFunctionConfigurationRequest,
  UpdateFunctionConfigurationResponseContent,
  UpdateFunctionEventInvokeConfigRequest,
  UpdateFunctionEventInvokeConfigResponseContent,
  UpdateFunctionUrlConfigRequest,
  UpdateFunctionUrlConfigResponseContent,
  UpdateLayerRequest,
  UpdateLayerResponseContent,
} from "./schemas.js";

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
  schema: InvalidParameterValueException,
};

const lambdaErrorPolicyLengthExceededException = {
  name: "PolicyLengthExceededException",
  retryable: null,
  schema: PolicyLengthExceededException,
};

const lambdaErrorPreconditionFailedException = {
  name: "PreconditionFailedException",
  retryable: null,
  schema: PreconditionFailedException,
};

const lambdaErrorResourceConflictException = {
  name: "ResourceConflictException",
  retryable: null,
  schema: ResourceConflictException,
};

const lambdaErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const lambdaErrorServiceException = {
  name: "ServiceException",
  retryable: null,
  schema: ServiceException,
};

const lambdaErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: null,
  schema: TooManyRequestsException,
};

const lambdaErrorPublicPolicyException = {
  name: "PublicPolicyException",
  retryable: null,
  schema: PublicPolicyException,
};

const lambdaErrorKMSAccessDeniedException = {
  name: "KMSAccessDeniedException",
  retryable: null,
  schema: KMSAccessDeniedException,
};

const lambdaErrorKMSDisabledException = {
  name: "KMSDisabledException",
  retryable: null,
  schema: KMSDisabledException,
};

const lambdaErrorKMSInvalidStateException = {
  name: "KMSInvalidStateException",
  retryable: null,
  schema: KMSInvalidStateException,
};

const lambdaErrorKMSNotFoundException = {
  name: "KMSNotFoundException",
  retryable: null,
  schema: KMSNotFoundException,
};

const lambdaErrorAliasLimitExceededException = {
  name: "AliasLimitExceededException",
  retryable: null,
  schema: AliasLimitExceededException,
};

const lambdaErrorCapacityProviderLimitExceededException = {
  name: "CapacityProviderLimitExceededException",
  retryable: null,
  schema: CapacityProviderLimitExceededException,
};

const lambdaErrorCodeSigningConfigNotFoundException = {
  name: "CodeSigningConfigNotFoundException",
  retryable: null,
  schema: CodeSigningConfigNotFoundException,
};

const lambdaErrorCodeStorageExceededException = {
  name: "CodeStorageExceededException",
  retryable: null,
  schema: CodeStorageExceededException,
};

const lambdaErrorCodeVerificationFailedException = {
  name: "CodeVerificationFailedException",
  retryable: null,
  schema: CodeVerificationFailedException,
};

const lambdaErrorFunctionVersionsPerCapacityProviderLimitExceededException = {
  name: "FunctionVersionsPerCapacityProviderLimitExceededException",
  retryable: null,
  schema: FunctionVersionsPerCapacityProviderLimitExceededException,
};

const lambdaErrorInvalidCodeSignatureException = {
  name: "InvalidCodeSignatureException",
  retryable: null,
  schema: InvalidCodeSignatureException,
};

const lambdaErrorResourceInUseException = {
  name: "ResourceInUseException",
  retryable: null,
  schema: ResourceInUseException,
};

const lambdaErrorProvisionedConcurrencyConfigNotFoundException = {
  name: "ProvisionedConcurrencyConfigNotFoundException",
  retryable: null,
  schema: ProvisionedConcurrencyConfigNotFoundException,
};

const lambdaErrorCodeArtifactUserDeletedException = {
  name: "CodeArtifactUserDeletedException",
  retryable: null,
  schema: CodeArtifactUserDeletedException,
};

const lambdaErrorCodeArtifactUserFailedException = {
  name: "CodeArtifactUserFailedException",
  retryable: null,
  schema: CodeArtifactUserFailedException,
};

const lambdaErrorCodeArtifactUserPendingException = {
  name: "CodeArtifactUserPendingException",
  retryable: null,
  schema: CodeArtifactUserPendingException,
};

const lambdaErrorDurableExecutionAlreadyStartedException = {
  name: "DurableExecutionAlreadyStartedException",
  retryable: null,
  schema: DurableExecutionAlreadyStartedException,
};

const lambdaErrorEC2AccessDeniedException = {
  name: "EC2AccessDeniedException",
  retryable: null,
  schema: EC2AccessDeniedException,
};

const lambdaErrorEC2ThrottledException = {
  name: "EC2ThrottledException",
  retryable: null,
  schema: EC2ThrottledException,
};

const lambdaErrorEC2UnexpectedException = {
  name: "EC2UnexpectedException",
  retryable: null,
  schema: EC2UnexpectedException,
};

const lambdaErrorEFSIOException = {
  name: "EFSIOException",
  retryable: null,
  schema: EFSIOException,
};

const lambdaErrorEFSMountConnectivityException = {
  name: "EFSMountConnectivityException",
  retryable: null,
  schema: EFSMountConnectivityException,
};

const lambdaErrorEFSMountFailureException = {
  name: "EFSMountFailureException",
  retryable: null,
  schema: EFSMountFailureException,
};

const lambdaErrorEFSMountTimeoutException = {
  name: "EFSMountTimeoutException",
  retryable: null,
  schema: EFSMountTimeoutException,
};

const lambdaErrorENILimitReachedException = {
  name: "ENILimitReachedException",
  retryable: null,
  schema: ENILimitReachedException,
};

const lambdaErrorENINotReadyException = {
  name: "ENINotReadyException",
  retryable: null,
  schema: ENINotReadyException,
};

const lambdaErrorInvalidRequestContentException = {
  name: "InvalidRequestContentException",
  retryable: null,
  schema: InvalidRequestContentException,
};

const lambdaErrorInvalidRuntimeException = {
  name: "InvalidRuntimeException",
  retryable: null,
  schema: InvalidRuntimeException,
};

const lambdaErrorInvalidSecurityGroupIDException = {
  name: "InvalidSecurityGroupIDException",
  retryable: null,
  schema: InvalidSecurityGroupIDException,
};

const lambdaErrorInvalidSubnetIDException = {
  name: "InvalidSubnetIDException",
  retryable: null,
  schema: InvalidSubnetIDException,
};

const lambdaErrorInvalidZipFileException = {
  name: "InvalidZipFileException",
  retryable: null,
  schema: InvalidZipFileException,
};

const lambdaErrorModeNotSupportedException = {
  name: "ModeNotSupportedException",
  retryable: null,
  schema: ModeNotSupportedException,
};

const lambdaErrorNoPublishedVersionException = {
  name: "NoPublishedVersionException",
  retryable: null,
  schema: NoPublishedVersionException,
};

const lambdaErrorRecursiveInvocationException = {
  name: "RecursiveInvocationException",
  retryable: null,
  schema: RecursiveInvocationException,
};

const lambdaErrorRequestTooLargeException = {
  name: "RequestTooLargeException",
  retryable: null,
  schema: RequestTooLargeException,
};

const lambdaErrorResourceNotReadyException = {
  name: "ResourceNotReadyException",
  retryable: null,
  schema: ResourceNotReadyException,
};

const lambdaErrorRuntimeAliasDeletedException = {
  name: "RuntimeAliasDeletedException",
  retryable: null,
  schema: RuntimeAliasDeletedException,
};

const lambdaErrorRuntimeVersionDeletedException = {
  name: "RuntimeVersionDeletedException",
  retryable: null,
  schema: RuntimeVersionDeletedException,
};

const lambdaErrorS3FilesMountConnectivityException = {
  name: "S3FilesMountConnectivityException",
  retryable: null,
  schema: S3FilesMountConnectivityException,
};

const lambdaErrorS3FilesMountFailureException = {
  name: "S3FilesMountFailureException",
  retryable: null,
  schema: S3FilesMountFailureException,
};

const lambdaErrorS3FilesMountTimeoutException = {
  name: "S3FilesMountTimeoutException",
  retryable: null,
  schema: S3FilesMountTimeoutException,
};

const lambdaErrorSerializedRequestEntityTooLargeException = {
  name: "SerializedRequestEntityTooLargeException",
  retryable: null,
  schema: SerializedRequestEntityTooLargeException,
};

const lambdaErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const lambdaErrorSnapStartException = {
  name: "SnapStartException",
  retryable: null,
  schema: SnapStartException,
};

const lambdaErrorSnapStartNotReadyException = {
  name: "SnapStartNotReadyException",
  retryable: null,
  schema: SnapStartNotReadyException,
};

const lambdaErrorSnapStartRegenerationFailureException = {
  name: "SnapStartRegenerationFailureException",
  retryable: null,
  schema: SnapStartRegenerationFailureException,
};

const lambdaErrorSnapStartTimeoutException = {
  name: "SnapStartTimeoutException",
  retryable: null,
  schema: SnapStartTimeoutException,
};

const lambdaErrorSubnetIPAddressLimitReachedException = {
  name: "SubnetIPAddressLimitReachedException",
  retryable: null,
  schema: SubnetIPAddressLimitReachedException,
};

const lambdaErrorUnsupportedMediaTypeException = {
  name: "UnsupportedMediaTypeException",
  retryable: null,
  schema: UnsupportedMediaTypeException,
};

const lambdaErrorCallbackTimeoutException = {
  name: "CallbackTimeoutException",
  retryable: null,
  schema: CallbackTimeoutException,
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
      params: AddLayerVersionPermissionRequest.mapFields(
        pick(["LayerName", "VersionNumber"]),
      ),
      query: AddLayerVersionPermissionRequest.mapFields(pick(["RevisionId"])),
      payload: AddLayerVersionPermissionRequest.mapFields(
        pick(["Action", "StatementId", "OrganizationId", "Principal"]),
      ),
    },
    input: AddLayerVersionPermissionRequest,
    output: AddLayerVersionPermissionResponseContent,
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
      params: AddPermissionRequest.mapFields(pick(["FunctionName"])),
      query: AddPermissionRequest.mapFields(pick(["Qualifier"])),
      payload: AddPermissionRequest.mapFields(
        pick([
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
    input: AddPermissionRequest,
    output: AddPermissionResponseContent,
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

const cancelDurableExecutionJobOperation = () =>
  ({
    name: "CancelDurableExecutionJob",
    method: "POST",
    path: "/2025-12-01/functions/:FunctionName/durable-execution-jobs/cancel",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CancelDurableExecutionJobRequest.mapFields(
        pick(["FunctionName"]),
      ),
      query: CancelDurableExecutionJobRequest.mapFields(pick(["JobId"])),
    },
    input: CancelDurableExecutionJobRequest,
    output: CancelDurableExecutionJobResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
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
      params: CheckpointDurableExecutionRequest.mapFields(
        pick(["DurableExecutionArn"]),
      ),
      payload: CheckpointDurableExecutionRequest.mapFields(
        pick(["Updates", "ClientToken", "CheckpointToken"]),
      ),
    },
    input: CheckpointDurableExecutionRequest,
    output: CheckpointDurableExecutionResponseContent,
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
      params: CreateAliasRequest.mapFields(pick(["FunctionName"])),
      payload: CreateAliasRequest.mapFields(
        pick(["Description", "FunctionVersion", "RoutingConfig", "Name"]),
      ),
    },
    input: CreateAliasRequest,
    output: CreateAliasResponseContent,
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
      payload: CreateCapacityProviderRequest.mapFields(
        pick([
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
    input: CreateCapacityProviderRequest,
    output: CreateCapacityProviderResponseContent,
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
      payload: CreateCodeSigningConfigRequest.mapFields(
        pick([
          "Description",
          "AllowedPublishers",
          "CodeSigningPolicies",
          "Tags",
        ]),
      ),
    },
    input: CreateCodeSigningConfigRequest,
    output: CreateCodeSigningConfigResponseContent,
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
      payload: CreateEventSourceMappingRequest.mapFields(
        pick([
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
    input: CreateEventSourceMappingRequest,
    output: CreateEventSourceMappingResponseContent,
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
      payload: CreateFunctionRequest.mapFields(
        pick([
          "Description",
          "VpcConfig",
          "TracingConfig",
          "DurableConfig",
          "SnapStart",
          "FunctionName",
          "FileSystemConfigs",
          "AcceleratorConfig",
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
          "RuntimeConfig",
          "EphemeralStorage",
          "PublishTo",
          "Architectures",
        ]),
      ),
    },
    input: CreateFunctionRequest,
    output: CreateFunctionResponseContent,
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
      params: CreateFunctionUrlConfigRequest.mapFields(pick(["FunctionName"])),
      query: CreateFunctionUrlConfigRequest.mapFields(pick(["Qualifier"])),
      payload: CreateFunctionUrlConfigRequest.mapFields(
        pick(["InvokeMode", "AuthType", "Cors"]),
      ),
    },
    input: CreateFunctionUrlConfigRequest,
    output: CreateFunctionUrlConfigResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceConflictException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const createLayerOperation = () =>
  ({
    name: "CreateLayer",
    method: "POST",
    path: "/2018-10-31/layers",
    rest: {
      status: 202,
    },
    requestFields: {
      payload: CreateLayerRequest.mapFields(
        pick(["Description", "LayerName", "Tags"]),
      ),
    },
    input: CreateLayerRequest,
    output: CreateLayerResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceConflictException,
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
      params: DeleteAliasRequest.mapFields(pick(["FunctionName", "Name"])),
    },
    input: DeleteAliasRequest,
    output: Empty(204),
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
      params: DeleteCapacityProviderRequest.mapFields(
        pick(["CapacityProviderName"]),
      ),
    },
    input: DeleteCapacityProviderRequest,
    output: DeleteCapacityProviderResponseContent,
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
      params: DeleteCodeSigningConfigRequest.mapFields(
        pick(["CodeSigningConfigArn"]),
      ),
    },
    input: DeleteCodeSigningConfigRequest,
    output: Empty(204),
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceConflictException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
    ],
  }) as const;

const deleteDurableExecutionOperation = () =>
  ({
    name: "DeleteDurableExecution",
    method: "DELETE",
    path: "/2025-12-01/durable-executions/:DurableExecutionArn",
    rest: {
      status: 202,
    },
    requestFields: {
      params: DeleteDurableExecutionRequest.mapFields(
        pick(["DurableExecutionArn"]),
      ),
    },
    input: DeleteDurableExecutionRequest,
    output: DeleteDurableExecutionResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceConflictException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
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
      params: DeleteEventSourceMappingRequest.mapFields(pick(["UUID"])),
    },
    input: DeleteEventSourceMappingRequest,
    output: DeleteEventSourceMappingResponseContent,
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
      params: DeleteFunctionRequest.mapFields(pick(["FunctionName"])),
      query: DeleteFunctionRequest.mapFields(pick(["Qualifier"])),
    },
    input: DeleteFunctionRequest,
    output: DeleteFunctionResponse,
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
      params: DeleteFunctionCodeSigningConfigRequest.mapFields(
        pick(["FunctionName"]),
      ),
    },
    input: DeleteFunctionCodeSigningConfigRequest,
    output: Empty(204),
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
      params: DeleteFunctionConcurrencyRequest.mapFields(
        pick(["FunctionName"]),
      ),
    },
    input: DeleteFunctionConcurrencyRequest,
    output: Empty(204),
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
      params: DeleteFunctionEventInvokeConfigRequest.mapFields(
        pick(["FunctionName"]),
      ),
      query: DeleteFunctionEventInvokeConfigRequest.mapFields(
        pick(["Qualifier"]),
      ),
    },
    input: DeleteFunctionEventInvokeConfigRequest,
    output: Empty(204),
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
      params: DeleteFunctionUrlConfigRequest.mapFields(pick(["FunctionName"])),
      query: DeleteFunctionUrlConfigRequest.mapFields(pick(["Qualifier"])),
    },
    input: DeleteFunctionUrlConfigRequest,
    output: Empty(204),
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceConflictException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const deleteLayerOperation = () =>
  ({
    name: "DeleteLayer",
    method: "DELETE",
    path: "/2018-10-31/layers/:LayerName",
    rest: {
      status: 202,
    },
    requestFields: {
      params: DeleteLayerRequest.mapFields(pick(["LayerName"])),
    },
    input: DeleteLayerRequest,
    output: DeleteLayerResponseContent,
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
      params: DeleteLayerVersionRequest.mapFields(
        pick(["LayerName", "VersionNumber"]),
      ),
    },
    input: DeleteLayerVersionRequest,
    output: Empty(204),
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
      params: DeleteProvisionedConcurrencyConfigRequest.mapFields(
        pick(["FunctionName"]),
      ),
      query: DeleteProvisionedConcurrencyConfigRequest.mapFields(
        pick(["Qualifier"]),
      ),
    },
    input: DeleteProvisionedConcurrencyConfigRequest,
    output: Empty(204),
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
      params: DeleteResourcePolicyRequest.mapFields(pick(["ResourceArn"])),
      query: DeleteResourcePolicyRequest.mapFields(pick(["RevisionId"])),
    },
    input: DeleteResourcePolicyRequest,
    output: Empty(204),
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
    input: GetAccountSettingsRequest,
    output: GetAccountSettingsResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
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
      params: GetAliasRequest.mapFields(pick(["FunctionName", "Name"])),
    },
    input: GetAliasRequest,
    output: GetAliasResponseContent,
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
      params: GetCapacityProviderRequest.mapFields(
        pick(["CapacityProviderName"]),
      ),
    },
    input: GetCapacityProviderRequest,
    output: GetCapacityProviderResponseContent,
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
      params: GetCodeSigningConfigRequest.mapFields(
        pick(["CodeSigningConfigArn"]),
      ),
    },
    input: GetCodeSigningConfigRequest,
    output: GetCodeSigningConfigResponseContent,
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
      params: GetDurableExecutionRequest.mapFields(
        pick(["DurableExecutionArn"]),
      ),
      query: GetDurableExecutionRequest.mapFields(
        pick(["IncludeExecutionData"]),
      ),
    },
    input: GetDurableExecutionRequest,
    output: GetDurableExecutionResponseContent,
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
      params: GetDurableExecutionHistoryRequest.mapFields(
        pick(["DurableExecutionArn"]),
      ),
      query: GetDurableExecutionHistoryRequest.mapFields(
        pick(["IncludeExecutionData", "ReverseOrder", "MaxItems", "Marker"]),
      ),
    },
    input: GetDurableExecutionHistoryRequest,
    output: GetDurableExecutionHistoryResponseContent,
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

const getDurableExecutionJobOperation = () =>
  ({
    name: "GetDurableExecutionJob",
    method: "GET",
    path: "/2025-12-01/functions/:FunctionName/durable-execution-jobs/job",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetDurableExecutionJobRequest.mapFields(pick(["FunctionName"])),
      query: GetDurableExecutionJobRequest.mapFields(pick(["JobId"])),
    },
    input: GetDurableExecutionJobRequest,
    output: GetDurableExecutionJobResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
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
      params: GetDurableExecutionStateRequest.mapFields(
        pick(["DurableExecutionArn"]),
      ),
      query: GetDurableExecutionStateRequest.mapFields(
        pick(["Marker", "MaxItems", "CheckpointToken"]),
      ),
    },
    input: GetDurableExecutionStateRequest,
    output: GetDurableExecutionStateResponseContent,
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
      params: GetEventSourceMappingRequest.mapFields(pick(["UUID"])),
    },
    input: GetEventSourceMappingRequest,
    output: GetEventSourceMappingResponseContent,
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
      params: GetFunctionRequest.mapFields(pick(["FunctionName"])),
      query: GetFunctionRequest.mapFields(pick(["Qualifier"])),
    },
    input: GetFunctionRequest,
    output: GetFunctionResponseContent,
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
      params: GetFunctionCodeSigningConfigRequest.mapFields(
        pick(["FunctionName"]),
      ),
    },
    input: GetFunctionCodeSigningConfigRequest,
    output: GetFunctionCodeSigningConfigResponseContent,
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
      params: GetFunctionConcurrencyRequest.mapFields(pick(["FunctionName"])),
    },
    input: GetFunctionConcurrencyRequest,
    output: GetFunctionConcurrencyResponseContent,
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
      params: GetFunctionConfigurationRequest.mapFields(pick(["FunctionName"])),
      query: GetFunctionConfigurationRequest.mapFields(pick(["Qualifier"])),
    },
    input: GetFunctionConfigurationRequest,
    output: GetFunctionConfigurationResponseContent,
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
      params: GetFunctionEventInvokeConfigRequest.mapFields(
        pick(["FunctionName"]),
      ),
      query: GetFunctionEventInvokeConfigRequest.mapFields(pick(["Qualifier"])),
    },
    input: GetFunctionEventInvokeConfigRequest,
    output: GetFunctionEventInvokeConfigResponseContent,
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
      params: GetFunctionRecursionConfigRequest.mapFields(
        pick(["FunctionName"]),
      ),
    },
    input: GetFunctionRecursionConfigRequest,
    output: GetFunctionRecursionConfigResponseContent,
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
      params: GetFunctionScalingConfigRequest.mapFields(pick(["FunctionName"])),
      query: GetFunctionScalingConfigRequest.mapFields(pick(["Qualifier"])),
    },
    input: GetFunctionScalingConfigRequest,
    output: GetFunctionScalingConfigResponseContent,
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
      params: GetFunctionUrlConfigRequest.mapFields(pick(["FunctionName"])),
      query: GetFunctionUrlConfigRequest.mapFields(pick(["Qualifier"])),
    },
    input: GetFunctionUrlConfigRequest,
    output: GetFunctionUrlConfigResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const getLayerOperation = () =>
  ({
    name: "GetLayer",
    method: "GET",
    path: "/2018-10-31/layers/:LayerName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetLayerRequest.mapFields(pick(["LayerName"])),
    },
    input: GetLayerRequest,
    output: GetLayerResponseContent,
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
      params: GetLayerVersionRequest.mapFields(
        pick(["LayerName", "VersionNumber"]),
      ),
    },
    input: GetLayerVersionRequest,
    output: GetLayerVersionResponseContent,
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
      query: GetLayerVersionByArnRequest.mapFields(pick(["Arn"])),
    },
    input: GetLayerVersionByArnRequest,
    output: GetLayerVersionByArnResponseContent,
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
      params: GetLayerVersionPolicyRequest.mapFields(
        pick(["LayerName", "VersionNumber"]),
      ),
    },
    input: GetLayerVersionPolicyRequest,
    output: GetLayerVersionPolicyResponseContent,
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
      params: GetPolicyRequest.mapFields(pick(["FunctionName"])),
      query: GetPolicyRequest.mapFields(pick(["Qualifier"])),
    },
    input: GetPolicyRequest,
    output: GetPolicyResponseContent,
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
      params: GetProvisionedConcurrencyConfigRequest.mapFields(
        pick(["FunctionName"]),
      ),
      query: GetProvisionedConcurrencyConfigRequest.mapFields(
        pick(["Qualifier"]),
      ),
    },
    input: GetProvisionedConcurrencyConfigRequest,
    output: GetProvisionedConcurrencyConfigResponseContent,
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
      params: GetResourcePolicyRequest.mapFields(pick(["ResourceArn"])),
    },
    input: GetResourcePolicyRequest,
    output: GetResourcePolicyResponseContent,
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
      params: GetRuntimeManagementConfigRequest.mapFields(
        pick(["FunctionName"]),
      ),
      query: GetRuntimeManagementConfigRequest.mapFields(pick(["Qualifier"])),
    },
    input: GetRuntimeManagementConfigRequest,
    output: GetRuntimeManagementConfigResponseContent,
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
      params: InvocationRequest.mapFields(pick(["FunctionName"])),
      query: InvocationRequest.mapFields(pick(["Qualifier"])),
      headers: InvocationRequest.mapFields(
        pick([
          "DurableExecutionName",
          "TenantId",
          "ClientContext",
          "InvocationType",
          "LogType",
        ]),
      ).pipe(
        encodeKeys({
          DurableExecutionName: "X-Amz-Durable-Execution-Name",
          TenantId: "X-Amz-Tenant-Id",
          ClientContext: "X-Amz-Client-Context",
          InvocationType: "X-Amz-Invocation-Type",
          LogType: "X-Amz-Log-Type",
        }),
      ),
      payload: awsHttpBlobRequest(
        InvocationRequest,
        (value) => value.Payload,
        "application/octet-stream",
      ),
    },
    input: InvocationRequest,
    output: InvocationResponse.pipe(
      encodeToWithHeaders(
        {
          body: awsHttpBlobBody("Payload", "application/octet-stream"),
          headers: {
            "x-amz-function-error": toCodecStringTree(
              InvocationResponse.fields.FunctionError,
            ),
            "x-amz-log-result": toCodecStringTree(
              InvocationResponse.fields.LogResult,
            ),
            "x-amz-executed-version": toCodecStringTree(
              InvocationResponse.fields.ExecutedVersion,
            ),
            "x-amz-durable-execution-arn": toCodecStringTree(
              InvocationResponse.fields.DurableExecutionArn,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                "x-amz-function-error": "FunctionError",
                "x-amz-log-result": "LogResult",
                "x-amz-executed-version": "ExecutedVersion",
                "x-amz-durable-execution-arn": "DurableExecutionArn",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["Payload"]),
            headers: renameKeys(value, {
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
      lambdaErrorRuntimeAliasDeletedException,
      lambdaErrorRuntimeVersionDeletedException,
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
      params: InvokeAsyncRequest.mapFields(pick(["FunctionName"])),
      payload: awsHttpBlobRequest(
        InvokeAsyncRequest.mapFields(
          assign({ InvokeArgs: FxSchema_Uint8Array }),
        ),
        (value) => value.InvokeArgs,
        "application/octet-stream",
      ),
      streamPayload: {
        member: "InvokeArgs",
        input: InvokeAsyncRequest,
        schema: StreamUint8Array({
          contentType: "application/octet-stream",
        }),
      },
    },
    input: InvokeAsyncRequest,
    output: InvokeAsyncResponse,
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
      params: InvokeWithResponseStreamRequest.mapFields(pick(["FunctionName"])),
      query: InvokeWithResponseStreamRequest.mapFields(pick(["Qualifier"])),
      headers: InvokeWithResponseStreamRequest.mapFields(
        pick(["TenantId", "ClientContext", "LogType", "InvocationType"]),
      ).pipe(
        encodeKeys({
          TenantId: "X-Amz-Tenant-Id",
          ClientContext: "X-Amz-Client-Context",
          LogType: "X-Amz-Log-Type",
          InvocationType: "X-Amz-Invocation-Type",
        }),
      ),
      payload: awsHttpBlobRequest(
        InvokeWithResponseStreamRequest,
        (value) => value.Payload,
        "application/octet-stream",
      ),
    },
    input: InvokeWithResponseStreamRequest,
    output: WithHeaders(
      StreamUint8Array({
        contentType: "application/vnd.amazon.eventstream",
      }),
      toCodecStringTree(
        InvokeWithResponseStreamResponse.mapFields(
          pick(["ExecutedVersion", "ResponseStreamContentType"]),
        ).pipe(
          encodeKeys({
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
      lambdaErrorRuntimeAliasDeletedException,
      lambdaErrorRuntimeVersionDeletedException,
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
      params: ListAliasesRequest.mapFields(pick(["FunctionName"])),
      query: ListAliasesRequest.mapFields(
        pick(["FunctionVersion", "Marker", "MaxItems"]),
      ),
    },
    input: ListAliasesRequest,
    output: ListAliasesResponseContent,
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
      query: ListCapacityProvidersRequest.mapFields(
        pick(["State", "Marker", "MaxItems"]),
      ),
    },
    input: ListCapacityProvidersRequest,
    output: ListCapacityProvidersResponseContent,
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
      query: ListCodeSigningConfigsRequest.mapFields(
        pick(["Marker", "MaxItems"]),
      ),
    },
    input: ListCodeSigningConfigsRequest,
    output: ListCodeSigningConfigsResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorServiceException,
    ],
  }) as const;

const listDurableExecutionJobsOperation = () =>
  ({
    name: "ListDurableExecutionJobs",
    method: "GET",
    path: "/2025-12-01/functions/:FunctionName/durable-execution-jobs",
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListDurableExecutionJobsRequest.mapFields(pick(["FunctionName"])),
      query: ListDurableExecutionJobsRequest.mapFields(
        pick([
          "JobType",
          "JobStatuses",
          "DryRun",
          "Qualifier",
          "Marker",
          "MaxItems",
        ]),
      ),
    },
    input: ListDurableExecutionJobsRequest,
    output: ListDurableExecutionJobsResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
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
      params: ListDurableExecutionsByFunctionRequest.mapFields(
        pick(["FunctionName"]),
      ),
      query: ListDurableExecutionsByFunctionRequest.mapFields(
        pick([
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
    input: ListDurableExecutionsByFunctionRequest,
    output: ListDurableExecutionsByFunctionResponseContent,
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
      query: ListEventSourceMappingsRequest.mapFields(
        pick(["FunctionName", "Marker", "MaxItems", "EventSourceArn"]),
      ),
    },
    input: ListEventSourceMappingsRequest,
    output: ListEventSourceMappingsResponseContent,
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
      params: ListFunctionEventInvokeConfigsRequest.mapFields(
        pick(["FunctionName"]),
      ),
      query: ListFunctionEventInvokeConfigsRequest.mapFields(
        pick(["Marker", "MaxItems"]),
      ),
    },
    input: ListFunctionEventInvokeConfigsRequest,
    output: ListFunctionEventInvokeConfigsResponseContent,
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
      params: ListFunctionUrlConfigsRequest.mapFields(pick(["FunctionName"])),
      query: ListFunctionUrlConfigsRequest.mapFields(
        pick(["Marker", "MaxItems"]),
      ),
    },
    input: ListFunctionUrlConfigsRequest,
    output: ListFunctionUrlConfigsResponseContent,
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
      params: ListFunctionVersionsByCapacityProviderRequest.mapFields(
        pick(["CapacityProviderName"]),
      ),
      query: ListFunctionVersionsByCapacityProviderRequest.mapFields(
        pick(["Marker", "MaxItems"]),
      ),
    },
    input: ListFunctionVersionsByCapacityProviderRequest,
    output: ListFunctionVersionsByCapacityProviderResponseContent,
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
      query: ListFunctionsRequest.mapFields(
        pick(["MasterRegion", "FunctionVersion", "Marker", "MaxItems"]),
      ),
    },
    input: ListFunctionsRequest,
    output: ListFunctionsResponseContent,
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
      params: ListFunctionsByCodeSigningConfigRequest.mapFields(
        pick(["CodeSigningConfigArn"]),
      ),
      query: ListFunctionsByCodeSigningConfigRequest.mapFields(
        pick(["Marker", "MaxItems"]),
      ),
    },
    input: ListFunctionsByCodeSigningConfigRequest,
    output: ListFunctionsByCodeSigningConfigResponseContent,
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
      params: ListLayerVersionsRequest.mapFields(pick(["LayerName"])),
      query: ListLayerVersionsRequest.mapFields(
        pick([
          "CompatibleRuntime",
          "CompatibleArchitecture",
          "Marker",
          "MaxItems",
        ]),
      ),
    },
    input: ListLayerVersionsRequest,
    output: ListLayerVersionsResponseContent,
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
      query: ListLayersRequest.mapFields(
        pick([
          "States",
          "CompatibleRuntime",
          "CompatibleArchitecture",
          "Marker",
          "MaxItems",
        ]),
      ),
    },
    input: ListLayersRequest,
    output: ListLayersResponseContent,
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
      params: ListProvisionedConcurrencyConfigsRequest.mapFields(
        pick(["FunctionName"]),
      ),
      query: ListProvisionedConcurrencyConfigsRequest.mapFields(
        pick(["Marker", "MaxItems"]),
      ),
    },
    input: ListProvisionedConcurrencyConfigsRequest,
    output: ListProvisionedConcurrencyConfigsResponseContent,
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
      params: ListTagsRequest.mapFields(pick(["Resource"])),
    },
    input: ListTagsRequest,
    output: ListTagsResponseContent,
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
      params: ListVersionsByFunctionRequest.mapFields(pick(["FunctionName"])),
      query: ListVersionsByFunctionRequest.mapFields(
        pick(["Marker", "MaxItems"]),
      ),
    },
    input: ListVersionsByFunctionRequest,
    output: ListVersionsByFunctionResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const pauseDurableExecutionOperation = () =>
  ({
    name: "PauseDurableExecution",
    method: "POST",
    path: "/2025-12-01/durable-executions/:DurableExecutionArn/pause",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: PauseDurableExecutionRequest.mapFields(
        pick(["DurableExecutionArn"]),
      ),
      payload: PauseDurableExecutionRequest.mapFields(
        pick(["ExecutionTimeoutPaused", "ClientToken", "Reason"]),
      ),
    },
    input: PauseDurableExecutionRequest,
    output: Empty(202),
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorKMSAccessDeniedException,
      lambdaErrorKMSDisabledException,
      lambdaErrorKMSInvalidStateException,
      lambdaErrorKMSNotFoundException,
      lambdaErrorResourceConflictException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorServiceQuotaExceededException,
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
      params: PublishLayerVersionRequest.mapFields(pick(["LayerName"])),
      payload: PublishLayerVersionRequest.mapFields(
        pick([
          "CompatibleRuntimes",
          "LicenseInfo",
          "Description",
          "Content",
          "CompatibleArchitectures",
        ]),
      ),
    },
    input: PublishLayerVersionRequest,
    output: PublishLayerVersionResponseContent,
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
      params: PublishVersionRequest.mapFields(pick(["FunctionName"])),
      payload: PublishVersionRequest.mapFields(
        pick(["Description", "CodeSha256", "PublishTo", "RevisionId"]),
      ),
    },
    input: PublishVersionRequest,
    output: PublishVersionResponseContent,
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
      params: PutFunctionCodeSigningConfigRequest.mapFields(
        pick(["FunctionName"]),
      ),
      payload: PutFunctionCodeSigningConfigRequest.mapFields(
        pick(["CodeSigningConfigArn"]),
      ),
    },
    input: PutFunctionCodeSigningConfigRequest,
    output: PutFunctionCodeSigningConfigResponseContent,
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
      params: PutFunctionConcurrencyRequest.mapFields(pick(["FunctionName"])),
      payload: PutFunctionConcurrencyRequest.mapFields(
        pick(["ReservedConcurrentExecutions"]),
      ),
    },
    input: PutFunctionConcurrencyRequest,
    output: PutFunctionConcurrencyResponseContent,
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
      params: PutFunctionEventInvokeConfigRequest.mapFields(
        pick(["FunctionName"]),
      ),
      query: PutFunctionEventInvokeConfigRequest.mapFields(pick(["Qualifier"])),
      payload: PutFunctionEventInvokeConfigRequest.mapFields(
        pick([
          "MaximumRetryAttempts",
          "DestinationConfig",
          "MaximumEventAgeInSeconds",
        ]),
      ),
    },
    input: PutFunctionEventInvokeConfigRequest,
    output: PutFunctionEventInvokeConfigResponseContent,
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
      params: PutFunctionRecursionConfigRequest.mapFields(
        pick(["FunctionName"]),
      ),
      payload: PutFunctionRecursionConfigRequest.mapFields(
        pick(["RecursiveLoop"]),
      ),
    },
    input: PutFunctionRecursionConfigRequest,
    output: PutFunctionRecursionConfigResponseContent,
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
      params: PutFunctionScalingConfigRequest.mapFields(pick(["FunctionName"])),
      query: PutFunctionScalingConfigRequest.mapFields(pick(["Qualifier"])),
      payload: PutFunctionScalingConfigRequest.mapFields(
        pick(["FunctionScalingConfig"]),
      ),
    },
    input: PutFunctionScalingConfigRequest,
    output: PutFunctionScalingConfigResponseContent,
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
      params: PutProvisionedConcurrencyConfigRequest.mapFields(
        pick(["FunctionName"]),
      ),
      query: PutProvisionedConcurrencyConfigRequest.mapFields(
        pick(["Qualifier"]),
      ),
      payload: PutProvisionedConcurrencyConfigRequest.mapFields(
        pick(["ProvisionedConcurrentExecutions"]),
      ),
    },
    input: PutProvisionedConcurrencyConfigRequest,
    output: PutProvisionedConcurrencyConfigResponseContent,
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
      params: PutResourcePolicyRequest.mapFields(pick(["ResourceArn"])),
      payload: PutResourcePolicyRequest.mapFields(
        pick(["Policy", "RevisionId"]),
      ),
    },
    input: PutResourcePolicyRequest,
    output: PutResourcePolicyResponseContent,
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
      params: PutRuntimeManagementConfigRequest.mapFields(
        pick(["FunctionName"]),
      ),
      query: PutRuntimeManagementConfigRequest.mapFields(pick(["Qualifier"])),
      payload: PutRuntimeManagementConfigRequest.mapFields(
        pick(["UpdateRuntimeOn", "RuntimeVersionArn"]),
      ),
    },
    input: PutRuntimeManagementConfigRequest,
    output: PutRuntimeManagementConfigResponseContent,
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
      params: RemoveLayerVersionPermissionRequest.mapFields(
        pick(["LayerName", "StatementId", "VersionNumber"]),
      ),
      query: RemoveLayerVersionPermissionRequest.mapFields(
        pick(["RevisionId"]),
      ),
    },
    input: RemoveLayerVersionPermissionRequest,
    output: Empty(204),
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorPreconditionFailedException,
      lambdaErrorResourceConflictException,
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
      params: RemovePermissionRequest.mapFields(
        pick(["FunctionName", "StatementId"]),
      ),
      query: RemovePermissionRequest.mapFields(
        pick(["Qualifier", "RevisionId"]),
      ),
    },
    input: RemovePermissionRequest,
    output: Empty(204),
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorPreconditionFailedException,
      lambdaErrorPublicPolicyException,
      lambdaErrorResourceConflictException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const resumeDurableExecutionOperation = () =>
  ({
    name: "ResumeDurableExecution",
    method: "POST",
    path: "/2025-12-01/durable-executions/:DurableExecutionArn/resume",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: ResumeDurableExecutionRequest.mapFields(
        pick(["DurableExecutionArn"]),
      ),
      payload: ResumeDurableExecutionRequest.mapFields(
        pick(["ClientToken", "Reason"]),
      ),
    },
    input: ResumeDurableExecutionRequest,
    output: Empty(202),
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorKMSAccessDeniedException,
      lambdaErrorKMSDisabledException,
      lambdaErrorKMSInvalidStateException,
      lambdaErrorKMSNotFoundException,
      lambdaErrorResourceConflictException,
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
      params: SendDurableExecutionCallbackFailureRequest.mapFields(
        pick(["CallbackId"]),
      ),
      payload: SendDurableExecutionCallbackFailureRequest.pipe(
        encodeTo(
          awsJsonPayloadText(
            SendDurableExecutionCallbackFailureRequest.fields.Error,
          ),
          {
            encode: transform((value) => value.Error),
            decode: forbidden(() => "Request encoder only"),
          },
        ),
        asText({
          contentType: "application/json",
        }),
      ),
    },
    input: SendDurableExecutionCallbackFailureRequest,
    output: Empty(200),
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
      params: SendDurableExecutionCallbackHeartbeatRequest.mapFields(
        pick(["CallbackId"]),
      ),
    },
    input: SendDurableExecutionCallbackHeartbeatRequest,
    output: Empty(200),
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
      params: SendDurableExecutionCallbackSuccessRequest.mapFields(
        pick(["CallbackId"]),
      ),
      payload: awsHttpBlobRequest(
        SendDurableExecutionCallbackSuccessRequest,
        (value) => value.Result,
        "application/octet-stream",
      ),
    },
    input: SendDurableExecutionCallbackSuccessRequest,
    output: Empty(200),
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
      params: StopDurableExecutionRequest.mapFields(
        pick(["DurableExecutionArn"]),
      ),
      payload: StopDurableExecutionRequest.pipe(
        encodeTo(awsJsonPayloadText(StopDurableExecutionRequest.fields.Error), {
          encode: transform((value) => value.Error),
          decode: forbidden(() => "Request encoder only"),
        }),
        asText({
          contentType: "application/json",
        }),
      ),
    },
    input: StopDurableExecutionRequest,
    output: StopDurableExecutionResponseContent,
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

const stopDurableExecutionsByFunctionOperation = () =>
  ({
    name: "StopDurableExecutionsByFunction",
    method: "POST",
    path: "/2025-12-01/functions/:FunctionName/durable-executions/stop",
    rest: {
      status: 200,
    },
    requestFields: {
      params: StopDurableExecutionsByFunctionRequest.mapFields(
        pick(["FunctionName"]),
      ),
      query: StopDurableExecutionsByFunctionRequest.mapFields(
        pick(["Qualifier"]),
      ),
      payload: StopDurableExecutionsByFunctionRequest.mapFields(
        pick(["ExecutionStatuses", "DryRun", "StartedBefore", "StopReason"]),
      ),
    },
    input: StopDurableExecutionsByFunctionRequest,
    output: StopDurableExecutionsByFunctionResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceConflictException,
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
      params: TagResourceRequest.mapFields(pick(["Resource"])),
      payload: TagResourceRequest.mapFields(pick(["Tags"])),
    },
    input: TagResourceRequest,
    output: Empty(204),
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
      params: UntagResourceRequest.mapFields(pick(["Resource"])),
      query: UntagResourceRequest.mapFields(pick(["TagKeys"])).pipe(
        encodeKeys({
          TagKeys: "tagKeys",
        }),
      ),
    },
    input: UntagResourceRequest,
    output: Empty(204),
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
      params: UpdateAliasRequest.mapFields(pick(["FunctionName", "Name"])),
      payload: UpdateAliasRequest.mapFields(
        pick(["Description", "FunctionVersion", "RoutingConfig", "RevisionId"]),
      ),
    },
    input: UpdateAliasRequest,
    output: UpdateAliasResponseContent,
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
      params: UpdateCapacityProviderRequest.mapFields(
        pick(["CapacityProviderName"]),
      ),
      payload: UpdateCapacityProviderRequest.mapFields(
        pick([
          "CapacityProviderScalingConfig",
          "PropagateTags",
          "TelemetryConfig",
        ]),
      ),
    },
    input: UpdateCapacityProviderRequest,
    output: UpdateCapacityProviderResponseContent,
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
      params: UpdateCodeSigningConfigRequest.mapFields(
        pick(["CodeSigningConfigArn"]),
      ),
      payload: UpdateCodeSigningConfigRequest.mapFields(
        pick(["Description", "AllowedPublishers", "CodeSigningPolicies"]),
      ),
    },
    input: UpdateCodeSigningConfigRequest,
    output: UpdateCodeSigningConfigResponseContent,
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
      params: UpdateEventSourceMappingRequest.mapFields(pick(["UUID"])),
      payload: UpdateEventSourceMappingRequest.mapFields(
        pick([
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
    input: UpdateEventSourceMappingRequest,
    output: UpdateEventSourceMappingResponseContent,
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
      params: UpdateFunctionCodeRequest.mapFields(pick(["FunctionName"])),
      payload: UpdateFunctionCodeRequest.mapFields(
        pick([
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
    input: UpdateFunctionCodeRequest,
    output: UpdateFunctionCodeResponseContent,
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
      params: UpdateFunctionConfigurationRequest.mapFields(
        pick(["FunctionName"]),
      ),
      payload: UpdateFunctionConfigurationRequest.mapFields(
        pick([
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
          "AcceleratorConfig",
          "Runtime",
          "LoggingConfig",
          "Environment",
          "RuntimeConfig",
          "EphemeralStorage",
          "Layers",
        ]),
      ),
    },
    input: UpdateFunctionConfigurationRequest,
    output: UpdateFunctionConfigurationResponseContent,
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
      params: UpdateFunctionEventInvokeConfigRequest.mapFields(
        pick(["FunctionName"]),
      ),
      query: UpdateFunctionEventInvokeConfigRequest.mapFields(
        pick(["Qualifier"]),
      ),
      payload: UpdateFunctionEventInvokeConfigRequest.mapFields(
        pick([
          "MaximumRetryAttempts",
          "DestinationConfig",
          "MaximumEventAgeInSeconds",
        ]),
      ),
    },
    input: UpdateFunctionEventInvokeConfigRequest,
    output: UpdateFunctionEventInvokeConfigResponseContent,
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
      params: UpdateFunctionUrlConfigRequest.mapFields(pick(["FunctionName"])),
      query: UpdateFunctionUrlConfigRequest.mapFields(pick(["Qualifier"])),
      payload: UpdateFunctionUrlConfigRequest.mapFields(
        pick(["InvokeMode", "AuthType", "Cors"]),
      ),
    },
    input: UpdateFunctionUrlConfigRequest,
    output: UpdateFunctionUrlConfigResponseContent,
    errors: [
      lambdaErrorInvalidParameterValueException,
      lambdaErrorResourceConflictException,
      lambdaErrorResourceNotFoundException,
      lambdaErrorServiceException,
      lambdaErrorTooManyRequestsException,
    ],
  }) as const;

const updateLayerOperation = () =>
  ({
    name: "UpdateLayer",
    method: "PUT",
    path: "/2018-10-31/layers/:LayerName",
    rest: {
      status: 202,
    },
    requestFields: {
      params: UpdateLayerRequest.mapFields(pick(["LayerName"])),
      payload: UpdateLayerRequest.mapFields(pick(["Description"])),
    },
    input: UpdateLayerRequest,
    output: UpdateLayerResponseContent,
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
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(addLayerVersionPermissionOperation()),
  );

/** Grants a principal permission to use a function. You can apply the policy at the function level, or specify a qualifier to restrict access to a single version or alias. If you use a qualifier, the invoker must use the full Amazon Resource Name (ARN) of that version or alias to invoke the function. Note: Lambda does not support adding policies to version $LATEST. */
export const makeAddPermission = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(addPermissionOperation()),
  );

/** Cancels a job. The job status changes to CANCELLING, and then to CANCELLED. If the job finishes before Lambda processes the cancellation, its status changes to COMPLETED, FAILED, or TIMED_OUT instead. Executions that the job already stopped stay stopped. */
export const makeCancelDurableExecutionJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(cancelDurableExecutionJobOperation()),
  );

/** Saves the progress of a durable function execution during runtime. This API is used by the Lambda durable functions SDK to checkpoint completed steps and schedule asynchronous operations. You typically don't need to call this API directly as the SDK handles checkpointing automatically. */
export const makeCheckpointDurableExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(checkpointDurableExecutionOperation()),
  );

/** Creates an alias for a Lambda Event Function version. Use aliases to provide clients with a function identifier that you can update to invoke a different version. */
export const makeCreateAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(createAliasOperation()),
  );

/** Creates a capacity provider that manages compute resources for Lambda Event Functions */
export const makeCreateCapacityProvider = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(createCapacityProviderOperation()),
  );

/** Creates a code signing configuration. A code signing configuration defines a list of allowed signing profiles and defines the code-signing validation policy (action to be taken if deployment validation checks fail). */
export const makeCreateCodeSigningConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(createCodeSigningConfigOperation()),
  );

/** Creates a mapping between an event source and an Lambda Event Function. Lambda reads items from the event source and invokes the function. */
export const makeCreateEventSourceMapping = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(createEventSourceMappingOperation()),
  );

/** Creates a Lambda Event Function. To create a function, you need a deployment package and an execution role. The deployment package is a .zip file archive or container image that contains your function code. The execution role grants the function permission to use Amazon Web Services services, such as Amazon CloudWatch Logs for log streaming and X-Ray for request tracing. */
export const makeCreateFunction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(createFunctionOperation()),
  );

/** Creates a Lambda function URL with the specified configuration parameters. A function URL is a dedicated HTTP(S) endpoint that you can use to invoke your function. */
export const makeCreateFunctionUrlConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(createFunctionUrlConfigOperation()),
  );

/** Creates an Lambda layer resource. You can add a description and tags to the layer. You can use tags with attribute-based access control (ABAC) to control access to the layer and its versions. For more information, see Define permissions based on attributes with ABAC authorization. To add a version to the layer, use PublishLayerVersion. */
export const makeCreateLayer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(createLayerOperation()),
  );

/** Deletes a Lambda Event Function alias. Success means AWS accepted the request. */
export const makeDeleteAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(deleteAliasOperation()),
  );

/** Deletes a capacity provider. You cannot delete a capacity provider that is currently being used by Lambda functions. */
export const makeDeleteCapacityProvider = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(deleteCapacityProviderOperation()),
  );

/** Deletes the code signing configuration. You can delete the code signing configuration only if no function is using it. Success means AWS accepted the request. */
export const makeDeleteCodeSigningConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(deleteCodeSigningConfigOperation()),
  );

/** Deletes a completed Lambda durable execution and its data. The execution must be in a terminal state (SUCCEEDED, FAILED, STOPPED, or TIMED_OUT). Otherwise, this operation returns a ResourceConflictException. */
export const makeDeleteDurableExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(deleteDurableExecutionOperation()),
  );

/** Deletes an event source mapping. You can get the identifier of a mapping from the output of ListEventSourceMappings. */
export const makeDeleteEventSourceMapping = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(deleteEventSourceMappingOperation()),
  );

/** Deletes a Lambda Event Function. To delete a specific function version, use the Qualifier parameter. Otherwise, all versions and aliases are deleted. This doesn't require the user to have explicit permissions for DeleteAlias. */
export const makeDeleteFunction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(deleteFunctionOperation()),
  );

/** Removes the code signing configuration from the function. Success means AWS accepted the request. */
export const makeDeleteFunctionCodeSigningConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(
      deleteFunctionCodeSigningConfigOperation(),
    ),
  );

/** Removes a concurrent execution limit from a Lambda Event Function. Success means AWS accepted the request. */
export const makeDeleteFunctionConcurrency = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(deleteFunctionConcurrencyOperation()),
  );

/** Deletes the configuration for asynchronous invocation for a function, version, or alias. Success means AWS accepted the request. */
export const makeDeleteFunctionEventInvokeConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(
      deleteFunctionEventInvokeConfigOperation(),
    ),
  );

/** Deletes a Lambda function URL. When you delete a function URL, you can't recover it. Creating a new function URL results in a different URL address. Success means AWS accepted the request. */
export const makeDeleteFunctionUrlConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(deleteFunctionUrlConfigOperation()),
  );

/** Deletes an Lambda layer resource and all of its versions. Lambda also deletes the permissions of each version and the tags of the layer. */
export const makeDeleteLayer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(deleteLayerOperation()),
  );

/** Deletes a version of an Lambda layer. Deleted versions can no longer be viewed or added to functions. To avoid breaking functions, a copy of the version remains in Lambda until no functions refer to it. Success means AWS accepted the request. */
export const makeDeleteLayerVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(deleteLayerVersionOperation()),
  );

/** Deletes the provisioned concurrency configuration for a function. Success means AWS accepted the request. */
export const makeDeleteProvisionedConcurrencyConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(
      deleteProvisionedConcurrencyConfigOperation(),
    ),
  );

/** Deletes a resource-based policy from a Lambda resource. Success means AWS accepted the request. */
export const makeDeleteResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(deleteResourcePolicyOperation()),
  );

/** Retrieves details about your account's limits and usage in an Amazon Web Services Region. */
export const makeGetAccountSettings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(getAccountSettingsOperation()),
  );

/** Returns details about a Lambda Event Function alias. */
export const makeGetAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(getAliasOperation()),
  );

/** Retrieves information about a specific capacity provider, including its configuration, state, and associated resources. */
export const makeGetCapacityProvider = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(getCapacityProviderOperation()),
  );

/** Returns information about the specified code signing configuration. */
export const makeGetCodeSigningConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(getCodeSigningConfigOperation()),
  );

/** Retrieves detailed information about a specific durable execution, including its current status, input payload, result or error information, and execution metadata such as start time and usage statistics. */
export const makeGetDurableExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(getDurableExecutionOperation()),
  );

/** Retrieves the execution history for a durable execution, showing all the steps, callbacks, and events that occurred during the execution. This provides a detailed audit trail of the execution's progress over time. This call returns one page. Use getDurableExecutionHistoryPages to read subsequent pages. */
export const makeGetDurableExecutionHistory = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(getDurableExecutionHistoryOperation()),
  );

/** Returns details about a job, including its status. For a StopDurableExecutionsByFunction job, the response also includes the filters that you specified and how many executions the job has stopped. Lambda keeps a job for at least 90 days after it finishes. */
export const makeGetDurableExecutionJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(getDurableExecutionJobOperation()),
  );

/** Retrieves the current execution state required for the replay process during durable function execution. This API is used by the Lambda durable functions SDK to get state information needed for replay. You typically don't need to call this API directly as the SDK handles state management automatically. This call returns one page. Use getDurableExecutionStatePages to read subsequent pages. */
export const makeGetDurableExecutionState = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(getDurableExecutionStateOperation()),
  );

/** Returns details about an event source mapping. You can get the identifier of a mapping from the output of ListEventSourceMappings. */
export const makeGetEventSourceMapping = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(getEventSourceMappingOperation()),
  );

/** Returns information about a Lambda Event Function or function version, with a link to download the deployment package that's valid for 10 minutes. If you specify a function version, only details that are specific to that version are returned. */
export const makeGetFunction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(getFunctionOperation()),
  );

/** Returns the code signing configuration for the specified function. */
export const makeGetFunctionCodeSigningConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(getFunctionCodeSigningConfigOperation()),
  );

/** Returns details about the reserved concurrency configuration for a function. To set a concurrency limit for a function, use PutFunctionConcurrency. */
export const makeGetFunctionConcurrency = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(getFunctionConcurrencyOperation()),
  );

/** Returns the version-specific settings of a Lambda Event Function or version. The output includes only options that can vary between versions of a function. To modify these settings, use UpdateFunctionConfiguration. */
export const makeGetFunctionConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(getFunctionConfigurationOperation()),
  );

/** Retrieves the configuration for asynchronous invocation for a function, version, or alias. */
export const makeGetFunctionEventInvokeConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(getFunctionEventInvokeConfigOperation()),
  );

/** Returns your function's recursive loop detection configuration. */
export const makeGetFunctionRecursionConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(getFunctionRecursionConfigOperation()),
  );

/** Retrieves the scaling configuration for a Lambda Managed Instances function. */
export const makeGetFunctionScalingConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(getFunctionScalingConfigOperation()),
  );

/** Returns details about a Lambda function URL. */
export const makeGetFunctionUrlConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(getFunctionUrlConfigOperation()),
  );

/** Gets information about an Lambda layer resource, including its state and description. To get information about a version of the layer, use GetLayerVersion. */
export const makeGetLayer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(getLayerOperation()),
  );

/** Returns information about a version of an Lambda layer, with a link to download the layer archive that's valid for 10 minutes. */
export const makeGetLayerVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(getLayerVersionOperation()),
  );

/** Returns information about a version of an Lambda layer, with a link to download the layer archive that's valid for 10 minutes. */
export const makeGetLayerVersionByArn = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(getLayerVersionByArnOperation()),
  );

/** Returns the permission policy for a version of an Lambda layer. For more information, see AddLayerVersionPermission. */
export const makeGetLayerVersionPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(getLayerVersionPolicyOperation()),
  );

/** Returns the resource-based IAM policy for a function, version, or alias. */
export const makeGetPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(getPolicyOperation()),
  );

/** Retrieves the provisioned concurrency configuration for a function's alias or version. */
export const makeGetProvisionedConcurrencyConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(
      getProvisionedConcurrencyConfigOperation(),
    ),
  );

/** Retrieves the resource-based policy attached to a Lambda resource. */
export const makeGetResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(getResourcePolicyOperation()),
  );

/** Retrieves the runtime management configuration for a function's version. If the runtime update mode is Manual, this includes the ARN of the runtime version and the runtime update mode. If the runtime update mode is Auto or Function update, this includes the runtime update mode and null is returned for the ARN. For more information, see Runtime updates. */
export const makeGetRuntimeManagementConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(getRuntimeManagementConfigOperation()),
  );

/** Invokes a Lambda Event Function. You can invoke a function synchronously (and wait for the response), or asynchronously. By default, Lambda invokes your function synchronously (i.e. theInvocationType is RequestResponse). To invoke a function asynchronously, set InvocationType to Event. Lambda passes the ClientContext object to your function for synchronous invocations only. */
export const makeInvoke = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(invokeOperation()),
  );

/** For asynchronous function invocation, use Invoke. */
export const makeInvokeAsync = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(invokeAsyncOperation()),
  );

/** Configure your Lambda Event Functions to stream response payloads back to clients. For more information, see Configuring a Lambda function to stream responses. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
export const makeInvokeWithResponseStream = () =>
  map(AwsClient, (aws) =>
    flow(
      aws.bindEventStreamResponseOperation(lambdaService)(
        invokeWithResponseStreamOperation(),
        Union([
          Struct({
            eventType: Literal("InvokeComplete"),
            payload: awsJsonEventPayload(InvokeWithResponseStreamCompleteEvent),
          }),
          Struct({
            eventType: Literal("PayloadChunk"),
            payload: awsHttpBlobBody("Payload"),
          }),
        ]).pipe(toTaggedUnion("eventType")),
        readAwsEventStream,
      ),
      map((response) =>
        assign(response.headers, {
          EventStream: response.body,
          StatusCode: response.status,
        }),
      ),
    ),
  );

/** Returns a list of aliases for a Lambda Event Function. This call returns one page. Use listAliasesPages to read subsequent pages. */
export const makeListAliases = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(listAliasesOperation()),
  );

/** Returns a list of capacity providers in your account. This call returns one page. Use listCapacityProvidersPages to read subsequent pages. */
export const makeListCapacityProviders = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(listCapacityProvidersOperation()),
  );

/** Returns a list of code signing configurations. A request returns up to 10,000 configurations per call. You can use the MaxItems parameter to return fewer configurations per call. This call returns one page. Use listCodeSigningConfigsPages to read subsequent pages. */
export const makeListCodeSigningConfigs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(listCodeSigningConfigsOperation()),
  );

/** Returns the jobs for a Lambda durable function, newest first. You can filter the results by job status, job type, and whether the job is a dry run. This call returns one page. Use listDurableExecutionJobsPages to read subsequent pages. */
export const makeListDurableExecutionJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(listDurableExecutionJobsOperation()),
  );

/** Returns a list of durable executions for a specified Lambda function. You can filter the results by execution name, status, and start time range. This API supports pagination for large result sets. This call returns one page. Use listDurableExecutionsByFunctionPages to read subsequent pages. */
export const makeListDurableExecutionsByFunction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(
      listDurableExecutionsByFunctionOperation(),
    ),
  );

/** Lists event source mappings. Specify an EventSourceArn to show only event source mappings for a single event source. This call returns one page. Use listEventSourceMappingsPages to read subsequent pages. */
export const makeListEventSourceMappings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(listEventSourceMappingsOperation()),
  );

/** Retrieves a list of configurations for asynchronous invocation for a Lambda Event Function. To retrieve more configurations, use the Marker parameter. This call returns one page. Use listFunctionEventInvokeConfigsPages to read subsequent pages. */
export const makeListFunctionEventInvokeConfigs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(listFunctionEventInvokeConfigsOperation()),
  );

/** Returns a list of Lambda function URLs for the specified function. This call returns one page. Use listFunctionUrlConfigsPages to read subsequent pages. */
export const makeListFunctionUrlConfigs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(listFunctionUrlConfigsOperation()),
  );

/** Returns a list of function versions that are configured to use a specific capacity provider. This call returns one page. Use listFunctionVersionsByCapacityProviderPages to read subsequent pages. */
export const makeListFunctionVersionsByCapacityProvider = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(
      listFunctionVersionsByCapacityProviderOperation(),
    ),
  );

/** Returns a list of Lambda Event Functions, with the version-specific configuration of each. Lambda returns up to 50 functions per call. This call returns one page. Use listFunctionsPages to read subsequent pages. */
export const makeListFunctions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(listFunctionsOperation()),
  );

/** List the functions that use the specified code signing configuration. You can use this method prior to deleting a code signing configuration, to verify that no functions are using it. This call returns one page. Use listFunctionsByCodeSigningConfigPages to read subsequent pages. */
export const makeListFunctionsByCodeSigningConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(
      listFunctionsByCodeSigningConfigOperation(),
    ),
  );

/** Lists the versions of an Lambda layer. Versions that have been deleted aren't listed. Specify a runtime identifier to list only versions that indicate that they're compatible with that runtime. Specify a compatible architecture to include only layer versions that are compatible with that architecture. This call returns one page. Use listLayerVersionsPages to read subsequent pages. */
export const makeListLayerVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(listLayerVersionsOperation()),
  );

/** Lists Lambda layers and shows information about the latest version of each. Specify a runtime identifier to list only layers that indicate that they're compatible with that runtime. Specify a compatible architecture to include only layers that are compatible with that instruction set architecture. This call returns one page. Use listLayersPages to read subsequent pages. */
export const makeListLayers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(listLayersOperation()),
  );

/** Retrieves a list of provisioned concurrency configurations for a function. This call returns one page. Use listProvisionedConcurrencyConfigsPages to read subsequent pages. */
export const makeListProvisionedConcurrencyConfigs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(
      listProvisionedConcurrencyConfigsOperation(),
    ),
  );

/** Returns the tags of a function, event source mapping, code signing configuration, capacity provider, network connector, customer-managed runtime, or layer. You can also view function tags with GetFunction. */
export const makeListTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(listTagsOperation()),
  );

/** Returns a list of versions of a Lambda Event Function, with the version-specific configuration of each. Lambda returns up to 50 versions per call. This call returns one page. Use listVersionsByFunctionPages to read subsequent pages. */
export const makeListVersionsByFunction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(listVersionsByFunctionOperation()),
  );

/** Pauses a running durable execution. While an execution is paused, Lambda doesn't invoke your function, but pending operations such as waits and callbacks continue to complete. Success means AWS accepted the request. */
export const makePauseDurableExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(pauseDurableExecutionOperation()),
  );

/** Creates an Lambda layer from a ZIP archive. Each time you call PublishLayerVersion with the same layer name, a new version is created. */
export const makePublishLayerVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(publishLayerVersionOperation()),
  );

/** Creates a version from the current code and configuration of a Lambda Event Function. Use versions to create a snapshot of your function code and configuration that doesn't change. */
export const makePublishVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(publishVersionOperation()),
  );

/** Update the code signing configuration for the function. Changes to the code signing configuration take effect the next time a user tries to deploy a code package to the function. */
export const makePutFunctionCodeSigningConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(putFunctionCodeSigningConfigOperation()),
  );

/** Sets the maximum number of simultaneous executions for a Lambda Event Function, and reserves capacity for that concurrency level. */
export const makePutFunctionConcurrency = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(putFunctionConcurrencyOperation()),
  );

/** Configures options for asynchronous invocation on a function, version, or alias. If a configuration already exists for a function, version, or alias, this operation overwrites it. If you exclude any settings, they are removed. To set one option without affecting existing settings for other options, use UpdateFunctionEventInvokeConfig. */
export const makePutFunctionEventInvokeConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(putFunctionEventInvokeConfigOperation()),
  );

/** Sets the recursive loop detection configuration for a Lambda Event Function. */
export const makePutFunctionRecursionConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(putFunctionRecursionConfigOperation()),
  );

/** Sets the scaling configuration for a Lambda Managed Instances function. The scaling configuration defines the minimum and maximum number of execution environments that can be provisioned for the function, allowing you to control scaling behavior and resource allocation. */
export const makePutFunctionScalingConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(putFunctionScalingConfigOperation()),
  );

/** Adds a provisioned concurrency configuration to a function's alias or version. */
export const makePutProvisionedConcurrencyConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(
      putProvisionedConcurrencyConfigOperation(),
    ),
  );

/** Adds a resource-based policy to a Lambda resource. Resource-based policies grant access to other Amazon Web Services accounts, organizations, or services. Resource-based policies apply to a single Lambda resource (for example, a function, function version, or function alias). */
export const makePutResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(putResourcePolicyOperation()),
  );

/** Sets the runtime management configuration for a function's version. For more information, see Runtime updates. */
export const makePutRuntimeManagementConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(putRuntimeManagementConfigOperation()),
  );

/** Removes a statement from the permissions policy for a version of an Lambda layer. For more information, see AddLayerVersionPermission. Success means AWS accepted the request. */
export const makeRemoveLayerVersionPermission = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(removeLayerVersionPermissionOperation()),
  );

/** Revokes function-use permission from an Amazon Web Services service or another Amazon Web Services account. You can get the ID of the statement from the output of GetPolicy. Success means AWS accepted the request. */
export const makeRemovePermission = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(removePermissionOperation()),
  );

/** Resumes a paused durable execution. If the pause interrupted an invocation, or an operation completed while the execution was paused, Lambda invokes your function. Otherwise, the execution continues to wait for its pending operations. Success means AWS accepted the request. */
export const makeResumeDurableExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(resumeDurableExecutionOperation()),
  );

/** Sends a failure response for a callback operation in a durable execution. Use this API when an external system cannot complete a callback operation successfully. Success means AWS accepted the request. */
export const makeSendDurableExecutionCallbackFailure = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(
      sendDurableExecutionCallbackFailureOperation(),
    ),
  );

/** Sends a heartbeat signal for a long-running callback operation to prevent timeout. Use this API to extend the callback timeout period while the external operation is still in progress. Success means AWS accepted the request. */
export const makeSendDurableExecutionCallbackHeartbeat = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(
      sendDurableExecutionCallbackHeartbeatOperation(),
    ),
  );

/** Sends a successful completion response for a callback operation in a durable execution. Use this API when an external system has successfully completed a callback operation. Success means AWS accepted the request. */
export const makeSendDurableExecutionCallbackSuccess = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(
      sendDurableExecutionCallbackSuccessOperation(),
    ),
  );

/** Stops a running or paused durable execution. The execution transitions to STOPPED status and cannot be resumed. Any in-progress operations are terminated. */
export const makeStopDurableExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(stopDurableExecutionOperation()),
  );

/** Starts a durable execution job that stops the durable executions of a Lambda durable function that match the filters. Stopped executions change to STOPPED and can't be resumed. You get a job ID back right away. To track the job, call GetDurableExecutionJob, and to stop it, call CancelDurableExecutionJob. */
export const makeStopDurableExecutionsByFunction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(
      stopDurableExecutionsByFunctionOperation(),
    ),
  );

/** Adds tags to a function, event source mapping, code signing configuration, capacity provider, network connector, customer-managed runtime, or layer. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(tagResourceOperation()),
  );

/** Removes tags from a function, event source mapping, code signing configuration, capacity provider, network connector, customer-managed runtime, or layer. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(untagResourceOperation()),
  );

/** Updates the configuration of a Lambda Event Function alias. */
export const makeUpdateAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(updateAliasOperation()),
  );

/** Updates the configuration of an existing capacity provider. */
export const makeUpdateCapacityProvider = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(updateCapacityProviderOperation()),
  );

/** Update the code signing configuration. Changes to the code signing configuration take effect the next time a user tries to deploy a code package to the function. */
export const makeUpdateCodeSigningConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(updateCodeSigningConfigOperation()),
  );

/** Updates an event source mapping. You can change the function that Lambda invokes, or pause invocation and resume later from the same location. */
export const makeUpdateEventSourceMapping = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(updateEventSourceMappingOperation()),
  );

/** Updates a Lambda Event Function's code. If code signing is enabled for the function, the code package must be signed by a trusted publisher. For more information, see Configuring code signing for Lambda. */
export const makeUpdateFunctionCode = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(updateFunctionCodeOperation()),
  );

/** Modifies the version-specific settings of a Lambda Event Function. */
export const makeUpdateFunctionConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(updateFunctionConfigurationOperation()),
  );

/** Updates the configuration for asynchronous invocation for a function, version, or alias. */
export const makeUpdateFunctionEventInvokeConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(
      updateFunctionEventInvokeConfigOperation(),
    ),
  );

/** Updates the configuration for a function URL of a Lambda Event Function. */
export const makeUpdateFunctionUrlConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(updateFunctionUrlConfigOperation()),
  );

/** Updates the description of an Lambda layer resource. The layer must be in the Active state. To change the layer's tags, use TagResource. */
export const makeUpdateLayer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(updateLayerOperation()),
  );

/** The makeLambdaClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeLambdaClient = /* @__PURE__ */ map(AwsClient, (aws) => {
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
  const listDurableExecutionJobsOperationDefinition =
    listDurableExecutionJobsOperation();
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
    /** Cancels a job. The job status changes to CANCELLING, and then to CANCELLED. If the job finishes before Lambda processes the cancellation, its status changes to COMPLETED, FAILED, or TIMED_OUT instead. Executions that the job already stopped stay stopped. */
    cancelDurableExecutionJob: bindOperation(
      cancelDurableExecutionJobOperation(),
    ),
    /** Saves the progress of a durable function execution during runtime. This API is used by the Lambda durable functions SDK to checkpoint completed steps and schedule asynchronous operations. You typically don't need to call this API directly as the SDK handles checkpointing automatically. */
    checkpointDurableExecution: bindOperation(
      checkpointDurableExecutionOperation(),
    ),
    /** Creates an alias for a Lambda Event Function version. Use aliases to provide clients with a function identifier that you can update to invoke a different version. */
    createAlias: bindOperation(createAliasOperation()),
    /** Creates a capacity provider that manages compute resources for Lambda Event Functions */
    createCapacityProvider: bindOperation(createCapacityProviderOperation()),
    /** Creates a code signing configuration. A code signing configuration defines a list of allowed signing profiles and defines the code-signing validation policy (action to be taken if deployment validation checks fail). */
    createCodeSigningConfig: bindOperation(createCodeSigningConfigOperation()),
    /** Creates a mapping between an event source and an Lambda Event Function. Lambda reads items from the event source and invokes the function. */
    createEventSourceMapping: bindOperation(
      createEventSourceMappingOperation(),
    ),
    /** Creates a Lambda Event Function. To create a function, you need a deployment package and an execution role. The deployment package is a .zip file archive or container image that contains your function code. The execution role grants the function permission to use Amazon Web Services services, such as Amazon CloudWatch Logs for log streaming and X-Ray for request tracing. */
    createFunction: bindOperation(createFunctionOperation()),
    /** Creates a Lambda function URL with the specified configuration parameters. A function URL is a dedicated HTTP(S) endpoint that you can use to invoke your function. */
    createFunctionUrlConfig: bindOperation(createFunctionUrlConfigOperation()),
    /** Creates an Lambda layer resource. You can add a description and tags to the layer. You can use tags with attribute-based access control (ABAC) to control access to the layer and its versions. For more information, see Define permissions based on attributes with ABAC authorization. To add a version to the layer, use PublishLayerVersion. */
    createLayer: bindOperation(createLayerOperation()),
    /** Deletes a Lambda Event Function alias. Success means AWS accepted the request. */
    deleteAlias: bindOperation(deleteAliasOperation()),
    /** Deletes a capacity provider. You cannot delete a capacity provider that is currently being used by Lambda functions. */
    deleteCapacityProvider: bindOperation(deleteCapacityProviderOperation()),
    /** Deletes the code signing configuration. You can delete the code signing configuration only if no function is using it. Success means AWS accepted the request. */
    deleteCodeSigningConfig: bindOperation(deleteCodeSigningConfigOperation()),
    /** Deletes a completed Lambda durable execution and its data. The execution must be in a terminal state (SUCCEEDED, FAILED, STOPPED, or TIMED_OUT). Otherwise, this operation returns a ResourceConflictException. */
    deleteDurableExecution: bindOperation(deleteDurableExecutionOperation()),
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
    deleteFunctionUrlConfig: bindOperation(deleteFunctionUrlConfigOperation()),
    /** Deletes an Lambda layer resource and all of its versions. Lambda also deletes the permissions of each version and the tags of the layer. */
    deleteLayer: bindOperation(deleteLayerOperation()),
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
    /** Returns details about a job, including its status. For a StopDurableExecutionsByFunction job, the response also includes the filters that you specified and how many executions the job has stopped. Lambda keeps a job for at least 90 days after it finishes. */
    getDurableExecutionJob: bindOperation(getDurableExecutionJobOperation()),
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
    /** Gets information about an Lambda layer resource, including its state and description. To get information about a version of the layer, use GetLayerVersion. */
    getLayer: bindOperation(getLayerOperation()),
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
    invokeWithResponseStream: flow(
      bindEventStreamResponseOperation(
        invokeWithResponseStreamOperation(),
        Union([
          Struct({
            eventType: Literal("InvokeComplete"),
            payload: awsJsonEventPayload(InvokeWithResponseStreamCompleteEvent),
          }),
          Struct({
            eventType: Literal("PayloadChunk"),
            payload: awsHttpBlobBody("Payload"),
          }),
        ]).pipe(toTaggedUnion("eventType")),
        readAwsEventStream,
      ),
      map((response) =>
        assign(response.headers, {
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
    /** Returns the jobs for a Lambda durable function, newest first. You can filter the results by job status, job type, and whether the job is a dry run. This call returns one page. Use listDurableExecutionJobsPages to read subsequent pages. */
    listDurableExecutionJobs: bindOperation(
      listDurableExecutionJobsOperationDefinition,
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
    /** Returns the tags of a function, event source mapping, code signing configuration, capacity provider, network connector, customer-managed runtime, or layer. You can also view function tags with GetFunction. */
    listTags: bindOperation(listTagsOperation()),
    /** Returns a list of versions of a Lambda Event Function, with the version-specific configuration of each. Lambda returns up to 50 versions per call. This call returns one page. Use listVersionsByFunctionPages to read subsequent pages. */
    listVersionsByFunction: bindOperation(
      listVersionsByFunctionOperationDefinition,
    ),
    /** Pauses a running durable execution. While an execution is paused, Lambda doesn't invoke your function, but pending operations such as waits and callbacks continue to complete. Success means AWS accepted the request. */
    pauseDurableExecution: bindOperation(pauseDurableExecutionOperation()),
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
    /** Resumes a paused durable execution. If the pause interrupted an invocation, or an operation completed while the execution was paused, Lambda invokes your function. Otherwise, the execution continues to wait for its pending operations. Success means AWS accepted the request. */
    resumeDurableExecution: bindOperation(resumeDurableExecutionOperation()),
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
    /** Stops a running or paused durable execution. The execution transitions to STOPPED status and cannot be resumed. Any in-progress operations are terminated. */
    stopDurableExecution: bindOperation(stopDurableExecutionOperation()),
    /** Starts a durable execution job that stops the durable executions of a Lambda durable function that match the filters. Stopped executions change to STOPPED and can't be resumed. You get a job ID back right away. To track the job, call GetDurableExecutionJob, and to stop it, call CancelDurableExecutionJob. */
    stopDurableExecutionsByFunction: bindOperation(
      stopDurableExecutionsByFunctionOperation(),
    ),
    /** Adds tags to a function, event source mapping, code signing configuration, capacity provider, network connector, customer-managed runtime, or layer. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Removes tags from a function, event source mapping, code signing configuration, capacity provider, network connector, customer-managed runtime, or layer. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Updates the configuration of a Lambda Event Function alias. */
    updateAlias: bindOperation(updateAliasOperation()),
    /** Updates the configuration of an existing capacity provider. */
    updateCapacityProvider: bindOperation(updateCapacityProviderOperation()),
    /** Update the code signing configuration. Changes to the code signing configuration take effect the next time a user tries to deploy a code package to the function. */
    updateCodeSigningConfig: bindOperation(updateCodeSigningConfigOperation()),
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
    updateFunctionUrlConfig: bindOperation(updateFunctionUrlConfigOperation()),
    /** Updates the description of an Lambda layer resource. The layer must be in the Active state. To change the layer's tags, use TagResource. */
    updateLayer: bindOperation(updateLayerOperation()),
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
    listDurableExecutionJobsPages: bindOperationPages(
      listDurableExecutionJobsOperationDefinition,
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
});
