import { awsHttpApiClient as AwsClient } from "@nomoss/aws-sdk-core";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import * as FxEffect from "effect/Effect";
import * as HttpApiSchema from "effect/http-api/HttpApiSchema";
import * as Schemas from "./schemas.js";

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

const cloudControlErrorRequestTokenNotFoundException = {
  name: "RequestTokenNotFoundException",
  code: "RequestTokenNotFoundException",
  retryable: null,
  schema: Schemas.RequestTokenNotFoundException,
};

const cloudControlErrorConcurrentModificationException = {
  name: "ConcurrentModificationException",
  code: "ConcurrentModificationException",
  retryable: null,
  schema: Schemas.ConcurrentModificationException,
};

const cloudControlErrorAlreadyExistsException = {
  name: "AlreadyExistsException",
  code: "AlreadyExistsException",
  retryable: null,
  schema: Schemas.AlreadyExistsException,
};

const cloudControlErrorGeneralServiceException = {
  name: "GeneralServiceException",
  code: "GeneralServiceException",
  retryable: null,
  schema: Schemas.GeneralServiceException,
};

const cloudControlErrorInvalidRequestException = {
  name: "InvalidRequestException",
  code: "InvalidRequestException",
  retryable: null,
  schema: Schemas.InvalidRequestException,
};

const cloudControlErrorNotStabilizedException = {
  name: "NotStabilizedException",
  code: "NotStabilizedException",
  retryable: null,
  schema: Schemas.NotStabilizedException,
};

const cloudControlErrorNotUpdatableException = {
  name: "NotUpdatableException",
  code: "NotUpdatableException",
  retryable: null,
  schema: Schemas.NotUpdatableException,
};

const cloudControlErrorPrivateTypeException = {
  name: "PrivateTypeException",
  code: "PrivateTypeException",
  retryable: null,
  schema: Schemas.PrivateTypeException,
};

const cloudControlErrorServiceLimitExceededException = {
  name: "ServiceLimitExceededException",
  code: "ServiceLimitExceededException",
  retryable: null,
  schema: Schemas.ServiceLimitExceededException,
};

const cloudControlErrorInvalidCredentialsException = {
  name: "InvalidCredentialsException",
  code: "InvalidCredentialsException",
  retryable: null,
  schema: Schemas.InvalidCredentialsException,
};

const cloudControlErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  code: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas.ResourceNotFoundException,
};

const cloudControlErrorTypeNotFoundException = {
  name: "TypeNotFoundException",
  code: "TypeNotFoundException",
  retryable: null,
  schema: Schemas.TypeNotFoundException,
};

const cloudControlErrorUnsupportedActionException = {
  name: "UnsupportedActionException",
  code: "UnsupportedActionException",
  retryable: null,
  schema: Schemas.UnsupportedActionException,
};

const cloudControlErrorClientTokenConflictException = {
  name: "ClientTokenConflictException",
  code: "ClientTokenConflictException",
  retryable: null,
  schema: Schemas.ClientTokenConflictException,
};

const cloudControlErrorConcurrentOperationException = {
  name: "ConcurrentOperationException",
  code: "ConcurrentOperationException",
  retryable: null,
  schema: Schemas.ConcurrentOperationException,
};

const cloudControlErrorResourceConflictException = {
  name: "ResourceConflictException",
  code: "ResourceConflictException",
  retryable: null,
  schema: Schemas.ResourceConflictException,
};

const cloudControlErrorThrottlingException = {
  name: "ThrottlingException",
  code: "ThrottlingException",
  retryable: null,
  schema: Schemas.ThrottlingException,
};

const cloudControlErrorHandlerFailureException = {
  name: "HandlerFailureException",
  code: "HandlerFailureException",
  retryable: null,
  schema: Schemas.HandlerFailureException,
};

const cloudControlErrorHandlerInternalFailureException = {
  name: "HandlerInternalFailureException",
  code: "HandlerInternalFailureException",
  retryable: null,
  schema: Schemas.HandlerInternalFailureException,
};

const cloudControlErrorNetworkFailureException = {
  name: "NetworkFailureException",
  code: "NetworkFailureException",
  retryable: null,
  schema: Schemas.NetworkFailureException,
};

const cloudControlErrorServiceInternalErrorException = {
  name: "ServiceInternalErrorException",
  code: "ServiceInternalErrorException",
  retryable: null,
  schema: Schemas.ServiceInternalErrorException,
};

const cancelResourceRequestOperation = () =>
  ({
    name: "CancelResourceRequest",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CloudApiService.CancelResourceRequest",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.CancelResourceRequestInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.CancelResourceRequestInput,
    output: Schemas.CancelResourceRequestOutput,
    errors: [
      cloudControlErrorRequestTokenNotFoundException,
      cloudControlErrorConcurrentModificationException,
    ],
  }) as const;

const createResourceOperation = () =>
  ({
    name: "CreateResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CloudApiService.CreateResource",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas.CreateResourceInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.CreateResourceInput,
    output: Schemas.CreateResourceOutput,
    errors: [
      cloudControlErrorAlreadyExistsException,
      cloudControlErrorGeneralServiceException,
      cloudControlErrorInvalidRequestException,
      cloudControlErrorNotStabilizedException,
      cloudControlErrorNotUpdatableException,
      cloudControlErrorPrivateTypeException,
      cloudControlErrorServiceLimitExceededException,
      cloudControlErrorInvalidCredentialsException,
      cloudControlErrorResourceNotFoundException,
      cloudControlErrorTypeNotFoundException,
      cloudControlErrorUnsupportedActionException,
      cloudControlErrorClientTokenConflictException,
      cloudControlErrorConcurrentOperationException,
      cloudControlErrorResourceConflictException,
      cloudControlErrorThrottlingException,
      cloudControlErrorHandlerFailureException,
      cloudControlErrorHandlerInternalFailureException,
      cloudControlErrorNetworkFailureException,
      cloudControlErrorServiceInternalErrorException,
    ],
  }) as const;

const deleteResourceOperation = () =>
  ({
    name: "DeleteResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CloudApiService.DeleteResource",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas.DeleteResourceInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.DeleteResourceInput,
    output: Schemas.DeleteResourceOutput,
    errors: [
      cloudControlErrorAlreadyExistsException,
      cloudControlErrorGeneralServiceException,
      cloudControlErrorInvalidRequestException,
      cloudControlErrorNotStabilizedException,
      cloudControlErrorNotUpdatableException,
      cloudControlErrorPrivateTypeException,
      cloudControlErrorServiceLimitExceededException,
      cloudControlErrorInvalidCredentialsException,
      cloudControlErrorResourceNotFoundException,
      cloudControlErrorTypeNotFoundException,
      cloudControlErrorUnsupportedActionException,
      cloudControlErrorClientTokenConflictException,
      cloudControlErrorConcurrentOperationException,
      cloudControlErrorResourceConflictException,
      cloudControlErrorThrottlingException,
      cloudControlErrorHandlerFailureException,
      cloudControlErrorHandlerInternalFailureException,
      cloudControlErrorNetworkFailureException,
      cloudControlErrorServiceInternalErrorException,
    ],
  }) as const;

const getResourceOperation = () =>
  ({
    name: "GetResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CloudApiService.GetResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.GetResourceInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.GetResourceInput,
    output: Schemas.GetResourceOutput,
    errors: [
      cloudControlErrorAlreadyExistsException,
      cloudControlErrorGeneralServiceException,
      cloudControlErrorInvalidRequestException,
      cloudControlErrorNotStabilizedException,
      cloudControlErrorNotUpdatableException,
      cloudControlErrorPrivateTypeException,
      cloudControlErrorServiceLimitExceededException,
      cloudControlErrorInvalidCredentialsException,
      cloudControlErrorResourceNotFoundException,
      cloudControlErrorTypeNotFoundException,
      cloudControlErrorUnsupportedActionException,
      cloudControlErrorResourceConflictException,
      cloudControlErrorThrottlingException,
      cloudControlErrorHandlerFailureException,
      cloudControlErrorHandlerInternalFailureException,
      cloudControlErrorNetworkFailureException,
      cloudControlErrorServiceInternalErrorException,
    ],
  }) as const;

const getResourceRequestStatusOperation = () =>
  ({
    name: "GetResourceRequestStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CloudApiService.GetResourceRequestStatus",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.GetResourceRequestStatusInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.GetResourceRequestStatusInput,
    output: Schemas.GetResourceRequestStatusOutput,
    errors: [cloudControlErrorRequestTokenNotFoundException],
  }) as const;

const listResourceRequestsOperation = () =>
  ({
    name: "ListResourceRequests",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CloudApiService.ListResourceRequests",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListResourceRequestsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.ListResourceRequestsInput,
    output: Schemas.ListResourceRequestsOutput,
    errors: [],
  }) as const;

const listResourcesOperation = () =>
  ({
    name: "ListResources",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CloudApiService.ListResources",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListResourcesInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.ListResourcesInput,
    output: Schemas.ListResourcesOutput,
    errors: [
      cloudControlErrorAlreadyExistsException,
      cloudControlErrorGeneralServiceException,
      cloudControlErrorInvalidRequestException,
      cloudControlErrorNotStabilizedException,
      cloudControlErrorNotUpdatableException,
      cloudControlErrorPrivateTypeException,
      cloudControlErrorServiceLimitExceededException,
      cloudControlErrorInvalidCredentialsException,
      cloudControlErrorResourceNotFoundException,
      cloudControlErrorTypeNotFoundException,
      cloudControlErrorUnsupportedActionException,
      cloudControlErrorResourceConflictException,
      cloudControlErrorThrottlingException,
      cloudControlErrorHandlerFailureException,
      cloudControlErrorHandlerInternalFailureException,
      cloudControlErrorNetworkFailureException,
      cloudControlErrorServiceInternalErrorException,
    ],
  }) as const;

const updateResourceOperation = () =>
  ({
    name: "UpdateResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CloudApiService.UpdateResource",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas.UpdateResourceInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.UpdateResourceInput,
    output: Schemas.UpdateResourceOutput,
    errors: [
      cloudControlErrorAlreadyExistsException,
      cloudControlErrorGeneralServiceException,
      cloudControlErrorInvalidRequestException,
      cloudControlErrorNotStabilizedException,
      cloudControlErrorNotUpdatableException,
      cloudControlErrorPrivateTypeException,
      cloudControlErrorServiceLimitExceededException,
      cloudControlErrorInvalidCredentialsException,
      cloudControlErrorResourceNotFoundException,
      cloudControlErrorTypeNotFoundException,
      cloudControlErrorUnsupportedActionException,
      cloudControlErrorClientTokenConflictException,
      cloudControlErrorConcurrentOperationException,
      cloudControlErrorResourceConflictException,
      cloudControlErrorThrottlingException,
      cloudControlErrorHandlerFailureException,
      cloudControlErrorHandlerInternalFailureException,
      cloudControlErrorNetworkFailureException,
      cloudControlErrorServiceInternalErrorException,
    ],
  }) as const;

/** Cancels the specified resource operation request. For more information, see Canceling resource operation requests in the Amazon Web Services Cloud Control API User Guide. */
export const makeCancelResourceRequest = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudControlService)(cancelResourceRequestOperation()),
  );

/** Creates the specified resource. For more information, see Creating a resource in the Amazon Web Services Cloud Control API User Guide. */
export const makeCreateResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudControlService)(createResourceOperation()),
  );

/** Deletes the specified resource. For details, see Deleting a resource in the Amazon Web Services Cloud Control API User Guide. */
export const makeDeleteResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudControlService)(deleteResourceOperation()),
  );

/** Returns information about the current state of the specified resource. For details, see Reading a resource's current state. */
export const makeGetResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudControlService)(getResourceOperation()),
  );

/** Returns the current status of a resource operation request. For more information, see Tracking the progress of resource operation requests in the Amazon Web Services Cloud Control API User Guide. */
export const makeGetResourceRequestStatus = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudControlService)(getResourceRequestStatusOperation()),
  );

/** Returns existing resource operation requests. This includes requests of all status types. For more information, see Listing active resource operation requests in the Amazon Web Services Cloud Control API User Guide. This call returns one page. Use listResourceRequestsPages to read subsequent pages. */
export const makeListResourceRequests = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudControlService)(listResourceRequestsOperation()),
  );

/** Returns information about the specified resources. For more information, see Discovering resources in the Amazon Web Services Cloud Control API User Guide. This call returns one page. Use listResourcesPages to read subsequent pages. */
export const makeListResources = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudControlService)(listResourcesOperation()),
  );

/** Updates the specified property values in the resource. */
export const makeUpdateResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudControlService)(updateResourceOperation()),
  );

/** The makeCloudControlClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCloudControlClient = /* @__PURE__ */ FxEffect.map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(cloudControlService);
    const bindOperationPages = aws.bindOperationPages(cloudControlService);
    const listResourceRequestsOperationDefinition =
      listResourceRequestsOperation();
    const listResourcesOperationDefinition = listResourcesOperation();
    return {
      /** Cancels the specified resource operation request. For more information, see Canceling resource operation requests in the Amazon Web Services Cloud Control API User Guide. */
      cancelResourceRequest: bindOperation(cancelResourceRequestOperation()),
      /** Creates the specified resource. For more information, see Creating a resource in the Amazon Web Services Cloud Control API User Guide. */
      createResource: bindOperation(createResourceOperation()),
      /** Deletes the specified resource. For details, see Deleting a resource in the Amazon Web Services Cloud Control API User Guide. */
      deleteResource: bindOperation(deleteResourceOperation()),
      /** Returns information about the current state of the specified resource. For details, see Reading a resource's current state. */
      getResource: bindOperation(getResourceOperation()),
      /** Returns the current status of a resource operation request. For more information, see Tracking the progress of resource operation requests in the Amazon Web Services Cloud Control API User Guide. */
      getResourceRequestStatus: bindOperation(
        getResourceRequestStatusOperation(),
      ),
      /** Returns existing resource operation requests. This includes requests of all status types. For more information, see Listing active resource operation requests in the Amazon Web Services Cloud Control API User Guide. This call returns one page. Use listResourceRequestsPages to read subsequent pages. */
      listResourceRequests: bindOperation(
        listResourceRequestsOperationDefinition,
      ),
      /** Returns information about the specified resources. For more information, see Discovering resources in the Amazon Web Services Cloud Control API User Guide. This call returns one page. Use listResourcesPages to read subsequent pages. */
      listResources: bindOperation(listResourcesOperationDefinition),
      /** Updates the specified property values in the resource. */
      updateResource: bindOperation(updateResourceOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listResourceRequestsPages: bindOperationPages(
        listResourceRequestsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listResourcesPages: bindOperationPages(listResourcesOperationDefinition),
    };
  },
);
