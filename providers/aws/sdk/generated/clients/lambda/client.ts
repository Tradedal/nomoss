import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws/http-client";
import { awsHttpBlobBody, awsHttpBlobRequest } from "@nomoss/aws/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as FxEffect from "effect/Effect";
import * as HttpApiSchema from "effect/http-api/HttpApiSchema";
import * as FxSchema from "effect/Schema";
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

const lambdaErrorPublicPolicyException = {
  name: "PublicPolicyException",
  retryable: null,
  schema: Schemas.PublicPolicyException,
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

const deleteFunctionOperation = () =>
  ({
    name: "DeleteFunction",
    method: "DELETE",
    path: "/2015-03-31/functions/:FunctionName",
    rest: {
      status: 204,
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
    output: HttpApiSchema.Empty(204),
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

/** Grants a principal permission to use a function. You can apply the policy at the function level, or specify a qualifier to restrict access to a single version or alias. If you use a qualifier, the invoker must use the full Amazon Resource Name (ARN) of that version or alias to invoke the function. Note: Lambda does not support adding policies to version $LATEST. */
export const makeAddPermission = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(addPermissionOperation()),
  );

/** Creates a Lambda Event Function. To create a function, you need a deployment package and an execution role. The deployment package is a .zip file archive or container image that contains your function code. The execution role grants the function permission to use Amazon Web Services services, such as Amazon CloudWatch Logs for log streaming and X-Ray for request tracing. */
export const makeCreateFunction = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(createFunctionOperation()),
  );

/** Deletes a Lambda Event Function. To delete a specific function version, use the Qualifier parameter. Otherwise, all versions and aliases are deleted. This doesn't require the user to have explicit permissions for DeleteAlias. Success means AWS accepted the request. */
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

/** Returns the resource-based IAM policy for a function, version, or alias. */
export const makeGetPolicy = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(getPolicyOperation()),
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

/** Returns a list of Lambda Event Functions, with the version-specific configuration of each. Lambda returns up to 50 functions per call. This call returns one page. Use listFunctionsPages to read subsequent pages. */
export const makeListFunctions = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(listFunctionsOperation()),
  );

/** Returns a function, event source mapping, or code signing configuration's tags. You can also view function tags with GetFunction. */
export const makeListTags = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(listTagsOperation()),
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

/** Sets the runtime management configuration for a function's version. For more information, see Runtime updates. */
export const makePutRuntimeManagementConfig = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(putRuntimeManagementConfigOperation()),
  );

/** Revokes function-use permission from an Amazon Web Services service or another Amazon Web Services account. You can get the ID of the statement from the output of GetPolicy. Success means AWS accepted the request. */
export const makeRemovePermission = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaService)(removePermissionOperation()),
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

/** The makeLambdaClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeLambdaClient = /* @__PURE__ */ FxEffect.map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(lambdaService);
    const bindOperationPages = aws.bindOperationPages(lambdaService);
    const listFunctionsOperationDefinition = listFunctionsOperation();
    return {
      /** Grants a principal permission to use a function. You can apply the policy at the function level, or specify a qualifier to restrict access to a single version or alias. If you use a qualifier, the invoker must use the full Amazon Resource Name (ARN) of that version or alias to invoke the function. Note: Lambda does not support adding policies to version $LATEST. */
      addPermission: bindOperation(addPermissionOperation()),
      /** Creates a Lambda Event Function. To create a function, you need a deployment package and an execution role. The deployment package is a .zip file archive or container image that contains your function code. The execution role grants the function permission to use Amazon Web Services services, such as Amazon CloudWatch Logs for log streaming and X-Ray for request tracing. */
      createFunction: bindOperation(createFunctionOperation()),
      /** Deletes a Lambda Event Function. To delete a specific function version, use the Qualifier parameter. Otherwise, all versions and aliases are deleted. This doesn't require the user to have explicit permissions for DeleteAlias. Success means AWS accepted the request. */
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
      /** Returns the resource-based IAM policy for a function, version, or alias. */
      getPolicy: bindOperation(getPolicyOperation()),
      /** Retrieves the runtime management configuration for a function's version. If the runtime update mode is Manual, this includes the ARN of the runtime version and the runtime update mode. If the runtime update mode is Auto or Function update, this includes the runtime update mode and null is returned for the ARN. For more information, see Runtime updates. */
      getRuntimeManagementConfig: bindOperation(
        getRuntimeManagementConfigOperation(),
      ),
      /** Invokes a Lambda Event Function. You can invoke a function synchronously (and wait for the response), or asynchronously. By default, Lambda invokes your function synchronously (i.e. theInvocationType is RequestResponse). To invoke a function asynchronously, set InvocationType to Event. Lambda passes the ClientContext object to your function for synchronous invocations only. */
      invoke: bindOperation(invokeOperation()),
      /** Returns a list of Lambda Event Functions, with the version-specific configuration of each. Lambda returns up to 50 functions per call. This call returns one page. Use listFunctionsPages to read subsequent pages. */
      listFunctions: bindOperation(listFunctionsOperationDefinition),
      /** Returns a function, event source mapping, or code signing configuration's tags. You can also view function tags with GetFunction. */
      listTags: bindOperation(listTagsOperation()),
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
      /** Sets the runtime management configuration for a function's version. For more information, see Runtime updates. */
      putRuntimeManagementConfig: bindOperation(
        putRuntimeManagementConfigOperation(),
      ),
      /** Revokes function-use permission from an Amazon Web Services service or another Amazon Web Services account. You can get the ID of the statement from the output of GetPolicy. Success means AWS accepted the request. */
      removePermission: bindOperation(removePermissionOperation()),
      /** Adds tags to a function, event source mapping, or code signing configuration. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes tags from a function, event source mapping, or code signing configuration. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates a Lambda Event Function's code. If code signing is enabled for the function, the code package must be signed by a trusted publisher. For more information, see Configuring code signing for Lambda. */
      updateFunctionCode: bindOperation(updateFunctionCodeOperation()),
      /** Modifies the version-specific settings of a Lambda Event Function. */
      updateFunctionConfiguration: bindOperation(
        updateFunctionConfigurationOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFunctionsPages: bindOperationPages(listFunctionsOperationDefinition),
    };
  },
);
