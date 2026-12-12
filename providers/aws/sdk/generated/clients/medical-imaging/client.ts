import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonPayloadText } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { flow as FxFunction_flow } from "effect/Function";
import {
  asText as HttpApiSchema_asText,
  Empty as HttpApiSchema_Empty,
  StreamUint8Array as HttpApiSchema_StreamUint8Array,
  WithHeaders as HttpApiSchema_WithHeaders,
} from "effect/http-api/HttpApiSchema";
import {
  encodeKeys as FxSchema_encodeKeys,
  encodeTo as FxSchema_encodeTo,
  toCodecStringTree as FxSchema_toCodecStringTree,
} from "effect/Schema";
import {
  forbidden as FxSchemaGetter_forbidden,
  transform as FxSchemaGetter_transform,
} from "effect/SchemaGetter";
import {
  assign as FxStruct_assign,
  pick as FxStruct_pick,
} from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  BadRequestException as Schemas_BadRequestException,
  ConflictException as Schemas_ConflictException,
  CopyImageSetRequest as Schemas_CopyImageSetRequest,
  CopyImageSetResponseContent as Schemas_CopyImageSetResponseContent,
  CreateDatastoreRequest as Schemas_CreateDatastoreRequest,
  CreateDatastoreResponseContent as Schemas_CreateDatastoreResponseContent,
  DeleteDatastoreRequest as Schemas_DeleteDatastoreRequest,
  DeleteDatastoreResponseContent as Schemas_DeleteDatastoreResponseContent,
  DeleteImageSetRequest as Schemas_DeleteImageSetRequest,
  DeleteImageSetResponseContent as Schemas_DeleteImageSetResponseContent,
  GetDatastoreRequest as Schemas_GetDatastoreRequest,
  GetDatastoreResponseContent as Schemas_GetDatastoreResponseContent,
  GetDICOMImportJobRequest as Schemas_GetDICOMImportJobRequest,
  GetDICOMImportJobResponseContent as Schemas_GetDICOMImportJobResponseContent,
  GetImageFrameRequest as Schemas_GetImageFrameRequest,
  GetImageFrameResponse as Schemas_GetImageFrameResponse,
  GetImageSetMetadataRequest as Schemas_GetImageSetMetadataRequest,
  GetImageSetMetadataResponse as Schemas_GetImageSetMetadataResponse,
  GetImageSetRequest as Schemas_GetImageSetRequest,
  GetImageSetResponseContent as Schemas_GetImageSetResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListDatastoresRequest as Schemas_ListDatastoresRequest,
  ListDatastoresResponseContent as Schemas_ListDatastoresResponseContent,
  ListDICOMImportJobsRequest as Schemas_ListDICOMImportJobsRequest,
  ListDICOMImportJobsResponseContent as Schemas_ListDICOMImportJobsResponseContent,
  ListImageSetVersionsRequest as Schemas_ListImageSetVersionsRequest,
  ListImageSetVersionsResponseContent as Schemas_ListImageSetVersionsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  NotAcceptableException as Schemas_NotAcceptableException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  SearchImageSetsRequest as Schemas_SearchImageSetsRequest,
  SearchImageSetsResponseContent as Schemas_SearchImageSetsResponseContent,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartDICOMImportJobRequest as Schemas_StartDICOMImportJobRequest,
  StartDICOMImportJobResponseContent as Schemas_StartDICOMImportJobResponseContent,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateImageSetMetadataRequest as Schemas_UpdateImageSetMetadataRequest,
  UpdateImageSetMetadataResponseContent as Schemas_UpdateImageSetMetadataResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const medicalImagingService: AwsServiceDefinition = {
  service: "com.amazonaws.medicalimaging#AHIGatewayService",
  version: "2023-07-19",
  protocol: "restJson1",
  signingName: "medical-imaging",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://medical-imaging.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://medical-imaging.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://medical-imaging.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://medical-imaging.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://medical-imaging.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://medical-imaging.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://medical-imaging-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://medical-imaging-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://medical-imaging-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://medical-imaging-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://medical-imaging-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://medical-imaging-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://medical-imaging.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://medical-imaging.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://medical-imaging.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://medical-imaging.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://medical-imaging.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://medical-imaging.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://medical-imaging-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://medical-imaging-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://medical-imaging-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://medical-imaging-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://medical-imaging-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://medical-imaging-fips.{region}.api.amazonwebservices.eu",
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

const medicalImagingErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const medicalImagingErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const medicalImagingErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const medicalImagingErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const medicalImagingErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const medicalImagingErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const medicalImagingErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const medicalImagingErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: Schemas_BadRequestException,
};

const medicalImagingErrorNotAcceptableException = {
  name: "NotAcceptableException",
  retryable: null,
  schema: Schemas_NotAcceptableException,
};

const copyImageSetOperation = () =>
  ({
    hostPrefix: "runtime-",
    name: "CopyImageSet",
    method: "POST",
    path: "/datastore/:datastoreId/imageSet/:sourceImageSetId/copyImageSet",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CopyImageSetRequest.mapFields(
        FxStruct_pick(["datastoreId", "sourceImageSetId"]),
      ),
      query: Schemas_CopyImageSetRequest.mapFields(
        FxStruct_pick(["force", "promoteToPrimary"]),
      ),
      payload: Schemas_CopyImageSetRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_CopyImageSetRequest.fields.copyImageSetInformation,
          ),
          {
            encode: FxSchemaGetter_transform(
              (value) => value.copyImageSetInformation,
            ),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_CopyImageSetRequest,
    output: Schemas_CopyImageSetResponseContent,
    errors: [
      medicalImagingErrorAccessDeniedException,
      medicalImagingErrorConflictException,
      medicalImagingErrorInternalServerException,
      medicalImagingErrorResourceNotFoundException,
      medicalImagingErrorServiceQuotaExceededException,
      medicalImagingErrorThrottlingException,
      medicalImagingErrorValidationException,
    ],
  }) as const;

const createDatastoreOperation = () =>
  ({
    name: "CreateDatastore",
    method: "POST",
    path: "/datastore",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateDatastoreRequest.mapFields(
        FxStruct_pick([
          "losslessStorageFormat",
          "clientToken",
          "kmsKeyArn",
          "datastoreName",
          "lambdaAuthorizerArn",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateDatastoreRequest,
    output: Schemas_CreateDatastoreResponseContent,
    errors: [
      medicalImagingErrorAccessDeniedException,
      medicalImagingErrorConflictException,
      medicalImagingErrorInternalServerException,
      medicalImagingErrorResourceNotFoundException,
      medicalImagingErrorServiceQuotaExceededException,
      medicalImagingErrorThrottlingException,
      medicalImagingErrorValidationException,
    ],
  }) as const;

const deleteDatastoreOperation = () =>
  ({
    name: "DeleteDatastore",
    method: "DELETE",
    path: "/datastore/:datastoreId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteDatastoreRequest.mapFields(
        FxStruct_pick(["datastoreId"]),
      ),
    },
    input: Schemas_DeleteDatastoreRequest,
    output: Schemas_DeleteDatastoreResponseContent,
    errors: [
      medicalImagingErrorAccessDeniedException,
      medicalImagingErrorConflictException,
      medicalImagingErrorInternalServerException,
      medicalImagingErrorResourceNotFoundException,
      medicalImagingErrorThrottlingException,
      medicalImagingErrorValidationException,
    ],
  }) as const;

const deleteImageSetOperation = () =>
  ({
    hostPrefix: "runtime-",
    name: "DeleteImageSet",
    method: "POST",
    path: "/datastore/:datastoreId/imageSet/:imageSetId/deleteImageSet",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteImageSetRequest.mapFields(
        FxStruct_pick(["imageSetId", "datastoreId"]),
      ),
    },
    input: Schemas_DeleteImageSetRequest,
    output: Schemas_DeleteImageSetResponseContent,
    errors: [
      medicalImagingErrorAccessDeniedException,
      medicalImagingErrorConflictException,
      medicalImagingErrorInternalServerException,
      medicalImagingErrorResourceNotFoundException,
      medicalImagingErrorThrottlingException,
      medicalImagingErrorValidationException,
    ],
  }) as const;

const getDICOMImportJobOperation = () =>
  ({
    name: "GetDICOMImportJob",
    method: "GET",
    path: "/getDICOMImportJob/datastore/:datastoreId/job/:jobId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDICOMImportJobRequest.mapFields(
        FxStruct_pick(["jobId", "datastoreId"]),
      ),
    },
    input: Schemas_GetDICOMImportJobRequest,
    output: Schemas_GetDICOMImportJobResponseContent,
    errors: [
      medicalImagingErrorAccessDeniedException,
      medicalImagingErrorConflictException,
      medicalImagingErrorInternalServerException,
      medicalImagingErrorResourceNotFoundException,
      medicalImagingErrorThrottlingException,
      medicalImagingErrorValidationException,
    ],
  }) as const;

const getDatastoreOperation = () =>
  ({
    name: "GetDatastore",
    method: "GET",
    path: "/datastore/:datastoreId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDatastoreRequest.mapFields(
        FxStruct_pick(["datastoreId"]),
      ),
    },
    input: Schemas_GetDatastoreRequest,
    output: Schemas_GetDatastoreResponseContent,
    errors: [
      medicalImagingErrorAccessDeniedException,
      medicalImagingErrorInternalServerException,
      medicalImagingErrorResourceNotFoundException,
      medicalImagingErrorThrottlingException,
      medicalImagingErrorValidationException,
    ],
  }) as const;

const getImageFrameOperation = () =>
  ({
    hostPrefix: "runtime-",
    name: "GetImageFrame",
    method: "POST",
    path: "/datastore/:datastoreId/imageSet/:imageSetId/getImageFrame",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetImageFrameRequest.mapFields(
        FxStruct_pick(["imageSetId", "datastoreId"]),
      ),
      payload: Schemas_GetImageFrameRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_GetImageFrameRequest.fields.imageFrameInformation,
          ),
          {
            encode: FxSchemaGetter_transform(
              (value) => value.imageFrameInformation,
            ),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_GetImageFrameRequest,
    output: HttpApiSchema_WithHeaders(
      HttpApiSchema_StreamUint8Array({
        contentType: "application/octet-stream",
      }),
      FxSchema_toCodecStringTree(
        Schemas_GetImageFrameResponse.mapFields(
          FxStruct_pick(["contentType"]),
        ).pipe(
          FxSchema_encodeKeys({
            contentType: "content-type",
          }),
        ),
      ),
    ),
    errors: [
      medicalImagingErrorAccessDeniedException,
      medicalImagingErrorBadRequestException,
      medicalImagingErrorConflictException,
      medicalImagingErrorInternalServerException,
      medicalImagingErrorNotAcceptableException,
      medicalImagingErrorResourceNotFoundException,
      medicalImagingErrorThrottlingException,
      medicalImagingErrorValidationException,
    ],
  }) as const;

const getImageSetOperation = () =>
  ({
    hostPrefix: "runtime-",
    name: "GetImageSet",
    method: "POST",
    path: "/datastore/:datastoreId/imageSet/:imageSetId/getImageSet",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetImageSetRequest.mapFields(
        FxStruct_pick(["imageSetId", "datastoreId"]),
      ),
      query: Schemas_GetImageSetRequest.mapFields(
        FxStruct_pick(["versionId"]),
      ).pipe(
        FxSchema_encodeKeys({
          versionId: "version",
        }),
      ),
    },
    input: Schemas_GetImageSetRequest,
    output: Schemas_GetImageSetResponseContent,
    errors: [
      medicalImagingErrorAccessDeniedException,
      medicalImagingErrorConflictException,
      medicalImagingErrorInternalServerException,
      medicalImagingErrorResourceNotFoundException,
      medicalImagingErrorThrottlingException,
      medicalImagingErrorValidationException,
    ],
  }) as const;

const getImageSetMetadataOperation = () =>
  ({
    hostPrefix: "runtime-",
    name: "GetImageSetMetadata",
    method: "POST",
    path: "/datastore/:datastoreId/imageSet/:imageSetId/getImageSetMetadata",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetImageSetMetadataRequest.mapFields(
        FxStruct_pick(["imageSetId", "datastoreId"]),
      ),
      query: Schemas_GetImageSetMetadataRequest.mapFields(
        FxStruct_pick(["versionId"]),
      ).pipe(
        FxSchema_encodeKeys({
          versionId: "version",
        }),
      ),
    },
    input: Schemas_GetImageSetMetadataRequest,
    output: HttpApiSchema_WithHeaders(
      HttpApiSchema_StreamUint8Array({
        contentType: "application/octet-stream",
      }),
      FxSchema_toCodecStringTree(
        Schemas_GetImageSetMetadataResponse.mapFields(
          FxStruct_pick(["contentType", "contentEncoding"]),
        ).pipe(
          FxSchema_encodeKeys({
            contentType: "content-type",
            contentEncoding: "content-encoding",
          }),
        ),
      ),
    ),
    errors: [
      medicalImagingErrorAccessDeniedException,
      medicalImagingErrorConflictException,
      medicalImagingErrorInternalServerException,
      medicalImagingErrorResourceNotFoundException,
      medicalImagingErrorThrottlingException,
      medicalImagingErrorValidationException,
    ],
  }) as const;

const listDICOMImportJobsOperation = () =>
  ({
    name: "ListDICOMImportJobs",
    method: "GET",
    path: "/listDICOMImportJobs/datastore/:datastoreId",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListDICOMImportJobsRequest.mapFields(
        FxStruct_pick(["datastoreId"]),
      ),
      query: Schemas_ListDICOMImportJobsRequest.mapFields(
        FxStruct_pick(["jobStatus", "nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListDICOMImportJobsRequest,
    output: Schemas_ListDICOMImportJobsResponseContent,
    errors: [
      medicalImagingErrorAccessDeniedException,
      medicalImagingErrorConflictException,
      medicalImagingErrorInternalServerException,
      medicalImagingErrorResourceNotFoundException,
      medicalImagingErrorThrottlingException,
      medicalImagingErrorValidationException,
    ],
  }) as const;

const listDatastoresOperation = () =>
  ({
    name: "ListDatastores",
    method: "GET",
    path: "/datastore",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListDatastoresRequest.mapFields(
        FxStruct_pick(["datastoreStatus", "nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListDatastoresRequest,
    output: Schemas_ListDatastoresResponseContent,
    errors: [
      medicalImagingErrorAccessDeniedException,
      medicalImagingErrorInternalServerException,
      medicalImagingErrorThrottlingException,
      medicalImagingErrorValidationException,
    ],
  }) as const;

const listImageSetVersionsOperation = () =>
  ({
    hostPrefix: "runtime-",
    name: "ListImageSetVersions",
    method: "POST",
    path: "/datastore/:datastoreId/imageSet/:imageSetId/listImageSetVersions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListImageSetVersionsRequest.mapFields(
        FxStruct_pick(["imageSetId", "datastoreId"]),
      ),
      query: Schemas_ListImageSetVersionsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListImageSetVersionsRequest,
    output: Schemas_ListImageSetVersionsResponseContent,
    errors: [
      medicalImagingErrorAccessDeniedException,
      medicalImagingErrorConflictException,
      medicalImagingErrorInternalServerException,
      medicalImagingErrorResourceNotFoundException,
      medicalImagingErrorThrottlingException,
      medicalImagingErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      medicalImagingErrorAccessDeniedException,
      medicalImagingErrorInternalServerException,
      medicalImagingErrorResourceNotFoundException,
      medicalImagingErrorThrottlingException,
      medicalImagingErrorValidationException,
    ],
  }) as const;

const searchImageSetsOperation = () =>
  ({
    hostPrefix: "runtime-",
    name: "SearchImageSets",
    method: "POST",
    path: "/datastore/:datastoreId/searchImageSets",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_SearchImageSetsRequest.mapFields(
        FxStruct_pick(["datastoreId"]),
      ),
      query: Schemas_SearchImageSetsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
      payload: Schemas_SearchImageSetsRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_SearchImageSetsRequest.fields.searchCriteria,
          ),
          {
            encode: FxSchemaGetter_transform((value) => value.searchCriteria),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_SearchImageSetsRequest,
    output: Schemas_SearchImageSetsResponseContent,
    errors: [
      medicalImagingErrorAccessDeniedException,
      medicalImagingErrorConflictException,
      medicalImagingErrorInternalServerException,
      medicalImagingErrorResourceNotFoundException,
      medicalImagingErrorThrottlingException,
      medicalImagingErrorValidationException,
    ],
  }) as const;

const startDICOMImportJobOperation = () =>
  ({
    name: "StartDICOMImportJob",
    method: "POST",
    path: "/startDICOMImportJob/datastore/:datastoreId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartDICOMImportJobRequest.mapFields(
        FxStruct_pick(["datastoreId"]),
      ),
      payload: Schemas_StartDICOMImportJobRequest.mapFields(
        FxStruct_pick([
          "jobName",
          "inputS3Uri",
          "clientToken",
          "importConfiguration",
          "outputS3Uri",
          "inputOwnerAccountId",
          "dataAccessRoleArn",
        ]),
      ),
    },
    input: Schemas_StartDICOMImportJobRequest,
    output: Schemas_StartDICOMImportJobResponseContent,
    errors: [
      medicalImagingErrorAccessDeniedException,
      medicalImagingErrorConflictException,
      medicalImagingErrorInternalServerException,
      medicalImagingErrorResourceNotFoundException,
      medicalImagingErrorServiceQuotaExceededException,
      medicalImagingErrorThrottlingException,
      medicalImagingErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      medicalImagingErrorAccessDeniedException,
      medicalImagingErrorInternalServerException,
      medicalImagingErrorResourceNotFoundException,
      medicalImagingErrorThrottlingException,
      medicalImagingErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      medicalImagingErrorAccessDeniedException,
      medicalImagingErrorInternalServerException,
      medicalImagingErrorResourceNotFoundException,
      medicalImagingErrorThrottlingException,
      medicalImagingErrorValidationException,
    ],
  }) as const;

const updateImageSetMetadataOperation = () =>
  ({
    hostPrefix: "runtime-",
    name: "UpdateImageSetMetadata",
    method: "POST",
    path: "/datastore/:datastoreId/imageSet/:imageSetId/updateImageSetMetadata",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateImageSetMetadataRequest.mapFields(
        FxStruct_pick(["imageSetId", "datastoreId"]),
      ),
      query: Schemas_UpdateImageSetMetadataRequest.mapFields(
        FxStruct_pick(["includeStudyImageSets", "latestVersionId", "force"]),
      ).pipe(
        FxSchema_encodeKeys({
          latestVersionId: "latestVersion",
        }),
      ),
      payload: Schemas_UpdateImageSetMetadataRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_UpdateImageSetMetadataRequest.fields
              .updateImageSetMetadataUpdates,
          ),
          {
            encode: FxSchemaGetter_transform(
              (value) => value.updateImageSetMetadataUpdates,
            ),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_UpdateImageSetMetadataRequest,
    output: Schemas_UpdateImageSetMetadataResponseContent,
    errors: [
      medicalImagingErrorAccessDeniedException,
      medicalImagingErrorConflictException,
      medicalImagingErrorInternalServerException,
      medicalImagingErrorResourceNotFoundException,
      medicalImagingErrorServiceQuotaExceededException,
      medicalImagingErrorThrottlingException,
      medicalImagingErrorValidationException,
    ],
  }) as const;

/** Copy an image set. */
export const makeCopyImageSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(medicalImagingService)(copyImageSetOperation()),
  );

/** Create a data store. */
export const makeCreateDatastore = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(medicalImagingService)(createDatastoreOperation()),
  );

/** Delete a data store. */
export const makeDeleteDatastore = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(medicalImagingService)(deleteDatastoreOperation()),
  );

/** Delete an image set. */
export const makeDeleteImageSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(medicalImagingService)(deleteImageSetOperation()),
  );

/** Get the import job properties to learn more about the job or job progress. */
export const makeGetDICOMImportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(medicalImagingService)(getDICOMImportJobOperation()),
  );

/** Get data store properties. */
export const makeGetDatastore = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(medicalImagingService)(getDatastoreOperation()),
  );

/** Get an image frame (pixel data) for an image set. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
export const makeGetImageFrame = () =>
  FxEffect_map(AwsClient, (aws) =>
    FxFunction_flow(
      aws.bindStreamingOperation(medicalImagingService)(
        getImageFrameOperation(),
      ),
      FxEffect_map((response) =>
        FxStruct_assign(response.headers, { imageFrameBlob: response.body }),
      ),
    ),
  );

/** Get image set properties. */
export const makeGetImageSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(medicalImagingService)(getImageSetOperation()),
  );

/** Get metadata attributes for an image set. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
export const makeGetImageSetMetadata = () =>
  FxEffect_map(AwsClient, (aws) =>
    FxFunction_flow(
      aws.bindStreamingOperation(medicalImagingService)(
        getImageSetMetadataOperation(),
      ),
      FxEffect_map((response) =>
        FxStruct_assign(response.headers, {
          imageSetMetadataBlob: response.body,
        }),
      ),
    ),
  );

/** List import jobs created for a specific data store. This call returns one page. Use listDICOMImportJobsPages to read subsequent pages. */
export const makeListDICOMImportJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(medicalImagingService)(listDICOMImportJobsOperation()),
  );

/** List data stores. This call returns one page. Use listDatastoresPages to read subsequent pages. */
export const makeListDatastores = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(medicalImagingService)(listDatastoresOperation()),
  );

/** List image set versions. This call returns one page. Use listImageSetVersionsPages to read subsequent pages. */
export const makeListImageSetVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(medicalImagingService)(listImageSetVersionsOperation()),
  );

/** Lists all tags associated with a medical imaging resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(medicalImagingService)(listTagsForResourceOperation()),
  );

/** Search image sets based on defined input attributes. This call returns one page. Use searchImageSetsPages to read subsequent pages. */
export const makeSearchImageSets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(medicalImagingService)(searchImageSetsOperation()),
  );

/** Start importing bulk data into an ACTIVE data store. The import job imports DICOM P10 files or enhances existing DICOM files with JSON metadata. The importConfiguration parameter specifies the import type. The data is found in the S3 prefix specified by the inputS3Uri parameter. The import job stores processing results in the file specified by the outputS3Uri parameter. */
export const makeStartDICOMImportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(medicalImagingService)(startDICOMImportJobOperation()),
  );

/** Adds a user-specifed key and value tag to a medical imaging resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(medicalImagingService)(tagResourceOperation()),
  );

/** Removes tags from a medical imaging resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(medicalImagingService)(untagResourceOperation()),
  );

/** Update image set metadata attributes. */
export const makeUpdateImageSetMetadata = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(medicalImagingService)(updateImageSetMetadataOperation()),
  );

/** The makeMedicalImagingClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeMedicalImagingClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(medicalImagingService);
    const bindStreamingOperation = aws.bindStreamingOperation(
      medicalImagingService,
    );
    const bindOperationPages = aws.bindOperationPages(medicalImagingService);
    const listDICOMImportJobsOperationDefinition =
      listDICOMImportJobsOperation();
    const listDatastoresOperationDefinition = listDatastoresOperation();
    const listImageSetVersionsOperationDefinition =
      listImageSetVersionsOperation();
    const searchImageSetsOperationDefinition = searchImageSetsOperation();
    return {
      /** Copy an image set. */
      copyImageSet: bindOperation(copyImageSetOperation()),
      /** Create a data store. */
      createDatastore: bindOperation(createDatastoreOperation()),
      /** Delete a data store. */
      deleteDatastore: bindOperation(deleteDatastoreOperation()),
      /** Delete an image set. */
      deleteImageSet: bindOperation(deleteImageSetOperation()),
      /** Get the import job properties to learn more about the job or job progress. */
      getDICOMImportJob: bindOperation(getDICOMImportJobOperation()),
      /** Get data store properties. */
      getDatastore: bindOperation(getDatastoreOperation()),
      /** Get an image frame (pixel data) for an image set. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
      getImageFrame: FxFunction_flow(
        bindStreamingOperation(getImageFrameOperation()),
        FxEffect_map((response) =>
          FxStruct_assign(response.headers, { imageFrameBlob: response.body }),
        ),
      ),
      /** Get image set properties. */
      getImageSet: bindOperation(getImageSetOperation()),
      /** Get metadata attributes for an image set. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
      getImageSetMetadata: FxFunction_flow(
        bindStreamingOperation(getImageSetMetadataOperation()),
        FxEffect_map((response) =>
          FxStruct_assign(response.headers, {
            imageSetMetadataBlob: response.body,
          }),
        ),
      ),
      /** List import jobs created for a specific data store. This call returns one page. Use listDICOMImportJobsPages to read subsequent pages. */
      listDICOMImportJobs: bindOperation(
        listDICOMImportJobsOperationDefinition,
      ),
      /** List data stores. This call returns one page. Use listDatastoresPages to read subsequent pages. */
      listDatastores: bindOperation(listDatastoresOperationDefinition),
      /** List image set versions. This call returns one page. Use listImageSetVersionsPages to read subsequent pages. */
      listImageSetVersions: bindOperation(
        listImageSetVersionsOperationDefinition,
      ),
      /** Lists all tags associated with a medical imaging resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Search image sets based on defined input attributes. This call returns one page. Use searchImageSetsPages to read subsequent pages. */
      searchImageSets: bindOperation(searchImageSetsOperationDefinition),
      /** Start importing bulk data into an ACTIVE data store. The import job imports DICOM P10 files or enhances existing DICOM files with JSON metadata. The importConfiguration parameter specifies the import type. The data is found in the S3 prefix specified by the inputS3Uri parameter. The import job stores processing results in the file specified by the outputS3Uri parameter. */
      startDICOMImportJob: bindOperation(startDICOMImportJobOperation()),
      /** Adds a user-specifed key and value tag to a medical imaging resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes tags from a medical imaging resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Update image set metadata attributes. */
      updateImageSetMetadata: bindOperation(updateImageSetMetadataOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDICOMImportJobsPages: bindOperationPages(
        listDICOMImportJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDatastoresPages: bindOperationPages(
        listDatastoresOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listImageSetVersionsPages: bindOperationPages(
        listImageSetVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      searchImageSetsPages: bindOperationPages(
        searchImageSetsOperationDefinition,
      ),
    };
  },
);
