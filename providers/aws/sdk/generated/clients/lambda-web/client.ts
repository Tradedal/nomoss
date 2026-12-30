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
  CreateWebFunctionEndpointRequest as Schemas_CreateWebFunctionEndpointRequest,
  CreateWebFunctionEndpointResponseContent as Schemas_CreateWebFunctionEndpointResponseContent,
  CreateWebFunctionRequest as Schemas_CreateWebFunctionRequest,
  CreateWebFunctionResponseContent as Schemas_CreateWebFunctionResponseContent,
  CreateWebFunctionRevisionRequest as Schemas_CreateWebFunctionRevisionRequest,
  CreateWebFunctionRevisionResponseContent as Schemas_CreateWebFunctionRevisionResponseContent,
  DeleteResourcePolicyRequest as Schemas_DeleteResourcePolicyRequest,
  DeleteWebFunctionEndpointRequest as Schemas_DeleteWebFunctionEndpointRequest,
  DeleteWebFunctionRequest as Schemas_DeleteWebFunctionRequest,
  DeleteWebFunctionRevisionRequest as Schemas_DeleteWebFunctionRevisionRequest,
  GetResourcePolicyRequest as Schemas_GetResourcePolicyRequest,
  GetResourcePolicyResponseContent as Schemas_GetResourcePolicyResponseContent,
  GetWebAccountSettingsRequest as Schemas_GetWebAccountSettingsRequest,
  GetWebAccountSettingsResponseContent as Schemas_GetWebAccountSettingsResponseContent,
  GetWebFunctionEndpointRequest as Schemas_GetWebFunctionEndpointRequest,
  GetWebFunctionEndpointResponseContent as Schemas_GetWebFunctionEndpointResponseContent,
  GetWebFunctionRequest as Schemas_GetWebFunctionRequest,
  GetWebFunctionResponseContent as Schemas_GetWebFunctionResponseContent,
  GetWebFunctionRevisionRequest as Schemas_GetWebFunctionRevisionRequest,
  GetWebFunctionRevisionResponseContent as Schemas_GetWebFunctionRevisionResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListTagsRequest as Schemas_ListTagsRequest,
  ListTagsResponseContent as Schemas_ListTagsResponseContent,
  ListWebFunctionEndpointsRequest as Schemas_ListWebFunctionEndpointsRequest,
  ListWebFunctionEndpointsResponseContent as Schemas_ListWebFunctionEndpointsResponseContent,
  ListWebFunctionRevisionsRequest as Schemas_ListWebFunctionRevisionsRequest,
  ListWebFunctionRevisionsResponseContent as Schemas_ListWebFunctionRevisionsResponseContent,
  ListWebFunctionsRequest as Schemas_ListWebFunctionsRequest,
  ListWebFunctionsResponseContent as Schemas_ListWebFunctionsResponseContent,
  PutResourcePolicyRequest as Schemas_PutResourcePolicyRequest,
  PutResourcePolicyResponseContent as Schemas_PutResourcePolicyResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateWebFunctionEndpointRequest as Schemas_UpdateWebFunctionEndpointRequest,
  UpdateWebFunctionEndpointResponseContent as Schemas_UpdateWebFunctionEndpointResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const lambdaWebService: AwsServiceDefinition = {
  service: "com.amazonaws.lambdaweb#LambdaWeb",
  version: "2025-03-07",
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

const lambdaWebErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const lambdaWebErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const lambdaWebErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const lambdaWebErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const lambdaWebErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const lambdaWebErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_ThrottlingException,
};

const lambdaWebErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const createWebFunctionOperation = () =>
  ({
    name: "CreateWebFunction",
    method: "PUT",
    path: "/2025-03-07/web-functions",
    rest: {
      status: 202,
    },
    requestFields: {
      payload: Schemas_CreateWebFunctionRequest.mapFields(
        FxStruct_pick([
          "functionName",
          "revisionConfig",
          "endpointConfig",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateWebFunctionRequest,
    output: Schemas_CreateWebFunctionResponseContent,
    errors: [
      lambdaWebErrorAccessDeniedException,
      lambdaWebErrorConflictException,
      lambdaWebErrorInternalServerException,
      lambdaWebErrorResourceNotFoundException,
      lambdaWebErrorServiceQuotaExceededException,
      lambdaWebErrorThrottlingException,
      lambdaWebErrorValidationException,
    ],
  }) as const;

const createWebFunctionEndpointOperation = () =>
  ({
    name: "CreateWebFunctionEndpoint",
    method: "PUT",
    path: "/2025-03-07/web-functions/:functionName/endpoints",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_CreateWebFunctionEndpointRequest.mapFields(
        FxStruct_pick(["functionName"]),
      ),
      payload: Schemas_CreateWebFunctionEndpointRequest.mapFields(
        FxStruct_pick([
          "revisionWeights",
          "autoDeploymentMode",
          "scalingConfig",
          "endpointType",
          "regions",
          "endpointName",
          "description",
          "authType",
          "throttleConfig",
        ]),
      ),
    },
    input: Schemas_CreateWebFunctionEndpointRequest,
    output: Schemas_CreateWebFunctionEndpointResponseContent,
    errors: [
      lambdaWebErrorAccessDeniedException,
      lambdaWebErrorConflictException,
      lambdaWebErrorInternalServerException,
      lambdaWebErrorResourceNotFoundException,
      lambdaWebErrorServiceQuotaExceededException,
      lambdaWebErrorThrottlingException,
      lambdaWebErrorValidationException,
    ],
  }) as const;

const createWebFunctionRevisionOperation = () =>
  ({
    name: "CreateWebFunctionRevision",
    method: "POST",
    path: "/2025-03-07/web-functions/:functionName/revisions",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_CreateWebFunctionRevisionRequest.mapFields(
        FxStruct_pick(["functionName"]),
      ),
      payload: Schemas_CreateWebFunctionRevisionRequest.mapFields(
        FxStruct_pick([
          "buildConfig",
          "serviceConfig",
          "kmsKeyArn",
          "description",
        ]),
      ),
    },
    input: Schemas_CreateWebFunctionRevisionRequest,
    output: Schemas_CreateWebFunctionRevisionResponseContent,
    errors: [
      lambdaWebErrorAccessDeniedException,
      lambdaWebErrorConflictException,
      lambdaWebErrorInternalServerException,
      lambdaWebErrorResourceNotFoundException,
      lambdaWebErrorServiceQuotaExceededException,
      lambdaWebErrorThrottlingException,
      lambdaWebErrorValidationException,
    ],
  }) as const;

const deleteResourcePolicyOperation = () =>
  ({
    name: "DeleteResourcePolicy",
    method: "DELETE",
    path: "/2025-03-07/resource-policy/:resourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteResourcePolicyRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      query: Schemas_DeleteResourcePolicyRequest.mapFields(
        FxStruct_pick(["revisionId"]),
      ).pipe(
        FxSchema_encodeKeys({
          revisionId: "RevisionId",
        }),
      ),
    },
    input: Schemas_DeleteResourcePolicyRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      lambdaWebErrorAccessDeniedException,
      lambdaWebErrorConflictException,
      lambdaWebErrorInternalServerException,
      lambdaWebErrorResourceNotFoundException,
      lambdaWebErrorThrottlingException,
      lambdaWebErrorValidationException,
    ],
  }) as const;

const deleteWebFunctionOperation = () =>
  ({
    resourceDelete: {
      resource: "WebFunction",
      members: ["functionName"],
    },
    name: "DeleteWebFunction",
    method: "DELETE",
    path: "/2025-03-07/web-functions/:functionName",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteWebFunctionRequest.mapFields(
        FxStruct_pick(["functionName"]),
      ),
    },
    input: Schemas_DeleteWebFunctionRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      lambdaWebErrorAccessDeniedException,
      lambdaWebErrorConflictException,
      lambdaWebErrorInternalServerException,
      lambdaWebErrorResourceNotFoundException,
      lambdaWebErrorThrottlingException,
      lambdaWebErrorValidationException,
    ],
  }) as const;

const deleteWebFunctionEndpointOperation = () =>
  ({
    resourceDelete: {
      resource: "WebFunctionEndpoint",
      members: ["endpointName", "functionName"],
    },
    name: "DeleteWebFunctionEndpoint",
    method: "DELETE",
    path: "/2025-03-07/web-functions/:functionName/endpoints/:endpointName",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteWebFunctionEndpointRequest.mapFields(
        FxStruct_pick(["functionName", "endpointName"]),
      ),
    },
    input: Schemas_DeleteWebFunctionEndpointRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      lambdaWebErrorAccessDeniedException,
      lambdaWebErrorConflictException,
      lambdaWebErrorInternalServerException,
      lambdaWebErrorResourceNotFoundException,
      lambdaWebErrorThrottlingException,
      lambdaWebErrorValidationException,
    ],
  }) as const;

const deleteWebFunctionRevisionOperation = () =>
  ({
    resourceDelete: {
      resource: "WebFunctionRevision",
      members: ["functionName", "revisionId"],
    },
    name: "DeleteWebFunctionRevision",
    method: "DELETE",
    path: "/2025-03-07/web-functions/:functionName/revisions/:revisionId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteWebFunctionRevisionRequest.mapFields(
        FxStruct_pick(["revisionId", "functionName"]),
      ),
    },
    input: Schemas_DeleteWebFunctionRevisionRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      lambdaWebErrorAccessDeniedException,
      lambdaWebErrorConflictException,
      lambdaWebErrorInternalServerException,
      lambdaWebErrorResourceNotFoundException,
      lambdaWebErrorThrottlingException,
      lambdaWebErrorValidationException,
    ],
  }) as const;

const getResourcePolicyOperation = () =>
  ({
    name: "GetResourcePolicy",
    method: "GET",
    path: "/2025-03-07/resource-policy/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetResourcePolicyRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
    },
    input: Schemas_GetResourcePolicyRequest,
    output: Schemas_GetResourcePolicyResponseContent,
    errors: [
      lambdaWebErrorAccessDeniedException,
      lambdaWebErrorInternalServerException,
      lambdaWebErrorResourceNotFoundException,
      lambdaWebErrorThrottlingException,
      lambdaWebErrorValidationException,
    ],
  }) as const;

const getWebAccountSettingsOperation = () =>
  ({
    name: "GetWebAccountSettings",
    method: "GET",
    path: "/2025-03-07/web-account-settings",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_GetWebAccountSettingsRequest,
    output: Schemas_GetWebAccountSettingsResponseContent,
    errors: [
      lambdaWebErrorAccessDeniedException,
      lambdaWebErrorInternalServerException,
      lambdaWebErrorThrottlingException,
    ],
  }) as const;

const getWebFunctionOperation = () =>
  ({
    name: "GetWebFunction",
    method: "GET",
    path: "/2025-03-07/web-functions/:functionName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetWebFunctionRequest.mapFields(
        FxStruct_pick(["functionName"]),
      ),
    },
    input: Schemas_GetWebFunctionRequest,
    output: Schemas_GetWebFunctionResponseContent,
    errors: [
      lambdaWebErrorAccessDeniedException,
      lambdaWebErrorInternalServerException,
      lambdaWebErrorResourceNotFoundException,
      lambdaWebErrorThrottlingException,
      lambdaWebErrorValidationException,
    ],
  }) as const;

const getWebFunctionEndpointOperation = () =>
  ({
    name: "GetWebFunctionEndpoint",
    method: "GET",
    path: "/2025-03-07/web-functions/:functionName/endpoints/:endpointName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetWebFunctionEndpointRequest.mapFields(
        FxStruct_pick(["functionName", "endpointName"]),
      ),
    },
    input: Schemas_GetWebFunctionEndpointRequest,
    output: Schemas_GetWebFunctionEndpointResponseContent,
    errors: [
      lambdaWebErrorAccessDeniedException,
      lambdaWebErrorInternalServerException,
      lambdaWebErrorResourceNotFoundException,
      lambdaWebErrorThrottlingException,
      lambdaWebErrorValidationException,
    ],
  }) as const;

const getWebFunctionRevisionOperation = () =>
  ({
    name: "GetWebFunctionRevision",
    method: "GET",
    path: "/2025-03-07/web-functions/:functionName/revisions/:revisionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetWebFunctionRevisionRequest.mapFields(
        FxStruct_pick(["revisionId", "functionName"]),
      ),
    },
    input: Schemas_GetWebFunctionRevisionRequest,
    output: Schemas_GetWebFunctionRevisionResponseContent,
    errors: [
      lambdaWebErrorAccessDeniedException,
      lambdaWebErrorInternalServerException,
      lambdaWebErrorResourceNotFoundException,
      lambdaWebErrorThrottlingException,
      lambdaWebErrorValidationException,
    ],
  }) as const;

const listTagsOperation = () =>
  ({
    name: "ListTags",
    method: "GET",
    path: "/2025-03-07/tags/:resource",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTagsRequest.mapFields(FxStruct_pick(["resource"])),
    },
    input: Schemas_ListTagsRequest,
    output: Schemas_ListTagsResponseContent,
    errors: [
      lambdaWebErrorAccessDeniedException,
      lambdaWebErrorInternalServerException,
      lambdaWebErrorResourceNotFoundException,
      lambdaWebErrorThrottlingException,
      lambdaWebErrorValidationException,
    ],
  }) as const;

const listWebFunctionEndpointsOperation = () =>
  ({
    name: "ListWebFunctionEndpoints",
    method: "POST",
    path: "/2025-03-07/web-functions/:functionName/list-endpoints",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListWebFunctionEndpointsRequest.mapFields(
        FxStruct_pick(["functionName"]),
      ),
      payload: Schemas_ListWebFunctionEndpointsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "filters"]),
      ),
    },
    input: Schemas_ListWebFunctionEndpointsRequest,
    output: Schemas_ListWebFunctionEndpointsResponseContent,
    errors: [
      lambdaWebErrorAccessDeniedException,
      lambdaWebErrorInternalServerException,
      lambdaWebErrorResourceNotFoundException,
      lambdaWebErrorThrottlingException,
      lambdaWebErrorValidationException,
    ],
  }) as const;

const listWebFunctionRevisionsOperation = () =>
  ({
    name: "ListWebFunctionRevisions",
    method: "POST",
    path: "/2025-03-07/web-functions/:functionName/list-revisions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListWebFunctionRevisionsRequest.mapFields(
        FxStruct_pick(["functionName"]),
      ),
      payload: Schemas_ListWebFunctionRevisionsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "filters"]),
      ),
    },
    input: Schemas_ListWebFunctionRevisionsRequest,
    output: Schemas_ListWebFunctionRevisionsResponseContent,
    errors: [
      lambdaWebErrorAccessDeniedException,
      lambdaWebErrorInternalServerException,
      lambdaWebErrorResourceNotFoundException,
      lambdaWebErrorThrottlingException,
      lambdaWebErrorValidationException,
    ],
  }) as const;

const listWebFunctionsOperation = () =>
  ({
    name: "ListWebFunctions",
    method: "POST",
    path: "/2025-03-07/web-functions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListWebFunctionsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "filters"]),
      ),
    },
    input: Schemas_ListWebFunctionsRequest,
    output: Schemas_ListWebFunctionsResponseContent,
    errors: [
      lambdaWebErrorAccessDeniedException,
      lambdaWebErrorInternalServerException,
      lambdaWebErrorThrottlingException,
      lambdaWebErrorValidationException,
    ],
  }) as const;

const putResourcePolicyOperation = () =>
  ({
    name: "PutResourcePolicy",
    method: "PUT",
    path: "/2025-03-07/resource-policy/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutResourcePolicyRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_PutResourcePolicyRequest.mapFields(
        FxStruct_pick(["RevisionId", "Policy"]),
      ),
    },
    input: Schemas_PutResourcePolicyRequest,
    output: Schemas_PutResourcePolicyResponseContent,
    errors: [
      lambdaWebErrorAccessDeniedException,
      lambdaWebErrorConflictException,
      lambdaWebErrorInternalServerException,
      lambdaWebErrorResourceNotFoundException,
      lambdaWebErrorServiceQuotaExceededException,
      lambdaWebErrorThrottlingException,
      lambdaWebErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/2025-03-07/tags/:resource",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["resource"])),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["Tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      lambdaWebErrorAccessDeniedException,
      lambdaWebErrorConflictException,
      lambdaWebErrorInternalServerException,
      lambdaWebErrorResourceNotFoundException,
      lambdaWebErrorServiceQuotaExceededException,
      lambdaWebErrorThrottlingException,
      lambdaWebErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/2025-03-07/tags/:resource",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["resource"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      lambdaWebErrorAccessDeniedException,
      lambdaWebErrorConflictException,
      lambdaWebErrorInternalServerException,
      lambdaWebErrorResourceNotFoundException,
      lambdaWebErrorThrottlingException,
      lambdaWebErrorValidationException,
    ],
  }) as const;

const updateWebFunctionEndpointOperation = () =>
  ({
    name: "UpdateWebFunctionEndpoint",
    method: "PATCH",
    path: "/2025-03-07/web-functions/:functionName/endpoints/:endpointName",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateWebFunctionEndpointRequest.mapFields(
        FxStruct_pick(["functionName", "endpointName"]),
      ),
      payload: Schemas_UpdateWebFunctionEndpointRequest.mapFields(
        FxStruct_pick([
          "revisionWeights",
          "autoDeploymentMode",
          "scalingConfig",
          "description",
          "authType",
          "throttleConfig",
        ]),
      ),
    },
    input: Schemas_UpdateWebFunctionEndpointRequest,
    output: Schemas_UpdateWebFunctionEndpointResponseContent,
    errors: [
      lambdaWebErrorAccessDeniedException,
      lambdaWebErrorConflictException,
      lambdaWebErrorInternalServerException,
      lambdaWebErrorResourceNotFoundException,
      lambdaWebErrorServiceQuotaExceededException,
      lambdaWebErrorThrottlingException,
      lambdaWebErrorValidationException,
    ],
  }) as const;

/** Creates a web function with an initial revision and endpoint. To create a web function, you provide the function name, revision configuration (code and service settings), and endpoint configuration. */
export const makeCreateWebFunction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaWebService)(createWebFunctionOperation()),
  );

/** Creates an endpoint for a web function. An endpoint exposes the web function over HTTPS and routes traffic to one or more revisions. */
export const makeCreateWebFunctionEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaWebService)(createWebFunctionEndpointOperation()),
  );

/** Creates an immutable revision for a web function. A revision represents a specific version of the function code and configuration. */
export const makeCreateWebFunctionRevision = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaWebService)(createWebFunctionRevisionOperation()),
  );

/** Removes the resource-based policy from a web function. Success means AWS accepted the request. */
export const makeDeleteResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaWebService)(deleteResourcePolicyOperation()),
  );

/** Deletes a web function and all of its associated revisions and endpoints. Success means AWS accepted the request. */
export const makeDeleteWebFunction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaWebService)(deleteWebFunctionOperation()),
  );

/** Deletes a web function endpoint. Success means AWS accepted the request. */
export const makeDeleteWebFunctionEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaWebService)(deleteWebFunctionEndpointOperation()),
  );

/** Deletes a web function revision. You cannot delete a revision that is currently serving traffic on an endpoint. Success means AWS accepted the request. */
export const makeDeleteWebFunctionRevision = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaWebService)(deleteWebFunctionRevisionOperation()),
  );

/** Retrieves the resource-based policy attached to a web function. */
export const makeGetResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaWebService)(getResourcePolicyOperation()),
  );

/** Retrieves details about your AWS Lambda Web Functions account settings for the current AWS Region, including the quotas that apply to web functions and your current usage. */
export const makeGetWebAccountSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaWebService)(getWebAccountSettingsOperation()),
  );

/** Retrieves details about a web function, including its current state and configuration. */
export const makeGetWebFunction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaWebService)(getWebFunctionOperation()),
  );

/** Retrieves details about a web function endpoint, including its current state, configuration, and domain name. */
export const makeGetWebFunctionEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaWebService)(getWebFunctionEndpointOperation()),
  );

/** Retrieves details about a web function revision, including its state and configuration. */
export const makeGetWebFunctionRevision = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaWebService)(getWebFunctionRevisionOperation()),
  );

/** Returns a list of tags applied to a web function. */
export const makeListTags = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaWebService)(listTagsOperation()),
  );

/** Lists endpoints for a web function. Use pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listWebFunctionEndpointsPages to read subsequent pages. */
export const makeListWebFunctionEndpoints = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaWebService)(listWebFunctionEndpointsOperation()),
  );

/** Lists revisions for a web function. Use pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listWebFunctionRevisionsPages to read subsequent pages. */
export const makeListWebFunctionRevisions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaWebService)(listWebFunctionRevisionsOperation()),
  );

/** Lists web functions in your account. Use pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listWebFunctionsPages to read subsequent pages. */
export const makeListWebFunctions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaWebService)(listWebFunctionsOperation()),
  );

/** Adds or updates a resource-based policy on a web function. A resource-based policy grants permissions to other AWS accounts or services to perform actions on the web function. */
export const makePutResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaWebService)(putResourcePolicyOperation()),
  );

/** Adds tags to a web function. If a tag key already exists, the existing value is overwritten with the new value. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaWebService)(tagResourceOperation()),
  );

/** Removes tags from a web function. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaWebService)(untagResourceOperation()),
  );

/** Updates the configuration of a web function endpoint. You can modify the authorization type, auto-deployment mode, revision weights, scaling, and throttling settings. */
export const makeUpdateWebFunctionEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lambdaWebService)(updateWebFunctionEndpointOperation()),
  );

/** The makeLambdaWebClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeLambdaWebClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(lambdaWebService);
    const bindOperationPages = aws.bindOperationPages(lambdaWebService);
    const listWebFunctionEndpointsOperationDefinition =
      listWebFunctionEndpointsOperation();
    const listWebFunctionRevisionsOperationDefinition =
      listWebFunctionRevisionsOperation();
    const listWebFunctionsOperationDefinition = listWebFunctionsOperation();
    return {
      /** Creates a web function with an initial revision and endpoint. To create a web function, you provide the function name, revision configuration (code and service settings), and endpoint configuration. */
      createWebFunction: bindOperation(createWebFunctionOperation()),
      /** Creates an endpoint for a web function. An endpoint exposes the web function over HTTPS and routes traffic to one or more revisions. */
      createWebFunctionEndpoint: bindOperation(
        createWebFunctionEndpointOperation(),
      ),
      /** Creates an immutable revision for a web function. A revision represents a specific version of the function code and configuration. */
      createWebFunctionRevision: bindOperation(
        createWebFunctionRevisionOperation(),
      ),
      /** Removes the resource-based policy from a web function. Success means AWS accepted the request. */
      deleteResourcePolicy: bindOperation(deleteResourcePolicyOperation()),
      /** Deletes a web function and all of its associated revisions and endpoints. Success means AWS accepted the request. */
      deleteWebFunction: bindOperation(deleteWebFunctionOperation()),
      /** Deletes a web function endpoint. Success means AWS accepted the request. */
      deleteWebFunctionEndpoint: bindOperation(
        deleteWebFunctionEndpointOperation(),
      ),
      /** Deletes a web function revision. You cannot delete a revision that is currently serving traffic on an endpoint. Success means AWS accepted the request. */
      deleteWebFunctionRevision: bindOperation(
        deleteWebFunctionRevisionOperation(),
      ),
      /** Retrieves the resource-based policy attached to a web function. */
      getResourcePolicy: bindOperation(getResourcePolicyOperation()),
      /** Retrieves details about your AWS Lambda Web Functions account settings for the current AWS Region, including the quotas that apply to web functions and your current usage. */
      getWebAccountSettings: bindOperation(getWebAccountSettingsOperation()),
      /** Retrieves details about a web function, including its current state and configuration. */
      getWebFunction: bindOperation(getWebFunctionOperation()),
      /** Retrieves details about a web function endpoint, including its current state, configuration, and domain name. */
      getWebFunctionEndpoint: bindOperation(getWebFunctionEndpointOperation()),
      /** Retrieves details about a web function revision, including its state and configuration. */
      getWebFunctionRevision: bindOperation(getWebFunctionRevisionOperation()),
      /** Returns a list of tags applied to a web function. */
      listTags: bindOperation(listTagsOperation()),
      /** Lists endpoints for a web function. Use pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listWebFunctionEndpointsPages to read subsequent pages. */
      listWebFunctionEndpoints: bindOperation(
        listWebFunctionEndpointsOperationDefinition,
      ),
      /** Lists revisions for a web function. Use pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listWebFunctionRevisionsPages to read subsequent pages. */
      listWebFunctionRevisions: bindOperation(
        listWebFunctionRevisionsOperationDefinition,
      ),
      /** Lists web functions in your account. Use pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listWebFunctionsPages to read subsequent pages. */
      listWebFunctions: bindOperation(listWebFunctionsOperationDefinition),
      /** Adds or updates a resource-based policy on a web function. A resource-based policy grants permissions to other AWS accounts or services to perform actions on the web function. */
      putResourcePolicy: bindOperation(putResourcePolicyOperation()),
      /** Adds tags to a web function. If a tag key already exists, the existing value is overwritten with the new value. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes tags from a web function. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the configuration of a web function endpoint. You can modify the authorization type, auto-deployment mode, revision weights, scaling, and throttling settings. */
      updateWebFunctionEndpoint: bindOperation(
        updateWebFunctionEndpointOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listWebFunctionEndpointsPages: bindOperationPages(
        listWebFunctionEndpointsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listWebFunctionRevisionsPages: bindOperationPages(
        listWebFunctionRevisionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listWebFunctionsPages: bindOperationPages(
        listWebFunctionsOperationDefinition,
      ),
    };
  },
);
