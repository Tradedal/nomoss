import { AwsClient } from "@nomoss/aws";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import { HttpApiSchema } from "effect/http-api";
import {
  AlreadyExistsException,
  CancelResourceRequestInput,
  CancelResourceRequestOutput,
  ClientTokenConflictException,
  ConcurrentModificationException,
  ConcurrentOperationException,
  CreateResourceInput,
  CreateResourceOutput,
  DeleteResourceInput,
  DeleteResourceOutput,
  GeneralServiceException,
  GetResourceInput,
  GetResourceOutput,
  GetResourceRequestStatusInput,
  GetResourceRequestStatusOutput,
  HandlerFailureException,
  HandlerInternalFailureException,
  InvalidCredentialsException,
  InvalidRequestException,
  ListResourceRequestsInput,
  ListResourceRequestsOutput,
  ListResourcesInput,
  ListResourcesOutput,
  NetworkFailureException,
  NotStabilizedException,
  NotUpdatableException,
  PrivateTypeException,
  RequestTokenNotFoundException,
  ResourceConflictException,
  ResourceNotFoundException,
  ServiceInternalErrorException,
  ServiceLimitExceededException,
  ThrottlingException,
  TypeNotFoundException,
  UnsupportedActionException,
  UpdateResourceInput,
  UpdateResourceOutput,
} from "./schemas.js";

export const cloudControlService: AwsServiceDefinition = {
  service: "com.amazonaws.cloudcontrol#CloudApiService",
  version: "2021-09-30",
  protocol: "awsJson1_0",
  signingName: "cloudcontrolapi",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cloudcontrolapi.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://cloudcontrolapi.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cloudcontrolapi.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cloudcontrolapi.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cloudcontrolapi.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cloudcontrolapi.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cloudcontrolapi-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://cloudcontrolapi-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cloudcontrolapi-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cloudcontrolapi-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cloudcontrolapi-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cloudcontrolapi-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cloudcontrolapi.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://cloudcontrolapi.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cloudcontrolapi.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cloudcontrolapi.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cloudcontrolapi.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cloudcontrolapi.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cloudcontrolapi-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://cloudcontrolapi-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cloudcontrolapi-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cloudcontrolapi-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cloudcontrolapi-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cloudcontrolapi-fips.{region}.api.amazonwebservices.eu",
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

const cloudControlErrors = {
  RequestTokenNotFoundException: {
    name: "RequestTokenNotFoundException",
    code: "RequestTokenNotFoundException",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: RequestTokenNotFoundException,
  },
  ConcurrentModificationException: {
    name: "ConcurrentModificationException",
    code: "ConcurrentModificationException",
    fault: "server",
    httpStatus: 500,
    retryable: null,
    schema: ConcurrentModificationException,
  },
  AlreadyExistsException: {
    name: "AlreadyExistsException",
    code: "AlreadyExistsException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: AlreadyExistsException,
  },
  GeneralServiceException: {
    name: "GeneralServiceException",
    code: "GeneralServiceException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: GeneralServiceException,
  },
  InvalidRequestException: {
    name: "InvalidRequestException",
    code: "InvalidRequestException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidRequestException,
  },
  NotStabilizedException: {
    name: "NotStabilizedException",
    code: "NotStabilizedException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: NotStabilizedException,
  },
  NotUpdatableException: {
    name: "NotUpdatableException",
    code: "NotUpdatableException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: NotUpdatableException,
  },
  PrivateTypeException: {
    name: "PrivateTypeException",
    code: "PrivateTypeException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: PrivateTypeException,
  },
  ServiceLimitExceededException: {
    name: "ServiceLimitExceededException",
    code: "ServiceLimitExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ServiceLimitExceededException,
  },
  InvalidCredentialsException: {
    name: "InvalidCredentialsException",
    code: "InvalidCredentialsException",
    fault: "client",
    httpStatus: 401,
    retryable: null,
    schema: InvalidCredentialsException,
  },
  ResourceNotFoundException: {
    name: "ResourceNotFoundException",
    code: "ResourceNotFoundException",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: ResourceNotFoundException,
  },
  TypeNotFoundException: {
    name: "TypeNotFoundException",
    code: "TypeNotFoundException",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: TypeNotFoundException,
  },
  UnsupportedActionException: {
    name: "UnsupportedActionException",
    code: "UnsupportedActionException",
    fault: "client",
    httpStatus: 405,
    retryable: null,
    schema: UnsupportedActionException,
  },
  ClientTokenConflictException: {
    name: "ClientTokenConflictException",
    code: "ClientTokenConflictException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: ClientTokenConflictException,
  },
  ConcurrentOperationException: {
    name: "ConcurrentOperationException",
    code: "ConcurrentOperationException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: ConcurrentOperationException,
  },
  ResourceConflictException: {
    name: "ResourceConflictException",
    code: "ResourceConflictException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: ResourceConflictException,
  },
  ThrottlingException: {
    name: "ThrottlingException",
    code: "ThrottlingException",
    fault: "client",
    httpStatus: 429,
    retryable: null,
    schema: ThrottlingException,
  },
  HandlerFailureException: {
    name: "HandlerFailureException",
    code: "HandlerFailureException",
    fault: "server",
    httpStatus: 502,
    retryable: null,
    schema: HandlerFailureException,
  },
  HandlerInternalFailureException: {
    name: "HandlerInternalFailureException",
    code: "HandlerInternalFailureException",
    fault: "server",
    httpStatus: 502,
    retryable: null,
    schema: HandlerInternalFailureException,
  },
  NetworkFailureException: {
    name: "NetworkFailureException",
    code: "NetworkFailureException",
    fault: "server",
    httpStatus: 502,
    retryable: null,
    schema: NetworkFailureException,
  },
  ServiceInternalErrorException: {
    name: "ServiceInternalErrorException",
    code: "ServiceInternalErrorException",
    fault: "server",
    httpStatus: 502,
    retryable: null,
    schema: ServiceInternalErrorException,
  },
};

const cancelResourceRequestOperation = {
  name: "CancelResourceRequest",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudApiService.CancelResourceRequest",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CancelResourceRequestInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: CancelResourceRequestInput,
  output: CancelResourceRequestOutput,
  errors: [
    cloudControlErrors.RequestTokenNotFoundException,
    cloudControlErrors.ConcurrentModificationException,
  ],
} as const;

const createResourceOperation = {
  name: "CreateResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudApiService.CreateResource",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: ["ClientToken"],
  pagination: {},
  requestFields: {
    payload: CreateResourceInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: CreateResourceInput,
  output: CreateResourceOutput,
  errors: [
    cloudControlErrors.AlreadyExistsException,
    cloudControlErrors.GeneralServiceException,
    cloudControlErrors.InvalidRequestException,
    cloudControlErrors.NotStabilizedException,
    cloudControlErrors.NotUpdatableException,
    cloudControlErrors.PrivateTypeException,
    cloudControlErrors.ServiceLimitExceededException,
    cloudControlErrors.InvalidCredentialsException,
    cloudControlErrors.ResourceNotFoundException,
    cloudControlErrors.TypeNotFoundException,
    cloudControlErrors.UnsupportedActionException,
    cloudControlErrors.ClientTokenConflictException,
    cloudControlErrors.ConcurrentOperationException,
    cloudControlErrors.ResourceConflictException,
    cloudControlErrors.ThrottlingException,
    cloudControlErrors.HandlerFailureException,
    cloudControlErrors.HandlerInternalFailureException,
    cloudControlErrors.NetworkFailureException,
    cloudControlErrors.ServiceInternalErrorException,
  ],
} as const;

const deleteResourceOperation = {
  name: "DeleteResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudApiService.DeleteResource",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: ["ClientToken"],
  pagination: {},
  requestFields: {
    payload: DeleteResourceInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DeleteResourceInput,
  output: DeleteResourceOutput,
  errors: [
    cloudControlErrors.AlreadyExistsException,
    cloudControlErrors.GeneralServiceException,
    cloudControlErrors.InvalidRequestException,
    cloudControlErrors.NotStabilizedException,
    cloudControlErrors.NotUpdatableException,
    cloudControlErrors.PrivateTypeException,
    cloudControlErrors.ServiceLimitExceededException,
    cloudControlErrors.InvalidCredentialsException,
    cloudControlErrors.ResourceNotFoundException,
    cloudControlErrors.TypeNotFoundException,
    cloudControlErrors.UnsupportedActionException,
    cloudControlErrors.ClientTokenConflictException,
    cloudControlErrors.ConcurrentOperationException,
    cloudControlErrors.ResourceConflictException,
    cloudControlErrors.ThrottlingException,
    cloudControlErrors.HandlerFailureException,
    cloudControlErrors.HandlerInternalFailureException,
    cloudControlErrors.NetworkFailureException,
    cloudControlErrors.ServiceInternalErrorException,
  ],
} as const;

const getResourceOperation = {
  name: "GetResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudApiService.GetResource",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetResourceInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: GetResourceInput,
  output: GetResourceOutput,
  errors: [
    cloudControlErrors.AlreadyExistsException,
    cloudControlErrors.GeneralServiceException,
    cloudControlErrors.InvalidRequestException,
    cloudControlErrors.NotStabilizedException,
    cloudControlErrors.NotUpdatableException,
    cloudControlErrors.PrivateTypeException,
    cloudControlErrors.ServiceLimitExceededException,
    cloudControlErrors.InvalidCredentialsException,
    cloudControlErrors.ResourceNotFoundException,
    cloudControlErrors.TypeNotFoundException,
    cloudControlErrors.UnsupportedActionException,
    cloudControlErrors.ResourceConflictException,
    cloudControlErrors.ThrottlingException,
    cloudControlErrors.HandlerFailureException,
    cloudControlErrors.HandlerInternalFailureException,
    cloudControlErrors.NetworkFailureException,
    cloudControlErrors.ServiceInternalErrorException,
  ],
} as const;

const getResourceRequestStatusOperation = {
  name: "GetResourceRequestStatus",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudApiService.GetResourceRequestStatus",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetResourceRequestStatusInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: GetResourceRequestStatusInput,
  output: GetResourceRequestStatusOutput,
  errors: [cloudControlErrors.RequestTokenNotFoundException],
} as const;

const listResourceRequestsOperation = {
  name: "ListResourceRequests",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudApiService.ListResourceRequests",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxResults",
    items: "ResourceRequestStatusSummaries",
  },
  requestFields: {
    payload: ListResourceRequestsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: ListResourceRequestsInput,
  output: ListResourceRequestsOutput,
  errors: [],
} as const;

const listResourcesOperation = {
  name: "ListResources",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudApiService.ListResources",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxResults",
    items: "ResourceDescriptions",
  },
  requestFields: {
    payload: ListResourcesInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: ListResourcesInput,
  output: ListResourcesOutput,
  errors: [
    cloudControlErrors.AlreadyExistsException,
    cloudControlErrors.GeneralServiceException,
    cloudControlErrors.InvalidRequestException,
    cloudControlErrors.NotStabilizedException,
    cloudControlErrors.NotUpdatableException,
    cloudControlErrors.PrivateTypeException,
    cloudControlErrors.ServiceLimitExceededException,
    cloudControlErrors.InvalidCredentialsException,
    cloudControlErrors.ResourceNotFoundException,
    cloudControlErrors.TypeNotFoundException,
    cloudControlErrors.UnsupportedActionException,
    cloudControlErrors.ResourceConflictException,
    cloudControlErrors.ThrottlingException,
    cloudControlErrors.HandlerFailureException,
    cloudControlErrors.HandlerInternalFailureException,
    cloudControlErrors.NetworkFailureException,
    cloudControlErrors.ServiceInternalErrorException,
  ],
} as const;

const updateResourceOperation = {
  name: "UpdateResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudApiService.UpdateResource",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: ["ClientToken"],
  pagination: {},
  requestFields: {
    payload: UpdateResourceInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: UpdateResourceInput,
  output: UpdateResourceOutput,
  errors: [
    cloudControlErrors.AlreadyExistsException,
    cloudControlErrors.GeneralServiceException,
    cloudControlErrors.InvalidRequestException,
    cloudControlErrors.NotStabilizedException,
    cloudControlErrors.NotUpdatableException,
    cloudControlErrors.PrivateTypeException,
    cloudControlErrors.ServiceLimitExceededException,
    cloudControlErrors.InvalidCredentialsException,
    cloudControlErrors.ResourceNotFoundException,
    cloudControlErrors.TypeNotFoundException,
    cloudControlErrors.UnsupportedActionException,
    cloudControlErrors.ClientTokenConflictException,
    cloudControlErrors.ConcurrentOperationException,
    cloudControlErrors.ResourceConflictException,
    cloudControlErrors.ThrottlingException,
    cloudControlErrors.HandlerFailureException,
    cloudControlErrors.HandlerInternalFailureException,
    cloudControlErrors.NetworkFailureException,
    cloudControlErrors.ServiceInternalErrorException,
  ],
} as const;

/** The makeCloudControlClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCloudControlClient = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(cloudControlService);
  const bindOperationPages = aws.bindOperationPages(cloudControlService);
  return {
    /** Cancels the specified resource operation request. For more information, see Canceling resource operation requests in the Amazon Web Services Cloud Control API User Guide. */
    cancelResourceRequest: bindOperation(cancelResourceRequestOperation),
    /** Creates the specified resource. For more information, see Creating a resource in the Amazon Web Services Cloud Control API User Guide. */
    createResource: bindOperation(createResourceOperation),
    /** Deletes the specified resource. For details, see Deleting a resource in the Amazon Web Services Cloud Control API User Guide. */
    deleteResource: bindOperation(deleteResourceOperation),
    /** Returns information about the current state of the specified resource. For details, see Reading a resource's current state. */
    getResource: bindOperation(getResourceOperation),
    /** Returns the current status of a resource operation request. For more information, see Tracking the progress of resource operation requests in the Amazon Web Services Cloud Control API User Guide. */
    getResourceRequestStatus: bindOperation(getResourceRequestStatusOperation),
    /** Returns existing resource operation requests. This includes requests of all status types. For more information, see Listing active resource operation requests in the Amazon Web Services Cloud Control API User Guide. This call returns one page. Use listResourceRequestsPages to read subsequent pages. */
    listResourceRequests: bindOperation(listResourceRequestsOperation),
    /** Returns information about the specified resources. For more information, see Discovering resources in the Amazon Web Services Cloud Control API User Guide. This call returns one page. Use listResourcesPages to read subsequent pages. */
    listResources: bindOperation(listResourcesOperation),
    /** Updates the specified property values in the resource. */
    updateResource: bindOperation(updateResourceOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listResourceRequestsPages: bindOperationPages(
      listResourceRequestsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listResourcesPages: bindOperationPages(listResourcesOperation),
  };
});
