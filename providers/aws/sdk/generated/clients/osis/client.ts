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
  CreatePipelineEndpointRequest as Schemas_CreatePipelineEndpointRequest,
  CreatePipelineEndpointResponseContent as Schemas_CreatePipelineEndpointResponseContent,
  CreatePipelineRequest as Schemas_CreatePipelineRequest,
  CreatePipelineResponseContent as Schemas_CreatePipelineResponseContent,
  DeletePipelineEndpointRequest as Schemas_DeletePipelineEndpointRequest,
  DeletePipelineRequest as Schemas_DeletePipelineRequest,
  DeleteResourcePolicyRequest as Schemas_DeleteResourcePolicyRequest,
  DisabledOperationException as Schemas_DisabledOperationException,
  GetPipelineBlueprintRequest as Schemas_GetPipelineBlueprintRequest,
  GetPipelineBlueprintResponseContent as Schemas_GetPipelineBlueprintResponseContent,
  GetPipelineChangeProgressRequest as Schemas_GetPipelineChangeProgressRequest,
  GetPipelineChangeProgressResponseContent as Schemas_GetPipelineChangeProgressResponseContent,
  GetPipelineRequest as Schemas_GetPipelineRequest,
  GetPipelineResponseContent as Schemas_GetPipelineResponseContent,
  GetResourcePolicyRequest as Schemas_GetResourcePolicyRequest,
  GetResourcePolicyResponseContent as Schemas_GetResourcePolicyResponseContent,
  InternalException as Schemas_InternalException,
  InvalidPaginationTokenException as Schemas_InvalidPaginationTokenException,
  LimitExceededException as Schemas_LimitExceededException,
  ListPipelineBlueprintsRequest as Schemas_ListPipelineBlueprintsRequest,
  ListPipelineBlueprintsResponseContent as Schemas_ListPipelineBlueprintsResponseContent,
  ListPipelineEndpointConnectionsRequest as Schemas_ListPipelineEndpointConnectionsRequest,
  ListPipelineEndpointConnectionsResponseContent as Schemas_ListPipelineEndpointConnectionsResponseContent,
  ListPipelineEndpointsRequest as Schemas_ListPipelineEndpointsRequest,
  ListPipelineEndpointsResponseContent as Schemas_ListPipelineEndpointsResponseContent,
  ListPipelinesRequest as Schemas_ListPipelinesRequest,
  ListPipelinesResponseContent as Schemas_ListPipelinesResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  PutResourcePolicyRequest as Schemas_PutResourcePolicyRequest,
  PutResourcePolicyResponseContent as Schemas_PutResourcePolicyResponseContent,
  ResourceAlreadyExistsException as Schemas_ResourceAlreadyExistsException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  RevokePipelineEndpointConnectionsRequest as Schemas_RevokePipelineEndpointConnectionsRequest,
  RevokePipelineEndpointConnectionsResponseContent as Schemas_RevokePipelineEndpointConnectionsResponseContent,
  StartPipelineRequest as Schemas_StartPipelineRequest,
  StartPipelineResponseContent as Schemas_StartPipelineResponseContent,
  StopPipelineRequest as Schemas_StopPipelineRequest,
  StopPipelineResponseContent as Schemas_StopPipelineResponseContent,
  TagResourceRequest as Schemas_TagResourceRequest,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdatePipelineRequest as Schemas_UpdatePipelineRequest,
  UpdatePipelineResponseContent as Schemas_UpdatePipelineResponseContent,
  ValidatePipelineRequest as Schemas_ValidatePipelineRequest,
  ValidatePipelineResponseContent as Schemas_ValidatePipelineResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const osisService: AwsServiceDefinition = {
  service: "com.amazonaws.osis#AmazonOpenSearchIngestionService",
  version: "2022-01-01",
  protocol: "restJson1",
  signingName: "osis",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://osis.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://osis.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://osis.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://osis.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://osis.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://osis.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://osis-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://osis-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://osis-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://osis-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://osis-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://osis-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://osis.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://osis.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://osis.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://osis.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://osis.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://osis.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://osis-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://osis-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://osis-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://osis-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://osis-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://osis-fips.{region}.api.amazonwebservices.eu",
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

const osisErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const osisErrorDisabledOperationException = {
  name: "DisabledOperationException",
  retryable: null,
  schema: Schemas_DisabledOperationException,
};

const osisErrorInternalException = {
  name: "InternalException",
  retryable: null,
  schema: Schemas_InternalException,
};

const osisErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const osisErrorResourceAlreadyExistsException = {
  name: "ResourceAlreadyExistsException",
  retryable: null,
  schema: Schemas_ResourceAlreadyExistsException,
};

const osisErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const osisErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const osisErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const osisErrorInvalidPaginationTokenException = {
  name: "InvalidPaginationTokenException",
  retryable: null,
  schema: Schemas_InvalidPaginationTokenException,
};

const createPipelineOperation = () =>
  ({
    name: "CreatePipeline",
    method: "POST",
    path: "/2022-01-01/osis/createPipeline",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreatePipelineRequest.mapFields(
        FxStruct_pick([
          "PipelineConfigurationBody",
          "BufferOptions",
          "PipelineRoleArn",
          "MinUnits",
          "PipelineName",
          "VpcOptions",
          "MaxUnits",
          "LogPublishingOptions",
          "EncryptionAtRestOptions",
          "Tags",
        ]),
      ),
    },
    input: Schemas_CreatePipelineRequest,
    output: Schemas_CreatePipelineResponseContent,
    errors: [
      osisErrorAccessDeniedException,
      osisErrorDisabledOperationException,
      osisErrorInternalException,
      osisErrorLimitExceededException,
      osisErrorResourceAlreadyExistsException,
      osisErrorResourceNotFoundException,
      osisErrorValidationException,
    ],
  }) as const;

const createPipelineEndpointOperation = () =>
  ({
    name: "CreatePipelineEndpoint",
    method: "POST",
    path: "/2022-01-01/osis/createPipelineEndpoint",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreatePipelineEndpointRequest.mapFields(
        FxStruct_pick(["PipelineArn", "VpcOptions"]),
      ),
    },
    input: Schemas_CreatePipelineEndpointRequest,
    output: Schemas_CreatePipelineEndpointResponseContent,
    errors: [
      osisErrorAccessDeniedException,
      osisErrorDisabledOperationException,
      osisErrorInternalException,
      osisErrorLimitExceededException,
      osisErrorResourceNotFoundException,
      osisErrorValidationException,
    ],
  }) as const;

const deletePipelineOperation = () =>
  ({
    name: "DeletePipeline",
    method: "DELETE",
    path: "/2022-01-01/osis/deletePipeline/:PipelineName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeletePipelineRequest.mapFields(
        FxStruct_pick(["PipelineName"]),
      ),
    },
    input: Schemas_DeletePipelineRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      osisErrorAccessDeniedException,
      osisErrorConflictException,
      osisErrorDisabledOperationException,
      osisErrorInternalException,
      osisErrorResourceNotFoundException,
      osisErrorValidationException,
    ],
  }) as const;

const deletePipelineEndpointOperation = () =>
  ({
    name: "DeletePipelineEndpoint",
    method: "DELETE",
    path: "/2022-01-01/osis/deletePipelineEndpoint/:EndpointId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeletePipelineEndpointRequest.mapFields(
        FxStruct_pick(["EndpointId"]),
      ),
    },
    input: Schemas_DeletePipelineEndpointRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      osisErrorAccessDeniedException,
      osisErrorDisabledOperationException,
      osisErrorInternalException,
      osisErrorValidationException,
    ],
  }) as const;

const deleteResourcePolicyOperation = () =>
  ({
    name: "DeleteResourcePolicy",
    method: "DELETE",
    path: "/2022-01-01/osis/resourcePolicy/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteResourcePolicyRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
    },
    input: Schemas_DeleteResourcePolicyRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      osisErrorAccessDeniedException,
      osisErrorDisabledOperationException,
      osisErrorInternalException,
      osisErrorLimitExceededException,
      osisErrorResourceNotFoundException,
      osisErrorValidationException,
    ],
  }) as const;

const getPipelineOperation = () =>
  ({
    name: "GetPipeline",
    method: "GET",
    path: "/2022-01-01/osis/getPipeline/:PipelineName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetPipelineRequest.mapFields(
        FxStruct_pick(["PipelineName"]),
      ),
    },
    input: Schemas_GetPipelineRequest,
    output: Schemas_GetPipelineResponseContent,
    errors: [
      osisErrorAccessDeniedException,
      osisErrorDisabledOperationException,
      osisErrorInternalException,
      osisErrorResourceNotFoundException,
      osisErrorValidationException,
    ],
  }) as const;

const getPipelineBlueprintOperation = () =>
  ({
    name: "GetPipelineBlueprint",
    method: "GET",
    path: "/2022-01-01/osis/getPipelineBlueprint/:BlueprintName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetPipelineBlueprintRequest.mapFields(
        FxStruct_pick(["BlueprintName"]),
      ),
      query: Schemas_GetPipelineBlueprintRequest.mapFields(
        FxStruct_pick(["Format"]),
      ).pipe(
        FxSchema_encodeKeys({
          Format: "format",
        }),
      ),
    },
    input: Schemas_GetPipelineBlueprintRequest,
    output: Schemas_GetPipelineBlueprintResponseContent,
    errors: [
      osisErrorAccessDeniedException,
      osisErrorDisabledOperationException,
      osisErrorInternalException,
      osisErrorResourceNotFoundException,
      osisErrorValidationException,
    ],
  }) as const;

const getPipelineChangeProgressOperation = () =>
  ({
    name: "GetPipelineChangeProgress",
    method: "GET",
    path: "/2022-01-01/osis/getPipelineChangeProgress/:PipelineName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetPipelineChangeProgressRequest.mapFields(
        FxStruct_pick(["PipelineName"]),
      ),
    },
    input: Schemas_GetPipelineChangeProgressRequest,
    output: Schemas_GetPipelineChangeProgressResponseContent,
    errors: [
      osisErrorAccessDeniedException,
      osisErrorDisabledOperationException,
      osisErrorInternalException,
      osisErrorResourceNotFoundException,
      osisErrorValidationException,
    ],
  }) as const;

const getResourcePolicyOperation = () =>
  ({
    name: "GetResourcePolicy",
    method: "GET",
    path: "/2022-01-01/osis/resourcePolicy/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetResourcePolicyRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
    },
    input: Schemas_GetResourcePolicyRequest,
    output: Schemas_GetResourcePolicyResponseContent,
    errors: [
      osisErrorAccessDeniedException,
      osisErrorDisabledOperationException,
      osisErrorInternalException,
      osisErrorLimitExceededException,
      osisErrorResourceNotFoundException,
      osisErrorValidationException,
    ],
  }) as const;

const listPipelineBlueprintsOperation = () =>
  ({
    name: "ListPipelineBlueprints",
    method: "POST",
    path: "/2022-01-01/osis/listPipelineBlueprints",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_ListPipelineBlueprintsRequest,
    output: Schemas_ListPipelineBlueprintsResponseContent,
    errors: [
      osisErrorAccessDeniedException,
      osisErrorDisabledOperationException,
      osisErrorInternalException,
      osisErrorInvalidPaginationTokenException,
      osisErrorValidationException,
    ],
  }) as const;

const listPipelineEndpointConnectionsOperation = () =>
  ({
    name: "ListPipelineEndpointConnections",
    method: "GET",
    path: "/2022-01-01/osis/listPipelineEndpointConnections",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListPipelineEndpointConnectionsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListPipelineEndpointConnectionsRequest,
    output: Schemas_ListPipelineEndpointConnectionsResponseContent,
    errors: [
      osisErrorAccessDeniedException,
      osisErrorDisabledOperationException,
      osisErrorInternalException,
      osisErrorLimitExceededException,
      osisErrorValidationException,
    ],
  }) as const;

const listPipelineEndpointsOperation = () =>
  ({
    name: "ListPipelineEndpoints",
    method: "GET",
    path: "/2022-01-01/osis/listPipelineEndpoints",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListPipelineEndpointsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListPipelineEndpointsRequest,
    output: Schemas_ListPipelineEndpointsResponseContent,
    errors: [
      osisErrorAccessDeniedException,
      osisErrorDisabledOperationException,
      osisErrorInternalException,
      osisErrorLimitExceededException,
      osisErrorValidationException,
    ],
  }) as const;

const listPipelinesOperation = () =>
  ({
    name: "ListPipelines",
    method: "GET",
    path: "/2022-01-01/osis/listPipelines",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListPipelinesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListPipelinesRequest,
    output: Schemas_ListPipelinesResponseContent,
    errors: [
      osisErrorAccessDeniedException,
      osisErrorDisabledOperationException,
      osisErrorInternalException,
      osisErrorInvalidPaginationTokenException,
      osisErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/2022-01-01/osis/listTagsForResource",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["Arn"]),
      ).pipe(
        FxSchema_encodeKeys({
          Arn: "arn",
        }),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      osisErrorAccessDeniedException,
      osisErrorDisabledOperationException,
      osisErrorInternalException,
      osisErrorResourceNotFoundException,
      osisErrorValidationException,
    ],
  }) as const;

const putResourcePolicyOperation = () =>
  ({
    name: "PutResourcePolicy",
    method: "PUT",
    path: "/2022-01-01/osis/resourcePolicy/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutResourcePolicyRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      payload: Schemas_PutResourcePolicyRequest.mapFields(
        FxStruct_pick(["Policy"]),
      ),
    },
    input: Schemas_PutResourcePolicyRequest,
    output: Schemas_PutResourcePolicyResponseContent,
    errors: [
      osisErrorAccessDeniedException,
      osisErrorDisabledOperationException,
      osisErrorInternalException,
      osisErrorLimitExceededException,
      osisErrorResourceNotFoundException,
      osisErrorValidationException,
    ],
  }) as const;

const revokePipelineEndpointConnectionsOperation = () =>
  ({
    name: "RevokePipelineEndpointConnections",
    method: "POST",
    path: "/2022-01-01/osis/revokePipelineEndpointConnections",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_RevokePipelineEndpointConnectionsRequest.mapFields(
        FxStruct_pick(["PipelineArn", "EndpointIds"]),
      ),
    },
    input: Schemas_RevokePipelineEndpointConnectionsRequest,
    output: Schemas_RevokePipelineEndpointConnectionsResponseContent,
    errors: [
      osisErrorAccessDeniedException,
      osisErrorDisabledOperationException,
      osisErrorInternalException,
      osisErrorLimitExceededException,
      osisErrorValidationException,
    ],
  }) as const;

const startPipelineOperation = () =>
  ({
    name: "StartPipeline",
    method: "PUT",
    path: "/2022-01-01/osis/startPipeline/:PipelineName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartPipelineRequest.mapFields(
        FxStruct_pick(["PipelineName"]),
      ),
    },
    input: Schemas_StartPipelineRequest,
    output: Schemas_StartPipelineResponseContent,
    errors: [
      osisErrorAccessDeniedException,
      osisErrorConflictException,
      osisErrorDisabledOperationException,
      osisErrorInternalException,
      osisErrorResourceNotFoundException,
      osisErrorValidationException,
    ],
  }) as const;

const stopPipelineOperation = () =>
  ({
    name: "StopPipeline",
    method: "PUT",
    path: "/2022-01-01/osis/stopPipeline/:PipelineName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StopPipelineRequest.mapFields(
        FxStruct_pick(["PipelineName"]),
      ),
    },
    input: Schemas_StopPipelineRequest,
    output: Schemas_StopPipelineResponseContent,
    errors: [
      osisErrorAccessDeniedException,
      osisErrorConflictException,
      osisErrorDisabledOperationException,
      osisErrorInternalException,
      osisErrorResourceNotFoundException,
      osisErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/2022-01-01/osis/tagResource",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["Arn"])).pipe(
        FxSchema_encodeKeys({
          Arn: "arn",
        }),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["Tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      osisErrorAccessDeniedException,
      osisErrorDisabledOperationException,
      osisErrorInternalException,
      osisErrorLimitExceededException,
      osisErrorResourceNotFoundException,
      osisErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/2022-01-01/osis/untagResource",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["Arn"]),
      ).pipe(
        FxSchema_encodeKeys({
          Arn: "arn",
        }),
      ),
      payload: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["TagKeys"]),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      osisErrorAccessDeniedException,
      osisErrorDisabledOperationException,
      osisErrorInternalException,
      osisErrorResourceNotFoundException,
      osisErrorValidationException,
    ],
  }) as const;

const updatePipelineOperation = () =>
  ({
    name: "UpdatePipeline",
    method: "PUT",
    path: "/2022-01-01/osis/updatePipeline/:PipelineName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdatePipelineRequest.mapFields(
        FxStruct_pick(["PipelineName"]),
      ),
      payload: Schemas_UpdatePipelineRequest.mapFields(
        FxStruct_pick([
          "PipelineConfigurationBody",
          "BufferOptions",
          "PipelineRoleArn",
          "MinUnits",
          "MaxUnits",
          "LogPublishingOptions",
          "EncryptionAtRestOptions",
        ]),
      ),
    },
    input: Schemas_UpdatePipelineRequest,
    output: Schemas_UpdatePipelineResponseContent,
    errors: [
      osisErrorAccessDeniedException,
      osisErrorConflictException,
      osisErrorDisabledOperationException,
      osisErrorInternalException,
      osisErrorResourceNotFoundException,
      osisErrorValidationException,
    ],
  }) as const;

const validatePipelineOperation = () =>
  ({
    name: "ValidatePipeline",
    method: "POST",
    path: "/2022-01-01/osis/validatePipeline",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ValidatePipelineRequest.mapFields(
        FxStruct_pick(["PipelineConfigurationBody"]),
      ),
    },
    input: Schemas_ValidatePipelineRequest,
    output: Schemas_ValidatePipelineResponseContent,
    errors: [
      osisErrorAccessDeniedException,
      osisErrorDisabledOperationException,
      osisErrorInternalException,
      osisErrorValidationException,
    ],
  }) as const;

/** Creates an OpenSearch Ingestion pipeline. For more information, see Creating Amazon OpenSearch Ingestion pipelines. */
export const makeCreatePipeline = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(osisService)(createPipelineOperation()),
  );

/** Creates a VPC endpoint for an OpenSearch Ingestion pipeline. Pipeline endpoints allow you to ingest data from your VPC into pipelines that you have access to. */
export const makeCreatePipelineEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(osisService)(createPipelineEndpointOperation()),
  );

/** Deletes an OpenSearch Ingestion pipeline. For more information, see Deleting Amazon OpenSearch Ingestion pipelines. Success means AWS accepted the request. */
export const makeDeletePipeline = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(osisService)(deletePipelineOperation()),
  );

/** Deletes a VPC endpoint for an OpenSearch Ingestion pipeline. Success means AWS accepted the request. */
export const makeDeletePipelineEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(osisService)(deletePipelineEndpointOperation()),
  );

/** Deletes a resource-based policy from an OpenSearch Ingestion resource. Success means AWS accepted the request. */
export const makeDeleteResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(osisService)(deleteResourcePolicyOperation()),
  );

/** Retrieves information about an OpenSearch Ingestion pipeline. */
export const makeGetPipeline = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(osisService)(getPipelineOperation()),
  );

/** Retrieves information about a specific blueprint for OpenSearch Ingestion. Blueprints are templates for the configuration needed for a CreatePipeline request. For more information, see Using blueprints to create a pipeline. */
export const makeGetPipelineBlueprint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(osisService)(getPipelineBlueprintOperation()),
  );

/** Returns progress information for the current change happening on an OpenSearch Ingestion pipeline. Currently, this operation only returns information when a pipeline is being created. */
export const makeGetPipelineChangeProgress = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(osisService)(getPipelineChangeProgressOperation()),
  );

/** Retrieves the resource-based policy attached to an OpenSearch Ingestion resource. */
export const makeGetResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(osisService)(getResourcePolicyOperation()),
  );

/** Retrieves a list of all available blueprints for Data Prepper. For more information, see Using blueprints to create a pipeline. */
export const makeListPipelineBlueprints = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(osisService)(listPipelineBlueprintsOperation()),
  );

/** Lists the pipeline endpoints connected to pipelines in your account. This call returns one page. Use listPipelineEndpointConnectionsPages to read subsequent pages. */
export const makeListPipelineEndpointConnections = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(osisService)(listPipelineEndpointConnectionsOperation()),
  );

/** Lists all pipeline endpoints in your account. This call returns one page. Use listPipelineEndpointsPages to read subsequent pages. */
export const makeListPipelineEndpoints = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(osisService)(listPipelineEndpointsOperation()),
  );

/** Lists all OpenSearch Ingestion pipelines in the current Amazon Web Services account and Region. For more information, see Viewing Amazon OpenSearch Ingestion pipelines. This call returns one page. Use listPipelinesPages to read subsequent pages. */
export const makeListPipelines = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(osisService)(listPipelinesOperation()),
  );

/** Lists all resource tags associated with an OpenSearch Ingestion pipeline. For more information, see Tagging Amazon OpenSearch Ingestion pipelines. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(osisService)(listTagsForResourceOperation()),
  );

/** Attaches a resource-based policy to an OpenSearch Ingestion resource. Resource-based policies grant permissions to principals to perform actions on the resource. */
export const makePutResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(osisService)(putResourcePolicyOperation()),
  );

/** Revokes pipeline endpoints from specified endpoint IDs. */
export const makeRevokePipelineEndpointConnections = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(osisService)(
      revokePipelineEndpointConnectionsOperation(),
    ),
  );

/** Starts an OpenSearch Ingestion pipeline. For more information, see Starting an OpenSearch Ingestion pipeline. */
export const makeStartPipeline = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(osisService)(startPipelineOperation()),
  );

/** Stops an OpenSearch Ingestion pipeline. For more information, see Stopping an OpenSearch Ingestion pipeline. */
export const makeStopPipeline = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(osisService)(stopPipelineOperation()),
  );

/** Tags an OpenSearch Ingestion pipeline. For more information, see Tagging Amazon OpenSearch Ingestion pipelines. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(osisService)(tagResourceOperation()),
  );

/** Removes one or more tags from an OpenSearch Ingestion pipeline. For more information, see Tagging Amazon OpenSearch Ingestion pipelines. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(osisService)(untagResourceOperation()),
  );

/** Updates an OpenSearch Ingestion pipeline. For more information, see Updating Amazon OpenSearch Ingestion pipelines. */
export const makeUpdatePipeline = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(osisService)(updatePipelineOperation()),
  );

/** Checks whether an OpenSearch Ingestion pipeline configuration is valid prior to creation. For more information, see Creating Amazon OpenSearch Ingestion pipelines. */
export const makeValidatePipeline = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(osisService)(validatePipelineOperation()),
  );

/** The makeOSISClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeOSISClient = /* @__PURE__ */ FxEffect_map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(osisService);
  const bindOperationPages = aws.bindOperationPages(osisService);
  const listPipelineEndpointConnectionsOperationDefinition =
    listPipelineEndpointConnectionsOperation();
  const listPipelineEndpointsOperationDefinition =
    listPipelineEndpointsOperation();
  const listPipelinesOperationDefinition = listPipelinesOperation();
  return {
    /** Creates an OpenSearch Ingestion pipeline. For more information, see Creating Amazon OpenSearch Ingestion pipelines. */
    createPipeline: bindOperation(createPipelineOperation()),
    /** Creates a VPC endpoint for an OpenSearch Ingestion pipeline. Pipeline endpoints allow you to ingest data from your VPC into pipelines that you have access to. */
    createPipelineEndpoint: bindOperation(createPipelineEndpointOperation()),
    /** Deletes an OpenSearch Ingestion pipeline. For more information, see Deleting Amazon OpenSearch Ingestion pipelines. Success means AWS accepted the request. */
    deletePipeline: bindOperation(deletePipelineOperation()),
    /** Deletes a VPC endpoint for an OpenSearch Ingestion pipeline. Success means AWS accepted the request. */
    deletePipelineEndpoint: bindOperation(deletePipelineEndpointOperation()),
    /** Deletes a resource-based policy from an OpenSearch Ingestion resource. Success means AWS accepted the request. */
    deleteResourcePolicy: bindOperation(deleteResourcePolicyOperation()),
    /** Retrieves information about an OpenSearch Ingestion pipeline. */
    getPipeline: bindOperation(getPipelineOperation()),
    /** Retrieves information about a specific blueprint for OpenSearch Ingestion. Blueprints are templates for the configuration needed for a CreatePipeline request. For more information, see Using blueprints to create a pipeline. */
    getPipelineBlueprint: bindOperation(getPipelineBlueprintOperation()),
    /** Returns progress information for the current change happening on an OpenSearch Ingestion pipeline. Currently, this operation only returns information when a pipeline is being created. */
    getPipelineChangeProgress: bindOperation(
      getPipelineChangeProgressOperation(),
    ),
    /** Retrieves the resource-based policy attached to an OpenSearch Ingestion resource. */
    getResourcePolicy: bindOperation(getResourcePolicyOperation()),
    /** Retrieves a list of all available blueprints for Data Prepper. For more information, see Using blueprints to create a pipeline. */
    listPipelineBlueprints: bindOperation(listPipelineBlueprintsOperation()),
    /** Lists the pipeline endpoints connected to pipelines in your account. This call returns one page. Use listPipelineEndpointConnectionsPages to read subsequent pages. */
    listPipelineEndpointConnections: bindOperation(
      listPipelineEndpointConnectionsOperationDefinition,
    ),
    /** Lists all pipeline endpoints in your account. This call returns one page. Use listPipelineEndpointsPages to read subsequent pages. */
    listPipelineEndpoints: bindOperation(
      listPipelineEndpointsOperationDefinition,
    ),
    /** Lists all OpenSearch Ingestion pipelines in the current Amazon Web Services account and Region. For more information, see Viewing Amazon OpenSearch Ingestion pipelines. This call returns one page. Use listPipelinesPages to read subsequent pages. */
    listPipelines: bindOperation(listPipelinesOperationDefinition),
    /** Lists all resource tags associated with an OpenSearch Ingestion pipeline. For more information, see Tagging Amazon OpenSearch Ingestion pipelines. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Attaches a resource-based policy to an OpenSearch Ingestion resource. Resource-based policies grant permissions to principals to perform actions on the resource. */
    putResourcePolicy: bindOperation(putResourcePolicyOperation()),
    /** Revokes pipeline endpoints from specified endpoint IDs. */
    revokePipelineEndpointConnections: bindOperation(
      revokePipelineEndpointConnectionsOperation(),
    ),
    /** Starts an OpenSearch Ingestion pipeline. For more information, see Starting an OpenSearch Ingestion pipeline. */
    startPipeline: bindOperation(startPipelineOperation()),
    /** Stops an OpenSearch Ingestion pipeline. For more information, see Stopping an OpenSearch Ingestion pipeline. */
    stopPipeline: bindOperation(stopPipelineOperation()),
    /** Tags an OpenSearch Ingestion pipeline. For more information, see Tagging Amazon OpenSearch Ingestion pipelines. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Removes one or more tags from an OpenSearch Ingestion pipeline. For more information, see Tagging Amazon OpenSearch Ingestion pipelines. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Updates an OpenSearch Ingestion pipeline. For more information, see Updating Amazon OpenSearch Ingestion pipelines. */
    updatePipeline: bindOperation(updatePipelineOperation()),
    /** Checks whether an OpenSearch Ingestion pipeline configuration is valid prior to creation. For more information, see Creating Amazon OpenSearch Ingestion pipelines. */
    validatePipeline: bindOperation(validatePipelineOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPipelineEndpointConnectionsPages: bindOperationPages(
      listPipelineEndpointConnectionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPipelineEndpointsPages: bindOperationPages(
      listPipelineEndpointsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPipelinesPages: bindOperationPages(listPipelinesOperationDefinition),
  };
});
