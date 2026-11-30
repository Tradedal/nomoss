import { AwsClient } from "@nomoss/aws";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import { HttpApiSchema } from "effect/http-api";
import {
  AddPermissionRequest,
  AddPermissionResponseContent,
  CodeSigningConfigNotFoundException,
  CodeStorageExceededException,
  CodeVerificationFailedException,
  CreateFunctionRequest,
  CreateFunctionResponseContent,
  DeleteFunctionRequest,
  FunctionVersionsPerCapacityProviderLimitExceededException,
  GetFunctionConfigurationRequest,
  GetFunctionConfigurationResponseContent,
  GetPolicyRequest,
  GetPolicyResponseContent,
  InvalidCodeSignatureException,
  InvalidParameterValueException,
  PolicyLengthExceededException,
  PreconditionFailedException,
  PublicPolicyException,
  RemovePermissionRequest,
  ResourceConflictException,
  ResourceNotFoundException,
  ServiceException,
  TooManyRequestsException,
  UpdateFunctionCodeRequest,
  UpdateFunctionCodeResponseContent,
  UpdateFunctionConfigurationRequest,
  UpdateFunctionConfigurationResponseContent,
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

const lambdaErrors = {
  InvalidParameterValueException: {
    name: "InvalidParameterValueException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidParameterValueException,
  },
  PolicyLengthExceededException: {
    name: "PolicyLengthExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: PolicyLengthExceededException,
  },
  PreconditionFailedException: {
    name: "PreconditionFailedException",
    fault: "client",
    httpStatus: 412,
    retryable: null,
    schema: PreconditionFailedException,
  },
  PublicPolicyException: {
    name: "PublicPolicyException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: PublicPolicyException,
  },
  ResourceConflictException: {
    name: "ResourceConflictException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: ResourceConflictException,
  },
  ResourceNotFoundException: {
    name: "ResourceNotFoundException",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: ResourceNotFoundException,
  },
  ServiceException: {
    name: "ServiceException",
    fault: "server",
    httpStatus: 500,
    retryable: null,
    schema: ServiceException,
  },
  TooManyRequestsException: {
    name: "TooManyRequestsException",
    fault: "client",
    httpStatus: 429,
    retryable: null,
    schema: TooManyRequestsException,
  },
  CodeSigningConfigNotFoundException: {
    name: "CodeSigningConfigNotFoundException",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: CodeSigningConfigNotFoundException,
  },
  CodeStorageExceededException: {
    name: "CodeStorageExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: CodeStorageExceededException,
  },
  CodeVerificationFailedException: {
    name: "CodeVerificationFailedException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: CodeVerificationFailedException,
  },
  FunctionVersionsPerCapacityProviderLimitExceededException: {
    name: "FunctionVersionsPerCapacityProviderLimitExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: FunctionVersionsPerCapacityProviderLimitExceededException,
  },
  InvalidCodeSignatureException: {
    name: "InvalidCodeSignatureException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidCodeSignatureException,
  },
};

const addPermissionOperation = {
  name: "AddPermission",
  method: "POST",
  path: "/2015-03-31/functions/:FunctionName/policy",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 201,
    body: true,
  },
  requestFields: {
    params: AddPermissionRequest.mapFields(Fx.Struct.pick(["FunctionName"])),
    query: AddPermissionRequest.mapFields(Fx.Struct.pick(["Qualifier"])),
    payload: AddPermissionRequest.mapFields(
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
  input: AddPermissionRequest,
  output: AddPermissionResponseContent,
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
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 201,
    body: true,
  },
  requestFields: {
    payload: CreateFunctionRequest.mapFields(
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
  input: CreateFunctionRequest,
  output: CreateFunctionResponseContent,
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
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 204,
    body: false,
  },
  requestFields: {
    params: DeleteFunctionRequest.mapFields(Fx.Struct.pick(["FunctionName"])),
    query: DeleteFunctionRequest.mapFields(Fx.Struct.pick(["Qualifier"])),
  },
  input: DeleteFunctionRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    lambdaErrors.InvalidParameterValueException,
    lambdaErrors.ResourceConflictException,
    lambdaErrors.ResourceNotFoundException,
    lambdaErrors.ServiceException,
    lambdaErrors.TooManyRequestsException,
  ],
} as const;

const getFunctionConfigurationOperation = {
  name: "GetFunctionConfiguration",
  method: "GET",
  path: "/2015-03-31/functions/:FunctionName/configuration",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: GetFunctionConfigurationRequest.mapFields(
      Fx.Struct.pick(["FunctionName"]),
    ),
    query: GetFunctionConfigurationRequest.mapFields(
      Fx.Struct.pick(["Qualifier"]),
    ),
  },
  input: GetFunctionConfigurationRequest,
  output: GetFunctionConfigurationResponseContent,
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
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: GetPolicyRequest.mapFields(Fx.Struct.pick(["FunctionName"])),
    query: GetPolicyRequest.mapFields(Fx.Struct.pick(["Qualifier"])),
  },
  input: GetPolicyRequest,
  output: GetPolicyResponseContent,
  errors: [
    lambdaErrors.InvalidParameterValueException,
    lambdaErrors.ResourceNotFoundException,
    lambdaErrors.ServiceException,
    lambdaErrors.TooManyRequestsException,
  ],
} as const;

const removePermissionOperation = {
  name: "RemovePermission",
  method: "DELETE",
  path: "/2015-03-31/functions/:FunctionName/policy/:StatementId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 204,
    body: false,
  },
  requestFields: {
    params: RemovePermissionRequest.mapFields(
      Fx.Struct.pick(["FunctionName", "StatementId"]),
    ),
    query: RemovePermissionRequest.mapFields(
      Fx.Struct.pick(["Qualifier", "RevisionId"]),
    ),
  },
  input: RemovePermissionRequest,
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

const updateFunctionCodeOperation = {
  name: "UpdateFunctionCode",
  method: "PUT",
  path: "/2015-03-31/functions/:FunctionName/code",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: UpdateFunctionCodeRequest.mapFields(
      Fx.Struct.pick(["FunctionName"]),
    ),
    payload: UpdateFunctionCodeRequest.mapFields(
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
  input: UpdateFunctionCodeRequest,
  output: UpdateFunctionCodeResponseContent,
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
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: UpdateFunctionConfigurationRequest.mapFields(
      Fx.Struct.pick(["FunctionName"]),
    ),
    payload: UpdateFunctionConfigurationRequest.mapFields(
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
  input: UpdateFunctionConfigurationRequest,
  output: UpdateFunctionConfigurationResponseContent,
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
    /** Returns the version-specific settings of a Lambda Event Function or version. The output includes only options that can vary between versions of a function. To modify these settings, use UpdateFunctionConfiguration. */
    getFunctionConfiguration: bindOperation(getFunctionConfigurationOperation),
    /** Returns the resource-based IAM policy for a function, version, or alias. */
    getPolicy: bindOperation(getPolicyOperation),
    /** Revokes function-use permission from an Amazon Web Services service or another Amazon Web Services account. You can get the ID of the statement from the output of GetPolicy. Success means AWS accepted the request. */
    removePermission: bindOperation(removePermissionOperation),
    /** Updates a Lambda Event Function's code. If code signing is enabled for the function, the code package must be signed by a trusted publisher. For more information, see Configuring code signing for Lambda. */
    updateFunctionCode: bindOperation(updateFunctionCodeOperation),
    /** Modifies the version-specific settings of a Lambda Event Function. */
    updateFunctionConfiguration: bindOperation(
      updateFunctionConfigurationOperation,
    ),
  };
});
