import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AssociateEntityToThingRequest as Schemas_AssociateEntityToThingRequest,
  CreateFlowTemplateRequest as Schemas_CreateFlowTemplateRequest,
  CreateFlowTemplateResponse as Schemas_CreateFlowTemplateResponse,
  CreateSystemInstanceRequest as Schemas_CreateSystemInstanceRequest,
  CreateSystemInstanceResponse as Schemas_CreateSystemInstanceResponse,
  CreateSystemTemplateRequest as Schemas_CreateSystemTemplateRequest,
  CreateSystemTemplateResponse as Schemas_CreateSystemTemplateResponse,
  DeleteFlowTemplateRequest as Schemas_DeleteFlowTemplateRequest,
  DeleteNamespaceRequest as Schemas_DeleteNamespaceRequest,
  DeleteNamespaceResponse as Schemas_DeleteNamespaceResponse,
  DeleteSystemInstanceRequest as Schemas_DeleteSystemInstanceRequest,
  DeleteSystemTemplateRequest as Schemas_DeleteSystemTemplateRequest,
  DeploySystemInstanceRequest as Schemas_DeploySystemInstanceRequest,
  DeploySystemInstanceResponse as Schemas_DeploySystemInstanceResponse,
  DeprecateFlowTemplateRequest as Schemas_DeprecateFlowTemplateRequest,
  DeprecateSystemTemplateRequest as Schemas_DeprecateSystemTemplateRequest,
  DescribeNamespaceRequest as Schemas_DescribeNamespaceRequest,
  DescribeNamespaceResponse as Schemas_DescribeNamespaceResponse,
  DissociateEntityFromThingRequest as Schemas_DissociateEntityFromThingRequest,
  GetEntitiesRequest as Schemas_GetEntitiesRequest,
  GetEntitiesResponse as Schemas_GetEntitiesResponse,
  GetFlowTemplateRequest as Schemas_GetFlowTemplateRequest,
  GetFlowTemplateResponse as Schemas_GetFlowTemplateResponse,
  GetFlowTemplateRevisionsRequest as Schemas_GetFlowTemplateRevisionsRequest,
  GetFlowTemplateRevisionsResponse as Schemas_GetFlowTemplateRevisionsResponse,
  GetNamespaceDeletionStatusRequest as Schemas_GetNamespaceDeletionStatusRequest,
  GetNamespaceDeletionStatusResponse as Schemas_GetNamespaceDeletionStatusResponse,
  GetSystemInstanceRequest as Schemas_GetSystemInstanceRequest,
  GetSystemInstanceResponse as Schemas_GetSystemInstanceResponse,
  GetSystemTemplateRequest as Schemas_GetSystemTemplateRequest,
  GetSystemTemplateResponse as Schemas_GetSystemTemplateResponse,
  GetSystemTemplateRevisionsRequest as Schemas_GetSystemTemplateRevisionsRequest,
  GetSystemTemplateRevisionsResponse as Schemas_GetSystemTemplateRevisionsResponse,
  GetUploadStatusRequest as Schemas_GetUploadStatusRequest,
  GetUploadStatusResponse as Schemas_GetUploadStatusResponse,
  InternalFailureException as Schemas_InternalFailureException,
  InvalidRequestException as Schemas_InvalidRequestException,
  LimitExceededException as Schemas_LimitExceededException,
  ListFlowExecutionMessagesRequest as Schemas_ListFlowExecutionMessagesRequest,
  ListFlowExecutionMessagesResponse as Schemas_ListFlowExecutionMessagesResponse,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  ResourceAlreadyExistsException as Schemas_ResourceAlreadyExistsException,
  ResourceInUseException as Schemas_ResourceInUseException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  SearchEntitiesRequest as Schemas_SearchEntitiesRequest,
  SearchEntitiesResponse as Schemas_SearchEntitiesResponse,
  SearchFlowExecutionsRequest as Schemas_SearchFlowExecutionsRequest,
  SearchFlowExecutionsResponse as Schemas_SearchFlowExecutionsResponse,
  SearchFlowTemplatesRequest as Schemas_SearchFlowTemplatesRequest,
  SearchFlowTemplatesResponse as Schemas_SearchFlowTemplatesResponse,
  SearchSystemInstancesRequest as Schemas_SearchSystemInstancesRequest,
  SearchSystemInstancesResponse as Schemas_SearchSystemInstancesResponse,
  SearchSystemTemplatesRequest as Schemas_SearchSystemTemplatesRequest,
  SearchSystemTemplatesResponse as Schemas_SearchSystemTemplatesResponse,
  SearchThingsRequest as Schemas_SearchThingsRequest,
  SearchThingsResponse as Schemas_SearchThingsResponse,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UndeploySystemInstanceRequest as Schemas_UndeploySystemInstanceRequest,
  UndeploySystemInstanceResponse as Schemas_UndeploySystemInstanceResponse,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateFlowTemplateRequest as Schemas_UpdateFlowTemplateRequest,
  UpdateFlowTemplateResponse as Schemas_UpdateFlowTemplateResponse,
  UpdateSystemTemplateRequest as Schemas_UpdateSystemTemplateRequest,
  UpdateSystemTemplateResponse as Schemas_UpdateSystemTemplateResponse,
  UploadEntityDefinitionsRequest as Schemas_UploadEntityDefinitionsRequest,
  UploadEntityDefinitionsResponse as Schemas_UploadEntityDefinitionsResponse,
} from "./schemas.js";

export const ioTThingsGraphService: AwsServiceDefinition = {
  service: "com.amazonaws.iotthingsgraph#IotThingsGraphFrontEndService",
  version: "2018-09-06",
  protocol: "awsJson1_1",
  signingName: "iotthingsgraph",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://iotthingsgraph.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://iotthingsgraph.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://iotthingsgraph.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://iotthingsgraph.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://iotthingsgraph.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://iotthingsgraph.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://iotthingsgraph-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://iotthingsgraph-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://iotthingsgraph-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://iotthingsgraph-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://iotthingsgraph-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://iotthingsgraph-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://iotthingsgraph.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://iotthingsgraph.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://iotthingsgraph.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://iotthingsgraph.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://iotthingsgraph.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://iotthingsgraph.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://iotthingsgraph-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://iotthingsgraph-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://iotthingsgraph-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://iotthingsgraph-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://iotthingsgraph-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://iotthingsgraph-fips.{region}.api.amazonwebservices.eu",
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

const ioTThingsGraphErrorInvalidRequestException = {
  name: "InvalidRequestException",
  retryable: null,
  schema: Schemas_InvalidRequestException,
};

const ioTThingsGraphErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const ioTThingsGraphErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const ioTThingsGraphErrorInternalFailureException = {
  name: "InternalFailureException",
  retryable: null,
  schema: Schemas_InternalFailureException,
};

const ioTThingsGraphErrorResourceAlreadyExistsException = {
  name: "ResourceAlreadyExistsException",
  retryable: null,
  schema: Schemas_ResourceAlreadyExistsException,
};

const ioTThingsGraphErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const ioTThingsGraphErrorResourceInUseException = {
  name: "ResourceInUseException",
  retryable: null,
  schema: Schemas_ResourceInUseException,
};

const associateEntityToThingOperation = () =>
  ({
    name: "AssociateEntityToThing",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IotThingsGraphFrontEndService.AssociateEntityToThing",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AssociateEntityToThingRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AssociateEntityToThingRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ioTThingsGraphErrorInvalidRequestException,
      ioTThingsGraphErrorResourceNotFoundException,
      ioTThingsGraphErrorThrottlingException,
      ioTThingsGraphErrorInternalFailureException,
    ],
  }) as const;

const createFlowTemplateOperation = () =>
  ({
    name: "CreateFlowTemplate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IotThingsGraphFrontEndService.CreateFlowTemplate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateFlowTemplateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateFlowTemplateRequest,
    output: Schemas_CreateFlowTemplateResponse,
    errors: [
      ioTThingsGraphErrorInvalidRequestException,
      ioTThingsGraphErrorResourceAlreadyExistsException,
      ioTThingsGraphErrorLimitExceededException,
      ioTThingsGraphErrorThrottlingException,
      ioTThingsGraphErrorInternalFailureException,
    ],
  }) as const;

const createSystemInstanceOperation = () =>
  ({
    name: "CreateSystemInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IotThingsGraphFrontEndService.CreateSystemInstance",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateSystemInstanceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateSystemInstanceRequest,
    output: Schemas_CreateSystemInstanceResponse,
    errors: [
      ioTThingsGraphErrorInvalidRequestException,
      ioTThingsGraphErrorResourceAlreadyExistsException,
      ioTThingsGraphErrorLimitExceededException,
      ioTThingsGraphErrorThrottlingException,
      ioTThingsGraphErrorInternalFailureException,
    ],
  }) as const;

const createSystemTemplateOperation = () =>
  ({
    name: "CreateSystemTemplate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IotThingsGraphFrontEndService.CreateSystemTemplate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateSystemTemplateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateSystemTemplateRequest,
    output: Schemas_CreateSystemTemplateResponse,
    errors: [
      ioTThingsGraphErrorInvalidRequestException,
      ioTThingsGraphErrorResourceAlreadyExistsException,
      ioTThingsGraphErrorThrottlingException,
      ioTThingsGraphErrorInternalFailureException,
    ],
  }) as const;

const deleteFlowTemplateOperation = () =>
  ({
    name: "DeleteFlowTemplate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IotThingsGraphFrontEndService.DeleteFlowTemplate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteFlowTemplateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteFlowTemplateRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ioTThingsGraphErrorInvalidRequestException,
      ioTThingsGraphErrorResourceInUseException,
      ioTThingsGraphErrorThrottlingException,
      ioTThingsGraphErrorInternalFailureException,
    ],
  }) as const;

const deleteNamespaceOperation = () =>
  ({
    name: "DeleteNamespace",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IotThingsGraphFrontEndService.DeleteNamespace",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteNamespaceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteNamespaceRequest,
    output: Schemas_DeleteNamespaceResponse,
    errors: [
      ioTThingsGraphErrorThrottlingException,
      ioTThingsGraphErrorInternalFailureException,
    ],
  }) as const;

const deleteSystemInstanceOperation = () =>
  ({
    name: "DeleteSystemInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IotThingsGraphFrontEndService.DeleteSystemInstance",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteSystemInstanceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteSystemInstanceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ioTThingsGraphErrorInvalidRequestException,
      ioTThingsGraphErrorResourceInUseException,
      ioTThingsGraphErrorThrottlingException,
      ioTThingsGraphErrorInternalFailureException,
    ],
  }) as const;

const deleteSystemTemplateOperation = () =>
  ({
    name: "DeleteSystemTemplate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IotThingsGraphFrontEndService.DeleteSystemTemplate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteSystemTemplateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteSystemTemplateRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ioTThingsGraphErrorInvalidRequestException,
      ioTThingsGraphErrorResourceInUseException,
      ioTThingsGraphErrorThrottlingException,
      ioTThingsGraphErrorInternalFailureException,
    ],
  }) as const;

const deploySystemInstanceOperation = () =>
  ({
    name: "DeploySystemInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IotThingsGraphFrontEndService.DeploySystemInstance",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeploySystemInstanceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeploySystemInstanceRequest,
    output: Schemas_DeploySystemInstanceResponse,
    errors: [
      ioTThingsGraphErrorInvalidRequestException,
      ioTThingsGraphErrorResourceNotFoundException,
      ioTThingsGraphErrorResourceInUseException,
      ioTThingsGraphErrorThrottlingException,
      ioTThingsGraphErrorInternalFailureException,
    ],
  }) as const;

const deprecateFlowTemplateOperation = () =>
  ({
    name: "DeprecateFlowTemplate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IotThingsGraphFrontEndService.DeprecateFlowTemplate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeprecateFlowTemplateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeprecateFlowTemplateRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ioTThingsGraphErrorInvalidRequestException,
      ioTThingsGraphErrorResourceNotFoundException,
      ioTThingsGraphErrorThrottlingException,
      ioTThingsGraphErrorInternalFailureException,
    ],
  }) as const;

const deprecateSystemTemplateOperation = () =>
  ({
    name: "DeprecateSystemTemplate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IotThingsGraphFrontEndService.DeprecateSystemTemplate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeprecateSystemTemplateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeprecateSystemTemplateRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ioTThingsGraphErrorInvalidRequestException,
      ioTThingsGraphErrorResourceNotFoundException,
      ioTThingsGraphErrorThrottlingException,
      ioTThingsGraphErrorInternalFailureException,
    ],
  }) as const;

const describeNamespaceOperation = () =>
  ({
    name: "DescribeNamespace",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IotThingsGraphFrontEndService.DescribeNamespace",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeNamespaceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeNamespaceRequest,
    output: Schemas_DescribeNamespaceResponse,
    errors: [
      ioTThingsGraphErrorInvalidRequestException,
      ioTThingsGraphErrorResourceNotFoundException,
      ioTThingsGraphErrorThrottlingException,
      ioTThingsGraphErrorInternalFailureException,
    ],
  }) as const;

const dissociateEntityFromThingOperation = () =>
  ({
    name: "DissociateEntityFromThing",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IotThingsGraphFrontEndService.DissociateEntityFromThing",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DissociateEntityFromThingRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DissociateEntityFromThingRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ioTThingsGraphErrorInvalidRequestException,
      ioTThingsGraphErrorResourceNotFoundException,
      ioTThingsGraphErrorThrottlingException,
      ioTThingsGraphErrorInternalFailureException,
    ],
  }) as const;

const getEntitiesOperation = () =>
  ({
    name: "GetEntities",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IotThingsGraphFrontEndService.GetEntities",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetEntitiesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetEntitiesRequest,
    output: Schemas_GetEntitiesResponse,
    errors: [
      ioTThingsGraphErrorInvalidRequestException,
      ioTThingsGraphErrorResourceNotFoundException,
      ioTThingsGraphErrorThrottlingException,
      ioTThingsGraphErrorInternalFailureException,
    ],
  }) as const;

const getFlowTemplateOperation = () =>
  ({
    name: "GetFlowTemplate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IotThingsGraphFrontEndService.GetFlowTemplate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetFlowTemplateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetFlowTemplateRequest,
    output: Schemas_GetFlowTemplateResponse,
    errors: [
      ioTThingsGraphErrorInvalidRequestException,
      ioTThingsGraphErrorResourceNotFoundException,
      ioTThingsGraphErrorThrottlingException,
      ioTThingsGraphErrorInternalFailureException,
    ],
  }) as const;

const getFlowTemplateRevisionsOperation = () =>
  ({
    name: "GetFlowTemplateRevisions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IotThingsGraphFrontEndService.GetFlowTemplateRevisions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_GetFlowTemplateRevisionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetFlowTemplateRevisionsRequest,
    output: Schemas_GetFlowTemplateRevisionsResponse,
    errors: [
      ioTThingsGraphErrorInvalidRequestException,
      ioTThingsGraphErrorResourceNotFoundException,
      ioTThingsGraphErrorThrottlingException,
      ioTThingsGraphErrorInternalFailureException,
    ],
  }) as const;

const getNamespaceDeletionStatusOperation = () =>
  ({
    name: "GetNamespaceDeletionStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "IotThingsGraphFrontEndService.GetNamespaceDeletionStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetNamespaceDeletionStatusRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetNamespaceDeletionStatusRequest,
    output: Schemas_GetNamespaceDeletionStatusResponse,
    errors: [
      ioTThingsGraphErrorInvalidRequestException,
      ioTThingsGraphErrorThrottlingException,
      ioTThingsGraphErrorInternalFailureException,
    ],
  }) as const;

const getSystemInstanceOperation = () =>
  ({
    name: "GetSystemInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IotThingsGraphFrontEndService.GetSystemInstance",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetSystemInstanceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetSystemInstanceRequest,
    output: Schemas_GetSystemInstanceResponse,
    errors: [
      ioTThingsGraphErrorInvalidRequestException,
      ioTThingsGraphErrorResourceNotFoundException,
      ioTThingsGraphErrorThrottlingException,
      ioTThingsGraphErrorInternalFailureException,
    ],
  }) as const;

const getSystemTemplateOperation = () =>
  ({
    name: "GetSystemTemplate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IotThingsGraphFrontEndService.GetSystemTemplate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetSystemTemplateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetSystemTemplateRequest,
    output: Schemas_GetSystemTemplateResponse,
    errors: [
      ioTThingsGraphErrorInvalidRequestException,
      ioTThingsGraphErrorResourceNotFoundException,
      ioTThingsGraphErrorThrottlingException,
      ioTThingsGraphErrorInternalFailureException,
    ],
  }) as const;

const getSystemTemplateRevisionsOperation = () =>
  ({
    name: "GetSystemTemplateRevisions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "IotThingsGraphFrontEndService.GetSystemTemplateRevisions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_GetSystemTemplateRevisionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetSystemTemplateRevisionsRequest,
    output: Schemas_GetSystemTemplateRevisionsResponse,
    errors: [
      ioTThingsGraphErrorInvalidRequestException,
      ioTThingsGraphErrorResourceNotFoundException,
      ioTThingsGraphErrorThrottlingException,
      ioTThingsGraphErrorInternalFailureException,
    ],
  }) as const;

const getUploadStatusOperation = () =>
  ({
    name: "GetUploadStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IotThingsGraphFrontEndService.GetUploadStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetUploadStatusRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetUploadStatusRequest,
    output: Schemas_GetUploadStatusResponse,
    errors: [
      ioTThingsGraphErrorInvalidRequestException,
      ioTThingsGraphErrorResourceNotFoundException,
      ioTThingsGraphErrorThrottlingException,
      ioTThingsGraphErrorInternalFailureException,
    ],
  }) as const;

const listFlowExecutionMessagesOperation = () =>
  ({
    name: "ListFlowExecutionMessages",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IotThingsGraphFrontEndService.ListFlowExecutionMessages",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListFlowExecutionMessagesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListFlowExecutionMessagesRequest,
    output: Schemas_ListFlowExecutionMessagesResponse,
    errors: [
      ioTThingsGraphErrorInvalidRequestException,
      ioTThingsGraphErrorResourceNotFoundException,
      ioTThingsGraphErrorThrottlingException,
      ioTThingsGraphErrorInternalFailureException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IotThingsGraphFrontEndService.ListTagsForResource",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListTagsForResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponse,
    errors: [
      ioTThingsGraphErrorInvalidRequestException,
      ioTThingsGraphErrorResourceAlreadyExistsException,
      ioTThingsGraphErrorThrottlingException,
      ioTThingsGraphErrorInternalFailureException,
    ],
  }) as const;

const searchEntitiesOperation = () =>
  ({
    name: "SearchEntities",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IotThingsGraphFrontEndService.SearchEntities",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_SearchEntitiesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_SearchEntitiesRequest,
    output: Schemas_SearchEntitiesResponse,
    errors: [
      ioTThingsGraphErrorInvalidRequestException,
      ioTThingsGraphErrorThrottlingException,
      ioTThingsGraphErrorInternalFailureException,
    ],
  }) as const;

const searchFlowExecutionsOperation = () =>
  ({
    name: "SearchFlowExecutions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IotThingsGraphFrontEndService.SearchFlowExecutions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_SearchFlowExecutionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_SearchFlowExecutionsRequest,
    output: Schemas_SearchFlowExecutionsResponse,
    errors: [
      ioTThingsGraphErrorInvalidRequestException,
      ioTThingsGraphErrorResourceNotFoundException,
      ioTThingsGraphErrorThrottlingException,
      ioTThingsGraphErrorInternalFailureException,
    ],
  }) as const;

const searchFlowTemplatesOperation = () =>
  ({
    name: "SearchFlowTemplates",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IotThingsGraphFrontEndService.SearchFlowTemplates",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_SearchFlowTemplatesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_SearchFlowTemplatesRequest,
    output: Schemas_SearchFlowTemplatesResponse,
    errors: [
      ioTThingsGraphErrorInvalidRequestException,
      ioTThingsGraphErrorThrottlingException,
      ioTThingsGraphErrorInternalFailureException,
    ],
  }) as const;

const searchSystemInstancesOperation = () =>
  ({
    name: "SearchSystemInstances",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IotThingsGraphFrontEndService.SearchSystemInstances",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_SearchSystemInstancesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_SearchSystemInstancesRequest,
    output: Schemas_SearchSystemInstancesResponse,
    errors: [
      ioTThingsGraphErrorInvalidRequestException,
      ioTThingsGraphErrorThrottlingException,
      ioTThingsGraphErrorInternalFailureException,
    ],
  }) as const;

const searchSystemTemplatesOperation = () =>
  ({
    name: "SearchSystemTemplates",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IotThingsGraphFrontEndService.SearchSystemTemplates",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_SearchSystemTemplatesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_SearchSystemTemplatesRequest,
    output: Schemas_SearchSystemTemplatesResponse,
    errors: [
      ioTThingsGraphErrorInvalidRequestException,
      ioTThingsGraphErrorThrottlingException,
      ioTThingsGraphErrorInternalFailureException,
    ],
  }) as const;

const searchThingsOperation = () =>
  ({
    name: "SearchThings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IotThingsGraphFrontEndService.SearchThings",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_SearchThingsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_SearchThingsRequest,
    output: Schemas_SearchThingsResponse,
    errors: [
      ioTThingsGraphErrorInvalidRequestException,
      ioTThingsGraphErrorResourceNotFoundException,
      ioTThingsGraphErrorThrottlingException,
      ioTThingsGraphErrorInternalFailureException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IotThingsGraphFrontEndService.TagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_TagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_TagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ioTThingsGraphErrorInvalidRequestException,
      ioTThingsGraphErrorResourceAlreadyExistsException,
      ioTThingsGraphErrorThrottlingException,
      ioTThingsGraphErrorInternalFailureException,
    ],
  }) as const;

const undeploySystemInstanceOperation = () =>
  ({
    name: "UndeploySystemInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IotThingsGraphFrontEndService.UndeploySystemInstance",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UndeploySystemInstanceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UndeploySystemInstanceRequest,
    output: Schemas_UndeploySystemInstanceResponse,
    errors: [
      ioTThingsGraphErrorInvalidRequestException,
      ioTThingsGraphErrorResourceNotFoundException,
      ioTThingsGraphErrorResourceInUseException,
      ioTThingsGraphErrorThrottlingException,
      ioTThingsGraphErrorInternalFailureException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IotThingsGraphFrontEndService.UntagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UntagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ioTThingsGraphErrorInvalidRequestException,
      ioTThingsGraphErrorResourceAlreadyExistsException,
      ioTThingsGraphErrorThrottlingException,
      ioTThingsGraphErrorInternalFailureException,
    ],
  }) as const;

const updateFlowTemplateOperation = () =>
  ({
    name: "UpdateFlowTemplate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IotThingsGraphFrontEndService.UpdateFlowTemplate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateFlowTemplateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateFlowTemplateRequest,
    output: Schemas_UpdateFlowTemplateResponse,
    errors: [
      ioTThingsGraphErrorInvalidRequestException,
      ioTThingsGraphErrorResourceNotFoundException,
      ioTThingsGraphErrorThrottlingException,
      ioTThingsGraphErrorInternalFailureException,
    ],
  }) as const;

const updateSystemTemplateOperation = () =>
  ({
    name: "UpdateSystemTemplate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IotThingsGraphFrontEndService.UpdateSystemTemplate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateSystemTemplateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateSystemTemplateRequest,
    output: Schemas_UpdateSystemTemplateResponse,
    errors: [
      ioTThingsGraphErrorInvalidRequestException,
      ioTThingsGraphErrorResourceNotFoundException,
      ioTThingsGraphErrorThrottlingException,
      ioTThingsGraphErrorInternalFailureException,
    ],
  }) as const;

const uploadEntityDefinitionsOperation = () =>
  ({
    name: "UploadEntityDefinitions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IotThingsGraphFrontEndService.UploadEntityDefinitions",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UploadEntityDefinitionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UploadEntityDefinitionsRequest,
    output: Schemas_UploadEntityDefinitionsResponse,
    errors: [
      ioTThingsGraphErrorInvalidRequestException,
      ioTThingsGraphErrorThrottlingException,
      ioTThingsGraphErrorInternalFailureException,
    ],
  }) as const;

/** Associates a device with a concrete thing that is in the user's registry. Success means AWS accepted the request. */
export const makeAssociateEntityToThing = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTThingsGraphService)(associateEntityToThingOperation()),
  );

/** Creates a workflow template. Workflows can be created only in the user's namespace. (The public namespace contains only entities.) The workflow can contain only entities in the specified namespace. The workflow is validated against the entities in the latest version of the user's namespace unless another namespace version is specified in the request. */
export const makeCreateFlowTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTThingsGraphService)(createFlowTemplateOperation()),
  );

/** Creates a system instance. */
export const makeCreateSystemInstance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTThingsGraphService)(createSystemInstanceOperation()),
  );

/** Creates a system. The system is validated against the entities in the latest version of the user's namespace unless another namespace version is specified in the request. */
export const makeCreateSystemTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTThingsGraphService)(createSystemTemplateOperation()),
  );

/** Deletes a workflow. Any new system or deployment that contains this workflow will fail to update or deploy. Existing deployments that contain the workflow will continue to run (since they use a snapshot of the workflow taken at the time of deployment). Success means AWS accepted the request. */
export const makeDeleteFlowTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTThingsGraphService)(deleteFlowTemplateOperation()),
  );

/** Deletes the specified namespace. This action deletes all of the entities in the namespace. Delete the systems and flows that use entities in the namespace before performing this action. This action takes no request parameters. */
export const makeDeleteNamespace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTThingsGraphService)(deleteNamespaceOperation()),
  );

/** Deletes a system instance. Only system instances that have never been deployed, or that have been undeployed can be deleted. Success means AWS accepted the request. */
export const makeDeleteSystemInstance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTThingsGraphService)(deleteSystemInstanceOperation()),
  );

/** Deletes a system. New deployments can't contain the system after its deletion. Existing deployments that contain the system will continue to work because they use a snapshot of the system that is taken when it is deployed. Success means AWS accepted the request. */
export const makeDeleteSystemTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTThingsGraphService)(deleteSystemTemplateOperation()),
  );

/** Greengrass and Cloud Deployments */
export const makeDeploySystemInstance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTThingsGraphService)(deploySystemInstanceOperation()),
  );

/** Deprecates the specified workflow. This action marks the workflow for deletion. Deprecated flows can't be deployed, but existing deployments will continue to run. Success means AWS accepted the request. */
export const makeDeprecateFlowTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTThingsGraphService)(deprecateFlowTemplateOperation()),
  );

/** Deprecates the specified system. Success means AWS accepted the request. */
export const makeDeprecateSystemTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTThingsGraphService)(
      deprecateSystemTemplateOperation(),
    ),
  );

/** Gets the latest version of the user's namespace and the public version that it is tracking. */
export const makeDescribeNamespace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTThingsGraphService)(describeNamespaceOperation()),
  );

/** Dissociates a device entity from a concrete thing. The action takes only the type of the entity that you need to dissociate because only one entity of a particular type can be associated with a thing. Success means AWS accepted the request. */
export const makeDissociateEntityFromThing = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTThingsGraphService)(
      dissociateEntityFromThingOperation(),
    ),
  );

/** Gets definitions of the specified entities. Uses the latest version of the user's namespace by default. This API returns the following TDM entities. */
export const makeGetEntities = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTThingsGraphService)(getEntitiesOperation()),
  );

/** Gets the latest version of the DefinitionDocument and FlowTemplateSummary for the specified workflow. */
export const makeGetFlowTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTThingsGraphService)(getFlowTemplateOperation()),
  );

/** Gets revisions of the specified workflow. Only the last 100 revisions are stored. If the workflow has been deprecated, this action will return revisions that occurred before the deprecation. This action won't work for workflows that have been deleted. This call returns one page. Use getFlowTemplateRevisionsPages to read subsequent pages. */
export const makeGetFlowTemplateRevisions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTThingsGraphService)(
      getFlowTemplateRevisionsOperation(),
    ),
  );

/** Gets the status of a namespace deletion task. */
export const makeGetNamespaceDeletionStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTThingsGraphService)(
      getNamespaceDeletionStatusOperation(),
    ),
  );

/** Gets a system instance. */
export const makeGetSystemInstance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTThingsGraphService)(getSystemInstanceOperation()),
  );

/** Gets a system. */
export const makeGetSystemTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTThingsGraphService)(getSystemTemplateOperation()),
  );

/** Gets revisions made to the specified system template. Only the previous 100 revisions are stored. If the system has been deprecated, this action will return the revisions that occurred before its deprecation. This action won't work with systems that have been deleted. This call returns one page. Use getSystemTemplateRevisionsPages to read subsequent pages. */
export const makeGetSystemTemplateRevisions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTThingsGraphService)(
      getSystemTemplateRevisionsOperation(),
    ),
  );

/** Gets the status of the specified upload. */
export const makeGetUploadStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTThingsGraphService)(getUploadStatusOperation()),
  );

/** Returns a list of objects that contain information about events in a flow execution. This call returns one page. Use listFlowExecutionMessagesPages to read subsequent pages. */
export const makeListFlowExecutionMessages = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTThingsGraphService)(
      listFlowExecutionMessagesOperation(),
    ),
  );

/** Lists all tags on an AWS IoT Things Graph resource. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTThingsGraphService)(listTagsForResourceOperation()),
  );

/** Searches for entities of the specified type. You can search for entities in your namespace and the public namespace that you're tracking. This call returns one page. Use searchEntitiesPages to read subsequent pages. */
export const makeSearchEntities = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTThingsGraphService)(searchEntitiesOperation()),
  );

/** Searches for AWS IoT Things Graph workflow execution instances. This call returns one page. Use searchFlowExecutionsPages to read subsequent pages. */
export const makeSearchFlowExecutions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTThingsGraphService)(searchFlowExecutionsOperation()),
  );

/** Searches for summary information about workflows. This call returns one page. Use searchFlowTemplatesPages to read subsequent pages. */
export const makeSearchFlowTemplates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTThingsGraphService)(searchFlowTemplatesOperation()),
  );

/** Searches for system instances in the user's account. This call returns one page. Use searchSystemInstancesPages to read subsequent pages. */
export const makeSearchSystemInstances = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTThingsGraphService)(searchSystemInstancesOperation()),
  );

/** Searches for summary information about systems in the user's account. You can filter by the ID of a workflow to return only systems that use the specified workflow. This call returns one page. Use searchSystemTemplatesPages to read subsequent pages. */
export const makeSearchSystemTemplates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTThingsGraphService)(searchSystemTemplatesOperation()),
  );

/** Searches for things associated with the specified entity. You can search by both device and device model. This call returns one page. Use searchThingsPages to read subsequent pages. */
export const makeSearchThings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTThingsGraphService)(searchThingsOperation()),
  );

/** Creates a tag for the specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTThingsGraphService)(tagResourceOperation()),
  );

/** Removes a system instance from its target (Cloud or Greengrass). */
export const makeUndeploySystemInstance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTThingsGraphService)(undeploySystemInstanceOperation()),
  );

/** Removes a tag from the specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTThingsGraphService)(untagResourceOperation()),
  );

/** Updates the specified workflow. All deployed systems and system instances that use the workflow will see the changes in the flow when it is redeployed. If you don't want this behavior, copy the workflow (creating a new workflow with a different ID), and update the copy. The workflow can contain only entities in the specified namespace. */
export const makeUpdateFlowTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTThingsGraphService)(updateFlowTemplateOperation()),
  );

/** Updates the specified system. You don't need to run this action after updating a workflow. Any deployment that uses the system will see the changes in the system when it is redeployed. */
export const makeUpdateSystemTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTThingsGraphService)(updateSystemTemplateOperation()),
  );

/** Asynchronously uploads one or more entity definitions to the user's namespace. The document parameter is required if syncWithPublicNamespace and deleteExistingEntites are false. If the syncWithPublicNamespace parameter is set to true, the user's namespace will synchronize with the latest version of the public namespace. If deprecateExistingEntities is set to true, all entities in the latest version will be deleted before the new DefinitionDocument is uploaded. */
export const makeUploadEntityDefinitions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTThingsGraphService)(
      uploadEntityDefinitionsOperation(),
    ),
  );

/** The makeIoTThingsGraphClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeIoTThingsGraphClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(ioTThingsGraphService);
    const bindOperationPages = aws.bindOperationPages(ioTThingsGraphService);
    const getFlowTemplateRevisionsOperationDefinition =
      getFlowTemplateRevisionsOperation();
    const getSystemTemplateRevisionsOperationDefinition =
      getSystemTemplateRevisionsOperation();
    const listFlowExecutionMessagesOperationDefinition =
      listFlowExecutionMessagesOperation();
    const listTagsForResourceOperationDefinition =
      listTagsForResourceOperation();
    const searchEntitiesOperationDefinition = searchEntitiesOperation();
    const searchFlowExecutionsOperationDefinition =
      searchFlowExecutionsOperation();
    const searchFlowTemplatesOperationDefinition =
      searchFlowTemplatesOperation();
    const searchSystemInstancesOperationDefinition =
      searchSystemInstancesOperation();
    const searchSystemTemplatesOperationDefinition =
      searchSystemTemplatesOperation();
    const searchThingsOperationDefinition = searchThingsOperation();
    return {
      /** Associates a device with a concrete thing that is in the user's registry. Success means AWS accepted the request. */
      associateEntityToThing: bindOperation(associateEntityToThingOperation()),
      /** Creates a workflow template. Workflows can be created only in the user's namespace. (The public namespace contains only entities.) The workflow can contain only entities in the specified namespace. The workflow is validated against the entities in the latest version of the user's namespace unless another namespace version is specified in the request. */
      createFlowTemplate: bindOperation(createFlowTemplateOperation()),
      /** Creates a system instance. */
      createSystemInstance: bindOperation(createSystemInstanceOperation()),
      /** Creates a system. The system is validated against the entities in the latest version of the user's namespace unless another namespace version is specified in the request. */
      createSystemTemplate: bindOperation(createSystemTemplateOperation()),
      /** Deletes a workflow. Any new system or deployment that contains this workflow will fail to update or deploy. Existing deployments that contain the workflow will continue to run (since they use a snapshot of the workflow taken at the time of deployment). Success means AWS accepted the request. */
      deleteFlowTemplate: bindOperation(deleteFlowTemplateOperation()),
      /** Deletes the specified namespace. This action deletes all of the entities in the namespace. Delete the systems and flows that use entities in the namespace before performing this action. This action takes no request parameters. */
      deleteNamespace: bindOperation(deleteNamespaceOperation()),
      /** Deletes a system instance. Only system instances that have never been deployed, or that have been undeployed can be deleted. Success means AWS accepted the request. */
      deleteSystemInstance: bindOperation(deleteSystemInstanceOperation()),
      /** Deletes a system. New deployments can't contain the system after its deletion. Existing deployments that contain the system will continue to work because they use a snapshot of the system that is taken when it is deployed. Success means AWS accepted the request. */
      deleteSystemTemplate: bindOperation(deleteSystemTemplateOperation()),
      /** Greengrass and Cloud Deployments */
      deploySystemInstance: bindOperation(deploySystemInstanceOperation()),
      /** Deprecates the specified workflow. This action marks the workflow for deletion. Deprecated flows can't be deployed, but existing deployments will continue to run. Success means AWS accepted the request. */
      deprecateFlowTemplate: bindOperation(deprecateFlowTemplateOperation()),
      /** Deprecates the specified system. Success means AWS accepted the request. */
      deprecateSystemTemplate: bindOperation(
        deprecateSystemTemplateOperation(),
      ),
      /** Gets the latest version of the user's namespace and the public version that it is tracking. */
      describeNamespace: bindOperation(describeNamespaceOperation()),
      /** Dissociates a device entity from a concrete thing. The action takes only the type of the entity that you need to dissociate because only one entity of a particular type can be associated with a thing. Success means AWS accepted the request. */
      dissociateEntityFromThing: bindOperation(
        dissociateEntityFromThingOperation(),
      ),
      /** Gets definitions of the specified entities. Uses the latest version of the user's namespace by default. This API returns the following TDM entities. */
      getEntities: bindOperation(getEntitiesOperation()),
      /** Gets the latest version of the DefinitionDocument and FlowTemplateSummary for the specified workflow. */
      getFlowTemplate: bindOperation(getFlowTemplateOperation()),
      /** Gets revisions of the specified workflow. Only the last 100 revisions are stored. If the workflow has been deprecated, this action will return revisions that occurred before the deprecation. This action won't work for workflows that have been deleted. This call returns one page. Use getFlowTemplateRevisionsPages to read subsequent pages. */
      getFlowTemplateRevisions: bindOperation(
        getFlowTemplateRevisionsOperationDefinition,
      ),
      /** Gets the status of a namespace deletion task. */
      getNamespaceDeletionStatus: bindOperation(
        getNamespaceDeletionStatusOperation(),
      ),
      /** Gets a system instance. */
      getSystemInstance: bindOperation(getSystemInstanceOperation()),
      /** Gets a system. */
      getSystemTemplate: bindOperation(getSystemTemplateOperation()),
      /** Gets revisions made to the specified system template. Only the previous 100 revisions are stored. If the system has been deprecated, this action will return the revisions that occurred before its deprecation. This action won't work with systems that have been deleted. This call returns one page. Use getSystemTemplateRevisionsPages to read subsequent pages. */
      getSystemTemplateRevisions: bindOperation(
        getSystemTemplateRevisionsOperationDefinition,
      ),
      /** Gets the status of the specified upload. */
      getUploadStatus: bindOperation(getUploadStatusOperation()),
      /** Returns a list of objects that contain information about events in a flow execution. This call returns one page. Use listFlowExecutionMessagesPages to read subsequent pages. */
      listFlowExecutionMessages: bindOperation(
        listFlowExecutionMessagesOperationDefinition,
      ),
      /** Lists all tags on an AWS IoT Things Graph resource. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
      listTagsForResource: bindOperation(
        listTagsForResourceOperationDefinition,
      ),
      /** Searches for entities of the specified type. You can search for entities in your namespace and the public namespace that you're tracking. This call returns one page. Use searchEntitiesPages to read subsequent pages. */
      searchEntities: bindOperation(searchEntitiesOperationDefinition),
      /** Searches for AWS IoT Things Graph workflow execution instances. This call returns one page. Use searchFlowExecutionsPages to read subsequent pages. */
      searchFlowExecutions: bindOperation(
        searchFlowExecutionsOperationDefinition,
      ),
      /** Searches for summary information about workflows. This call returns one page. Use searchFlowTemplatesPages to read subsequent pages. */
      searchFlowTemplates: bindOperation(
        searchFlowTemplatesOperationDefinition,
      ),
      /** Searches for system instances in the user's account. This call returns one page. Use searchSystemInstancesPages to read subsequent pages. */
      searchSystemInstances: bindOperation(
        searchSystemInstancesOperationDefinition,
      ),
      /** Searches for summary information about systems in the user's account. You can filter by the ID of a workflow to return only systems that use the specified workflow. This call returns one page. Use searchSystemTemplatesPages to read subsequent pages. */
      searchSystemTemplates: bindOperation(
        searchSystemTemplatesOperationDefinition,
      ),
      /** Searches for things associated with the specified entity. You can search by both device and device model. This call returns one page. Use searchThingsPages to read subsequent pages. */
      searchThings: bindOperation(searchThingsOperationDefinition),
      /** Creates a tag for the specified resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes a system instance from its target (Cloud or Greengrass). */
      undeploySystemInstance: bindOperation(undeploySystemInstanceOperation()),
      /** Removes a tag from the specified resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the specified workflow. All deployed systems and system instances that use the workflow will see the changes in the flow when it is redeployed. If you don't want this behavior, copy the workflow (creating a new workflow with a different ID), and update the copy. The workflow can contain only entities in the specified namespace. */
      updateFlowTemplate: bindOperation(updateFlowTemplateOperation()),
      /** Updates the specified system. You don't need to run this action after updating a workflow. Any deployment that uses the system will see the changes in the system when it is redeployed. */
      updateSystemTemplate: bindOperation(updateSystemTemplateOperation()),
      /** Asynchronously uploads one or more entity definitions to the user's namespace. The document parameter is required if syncWithPublicNamespace and deleteExistingEntites are false. If the syncWithPublicNamespace parameter is set to true, the user's namespace will synchronize with the latest version of the public namespace. If deprecateExistingEntities is set to true, all entities in the latest version will be deleted before the new DefinitionDocument is uploaded. */
      uploadEntityDefinitions: bindOperation(
        uploadEntityDefinitionsOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getFlowTemplateRevisionsPages: bindOperationPages(
        getFlowTemplateRevisionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getSystemTemplateRevisionsPages: bindOperationPages(
        getSystemTemplateRevisionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFlowExecutionMessagesPages: bindOperationPages(
        listFlowExecutionMessagesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTagsForResourcePages: bindOperationPages(
        listTagsForResourceOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      searchEntitiesPages: bindOperationPages(
        searchEntitiesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      searchFlowExecutionsPages: bindOperationPages(
        searchFlowExecutionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      searchFlowTemplatesPages: bindOperationPages(
        searchFlowTemplatesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      searchSystemInstancesPages: bindOperationPages(
        searchSystemInstancesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      searchSystemTemplatesPages: bindOperationPages(
        searchSystemTemplatesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      searchThingsPages: bindOperationPages(searchThingsOperationDefinition),
    };
  },
);
