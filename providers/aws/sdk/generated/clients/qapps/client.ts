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
  AssociateLibraryItemReviewInput as Schemas_AssociateLibraryItemReviewInput,
  AssociateQAppWithUserInput as Schemas_AssociateQAppWithUserInput,
  BatchCreateCategoryInput as Schemas_BatchCreateCategoryInput,
  BatchDeleteCategoryInput as Schemas_BatchDeleteCategoryInput,
  BatchUpdateCategoryInput as Schemas_BatchUpdateCategoryInput,
  ConflictException as Schemas_ConflictException,
  ContentTooLargeException as Schemas_ContentTooLargeException,
  CreateLibraryItemInput as Schemas_CreateLibraryItemInput,
  CreateLibraryItemResponseContent as Schemas_CreateLibraryItemResponseContent,
  CreatePresignedUrlInput as Schemas_CreatePresignedUrlInput,
  CreatePresignedUrlResponseContent as Schemas_CreatePresignedUrlResponseContent,
  CreateQAppInput as Schemas_CreateQAppInput,
  CreateQAppResponseContent as Schemas_CreateQAppResponseContent,
  DeleteLibraryItemInput as Schemas_DeleteLibraryItemInput,
  DeleteQAppInput as Schemas_DeleteQAppInput,
  DescribeQAppPermissionsInput as Schemas_DescribeQAppPermissionsInput,
  DescribeQAppPermissionsResponseContent as Schemas_DescribeQAppPermissionsResponseContent,
  DisassociateLibraryItemReviewInput as Schemas_DisassociateLibraryItemReviewInput,
  DisassociateQAppFromUserInput as Schemas_DisassociateQAppFromUserInput,
  ExportQAppSessionDataInput as Schemas_ExportQAppSessionDataInput,
  ExportQAppSessionDataResponseContent as Schemas_ExportQAppSessionDataResponseContent,
  GetLibraryItemInput as Schemas_GetLibraryItemInput,
  GetLibraryItemResponseContent as Schemas_GetLibraryItemResponseContent,
  GetQAppInput as Schemas_GetQAppInput,
  GetQAppResponseContent as Schemas_GetQAppResponseContent,
  GetQAppSessionInput as Schemas_GetQAppSessionInput,
  GetQAppSessionMetadataInput as Schemas_GetQAppSessionMetadataInput,
  GetQAppSessionMetadataResponseContent as Schemas_GetQAppSessionMetadataResponseContent,
  GetQAppSessionResponseContent as Schemas_GetQAppSessionResponseContent,
  ImportDocumentInput as Schemas_ImportDocumentInput,
  ImportDocumentResponseContent as Schemas_ImportDocumentResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListCategoriesInput as Schemas_ListCategoriesInput,
  ListCategoriesResponseContent as Schemas_ListCategoriesResponseContent,
  ListLibraryItemsInput as Schemas_ListLibraryItemsInput,
  ListLibraryItemsResponseContent as Schemas_ListLibraryItemsResponseContent,
  ListQAppSessionDataInput as Schemas_ListQAppSessionDataInput,
  ListQAppSessionDataResponseContent as Schemas_ListQAppSessionDataResponseContent,
  ListQAppsInput as Schemas_ListQAppsInput,
  ListQAppsResponseContent as Schemas_ListQAppsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  PredictQAppInput as Schemas_PredictQAppInput,
  PredictQAppResponseContent as Schemas_PredictQAppResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartQAppSessionInput as Schemas_StartQAppSessionInput,
  StartQAppSessionResponseContent as Schemas_StartQAppSessionResponseContent,
  StopQAppSessionInput as Schemas_StopQAppSessionInput,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UnauthorizedException as Schemas_UnauthorizedException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateLibraryItemInput as Schemas_UpdateLibraryItemInput,
  UpdateLibraryItemMetadataInput as Schemas_UpdateLibraryItemMetadataInput,
  UpdateLibraryItemResponseContent as Schemas_UpdateLibraryItemResponseContent,
  UpdateQAppInput as Schemas_UpdateQAppInput,
  UpdateQAppPermissionsInput as Schemas_UpdateQAppPermissionsInput,
  UpdateQAppPermissionsResponseContent as Schemas_UpdateQAppPermissionsResponseContent,
  UpdateQAppResponseContent as Schemas_UpdateQAppResponseContent,
  UpdateQAppSessionInput as Schemas_UpdateQAppSessionInput,
  UpdateQAppSessionMetadataInput as Schemas_UpdateQAppSessionMetadataInput,
  UpdateQAppSessionMetadataResponseContent as Schemas_UpdateQAppSessionMetadataResponseContent,
  UpdateQAppSessionResponseContent as Schemas_UpdateQAppSessionResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const qAppsService: AwsServiceDefinition = {
  service: "com.amazonaws.qapps#QAppsService",
  version: "2023-11-27",
  protocol: "restJson1",
  signingName: "qapps",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://data.qapps.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://data.qapps.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://data.qapps.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://data.qapps.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://data.qapps.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://data.qapps.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://data.qapps-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://data.qapps-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://data.qapps-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://data.qapps-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://data.qapps-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://data.qapps-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://data.qapps.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://data.qapps.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://data.qapps.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://data.qapps.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://data.qapps.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://data.qapps.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://data.qapps-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://data.qapps-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://data.qapps-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://data.qapps-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://data.qapps-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://data.qapps-fips.{region}.api.amazonwebservices.eu",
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

const qAppsErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const qAppsErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const qAppsErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const qAppsErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const qAppsErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const qAppsErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_ThrottlingException,
};

const qAppsErrorUnauthorizedException = {
  name: "UnauthorizedException",
  retryable: null,
  schema: Schemas_UnauthorizedException,
};

const qAppsErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const qAppsErrorContentTooLargeException = {
  name: "ContentTooLargeException",
  retryable: null,
  schema: Schemas_ContentTooLargeException,
};

const associateLibraryItemReviewOperation = () =>
  ({
    name: "AssociateLibraryItemReview",
    method: "POST",
    path: "/catalog.associateItemRating",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_AssociateLibraryItemReviewInput.mapFields(
        FxStruct_pick(["instanceId"]),
      ).pipe(
        FxSchema_encodeKeys({
          instanceId: "instance-id",
        }),
      ),
      payload: Schemas_AssociateLibraryItemReviewInput.mapFields(
        FxStruct_pick(["libraryItemId"]),
      ),
    },
    input: Schemas_AssociateLibraryItemReviewInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      qAppsErrorAccessDeniedException,
      qAppsErrorConflictException,
      qAppsErrorInternalServerException,
      qAppsErrorResourceNotFoundException,
      qAppsErrorServiceQuotaExceededException,
      qAppsErrorThrottlingException,
      qAppsErrorUnauthorizedException,
      qAppsErrorValidationException,
    ],
  }) as const;

const associateQAppWithUserOperation = () =>
  ({
    name: "AssociateQAppWithUser",
    method: "POST",
    path: "/apps.install",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_AssociateQAppWithUserInput.mapFields(
        FxStruct_pick(["instanceId"]),
      ).pipe(
        FxSchema_encodeKeys({
          instanceId: "instance-id",
        }),
      ),
      payload: Schemas_AssociateQAppWithUserInput.mapFields(
        FxStruct_pick(["appId"]),
      ),
    },
    input: Schemas_AssociateQAppWithUserInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      qAppsErrorAccessDeniedException,
      qAppsErrorInternalServerException,
      qAppsErrorResourceNotFoundException,
      qAppsErrorServiceQuotaExceededException,
      qAppsErrorThrottlingException,
      qAppsErrorUnauthorizedException,
      qAppsErrorValidationException,
    ],
  }) as const;

const batchCreateCategoryOperation = () =>
  ({
    name: "BatchCreateCategory",
    method: "POST",
    path: "/catalog.createCategories",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_BatchCreateCategoryInput.mapFields(
        FxStruct_pick(["instanceId"]),
      ).pipe(
        FxSchema_encodeKeys({
          instanceId: "instance-id",
        }),
      ),
      payload: Schemas_BatchCreateCategoryInput.mapFields(
        FxStruct_pick(["categories"]),
      ),
    },
    input: Schemas_BatchCreateCategoryInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      qAppsErrorAccessDeniedException,
      qAppsErrorConflictException,
      qAppsErrorInternalServerException,
      qAppsErrorResourceNotFoundException,
      qAppsErrorThrottlingException,
      qAppsErrorUnauthorizedException,
      qAppsErrorValidationException,
    ],
  }) as const;

const batchDeleteCategoryOperation = () =>
  ({
    name: "BatchDeleteCategory",
    method: "POST",
    path: "/catalog.deleteCategories",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_BatchDeleteCategoryInput.mapFields(
        FxStruct_pick(["instanceId"]),
      ).pipe(
        FxSchema_encodeKeys({
          instanceId: "instance-id",
        }),
      ),
      payload: Schemas_BatchDeleteCategoryInput.mapFields(
        FxStruct_pick(["categories"]),
      ),
    },
    input: Schemas_BatchDeleteCategoryInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      qAppsErrorAccessDeniedException,
      qAppsErrorConflictException,
      qAppsErrorInternalServerException,
      qAppsErrorResourceNotFoundException,
      qAppsErrorThrottlingException,
      qAppsErrorUnauthorizedException,
      qAppsErrorValidationException,
    ],
  }) as const;

const batchUpdateCategoryOperation = () =>
  ({
    name: "BatchUpdateCategory",
    method: "POST",
    path: "/catalog.updateCategories",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_BatchUpdateCategoryInput.mapFields(
        FxStruct_pick(["instanceId"]),
      ).pipe(
        FxSchema_encodeKeys({
          instanceId: "instance-id",
        }),
      ),
      payload: Schemas_BatchUpdateCategoryInput.mapFields(
        FxStruct_pick(["categories"]),
      ),
    },
    input: Schemas_BatchUpdateCategoryInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      qAppsErrorAccessDeniedException,
      qAppsErrorConflictException,
      qAppsErrorInternalServerException,
      qAppsErrorResourceNotFoundException,
      qAppsErrorThrottlingException,
      qAppsErrorUnauthorizedException,
      qAppsErrorValidationException,
    ],
  }) as const;

const createLibraryItemOperation = () =>
  ({
    name: "CreateLibraryItem",
    method: "POST",
    path: "/catalog.createItem",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_CreateLibraryItemInput.mapFields(
        FxStruct_pick(["instanceId"]),
      ).pipe(
        FxSchema_encodeKeys({
          instanceId: "instance-id",
        }),
      ),
      payload: Schemas_CreateLibraryItemInput.mapFields(
        FxStruct_pick(["appVersion", "appId", "categories"]),
      ),
    },
    input: Schemas_CreateLibraryItemInput,
    output: Schemas_CreateLibraryItemResponseContent,
    errors: [
      qAppsErrorAccessDeniedException,
      qAppsErrorInternalServerException,
      qAppsErrorResourceNotFoundException,
      qAppsErrorServiceQuotaExceededException,
      qAppsErrorThrottlingException,
      qAppsErrorUnauthorizedException,
      qAppsErrorValidationException,
    ],
  }) as const;

const createPresignedUrlOperation = () =>
  ({
    name: "CreatePresignedUrl",
    method: "POST",
    path: "/apps.createPresignedUrl",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_CreatePresignedUrlInput.mapFields(
        FxStruct_pick(["instanceId"]),
      ).pipe(
        FxSchema_encodeKeys({
          instanceId: "instance-id",
        }),
      ),
      payload: Schemas_CreatePresignedUrlInput.mapFields(
        FxStruct_pick([
          "fileName",
          "cardId",
          "appId",
          "scope",
          "fileContentsSha256",
          "sessionId",
        ]),
      ),
    },
    input: Schemas_CreatePresignedUrlInput,
    output: Schemas_CreatePresignedUrlResponseContent,
    errors: [
      qAppsErrorAccessDeniedException,
      qAppsErrorInternalServerException,
      qAppsErrorThrottlingException,
      qAppsErrorUnauthorizedException,
      qAppsErrorValidationException,
    ],
  }) as const;

const createQAppOperation = () =>
  ({
    name: "CreateQApp",
    method: "POST",
    path: "/apps.create",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_CreateQAppInput.mapFields(
        FxStruct_pick(["instanceId"]),
      ).pipe(
        FxSchema_encodeKeys({
          instanceId: "instance-id",
        }),
      ),
      payload: Schemas_CreateQAppInput.mapFields(
        FxStruct_pick(["appDefinition", "description", "title", "tags"]),
      ),
    },
    input: Schemas_CreateQAppInput,
    output: Schemas_CreateQAppResponseContent,
    errors: [
      qAppsErrorAccessDeniedException,
      qAppsErrorConflictException,
      qAppsErrorContentTooLargeException,
      qAppsErrorInternalServerException,
      qAppsErrorServiceQuotaExceededException,
      qAppsErrorThrottlingException,
      qAppsErrorUnauthorizedException,
      qAppsErrorValidationException,
    ],
  }) as const;

const deleteLibraryItemOperation = () =>
  ({
    name: "DeleteLibraryItem",
    method: "POST",
    path: "/catalog.deleteItem",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_DeleteLibraryItemInput.mapFields(
        FxStruct_pick(["instanceId"]),
      ).pipe(
        FxSchema_encodeKeys({
          instanceId: "instance-id",
        }),
      ),
      payload: Schemas_DeleteLibraryItemInput.mapFields(
        FxStruct_pick(["libraryItemId"]),
      ),
    },
    input: Schemas_DeleteLibraryItemInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      qAppsErrorAccessDeniedException,
      qAppsErrorInternalServerException,
      qAppsErrorResourceNotFoundException,
      qAppsErrorServiceQuotaExceededException,
      qAppsErrorThrottlingException,
      qAppsErrorUnauthorizedException,
      qAppsErrorValidationException,
    ],
  }) as const;

const deleteQAppOperation = () =>
  ({
    name: "DeleteQApp",
    method: "POST",
    path: "/apps.delete",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_DeleteQAppInput.mapFields(
        FxStruct_pick(["instanceId"]),
      ).pipe(
        FxSchema_encodeKeys({
          instanceId: "instance-id",
        }),
      ),
      payload: Schemas_DeleteQAppInput.mapFields(FxStruct_pick(["appId"])),
    },
    input: Schemas_DeleteQAppInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      qAppsErrorAccessDeniedException,
      qAppsErrorInternalServerException,
      qAppsErrorResourceNotFoundException,
      qAppsErrorThrottlingException,
      qAppsErrorUnauthorizedException,
      qAppsErrorValidationException,
    ],
  }) as const;

const describeQAppPermissionsOperation = () =>
  ({
    name: "DescribeQAppPermissions",
    method: "GET",
    path: "/apps.describeQAppPermissions",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_DescribeQAppPermissionsInput.mapFields(
        FxStruct_pick(["appId"]),
      ),
      headers: Schemas_DescribeQAppPermissionsInput.mapFields(
        FxStruct_pick(["instanceId"]),
      ).pipe(
        FxSchema_encodeKeys({
          instanceId: "instance-id",
        }),
      ),
    },
    input: Schemas_DescribeQAppPermissionsInput,
    output: Schemas_DescribeQAppPermissionsResponseContent,
    errors: [
      qAppsErrorAccessDeniedException,
      qAppsErrorInternalServerException,
      qAppsErrorResourceNotFoundException,
      qAppsErrorThrottlingException,
      qAppsErrorUnauthorizedException,
      qAppsErrorValidationException,
    ],
  }) as const;

const disassociateLibraryItemReviewOperation = () =>
  ({
    name: "DisassociateLibraryItemReview",
    method: "POST",
    path: "/catalog.disassociateItemRating",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_DisassociateLibraryItemReviewInput.mapFields(
        FxStruct_pick(["instanceId"]),
      ).pipe(
        FxSchema_encodeKeys({
          instanceId: "instance-id",
        }),
      ),
      payload: Schemas_DisassociateLibraryItemReviewInput.mapFields(
        FxStruct_pick(["libraryItemId"]),
      ),
    },
    input: Schemas_DisassociateLibraryItemReviewInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      qAppsErrorAccessDeniedException,
      qAppsErrorConflictException,
      qAppsErrorInternalServerException,
      qAppsErrorResourceNotFoundException,
      qAppsErrorServiceQuotaExceededException,
      qAppsErrorThrottlingException,
      qAppsErrorUnauthorizedException,
      qAppsErrorValidationException,
    ],
  }) as const;

const disassociateQAppFromUserOperation = () =>
  ({
    name: "DisassociateQAppFromUser",
    method: "POST",
    path: "/apps.uninstall",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_DisassociateQAppFromUserInput.mapFields(
        FxStruct_pick(["instanceId"]),
      ).pipe(
        FxSchema_encodeKeys({
          instanceId: "instance-id",
        }),
      ),
      payload: Schemas_DisassociateQAppFromUserInput.mapFields(
        FxStruct_pick(["appId"]),
      ),
    },
    input: Schemas_DisassociateQAppFromUserInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      qAppsErrorAccessDeniedException,
      qAppsErrorInternalServerException,
      qAppsErrorResourceNotFoundException,
      qAppsErrorThrottlingException,
      qAppsErrorUnauthorizedException,
      qAppsErrorValidationException,
    ],
  }) as const;

const exportQAppSessionDataOperation = () =>
  ({
    name: "ExportQAppSessionData",
    method: "POST",
    path: "/runtime.exportQAppSessionData",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_ExportQAppSessionDataInput.mapFields(
        FxStruct_pick(["instanceId"]),
      ).pipe(
        FxSchema_encodeKeys({
          instanceId: "instance-id",
        }),
      ),
      payload: Schemas_ExportQAppSessionDataInput.mapFields(
        FxStruct_pick(["sessionId"]),
      ),
    },
    input: Schemas_ExportQAppSessionDataInput,
    output: Schemas_ExportQAppSessionDataResponseContent,
    errors: [
      qAppsErrorAccessDeniedException,
      qAppsErrorConflictException,
      qAppsErrorInternalServerException,
      qAppsErrorResourceNotFoundException,
      qAppsErrorServiceQuotaExceededException,
      qAppsErrorThrottlingException,
      qAppsErrorUnauthorizedException,
      qAppsErrorValidationException,
    ],
  }) as const;

const getLibraryItemOperation = () =>
  ({
    name: "GetLibraryItem",
    method: "GET",
    path: "/catalog.getItem",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetLibraryItemInput.mapFields(
        FxStruct_pick(["libraryItemId", "appId"]),
      ),
      headers: Schemas_GetLibraryItemInput.mapFields(
        FxStruct_pick(["instanceId"]),
      ).pipe(
        FxSchema_encodeKeys({
          instanceId: "instance-id",
        }),
      ),
    },
    input: Schemas_GetLibraryItemInput,
    output: Schemas_GetLibraryItemResponseContent,
    errors: [
      qAppsErrorAccessDeniedException,
      qAppsErrorInternalServerException,
      qAppsErrorResourceNotFoundException,
      qAppsErrorThrottlingException,
      qAppsErrorUnauthorizedException,
      qAppsErrorValidationException,
    ],
  }) as const;

const getQAppOperation = () =>
  ({
    name: "GetQApp",
    method: "GET",
    path: "/apps.get",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetQAppInput.mapFields(
        FxStruct_pick(["appVersion", "appId"]),
      ),
      headers: Schemas_GetQAppInput.mapFields(
        FxStruct_pick(["instanceId"]),
      ).pipe(
        FxSchema_encodeKeys({
          instanceId: "instance-id",
        }),
      ),
    },
    input: Schemas_GetQAppInput,
    output: Schemas_GetQAppResponseContent,
    errors: [
      qAppsErrorAccessDeniedException,
      qAppsErrorInternalServerException,
      qAppsErrorResourceNotFoundException,
      qAppsErrorThrottlingException,
      qAppsErrorUnauthorizedException,
      qAppsErrorValidationException,
    ],
  }) as const;

const getQAppSessionOperation = () =>
  ({
    name: "GetQAppSession",
    method: "GET",
    path: "/runtime.getQAppSession",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetQAppSessionInput.mapFields(
        FxStruct_pick(["sessionId"]),
      ),
      headers: Schemas_GetQAppSessionInput.mapFields(
        FxStruct_pick(["instanceId"]),
      ).pipe(
        FxSchema_encodeKeys({
          instanceId: "instance-id",
        }),
      ),
    },
    input: Schemas_GetQAppSessionInput,
    output: Schemas_GetQAppSessionResponseContent,
    errors: [
      qAppsErrorAccessDeniedException,
      qAppsErrorInternalServerException,
      qAppsErrorResourceNotFoundException,
      qAppsErrorServiceQuotaExceededException,
      qAppsErrorThrottlingException,
      qAppsErrorUnauthorizedException,
      qAppsErrorValidationException,
    ],
  }) as const;

const getQAppSessionMetadataOperation = () =>
  ({
    name: "GetQAppSessionMetadata",
    method: "GET",
    path: "/runtime.getQAppSessionMetadata",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetQAppSessionMetadataInput.mapFields(
        FxStruct_pick(["sessionId"]),
      ),
      headers: Schemas_GetQAppSessionMetadataInput.mapFields(
        FxStruct_pick(["instanceId"]),
      ).pipe(
        FxSchema_encodeKeys({
          instanceId: "instance-id",
        }),
      ),
    },
    input: Schemas_GetQAppSessionMetadataInput,
    output: Schemas_GetQAppSessionMetadataResponseContent,
    errors: [
      qAppsErrorAccessDeniedException,
      qAppsErrorInternalServerException,
      qAppsErrorResourceNotFoundException,
      qAppsErrorServiceQuotaExceededException,
      qAppsErrorThrottlingException,
      qAppsErrorUnauthorizedException,
      qAppsErrorValidationException,
    ],
  }) as const;

const importDocumentOperation = () =>
  ({
    name: "ImportDocument",
    method: "POST",
    path: "/apps.importDocument",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_ImportDocumentInput.mapFields(
        FxStruct_pick(["instanceId"]),
      ).pipe(
        FxSchema_encodeKeys({
          instanceId: "instance-id",
        }),
      ),
      payload: Schemas_ImportDocumentInput.mapFields(
        FxStruct_pick([
          "fileName",
          "cardId",
          "appId",
          "scope",
          "sessionId",
          "fileContentsBase64",
        ]),
      ),
    },
    input: Schemas_ImportDocumentInput,
    output: Schemas_ImportDocumentResponseContent,
    errors: [
      qAppsErrorAccessDeniedException,
      qAppsErrorContentTooLargeException,
      qAppsErrorInternalServerException,
      qAppsErrorResourceNotFoundException,
      qAppsErrorServiceQuotaExceededException,
      qAppsErrorThrottlingException,
      qAppsErrorUnauthorizedException,
      qAppsErrorValidationException,
    ],
  }) as const;

const listCategoriesOperation = () =>
  ({
    name: "ListCategories",
    method: "GET",
    path: "/catalog.listCategories",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_ListCategoriesInput.mapFields(
        FxStruct_pick(["instanceId"]),
      ).pipe(
        FxSchema_encodeKeys({
          instanceId: "instance-id",
        }),
      ),
    },
    input: Schemas_ListCategoriesInput,
    output: Schemas_ListCategoriesResponseContent,
    errors: [
      qAppsErrorAccessDeniedException,
      qAppsErrorInternalServerException,
      qAppsErrorResourceNotFoundException,
      qAppsErrorThrottlingException,
      qAppsErrorUnauthorizedException,
      qAppsErrorValidationException,
    ],
  }) as const;

const listLibraryItemsOperation = () =>
  ({
    name: "ListLibraryItems",
    method: "GET",
    path: "/catalog.list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListLibraryItemsInput.mapFields(
        FxStruct_pick(["nextToken", "limit", "categoryId"]),
      ),
      headers: Schemas_ListLibraryItemsInput.mapFields(
        FxStruct_pick(["instanceId"]),
      ).pipe(
        FxSchema_encodeKeys({
          instanceId: "instance-id",
        }),
      ),
    },
    input: Schemas_ListLibraryItemsInput,
    output: Schemas_ListLibraryItemsResponseContent,
    errors: [
      qAppsErrorAccessDeniedException,
      qAppsErrorInternalServerException,
      qAppsErrorResourceNotFoundException,
      qAppsErrorThrottlingException,
      qAppsErrorUnauthorizedException,
      qAppsErrorValidationException,
    ],
  }) as const;

const listQAppSessionDataOperation = () =>
  ({
    name: "ListQAppSessionData",
    method: "GET",
    path: "/runtime.listQAppSessionData",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListQAppSessionDataInput.mapFields(
        FxStruct_pick(["sessionId"]),
      ),
      headers: Schemas_ListQAppSessionDataInput.mapFields(
        FxStruct_pick(["instanceId"]),
      ).pipe(
        FxSchema_encodeKeys({
          instanceId: "instance-id",
        }),
      ),
    },
    input: Schemas_ListQAppSessionDataInput,
    output: Schemas_ListQAppSessionDataResponseContent,
    errors: [
      qAppsErrorAccessDeniedException,
      qAppsErrorInternalServerException,
      qAppsErrorResourceNotFoundException,
      qAppsErrorServiceQuotaExceededException,
      qAppsErrorThrottlingException,
      qAppsErrorUnauthorizedException,
      qAppsErrorValidationException,
    ],
  }) as const;

const listQAppsOperation = () =>
  ({
    name: "ListQApps",
    method: "GET",
    path: "/apps.list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListQAppsInput.mapFields(
        FxStruct_pick(["nextToken", "limit"]),
      ),
      headers: Schemas_ListQAppsInput.mapFields(
        FxStruct_pick(["instanceId"]),
      ).pipe(
        FxSchema_encodeKeys({
          instanceId: "instance-id",
        }),
      ),
    },
    input: Schemas_ListQAppsInput,
    output: Schemas_ListQAppsResponseContent,
    errors: [
      qAppsErrorAccessDeniedException,
      qAppsErrorInternalServerException,
      qAppsErrorThrottlingException,
      qAppsErrorUnauthorizedException,
      qAppsErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags/:resourceARN",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["resourceARN"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      qAppsErrorAccessDeniedException,
      qAppsErrorInternalServerException,
      qAppsErrorResourceNotFoundException,
      qAppsErrorThrottlingException,
      qAppsErrorValidationException,
    ],
  }) as const;

const predictQAppOperation = () =>
  ({
    name: "PredictQApp",
    method: "POST",
    path: "/apps.predictQApp",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_PredictQAppInput.mapFields(
        FxStruct_pick(["instanceId"]),
      ).pipe(
        FxSchema_encodeKeys({
          instanceId: "instance-id",
        }),
      ),
      payload: Schemas_PredictQAppInput.mapFields(FxStruct_pick(["options"])),
    },
    input: Schemas_PredictQAppInput,
    output: Schemas_PredictQAppResponseContent,
    errors: [
      qAppsErrorAccessDeniedException,
      qAppsErrorInternalServerException,
      qAppsErrorThrottlingException,
      qAppsErrorUnauthorizedException,
      qAppsErrorValidationException,
    ],
  }) as const;

const startQAppSessionOperation = () =>
  ({
    name: "StartQAppSession",
    method: "POST",
    path: "/runtime.startQAppSession",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_StartQAppSessionInput.mapFields(
        FxStruct_pick(["instanceId"]),
      ).pipe(
        FxSchema_encodeKeys({
          instanceId: "instance-id",
        }),
      ),
      payload: Schemas_StartQAppSessionInput.mapFields(
        FxStruct_pick([
          "initialValues",
          "appVersion",
          "appId",
          "sessionId",
          "tags",
        ]),
      ),
    },
    input: Schemas_StartQAppSessionInput,
    output: Schemas_StartQAppSessionResponseContent,
    errors: [
      qAppsErrorAccessDeniedException,
      qAppsErrorInternalServerException,
      qAppsErrorResourceNotFoundException,
      qAppsErrorServiceQuotaExceededException,
      qAppsErrorThrottlingException,
      qAppsErrorUnauthorizedException,
      qAppsErrorValidationException,
    ],
  }) as const;

const stopQAppSessionOperation = () =>
  ({
    name: "StopQAppSession",
    method: "POST",
    path: "/runtime.deleteMiniAppRun",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_StopQAppSessionInput.mapFields(
        FxStruct_pick(["instanceId"]),
      ).pipe(
        FxSchema_encodeKeys({
          instanceId: "instance-id",
        }),
      ),
      payload: Schemas_StopQAppSessionInput.mapFields(
        FxStruct_pick(["sessionId"]),
      ),
    },
    input: Schemas_StopQAppSessionInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      qAppsErrorAccessDeniedException,
      qAppsErrorInternalServerException,
      qAppsErrorResourceNotFoundException,
      qAppsErrorServiceQuotaExceededException,
      qAppsErrorThrottlingException,
      qAppsErrorUnauthorizedException,
      qAppsErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:resourceARN",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["resourceARN"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      qAppsErrorAccessDeniedException,
      qAppsErrorConflictException,
      qAppsErrorInternalServerException,
      qAppsErrorResourceNotFoundException,
      qAppsErrorThrottlingException,
      qAppsErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:resourceARN",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["resourceARN"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      qAppsErrorAccessDeniedException,
      qAppsErrorInternalServerException,
      qAppsErrorResourceNotFoundException,
      qAppsErrorThrottlingException,
      qAppsErrorValidationException,
    ],
  }) as const;

const updateLibraryItemOperation = () =>
  ({
    name: "UpdateLibraryItem",
    method: "POST",
    path: "/catalog.updateItem",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_UpdateLibraryItemInput.mapFields(
        FxStruct_pick(["instanceId"]),
      ).pipe(
        FxSchema_encodeKeys({
          instanceId: "instance-id",
        }),
      ),
      payload: Schemas_UpdateLibraryItemInput.mapFields(
        FxStruct_pick(["libraryItemId", "categories", "status"]),
      ),
    },
    input: Schemas_UpdateLibraryItemInput,
    output: Schemas_UpdateLibraryItemResponseContent,
    errors: [
      qAppsErrorAccessDeniedException,
      qAppsErrorConflictException,
      qAppsErrorInternalServerException,
      qAppsErrorResourceNotFoundException,
      qAppsErrorThrottlingException,
      qAppsErrorUnauthorizedException,
      qAppsErrorValidationException,
    ],
  }) as const;

const updateLibraryItemMetadataOperation = () =>
  ({
    name: "UpdateLibraryItemMetadata",
    method: "POST",
    path: "/catalog.updateItemMetadata",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_UpdateLibraryItemMetadataInput.mapFields(
        FxStruct_pick(["instanceId"]),
      ).pipe(
        FxSchema_encodeKeys({
          instanceId: "instance-id",
        }),
      ),
      payload: Schemas_UpdateLibraryItemMetadataInput.mapFields(
        FxStruct_pick(["isVerified", "libraryItemId"]),
      ),
    },
    input: Schemas_UpdateLibraryItemMetadataInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      qAppsErrorAccessDeniedException,
      qAppsErrorConflictException,
      qAppsErrorInternalServerException,
      qAppsErrorResourceNotFoundException,
      qAppsErrorThrottlingException,
      qAppsErrorUnauthorizedException,
      qAppsErrorValidationException,
    ],
  }) as const;

const updateQAppOperation = () =>
  ({
    name: "UpdateQApp",
    method: "POST",
    path: "/apps.update",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_UpdateQAppInput.mapFields(
        FxStruct_pick(["instanceId"]),
      ).pipe(
        FxSchema_encodeKeys({
          instanceId: "instance-id",
        }),
      ),
      payload: Schemas_UpdateQAppInput.mapFields(
        FxStruct_pick(["appDefinition", "appId", "description", "title"]),
      ),
    },
    input: Schemas_UpdateQAppInput,
    output: Schemas_UpdateQAppResponseContent,
    errors: [
      qAppsErrorAccessDeniedException,
      qAppsErrorContentTooLargeException,
      qAppsErrorInternalServerException,
      qAppsErrorResourceNotFoundException,
      qAppsErrorThrottlingException,
      qAppsErrorUnauthorizedException,
      qAppsErrorValidationException,
    ],
  }) as const;

const updateQAppPermissionsOperation = () =>
  ({
    name: "UpdateQAppPermissions",
    method: "POST",
    path: "/apps.updateQAppPermissions",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_UpdateQAppPermissionsInput.mapFields(
        FxStruct_pick(["instanceId"]),
      ).pipe(
        FxSchema_encodeKeys({
          instanceId: "instance-id",
        }),
      ),
      payload: Schemas_UpdateQAppPermissionsInput.mapFields(
        FxStruct_pick(["appId", "revokePermissions", "grantPermissions"]),
      ),
    },
    input: Schemas_UpdateQAppPermissionsInput,
    output: Schemas_UpdateQAppPermissionsResponseContent,
    errors: [
      qAppsErrorAccessDeniedException,
      qAppsErrorInternalServerException,
      qAppsErrorResourceNotFoundException,
      qAppsErrorThrottlingException,
      qAppsErrorUnauthorizedException,
      qAppsErrorValidationException,
    ],
  }) as const;

const updateQAppSessionOperation = () =>
  ({
    name: "UpdateQAppSession",
    method: "POST",
    path: "/runtime.updateQAppSession",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_UpdateQAppSessionInput.mapFields(
        FxStruct_pick(["instanceId"]),
      ).pipe(
        FxSchema_encodeKeys({
          instanceId: "instance-id",
        }),
      ),
      payload: Schemas_UpdateQAppSessionInput.mapFields(
        FxStruct_pick(["values", "sessionId"]),
      ),
    },
    input: Schemas_UpdateQAppSessionInput,
    output: Schemas_UpdateQAppSessionResponseContent,
    errors: [
      qAppsErrorAccessDeniedException,
      qAppsErrorInternalServerException,
      qAppsErrorResourceNotFoundException,
      qAppsErrorServiceQuotaExceededException,
      qAppsErrorThrottlingException,
      qAppsErrorUnauthorizedException,
      qAppsErrorValidationException,
    ],
  }) as const;

const updateQAppSessionMetadataOperation = () =>
  ({
    name: "UpdateQAppSessionMetadata",
    method: "POST",
    path: "/runtime.updateQAppSessionMetadata",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_UpdateQAppSessionMetadataInput.mapFields(
        FxStruct_pick(["instanceId"]),
      ).pipe(
        FxSchema_encodeKeys({
          instanceId: "instance-id",
        }),
      ),
      payload: Schemas_UpdateQAppSessionMetadataInput.mapFields(
        FxStruct_pick(["sessionName", "sharingConfiguration", "sessionId"]),
      ),
    },
    input: Schemas_UpdateQAppSessionMetadataInput,
    output: Schemas_UpdateQAppSessionMetadataResponseContent,
    errors: [
      qAppsErrorAccessDeniedException,
      qAppsErrorInternalServerException,
      qAppsErrorResourceNotFoundException,
      qAppsErrorServiceQuotaExceededException,
      qAppsErrorThrottlingException,
      qAppsErrorUnauthorizedException,
      qAppsErrorValidationException,
    ],
  }) as const;

/** Associates a rating or review for a library item with the user submitting the request. This increments the rating count for the specified library item. Success means AWS accepted the request. */
export const makeAssociateLibraryItemReview = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qAppsService)(associateLibraryItemReviewOperation()),
  );

/** This operation creates a link between the user's identity calling the operation and a specific Q App. This is useful to mark the Q App as a favorite for the user if the user doesn't own the Amazon Q App so they can still run it and see it in their inventory of Q Apps. Success means AWS accepted the request. */
export const makeAssociateQAppWithUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qAppsService)(associateQAppWithUserOperation()),
  );

/** Creates Categories for the Amazon Q Business application environment instance. Web experience users use Categories to tag and filter library items. For more information, see Custom labels for Amazon Q Apps. Success means AWS accepted the request. */
export const makeBatchCreateCategory = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qAppsService)(batchCreateCategoryOperation()),
  );

/** Deletes Categories for the Amazon Q Business application environment instance. Web experience users use Categories to tag and filter library items. For more information, see Custom labels for Amazon Q Apps. Success means AWS accepted the request. */
export const makeBatchDeleteCategory = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qAppsService)(batchDeleteCategoryOperation()),
  );

/** Updates Categories for the Amazon Q Business application environment instance. Web experience users use Categories to tag and filter library items. For more information, see Custom labels for Amazon Q Apps. Success means AWS accepted the request. */
export const makeBatchUpdateCategory = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qAppsService)(batchUpdateCategoryOperation()),
  );

/** Creates a new library item for an Amazon Q App, allowing it to be discovered and used by other allowed users. */
export const makeCreateLibraryItem = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qAppsService)(createLibraryItemOperation()),
  );

/** Creates a presigned URL for an S3 POST operation to upload a file. You can use this URL to set a default file for a FileUploadCard in a Q App definition or to provide a file for a single Q App run. The scope parameter determines how the file will be used, either at the app definition level or the app session level. */
export const makeCreatePresignedUrl = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qAppsService)(createPresignedUrlOperation()),
  );

/** Creates a new Amazon Q App based on the provided definition. The Q App definition specifies the cards and flow of the Q App. This operation also calculates the dependencies between the cards by inspecting the references in the prompts. */
export const makeCreateQApp = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qAppsService)(createQAppOperation()),
  );

/** Deletes a library item for an Amazon Q App, removing it from the library so it can no longer be discovered or used by other users. Success means AWS accepted the request. */
export const makeDeleteLibraryItem = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qAppsService)(deleteLibraryItemOperation()),
  );

/** Deletes an Amazon Q App owned by the user. If the Q App was previously published to the library, it is also removed from the library. Success means AWS accepted the request. */
export const makeDeleteQApp = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qAppsService)(deleteQAppOperation()),
  );

/** Describes read permissions for a Amazon Q App in Amazon Q Business application environment instance. */
export const makeDescribeQAppPermissions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qAppsService)(describeQAppPermissionsOperation()),
  );

/** Removes a rating or review previously submitted by the user for a library item. Success means AWS accepted the request. */
export const makeDisassociateLibraryItemReview = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qAppsService)(disassociateLibraryItemReviewOperation()),
  );

/** Disassociates a Q App from a user removing the user's access to run the Q App. Success means AWS accepted the request. */
export const makeDisassociateQAppFromUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qAppsService)(disassociateQAppFromUserOperation()),
  );

/** Exports the collected data of a Q App data collection session. */
export const makeExportQAppSessionData = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qAppsService)(exportQAppSessionDataOperation()),
  );

/** Retrieves details about a library item for an Amazon Q App, including its metadata, categories, ratings, and usage statistics. */
export const makeGetLibraryItem = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qAppsService)(getLibraryItemOperation()),
  );

/** Retrieves the full details of an Q App, including its definition specifying the cards and flow. */
export const makeGetQApp = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qAppsService)(getQAppOperation()),
  );

/** Retrieves the current state and results for an active session of an Amazon Q App. */
export const makeGetQAppSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qAppsService)(getQAppSessionOperation()),
  );

/** Retrieves the current configuration of a Q App session. */
export const makeGetQAppSessionMetadata = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qAppsService)(getQAppSessionMetadataOperation()),
  );

/** Uploads a file that can then be used either as a default in a FileUploadCard from Q App definition or as a file that is used inside a single Q App run. The purpose of the document is determined by a scope parameter that indicates whether it is at the app definition level or at the app session level. */
export const makeImportDocument = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qAppsService)(importDocumentOperation()),
  );

/** Lists the categories of a Amazon Q Business application environment instance. For more information, see Custom labels for Amazon Q Apps. */
export const makeListCategories = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qAppsService)(listCategoriesOperation()),
  );

/** Lists the library items for Amazon Q Apps that are published and available for users in your Amazon Web Services account. This call returns one page. Use listLibraryItemsPages to read subsequent pages. */
export const makeListLibraryItems = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qAppsService)(listLibraryItemsOperation()),
  );

/** Lists the collected data of a Q App data collection session. */
export const makeListQAppSessionData = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qAppsService)(listQAppSessionDataOperation()),
  );

/** Lists the Amazon Q Apps owned by or associated with the user either because they created it or because they used it from the library in the past. The user identity is extracted from the credentials used to invoke this operation.. This call returns one page. Use listQAppsPages to read subsequent pages. */
export const makeListQApps = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qAppsService)(listQAppsOperation()),
  );

/** Lists the tags associated with an Amazon Q Apps resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qAppsService)(listTagsForResourceOperation()),
  );

/** Generates an Amazon Q App definition based on either a conversation or a problem statement provided as input.The resulting app definition can be used to call CreateQApp. This API doesn't create Amazon Q Apps directly. */
export const makePredictQApp = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qAppsService)(predictQAppOperation()),
  );

/** Starts a new session for an Amazon Q App, allowing inputs to be provided and the app to be run. */
export const makeStartQAppSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qAppsService)(startQAppSessionOperation()),
  );

/** Stops an active session for an Amazon Q App.This deletes all data related to the session and makes it invalid for future uses. The results of the session will be persisted as part of the conversation. Success means AWS accepted the request. */
export const makeStopQAppSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qAppsService)(stopQAppSessionOperation()),
  );

/** Associates tags with an Amazon Q Apps resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qAppsService)(tagResourceOperation()),
  );

/** Disassociates tags from an Amazon Q Apps resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qAppsService)(untagResourceOperation()),
  );

/** Updates the library item for an Amazon Q App. */
export const makeUpdateLibraryItem = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qAppsService)(updateLibraryItemOperation()),
  );

/** Updates the verification status of a library item for an Amazon Q App. Success means AWS accepted the request. */
export const makeUpdateLibraryItemMetadata = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qAppsService)(updateLibraryItemMetadataOperation()),
  );

/** Updates an existing Amazon Q App, allowing modifications to its title, description, and definition. */
export const makeUpdateQApp = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qAppsService)(updateQAppOperation()),
  );

/** Updates read permissions for a Amazon Q App in Amazon Q Business application environment instance. */
export const makeUpdateQAppPermissions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qAppsService)(updateQAppPermissionsOperation()),
  );

/** Updates the session for a given Q App sessionId. This is only valid when at least one card of the session is in the WAITING state. Data for each WAITING card can be provided as input. If inputs are not provided, the call will be accepted but session will not move forward. Inputs for cards that are not in the WAITING status will be ignored. */
export const makeUpdateQAppSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qAppsService)(updateQAppSessionOperation()),
  );

/** Updates the configuration metadata of a session for a given Q App sessionId. */
export const makeUpdateQAppSessionMetadata = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(qAppsService)(updateQAppSessionMetadataOperation()),
  );

/** The makeQAppsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeQAppsClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(qAppsService);
    const bindOperationPages = aws.bindOperationPages(qAppsService);
    const listLibraryItemsOperationDefinition = listLibraryItemsOperation();
    const listQAppsOperationDefinition = listQAppsOperation();
    return {
      /** Associates a rating or review for a library item with the user submitting the request. This increments the rating count for the specified library item. Success means AWS accepted the request. */
      associateLibraryItemReview: bindOperation(
        associateLibraryItemReviewOperation(),
      ),
      /** This operation creates a link between the user's identity calling the operation and a specific Q App. This is useful to mark the Q App as a favorite for the user if the user doesn't own the Amazon Q App so they can still run it and see it in their inventory of Q Apps. Success means AWS accepted the request. */
      associateQAppWithUser: bindOperation(associateQAppWithUserOperation()),
      /** Creates Categories for the Amazon Q Business application environment instance. Web experience users use Categories to tag and filter library items. For more information, see Custom labels for Amazon Q Apps. Success means AWS accepted the request. */
      batchCreateCategory: bindOperation(batchCreateCategoryOperation()),
      /** Deletes Categories for the Amazon Q Business application environment instance. Web experience users use Categories to tag and filter library items. For more information, see Custom labels for Amazon Q Apps. Success means AWS accepted the request. */
      batchDeleteCategory: bindOperation(batchDeleteCategoryOperation()),
      /** Updates Categories for the Amazon Q Business application environment instance. Web experience users use Categories to tag and filter library items. For more information, see Custom labels for Amazon Q Apps. Success means AWS accepted the request. */
      batchUpdateCategory: bindOperation(batchUpdateCategoryOperation()),
      /** Creates a new library item for an Amazon Q App, allowing it to be discovered and used by other allowed users. */
      createLibraryItem: bindOperation(createLibraryItemOperation()),
      /** Creates a presigned URL for an S3 POST operation to upload a file. You can use this URL to set a default file for a FileUploadCard in a Q App definition or to provide a file for a single Q App run. The scope parameter determines how the file will be used, either at the app definition level or the app session level. */
      createPresignedUrl: bindOperation(createPresignedUrlOperation()),
      /** Creates a new Amazon Q App based on the provided definition. The Q App definition specifies the cards and flow of the Q App. This operation also calculates the dependencies between the cards by inspecting the references in the prompts. */
      createQApp: bindOperation(createQAppOperation()),
      /** Deletes a library item for an Amazon Q App, removing it from the library so it can no longer be discovered or used by other users. Success means AWS accepted the request. */
      deleteLibraryItem: bindOperation(deleteLibraryItemOperation()),
      /** Deletes an Amazon Q App owned by the user. If the Q App was previously published to the library, it is also removed from the library. Success means AWS accepted the request. */
      deleteQApp: bindOperation(deleteQAppOperation()),
      /** Describes read permissions for a Amazon Q App in Amazon Q Business application environment instance. */
      describeQAppPermissions: bindOperation(
        describeQAppPermissionsOperation(),
      ),
      /** Removes a rating or review previously submitted by the user for a library item. Success means AWS accepted the request. */
      disassociateLibraryItemReview: bindOperation(
        disassociateLibraryItemReviewOperation(),
      ),
      /** Disassociates a Q App from a user removing the user's access to run the Q App. Success means AWS accepted the request. */
      disassociateQAppFromUser: bindOperation(
        disassociateQAppFromUserOperation(),
      ),
      /** Exports the collected data of a Q App data collection session. */
      exportQAppSessionData: bindOperation(exportQAppSessionDataOperation()),
      /** Retrieves details about a library item for an Amazon Q App, including its metadata, categories, ratings, and usage statistics. */
      getLibraryItem: bindOperation(getLibraryItemOperation()),
      /** Retrieves the full details of an Q App, including its definition specifying the cards and flow. */
      getQApp: bindOperation(getQAppOperation()),
      /** Retrieves the current state and results for an active session of an Amazon Q App. */
      getQAppSession: bindOperation(getQAppSessionOperation()),
      /** Retrieves the current configuration of a Q App session. */
      getQAppSessionMetadata: bindOperation(getQAppSessionMetadataOperation()),
      /** Uploads a file that can then be used either as a default in a FileUploadCard from Q App definition or as a file that is used inside a single Q App run. The purpose of the document is determined by a scope parameter that indicates whether it is at the app definition level or at the app session level. */
      importDocument: bindOperation(importDocumentOperation()),
      /** Lists the categories of a Amazon Q Business application environment instance. For more information, see Custom labels for Amazon Q Apps. */
      listCategories: bindOperation(listCategoriesOperation()),
      /** Lists the library items for Amazon Q Apps that are published and available for users in your Amazon Web Services account. This call returns one page. Use listLibraryItemsPages to read subsequent pages. */
      listLibraryItems: bindOperation(listLibraryItemsOperationDefinition),
      /** Lists the collected data of a Q App data collection session. */
      listQAppSessionData: bindOperation(listQAppSessionDataOperation()),
      /** Lists the Amazon Q Apps owned by or associated with the user either because they created it or because they used it from the library in the past. The user identity is extracted from the credentials used to invoke this operation.. This call returns one page. Use listQAppsPages to read subsequent pages. */
      listQApps: bindOperation(listQAppsOperationDefinition),
      /** Lists the tags associated with an Amazon Q Apps resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Generates an Amazon Q App definition based on either a conversation or a problem statement provided as input.The resulting app definition can be used to call CreateQApp. This API doesn't create Amazon Q Apps directly. */
      predictQApp: bindOperation(predictQAppOperation()),
      /** Starts a new session for an Amazon Q App, allowing inputs to be provided and the app to be run. */
      startQAppSession: bindOperation(startQAppSessionOperation()),
      /** Stops an active session for an Amazon Q App.This deletes all data related to the session and makes it invalid for future uses. The results of the session will be persisted as part of the conversation. Success means AWS accepted the request. */
      stopQAppSession: bindOperation(stopQAppSessionOperation()),
      /** Associates tags with an Amazon Q Apps resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Disassociates tags from an Amazon Q Apps resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the library item for an Amazon Q App. */
      updateLibraryItem: bindOperation(updateLibraryItemOperation()),
      /** Updates the verification status of a library item for an Amazon Q App. Success means AWS accepted the request. */
      updateLibraryItemMetadata: bindOperation(
        updateLibraryItemMetadataOperation(),
      ),
      /** Updates an existing Amazon Q App, allowing modifications to its title, description, and definition. */
      updateQApp: bindOperation(updateQAppOperation()),
      /** Updates read permissions for a Amazon Q App in Amazon Q Business application environment instance. */
      updateQAppPermissions: bindOperation(updateQAppPermissionsOperation()),
      /** Updates the session for a given Q App sessionId. This is only valid when at least one card of the session is in the WAITING state. Data for each WAITING card can be provided as input. If inputs are not provided, the call will be accepted but session will not move forward. Inputs for cards that are not in the WAITING status will be ignored. */
      updateQAppSession: bindOperation(updateQAppSessionOperation()),
      /** Updates the configuration metadata of a session for a given Q App sessionId. */
      updateQAppSessionMetadata: bindOperation(
        updateQAppSessionMetadataOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listLibraryItemsPages: bindOperationPages(
        listLibraryItemsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listQAppsPages: bindOperationPages(listQAppsOperationDefinition),
    };
  },
);
