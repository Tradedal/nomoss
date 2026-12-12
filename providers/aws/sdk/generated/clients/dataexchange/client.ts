import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
  awsPrefixHeaders,
} from "@nomoss/aws-sdk-core/http-client";
import { awsHttpQueryParams } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import {
  asText as HttpApiSchema_asText,
  Empty as HttpApiSchema_Empty,
} from "effect/http-api/HttpApiSchema";
import {
  decodeTo as FxSchema_decodeTo,
  encodeKeys as FxSchema_encodeKeys,
  encodeTo as FxSchema_encodeTo,
  String as FxSchema_String,
  Struct as FxSchema_Struct,
  toType as FxSchema_toType,
} from "effect/Schema";
import {
  forbidden as FxSchemaGetter_forbidden,
  forbiddenEncoding as FxSchemaGetter_forbiddenEncoding,
  transform as FxSchemaGetter_transform,
} from "effect/SchemaGetter";
import {
  assign as FxStruct_assign,
  pick as FxStruct_pick,
} from "effect/Struct";
import {
  AcceptDataGrantRequest as Schemas_AcceptDataGrantRequest,
  AcceptDataGrantResponseContent as Schemas_AcceptDataGrantResponseContent,
  AccessDeniedException as Schemas_AccessDeniedException,
  CancelJobRequest as Schemas_CancelJobRequest,
  ConflictException as Schemas_ConflictException,
  CreateDataGrantRequest as Schemas_CreateDataGrantRequest,
  CreateDataGrantResponseContent as Schemas_CreateDataGrantResponseContent,
  CreateDataSetRequest as Schemas_CreateDataSetRequest,
  CreateDataSetResponseContent as Schemas_CreateDataSetResponseContent,
  CreateEventActionRequest as Schemas_CreateEventActionRequest,
  CreateEventActionResponseContent as Schemas_CreateEventActionResponseContent,
  CreateJobRequest as Schemas_CreateJobRequest,
  CreateJobResponseContent as Schemas_CreateJobResponseContent,
  CreateRevisionRequest as Schemas_CreateRevisionRequest,
  CreateRevisionResponseContent as Schemas_CreateRevisionResponseContent,
  DeleteAssetRequest as Schemas_DeleteAssetRequest,
  DeleteDataGrantRequest as Schemas_DeleteDataGrantRequest,
  DeleteDataSetRequest as Schemas_DeleteDataSetRequest,
  DeleteEventActionRequest as Schemas_DeleteEventActionRequest,
  DeleteRevisionRequest as Schemas_DeleteRevisionRequest,
  GetAssetRequest as Schemas_GetAssetRequest,
  GetAssetResponseContent as Schemas_GetAssetResponseContent,
  GetDataGrantRequest as Schemas_GetDataGrantRequest,
  GetDataGrantResponseContent as Schemas_GetDataGrantResponseContent,
  GetDataSetRequest as Schemas_GetDataSetRequest,
  GetDataSetResponseContent as Schemas_GetDataSetResponseContent,
  GetEventActionRequest as Schemas_GetEventActionRequest,
  GetEventActionResponseContent as Schemas_GetEventActionResponseContent,
  GetJobRequest as Schemas_GetJobRequest,
  GetJobResponseContent as Schemas_GetJobResponseContent,
  GetReceivedDataGrantRequest as Schemas_GetReceivedDataGrantRequest,
  GetReceivedDataGrantResponseContent as Schemas_GetReceivedDataGrantResponseContent,
  GetRevisionRequest as Schemas_GetRevisionRequest,
  GetRevisionResponseContent as Schemas_GetRevisionResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListDataGrantsRequest as Schemas_ListDataGrantsRequest,
  ListDataGrantsResponseContent as Schemas_ListDataGrantsResponseContent,
  ListDataSetRevisionsRequest as Schemas_ListDataSetRevisionsRequest,
  ListDataSetRevisionsResponseContent as Schemas_ListDataSetRevisionsResponseContent,
  ListDataSetsRequest as Schemas_ListDataSetsRequest,
  ListDataSetsResponseContent as Schemas_ListDataSetsResponseContent,
  ListEventActionsRequest as Schemas_ListEventActionsRequest,
  ListEventActionsResponseContent as Schemas_ListEventActionsResponseContent,
  ListJobsRequest as Schemas_ListJobsRequest,
  ListJobsResponseContent as Schemas_ListJobsResponseContent,
  ListReceivedDataGrantsRequest as Schemas_ListReceivedDataGrantsRequest,
  ListReceivedDataGrantsResponseContent as Schemas_ListReceivedDataGrantsResponseContent,
  ListRevisionAssetsRequest as Schemas_ListRevisionAssetsRequest,
  ListRevisionAssetsResponseContent as Schemas_ListRevisionAssetsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  RevokeRevisionRequest as Schemas_RevokeRevisionRequest,
  RevokeRevisionResponseContent as Schemas_RevokeRevisionResponseContent,
  SendApiAssetRequest as Schemas_SendApiAssetRequest,
  SendApiAssetResponse as Schemas_SendApiAssetResponse,
  SendDataSetNotificationRequest as Schemas_SendDataSetNotificationRequest,
  ServiceLimitExceededException as Schemas_ServiceLimitExceededException,
  StartJobRequest as Schemas_StartJobRequest,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateAssetRequest as Schemas_UpdateAssetRequest,
  UpdateAssetResponseContent as Schemas_UpdateAssetResponseContent,
  UpdateDataSetRequest as Schemas_UpdateDataSetRequest,
  UpdateDataSetResponseContent as Schemas_UpdateDataSetResponseContent,
  UpdateEventActionRequest as Schemas_UpdateEventActionRequest,
  UpdateEventActionResponseContent as Schemas_UpdateEventActionResponseContent,
  UpdateRevisionRequest as Schemas_UpdateRevisionRequest,
  UpdateRevisionResponseContent as Schemas_UpdateRevisionResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const dataExchangeService: AwsServiceDefinition = {
  service: "com.amazonaws.dataexchange#DataExchange",
  version: "2017-07-25",
  protocol: "restJson1",
  signingName: "dataexchange",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://dataexchange.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://dataexchange.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://dataexchange.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://dataexchange.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://dataexchange.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://dataexchange.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://dataexchange-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://dataexchange-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://dataexchange-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://dataexchange-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://dataexchange-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://dataexchange-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://dataexchange.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://dataexchange.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://dataexchange.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://dataexchange.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://dataexchange.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://dataexchange.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://dataexchange-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://dataexchange-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://dataexchange-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://dataexchange-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://dataexchange-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://dataexchange-fips.{region}.api.amazonwebservices.eu",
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

const dataExchangeErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const dataExchangeErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const dataExchangeErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const dataExchangeErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const dataExchangeErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const dataExchangeErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const dataExchangeErrorServiceLimitExceededException = {
  name: "ServiceLimitExceededException",
  retryable: null,
  schema: Schemas_ServiceLimitExceededException,
};

const acceptDataGrantOperation = () =>
  ({
    name: "AcceptDataGrant",
    method: "POST",
    path: "/v1/data-grants/:DataGrantArn/accept",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AcceptDataGrantRequest.mapFields(
        FxStruct_pick(["DataGrantArn"]),
      ),
    },
    input: Schemas_AcceptDataGrantRequest,
    output: Schemas_AcceptDataGrantResponseContent,
    errors: [
      dataExchangeErrorAccessDeniedException,
      dataExchangeErrorConflictException,
      dataExchangeErrorInternalServerException,
      dataExchangeErrorResourceNotFoundException,
      dataExchangeErrorThrottlingException,
      dataExchangeErrorValidationException,
    ],
  }) as const;

const cancelJobOperation = () =>
  ({
    name: "CancelJob",
    method: "DELETE",
    path: "/v1/jobs/:JobId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_CancelJobRequest.mapFields(FxStruct_pick(["JobId"])),
    },
    input: Schemas_CancelJobRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      dataExchangeErrorConflictException,
      dataExchangeErrorInternalServerException,
      dataExchangeErrorResourceNotFoundException,
      dataExchangeErrorThrottlingException,
      dataExchangeErrorValidationException,
    ],
  }) as const;

const createDataGrantOperation = () =>
  ({
    name: "CreateDataGrant",
    method: "POST",
    path: "/v1/data-grants",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateDataGrantRequest.mapFields(
        FxStruct_pick([
          "ReceiverPrincipal",
          "EndsAt",
          "Description",
          "GrantDistributionScope",
          "SourceDataSetId",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: Schemas_CreateDataGrantRequest,
    output: Schemas_CreateDataGrantResponseContent,
    errors: [
      dataExchangeErrorAccessDeniedException,
      dataExchangeErrorInternalServerException,
      dataExchangeErrorResourceNotFoundException,
      dataExchangeErrorServiceLimitExceededException,
      dataExchangeErrorThrottlingException,
      dataExchangeErrorValidationException,
    ],
  }) as const;

const createDataSetOperation = () =>
  ({
    name: "CreateDataSet",
    method: "POST",
    path: "/v1/data-sets",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateDataSetRequest.mapFields(
        FxStruct_pick(["AssetType", "Description", "Tags", "Name"]),
      ),
    },
    input: Schemas_CreateDataSetRequest,
    output: Schemas_CreateDataSetResponseContent,
    errors: [
      dataExchangeErrorAccessDeniedException,
      dataExchangeErrorInternalServerException,
      dataExchangeErrorServiceLimitExceededException,
      dataExchangeErrorThrottlingException,
      dataExchangeErrorValidationException,
    ],
  }) as const;

const createEventActionOperation = () =>
  ({
    name: "CreateEventAction",
    method: "POST",
    path: "/v1/event-actions",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateEventActionRequest.mapFields(
        FxStruct_pick(["Action", "Event", "Tags"]),
      ),
    },
    input: Schemas_CreateEventActionRequest,
    output: Schemas_CreateEventActionResponseContent,
    errors: [
      dataExchangeErrorAccessDeniedException,
      dataExchangeErrorInternalServerException,
      dataExchangeErrorServiceLimitExceededException,
      dataExchangeErrorThrottlingException,
      dataExchangeErrorValidationException,
    ],
  }) as const;

const createJobOperation = () =>
  ({
    name: "CreateJob",
    method: "POST",
    path: "/v1/jobs",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateJobRequest.mapFields(
        FxStruct_pick(["Type", "Details", "AssetConfiguration"]),
      ),
    },
    input: Schemas_CreateJobRequest,
    output: Schemas_CreateJobResponseContent,
    errors: [
      dataExchangeErrorAccessDeniedException,
      dataExchangeErrorConflictException,
      dataExchangeErrorInternalServerException,
      dataExchangeErrorResourceNotFoundException,
      dataExchangeErrorThrottlingException,
      dataExchangeErrorValidationException,
    ],
  }) as const;

const createRevisionOperation = () =>
  ({
    name: "CreateRevision",
    method: "POST",
    path: "/v1/data-sets/:DataSetId/revisions",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateRevisionRequest.mapFields(
        FxStruct_pick(["DataSetId"]),
      ),
      payload: Schemas_CreateRevisionRequest.mapFields(
        FxStruct_pick(["Comment", "Tags"]),
      ),
    },
    input: Schemas_CreateRevisionRequest,
    output: Schemas_CreateRevisionResponseContent,
    errors: [
      dataExchangeErrorAccessDeniedException,
      dataExchangeErrorInternalServerException,
      dataExchangeErrorResourceNotFoundException,
      dataExchangeErrorThrottlingException,
      dataExchangeErrorValidationException,
    ],
  }) as const;

const deleteAssetOperation = () =>
  ({
    name: "DeleteAsset",
    method: "DELETE",
    path: "/v1/data-sets/:DataSetId/revisions/:RevisionId/assets/:AssetId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteAssetRequest.mapFields(
        FxStruct_pick(["DataSetId", "AssetId", "RevisionId"]),
      ),
    },
    input: Schemas_DeleteAssetRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      dataExchangeErrorAccessDeniedException,
      dataExchangeErrorConflictException,
      dataExchangeErrorInternalServerException,
      dataExchangeErrorResourceNotFoundException,
      dataExchangeErrorThrottlingException,
      dataExchangeErrorValidationException,
    ],
  }) as const;

const deleteDataGrantOperation = () =>
  ({
    name: "DeleteDataGrant",
    method: "DELETE",
    path: "/v1/data-grants/:DataGrantId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteDataGrantRequest.mapFields(
        FxStruct_pick(["DataGrantId"]),
      ),
    },
    input: Schemas_DeleteDataGrantRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      dataExchangeErrorAccessDeniedException,
      dataExchangeErrorInternalServerException,
      dataExchangeErrorResourceNotFoundException,
      dataExchangeErrorThrottlingException,
      dataExchangeErrorValidationException,
    ],
  }) as const;

const deleteDataSetOperation = () =>
  ({
    name: "DeleteDataSet",
    method: "DELETE",
    path: "/v1/data-sets/:DataSetId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteDataSetRequest.mapFields(
        FxStruct_pick(["DataSetId"]),
      ),
    },
    input: Schemas_DeleteDataSetRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      dataExchangeErrorAccessDeniedException,
      dataExchangeErrorConflictException,
      dataExchangeErrorInternalServerException,
      dataExchangeErrorResourceNotFoundException,
      dataExchangeErrorThrottlingException,
      dataExchangeErrorValidationException,
    ],
  }) as const;

const deleteEventActionOperation = () =>
  ({
    name: "DeleteEventAction",
    method: "DELETE",
    path: "/v1/event-actions/:EventActionId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteEventActionRequest.mapFields(
        FxStruct_pick(["EventActionId"]),
      ),
    },
    input: Schemas_DeleteEventActionRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      dataExchangeErrorInternalServerException,
      dataExchangeErrorResourceNotFoundException,
      dataExchangeErrorThrottlingException,
      dataExchangeErrorValidationException,
    ],
  }) as const;

const deleteRevisionOperation = () =>
  ({
    name: "DeleteRevision",
    method: "DELETE",
    path: "/v1/data-sets/:DataSetId/revisions/:RevisionId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteRevisionRequest.mapFields(
        FxStruct_pick(["DataSetId", "RevisionId"]),
      ),
    },
    input: Schemas_DeleteRevisionRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      dataExchangeErrorAccessDeniedException,
      dataExchangeErrorConflictException,
      dataExchangeErrorInternalServerException,
      dataExchangeErrorResourceNotFoundException,
      dataExchangeErrorThrottlingException,
      dataExchangeErrorValidationException,
    ],
  }) as const;

const getAssetOperation = () =>
  ({
    name: "GetAsset",
    method: "GET",
    path: "/v1/data-sets/:DataSetId/revisions/:RevisionId/assets/:AssetId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAssetRequest.mapFields(
        FxStruct_pick(["DataSetId", "AssetId", "RevisionId"]),
      ),
    },
    input: Schemas_GetAssetRequest,
    output: Schemas_GetAssetResponseContent,
    errors: [
      dataExchangeErrorInternalServerException,
      dataExchangeErrorResourceNotFoundException,
      dataExchangeErrorThrottlingException,
      dataExchangeErrorValidationException,
    ],
  }) as const;

const getDataGrantOperation = () =>
  ({
    name: "GetDataGrant",
    method: "GET",
    path: "/v1/data-grants/:DataGrantId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDataGrantRequest.mapFields(
        FxStruct_pick(["DataGrantId"]),
      ),
    },
    input: Schemas_GetDataGrantRequest,
    output: Schemas_GetDataGrantResponseContent,
    errors: [
      dataExchangeErrorAccessDeniedException,
      dataExchangeErrorInternalServerException,
      dataExchangeErrorResourceNotFoundException,
      dataExchangeErrorThrottlingException,
      dataExchangeErrorValidationException,
    ],
  }) as const;

const getDataSetOperation = () =>
  ({
    name: "GetDataSet",
    method: "GET",
    path: "/v1/data-sets/:DataSetId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDataSetRequest.mapFields(FxStruct_pick(["DataSetId"])),
    },
    input: Schemas_GetDataSetRequest,
    output: Schemas_GetDataSetResponseContent,
    errors: [
      dataExchangeErrorInternalServerException,
      dataExchangeErrorResourceNotFoundException,
      dataExchangeErrorThrottlingException,
      dataExchangeErrorValidationException,
    ],
  }) as const;

const getEventActionOperation = () =>
  ({
    name: "GetEventAction",
    method: "GET",
    path: "/v1/event-actions/:EventActionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetEventActionRequest.mapFields(
        FxStruct_pick(["EventActionId"]),
      ),
    },
    input: Schemas_GetEventActionRequest,
    output: Schemas_GetEventActionResponseContent,
    errors: [
      dataExchangeErrorInternalServerException,
      dataExchangeErrorResourceNotFoundException,
      dataExchangeErrorThrottlingException,
      dataExchangeErrorValidationException,
    ],
  }) as const;

const getJobOperation = () =>
  ({
    name: "GetJob",
    method: "GET",
    path: "/v1/jobs/:JobId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetJobRequest.mapFields(FxStruct_pick(["JobId"])),
    },
    input: Schemas_GetJobRequest,
    output: Schemas_GetJobResponseContent,
    errors: [
      dataExchangeErrorInternalServerException,
      dataExchangeErrorResourceNotFoundException,
      dataExchangeErrorThrottlingException,
      dataExchangeErrorValidationException,
    ],
  }) as const;

const getReceivedDataGrantOperation = () =>
  ({
    name: "GetReceivedDataGrant",
    method: "GET",
    path: "/v1/received-data-grants/:DataGrantArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetReceivedDataGrantRequest.mapFields(
        FxStruct_pick(["DataGrantArn"]),
      ),
    },
    input: Schemas_GetReceivedDataGrantRequest,
    output: Schemas_GetReceivedDataGrantResponseContent,
    errors: [
      dataExchangeErrorAccessDeniedException,
      dataExchangeErrorInternalServerException,
      dataExchangeErrorResourceNotFoundException,
      dataExchangeErrorThrottlingException,
      dataExchangeErrorValidationException,
    ],
  }) as const;

const getRevisionOperation = () =>
  ({
    name: "GetRevision",
    method: "GET",
    path: "/v1/data-sets/:DataSetId/revisions/:RevisionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetRevisionRequest.mapFields(
        FxStruct_pick(["DataSetId", "RevisionId"]),
      ),
    },
    input: Schemas_GetRevisionRequest,
    output: Schemas_GetRevisionResponseContent,
    errors: [
      dataExchangeErrorInternalServerException,
      dataExchangeErrorResourceNotFoundException,
      dataExchangeErrorThrottlingException,
      dataExchangeErrorValidationException,
    ],
  }) as const;

const listDataGrantsOperation = () =>
  ({
    name: "ListDataGrants",
    method: "GET",
    path: "/v1/data-grants",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListDataGrantsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListDataGrantsRequest,
    output: Schemas_ListDataGrantsResponseContent,
    errors: [
      dataExchangeErrorAccessDeniedException,
      dataExchangeErrorInternalServerException,
      dataExchangeErrorResourceNotFoundException,
      dataExchangeErrorThrottlingException,
      dataExchangeErrorValidationException,
    ],
  }) as const;

const listDataSetRevisionsOperation = () =>
  ({
    name: "ListDataSetRevisions",
    method: "GET",
    path: "/v1/data-sets/:DataSetId/revisions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListDataSetRevisionsRequest.mapFields(
        FxStruct_pick(["DataSetId"]),
      ),
      query: Schemas_ListDataSetRevisionsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListDataSetRevisionsRequest,
    output: Schemas_ListDataSetRevisionsResponseContent,
    errors: [
      dataExchangeErrorInternalServerException,
      dataExchangeErrorResourceNotFoundException,
      dataExchangeErrorThrottlingException,
      dataExchangeErrorValidationException,
    ],
  }) as const;

const listDataSetsOperation = () =>
  ({
    name: "ListDataSets",
    method: "GET",
    path: "/v1/data-sets",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListDataSetsRequest.mapFields(
        FxStruct_pick(["Origin", "NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          Origin: "origin",
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListDataSetsRequest,
    output: Schemas_ListDataSetsResponseContent,
    errors: [
      dataExchangeErrorInternalServerException,
      dataExchangeErrorResourceNotFoundException,
      dataExchangeErrorThrottlingException,
      dataExchangeErrorValidationException,
    ],
  }) as const;

const listEventActionsOperation = () =>
  ({
    name: "ListEventActions",
    method: "GET",
    path: "/v1/event-actions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListEventActionsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "EventSourceId"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          EventSourceId: "eventSourceId",
        }),
      ),
    },
    input: Schemas_ListEventActionsRequest,
    output: Schemas_ListEventActionsResponseContent,
    errors: [
      dataExchangeErrorInternalServerException,
      dataExchangeErrorResourceNotFoundException,
      dataExchangeErrorThrottlingException,
      dataExchangeErrorValidationException,
    ],
  }) as const;

const listJobsOperation = () =>
  ({
    name: "ListJobs",
    method: "GET",
    path: "/v1/jobs",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListJobsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "DataSetId", "RevisionId"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          DataSetId: "dataSetId",
          RevisionId: "revisionId",
        }),
      ),
    },
    input: Schemas_ListJobsRequest,
    output: Schemas_ListJobsResponseContent,
    errors: [
      dataExchangeErrorInternalServerException,
      dataExchangeErrorResourceNotFoundException,
      dataExchangeErrorThrottlingException,
      dataExchangeErrorValidationException,
    ],
  }) as const;

const listReceivedDataGrantsOperation = () =>
  ({
    name: "ListReceivedDataGrants",
    method: "GET",
    path: "/v1/received-data-grants",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListReceivedDataGrantsRequest.mapFields(
        FxStruct_pick(["AcceptanceState", "NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          AcceptanceState: "acceptanceState",
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListReceivedDataGrantsRequest,
    output: Schemas_ListReceivedDataGrantsResponseContent,
    errors: [
      dataExchangeErrorAccessDeniedException,
      dataExchangeErrorInternalServerException,
      dataExchangeErrorResourceNotFoundException,
      dataExchangeErrorThrottlingException,
      dataExchangeErrorValidationException,
    ],
  }) as const;

const listRevisionAssetsOperation = () =>
  ({
    name: "ListRevisionAssets",
    method: "GET",
    path: "/v1/data-sets/:DataSetId/revisions/:RevisionId/assets",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListRevisionAssetsRequest.mapFields(
        FxStruct_pick(["DataSetId", "RevisionId"]),
      ),
      query: Schemas_ListRevisionAssetsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListRevisionAssetsRequest,
    output: Schemas_ListRevisionAssetsResponseContent,
    errors: [
      dataExchangeErrorInternalServerException,
      dataExchangeErrorResourceNotFoundException,
      dataExchangeErrorThrottlingException,
      dataExchangeErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [],
  }) as const;

const revokeRevisionOperation = () =>
  ({
    name: "RevokeRevision",
    method: "POST",
    path: "/v1/data-sets/:DataSetId/revisions/:RevisionId/revoke",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RevokeRevisionRequest.mapFields(
        FxStruct_pick(["DataSetId", "RevisionId"]),
      ),
      payload: Schemas_RevokeRevisionRequest.mapFields(
        FxStruct_pick(["RevocationComment"]),
      ),
    },
    input: Schemas_RevokeRevisionRequest,
    output: Schemas_RevokeRevisionResponseContent,
    errors: [
      dataExchangeErrorAccessDeniedException,
      dataExchangeErrorConflictException,
      dataExchangeErrorInternalServerException,
      dataExchangeErrorResourceNotFoundException,
      dataExchangeErrorThrottlingException,
      dataExchangeErrorValidationException,
    ],
  }) as const;

const sendApiAssetOperation = () =>
  ({
    hostPrefix: "api-fulfill.",
    name: "SendApiAsset",
    method: "POST",
    path: "/v1",
    rest: {
      status: 200,
      textResponse: true,
    },
    requestFields: {
      headers: awsPrefixHeaders(
        Schemas_SendApiAssetRequest,
        {
          Path: "x-amzn-dataexchange-path",
          DataSetId: "x-amzn-dataexchange-data-set-id",
          Method: "x-amzn-dataexchange-http-method",
          AssetId: "x-amzn-dataexchange-asset-id",
          RevisionId: "x-amzn-dataexchange-revision-id",
        },
        "RequestHeaders",
        "x-amzn-dataexchange-header-",
      ),
      query: awsHttpQueryParams(
        Schemas_SendApiAssetRequest.mapFields(
          FxStruct_pick(["QueryStringParameters"]),
        ),
        "QueryStringParameters",
      ),
      payload: Schemas_SendApiAssetRequest.pipe(
        FxSchema_encodeTo(FxSchema_String, {
          encode: FxSchemaGetter_transform((value) => value.Body ?? ""),
          decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
        }),
        HttpApiSchema_asText({
          contentType: "text/plain",
        }),
      ),
    },
    input: Schemas_SendApiAssetRequest,
    output: FxSchema_Struct({
      body: FxSchema_String,
      headers: awsPrefixHeaders(
        Schemas_SendApiAssetResponse,
        {},
        "ResponseHeaders",
        "",
      ),
    }).pipe(
      FxSchema_decodeTo(FxSchema_toType(Schemas_SendApiAssetResponse), {
        decode: FxSchemaGetter_transform((response) =>
          FxStruct_assign(response.headers, { Body: response.body }),
        ),
        encode: FxSchemaGetter_forbiddenEncoding,
      }),
    ),
    errors: [
      dataExchangeErrorAccessDeniedException,
      dataExchangeErrorInternalServerException,
      dataExchangeErrorResourceNotFoundException,
      dataExchangeErrorThrottlingException,
      dataExchangeErrorValidationException,
    ],
  }) as const;

const sendDataSetNotificationOperation = () =>
  ({
    name: "SendDataSetNotification",
    method: "POST",
    path: "/v1/data-sets/:DataSetId/notification",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_SendDataSetNotificationRequest.mapFields(
        FxStruct_pick(["DataSetId"]),
      ),
      payload: Schemas_SendDataSetNotificationRequest.mapFields(
        FxStruct_pick(["Comment", "Type", "Details", "Scope", "ClientToken"]),
      ),
    },
    input: Schemas_SendDataSetNotificationRequest,
    output: HttpApiSchema_Empty(202),
    errors: [
      dataExchangeErrorAccessDeniedException,
      dataExchangeErrorConflictException,
      dataExchangeErrorInternalServerException,
      dataExchangeErrorResourceNotFoundException,
      dataExchangeErrorThrottlingException,
      dataExchangeErrorValidationException,
    ],
  }) as const;

const startJobOperation = () =>
  ({
    name: "StartJob",
    method: "PATCH",
    path: "/v1/jobs/:JobId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_StartJobRequest.mapFields(FxStruct_pick(["JobId"])),
    },
    input: Schemas_StartJobRequest,
    output: HttpApiSchema_Empty(202),
    errors: [
      dataExchangeErrorAccessDeniedException,
      dataExchangeErrorConflictException,
      dataExchangeErrorInternalServerException,
      dataExchangeErrorResourceNotFoundException,
      dataExchangeErrorThrottlingException,
      dataExchangeErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:ResourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:ResourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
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
    errors: [],
  }) as const;

const updateAssetOperation = () =>
  ({
    name: "UpdateAsset",
    method: "PATCH",
    path: "/v1/data-sets/:DataSetId/revisions/:RevisionId/assets/:AssetId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateAssetRequest.mapFields(
        FxStruct_pick(["DataSetId", "AssetId", "RevisionId"]),
      ),
      payload: Schemas_UpdateAssetRequest.mapFields(FxStruct_pick(["Name"])),
    },
    input: Schemas_UpdateAssetRequest,
    output: Schemas_UpdateAssetResponseContent,
    errors: [
      dataExchangeErrorAccessDeniedException,
      dataExchangeErrorConflictException,
      dataExchangeErrorInternalServerException,
      dataExchangeErrorResourceNotFoundException,
      dataExchangeErrorThrottlingException,
      dataExchangeErrorValidationException,
    ],
  }) as const;

const updateDataSetOperation = () =>
  ({
    name: "UpdateDataSet",
    method: "PATCH",
    path: "/v1/data-sets/:DataSetId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateDataSetRequest.mapFields(
        FxStruct_pick(["DataSetId"]),
      ),
      payload: Schemas_UpdateDataSetRequest.mapFields(
        FxStruct_pick(["Description", "Name"]),
      ),
    },
    input: Schemas_UpdateDataSetRequest,
    output: Schemas_UpdateDataSetResponseContent,
    errors: [
      dataExchangeErrorAccessDeniedException,
      dataExchangeErrorInternalServerException,
      dataExchangeErrorResourceNotFoundException,
      dataExchangeErrorThrottlingException,
      dataExchangeErrorValidationException,
    ],
  }) as const;

const updateEventActionOperation = () =>
  ({
    name: "UpdateEventAction",
    method: "PATCH",
    path: "/v1/event-actions/:EventActionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateEventActionRequest.mapFields(
        FxStruct_pick(["EventActionId"]),
      ),
      payload: Schemas_UpdateEventActionRequest.mapFields(
        FxStruct_pick(["Action"]),
      ),
    },
    input: Schemas_UpdateEventActionRequest,
    output: Schemas_UpdateEventActionResponseContent,
    errors: [
      dataExchangeErrorAccessDeniedException,
      dataExchangeErrorInternalServerException,
      dataExchangeErrorResourceNotFoundException,
      dataExchangeErrorThrottlingException,
      dataExchangeErrorValidationException,
    ],
  }) as const;

const updateRevisionOperation = () =>
  ({
    name: "UpdateRevision",
    method: "PATCH",
    path: "/v1/data-sets/:DataSetId/revisions/:RevisionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateRevisionRequest.mapFields(
        FxStruct_pick(["DataSetId", "RevisionId"]),
      ),
      payload: Schemas_UpdateRevisionRequest.mapFields(
        FxStruct_pick(["Comment", "Finalized"]),
      ),
    },
    input: Schemas_UpdateRevisionRequest,
    output: Schemas_UpdateRevisionResponseContent,
    errors: [
      dataExchangeErrorAccessDeniedException,
      dataExchangeErrorConflictException,
      dataExchangeErrorInternalServerException,
      dataExchangeErrorResourceNotFoundException,
      dataExchangeErrorThrottlingException,
      dataExchangeErrorValidationException,
    ],
  }) as const;

/** This operation accepts a data grant. */
export const makeAcceptDataGrant = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataExchangeService)(acceptDataGrantOperation()),
  );

/** This operation cancels a job. Jobs can be cancelled only when they are in the WAITING state. Success means AWS accepted the request. */
export const makeCancelJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataExchangeService)(cancelJobOperation()),
  );

/** This operation creates a data grant. */
export const makeCreateDataGrant = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataExchangeService)(createDataGrantOperation()),
  );

/** This operation creates a data set. */
export const makeCreateDataSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataExchangeService)(createDataSetOperation()),
  );

/** This operation creates an event action. */
export const makeCreateEventAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataExchangeService)(createEventActionOperation()),
  );

/** This operation creates a job. */
export const makeCreateJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataExchangeService)(createJobOperation()),
  );

/** This operation creates a revision for a data set. */
export const makeCreateRevision = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataExchangeService)(createRevisionOperation()),
  );

/** This operation deletes an asset. Success means AWS accepted the request. */
export const makeDeleteAsset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataExchangeService)(deleteAssetOperation()),
  );

/** This operation deletes a data grant. Success means AWS accepted the request. */
export const makeDeleteDataGrant = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataExchangeService)(deleteDataGrantOperation()),
  );

/** This operation deletes a data set. Success means AWS accepted the request. */
export const makeDeleteDataSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataExchangeService)(deleteDataSetOperation()),
  );

/** This operation deletes the event action. Success means AWS accepted the request. */
export const makeDeleteEventAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataExchangeService)(deleteEventActionOperation()),
  );

/** This operation deletes a revision. Success means AWS accepted the request. */
export const makeDeleteRevision = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataExchangeService)(deleteRevisionOperation()),
  );

/** This operation returns information about an asset. */
export const makeGetAsset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataExchangeService)(getAssetOperation()),
  );

/** This operation returns information about a data grant. */
export const makeGetDataGrant = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataExchangeService)(getDataGrantOperation()),
  );

/** This operation returns information about a data set. */
export const makeGetDataSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataExchangeService)(getDataSetOperation()),
  );

/** This operation retrieves information about an event action. */
export const makeGetEventAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataExchangeService)(getEventActionOperation()),
  );

/** This operation returns information about a job. */
export const makeGetJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataExchangeService)(getJobOperation()),
  );

/** This operation returns information about a received data grant. */
export const makeGetReceivedDataGrant = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataExchangeService)(getReceivedDataGrantOperation()),
  );

/** This operation returns information about a revision. */
export const makeGetRevision = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataExchangeService)(getRevisionOperation()),
  );

/** This operation returns information about all data grants. This call returns one page. Use listDataGrantsPages to read subsequent pages. */
export const makeListDataGrants = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataExchangeService)(listDataGrantsOperation()),
  );

/** This operation lists a data set's revisions sorted by CreatedAt in descending order. This call returns one page. Use listDataSetRevisionsPages to read subsequent pages. */
export const makeListDataSetRevisions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataExchangeService)(listDataSetRevisionsOperation()),
  );

/** This operation lists your data sets. When listing by origin OWNED, results are sorted by CreatedAt in descending order. When listing by origin ENTITLED, there is no order. This call returns one page. Use listDataSetsPages to read subsequent pages. */
export const makeListDataSets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataExchangeService)(listDataSetsOperation()),
  );

/** This operation lists your event actions. This call returns one page. Use listEventActionsPages to read subsequent pages. */
export const makeListEventActions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataExchangeService)(listEventActionsOperation()),
  );

/** This operation lists your jobs sorted by CreatedAt in descending order. This call returns one page. Use listJobsPages to read subsequent pages. */
export const makeListJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataExchangeService)(listJobsOperation()),
  );

/** This operation returns information about all received data grants. This call returns one page. Use listReceivedDataGrantsPages to read subsequent pages. */
export const makeListReceivedDataGrants = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataExchangeService)(listReceivedDataGrantsOperation()),
  );

/** This operation lists a revision's assets sorted alphabetically in descending order. This call returns one page. Use listRevisionAssetsPages to read subsequent pages. */
export const makeListRevisionAssets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataExchangeService)(listRevisionAssetsOperation()),
  );

/** This operation lists the tags on the resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataExchangeService)(listTagsForResourceOperation()),
  );

/** This operation revokes subscribers' access to a revision. */
export const makeRevokeRevision = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataExchangeService)(revokeRevisionOperation()),
  );

/** This operation invokes an API Gateway API asset. The request is proxied to the provider’s API Gateway API. */
export const makeSendApiAsset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataExchangeService)(sendApiAssetOperation()),
  );

/** The type of event associated with the data set. Success means AWS accepted the request. */
export const makeSendDataSetNotification = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataExchangeService)(sendDataSetNotificationOperation()),
  );

/** This operation starts a job. Success means AWS accepted the request. */
export const makeStartJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataExchangeService)(startJobOperation()),
  );

/** This operation tags a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataExchangeService)(tagResourceOperation()),
  );

/** This operation removes one or more tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataExchangeService)(untagResourceOperation()),
  );

/** This operation updates an asset. */
export const makeUpdateAsset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataExchangeService)(updateAssetOperation()),
  );

/** This operation updates a data set. */
export const makeUpdateDataSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataExchangeService)(updateDataSetOperation()),
  );

/** This operation updates the event action. */
export const makeUpdateEventAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataExchangeService)(updateEventActionOperation()),
  );

/** This operation updates a revision. */
export const makeUpdateRevision = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataExchangeService)(updateRevisionOperation()),
  );

/** The makeDataExchangeClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeDataExchangeClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(dataExchangeService);
    const bindOperationPages = aws.bindOperationPages(dataExchangeService);
    const listDataGrantsOperationDefinition = listDataGrantsOperation();
    const listDataSetRevisionsOperationDefinition =
      listDataSetRevisionsOperation();
    const listDataSetsOperationDefinition = listDataSetsOperation();
    const listEventActionsOperationDefinition = listEventActionsOperation();
    const listJobsOperationDefinition = listJobsOperation();
    const listReceivedDataGrantsOperationDefinition =
      listReceivedDataGrantsOperation();
    const listRevisionAssetsOperationDefinition = listRevisionAssetsOperation();
    return {
      /** This operation accepts a data grant. */
      acceptDataGrant: bindOperation(acceptDataGrantOperation()),
      /** This operation cancels a job. Jobs can be cancelled only when they are in the WAITING state. Success means AWS accepted the request. */
      cancelJob: bindOperation(cancelJobOperation()),
      /** This operation creates a data grant. */
      createDataGrant: bindOperation(createDataGrantOperation()),
      /** This operation creates a data set. */
      createDataSet: bindOperation(createDataSetOperation()),
      /** This operation creates an event action. */
      createEventAction: bindOperation(createEventActionOperation()),
      /** This operation creates a job. */
      createJob: bindOperation(createJobOperation()),
      /** This operation creates a revision for a data set. */
      createRevision: bindOperation(createRevisionOperation()),
      /** This operation deletes an asset. Success means AWS accepted the request. */
      deleteAsset: bindOperation(deleteAssetOperation()),
      /** This operation deletes a data grant. Success means AWS accepted the request. */
      deleteDataGrant: bindOperation(deleteDataGrantOperation()),
      /** This operation deletes a data set. Success means AWS accepted the request. */
      deleteDataSet: bindOperation(deleteDataSetOperation()),
      /** This operation deletes the event action. Success means AWS accepted the request. */
      deleteEventAction: bindOperation(deleteEventActionOperation()),
      /** This operation deletes a revision. Success means AWS accepted the request. */
      deleteRevision: bindOperation(deleteRevisionOperation()),
      /** This operation returns information about an asset. */
      getAsset: bindOperation(getAssetOperation()),
      /** This operation returns information about a data grant. */
      getDataGrant: bindOperation(getDataGrantOperation()),
      /** This operation returns information about a data set. */
      getDataSet: bindOperation(getDataSetOperation()),
      /** This operation retrieves information about an event action. */
      getEventAction: bindOperation(getEventActionOperation()),
      /** This operation returns information about a job. */
      getJob: bindOperation(getJobOperation()),
      /** This operation returns information about a received data grant. */
      getReceivedDataGrant: bindOperation(getReceivedDataGrantOperation()),
      /** This operation returns information about a revision. */
      getRevision: bindOperation(getRevisionOperation()),
      /** This operation returns information about all data grants. This call returns one page. Use listDataGrantsPages to read subsequent pages. */
      listDataGrants: bindOperation(listDataGrantsOperationDefinition),
      /** This operation lists a data set's revisions sorted by CreatedAt in descending order. This call returns one page. Use listDataSetRevisionsPages to read subsequent pages. */
      listDataSetRevisions: bindOperation(
        listDataSetRevisionsOperationDefinition,
      ),
      /** This operation lists your data sets. When listing by origin OWNED, results are sorted by CreatedAt in descending order. When listing by origin ENTITLED, there is no order. This call returns one page. Use listDataSetsPages to read subsequent pages. */
      listDataSets: bindOperation(listDataSetsOperationDefinition),
      /** This operation lists your event actions. This call returns one page. Use listEventActionsPages to read subsequent pages. */
      listEventActions: bindOperation(listEventActionsOperationDefinition),
      /** This operation lists your jobs sorted by CreatedAt in descending order. This call returns one page. Use listJobsPages to read subsequent pages. */
      listJobs: bindOperation(listJobsOperationDefinition),
      /** This operation returns information about all received data grants. This call returns one page. Use listReceivedDataGrantsPages to read subsequent pages. */
      listReceivedDataGrants: bindOperation(
        listReceivedDataGrantsOperationDefinition,
      ),
      /** This operation lists a revision's assets sorted alphabetically in descending order. This call returns one page. Use listRevisionAssetsPages to read subsequent pages. */
      listRevisionAssets: bindOperation(listRevisionAssetsOperationDefinition),
      /** This operation lists the tags on the resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** This operation revokes subscribers' access to a revision. */
      revokeRevision: bindOperation(revokeRevisionOperation()),
      /** This operation invokes an API Gateway API asset. The request is proxied to the provider’s API Gateway API. */
      sendApiAsset: bindOperation(sendApiAssetOperation()),
      /** The type of event associated with the data set. Success means AWS accepted the request. */
      sendDataSetNotification: bindOperation(
        sendDataSetNotificationOperation(),
      ),
      /** This operation starts a job. Success means AWS accepted the request. */
      startJob: bindOperation(startJobOperation()),
      /** This operation tags a resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** This operation removes one or more tags from a resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** This operation updates an asset. */
      updateAsset: bindOperation(updateAssetOperation()),
      /** This operation updates a data set. */
      updateDataSet: bindOperation(updateDataSetOperation()),
      /** This operation updates the event action. */
      updateEventAction: bindOperation(updateEventActionOperation()),
      /** This operation updates a revision. */
      updateRevision: bindOperation(updateRevisionOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDataGrantsPages: bindOperationPages(
        listDataGrantsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDataSetRevisionsPages: bindOperationPages(
        listDataSetRevisionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDataSetsPages: bindOperationPages(listDataSetsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEventActionsPages: bindOperationPages(
        listEventActionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listJobsPages: bindOperationPages(listJobsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listReceivedDataGrantsPages: bindOperationPages(
        listReceivedDataGrantsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRevisionAssetsPages: bindOperationPages(
        listRevisionAssetsOperationDefinition,
      ),
    };
  },
);
