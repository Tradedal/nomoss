import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { encodeKeys as FxSchema_encodeKeys } from "effect/Schema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  ConflictException as Schemas_ConflictException,
  CreateMicrovmAuthTokenRequest as Schemas_CreateMicrovmAuthTokenRequest,
  CreateMicrovmAuthTokenResponseContent as Schemas_CreateMicrovmAuthTokenResponseContent,
  CreateMicrovmImageRequest as Schemas_CreateMicrovmImageRequest,
  CreateMicrovmImageResponseContent as Schemas_CreateMicrovmImageResponseContent,
  CreateMicrovmShellAuthTokenRequest as Schemas_CreateMicrovmShellAuthTokenRequest,
  CreateMicrovmShellAuthTokenResponseContent as Schemas_CreateMicrovmShellAuthTokenResponseContent,
  DeleteMicrovmImageInput as Schemas_DeleteMicrovmImageInput,
  DeleteMicrovmImageResponseContent as Schemas_DeleteMicrovmImageResponseContent,
  DeleteMicrovmImageVersionInput as Schemas_DeleteMicrovmImageVersionInput,
  DeleteMicrovmImageVersionResponseContent as Schemas_DeleteMicrovmImageVersionResponseContent,
  GetMicrovmImageBuildInput as Schemas_GetMicrovmImageBuildInput,
  GetMicrovmImageBuildResponseContent as Schemas_GetMicrovmImageBuildResponseContent,
  GetMicrovmImageInput as Schemas_GetMicrovmImageInput,
  GetMicrovmImageResponseContent as Schemas_GetMicrovmImageResponseContent,
  GetMicrovmImageVersionInput as Schemas_GetMicrovmImageVersionInput,
  GetMicrovmImageVersionResponseContent as Schemas_GetMicrovmImageVersionResponseContent,
  GetMicrovmRequest as Schemas_GetMicrovmRequest,
  GetMicrovmResponseContent as Schemas_GetMicrovmResponseContent,
  InsufficientCapacityException as Schemas_InsufficientCapacityException,
  InternalServerException as Schemas_InternalServerException,
  InvalidParameterValueException as Schemas_InvalidParameterValueException,
  ListManagedMicrovmImagesInput as Schemas_ListManagedMicrovmImagesInput,
  ListManagedMicrovmImagesResponseContent as Schemas_ListManagedMicrovmImagesResponseContent,
  ListManagedMicrovmImageVersionsInput as Schemas_ListManagedMicrovmImageVersionsInput,
  ListManagedMicrovmImageVersionsResponseContent as Schemas_ListManagedMicrovmImageVersionsResponseContent,
  ListMicrovmImageBuildsInput as Schemas_ListMicrovmImageBuildsInput,
  ListMicrovmImageBuildsResponseContent as Schemas_ListMicrovmImageBuildsResponseContent,
  ListMicrovmImagesRequest as Schemas_ListMicrovmImagesRequest,
  ListMicrovmImagesResponseContent as Schemas_ListMicrovmImagesResponseContent,
  ListMicrovmImageVersionsInput as Schemas_ListMicrovmImageVersionsInput,
  ListMicrovmImageVersionsResponseContent as Schemas_ListMicrovmImageVersionsResponseContent,
  ListMicrovmsRequest as Schemas_ListMicrovmsRequest,
  ListMicrovmsResponseContent as Schemas_ListMicrovmsResponseContent,
  ListTagsRequest as Schemas_ListTagsRequest,
  ListTagsResponseContent as Schemas_ListTagsResponseContent,
  ResourceConflictException as Schemas_ResourceConflictException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ResumeMicrovmRequest as Schemas_ResumeMicrovmRequest,
  RunMicrovmRequest as Schemas_RunMicrovmRequest,
  RunMicrovmResponseContent as Schemas_RunMicrovmResponseContent,
  ServiceException as Schemas_ServiceException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  SuspendMicrovmRequest as Schemas_SuspendMicrovmRequest,
  TagResourceRequest as Schemas_TagResourceRequest,
  TerminateMicrovmRequest as Schemas_TerminateMicrovmRequest,
  ThrottlingException as Schemas_ThrottlingException,
  TooManyRequestsException as Schemas_TooManyRequestsException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateMicrovmImageRequest as Schemas_UpdateMicrovmImageRequest,
  UpdateMicrovmImageResponseContent as Schemas_UpdateMicrovmImageResponseContent,
  UpdateMicrovmImageVersionRequest as Schemas_UpdateMicrovmImageVersionRequest,
  UpdateMicrovmImageVersionResponseContent as Schemas_UpdateMicrovmImageVersionResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const lambdaMicroVMsService: AwsServiceDefinition = {
  service: "com.amazonaws.lambdamicrovms#LambdaMicrovms",
  version: "2025-09-09",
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

const lambdaMicroVMsErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const lambdaMicroVMsErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const lambdaMicroVMsErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const lambdaMicroVMsErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const lambdaMicroVMsErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_ThrottlingException,
};

const lambdaMicroVMsErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const lambdaMicroVMsErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const lambdaMicroVMsErrorInvalidParameterValueException = {
  name: "InvalidParameterValueException",
  retryable: null,
  schema: Schemas_InvalidParameterValueException,
};

const lambdaMicroVMsErrorServiceException = {
  name: "ServiceException",
  retryable: null,
  schema: Schemas_ServiceException,
};

const lambdaMicroVMsErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: null,
  schema: Schemas_TooManyRequestsException,
};

const lambdaMicroVMsErrorInsufficientCapacityException = {
  name: "InsufficientCapacityException",
  retryable: null,
  schema: Schemas_InsufficientCapacityException,
};

const lambdaMicroVMsErrorResourceConflictException = {
  name: "ResourceConflictException",
  retryable: null,
  schema: Schemas_ResourceConflictException,
};

const createMicrovmAuthTokenOperation = () =>
  ({
    name: "CreateMicrovmAuthToken",
    method: "POST",
    path: "/2025-09-09/microvms/:microvmIdentifier/auth-token",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateMicrovmAuthTokenRequest.mapFields(
        FxStruct_pick(["microvmIdentifier"]),
      ),
      payload: Schemas_CreateMicrovmAuthTokenRequest.mapFields(
        FxStruct_pick(["expirationInMinutes", "allowedPorts"]),
      ),
    },
    input: Schemas_CreateMicrovmAuthTokenRequest,
    output: Schemas_CreateMicrovmAuthTokenResponseContent,
    errors: [
      lambdaMicroVMsErrorAccessDeniedException,
      lambdaMicroVMsErrorConflictException,
      lambdaMicroVMsErrorInternalServerException,
      lambdaMicroVMsErrorResourceNotFoundException,
      lambdaMicroVMsErrorThrottlingException,
      lambdaMicroVMsErrorValidationException,
    ],
  }) as const;

const createMicrovmImageOperation = () =>
  ({
    name: "CreateMicrovmImage",
    method: "POST",
    path: "/2025-09-09/microvm-images",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateMicrovmImageRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "additionalOsCapabilities",
          "description",
          "resources",
          "egressNetworkConnectors",
          "cpuConfigurations",
          "tags",
          "environmentVariables",
          "baseImageArn",
          "codeArtifact",
          "baseImageVersion",
          "name",
          "logging",
          "buildRoleArn",
          "hooks",
        ]),
      ),
    },
    input: Schemas_CreateMicrovmImageRequest,
    output: Schemas_CreateMicrovmImageResponseContent,
    errors: [
      lambdaMicroVMsErrorAccessDeniedException,
      lambdaMicroVMsErrorConflictException,
      lambdaMicroVMsErrorInternalServerException,
      lambdaMicroVMsErrorResourceNotFoundException,
      lambdaMicroVMsErrorServiceQuotaExceededException,
      lambdaMicroVMsErrorThrottlingException,
      lambdaMicroVMsErrorValidationException,
    ],
  }) as const;

const createMicrovmShellAuthTokenOperation = () =>
  ({
    name: "CreateMicrovmShellAuthToken",
    method: "POST",
    path: "/2025-09-09/microvms/:microvmIdentifier/shell-auth-token",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateMicrovmShellAuthTokenRequest.mapFields(
        FxStruct_pick(["microvmIdentifier"]),
      ),
      payload: Schemas_CreateMicrovmShellAuthTokenRequest.mapFields(
        FxStruct_pick(["expirationInMinutes"]),
      ),
    },
    input: Schemas_CreateMicrovmShellAuthTokenRequest,
    output: Schemas_CreateMicrovmShellAuthTokenResponseContent,
    errors: [
      lambdaMicroVMsErrorAccessDeniedException,
      lambdaMicroVMsErrorConflictException,
      lambdaMicroVMsErrorInternalServerException,
      lambdaMicroVMsErrorResourceNotFoundException,
      lambdaMicroVMsErrorThrottlingException,
      lambdaMicroVMsErrorValidationException,
    ],
  }) as const;

const deleteMicrovmImageOperation = () =>
  ({
    name: "DeleteMicrovmImage",
    method: "DELETE",
    path: "/2025-09-09/microvm-images/:imageIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteMicrovmImageInput.mapFields(
        FxStruct_pick(["imageIdentifier"]),
      ),
    },
    input: Schemas_DeleteMicrovmImageInput,
    output: Schemas_DeleteMicrovmImageResponseContent,
    errors: [
      lambdaMicroVMsErrorAccessDeniedException,
      lambdaMicroVMsErrorConflictException,
      lambdaMicroVMsErrorInternalServerException,
      lambdaMicroVMsErrorResourceNotFoundException,
      lambdaMicroVMsErrorThrottlingException,
      lambdaMicroVMsErrorValidationException,
    ],
  }) as const;

const deleteMicrovmImageVersionOperation = () =>
  ({
    name: "DeleteMicrovmImageVersion",
    method: "DELETE",
    path: "/2025-09-09/microvm-images/:imageIdentifier/versions/:imageVersion",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteMicrovmImageVersionInput.mapFields(
        FxStruct_pick(["imageVersion", "imageIdentifier"]),
      ),
    },
    input: Schemas_DeleteMicrovmImageVersionInput,
    output: Schemas_DeleteMicrovmImageVersionResponseContent,
    errors: [
      lambdaMicroVMsErrorAccessDeniedException,
      lambdaMicroVMsErrorConflictException,
      lambdaMicroVMsErrorInternalServerException,
      lambdaMicroVMsErrorResourceNotFoundException,
      lambdaMicroVMsErrorThrottlingException,
      lambdaMicroVMsErrorValidationException,
    ],
  }) as const;

const getMicrovmOperation = () =>
  ({
    name: "GetMicrovm",
    method: "GET",
    path: "/2025-09-09/microvms/:microvmIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetMicrovmRequest.mapFields(
        FxStruct_pick(["microvmIdentifier"]),
      ),
    },
    input: Schemas_GetMicrovmRequest,
    output: Schemas_GetMicrovmResponseContent,
    errors: [
      lambdaMicroVMsErrorAccessDeniedException,
      lambdaMicroVMsErrorInternalServerException,
      lambdaMicroVMsErrorResourceNotFoundException,
      lambdaMicroVMsErrorThrottlingException,
      lambdaMicroVMsErrorValidationException,
    ],
  }) as const;

const getMicrovmImageOperation = () =>
  ({
    name: "GetMicrovmImage",
    method: "GET",
    path: "/2025-09-09/microvm-images/:imageIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetMicrovmImageInput.mapFields(
        FxStruct_pick(["imageIdentifier"]),
      ),
    },
    input: Schemas_GetMicrovmImageInput,
    output: Schemas_GetMicrovmImageResponseContent,
    errors: [
      lambdaMicroVMsErrorAccessDeniedException,
      lambdaMicroVMsErrorInternalServerException,
      lambdaMicroVMsErrorResourceNotFoundException,
      lambdaMicroVMsErrorThrottlingException,
      lambdaMicroVMsErrorValidationException,
    ],
  }) as const;

const getMicrovmImageBuildOperation = () =>
  ({
    name: "GetMicrovmImageBuild",
    method: "GET",
    path: "/2025-09-09/microvm-images/:imageIdentifier/versions/:imageVersion/builds/:buildId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetMicrovmImageBuildInput.mapFields(
        FxStruct_pick(["imageVersion", "imageIdentifier", "buildId"]),
      ),
    },
    input: Schemas_GetMicrovmImageBuildInput,
    output: Schemas_GetMicrovmImageBuildResponseContent,
    errors: [
      lambdaMicroVMsErrorAccessDeniedException,
      lambdaMicroVMsErrorInternalServerException,
      lambdaMicroVMsErrorResourceNotFoundException,
      lambdaMicroVMsErrorThrottlingException,
      lambdaMicroVMsErrorValidationException,
    ],
  }) as const;

const getMicrovmImageVersionOperation = () =>
  ({
    name: "GetMicrovmImageVersion",
    method: "GET",
    path: "/2025-09-09/microvm-images/:imageIdentifier/versions/:imageVersion",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetMicrovmImageVersionInput.mapFields(
        FxStruct_pick(["imageVersion", "imageIdentifier"]),
      ),
    },
    input: Schemas_GetMicrovmImageVersionInput,
    output: Schemas_GetMicrovmImageVersionResponseContent,
    errors: [
      lambdaMicroVMsErrorAccessDeniedException,
      lambdaMicroVMsErrorInternalServerException,
      lambdaMicroVMsErrorResourceNotFoundException,
      lambdaMicroVMsErrorThrottlingException,
      lambdaMicroVMsErrorValidationException,
    ],
  }) as const;

const listManagedMicrovmImageVersionsOperation = () =>
  ({
    name: "ListManagedMicrovmImageVersions",
    method: "GET",
    path: "/2025-09-09/managed-microvm-images/:imageIdentifier/versions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListManagedMicrovmImageVersionsInput.mapFields(
        FxStruct_pick(["imageIdentifier"]),
      ),
      query: Schemas_ListManagedMicrovmImageVersionsInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListManagedMicrovmImageVersionsInput,
    output: Schemas_ListManagedMicrovmImageVersionsResponseContent,
    errors: [
      lambdaMicroVMsErrorAccessDeniedException,
      lambdaMicroVMsErrorInternalServerException,
      lambdaMicroVMsErrorResourceNotFoundException,
      lambdaMicroVMsErrorThrottlingException,
      lambdaMicroVMsErrorValidationException,
    ],
  }) as const;

const listManagedMicrovmImagesOperation = () =>
  ({
    name: "ListManagedMicrovmImages",
    method: "GET",
    path: "/2025-09-09/managed-microvm-images",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListManagedMicrovmImagesInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListManagedMicrovmImagesInput,
    output: Schemas_ListManagedMicrovmImagesResponseContent,
    errors: [
      lambdaMicroVMsErrorAccessDeniedException,
      lambdaMicroVMsErrorInternalServerException,
      lambdaMicroVMsErrorThrottlingException,
      lambdaMicroVMsErrorValidationException,
    ],
  }) as const;

const listMicrovmImageBuildsOperation = () =>
  ({
    name: "ListMicrovmImageBuilds",
    method: "GET",
    path: "/2025-09-09/microvm-images/:imageIdentifier/versions/:imageVersion/builds",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListMicrovmImageBuildsInput.mapFields(
        FxStruct_pick(["imageVersion", "imageIdentifier"]),
      ),
      query: Schemas_ListMicrovmImageBuildsInput.mapFields(
        FxStruct_pick([
          "maxResults",
          "nextToken",
          "chipsetGeneration",
          "chipset",
          "architecture",
        ]),
      ),
    },
    input: Schemas_ListMicrovmImageBuildsInput,
    output: Schemas_ListMicrovmImageBuildsResponseContent,
    errors: [
      lambdaMicroVMsErrorAccessDeniedException,
      lambdaMicroVMsErrorInternalServerException,
      lambdaMicroVMsErrorResourceNotFoundException,
      lambdaMicroVMsErrorThrottlingException,
      lambdaMicroVMsErrorValidationException,
    ],
  }) as const;

const listMicrovmImageVersionsOperation = () =>
  ({
    name: "ListMicrovmImageVersions",
    method: "GET",
    path: "/2025-09-09/microvm-images/:imageIdentifier/versions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListMicrovmImageVersionsInput.mapFields(
        FxStruct_pick(["imageIdentifier"]),
      ),
      query: Schemas_ListMicrovmImageVersionsInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListMicrovmImageVersionsInput,
    output: Schemas_ListMicrovmImageVersionsResponseContent,
    errors: [
      lambdaMicroVMsErrorAccessDeniedException,
      lambdaMicroVMsErrorInternalServerException,
      lambdaMicroVMsErrorResourceNotFoundException,
      lambdaMicroVMsErrorThrottlingException,
      lambdaMicroVMsErrorValidationException,
    ],
  }) as const;

const listMicrovmImagesOperation = () =>
  ({
    name: "ListMicrovmImages",
    method: "GET",
    path: "/2025-09-09/microvm-images",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListMicrovmImagesRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "nameFilter"]),
      ),
    },
    input: Schemas_ListMicrovmImagesRequest,
    output: Schemas_ListMicrovmImagesResponseContent,
    errors: [
      lambdaMicroVMsErrorAccessDeniedException,
      lambdaMicroVMsErrorInternalServerException,
      lambdaMicroVMsErrorThrottlingException,
      lambdaMicroVMsErrorValidationException,
    ],
  }) as const;

const listMicrovmsOperation = () =>
  ({
    name: "ListMicrovms",
    method: "GET",
    path: "/2025-09-09/microvms",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListMicrovmsRequest.mapFields(
        FxStruct_pick([
          "imageVersion",
          "imageIdentifier",
          "maxResults",
          "nextToken",
        ]),
      ),
    },
    input: Schemas_ListMicrovmsRequest,
    output: Schemas_ListMicrovmsResponseContent,
    errors: [
      lambdaMicroVMsErrorAccessDeniedException,
      lambdaMicroVMsErrorInternalServerException,
      lambdaMicroVMsErrorResourceNotFoundException,
      lambdaMicroVMsErrorThrottlingException,
      lambdaMicroVMsErrorValidationException,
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
      params: Schemas_ListTagsRequest.mapFields(FxStruct_pick(["Resource"])),
    },
    input: Schemas_ListTagsRequest,
    output: Schemas_ListTagsResponseContent,
    errors: [
      lambdaMicroVMsErrorInvalidParameterValueException,
      lambdaMicroVMsErrorResourceNotFoundException,
      lambdaMicroVMsErrorServiceException,
      lambdaMicroVMsErrorTooManyRequestsException,
      lambdaMicroVMsErrorAccessDeniedException,
      lambdaMicroVMsErrorInternalServerException,
      lambdaMicroVMsErrorThrottlingException,
      lambdaMicroVMsErrorValidationException,
    ],
  }) as const;

const resumeMicrovmOperation = () =>
  ({
    name: "ResumeMicrovm",
    method: "POST",
    path: "/2025-09-09/microvms/:microvmIdentifier/resume",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ResumeMicrovmRequest.mapFields(
        FxStruct_pick(["microvmIdentifier"]),
      ),
    },
    input: Schemas_ResumeMicrovmRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      lambdaMicroVMsErrorAccessDeniedException,
      lambdaMicroVMsErrorConflictException,
      lambdaMicroVMsErrorInternalServerException,
      lambdaMicroVMsErrorResourceNotFoundException,
      lambdaMicroVMsErrorThrottlingException,
      lambdaMicroVMsErrorValidationException,
    ],
  }) as const;

const runMicrovmOperation = () =>
  ({
    name: "RunMicrovm",
    method: "POST",
    path: "/2025-09-09/microvms",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_RunMicrovmRequest.mapFields(
        FxStruct_pick([
          "imageVersion",
          "runHookPayload",
          "imageIdentifier",
          "executionRoleArn",
          "clientToken",
          "idlePolicy",
          "ingressNetworkConnectors",
          "logging",
          "maximumDurationInSeconds",
          "egressNetworkConnectors",
        ]),
      ),
    },
    input: Schemas_RunMicrovmRequest,
    output: Schemas_RunMicrovmResponseContent,
    errors: [
      lambdaMicroVMsErrorAccessDeniedException,
      lambdaMicroVMsErrorConflictException,
      lambdaMicroVMsErrorInsufficientCapacityException,
      lambdaMicroVMsErrorInternalServerException,
      lambdaMicroVMsErrorResourceNotFoundException,
      lambdaMicroVMsErrorServiceQuotaExceededException,
      lambdaMicroVMsErrorThrottlingException,
      lambdaMicroVMsErrorValidationException,
    ],
  }) as const;

const suspendMicrovmOperation = () =>
  ({
    name: "SuspendMicrovm",
    method: "POST",
    path: "/2025-09-09/microvms/:microvmIdentifier/suspend",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_SuspendMicrovmRequest.mapFields(
        FxStruct_pick(["microvmIdentifier"]),
      ),
    },
    input: Schemas_SuspendMicrovmRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      lambdaMicroVMsErrorAccessDeniedException,
      lambdaMicroVMsErrorConflictException,
      lambdaMicroVMsErrorInternalServerException,
      lambdaMicroVMsErrorResourceNotFoundException,
      lambdaMicroVMsErrorThrottlingException,
      lambdaMicroVMsErrorValidationException,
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
      params: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["Resource"])),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["Tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      lambdaMicroVMsErrorInvalidParameterValueException,
      lambdaMicroVMsErrorResourceConflictException,
      lambdaMicroVMsErrorResourceNotFoundException,
      lambdaMicroVMsErrorServiceException,
      lambdaMicroVMsErrorTooManyRequestsException,
      lambdaMicroVMsErrorAccessDeniedException,
      lambdaMicroVMsErrorInternalServerException,
      lambdaMicroVMsErrorThrottlingException,
      lambdaMicroVMsErrorValidationException,
    ],
  }) as const;

const terminateMicrovmOperation = () =>
  ({
    name: "TerminateMicrovm",
    method: "DELETE",
    path: "/2025-09-09/microvms/:microvmIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_TerminateMicrovmRequest.mapFields(
        FxStruct_pick(["microvmIdentifier"]),
      ),
    },
    input: Schemas_TerminateMicrovmRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      lambdaMicroVMsErrorAccessDeniedException,
      lambdaMicroVMsErrorConflictException,
      lambdaMicroVMsErrorInternalServerException,
      lambdaMicroVMsErrorResourceNotFoundException,
      lambdaMicroVMsErrorThrottlingException,
      lambdaMicroVMsErrorValidationException,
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
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["Resource"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["TagKeys"]),
      ).pipe(
        FxSchema_encodeKeys({
          TagKeys: "tagKeys",
        }),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      lambdaMicroVMsErrorInvalidParameterValueException,
      lambdaMicroVMsErrorResourceConflictException,
      lambdaMicroVMsErrorResourceNotFoundException,
      lambdaMicroVMsErrorServiceException,
      lambdaMicroVMsErrorTooManyRequestsException,
      lambdaMicroVMsErrorAccessDeniedException,
      lambdaMicroVMsErrorInternalServerException,
      lambdaMicroVMsErrorThrottlingException,
      lambdaMicroVMsErrorValidationException,
    ],
  }) as const;

const updateMicrovmImageOperation = () =>
  ({
    name: "UpdateMicrovmImage",
    method: "PUT",
    path: "/2025-09-09/microvm-images/:imageIdentifier",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateMicrovmImageRequest.mapFields(
        FxStruct_pick(["imageIdentifier"]),
      ),
      payload: Schemas_UpdateMicrovmImageRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "additionalOsCapabilities",
          "description",
          "resources",
          "egressNetworkConnectors",
          "cpuConfigurations",
          "environmentVariables",
          "baseImageArn",
          "codeArtifact",
          "baseImageVersion",
          "logging",
          "buildRoleArn",
          "hooks",
        ]),
      ),
    },
    input: Schemas_UpdateMicrovmImageRequest,
    output: Schemas_UpdateMicrovmImageResponseContent,
    errors: [
      lambdaMicroVMsErrorAccessDeniedException,
      lambdaMicroVMsErrorConflictException,
      lambdaMicroVMsErrorInternalServerException,
      lambdaMicroVMsErrorResourceNotFoundException,
      lambdaMicroVMsErrorServiceQuotaExceededException,
      lambdaMicroVMsErrorThrottlingException,
      lambdaMicroVMsErrorValidationException,
    ],
  }) as const;

const updateMicrovmImageVersionOperation = () =>
  ({
    name: "UpdateMicrovmImageVersion",
    method: "PATCH",
    path: "/2025-09-09/microvm-images/:imageIdentifier/versions/:imageVersion",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateMicrovmImageVersionRequest.mapFields(
        FxStruct_pick(["imageVersion", "imageIdentifier"]),
      ),
      payload: Schemas_UpdateMicrovmImageVersionRequest.mapFields(
        FxStruct_pick(["status"]),
      ),
    },
    input: Schemas_UpdateMicrovmImageVersionRequest,
    output: Schemas_UpdateMicrovmImageVersionResponseContent,
    errors: [
      lambdaMicroVMsErrorAccessDeniedException,
      lambdaMicroVMsErrorConflictException,
      lambdaMicroVMsErrorInternalServerException,
      lambdaMicroVMsErrorResourceNotFoundException,
      lambdaMicroVMsErrorThrottlingException,
      lambdaMicroVMsErrorValidationException,
    ],
  }) as const;

/** Creates an authentication token for accessing a running MicroVM. The token grants access to the specified ports on the MicroVM endpoint. */
export const makeCreateMicrovmAuthToken = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaMicroVMsService)(createMicrovmAuthTokenOperation()),
  );

/** Creates a MicroVM image from the specified code artifact and base image. The build is asynchronous — the image transitions from CREATING to CREATED on success, or CREATE_FAILED on failure. Use GetMicrovmImage to poll for completion. */
export const makeCreateMicrovmImage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaMicroVMsService)(createMicrovmImageOperation()),
  );

/** Creates a shell authentication token for interactive shell access to a running MicroVM. The MicroVM must have been run with the SHELL_INGRESS network connector attached. */
export const makeCreateMicrovmShellAuthToken = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaMicroVMsService)(
      createMicrovmShellAuthTokenOperation(),
    ),
  );

/** Deletes a MicroVM image. This operation is idempotent; deleting an image that has already been deleted succeeds without error. */
export const makeDeleteMicrovmImage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaMicroVMsService)(deleteMicrovmImageOperation()),
  );

/** Deletes a specific version of a MicroVM image. This operation is idempotent; deleting a version that has already been deleted succeeds without error. */
export const makeDeleteMicrovmImageVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaMicroVMsService)(
      deleteMicrovmImageVersionOperation(),
    ),
  );

/** Retrieves the details of a specific MicroVM, including its state, endpoint, image information, and configuration. The state field is eventually consistent — determine readiness by connecting to the endpoint. */
export const makeGetMicrovm = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaMicroVMsService)(getMicrovmOperation()),
  );

/** Retrieves the details of a MicroVM image, including its state, versions, and configuration. */
export const makeGetMicrovmImage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaMicroVMsService)(getMicrovmImageOperation()),
  );

/** Retrieves the details of a specific MicroVM image build, including its state, target architecture, and snapshot information. */
export const makeGetMicrovmImageBuild = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaMicroVMsService)(getMicrovmImageBuildOperation()),
  );

/** Retrieves the details of a specific version of a MicroVM image, including its configuration, state, and build information. */
export const makeGetMicrovmImageVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaMicroVMsService)(getMicrovmImageVersionOperation()),
  );

/** Lists versions of a managed MicroVM image. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listManagedMicrovmImageVersionsPages to read subsequent pages. */
export const makeListManagedMicrovmImageVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaMicroVMsService)(
      listManagedMicrovmImageVersionsOperation(),
    ),
  );

/** Lists AWS managed MicroVM images available for use as base images. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listManagedMicrovmImagesPages to read subsequent pages. */
export const makeListManagedMicrovmImages = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaMicroVMsService)(
      listManagedMicrovmImagesOperation(),
    ),
  );

/** Lists builds for a MicroVM image version with optional filtering by architecture and chipset. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listMicrovmImageBuildsPages to read subsequent pages. */
export const makeListMicrovmImageBuilds = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaMicroVMsService)(listMicrovmImageBuildsOperation()),
  );

/** Lists versions of a MicroVM image. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listMicrovmImageVersionsPages to read subsequent pages. */
export const makeListMicrovmImageVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaMicroVMsService)(
      listMicrovmImageVersionsOperation(),
    ),
  );

/** Lists MicroVM images in the account with optional name filtering. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listMicrovmImagesPages to read subsequent pages. */
export const makeListMicrovmImages = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaMicroVMsService)(listMicrovmImagesOperation()),
  );

/** Lists MicroVMs in the account with optional filtering by image and version. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listMicrovmsPages to read subsequent pages. */
export const makeListMicrovms = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaMicroVMsService)(listMicrovmsOperation()),
  );

/** Lists the tags associated with a Lambda MicroVM resource. */
export const makeListTags = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaMicroVMsService)(listTagsOperation()),
  );

/** Resumes a suspended MicroVM, restoring it to RUNNING state with all state intact. The MicroVM must be in SUSPENDED state. Success means AWS accepted the request. */
export const makeResumeMicrovm = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaMicroVMsService)(resumeMicrovmOperation()),
  );

/** Runs a new MicroVM from the specified image. The MicroVM starts in PENDING state and transitions to RUNNING once provisioning completes. To connect, generate an authentication token using CreateMicrovmAuthToken. */
export const makeRunMicrovm = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaMicroVMsService)(runMicrovmOperation()),
  );

/** Suspends a running MicroVM, preserving its full memory and disk state. The MicroVM transitions through SUSPENDING to SUSPENDED. To restore, call ResumeMicrovm or send traffic to the endpoint if autoResumeEnabled is true. Success means AWS accepted the request. */
export const makeSuspendMicrovm = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaMicroVMsService)(suspendMicrovmOperation()),
  );

/** Adds tags to a Lambda MicroVM resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaMicroVMsService)(tagResourceOperation()),
  );

/** Terminates a MicroVM. This operation is idempotent; terminating a MicroVM that has already been terminated succeeds without error. Success means AWS accepted the request. */
export const makeTerminateMicrovm = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaMicroVMsService)(terminateMicrovmOperation()),
  );

/** Removes tags from a Lambda MicroVM resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaMicroVMsService)(untagResourceOperation()),
  );

/** Updates the configuration of a MicroVM image and triggers a new version build. This operation uses PUT semantics — all required fields (codeArtifact, baseImageArn, buildRoleArn) must be provided with every request. */
export const makeUpdateMicrovmImage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaMicroVMsService)(updateMicrovmImageOperation()),
  );

/** Updates the status of a specific MicroVM image version. */
export const makeUpdateMicrovmImageVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaMicroVMsService)(
      updateMicrovmImageVersionOperation(),
    ),
  );

/** The makeLambdaMicroVMsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeLambdaMicroVMsClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(lambdaMicroVMsService);
    const bindOperationPages = aws.bindOperationPages(lambdaMicroVMsService);
    const listManagedMicrovmImageVersionsOperationDefinition =
      listManagedMicrovmImageVersionsOperation();
    const listManagedMicrovmImagesOperationDefinition =
      listManagedMicrovmImagesOperation();
    const listMicrovmImageBuildsOperationDefinition =
      listMicrovmImageBuildsOperation();
    const listMicrovmImageVersionsOperationDefinition =
      listMicrovmImageVersionsOperation();
    const listMicrovmImagesOperationDefinition = listMicrovmImagesOperation();
    const listMicrovmsOperationDefinition = listMicrovmsOperation();
    return {
      /** Creates an authentication token for accessing a running MicroVM. The token grants access to the specified ports on the MicroVM endpoint. */
      createMicrovmAuthToken: bindOperation(createMicrovmAuthTokenOperation()),
      /** Creates a MicroVM image from the specified code artifact and base image. The build is asynchronous — the image transitions from CREATING to CREATED on success, or CREATE_FAILED on failure. Use GetMicrovmImage to poll for completion. */
      createMicrovmImage: bindOperation(createMicrovmImageOperation()),
      /** Creates a shell authentication token for interactive shell access to a running MicroVM. The MicroVM must have been run with the SHELL_INGRESS network connector attached. */
      createMicrovmShellAuthToken: bindOperation(
        createMicrovmShellAuthTokenOperation(),
      ),
      /** Deletes a MicroVM image. This operation is idempotent; deleting an image that has already been deleted succeeds without error. */
      deleteMicrovmImage: bindOperation(deleteMicrovmImageOperation()),
      /** Deletes a specific version of a MicroVM image. This operation is idempotent; deleting a version that has already been deleted succeeds without error. */
      deleteMicrovmImageVersion: bindOperation(
        deleteMicrovmImageVersionOperation(),
      ),
      /** Retrieves the details of a specific MicroVM, including its state, endpoint, image information, and configuration. The state field is eventually consistent — determine readiness by connecting to the endpoint. */
      getMicrovm: bindOperation(getMicrovmOperation()),
      /** Retrieves the details of a MicroVM image, including its state, versions, and configuration. */
      getMicrovmImage: bindOperation(getMicrovmImageOperation()),
      /** Retrieves the details of a specific MicroVM image build, including its state, target architecture, and snapshot information. */
      getMicrovmImageBuild: bindOperation(getMicrovmImageBuildOperation()),
      /** Retrieves the details of a specific version of a MicroVM image, including its configuration, state, and build information. */
      getMicrovmImageVersion: bindOperation(getMicrovmImageVersionOperation()),
      /** Lists versions of a managed MicroVM image. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listManagedMicrovmImageVersionsPages to read subsequent pages. */
      listManagedMicrovmImageVersions: bindOperation(
        listManagedMicrovmImageVersionsOperationDefinition,
      ),
      /** Lists AWS managed MicroVM images available for use as base images. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listManagedMicrovmImagesPages to read subsequent pages. */
      listManagedMicrovmImages: bindOperation(
        listManagedMicrovmImagesOperationDefinition,
      ),
      /** Lists builds for a MicroVM image version with optional filtering by architecture and chipset. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listMicrovmImageBuildsPages to read subsequent pages. */
      listMicrovmImageBuilds: bindOperation(
        listMicrovmImageBuildsOperationDefinition,
      ),
      /** Lists versions of a MicroVM image. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listMicrovmImageVersionsPages to read subsequent pages. */
      listMicrovmImageVersions: bindOperation(
        listMicrovmImageVersionsOperationDefinition,
      ),
      /** Lists MicroVM images in the account with optional name filtering. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listMicrovmImagesPages to read subsequent pages. */
      listMicrovmImages: bindOperation(listMicrovmImagesOperationDefinition),
      /** Lists MicroVMs in the account with optional filtering by image and version. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listMicrovmsPages to read subsequent pages. */
      listMicrovms: bindOperation(listMicrovmsOperationDefinition),
      /** Lists the tags associated with a Lambda MicroVM resource. */
      listTags: bindOperation(listTagsOperation()),
      /** Resumes a suspended MicroVM, restoring it to RUNNING state with all state intact. The MicroVM must be in SUSPENDED state. Success means AWS accepted the request. */
      resumeMicrovm: bindOperation(resumeMicrovmOperation()),
      /** Runs a new MicroVM from the specified image. The MicroVM starts in PENDING state and transitions to RUNNING once provisioning completes. To connect, generate an authentication token using CreateMicrovmAuthToken. */
      runMicrovm: bindOperation(runMicrovmOperation()),
      /** Suspends a running MicroVM, preserving its full memory and disk state. The MicroVM transitions through SUSPENDING to SUSPENDED. To restore, call ResumeMicrovm or send traffic to the endpoint if autoResumeEnabled is true. Success means AWS accepted the request. */
      suspendMicrovm: bindOperation(suspendMicrovmOperation()),
      /** Adds tags to a Lambda MicroVM resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Terminates a MicroVM. This operation is idempotent; terminating a MicroVM that has already been terminated succeeds without error. Success means AWS accepted the request. */
      terminateMicrovm: bindOperation(terminateMicrovmOperation()),
      /** Removes tags from a Lambda MicroVM resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the configuration of a MicroVM image and triggers a new version build. This operation uses PUT semantics — all required fields (codeArtifact, baseImageArn, buildRoleArn) must be provided with every request. */
      updateMicrovmImage: bindOperation(updateMicrovmImageOperation()),
      /** Updates the status of a specific MicroVM image version. */
      updateMicrovmImageVersion: bindOperation(
        updateMicrovmImageVersionOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listManagedMicrovmImageVersionsPages: bindOperationPages(
        listManagedMicrovmImageVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listManagedMicrovmImagesPages: bindOperationPages(
        listManagedMicrovmImagesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMicrovmImageBuildsPages: bindOperationPages(
        listMicrovmImageBuildsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMicrovmImageVersionsPages: bindOperationPages(
        listMicrovmImageVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMicrovmImagesPages: bindOperationPages(
        listMicrovmImagesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMicrovmsPages: bindOperationPages(listMicrovmsOperationDefinition),
    };
  },
);
