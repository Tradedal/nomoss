import { AwsClient } from "@nomoss/aws";
import { awsHttpBlobBody, awsHttpBlobRequest } from "@nomoss/aws/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import { HttpApiSchema } from "effect/http-api";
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

const lambdaErrors = {
  InvalidParameterValueException: {
    name: "InvalidParameterValueException",
    retryable: null,
    schema: Schemas.InvalidParameterValueException,
  },
  PolicyLengthExceededException: {
    name: "PolicyLengthExceededException",
    retryable: null,
    schema: Schemas.PolicyLengthExceededException,
  },
  PreconditionFailedException: {
    name: "PreconditionFailedException",
    retryable: null,
    schema: Schemas.PreconditionFailedException,
  },
  PublicPolicyException: {
    name: "PublicPolicyException",
    retryable: null,
    schema: Schemas.PublicPolicyException,
  },
  ResourceConflictException: {
    name: "ResourceConflictException",
    retryable: null,
    schema: Schemas.ResourceConflictException,
  },
  ResourceNotFoundException: {
    name: "ResourceNotFoundException",
    retryable: null,
    schema: Schemas.ResourceNotFoundException,
  },
  ServiceException: {
    name: "ServiceException",
    retryable: null,
    schema: Schemas.ServiceException,
  },
  TooManyRequestsException: {
    name: "TooManyRequestsException",
    retryable: null,
    schema: Schemas.TooManyRequestsException,
  },
  CodeSigningConfigNotFoundException: {
    name: "CodeSigningConfigNotFoundException",
    retryable: null,
    schema: Schemas.CodeSigningConfigNotFoundException,
  },
  CodeStorageExceededException: {
    name: "CodeStorageExceededException",
    retryable: null,
    schema: Schemas.CodeStorageExceededException,
  },
  CodeVerificationFailedException: {
    name: "CodeVerificationFailedException",
    retryable: null,
    schema: Schemas.CodeVerificationFailedException,
  },
  FunctionVersionsPerCapacityProviderLimitExceededException: {
    name: "FunctionVersionsPerCapacityProviderLimitExceededException",
    retryable: null,
    schema: Schemas.FunctionVersionsPerCapacityProviderLimitExceededException,
  },
  InvalidCodeSignatureException: {
    name: "InvalidCodeSignatureException",
    retryable: null,
    schema: Schemas.InvalidCodeSignatureException,
  },
  CodeArtifactUserDeletedException: {
    name: "CodeArtifactUserDeletedException",
    retryable: null,
    schema: Schemas.CodeArtifactUserDeletedException,
  },
  CodeArtifactUserFailedException: {
    name: "CodeArtifactUserFailedException",
    retryable: null,
    schema: Schemas.CodeArtifactUserFailedException,
  },
  CodeArtifactUserPendingException: {
    name: "CodeArtifactUserPendingException",
    retryable: null,
    schema: Schemas.CodeArtifactUserPendingException,
  },
  DurableExecutionAlreadyStartedException: {
    name: "DurableExecutionAlreadyStartedException",
    retryable: null,
    schema: Schemas.DurableExecutionAlreadyStartedException,
  },
  EC2AccessDeniedException: {
    name: "EC2AccessDeniedException",
    retryable: null,
    schema: Schemas.EC2AccessDeniedException,
  },
  EC2ThrottledException: {
    name: "EC2ThrottledException",
    retryable: null,
    schema: Schemas.EC2ThrottledException,
  },
  EC2UnexpectedException: {
    name: "EC2UnexpectedException",
    retryable: null,
    schema: Schemas.EC2UnexpectedException,
  },
  EFSIOException: {
    name: "EFSIOException",
    retryable: null,
    schema: Schemas.EFSIOException,
  },
  EFSMountConnectivityException: {
    name: "EFSMountConnectivityException",
    retryable: null,
    schema: Schemas.EFSMountConnectivityException,
  },
  EFSMountFailureException: {
    name: "EFSMountFailureException",
    retryable: null,
    schema: Schemas.EFSMountFailureException,
  },
  EFSMountTimeoutException: {
    name: "EFSMountTimeoutException",
    retryable: null,
    schema: Schemas.EFSMountTimeoutException,
  },
  ENILimitReachedException: {
    name: "ENILimitReachedException",
    retryable: null,
    schema: Schemas.ENILimitReachedException,
  },
  ENINotReadyException: {
    name: "ENINotReadyException",
    retryable: null,
    schema: Schemas.ENINotReadyException,
  },
  InvalidRequestContentException: {
    name: "InvalidRequestContentException",
    retryable: null,
    schema: Schemas.InvalidRequestContentException,
  },
  InvalidRuntimeException: {
    name: "InvalidRuntimeException",
    retryable: null,
    schema: Schemas.InvalidRuntimeException,
  },
  InvalidSecurityGroupIDException: {
    name: "InvalidSecurityGroupIDException",
    retryable: null,
    schema: Schemas.InvalidSecurityGroupIDException,
  },
  InvalidSubnetIDException: {
    name: "InvalidSubnetIDException",
    retryable: null,
    schema: Schemas.InvalidSubnetIDException,
  },
  InvalidZipFileException: {
    name: "InvalidZipFileException",
    retryable: null,
    schema: Schemas.InvalidZipFileException,
  },
  KMSAccessDeniedException: {
    name: "KMSAccessDeniedException",
    retryable: null,
    schema: Schemas.KMSAccessDeniedException,
  },
  KMSDisabledException: {
    name: "KMSDisabledException",
    retryable: null,
    schema: Schemas.KMSDisabledException,
  },
  KMSInvalidStateException: {
    name: "KMSInvalidStateException",
    retryable: null,
    schema: Schemas.KMSInvalidStateException,
  },
  KMSNotFoundException: {
    name: "KMSNotFoundException",
    retryable: null,
    schema: Schemas.KMSNotFoundException,
  },
  ModeNotSupportedException: {
    name: "ModeNotSupportedException",
    retryable: null,
    schema: Schemas.ModeNotSupportedException,
  },
  NoPublishedVersionException: {
    name: "NoPublishedVersionException",
    retryable: null,
    schema: Schemas.NoPublishedVersionException,
  },
  RecursiveInvocationException: {
    name: "RecursiveInvocationException",
    retryable: null,
    schema: Schemas.RecursiveInvocationException,
  },
  RequestTooLargeException: {
    name: "RequestTooLargeException",
    retryable: null,
    schema: Schemas.RequestTooLargeException,
  },
  ResourceNotReadyException: {
    name: "ResourceNotReadyException",
    retryable: null,
    schema: Schemas.ResourceNotReadyException,
  },
  S3FilesMountConnectivityException: {
    name: "S3FilesMountConnectivityException",
    retryable: null,
    schema: Schemas.S3FilesMountConnectivityException,
  },
  S3FilesMountFailureException: {
    name: "S3FilesMountFailureException",
    retryable: null,
    schema: Schemas.S3FilesMountFailureException,
  },
  S3FilesMountTimeoutException: {
    name: "S3FilesMountTimeoutException",
    retryable: null,
    schema: Schemas.S3FilesMountTimeoutException,
  },
  SerializedRequestEntityTooLargeException: {
    name: "SerializedRequestEntityTooLargeException",
    retryable: null,
    schema: Schemas.SerializedRequestEntityTooLargeException,
  },
  ServiceQuotaExceededException: {
    name: "ServiceQuotaExceededException",
    retryable: null,
    schema: Schemas.ServiceQuotaExceededException,
  },
  SnapStartException: {
    name: "SnapStartException",
    retryable: null,
    schema: Schemas.SnapStartException,
  },
  SnapStartNotReadyException: {
    name: "SnapStartNotReadyException",
    retryable: null,
    schema: Schemas.SnapStartNotReadyException,
  },
  SnapStartRegenerationFailureException: {
    name: "SnapStartRegenerationFailureException",
    retryable: null,
    schema: Schemas.SnapStartRegenerationFailureException,
  },
  SnapStartTimeoutException: {
    name: "SnapStartTimeoutException",
    retryable: null,
    schema: Schemas.SnapStartTimeoutException,
  },
  SubnetIPAddressLimitReachedException: {
    name: "SubnetIPAddressLimitReachedException",
    retryable: null,
    schema: Schemas.SubnetIPAddressLimitReachedException,
  },
  UnsupportedMediaTypeException: {
    name: "UnsupportedMediaTypeException",
    retryable: null,
    schema: Schemas.UnsupportedMediaTypeException,
  },
};

const addPermissionOperation = {
  name: "AddPermission",
  method: "POST",
  path: "/2015-03-31/functions/:FunctionName/policy",
  rest: {
    status: 201,
  },
  requestFields: {
    params: Schemas.AddPermissionRequest.mapFields(
      Fx.Struct.pick(["FunctionName"]),
    ),
    query: Schemas.AddPermissionRequest.mapFields(
      Fx.Struct.pick(["Qualifier"]),
    ),
    payload: Schemas.AddPermissionRequest.mapFields(
      Fx.Struct.pick([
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
    lambdaErrors.InvalidParameterValueException,
    lambdaErrors.PolicyLengthExceededException,
    lambdaErrors.PreconditionFailedException,
    lambdaErrors.PublicPolicyException,
    lambdaErrors.ResourceConflictException,
    lambdaErrors.ResourceNotFoundException,
    lambdaErrors.ServiceException,
    lambdaErrors.TooManyRequestsException,
  ],
} as const;

const createFunctionOperation = {
  name: "CreateFunction",
  method: "POST",
  path: "/2015-03-31/functions",
  rest: {
    status: 201,
  },
  requestFields: {
    payload: Schemas.CreateFunctionRequest.mapFields(
      Fx.Struct.pick([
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
    lambdaErrors.CodeSigningConfigNotFoundException,
    lambdaErrors.CodeStorageExceededException,
    lambdaErrors.CodeVerificationFailedException,
    lambdaErrors.FunctionVersionsPerCapacityProviderLimitExceededException,
    lambdaErrors.InvalidCodeSignatureException,
    lambdaErrors.InvalidParameterValueException,
    lambdaErrors.ResourceConflictException,
    lambdaErrors.ResourceNotFoundException,
    lambdaErrors.ServiceException,
    lambdaErrors.TooManyRequestsException,
  ],
} as const;

const deleteFunctionOperation = {
  name: "DeleteFunction",
  method: "DELETE",
  path: "/2015-03-31/functions/:FunctionName",
  rest: {
    status: 204,
  },
  requestFields: {
    params: Schemas.DeleteFunctionRequest.mapFields(
      Fx.Struct.pick(["FunctionName"]),
    ),
    query: Schemas.DeleteFunctionRequest.mapFields(
      Fx.Struct.pick(["Qualifier"]),
    ),
  },
  input: Schemas.DeleteFunctionRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    lambdaErrors.InvalidParameterValueException,
    lambdaErrors.ResourceConflictException,
    lambdaErrors.ResourceNotFoundException,
    lambdaErrors.ServiceException,
    lambdaErrors.TooManyRequestsException,
  ],
} as const;

const deleteFunctionCodeSigningConfigOperation = {
  name: "DeleteFunctionCodeSigningConfig",
  method: "DELETE",
  path: "/2020-06-30/functions/:FunctionName/code-signing-config",
  rest: {
    status: 204,
  },
  requestFields: {
    params: Schemas.DeleteFunctionCodeSigningConfigRequest.mapFields(
      Fx.Struct.pick(["FunctionName"]),
    ),
  },
  input: Schemas.DeleteFunctionCodeSigningConfigRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    lambdaErrors.CodeSigningConfigNotFoundException,
    lambdaErrors.InvalidParameterValueException,
    lambdaErrors.ResourceConflictException,
    lambdaErrors.ResourceNotFoundException,
    lambdaErrors.ServiceException,
    lambdaErrors.TooManyRequestsException,
  ],
} as const;

const deleteFunctionConcurrencyOperation = {
  name: "DeleteFunctionConcurrency",
  method: "DELETE",
  path: "/2017-10-31/functions/:FunctionName/concurrency",
  rest: {
    status: 204,
  },
  requestFields: {
    params: Schemas.DeleteFunctionConcurrencyRequest.mapFields(
      Fx.Struct.pick(["FunctionName"]),
    ),
  },
  input: Schemas.DeleteFunctionConcurrencyRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    lambdaErrors.InvalidParameterValueException,
    lambdaErrors.ResourceConflictException,
    lambdaErrors.ResourceNotFoundException,
    lambdaErrors.ServiceException,
    lambdaErrors.TooManyRequestsException,
  ],
} as const;

const deleteFunctionEventInvokeConfigOperation = {
  name: "DeleteFunctionEventInvokeConfig",
  method: "DELETE",
  path: "/2019-09-25/functions/:FunctionName/event-invoke-config",
  rest: {
    status: 204,
  },
  requestFields: {
    params: Schemas.DeleteFunctionEventInvokeConfigRequest.mapFields(
      Fx.Struct.pick(["FunctionName"]),
    ),
    query: Schemas.DeleteFunctionEventInvokeConfigRequest.mapFields(
      Fx.Struct.pick(["Qualifier"]),
    ),
  },
  input: Schemas.DeleteFunctionEventInvokeConfigRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    lambdaErrors.InvalidParameterValueException,
    lambdaErrors.ResourceConflictException,
    lambdaErrors.ResourceNotFoundException,
    lambdaErrors.ServiceException,
    lambdaErrors.TooManyRequestsException,
  ],
} as const;

const getFunctionCodeSigningConfigOperation = {
  name: "GetFunctionCodeSigningConfig",
  method: "GET",
  path: "/2020-06-30/functions/:FunctionName/code-signing-config",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.GetFunctionCodeSigningConfigRequest.mapFields(
      Fx.Struct.pick(["FunctionName"]),
    ),
  },
  input: Schemas.GetFunctionCodeSigningConfigRequest,
  output: Schemas.GetFunctionCodeSigningConfigResponseContent,
  errors: [
    lambdaErrors.CodeSigningConfigNotFoundException,
    lambdaErrors.InvalidParameterValueException,
    lambdaErrors.ResourceNotFoundException,
    lambdaErrors.ServiceException,
    lambdaErrors.TooManyRequestsException,
  ],
} as const;

const getFunctionConcurrencyOperation = {
  name: "GetFunctionConcurrency",
  method: "GET",
  path: "/2019-09-30/functions/:FunctionName/concurrency",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.GetFunctionConcurrencyRequest.mapFields(
      Fx.Struct.pick(["FunctionName"]),
    ),
  },
  input: Schemas.GetFunctionConcurrencyRequest,
  output: Schemas.GetFunctionConcurrencyResponseContent,
  errors: [
    lambdaErrors.InvalidParameterValueException,
    lambdaErrors.ResourceNotFoundException,
    lambdaErrors.ServiceException,
    lambdaErrors.TooManyRequestsException,
  ],
} as const;

const getFunctionConfigurationOperation = {
  name: "GetFunctionConfiguration",
  method: "GET",
  path: "/2015-03-31/functions/:FunctionName/configuration",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.GetFunctionConfigurationRequest.mapFields(
      Fx.Struct.pick(["FunctionName"]),
    ),
    query: Schemas.GetFunctionConfigurationRequest.mapFields(
      Fx.Struct.pick(["Qualifier"]),
    ),
  },
  input: Schemas.GetFunctionConfigurationRequest,
  output: Schemas.GetFunctionConfigurationResponseContent,
  errors: [
    lambdaErrors.InvalidParameterValueException,
    lambdaErrors.ResourceNotFoundException,
    lambdaErrors.ServiceException,
    lambdaErrors.TooManyRequestsException,
  ],
} as const;

const getFunctionEventInvokeConfigOperation = {
  name: "GetFunctionEventInvokeConfig",
  method: "GET",
  path: "/2019-09-25/functions/:FunctionName/event-invoke-config",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.GetFunctionEventInvokeConfigRequest.mapFields(
      Fx.Struct.pick(["FunctionName"]),
    ),
    query: Schemas.GetFunctionEventInvokeConfigRequest.mapFields(
      Fx.Struct.pick(["Qualifier"]),
    ),
  },
  input: Schemas.GetFunctionEventInvokeConfigRequest,
  output: Schemas.GetFunctionEventInvokeConfigResponseContent,
  errors: [
    lambdaErrors.InvalidParameterValueException,
    lambdaErrors.ResourceNotFoundException,
    lambdaErrors.ServiceException,
    lambdaErrors.TooManyRequestsException,
  ],
} as const;

const getFunctionRecursionConfigOperation = {
  name: "GetFunctionRecursionConfig",
  method: "GET",
  path: "/2024-08-31/functions/:FunctionName/recursion-config",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.GetFunctionRecursionConfigRequest.mapFields(
      Fx.Struct.pick(["FunctionName"]),
    ),
  },
  input: Schemas.GetFunctionRecursionConfigRequest,
  output: Schemas.GetFunctionRecursionConfigResponseContent,
  errors: [
    lambdaErrors.InvalidParameterValueException,
    lambdaErrors.ResourceNotFoundException,
    lambdaErrors.ServiceException,
    lambdaErrors.TooManyRequestsException,
  ],
} as const;

const getFunctionScalingConfigOperation = {
  name: "GetFunctionScalingConfig",
  method: "GET",
  path: "/2025-11-30/functions/:FunctionName/function-scaling-config",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.GetFunctionScalingConfigRequest.mapFields(
      Fx.Struct.pick(["FunctionName"]),
    ),
    query: Schemas.GetFunctionScalingConfigRequest.mapFields(
      Fx.Struct.pick(["Qualifier"]),
    ),
  },
  input: Schemas.GetFunctionScalingConfigRequest,
  output: Schemas.GetFunctionScalingConfigResponseContent,
  errors: [
    lambdaErrors.InvalidParameterValueException,
    lambdaErrors.ResourceNotFoundException,
    lambdaErrors.ServiceException,
    lambdaErrors.TooManyRequestsException,
  ],
} as const;

const getPolicyOperation = {
  name: "GetPolicy",
  method: "GET",
  path: "/2015-03-31/functions/:FunctionName/policy",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.GetPolicyRequest.mapFields(
      Fx.Struct.pick(["FunctionName"]),
    ),
    query: Schemas.GetPolicyRequest.mapFields(Fx.Struct.pick(["Qualifier"])),
  },
  input: Schemas.GetPolicyRequest,
  output: Schemas.GetPolicyResponseContent,
  errors: [
    lambdaErrors.InvalidParameterValueException,
    lambdaErrors.ResourceNotFoundException,
    lambdaErrors.ServiceException,
    lambdaErrors.TooManyRequestsException,
  ],
} as const;

const getRuntimeManagementConfigOperation = {
  name: "GetRuntimeManagementConfig",
  method: "GET",
  path: "/2021-07-20/functions/:FunctionName/runtime-management-config",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.GetRuntimeManagementConfigRequest.mapFields(
      Fx.Struct.pick(["FunctionName"]),
    ),
    query: Schemas.GetRuntimeManagementConfigRequest.mapFields(
      Fx.Struct.pick(["Qualifier"]),
    ),
  },
  input: Schemas.GetRuntimeManagementConfigRequest,
  output: Schemas.GetRuntimeManagementConfigResponseContent,
  errors: [
    lambdaErrors.InvalidParameterValueException,
    lambdaErrors.ResourceNotFoundException,
    lambdaErrors.ServiceException,
    lambdaErrors.TooManyRequestsException,
  ],
} as const;

const invokeOperation = {
  name: "Invoke",
  method: "POST",
  path: "/2015-03-31/functions/:FunctionName/invocations",
  rest: {
    status: 200,
    responseCode: "StatusCode",
  },
  requestFields: {
    params: Schemas.InvocationRequest.mapFields(
      Fx.Struct.pick(["FunctionName"]),
    ),
    query: Schemas.InvocationRequest.mapFields(Fx.Struct.pick(["Qualifier"])),
    headers: Schemas.InvocationRequest.mapFields(
      Fx.Struct.pick([
        "DurableExecutionName",
        "TenantId",
        "ClientContext",
        "InvocationType",
        "LogType",
      ]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
          "x-amz-function-error": Fx.Schema.toCodecStringTree(
            Schemas.InvocationResponse.fields.FunctionError,
          ),
          "x-amz-log-result": Fx.Schema.toCodecStringTree(
            Schemas.InvocationResponse.fields.LogResult,
          ),
          "x-amz-executed-version": Fx.Schema.toCodecStringTree(
            Schemas.InvocationResponse.fields.ExecutedVersion,
          ),
          "x-amz-durable-execution-arn": Fx.Schema.toCodecStringTree(
            Schemas.InvocationResponse.fields.DurableExecutionArn,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              "x-amz-function-error": "FunctionError",
              "x-amz-log-result": "LogResult",
              "x-amz-executed-version": "ExecutedVersion",
              "x-amz-durable-execution-arn": "DurableExecutionArn",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["Payload"]),
          headers: Fx.Struct.renameKeys(value, {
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
    lambdaErrors.CodeArtifactUserDeletedException,
    lambdaErrors.CodeArtifactUserFailedException,
    lambdaErrors.CodeArtifactUserPendingException,
    lambdaErrors.DurableExecutionAlreadyStartedException,
    lambdaErrors.EC2AccessDeniedException,
    lambdaErrors.EC2ThrottledException,
    lambdaErrors.EC2UnexpectedException,
    lambdaErrors.EFSIOException,
    lambdaErrors.EFSMountConnectivityException,
    lambdaErrors.EFSMountFailureException,
    lambdaErrors.EFSMountTimeoutException,
    lambdaErrors.ENILimitReachedException,
    lambdaErrors.ENINotReadyException,
    lambdaErrors.InvalidParameterValueException,
    lambdaErrors.InvalidRequestContentException,
    lambdaErrors.InvalidRuntimeException,
    lambdaErrors.InvalidSecurityGroupIDException,
    lambdaErrors.InvalidSubnetIDException,
    lambdaErrors.InvalidZipFileException,
    lambdaErrors.KMSAccessDeniedException,
    lambdaErrors.KMSDisabledException,
    lambdaErrors.KMSInvalidStateException,
    lambdaErrors.KMSNotFoundException,
    lambdaErrors.ModeNotSupportedException,
    lambdaErrors.NoPublishedVersionException,
    lambdaErrors.RecursiveInvocationException,
    lambdaErrors.RequestTooLargeException,
    lambdaErrors.ResourceConflictException,
    lambdaErrors.ResourceNotFoundException,
    lambdaErrors.ResourceNotReadyException,
    lambdaErrors.S3FilesMountConnectivityException,
    lambdaErrors.S3FilesMountFailureException,
    lambdaErrors.S3FilesMountTimeoutException,
    lambdaErrors.SerializedRequestEntityTooLargeException,
    lambdaErrors.ServiceException,
    lambdaErrors.ServiceQuotaExceededException,
    lambdaErrors.SnapStartException,
    lambdaErrors.SnapStartNotReadyException,
    lambdaErrors.SnapStartRegenerationFailureException,
    lambdaErrors.SnapStartTimeoutException,
    lambdaErrors.SubnetIPAddressLimitReachedException,
    lambdaErrors.TooManyRequestsException,
    lambdaErrors.UnsupportedMediaTypeException,
  ],
} as const;

const listTagsOperation = {
  name: "ListTags",
  method: "GET",
  path: "/2017-03-31/tags/:Resource",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.ListTagsRequest.mapFields(Fx.Struct.pick(["Resource"])),
  },
  input: Schemas.ListTagsRequest,
  output: Schemas.ListTagsResponseContent,
  errors: [
    lambdaErrors.InvalidParameterValueException,
    lambdaErrors.ResourceNotFoundException,
    lambdaErrors.ServiceException,
    lambdaErrors.TooManyRequestsException,
  ],
} as const;

const publishVersionOperation = {
  name: "PublishVersion",
  method: "POST",
  path: "/2015-03-31/functions/:FunctionName/versions",
  rest: {
    status: 201,
  },
  requestFields: {
    params: Schemas.PublishVersionRequest.mapFields(
      Fx.Struct.pick(["FunctionName"]),
    ),
    payload: Schemas.PublishVersionRequest.mapFields(
      Fx.Struct.pick(["Description", "CodeSha256", "PublishTo", "RevisionId"]),
    ),
  },
  input: Schemas.PublishVersionRequest,
  output: Schemas.PublishVersionResponseContent,
  errors: [
    lambdaErrors.CodeStorageExceededException,
    lambdaErrors.FunctionVersionsPerCapacityProviderLimitExceededException,
    lambdaErrors.InvalidParameterValueException,
    lambdaErrors.PreconditionFailedException,
    lambdaErrors.ResourceConflictException,
    lambdaErrors.ResourceNotFoundException,
    lambdaErrors.ServiceException,
    lambdaErrors.TooManyRequestsException,
  ],
} as const;

const putFunctionCodeSigningConfigOperation = {
  name: "PutFunctionCodeSigningConfig",
  method: "PUT",
  path: "/2020-06-30/functions/:FunctionName/code-signing-config",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.PutFunctionCodeSigningConfigRequest.mapFields(
      Fx.Struct.pick(["FunctionName"]),
    ),
    payload: Schemas.PutFunctionCodeSigningConfigRequest.mapFields(
      Fx.Struct.pick(["CodeSigningConfigArn"]),
    ),
  },
  input: Schemas.PutFunctionCodeSigningConfigRequest,
  output: Schemas.PutFunctionCodeSigningConfigResponseContent,
  errors: [
    lambdaErrors.CodeSigningConfigNotFoundException,
    lambdaErrors.InvalidParameterValueException,
    lambdaErrors.ResourceConflictException,
    lambdaErrors.ResourceNotFoundException,
    lambdaErrors.ServiceException,
    lambdaErrors.TooManyRequestsException,
  ],
} as const;

const putFunctionConcurrencyOperation = {
  name: "PutFunctionConcurrency",
  method: "PUT",
  path: "/2017-10-31/functions/:FunctionName/concurrency",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.PutFunctionConcurrencyRequest.mapFields(
      Fx.Struct.pick(["FunctionName"]),
    ),
    payload: Schemas.PutFunctionConcurrencyRequest.mapFields(
      Fx.Struct.pick(["ReservedConcurrentExecutions"]),
    ),
  },
  input: Schemas.PutFunctionConcurrencyRequest,
  output: Schemas.PutFunctionConcurrencyResponseContent,
  errors: [
    lambdaErrors.InvalidParameterValueException,
    lambdaErrors.ResourceConflictException,
    lambdaErrors.ResourceNotFoundException,
    lambdaErrors.ServiceException,
    lambdaErrors.TooManyRequestsException,
  ],
} as const;

const putFunctionEventInvokeConfigOperation = {
  name: "PutFunctionEventInvokeConfig",
  method: "PUT",
  path: "/2019-09-25/functions/:FunctionName/event-invoke-config",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.PutFunctionEventInvokeConfigRequest.mapFields(
      Fx.Struct.pick(["FunctionName"]),
    ),
    query: Schemas.PutFunctionEventInvokeConfigRequest.mapFields(
      Fx.Struct.pick(["Qualifier"]),
    ),
    payload: Schemas.PutFunctionEventInvokeConfigRequest.mapFields(
      Fx.Struct.pick([
        "MaximumRetryAttempts",
        "DestinationConfig",
        "MaximumEventAgeInSeconds",
      ]),
    ),
  },
  input: Schemas.PutFunctionEventInvokeConfigRequest,
  output: Schemas.PutFunctionEventInvokeConfigResponseContent,
  errors: [
    lambdaErrors.InvalidParameterValueException,
    lambdaErrors.ResourceConflictException,
    lambdaErrors.ResourceNotFoundException,
    lambdaErrors.ServiceException,
    lambdaErrors.TooManyRequestsException,
  ],
} as const;

const putFunctionRecursionConfigOperation = {
  name: "PutFunctionRecursionConfig",
  method: "PUT",
  path: "/2024-08-31/functions/:FunctionName/recursion-config",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.PutFunctionRecursionConfigRequest.mapFields(
      Fx.Struct.pick(["FunctionName"]),
    ),
    payload: Schemas.PutFunctionRecursionConfigRequest.mapFields(
      Fx.Struct.pick(["RecursiveLoop"]),
    ),
  },
  input: Schemas.PutFunctionRecursionConfigRequest,
  output: Schemas.PutFunctionRecursionConfigResponseContent,
  errors: [
    lambdaErrors.InvalidParameterValueException,
    lambdaErrors.ResourceConflictException,
    lambdaErrors.ResourceNotFoundException,
    lambdaErrors.ServiceException,
    lambdaErrors.TooManyRequestsException,
  ],
} as const;

const putFunctionScalingConfigOperation = {
  name: "PutFunctionScalingConfig",
  method: "PUT",
  path: "/2025-11-30/functions/:FunctionName/function-scaling-config",
  rest: {
    status: 202,
  },
  requestFields: {
    params: Schemas.PutFunctionScalingConfigRequest.mapFields(
      Fx.Struct.pick(["FunctionName"]),
    ),
    query: Schemas.PutFunctionScalingConfigRequest.mapFields(
      Fx.Struct.pick(["Qualifier"]),
    ),
    payload: Schemas.PutFunctionScalingConfigRequest.mapFields(
      Fx.Struct.pick(["FunctionScalingConfig"]),
    ),
  },
  input: Schemas.PutFunctionScalingConfigRequest,
  output: Schemas.PutFunctionScalingConfigResponseContent,
  errors: [
    lambdaErrors.InvalidParameterValueException,
    lambdaErrors.ResourceConflictException,
    lambdaErrors.ResourceNotFoundException,
    lambdaErrors.ServiceException,
    lambdaErrors.TooManyRequestsException,
  ],
} as const;

const putRuntimeManagementConfigOperation = {
  name: "PutRuntimeManagementConfig",
  method: "PUT",
  path: "/2021-07-20/functions/:FunctionName/runtime-management-config",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.PutRuntimeManagementConfigRequest.mapFields(
      Fx.Struct.pick(["FunctionName"]),
    ),
    query: Schemas.PutRuntimeManagementConfigRequest.mapFields(
      Fx.Struct.pick(["Qualifier"]),
    ),
    payload: Schemas.PutRuntimeManagementConfigRequest.mapFields(
      Fx.Struct.pick(["UpdateRuntimeOn", "RuntimeVersionArn"]),
    ),
  },
  input: Schemas.PutRuntimeManagementConfigRequest,
  output: Schemas.PutRuntimeManagementConfigResponseContent,
  errors: [
    lambdaErrors.InvalidParameterValueException,
    lambdaErrors.ResourceConflictException,
    lambdaErrors.ResourceNotFoundException,
    lambdaErrors.ServiceException,
    lambdaErrors.TooManyRequestsException,
  ],
} as const;

const removePermissionOperation = {
  name: "RemovePermission",
  method: "DELETE",
  path: "/2015-03-31/functions/:FunctionName/policy/:StatementId",
  rest: {
    status: 204,
  },
  requestFields: {
    params: Schemas.RemovePermissionRequest.mapFields(
      Fx.Struct.pick(["FunctionName", "StatementId"]),
    ),
    query: Schemas.RemovePermissionRequest.mapFields(
      Fx.Struct.pick(["Qualifier", "RevisionId"]),
    ),
  },
  input: Schemas.RemovePermissionRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    lambdaErrors.InvalidParameterValueException,
    lambdaErrors.PreconditionFailedException,
    lambdaErrors.PublicPolicyException,
    lambdaErrors.ResourceNotFoundException,
    lambdaErrors.ServiceException,
    lambdaErrors.TooManyRequestsException,
  ],
} as const;

const tagResourceOperation = {
  name: "TagResource",
  method: "POST",
  path: "/2017-03-31/tags/:Resource",
  rest: {
    status: 204,
  },
  requestFields: {
    params: Schemas.TagResourceRequest.mapFields(Fx.Struct.pick(["Resource"])),
    payload: Schemas.TagResourceRequest.mapFields(Fx.Struct.pick(["Tags"])),
  },
  input: Schemas.TagResourceRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    lambdaErrors.InvalidParameterValueException,
    lambdaErrors.ResourceConflictException,
    lambdaErrors.ResourceNotFoundException,
    lambdaErrors.ServiceException,
    lambdaErrors.TooManyRequestsException,
  ],
} as const;

const untagResourceOperation = {
  name: "UntagResource",
  method: "DELETE",
  path: "/2017-03-31/tags/:Resource",
  rest: {
    status: 204,
  },
  requestFields: {
    params: Schemas.UntagResourceRequest.mapFields(
      Fx.Struct.pick(["Resource"]),
    ),
    query: Schemas.UntagResourceRequest.mapFields(
      Fx.Struct.pick(["TagKeys"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        TagKeys: "tagKeys",
      }),
    ),
  },
  input: Schemas.UntagResourceRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    lambdaErrors.InvalidParameterValueException,
    lambdaErrors.ResourceConflictException,
    lambdaErrors.ResourceNotFoundException,
    lambdaErrors.ServiceException,
    lambdaErrors.TooManyRequestsException,
  ],
} as const;

const updateFunctionCodeOperation = {
  name: "UpdateFunctionCode",
  method: "PUT",
  path: "/2015-03-31/functions/:FunctionName/code",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.UpdateFunctionCodeRequest.mapFields(
      Fx.Struct.pick(["FunctionName"]),
    ),
    payload: Schemas.UpdateFunctionCodeRequest.mapFields(
      Fx.Struct.pick([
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
    lambdaErrors.CodeSigningConfigNotFoundException,
    lambdaErrors.CodeStorageExceededException,
    lambdaErrors.CodeVerificationFailedException,
    lambdaErrors.InvalidCodeSignatureException,
    lambdaErrors.InvalidParameterValueException,
    lambdaErrors.PreconditionFailedException,
    lambdaErrors.ResourceConflictException,
    lambdaErrors.ResourceNotFoundException,
    lambdaErrors.ServiceException,
    lambdaErrors.TooManyRequestsException,
  ],
} as const;

const updateFunctionConfigurationOperation = {
  name: "UpdateFunctionConfiguration",
  method: "PUT",
  path: "/2015-03-31/functions/:FunctionName/configuration",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.UpdateFunctionConfigurationRequest.mapFields(
      Fx.Struct.pick(["FunctionName"]),
    ),
    payload: Schemas.UpdateFunctionConfigurationRequest.mapFields(
      Fx.Struct.pick([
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
    lambdaErrors.CodeSigningConfigNotFoundException,
    lambdaErrors.CodeVerificationFailedException,
    lambdaErrors.InvalidCodeSignatureException,
    lambdaErrors.InvalidParameterValueException,
    lambdaErrors.PreconditionFailedException,
    lambdaErrors.ResourceConflictException,
    lambdaErrors.ResourceNotFoundException,
    lambdaErrors.ServiceException,
    lambdaErrors.TooManyRequestsException,
  ],
} as const;

/** The makeLambdaClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeLambdaClient = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(lambdaService);
  return {
    /** Grants a principal permission to use a function. You can apply the policy at the function level, or specify a qualifier to restrict access to a single version or alias. If you use a qualifier, the invoker must use the full Amazon Resource Name (ARN) of that version or alias to invoke the function. Note: Lambda does not support adding policies to version $LATEST. */
    addPermission: bindOperation(addPermissionOperation),
    /** Creates a Lambda Event Function. To create a function, you need a deployment package and an execution role. The deployment package is a .zip file archive or container image that contains your function code. The execution role grants the function permission to use Amazon Web Services services, such as Amazon CloudWatch Logs for log streaming and X-Ray for request tracing. */
    createFunction: bindOperation(createFunctionOperation),
    /** Deletes a Lambda Event Function. To delete a specific function version, use the Qualifier parameter. Otherwise, all versions and aliases are deleted. This doesn't require the user to have explicit permissions for DeleteAlias. Success means AWS accepted the request. */
    deleteFunction: bindOperation(deleteFunctionOperation),
    /** Removes the code signing configuration from the function. Success means AWS accepted the request. */
    deleteFunctionCodeSigningConfig: bindOperation(
      deleteFunctionCodeSigningConfigOperation,
    ),
    /** Removes a concurrent execution limit from a Lambda Event Function. Success means AWS accepted the request. */
    deleteFunctionConcurrency: bindOperation(
      deleteFunctionConcurrencyOperation,
    ),
    /** Deletes the configuration for asynchronous invocation for a function, version, or alias. Success means AWS accepted the request. */
    deleteFunctionEventInvokeConfig: bindOperation(
      deleteFunctionEventInvokeConfigOperation,
    ),
    /** Returns the code signing configuration for the specified function. */
    getFunctionCodeSigningConfig: bindOperation(
      getFunctionCodeSigningConfigOperation,
    ),
    /** Returns details about the reserved concurrency configuration for a function. To set a concurrency limit for a function, use PutFunctionConcurrency. */
    getFunctionConcurrency: bindOperation(getFunctionConcurrencyOperation),
    /** Returns the version-specific settings of a Lambda Event Function or version. The output includes only options that can vary between versions of a function. To modify these settings, use UpdateFunctionConfiguration. */
    getFunctionConfiguration: bindOperation(getFunctionConfigurationOperation),
    /** Retrieves the configuration for asynchronous invocation for a function, version, or alias. */
    getFunctionEventInvokeConfig: bindOperation(
      getFunctionEventInvokeConfigOperation,
    ),
    /** Returns your function's recursive loop detection configuration. */
    getFunctionRecursionConfig: bindOperation(
      getFunctionRecursionConfigOperation,
    ),
    /** Retrieves the scaling configuration for a Lambda Managed Instances function. */
    getFunctionScalingConfig: bindOperation(getFunctionScalingConfigOperation),
    /** Returns the resource-based IAM policy for a function, version, or alias. */
    getPolicy: bindOperation(getPolicyOperation),
    /** Retrieves the runtime management configuration for a function's version. If the runtime update mode is Manual, this includes the ARN of the runtime version and the runtime update mode. If the runtime update mode is Auto or Function update, this includes the runtime update mode and null is returned for the ARN. For more information, see Runtime updates. */
    getRuntimeManagementConfig: bindOperation(
      getRuntimeManagementConfigOperation,
    ),
    /** Invokes a Lambda Event Function. You can invoke a function synchronously (and wait for the response), or asynchronously. By default, Lambda invokes your function synchronously (i.e. theInvocationType is RequestResponse). To invoke a function asynchronously, set InvocationType to Event. Lambda passes the ClientContext object to your function for synchronous invocations only. */
    invoke: bindOperation(invokeOperation),
    /** Returns a function, event source mapping, or code signing configuration's tags. You can also view function tags with GetFunction. */
    listTags: bindOperation(listTagsOperation),
    /** Creates a version from the current code and configuration of a Lambda Event Function. Use versions to create a snapshot of your function code and configuration that doesn't change. */
    publishVersion: bindOperation(publishVersionOperation),
    /** Update the code signing configuration for the function. Changes to the code signing configuration take effect the next time a user tries to deploy a code package to the function. */
    putFunctionCodeSigningConfig: bindOperation(
      putFunctionCodeSigningConfigOperation,
    ),
    /** Sets the maximum number of simultaneous executions for a Lambda Event Function, and reserves capacity for that concurrency level. */
    putFunctionConcurrency: bindOperation(putFunctionConcurrencyOperation),
    /** Configures options for asynchronous invocation on a function, version, or alias. If a configuration already exists for a function, version, or alias, this operation overwrites it. If you exclude any settings, they are removed. To set one option without affecting existing settings for other options, use UpdateFunctionEventInvokeConfig. */
    putFunctionEventInvokeConfig: bindOperation(
      putFunctionEventInvokeConfigOperation,
    ),
    /** Sets the recursive loop detection configuration for a Lambda Event Function. */
    putFunctionRecursionConfig: bindOperation(
      putFunctionRecursionConfigOperation,
    ),
    /** Sets the scaling configuration for a Lambda Managed Instances function. The scaling configuration defines the minimum and maximum number of execution environments that can be provisioned for the function, allowing you to control scaling behavior and resource allocation. */
    putFunctionScalingConfig: bindOperation(putFunctionScalingConfigOperation),
    /** Sets the runtime management configuration for a function's version. For more information, see Runtime updates. */
    putRuntimeManagementConfig: bindOperation(
      putRuntimeManagementConfigOperation,
    ),
    /** Revokes function-use permission from an Amazon Web Services service or another Amazon Web Services account. You can get the ID of the statement from the output of GetPolicy. Success means AWS accepted the request. */
    removePermission: bindOperation(removePermissionOperation),
    /** Adds tags to a function, event source mapping, or code signing configuration. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation),
    /** Removes tags from a function, event source mapping, or code signing configuration. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation),
    /** Updates a Lambda Event Function's code. If code signing is enabled for the function, the code package must be signed by a trusted publisher. For more information, see Configuring code signing for Lambda. */
    updateFunctionCode: bindOperation(updateFunctionCodeOperation),
    /** Modifies the version-specific settings of a Lambda Event Function. */
    updateFunctionConfiguration: bindOperation(
      updateFunctionConfigurationOperation,
    ),
  };
});
