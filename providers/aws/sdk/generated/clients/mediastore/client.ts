import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  ContainerInUseException as Schemas_ContainerInUseException,
  ContainerNotFoundException as Schemas_ContainerNotFoundException,
  CorsPolicyNotFoundException as Schemas_CorsPolicyNotFoundException,
  CreateContainerInput as Schemas_CreateContainerInput,
  CreateContainerOutput as Schemas_CreateContainerOutput,
  DeleteContainerInput as Schemas_DeleteContainerInput,
  DeleteContainerPolicyInput as Schemas_DeleteContainerPolicyInput,
  DeleteCorsPolicyInput as Schemas_DeleteCorsPolicyInput,
  DeleteLifecyclePolicyInput as Schemas_DeleteLifecyclePolicyInput,
  DeleteMetricPolicyInput as Schemas_DeleteMetricPolicyInput,
  DescribeContainerInput as Schemas_DescribeContainerInput,
  DescribeContainerOutput as Schemas_DescribeContainerOutput,
  GetContainerPolicyInput as Schemas_GetContainerPolicyInput,
  GetContainerPolicyOutput as Schemas_GetContainerPolicyOutput,
  GetCorsPolicyInput as Schemas_GetCorsPolicyInput,
  GetCorsPolicyOutput as Schemas_GetCorsPolicyOutput,
  GetLifecyclePolicyInput as Schemas_GetLifecyclePolicyInput,
  GetLifecyclePolicyOutput as Schemas_GetLifecyclePolicyOutput,
  GetMetricPolicyInput as Schemas_GetMetricPolicyInput,
  GetMetricPolicyOutput as Schemas_GetMetricPolicyOutput,
  InternalServerError as Schemas_InternalServerError,
  LimitExceededException as Schemas_LimitExceededException,
  ListContainersInput as Schemas_ListContainersInput,
  ListContainersOutput as Schemas_ListContainersOutput,
  ListTagsForResourceInput as Schemas_ListTagsForResourceInput,
  ListTagsForResourceOutput as Schemas_ListTagsForResourceOutput,
  PolicyNotFoundException as Schemas_PolicyNotFoundException,
  PutContainerPolicyInput as Schemas_PutContainerPolicyInput,
  PutCorsPolicyInput as Schemas_PutCorsPolicyInput,
  PutLifecyclePolicyInput as Schemas_PutLifecyclePolicyInput,
  PutMetricPolicyInput as Schemas_PutMetricPolicyInput,
  StartAccessLoggingInput as Schemas_StartAccessLoggingInput,
  StopAccessLoggingInput as Schemas_StopAccessLoggingInput,
  TagResourceInput as Schemas_TagResourceInput,
  UntagResourceInput as Schemas_UntagResourceInput,
} from "./schemas.js";

export const mediaStoreService: AwsServiceDefinition = {
  service: "com.amazonaws.mediastore#MediaStore_20170901",
  version: "2017-09-01",
  protocol: "awsJson1_1",
  signingName: "mediastore",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://mediastore.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://mediastore.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://mediastore.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://mediastore.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://mediastore.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://mediastore.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://mediastore-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://mediastore-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://mediastore-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://mediastore-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://mediastore-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://mediastore-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://mediastore.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://mediastore.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://mediastore.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://mediastore.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://mediastore.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://mediastore.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://mediastore-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://mediastore-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://mediastore-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://mediastore-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://mediastore-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://mediastore-fips.{region}.api.amazonwebservices.eu",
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

const mediaStoreErrorContainerInUseException = {
  name: "ContainerInUseException",
  retryable: null,
  schema: Schemas_ContainerInUseException,
};

const mediaStoreErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const mediaStoreErrorInternalServerError = {
  name: "InternalServerError",
  retryable: null,
  schema: Schemas_InternalServerError,
};

const mediaStoreErrorContainerNotFoundException = {
  name: "ContainerNotFoundException",
  retryable: null,
  schema: Schemas_ContainerNotFoundException,
};

const mediaStoreErrorPolicyNotFoundException = {
  name: "PolicyNotFoundException",
  retryable: null,
  schema: Schemas_PolicyNotFoundException,
};

const mediaStoreErrorCorsPolicyNotFoundException = {
  name: "CorsPolicyNotFoundException",
  retryable: null,
  schema: Schemas_CorsPolicyNotFoundException,
};

const createContainerOperation = () =>
  ({
    name: "CreateContainer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MediaStore_20170901.CreateContainer",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateContainerInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateContainerInput,
    output: Schemas_CreateContainerOutput,
    errors: [
      mediaStoreErrorContainerInUseException,
      mediaStoreErrorLimitExceededException,
      mediaStoreErrorInternalServerError,
    ],
  }) as const;

const deleteContainerOperation = () =>
  ({
    name: "DeleteContainer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MediaStore_20170901.DeleteContainer",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteContainerInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteContainerInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      mediaStoreErrorContainerInUseException,
      mediaStoreErrorContainerNotFoundException,
      mediaStoreErrorInternalServerError,
    ],
  }) as const;

const deleteContainerPolicyOperation = () =>
  ({
    name: "DeleteContainerPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MediaStore_20170901.DeleteContainerPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteContainerPolicyInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteContainerPolicyInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      mediaStoreErrorContainerInUseException,
      mediaStoreErrorContainerNotFoundException,
      mediaStoreErrorPolicyNotFoundException,
      mediaStoreErrorInternalServerError,
    ],
  }) as const;

const deleteCorsPolicyOperation = () =>
  ({
    name: "DeleteCorsPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MediaStore_20170901.DeleteCorsPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteCorsPolicyInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteCorsPolicyInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      mediaStoreErrorContainerInUseException,
      mediaStoreErrorContainerNotFoundException,
      mediaStoreErrorCorsPolicyNotFoundException,
      mediaStoreErrorInternalServerError,
    ],
  }) as const;

const deleteLifecyclePolicyOperation = () =>
  ({
    name: "DeleteLifecyclePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MediaStore_20170901.DeleteLifecyclePolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteLifecyclePolicyInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteLifecyclePolicyInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      mediaStoreErrorContainerInUseException,
      mediaStoreErrorContainerNotFoundException,
      mediaStoreErrorPolicyNotFoundException,
      mediaStoreErrorInternalServerError,
    ],
  }) as const;

const deleteMetricPolicyOperation = () =>
  ({
    name: "DeleteMetricPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MediaStore_20170901.DeleteMetricPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteMetricPolicyInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteMetricPolicyInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      mediaStoreErrorContainerInUseException,
      mediaStoreErrorContainerNotFoundException,
      mediaStoreErrorPolicyNotFoundException,
      mediaStoreErrorInternalServerError,
    ],
  }) as const;

const describeContainerOperation = () =>
  ({
    name: "DescribeContainer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MediaStore_20170901.DescribeContainer",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeContainerInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeContainerInput,
    output: Schemas_DescribeContainerOutput,
    errors: [
      mediaStoreErrorContainerNotFoundException,
      mediaStoreErrorInternalServerError,
    ],
  }) as const;

const getContainerPolicyOperation = () =>
  ({
    name: "GetContainerPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MediaStore_20170901.GetContainerPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetContainerPolicyInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetContainerPolicyInput,
    output: Schemas_GetContainerPolicyOutput,
    errors: [
      mediaStoreErrorContainerInUseException,
      mediaStoreErrorContainerNotFoundException,
      mediaStoreErrorPolicyNotFoundException,
      mediaStoreErrorInternalServerError,
    ],
  }) as const;

const getCorsPolicyOperation = () =>
  ({
    name: "GetCorsPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MediaStore_20170901.GetCorsPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetCorsPolicyInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetCorsPolicyInput,
    output: Schemas_GetCorsPolicyOutput,
    errors: [
      mediaStoreErrorContainerInUseException,
      mediaStoreErrorContainerNotFoundException,
      mediaStoreErrorCorsPolicyNotFoundException,
      mediaStoreErrorInternalServerError,
    ],
  }) as const;

const getLifecyclePolicyOperation = () =>
  ({
    name: "GetLifecyclePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MediaStore_20170901.GetLifecyclePolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetLifecyclePolicyInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetLifecyclePolicyInput,
    output: Schemas_GetLifecyclePolicyOutput,
    errors: [
      mediaStoreErrorContainerInUseException,
      mediaStoreErrorContainerNotFoundException,
      mediaStoreErrorPolicyNotFoundException,
      mediaStoreErrorInternalServerError,
    ],
  }) as const;

const getMetricPolicyOperation = () =>
  ({
    name: "GetMetricPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MediaStore_20170901.GetMetricPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetMetricPolicyInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetMetricPolicyInput,
    output: Schemas_GetMetricPolicyOutput,
    errors: [
      mediaStoreErrorContainerInUseException,
      mediaStoreErrorContainerNotFoundException,
      mediaStoreErrorPolicyNotFoundException,
      mediaStoreErrorInternalServerError,
    ],
  }) as const;

const listContainersOperation = () =>
  ({
    name: "ListContainers",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MediaStore_20170901.ListContainers",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListContainersInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListContainersInput,
    output: Schemas_ListContainersOutput,
    errors: [mediaStoreErrorInternalServerError],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MediaStore_20170901.ListTagsForResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListTagsForResourceInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListTagsForResourceInput,
    output: Schemas_ListTagsForResourceOutput,
    errors: [
      mediaStoreErrorContainerInUseException,
      mediaStoreErrorContainerNotFoundException,
      mediaStoreErrorInternalServerError,
    ],
  }) as const;

const putContainerPolicyOperation = () =>
  ({
    name: "PutContainerPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MediaStore_20170901.PutContainerPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PutContainerPolicyInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PutContainerPolicyInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      mediaStoreErrorContainerInUseException,
      mediaStoreErrorContainerNotFoundException,
      mediaStoreErrorInternalServerError,
    ],
  }) as const;

const putCorsPolicyOperation = () =>
  ({
    name: "PutCorsPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MediaStore_20170901.PutCorsPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PutCorsPolicyInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PutCorsPolicyInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      mediaStoreErrorContainerInUseException,
      mediaStoreErrorContainerNotFoundException,
      mediaStoreErrorInternalServerError,
    ],
  }) as const;

const putLifecyclePolicyOperation = () =>
  ({
    name: "PutLifecyclePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MediaStore_20170901.PutLifecyclePolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PutLifecyclePolicyInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PutLifecyclePolicyInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      mediaStoreErrorContainerInUseException,
      mediaStoreErrorContainerNotFoundException,
      mediaStoreErrorInternalServerError,
    ],
  }) as const;

const putMetricPolicyOperation = () =>
  ({
    name: "PutMetricPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MediaStore_20170901.PutMetricPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PutMetricPolicyInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PutMetricPolicyInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      mediaStoreErrorContainerInUseException,
      mediaStoreErrorContainerNotFoundException,
      mediaStoreErrorInternalServerError,
    ],
  }) as const;

const startAccessLoggingOperation = () =>
  ({
    name: "StartAccessLogging",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MediaStore_20170901.StartAccessLogging",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartAccessLoggingInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartAccessLoggingInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      mediaStoreErrorContainerInUseException,
      mediaStoreErrorContainerNotFoundException,
      mediaStoreErrorInternalServerError,
    ],
  }) as const;

const stopAccessLoggingOperation = () =>
  ({
    name: "StopAccessLogging",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MediaStore_20170901.StopAccessLogging",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StopAccessLoggingInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StopAccessLoggingInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      mediaStoreErrorContainerInUseException,
      mediaStoreErrorContainerNotFoundException,
      mediaStoreErrorInternalServerError,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MediaStore_20170901.TagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_TagResourceInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_TagResourceInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      mediaStoreErrorContainerInUseException,
      mediaStoreErrorContainerNotFoundException,
      mediaStoreErrorInternalServerError,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "MediaStore_20170901.UntagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UntagResourceInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UntagResourceInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      mediaStoreErrorContainerInUseException,
      mediaStoreErrorContainerNotFoundException,
      mediaStoreErrorInternalServerError,
    ],
  }) as const;

/** Creates a storage container to hold objects. A container is similar to a bucket in the Amazon S3 service. */
export const makeCreateContainer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaStoreService)(createContainerOperation()),
  );

/** Deletes the specified container. Before you make a DeleteContainer request, delete any objects in the container or in any folders in the container. You can delete only empty containers. Success means AWS accepted the request. */
export const makeDeleteContainer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaStoreService)(deleteContainerOperation()),
  );

/** Deletes the access policy that is associated with the specified container. Success means AWS accepted the request. */
export const makeDeleteContainerPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaStoreService)(deleteContainerPolicyOperation()),
  );

/** Deletes the cross-origin resource sharing (CORS) configuration information that is set for the container. Success means AWS accepted the request. */
export const makeDeleteCorsPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaStoreService)(deleteCorsPolicyOperation()),
  );

/** Removes an object lifecycle policy from a container. It takes up to 20 minutes for the change to take effect. Success means AWS accepted the request. */
export const makeDeleteLifecyclePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaStoreService)(deleteLifecyclePolicyOperation()),
  );

/** Deletes the metric policy that is associated with the specified container. If there is no metric policy associated with the container, MediaStore doesn't send metrics to CloudWatch. Success means AWS accepted the request. */
export const makeDeleteMetricPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaStoreService)(deleteMetricPolicyOperation()),
  );

/** Retrieves the properties of the requested container. This request is commonly used to retrieve the endpoint of a container. An endpoint is a value assigned by the service when a new container is created. A container's endpoint does not change after it has been assigned. The DescribeContainer request returns a single Container object based on ContainerName. To return all Container objects that are associated with a specified AWS account, use ListContainers. */
export const makeDescribeContainer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaStoreService)(describeContainerOperation()),
  );

/** Retrieves the access policy for the specified container. For information about the data that is included in an access policy, see the AWS Identity and Access Management User Guide. */
export const makeGetContainerPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaStoreService)(getContainerPolicyOperation()),
  );

/** Returns the cross-origin resource sharing (CORS) configuration information that is set for the container. */
export const makeGetCorsPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaStoreService)(getCorsPolicyOperation()),
  );

/** Retrieves the object lifecycle policy that is assigned to a container. */
export const makeGetLifecyclePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaStoreService)(getLifecyclePolicyOperation()),
  );

/** Returns the metric policy for the specified container. */
export const makeGetMetricPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaStoreService)(getMetricPolicyOperation()),
  );

/** Lists the properties of all containers in AWS Elemental MediaStore. This call returns one page. Use listContainersPages to read subsequent pages. */
export const makeListContainers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaStoreService)(listContainersOperation()),
  );

/** Returns a list of the tags assigned to the specified container. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaStoreService)(listTagsForResourceOperation()),
  );

/** Creates an access policy for the specified container to restrict the users and clients that can access it. For information about the data that is included in an access policy, see the AWS Identity and Access Management User Guide. Success means AWS accepted the request. */
export const makePutContainerPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaStoreService)(putContainerPolicyOperation()),
  );

/** Sets the cross-origin resource sharing (CORS) configuration on a container so that the container can service cross-origin requests. For example, you might want to enable a request whose origin is http://www.example.com to access your AWS Elemental MediaStore container at my.example.container.com by using the browser's XMLHttpRequest capability. Success means AWS accepted the request. */
export const makePutCorsPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaStoreService)(putCorsPolicyOperation()),
  );

/** Writes an object lifecycle policy to a container. If the container already has an object lifecycle policy, the service replaces the existing policy with the new policy. It takes up to 20 minutes for the change to take effect. Success means AWS accepted the request. */
export const makePutLifecyclePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaStoreService)(putLifecyclePolicyOperation()),
  );

/** The metric policy that you want to add to the container. A metric policy allows AWS Elemental MediaStore to send metrics to Amazon CloudWatch. It takes up to 20 minutes for the new policy to take effect. Success means AWS accepted the request. */
export const makePutMetricPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaStoreService)(putMetricPolicyOperation()),
  );

/** Starts access logging on the specified container. When you enable access logging on a container, MediaStore delivers access logs for objects stored in that container to Amazon CloudWatch Logs. Success means AWS accepted the request. */
export const makeStartAccessLogging = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaStoreService)(startAccessLoggingOperation()),
  );

/** Stops access logging on the specified container. When you stop access logging on a container, MediaStore stops sending access logs to Amazon CloudWatch Logs. These access logs are not saved and are not retrievable. Success means AWS accepted the request. */
export const makeStopAccessLogging = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaStoreService)(stopAccessLoggingOperation()),
  );

/** Adds tags to the specified AWS Elemental MediaStore container. Tags are key:value pairs that you can associate with AWS resources. For example, the tag key might be "customer" and the tag value might be "companyA." You can specify one or more tags to add to each container. You can add up to 50 tags to each container. For more information about tagging, including naming and usage conventions, see Tagging Resources in MediaStore. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaStoreService)(tagResourceOperation()),
  );

/** Removes tags from the specified container. You can specify one or more tags to remove. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaStoreService)(untagResourceOperation()),
  );

/** The makeMediaStoreClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeMediaStoreClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(mediaStoreService);
    const bindOperationPages = aws.bindOperationPages(mediaStoreService);
    const listContainersOperationDefinition = listContainersOperation();
    return {
      /** Creates a storage container to hold objects. A container is similar to a bucket in the Amazon S3 service. */
      createContainer: bindOperation(createContainerOperation()),
      /** Deletes the specified container. Before you make a DeleteContainer request, delete any objects in the container or in any folders in the container. You can delete only empty containers. Success means AWS accepted the request. */
      deleteContainer: bindOperation(deleteContainerOperation()),
      /** Deletes the access policy that is associated with the specified container. Success means AWS accepted the request. */
      deleteContainerPolicy: bindOperation(deleteContainerPolicyOperation()),
      /** Deletes the cross-origin resource sharing (CORS) configuration information that is set for the container. Success means AWS accepted the request. */
      deleteCorsPolicy: bindOperation(deleteCorsPolicyOperation()),
      /** Removes an object lifecycle policy from a container. It takes up to 20 minutes for the change to take effect. Success means AWS accepted the request. */
      deleteLifecyclePolicy: bindOperation(deleteLifecyclePolicyOperation()),
      /** Deletes the metric policy that is associated with the specified container. If there is no metric policy associated with the container, MediaStore doesn't send metrics to CloudWatch. Success means AWS accepted the request. */
      deleteMetricPolicy: bindOperation(deleteMetricPolicyOperation()),
      /** Retrieves the properties of the requested container. This request is commonly used to retrieve the endpoint of a container. An endpoint is a value assigned by the service when a new container is created. A container's endpoint does not change after it has been assigned. The DescribeContainer request returns a single Container object based on ContainerName. To return all Container objects that are associated with a specified AWS account, use ListContainers. */
      describeContainer: bindOperation(describeContainerOperation()),
      /** Retrieves the access policy for the specified container. For information about the data that is included in an access policy, see the AWS Identity and Access Management User Guide. */
      getContainerPolicy: bindOperation(getContainerPolicyOperation()),
      /** Returns the cross-origin resource sharing (CORS) configuration information that is set for the container. */
      getCorsPolicy: bindOperation(getCorsPolicyOperation()),
      /** Retrieves the object lifecycle policy that is assigned to a container. */
      getLifecyclePolicy: bindOperation(getLifecyclePolicyOperation()),
      /** Returns the metric policy for the specified container. */
      getMetricPolicy: bindOperation(getMetricPolicyOperation()),
      /** Lists the properties of all containers in AWS Elemental MediaStore. This call returns one page. Use listContainersPages to read subsequent pages. */
      listContainers: bindOperation(listContainersOperationDefinition),
      /** Returns a list of the tags assigned to the specified container. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Creates an access policy for the specified container to restrict the users and clients that can access it. For information about the data that is included in an access policy, see the AWS Identity and Access Management User Guide. Success means AWS accepted the request. */
      putContainerPolicy: bindOperation(putContainerPolicyOperation()),
      /** Sets the cross-origin resource sharing (CORS) configuration on a container so that the container can service cross-origin requests. For example, you might want to enable a request whose origin is http://www.example.com to access your AWS Elemental MediaStore container at my.example.container.com by using the browser's XMLHttpRequest capability. Success means AWS accepted the request. */
      putCorsPolicy: bindOperation(putCorsPolicyOperation()),
      /** Writes an object lifecycle policy to a container. If the container already has an object lifecycle policy, the service replaces the existing policy with the new policy. It takes up to 20 minutes for the change to take effect. Success means AWS accepted the request. */
      putLifecyclePolicy: bindOperation(putLifecyclePolicyOperation()),
      /** The metric policy that you want to add to the container. A metric policy allows AWS Elemental MediaStore to send metrics to Amazon CloudWatch. It takes up to 20 minutes for the new policy to take effect. Success means AWS accepted the request. */
      putMetricPolicy: bindOperation(putMetricPolicyOperation()),
      /** Starts access logging on the specified container. When you enable access logging on a container, MediaStore delivers access logs for objects stored in that container to Amazon CloudWatch Logs. Success means AWS accepted the request. */
      startAccessLogging: bindOperation(startAccessLoggingOperation()),
      /** Stops access logging on the specified container. When you stop access logging on a container, MediaStore stops sending access logs to Amazon CloudWatch Logs. These access logs are not saved and are not retrievable. Success means AWS accepted the request. */
      stopAccessLogging: bindOperation(stopAccessLoggingOperation()),
      /** Adds tags to the specified AWS Elemental MediaStore container. Tags are key:value pairs that you can associate with AWS resources. For example, the tag key might be "customer" and the tag value might be "companyA." You can specify one or more tags to add to each container. You can add up to 50 tags to each container. For more information about tagging, including naming and usage conventions, see Tagging Resources in MediaStore. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes tags from the specified container. You can specify one or more tags to remove. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listContainersPages: bindOperationPages(
        listContainersOperationDefinition,
      ),
    };
  },
);
