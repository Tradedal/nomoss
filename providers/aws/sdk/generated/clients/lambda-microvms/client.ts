import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import { encodeKeys } from "effect/Schema";
import { pick } from "effect/Struct";
import {
  AccessDeniedException,
  ConflictException,
  CreateMicrovmAuthTokenRequest,
  CreateMicrovmAuthTokenResponseContent,
  CreateMicrovmImageRequest,
  CreateMicrovmImageResponseContent,
  CreateMicrovmShellAuthTokenRequest,
  CreateMicrovmShellAuthTokenResponseContent,
  DeleteMicrovmImageInput,
  DeleteMicrovmImageResponseContent,
  DeleteMicrovmImageVersionInput,
  DeleteMicrovmImageVersionResponseContent,
  GetMicrovmImageBuildInput,
  GetMicrovmImageBuildResponseContent,
  GetMicrovmImageInput,
  GetMicrovmImageResponseContent,
  GetMicrovmImageVersionInput,
  GetMicrovmImageVersionResponseContent,
  GetMicrovmRequest,
  GetMicrovmResponseContent,
  InsufficientCapacityException,
  InternalServerException,
  InvalidParameterValueException,
  ListManagedMicrovmImagesInput,
  ListManagedMicrovmImagesResponseContent,
  ListManagedMicrovmImageVersionsInput,
  ListManagedMicrovmImageVersionsResponseContent,
  ListMicrovmImageBuildsInput,
  ListMicrovmImageBuildsResponseContent,
  ListMicrovmImagesRequest,
  ListMicrovmImagesResponseContent,
  ListMicrovmImageVersionsInput,
  ListMicrovmImageVersionsResponseContent,
  ListMicrovmsRequest,
  ListMicrovmsResponseContent,
  ListTagsRequest,
  ListTagsResponseContent,
  ResourceConflictException,
  ResourceNotFoundException,
  ResumeMicrovmRequest,
  RunMicrovmRequest,
  RunMicrovmResponseContent,
  ServiceException,
  ServiceQuotaExceededException,
  SuspendMicrovmRequest,
  TagResourceRequest,
  TerminateMicrovmRequest,
  ThrottlingException,
  TooManyRequestsException,
  UntagResourceRequest,
  UpdateMicrovmImageRequest,
  UpdateMicrovmImageResponseContent,
  UpdateMicrovmImageVersionRequest,
  UpdateMicrovmImageVersionResponseContent,
  ValidationException,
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
  schema: AccessDeniedException,
};

const lambdaMicroVMsErrorConflictException = {
  name: "ConflictException",
  retryable: {},
  schema: ConflictException,
};

const lambdaMicroVMsErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: InternalServerException,
};

const lambdaMicroVMsErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const lambdaMicroVMsErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: ThrottlingException,
};

const lambdaMicroVMsErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const lambdaMicroVMsErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const lambdaMicroVMsErrorInvalidParameterValueException = {
  name: "InvalidParameterValueException",
  retryable: null,
  schema: InvalidParameterValueException,
};

const lambdaMicroVMsErrorServiceException = {
  name: "ServiceException",
  retryable: null,
  schema: ServiceException,
};

const lambdaMicroVMsErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: null,
  schema: TooManyRequestsException,
};

const lambdaMicroVMsErrorInsufficientCapacityException = {
  name: "InsufficientCapacityException",
  retryable: null,
  schema: InsufficientCapacityException,
};

const lambdaMicroVMsErrorResourceConflictException = {
  name: "ResourceConflictException",
  retryable: null,
  schema: ResourceConflictException,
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
      params: CreateMicrovmAuthTokenRequest.mapFields(
        pick(["microvmIdentifier"]),
      ),
      payload: CreateMicrovmAuthTokenRequest.mapFields(
        pick(["expirationInMinutes", "allowedPorts"]),
      ),
    },
    input: CreateMicrovmAuthTokenRequest,
    output: CreateMicrovmAuthTokenResponseContent,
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
      payload: CreateMicrovmImageRequest.mapFields(
        pick([
          "kmsKeyIdentifier",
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
    input: CreateMicrovmImageRequest,
    output: CreateMicrovmImageResponseContent,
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
      params: CreateMicrovmShellAuthTokenRequest.mapFields(
        pick(["microvmIdentifier"]),
      ),
      payload: CreateMicrovmShellAuthTokenRequest.mapFields(
        pick(["expirationInMinutes"]),
      ),
    },
    input: CreateMicrovmShellAuthTokenRequest,
    output: CreateMicrovmShellAuthTokenResponseContent,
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
    resourceDelete: {
      resource: "MicrovmImage",
      members: ["imageIdentifier"],
    },
    name: "DeleteMicrovmImage",
    method: "DELETE",
    path: "/2025-09-09/microvm-images/:imageIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteMicrovmImageInput.mapFields(pick(["imageIdentifier"])),
    },
    input: DeleteMicrovmImageInput,
    output: DeleteMicrovmImageResponseContent,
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
      params: DeleteMicrovmImageVersionInput.mapFields(
        pick(["imageVersion", "imageIdentifier"]),
      ),
    },
    input: DeleteMicrovmImageVersionInput,
    output: DeleteMicrovmImageVersionResponseContent,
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
      params: GetMicrovmRequest.mapFields(pick(["microvmIdentifier"])),
    },
    input: GetMicrovmRequest,
    output: GetMicrovmResponseContent,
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
      params: GetMicrovmImageInput.mapFields(pick(["imageIdentifier"])),
    },
    input: GetMicrovmImageInput,
    output: GetMicrovmImageResponseContent,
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
      params: GetMicrovmImageBuildInput.mapFields(
        pick(["imageVersion", "imageIdentifier", "buildId"]),
      ),
    },
    input: GetMicrovmImageBuildInput,
    output: GetMicrovmImageBuildResponseContent,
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
      params: GetMicrovmImageVersionInput.mapFields(
        pick(["imageVersion", "imageIdentifier"]),
      ),
    },
    input: GetMicrovmImageVersionInput,
    output: GetMicrovmImageVersionResponseContent,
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
      params: ListManagedMicrovmImageVersionsInput.mapFields(
        pick(["imageIdentifier"]),
      ),
      query: ListManagedMicrovmImageVersionsInput.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListManagedMicrovmImageVersionsInput,
    output: ListManagedMicrovmImageVersionsResponseContent,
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
      query: ListManagedMicrovmImagesInput.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListManagedMicrovmImagesInput,
    output: ListManagedMicrovmImagesResponseContent,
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
      params: ListMicrovmImageBuildsInput.mapFields(
        pick(["imageVersion", "imageIdentifier"]),
      ),
      query: ListMicrovmImageBuildsInput.mapFields(
        pick([
          "maxResults",
          "nextToken",
          "chipsetGeneration",
          "chipset",
          "architecture",
        ]),
      ),
    },
    input: ListMicrovmImageBuildsInput,
    output: ListMicrovmImageBuildsResponseContent,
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
      params: ListMicrovmImageVersionsInput.mapFields(
        pick(["imageIdentifier"]),
      ),
      query: ListMicrovmImageVersionsInput.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListMicrovmImageVersionsInput,
    output: ListMicrovmImageVersionsResponseContent,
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
      query: ListMicrovmImagesRequest.mapFields(
        pick(["maxResults", "nextToken", "nameFilter"]),
      ),
    },
    input: ListMicrovmImagesRequest,
    output: ListMicrovmImagesResponseContent,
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
      query: ListMicrovmsRequest.mapFields(
        pick(["imageVersion", "imageIdentifier", "maxResults", "nextToken"]),
      ),
    },
    input: ListMicrovmsRequest,
    output: ListMicrovmsResponseContent,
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
      params: ListTagsRequest.mapFields(pick(["Resource"])),
    },
    input: ListTagsRequest,
    output: ListTagsResponseContent,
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
      params: ResumeMicrovmRequest.mapFields(pick(["microvmIdentifier"])),
    },
    input: ResumeMicrovmRequest,
    output: Empty(200),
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
      payload: RunMicrovmRequest.mapFields(
        pick([
          "imageVersion",
          "runHookPayload",
          "imageIdentifier",
          "executionRoleArn",
          "kmsKeyIdentifier",
          "clientToken",
          "idlePolicy",
          "ingressNetworkConnectors",
          "logging",
          "maximumDurationInSeconds",
          "egressNetworkConnectors",
        ]),
      ),
    },
    input: RunMicrovmRequest,
    output: RunMicrovmResponseContent,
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
      params: SuspendMicrovmRequest.mapFields(pick(["microvmIdentifier"])),
    },
    input: SuspendMicrovmRequest,
    output: Empty(200),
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
      params: TagResourceRequest.mapFields(pick(["Resource"])),
      payload: TagResourceRequest.mapFields(pick(["Tags"])),
    },
    input: TagResourceRequest,
    output: Empty(204),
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
    resourceDelete: {
      resource: "Microvm",
      members: ["microvmIdentifier"],
    },
    name: "TerminateMicrovm",
    method: "DELETE",
    path: "/2025-09-09/microvms/:microvmIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: TerminateMicrovmRequest.mapFields(pick(["microvmIdentifier"])),
    },
    input: TerminateMicrovmRequest,
    output: Empty(200),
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
      params: UpdateMicrovmImageRequest.mapFields(pick(["imageIdentifier"])),
      payload: UpdateMicrovmImageRequest.mapFields(
        pick([
          "kmsKeyIdentifier",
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
    input: UpdateMicrovmImageRequest,
    output: UpdateMicrovmImageResponseContent,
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
      params: UpdateMicrovmImageVersionRequest.mapFields(
        pick(["imageVersion", "imageIdentifier"]),
      ),
      payload: UpdateMicrovmImageVersionRequest.mapFields(pick(["status"])),
    },
    input: UpdateMicrovmImageVersionRequest,
    output: UpdateMicrovmImageVersionResponseContent,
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
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaMicroVMsService)(createMicrovmAuthTokenOperation()),
  );

/** Creates a MicroVM image from the specified code artifact and base image. The build is asynchronous — the image transitions from CREATING to CREATED on success, or CREATE_FAILED on failure. Use GetMicrovmImage to poll for completion. */
export const makeCreateMicrovmImage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaMicroVMsService)(createMicrovmImageOperation()),
  );

/** Creates a shell authentication token for interactive shell access to a running MicroVM. The MicroVM must have been run with the SHELL_INGRESS network connector attached. */
export const makeCreateMicrovmShellAuthToken = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaMicroVMsService)(
      createMicrovmShellAuthTokenOperation(),
    ),
  );

/** Deletes a MicroVM image. This operation is idempotent; deleting an image that has already been deleted succeeds without error. */
export const makeDeleteMicrovmImage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaMicroVMsService)(deleteMicrovmImageOperation()),
  );

/** Deletes a specific version of a MicroVM image. This operation is idempotent; deleting a version that has already been deleted succeeds without error. */
export const makeDeleteMicrovmImageVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaMicroVMsService)(
      deleteMicrovmImageVersionOperation(),
    ),
  );

/** Retrieves the details of a specific MicroVM, including its state, endpoint, image information, and configuration. The state field is eventually consistent — determine readiness by connecting to the endpoint. */
export const makeGetMicrovm = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaMicroVMsService)(getMicrovmOperation()),
  );

/** Retrieves the details of a MicroVM image, including its state, versions, and configuration. */
export const makeGetMicrovmImage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaMicroVMsService)(getMicrovmImageOperation()),
  );

/** Retrieves the details of a specific MicroVM image build, including its state, target architecture, and snapshot information. */
export const makeGetMicrovmImageBuild = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaMicroVMsService)(getMicrovmImageBuildOperation()),
  );

/** Retrieves the details of a specific version of a MicroVM image, including its configuration, state, and build information. */
export const makeGetMicrovmImageVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaMicroVMsService)(getMicrovmImageVersionOperation()),
  );

/** Lists versions of a managed MicroVM image. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listManagedMicrovmImageVersionsPages to read subsequent pages. */
export const makeListManagedMicrovmImageVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaMicroVMsService)(
      listManagedMicrovmImageVersionsOperation(),
    ),
  );

/** Lists AWS managed MicroVM images available for use as base images. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listManagedMicrovmImagesPages to read subsequent pages. */
export const makeListManagedMicrovmImages = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaMicroVMsService)(
      listManagedMicrovmImagesOperation(),
    ),
  );

/** Lists builds for a MicroVM image version with optional filtering by architecture and chipset. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listMicrovmImageBuildsPages to read subsequent pages. */
export const makeListMicrovmImageBuilds = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaMicroVMsService)(listMicrovmImageBuildsOperation()),
  );

/** Lists versions of a MicroVM image. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listMicrovmImageVersionsPages to read subsequent pages. */
export const makeListMicrovmImageVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaMicroVMsService)(
      listMicrovmImageVersionsOperation(),
    ),
  );

/** Lists MicroVM images in the account with optional name filtering. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listMicrovmImagesPages to read subsequent pages. */
export const makeListMicrovmImages = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaMicroVMsService)(listMicrovmImagesOperation()),
  );

/** Lists MicroVMs in the account with optional filtering by image and version. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listMicrovmsPages to read subsequent pages. */
export const makeListMicrovms = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaMicroVMsService)(listMicrovmsOperation()),
  );

/** Lists the tags associated with a Lambda MicroVM resource. */
export const makeListTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaMicroVMsService)(listTagsOperation()),
  );

/** Resumes a suspended MicroVM, restoring it to RUNNING state with all state intact. The MicroVM must be in SUSPENDED state. Success means AWS accepted the request. */
export const makeResumeMicrovm = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaMicroVMsService)(resumeMicrovmOperation()),
  );

/** Runs a new MicroVM from the specified image. The MicroVM starts in PENDING state and transitions to RUNNING once provisioning completes. To connect, generate an authentication token using CreateMicrovmAuthToken. */
export const makeRunMicrovm = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaMicroVMsService)(runMicrovmOperation()),
  );

/** Suspends a running MicroVM, preserving its full memory and disk state. The MicroVM transitions through SUSPENDING to SUSPENDED. To restore, call ResumeMicrovm or send traffic to the endpoint if autoResumeEnabled is true. Success means AWS accepted the request. */
export const makeSuspendMicrovm = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaMicroVMsService)(suspendMicrovmOperation()),
  );

/** Adds tags to a Lambda MicroVM resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaMicroVMsService)(tagResourceOperation()),
  );

/** Terminates a MicroVM. This operation is idempotent; terminating a MicroVM that has already been terminated succeeds without error. Success means AWS accepted the request. */
export const makeTerminateMicrovm = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaMicroVMsService)(terminateMicrovmOperation()),
  );

/** Removes tags from a Lambda MicroVM resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaMicroVMsService)(untagResourceOperation()),
  );

/** Updates the configuration of a MicroVM image and triggers a new version build. This operation uses PUT semantics — all required fields (codeArtifact, baseImageArn, buildRoleArn) must be provided with every request. */
export const makeUpdateMicrovmImage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaMicroVMsService)(updateMicrovmImageOperation()),
  );

/** Updates the status of a specific MicroVM image version. */
export const makeUpdateMicrovmImageVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaMicroVMsService)(
      updateMicrovmImageVersionOperation(),
    ),
  );

/** The makeLambdaMicroVMsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeLambdaMicroVMsClient = /* @__PURE__ */ map(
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
