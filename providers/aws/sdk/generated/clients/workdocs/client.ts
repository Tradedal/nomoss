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
  AbortDocumentVersionUploadRequest as Schemas_AbortDocumentVersionUploadRequest,
  ActivateUserRequest as Schemas_ActivateUserRequest,
  ActivateUserResponseContent as Schemas_ActivateUserResponseContent,
  AddResourcePermissionsRequest as Schemas_AddResourcePermissionsRequest,
  AddResourcePermissionsResponseContent as Schemas_AddResourcePermissionsResponseContent,
  ConcurrentModificationException as Schemas_ConcurrentModificationException,
  ConflictingOperationException as Schemas_ConflictingOperationException,
  CreateCommentRequest as Schemas_CreateCommentRequest,
  CreateCommentResponseContent as Schemas_CreateCommentResponseContent,
  CreateCustomMetadataRequest as Schemas_CreateCustomMetadataRequest,
  CreateFolderRequest as Schemas_CreateFolderRequest,
  CreateFolderResponseContent as Schemas_CreateFolderResponseContent,
  CreateLabelsRequest as Schemas_CreateLabelsRequest,
  CreateNotificationSubscriptionRequest as Schemas_CreateNotificationSubscriptionRequest,
  CreateNotificationSubscriptionResponseContent as Schemas_CreateNotificationSubscriptionResponseContent,
  CreateUserRequest as Schemas_CreateUserRequest,
  CreateUserResponseContent as Schemas_CreateUserResponseContent,
  CustomMetadataLimitExceededException as Schemas_CustomMetadataLimitExceededException,
  DeactivateUserRequest as Schemas_DeactivateUserRequest,
  DeactivatingLastSystemUserException as Schemas_DeactivatingLastSystemUserException,
  DeleteCommentRequest as Schemas_DeleteCommentRequest,
  DeleteCustomMetadataRequest as Schemas_DeleteCustomMetadataRequest,
  DeleteDocumentRequest as Schemas_DeleteDocumentRequest,
  DeleteDocumentVersionRequest as Schemas_DeleteDocumentVersionRequest,
  DeleteFolderContentsRequest as Schemas_DeleteFolderContentsRequest,
  DeleteFolderRequest as Schemas_DeleteFolderRequest,
  DeleteLabelsRequest as Schemas_DeleteLabelsRequest,
  DeleteNotificationSubscriptionRequest as Schemas_DeleteNotificationSubscriptionRequest,
  DeleteUserRequest as Schemas_DeleteUserRequest,
  DescribeActivitiesRequest as Schemas_DescribeActivitiesRequest,
  DescribeActivitiesResponseContent as Schemas_DescribeActivitiesResponseContent,
  DescribeCommentsRequest as Schemas_DescribeCommentsRequest,
  DescribeCommentsResponseContent as Schemas_DescribeCommentsResponseContent,
  DescribeDocumentVersionsRequest as Schemas_DescribeDocumentVersionsRequest,
  DescribeDocumentVersionsResponseContent as Schemas_DescribeDocumentVersionsResponseContent,
  DescribeFolderContentsRequest as Schemas_DescribeFolderContentsRequest,
  DescribeFolderContentsResponseContent as Schemas_DescribeFolderContentsResponseContent,
  DescribeGroupsRequest as Schemas_DescribeGroupsRequest,
  DescribeGroupsResponseContent as Schemas_DescribeGroupsResponseContent,
  DescribeNotificationSubscriptionsRequest as Schemas_DescribeNotificationSubscriptionsRequest,
  DescribeNotificationSubscriptionsResponseContent as Schemas_DescribeNotificationSubscriptionsResponseContent,
  DescribeResourcePermissionsRequest as Schemas_DescribeResourcePermissionsRequest,
  DescribeResourcePermissionsResponseContent as Schemas_DescribeResourcePermissionsResponseContent,
  DescribeRootFoldersRequest as Schemas_DescribeRootFoldersRequest,
  DescribeRootFoldersResponseContent as Schemas_DescribeRootFoldersResponseContent,
  DescribeUsersRequest as Schemas_DescribeUsersRequest,
  DescribeUsersResponseContent as Schemas_DescribeUsersResponseContent,
  DocumentLockedForCommentsException as Schemas_DocumentLockedForCommentsException,
  DraftUploadOutOfSyncException as Schemas_DraftUploadOutOfSyncException,
  EntityAlreadyExistsException as Schemas_EntityAlreadyExistsException,
  EntityNotExistsException as Schemas_EntityNotExistsException,
  FailedDependencyException as Schemas_FailedDependencyException,
  GetCurrentUserRequest as Schemas_GetCurrentUserRequest,
  GetCurrentUserResponseContent as Schemas_GetCurrentUserResponseContent,
  GetDocumentPathRequest as Schemas_GetDocumentPathRequest,
  GetDocumentPathResponseContent as Schemas_GetDocumentPathResponseContent,
  GetDocumentRequest as Schemas_GetDocumentRequest,
  GetDocumentResponseContent as Schemas_GetDocumentResponseContent,
  GetDocumentVersionRequest as Schemas_GetDocumentVersionRequest,
  GetDocumentVersionResponseContent as Schemas_GetDocumentVersionResponseContent,
  GetFolderPathRequest as Schemas_GetFolderPathRequest,
  GetFolderPathResponseContent as Schemas_GetFolderPathResponseContent,
  GetFolderRequest as Schemas_GetFolderRequest,
  GetFolderResponseContent as Schemas_GetFolderResponseContent,
  GetResourcesRequest as Schemas_GetResourcesRequest,
  GetResourcesResponseContent as Schemas_GetResourcesResponseContent,
  IllegalUserStateException as Schemas_IllegalUserStateException,
  InitiateDocumentVersionUploadRequest as Schemas_InitiateDocumentVersionUploadRequest,
  InitiateDocumentVersionUploadResponseContent as Schemas_InitiateDocumentVersionUploadResponseContent,
  InvalidArgumentException as Schemas_InvalidArgumentException,
  InvalidCommentOperationException as Schemas_InvalidCommentOperationException,
  InvalidOperationException as Schemas_InvalidOperationException,
  InvalidPasswordException as Schemas_InvalidPasswordException,
  LimitExceededException as Schemas_LimitExceededException,
  ProhibitedStateException as Schemas_ProhibitedStateException,
  RemoveAllResourcePermissionsRequest as Schemas_RemoveAllResourcePermissionsRequest,
  RemoveResourcePermissionRequest as Schemas_RemoveResourcePermissionRequest,
  RequestedEntityTooLargeException as Schemas_RequestedEntityTooLargeException,
  ResourceAlreadyCheckedOutException as Schemas_ResourceAlreadyCheckedOutException,
  RestoreDocumentVersionsRequest as Schemas_RestoreDocumentVersionsRequest,
  SearchResourcesRequest as Schemas_SearchResourcesRequest,
  SearchResourcesResponseContent as Schemas_SearchResourcesResponseContent,
  ServiceUnavailableException as Schemas_ServiceUnavailableException,
  StorageLimitExceededException as Schemas_StorageLimitExceededException,
  StorageLimitWillExceedException as Schemas_StorageLimitWillExceedException,
  TooManyLabelsException as Schemas_TooManyLabelsException,
  TooManySubscriptionsException as Schemas_TooManySubscriptionsException,
  UnauthorizedOperationException as Schemas_UnauthorizedOperationException,
  UnauthorizedResourceAccessException as Schemas_UnauthorizedResourceAccessException,
  UpdateDocumentRequest as Schemas_UpdateDocumentRequest,
  UpdateDocumentVersionRequest as Schemas_UpdateDocumentVersionRequest,
  UpdateFolderRequest as Schemas_UpdateFolderRequest,
  UpdateUserRequest as Schemas_UpdateUserRequest,
  UpdateUserResponseContent as Schemas_UpdateUserResponseContent,
} from "./schemas.js";

export const workDocsService: AwsServiceDefinition = {
  service: "com.amazonaws.workdocs#AWSGorillaBoyService",
  version: "2016-05-01",
  protocol: "restJson1",
  signingName: "workdocs",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://workdocs.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://workdocs.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://workdocs.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://workdocs.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://workdocs.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://workdocs.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://workdocs-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://workdocs-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://workdocs-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://workdocs-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://workdocs-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://workdocs-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://workdocs.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://workdocs.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://workdocs.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://workdocs.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://workdocs.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://workdocs.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://workdocs-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://workdocs-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://workdocs-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://workdocs-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://workdocs-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://workdocs-fips.{region}.api.amazonwebservices.eu",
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

const workDocsErrorConcurrentModificationException = {
  name: "ConcurrentModificationException",
  retryable: null,
  schema: Schemas_ConcurrentModificationException,
};

const workDocsErrorEntityNotExistsException = {
  name: "EntityNotExistsException",
  retryable: null,
  schema: Schemas_EntityNotExistsException,
};

const workDocsErrorFailedDependencyException = {
  name: "FailedDependencyException",
  retryable: null,
  schema: Schemas_FailedDependencyException,
};

const workDocsErrorProhibitedStateException = {
  name: "ProhibitedStateException",
  retryable: null,
  schema: Schemas_ProhibitedStateException,
};

const workDocsErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: null,
  schema: Schemas_ServiceUnavailableException,
};

const workDocsErrorUnauthorizedOperationException = {
  name: "UnauthorizedOperationException",
  retryable: null,
  schema: Schemas_UnauthorizedOperationException,
};

const workDocsErrorUnauthorizedResourceAccessException = {
  name: "UnauthorizedResourceAccessException",
  retryable: null,
  schema: Schemas_UnauthorizedResourceAccessException,
};

const workDocsErrorDocumentLockedForCommentsException = {
  name: "DocumentLockedForCommentsException",
  retryable: null,
  schema: Schemas_DocumentLockedForCommentsException,
};

const workDocsErrorInvalidCommentOperationException = {
  name: "InvalidCommentOperationException",
  retryable: null,
  schema: Schemas_InvalidCommentOperationException,
};

const workDocsErrorCustomMetadataLimitExceededException = {
  name: "CustomMetadataLimitExceededException",
  retryable: null,
  schema: Schemas_CustomMetadataLimitExceededException,
};

const workDocsErrorConflictingOperationException = {
  name: "ConflictingOperationException",
  retryable: null,
  schema: Schemas_ConflictingOperationException,
};

const workDocsErrorEntityAlreadyExistsException = {
  name: "EntityAlreadyExistsException",
  retryable: null,
  schema: Schemas_EntityAlreadyExistsException,
};

const workDocsErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const workDocsErrorTooManyLabelsException = {
  name: "TooManyLabelsException",
  retryable: null,
  schema: Schemas_TooManyLabelsException,
};

const workDocsErrorInvalidArgumentException = {
  name: "InvalidArgumentException",
  retryable: null,
  schema: Schemas_InvalidArgumentException,
};

const workDocsErrorTooManySubscriptionsException = {
  name: "TooManySubscriptionsException",
  retryable: null,
  schema: Schemas_TooManySubscriptionsException,
};

const workDocsErrorInvalidOperationException = {
  name: "InvalidOperationException",
  retryable: null,
  schema: Schemas_InvalidOperationException,
};

const workDocsErrorInvalidPasswordException = {
  name: "InvalidPasswordException",
  retryable: null,
  schema: Schemas_InvalidPasswordException,
};

const workDocsErrorRequestedEntityTooLargeException = {
  name: "RequestedEntityTooLargeException",
  retryable: null,
  schema: Schemas_RequestedEntityTooLargeException,
};

const workDocsErrorDraftUploadOutOfSyncException = {
  name: "DraftUploadOutOfSyncException",
  retryable: null,
  schema: Schemas_DraftUploadOutOfSyncException,
};

const workDocsErrorResourceAlreadyCheckedOutException = {
  name: "ResourceAlreadyCheckedOutException",
  retryable: null,
  schema: Schemas_ResourceAlreadyCheckedOutException,
};

const workDocsErrorStorageLimitExceededException = {
  name: "StorageLimitExceededException",
  retryable: null,
  schema: Schemas_StorageLimitExceededException,
};

const workDocsErrorStorageLimitWillExceedException = {
  name: "StorageLimitWillExceedException",
  retryable: null,
  schema: Schemas_StorageLimitWillExceedException,
};

const workDocsErrorDeactivatingLastSystemUserException = {
  name: "DeactivatingLastSystemUserException",
  retryable: null,
  schema: Schemas_DeactivatingLastSystemUserException,
};

const workDocsErrorIllegalUserStateException = {
  name: "IllegalUserStateException",
  retryable: null,
  schema: Schemas_IllegalUserStateException,
};

const abortDocumentVersionUploadOperation = () =>
  ({
    name: "AbortDocumentVersionUpload",
    method: "DELETE",
    path: "/api/v1/documents/:DocumentId/versions/:VersionId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_AbortDocumentVersionUploadRequest.mapFields(
        FxStruct_pick(["VersionId", "DocumentId"]),
      ),
      headers: Schemas_AbortDocumentVersionUploadRequest.mapFields(
        FxStruct_pick(["AuthenticationToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AuthenticationToken: "Authentication",
        }),
      ),
    },
    input: Schemas_AbortDocumentVersionUploadRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      workDocsErrorConcurrentModificationException,
      workDocsErrorEntityNotExistsException,
      workDocsErrorFailedDependencyException,
      workDocsErrorProhibitedStateException,
      workDocsErrorServiceUnavailableException,
      workDocsErrorUnauthorizedOperationException,
      workDocsErrorUnauthorizedResourceAccessException,
    ],
  }) as const;

const activateUserOperation = () =>
  ({
    name: "ActivateUser",
    method: "POST",
    path: "/api/v1/users/:UserId/activation",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ActivateUserRequest.mapFields(FxStruct_pick(["UserId"])),
      headers: Schemas_ActivateUserRequest.mapFields(
        FxStruct_pick(["AuthenticationToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AuthenticationToken: "Authentication",
        }),
      ),
    },
    input: Schemas_ActivateUserRequest,
    output: Schemas_ActivateUserResponseContent,
    errors: [
      workDocsErrorEntityNotExistsException,
      workDocsErrorFailedDependencyException,
      workDocsErrorServiceUnavailableException,
      workDocsErrorUnauthorizedOperationException,
      workDocsErrorUnauthorizedResourceAccessException,
    ],
  }) as const;

const addResourcePermissionsOperation = () =>
  ({
    name: "AddResourcePermissions",
    method: "POST",
    path: "/api/v1/resources/:ResourceId/permissions",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_AddResourcePermissionsRequest.mapFields(
        FxStruct_pick(["ResourceId"]),
      ),
      headers: Schemas_AddResourcePermissionsRequest.mapFields(
        FxStruct_pick(["AuthenticationToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AuthenticationToken: "Authentication",
        }),
      ),
      payload: Schemas_AddResourcePermissionsRequest.mapFields(
        FxStruct_pick(["NotificationOptions", "Principals"]),
      ),
    },
    input: Schemas_AddResourcePermissionsRequest,
    output: Schemas_AddResourcePermissionsResponseContent,
    errors: [
      workDocsErrorFailedDependencyException,
      workDocsErrorProhibitedStateException,
      workDocsErrorServiceUnavailableException,
      workDocsErrorUnauthorizedOperationException,
      workDocsErrorUnauthorizedResourceAccessException,
    ],
  }) as const;

const createCommentOperation = () =>
  ({
    name: "CreateComment",
    method: "POST",
    path: "/api/v1/documents/:DocumentId/versions/:VersionId/comment",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateCommentRequest.mapFields(
        FxStruct_pick(["VersionId", "DocumentId"]),
      ),
      headers: Schemas_CreateCommentRequest.mapFields(
        FxStruct_pick(["AuthenticationToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AuthenticationToken: "Authentication",
        }),
      ),
      payload: Schemas_CreateCommentRequest.mapFields(
        FxStruct_pick([
          "ParentId",
          "ThreadId",
          "Text",
          "Visibility",
          "NotifyCollaborators",
        ]),
      ),
    },
    input: Schemas_CreateCommentRequest,
    output: Schemas_CreateCommentResponseContent,
    errors: [
      workDocsErrorDocumentLockedForCommentsException,
      workDocsErrorEntityNotExistsException,
      workDocsErrorFailedDependencyException,
      workDocsErrorInvalidCommentOperationException,
      workDocsErrorProhibitedStateException,
      workDocsErrorServiceUnavailableException,
      workDocsErrorUnauthorizedOperationException,
      workDocsErrorUnauthorizedResourceAccessException,
    ],
  }) as const;

const createCustomMetadataOperation = () =>
  ({
    name: "CreateCustomMetadata",
    method: "PUT",
    path: "/api/v1/resources/:ResourceId/customMetadata",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateCustomMetadataRequest.mapFields(
        FxStruct_pick(["ResourceId"]),
      ),
      query: Schemas_CreateCustomMetadataRequest.mapFields(
        FxStruct_pick(["VersionId"]),
      ).pipe(
        FxSchema_encodeKeys({
          VersionId: "versionid",
        }),
      ),
      headers: Schemas_CreateCustomMetadataRequest.mapFields(
        FxStruct_pick(["AuthenticationToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AuthenticationToken: "Authentication",
        }),
      ),
      payload: Schemas_CreateCustomMetadataRequest.mapFields(
        FxStruct_pick(["CustomMetadata"]),
      ),
    },
    input: Schemas_CreateCustomMetadataRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      workDocsErrorCustomMetadataLimitExceededException,
      workDocsErrorEntityNotExistsException,
      workDocsErrorFailedDependencyException,
      workDocsErrorProhibitedStateException,
      workDocsErrorServiceUnavailableException,
      workDocsErrorUnauthorizedOperationException,
      workDocsErrorUnauthorizedResourceAccessException,
    ],
  }) as const;

const createFolderOperation = () =>
  ({
    name: "CreateFolder",
    method: "POST",
    path: "/api/v1/folders",
    rest: {
      status: 201,
    },
    requestFields: {
      headers: Schemas_CreateFolderRequest.mapFields(
        FxStruct_pick(["AuthenticationToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AuthenticationToken: "Authentication",
        }),
      ),
      payload: Schemas_CreateFolderRequest.mapFields(
        FxStruct_pick(["ParentFolderId", "Name"]),
      ),
    },
    input: Schemas_CreateFolderRequest,
    output: Schemas_CreateFolderResponseContent,
    errors: [
      workDocsErrorConcurrentModificationException,
      workDocsErrorConflictingOperationException,
      workDocsErrorEntityAlreadyExistsException,
      workDocsErrorEntityNotExistsException,
      workDocsErrorFailedDependencyException,
      workDocsErrorLimitExceededException,
      workDocsErrorProhibitedStateException,
      workDocsErrorServiceUnavailableException,
      workDocsErrorUnauthorizedOperationException,
      workDocsErrorUnauthorizedResourceAccessException,
    ],
  }) as const;

const createLabelsOperation = () =>
  ({
    name: "CreateLabels",
    method: "PUT",
    path: "/api/v1/resources/:ResourceId/labels",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateLabelsRequest.mapFields(
        FxStruct_pick(["ResourceId"]),
      ),
      headers: Schemas_CreateLabelsRequest.mapFields(
        FxStruct_pick(["AuthenticationToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AuthenticationToken: "Authentication",
        }),
      ),
      payload: Schemas_CreateLabelsRequest.mapFields(FxStruct_pick(["Labels"])),
    },
    input: Schemas_CreateLabelsRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      workDocsErrorEntityNotExistsException,
      workDocsErrorFailedDependencyException,
      workDocsErrorServiceUnavailableException,
      workDocsErrorTooManyLabelsException,
      workDocsErrorUnauthorizedOperationException,
      workDocsErrorUnauthorizedResourceAccessException,
    ],
  }) as const;

const createNotificationSubscriptionOperation = () =>
  ({
    name: "CreateNotificationSubscription",
    method: "POST",
    path: "/api/v1/organizations/:OrganizationId/subscriptions",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateNotificationSubscriptionRequest.mapFields(
        FxStruct_pick(["OrganizationId"]),
      ),
      payload: Schemas_CreateNotificationSubscriptionRequest.mapFields(
        FxStruct_pick(["SubscriptionType", "Endpoint", "Protocol"]),
      ),
    },
    input: Schemas_CreateNotificationSubscriptionRequest,
    output: Schemas_CreateNotificationSubscriptionResponseContent,
    errors: [
      workDocsErrorInvalidArgumentException,
      workDocsErrorServiceUnavailableException,
      workDocsErrorTooManySubscriptionsException,
      workDocsErrorUnauthorizedResourceAccessException,
    ],
  }) as const;

const createUserOperation = () =>
  ({
    name: "CreateUser",
    method: "POST",
    path: "/api/v1/users",
    rest: {
      status: 201,
    },
    requestFields: {
      headers: Schemas_CreateUserRequest.mapFields(
        FxStruct_pick(["AuthenticationToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AuthenticationToken: "Authentication",
        }),
      ),
      payload: Schemas_CreateUserRequest.mapFields(
        FxStruct_pick([
          "StorageRule",
          "Username",
          "TimeZoneId",
          "GivenName",
          "OrganizationId",
          "Surname",
          "EmailAddress",
          "Password",
        ]),
      ),
    },
    input: Schemas_CreateUserRequest,
    output: Schemas_CreateUserResponseContent,
    errors: [
      workDocsErrorEntityAlreadyExistsException,
      workDocsErrorFailedDependencyException,
      workDocsErrorServiceUnavailableException,
      workDocsErrorUnauthorizedOperationException,
      workDocsErrorUnauthorizedResourceAccessException,
    ],
  }) as const;

const deactivateUserOperation = () =>
  ({
    name: "DeactivateUser",
    method: "DELETE",
    path: "/api/v1/users/:UserId/activation",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeactivateUserRequest.mapFields(
        FxStruct_pick(["UserId"]),
      ),
      headers: Schemas_DeactivateUserRequest.mapFields(
        FxStruct_pick(["AuthenticationToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AuthenticationToken: "Authentication",
        }),
      ),
    },
    input: Schemas_DeactivateUserRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      workDocsErrorEntityNotExistsException,
      workDocsErrorFailedDependencyException,
      workDocsErrorServiceUnavailableException,
      workDocsErrorUnauthorizedOperationException,
      workDocsErrorUnauthorizedResourceAccessException,
    ],
  }) as const;

const deleteCommentOperation = () =>
  ({
    name: "DeleteComment",
    method: "DELETE",
    path: "/api/v1/documents/:DocumentId/versions/:VersionId/comment/:CommentId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteCommentRequest.mapFields(
        FxStruct_pick(["VersionId", "DocumentId", "CommentId"]),
      ),
      headers: Schemas_DeleteCommentRequest.mapFields(
        FxStruct_pick(["AuthenticationToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AuthenticationToken: "Authentication",
        }),
      ),
    },
    input: Schemas_DeleteCommentRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      workDocsErrorDocumentLockedForCommentsException,
      workDocsErrorEntityNotExistsException,
      workDocsErrorFailedDependencyException,
      workDocsErrorProhibitedStateException,
      workDocsErrorServiceUnavailableException,
      workDocsErrorUnauthorizedOperationException,
      workDocsErrorUnauthorizedResourceAccessException,
    ],
  }) as const;

const deleteCustomMetadataOperation = () =>
  ({
    name: "DeleteCustomMetadata",
    method: "DELETE",
    path: "/api/v1/resources/:ResourceId/customMetadata",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteCustomMetadataRequest.mapFields(
        FxStruct_pick(["ResourceId"]),
      ),
      query: Schemas_DeleteCustomMetadataRequest.mapFields(
        FxStruct_pick(["VersionId", "DeleteAll", "Keys"]),
      ).pipe(
        FxSchema_encodeKeys({
          VersionId: "versionId",
          DeleteAll: "deleteAll",
          Keys: "keys",
        }),
      ),
      headers: Schemas_DeleteCustomMetadataRequest.mapFields(
        FxStruct_pick(["AuthenticationToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AuthenticationToken: "Authentication",
        }),
      ),
    },
    input: Schemas_DeleteCustomMetadataRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      workDocsErrorEntityNotExistsException,
      workDocsErrorFailedDependencyException,
      workDocsErrorProhibitedStateException,
      workDocsErrorServiceUnavailableException,
      workDocsErrorUnauthorizedOperationException,
      workDocsErrorUnauthorizedResourceAccessException,
    ],
  }) as const;

const deleteDocumentOperation = () =>
  ({
    name: "DeleteDocument",
    method: "DELETE",
    path: "/api/v1/documents/:DocumentId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteDocumentRequest.mapFields(
        FxStruct_pick(["DocumentId"]),
      ),
      headers: Schemas_DeleteDocumentRequest.mapFields(
        FxStruct_pick(["AuthenticationToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AuthenticationToken: "Authentication",
        }),
      ),
    },
    input: Schemas_DeleteDocumentRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      workDocsErrorConcurrentModificationException,
      workDocsErrorConflictingOperationException,
      workDocsErrorEntityNotExistsException,
      workDocsErrorFailedDependencyException,
      workDocsErrorLimitExceededException,
      workDocsErrorProhibitedStateException,
      workDocsErrorServiceUnavailableException,
      workDocsErrorUnauthorizedOperationException,
      workDocsErrorUnauthorizedResourceAccessException,
    ],
  }) as const;

const deleteDocumentVersionOperation = () =>
  ({
    name: "DeleteDocumentVersion",
    method: "DELETE",
    path: "/api/v1/documentVersions/:DocumentId/versions/:VersionId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteDocumentVersionRequest.mapFields(
        FxStruct_pick(["VersionId", "DocumentId"]),
      ),
      query: Schemas_DeleteDocumentVersionRequest.mapFields(
        FxStruct_pick(["DeletePriorVersions"]),
      ).pipe(
        FxSchema_encodeKeys({
          DeletePriorVersions: "deletePriorVersions",
        }),
      ),
      headers: Schemas_DeleteDocumentVersionRequest.mapFields(
        FxStruct_pick(["AuthenticationToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AuthenticationToken: "Authentication",
        }),
      ),
    },
    input: Schemas_DeleteDocumentVersionRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      workDocsErrorConcurrentModificationException,
      workDocsErrorConflictingOperationException,
      workDocsErrorEntityNotExistsException,
      workDocsErrorFailedDependencyException,
      workDocsErrorInvalidOperationException,
      workDocsErrorProhibitedStateException,
      workDocsErrorUnauthorizedOperationException,
      workDocsErrorUnauthorizedResourceAccessException,
    ],
  }) as const;

const deleteFolderOperation = () =>
  ({
    name: "DeleteFolder",
    method: "DELETE",
    path: "/api/v1/folders/:FolderId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteFolderRequest.mapFields(
        FxStruct_pick(["FolderId"]),
      ),
      headers: Schemas_DeleteFolderRequest.mapFields(
        FxStruct_pick(["AuthenticationToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AuthenticationToken: "Authentication",
        }),
      ),
    },
    input: Schemas_DeleteFolderRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      workDocsErrorConcurrentModificationException,
      workDocsErrorConflictingOperationException,
      workDocsErrorEntityNotExistsException,
      workDocsErrorFailedDependencyException,
      workDocsErrorLimitExceededException,
      workDocsErrorProhibitedStateException,
      workDocsErrorServiceUnavailableException,
      workDocsErrorUnauthorizedOperationException,
      workDocsErrorUnauthorizedResourceAccessException,
    ],
  }) as const;

const deleteFolderContentsOperation = () =>
  ({
    name: "DeleteFolderContents",
    method: "DELETE",
    path: "/api/v1/folders/:FolderId/contents",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteFolderContentsRequest.mapFields(
        FxStruct_pick(["FolderId"]),
      ),
      headers: Schemas_DeleteFolderContentsRequest.mapFields(
        FxStruct_pick(["AuthenticationToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AuthenticationToken: "Authentication",
        }),
      ),
    },
    input: Schemas_DeleteFolderContentsRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      workDocsErrorConflictingOperationException,
      workDocsErrorEntityNotExistsException,
      workDocsErrorFailedDependencyException,
      workDocsErrorProhibitedStateException,
      workDocsErrorServiceUnavailableException,
      workDocsErrorUnauthorizedOperationException,
      workDocsErrorUnauthorizedResourceAccessException,
    ],
  }) as const;

const deleteLabelsOperation = () =>
  ({
    name: "DeleteLabels",
    method: "DELETE",
    path: "/api/v1/resources/:ResourceId/labels",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteLabelsRequest.mapFields(
        FxStruct_pick(["ResourceId"]),
      ),
      query: Schemas_DeleteLabelsRequest.mapFields(
        FxStruct_pick(["DeleteAll", "Labels"]),
      ).pipe(
        FxSchema_encodeKeys({
          DeleteAll: "deleteAll",
          Labels: "labels",
        }),
      ),
      headers: Schemas_DeleteLabelsRequest.mapFields(
        FxStruct_pick(["AuthenticationToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AuthenticationToken: "Authentication",
        }),
      ),
    },
    input: Schemas_DeleteLabelsRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      workDocsErrorEntityNotExistsException,
      workDocsErrorFailedDependencyException,
      workDocsErrorProhibitedStateException,
      workDocsErrorServiceUnavailableException,
      workDocsErrorUnauthorizedOperationException,
      workDocsErrorUnauthorizedResourceAccessException,
    ],
  }) as const;

const deleteNotificationSubscriptionOperation = () =>
  ({
    name: "DeleteNotificationSubscription",
    method: "DELETE",
    path: "/api/v1/organizations/:OrganizationId/subscriptions/:SubscriptionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteNotificationSubscriptionRequest.mapFields(
        FxStruct_pick(["SubscriptionId", "OrganizationId"]),
      ),
    },
    input: Schemas_DeleteNotificationSubscriptionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      workDocsErrorEntityNotExistsException,
      workDocsErrorProhibitedStateException,
      workDocsErrorServiceUnavailableException,
      workDocsErrorUnauthorizedResourceAccessException,
    ],
  }) as const;

const deleteUserOperation = () =>
  ({
    name: "DeleteUser",
    method: "DELETE",
    path: "/api/v1/users/:UserId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteUserRequest.mapFields(FxStruct_pick(["UserId"])),
      headers: Schemas_DeleteUserRequest.mapFields(
        FxStruct_pick(["AuthenticationToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AuthenticationToken: "Authentication",
        }),
      ),
    },
    input: Schemas_DeleteUserRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      workDocsErrorEntityNotExistsException,
      workDocsErrorFailedDependencyException,
      workDocsErrorServiceUnavailableException,
      workDocsErrorUnauthorizedOperationException,
      workDocsErrorUnauthorizedResourceAccessException,
    ],
  }) as const;

const describeActivitiesOperation = () =>
  ({
    name: "DescribeActivities",
    method: "GET",
    path: "/api/v1/activities",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_DescribeActivitiesRequest.mapFields(
        FxStruct_pick([
          "EndTime",
          "ResourceId",
          "UserId",
          "StartTime",
          "IncludeIndirectActivities",
          "OrganizationId",
          "Limit",
          "Marker",
          "ActivityTypes",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          EndTime: "endTime",
          ResourceId: "resourceId",
          UserId: "userId",
          StartTime: "startTime",
          IncludeIndirectActivities: "includeIndirectActivities",
          OrganizationId: "organizationId",
          Limit: "limit",
          Marker: "marker",
          ActivityTypes: "activityTypes",
        }),
      ),
      headers: Schemas_DescribeActivitiesRequest.mapFields(
        FxStruct_pick(["AuthenticationToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AuthenticationToken: "Authentication",
        }),
      ),
    },
    input: Schemas_DescribeActivitiesRequest,
    output: Schemas_DescribeActivitiesResponseContent,
    errors: [
      workDocsErrorFailedDependencyException,
      workDocsErrorInvalidArgumentException,
      workDocsErrorServiceUnavailableException,
      workDocsErrorUnauthorizedOperationException,
      workDocsErrorUnauthorizedResourceAccessException,
    ],
  }) as const;

const describeCommentsOperation = () =>
  ({
    name: "DescribeComments",
    method: "GET",
    path: "/api/v1/documents/:DocumentId/versions/:VersionId/comments",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeCommentsRequest.mapFields(
        FxStruct_pick(["VersionId", "DocumentId"]),
      ),
      query: Schemas_DescribeCommentsRequest.mapFields(
        FxStruct_pick(["Limit", "Marker"]),
      ).pipe(
        FxSchema_encodeKeys({
          Limit: "limit",
          Marker: "marker",
        }),
      ),
      headers: Schemas_DescribeCommentsRequest.mapFields(
        FxStruct_pick(["AuthenticationToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AuthenticationToken: "Authentication",
        }),
      ),
    },
    input: Schemas_DescribeCommentsRequest,
    output: Schemas_DescribeCommentsResponseContent,
    errors: [
      workDocsErrorEntityNotExistsException,
      workDocsErrorFailedDependencyException,
      workDocsErrorProhibitedStateException,
      workDocsErrorServiceUnavailableException,
      workDocsErrorUnauthorizedOperationException,
      workDocsErrorUnauthorizedResourceAccessException,
    ],
  }) as const;

const describeDocumentVersionsOperation = () =>
  ({
    name: "DescribeDocumentVersions",
    method: "GET",
    path: "/api/v1/documents/:DocumentId/versions",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeDocumentVersionsRequest.mapFields(
        FxStruct_pick(["DocumentId"]),
      ),
      query: Schemas_DescribeDocumentVersionsRequest.mapFields(
        FxStruct_pick(["Fields", "Include", "Marker", "Limit"]),
      ).pipe(
        FxSchema_encodeKeys({
          Fields: "fields",
          Include: "include",
          Marker: "marker",
          Limit: "limit",
        }),
      ),
      headers: Schemas_DescribeDocumentVersionsRequest.mapFields(
        FxStruct_pick(["AuthenticationToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AuthenticationToken: "Authentication",
        }),
      ),
    },
    input: Schemas_DescribeDocumentVersionsRequest,
    output: Schemas_DescribeDocumentVersionsResponseContent,
    errors: [
      workDocsErrorEntityNotExistsException,
      workDocsErrorFailedDependencyException,
      workDocsErrorInvalidArgumentException,
      workDocsErrorInvalidPasswordException,
      workDocsErrorProhibitedStateException,
      workDocsErrorServiceUnavailableException,
      workDocsErrorUnauthorizedOperationException,
      workDocsErrorUnauthorizedResourceAccessException,
    ],
  }) as const;

const describeFolderContentsOperation = () =>
  ({
    name: "DescribeFolderContents",
    method: "GET",
    path: "/api/v1/folders/:FolderId/contents",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeFolderContentsRequest.mapFields(
        FxStruct_pick(["FolderId"]),
      ),
      query: Schemas_DescribeFolderContentsRequest.mapFields(
        FxStruct_pick(["Order", "Type", "Sort", "Include", "Limit", "Marker"]),
      ).pipe(
        FxSchema_encodeKeys({
          Order: "order",
          Type: "type",
          Sort: "sort",
          Include: "include",
          Limit: "limit",
          Marker: "marker",
        }),
      ),
      headers: Schemas_DescribeFolderContentsRequest.mapFields(
        FxStruct_pick(["AuthenticationToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AuthenticationToken: "Authentication",
        }),
      ),
    },
    input: Schemas_DescribeFolderContentsRequest,
    output: Schemas_DescribeFolderContentsResponseContent,
    errors: [
      workDocsErrorEntityNotExistsException,
      workDocsErrorFailedDependencyException,
      workDocsErrorInvalidArgumentException,
      workDocsErrorProhibitedStateException,
      workDocsErrorServiceUnavailableException,
      workDocsErrorUnauthorizedResourceAccessException,
    ],
  }) as const;

const describeGroupsOperation = () =>
  ({
    name: "DescribeGroups",
    method: "GET",
    path: "/api/v1/groups",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_DescribeGroupsRequest.mapFields(
        FxStruct_pick(["SearchQuery", "OrganizationId", "Marker", "Limit"]),
      ).pipe(
        FxSchema_encodeKeys({
          SearchQuery: "searchQuery",
          OrganizationId: "organizationId",
          Marker: "marker",
          Limit: "limit",
        }),
      ),
      headers: Schemas_DescribeGroupsRequest.mapFields(
        FxStruct_pick(["AuthenticationToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AuthenticationToken: "Authentication",
        }),
      ),
    },
    input: Schemas_DescribeGroupsRequest,
    output: Schemas_DescribeGroupsResponseContent,
    errors: [
      workDocsErrorFailedDependencyException,
      workDocsErrorServiceUnavailableException,
      workDocsErrorUnauthorizedOperationException,
      workDocsErrorUnauthorizedResourceAccessException,
    ],
  }) as const;

const describeNotificationSubscriptionsOperation = () =>
  ({
    name: "DescribeNotificationSubscriptions",
    method: "GET",
    path: "/api/v1/organizations/:OrganizationId/subscriptions",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeNotificationSubscriptionsRequest.mapFields(
        FxStruct_pick(["OrganizationId"]),
      ),
      query: Schemas_DescribeNotificationSubscriptionsRequest.mapFields(
        FxStruct_pick(["Marker", "Limit"]),
      ).pipe(
        FxSchema_encodeKeys({
          Marker: "marker",
          Limit: "limit",
        }),
      ),
    },
    input: Schemas_DescribeNotificationSubscriptionsRequest,
    output: Schemas_DescribeNotificationSubscriptionsResponseContent,
    errors: [
      workDocsErrorEntityNotExistsException,
      workDocsErrorServiceUnavailableException,
      workDocsErrorUnauthorizedResourceAccessException,
    ],
  }) as const;

const describeResourcePermissionsOperation = () =>
  ({
    name: "DescribeResourcePermissions",
    method: "GET",
    path: "/api/v1/resources/:ResourceId/permissions",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeResourcePermissionsRequest.mapFields(
        FxStruct_pick(["ResourceId"]),
      ),
      query: Schemas_DescribeResourcePermissionsRequest.mapFields(
        FxStruct_pick(["PrincipalId", "Limit", "Marker"]),
      ).pipe(
        FxSchema_encodeKeys({
          PrincipalId: "principalId",
          Limit: "limit",
          Marker: "marker",
        }),
      ),
      headers: Schemas_DescribeResourcePermissionsRequest.mapFields(
        FxStruct_pick(["AuthenticationToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AuthenticationToken: "Authentication",
        }),
      ),
    },
    input: Schemas_DescribeResourcePermissionsRequest,
    output: Schemas_DescribeResourcePermissionsResponseContent,
    errors: [
      workDocsErrorFailedDependencyException,
      workDocsErrorInvalidArgumentException,
      workDocsErrorServiceUnavailableException,
      workDocsErrorUnauthorizedOperationException,
      workDocsErrorUnauthorizedResourceAccessException,
    ],
  }) as const;

const describeRootFoldersOperation = () =>
  ({
    name: "DescribeRootFolders",
    method: "GET",
    path: "/api/v1/me/root",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_DescribeRootFoldersRequest.mapFields(
        FxStruct_pick(["Limit", "Marker"]),
      ).pipe(
        FxSchema_encodeKeys({
          Limit: "limit",
          Marker: "marker",
        }),
      ),
      headers: Schemas_DescribeRootFoldersRequest.mapFields(
        FxStruct_pick(["AuthenticationToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AuthenticationToken: "Authentication",
        }),
      ),
    },
    input: Schemas_DescribeRootFoldersRequest,
    output: Schemas_DescribeRootFoldersResponseContent,
    errors: [
      workDocsErrorFailedDependencyException,
      workDocsErrorInvalidArgumentException,
      workDocsErrorServiceUnavailableException,
      workDocsErrorUnauthorizedOperationException,
      workDocsErrorUnauthorizedResourceAccessException,
    ],
  }) as const;

const describeUsersOperation = () =>
  ({
    name: "DescribeUsers",
    method: "GET",
    path: "/api/v1/users",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_DescribeUsersRequest.mapFields(
        FxStruct_pick([
          "Order",
          "Fields",
          "Query",
          "Include",
          "Sort",
          "OrganizationId",
          "Marker",
          "Limit",
          "UserIds",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          Order: "order",
          Fields: "fields",
          Query: "query",
          Include: "include",
          Sort: "sort",
          OrganizationId: "organizationId",
          Marker: "marker",
          Limit: "limit",
          UserIds: "userIds",
        }),
      ),
      headers: Schemas_DescribeUsersRequest.mapFields(
        FxStruct_pick(["AuthenticationToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AuthenticationToken: "Authentication",
        }),
      ),
    },
    input: Schemas_DescribeUsersRequest,
    output: Schemas_DescribeUsersResponseContent,
    errors: [
      workDocsErrorEntityNotExistsException,
      workDocsErrorFailedDependencyException,
      workDocsErrorInvalidArgumentException,
      workDocsErrorRequestedEntityTooLargeException,
      workDocsErrorServiceUnavailableException,
      workDocsErrorUnauthorizedOperationException,
      workDocsErrorUnauthorizedResourceAccessException,
    ],
  }) as const;

const getCurrentUserOperation = () =>
  ({
    name: "GetCurrentUser",
    method: "GET",
    path: "/api/v1/me",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_GetCurrentUserRequest.mapFields(
        FxStruct_pick(["AuthenticationToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AuthenticationToken: "Authentication",
        }),
      ),
    },
    input: Schemas_GetCurrentUserRequest,
    output: Schemas_GetCurrentUserResponseContent,
    errors: [
      workDocsErrorEntityNotExistsException,
      workDocsErrorFailedDependencyException,
      workDocsErrorServiceUnavailableException,
      workDocsErrorUnauthorizedOperationException,
      workDocsErrorUnauthorizedResourceAccessException,
    ],
  }) as const;

const getDocumentOperation = () =>
  ({
    name: "GetDocument",
    method: "GET",
    path: "/api/v1/documents/:DocumentId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDocumentRequest.mapFields(
        FxStruct_pick(["DocumentId"]),
      ),
      query: Schemas_GetDocumentRequest.mapFields(
        FxStruct_pick(["IncludeCustomMetadata"]),
      ).pipe(
        FxSchema_encodeKeys({
          IncludeCustomMetadata: "includeCustomMetadata",
        }),
      ),
      headers: Schemas_GetDocumentRequest.mapFields(
        FxStruct_pick(["AuthenticationToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AuthenticationToken: "Authentication",
        }),
      ),
    },
    input: Schemas_GetDocumentRequest,
    output: Schemas_GetDocumentResponseContent,
    errors: [
      workDocsErrorEntityNotExistsException,
      workDocsErrorFailedDependencyException,
      workDocsErrorInvalidArgumentException,
      workDocsErrorInvalidPasswordException,
      workDocsErrorServiceUnavailableException,
      workDocsErrorUnauthorizedOperationException,
      workDocsErrorUnauthorizedResourceAccessException,
    ],
  }) as const;

const getDocumentPathOperation = () =>
  ({
    name: "GetDocumentPath",
    method: "GET",
    path: "/api/v1/documents/:DocumentId/path",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDocumentPathRequest.mapFields(
        FxStruct_pick(["DocumentId"]),
      ),
      query: Schemas_GetDocumentPathRequest.mapFields(
        FxStruct_pick(["Fields", "Limit", "Marker"]),
      ).pipe(
        FxSchema_encodeKeys({
          Fields: "fields",
          Limit: "limit",
          Marker: "marker",
        }),
      ),
      headers: Schemas_GetDocumentPathRequest.mapFields(
        FxStruct_pick(["AuthenticationToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AuthenticationToken: "Authentication",
        }),
      ),
    },
    input: Schemas_GetDocumentPathRequest,
    output: Schemas_GetDocumentPathResponseContent,
    errors: [
      workDocsErrorEntityNotExistsException,
      workDocsErrorFailedDependencyException,
      workDocsErrorServiceUnavailableException,
      workDocsErrorUnauthorizedOperationException,
      workDocsErrorUnauthorizedResourceAccessException,
    ],
  }) as const;

const getDocumentVersionOperation = () =>
  ({
    name: "GetDocumentVersion",
    method: "GET",
    path: "/api/v1/documents/:DocumentId/versions/:VersionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDocumentVersionRequest.mapFields(
        FxStruct_pick(["VersionId", "DocumentId"]),
      ),
      query: Schemas_GetDocumentVersionRequest.mapFields(
        FxStruct_pick(["Fields", "IncludeCustomMetadata"]),
      ).pipe(
        FxSchema_encodeKeys({
          Fields: "fields",
          IncludeCustomMetadata: "includeCustomMetadata",
        }),
      ),
      headers: Schemas_GetDocumentVersionRequest.mapFields(
        FxStruct_pick(["AuthenticationToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AuthenticationToken: "Authentication",
        }),
      ),
    },
    input: Schemas_GetDocumentVersionRequest,
    output: Schemas_GetDocumentVersionResponseContent,
    errors: [
      workDocsErrorEntityNotExistsException,
      workDocsErrorFailedDependencyException,
      workDocsErrorInvalidPasswordException,
      workDocsErrorProhibitedStateException,
      workDocsErrorServiceUnavailableException,
      workDocsErrorUnauthorizedOperationException,
      workDocsErrorUnauthorizedResourceAccessException,
    ],
  }) as const;

const getFolderOperation = () =>
  ({
    name: "GetFolder",
    method: "GET",
    path: "/api/v1/folders/:FolderId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetFolderRequest.mapFields(FxStruct_pick(["FolderId"])),
      query: Schemas_GetFolderRequest.mapFields(
        FxStruct_pick(["IncludeCustomMetadata"]),
      ).pipe(
        FxSchema_encodeKeys({
          IncludeCustomMetadata: "includeCustomMetadata",
        }),
      ),
      headers: Schemas_GetFolderRequest.mapFields(
        FxStruct_pick(["AuthenticationToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AuthenticationToken: "Authentication",
        }),
      ),
    },
    input: Schemas_GetFolderRequest,
    output: Schemas_GetFolderResponseContent,
    errors: [
      workDocsErrorEntityNotExistsException,
      workDocsErrorFailedDependencyException,
      workDocsErrorInvalidArgumentException,
      workDocsErrorProhibitedStateException,
      workDocsErrorServiceUnavailableException,
      workDocsErrorUnauthorizedOperationException,
      workDocsErrorUnauthorizedResourceAccessException,
    ],
  }) as const;

const getFolderPathOperation = () =>
  ({
    name: "GetFolderPath",
    method: "GET",
    path: "/api/v1/folders/:FolderId/path",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetFolderPathRequest.mapFields(
        FxStruct_pick(["FolderId"]),
      ),
      query: Schemas_GetFolderPathRequest.mapFields(
        FxStruct_pick(["Fields", "Limit", "Marker"]),
      ).pipe(
        FxSchema_encodeKeys({
          Fields: "fields",
          Limit: "limit",
          Marker: "marker",
        }),
      ),
      headers: Schemas_GetFolderPathRequest.mapFields(
        FxStruct_pick(["AuthenticationToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AuthenticationToken: "Authentication",
        }),
      ),
    },
    input: Schemas_GetFolderPathRequest,
    output: Schemas_GetFolderPathResponseContent,
    errors: [
      workDocsErrorEntityNotExistsException,
      workDocsErrorFailedDependencyException,
      workDocsErrorServiceUnavailableException,
      workDocsErrorUnauthorizedOperationException,
      workDocsErrorUnauthorizedResourceAccessException,
    ],
  }) as const;

const getResourcesOperation = () =>
  ({
    name: "GetResources",
    method: "GET",
    path: "/api/v1/resources",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetResourcesRequest.mapFields(
        FxStruct_pick(["UserId", "CollectionType", "Limit", "Marker"]),
      ).pipe(
        FxSchema_encodeKeys({
          UserId: "userId",
          CollectionType: "collectionType",
          Limit: "limit",
          Marker: "marker",
        }),
      ),
      headers: Schemas_GetResourcesRequest.mapFields(
        FxStruct_pick(["AuthenticationToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AuthenticationToken: "Authentication",
        }),
      ),
    },
    input: Schemas_GetResourcesRequest,
    output: Schemas_GetResourcesResponseContent,
    errors: [
      workDocsErrorFailedDependencyException,
      workDocsErrorInvalidArgumentException,
      workDocsErrorServiceUnavailableException,
      workDocsErrorUnauthorizedOperationException,
      workDocsErrorUnauthorizedResourceAccessException,
    ],
  }) as const;

const initiateDocumentVersionUploadOperation = () =>
  ({
    name: "InitiateDocumentVersionUpload",
    method: "POST",
    path: "/api/v1/documents",
    rest: {
      status: 201,
    },
    requestFields: {
      headers: Schemas_InitiateDocumentVersionUploadRequest.mapFields(
        FxStruct_pick(["AuthenticationToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AuthenticationToken: "Authentication",
        }),
      ),
      payload: Schemas_InitiateDocumentVersionUploadRequest.mapFields(
        FxStruct_pick([
          "ContentModifiedTimestamp",
          "ContentCreatedTimestamp",
          "ContentType",
          "Id",
          "DocumentSizeInBytes",
          "ParentFolderId",
          "Name",
        ]),
      ),
    },
    input: Schemas_InitiateDocumentVersionUploadRequest,
    output: Schemas_InitiateDocumentVersionUploadResponseContent,
    errors: [
      workDocsErrorDraftUploadOutOfSyncException,
      workDocsErrorEntityAlreadyExistsException,
      workDocsErrorEntityNotExistsException,
      workDocsErrorFailedDependencyException,
      workDocsErrorInvalidArgumentException,
      workDocsErrorInvalidPasswordException,
      workDocsErrorLimitExceededException,
      workDocsErrorProhibitedStateException,
      workDocsErrorResourceAlreadyCheckedOutException,
      workDocsErrorServiceUnavailableException,
      workDocsErrorStorageLimitExceededException,
      workDocsErrorStorageLimitWillExceedException,
      workDocsErrorUnauthorizedOperationException,
      workDocsErrorUnauthorizedResourceAccessException,
    ],
  }) as const;

const removeAllResourcePermissionsOperation = () =>
  ({
    name: "RemoveAllResourcePermissions",
    method: "DELETE",
    path: "/api/v1/resources/:ResourceId/permissions",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_RemoveAllResourcePermissionsRequest.mapFields(
        FxStruct_pick(["ResourceId"]),
      ),
      headers: Schemas_RemoveAllResourcePermissionsRequest.mapFields(
        FxStruct_pick(["AuthenticationToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AuthenticationToken: "Authentication",
        }),
      ),
    },
    input: Schemas_RemoveAllResourcePermissionsRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      workDocsErrorFailedDependencyException,
      workDocsErrorServiceUnavailableException,
      workDocsErrorUnauthorizedOperationException,
      workDocsErrorUnauthorizedResourceAccessException,
    ],
  }) as const;

const removeResourcePermissionOperation = () =>
  ({
    name: "RemoveResourcePermission",
    method: "DELETE",
    path: "/api/v1/resources/:ResourceId/permissions/:PrincipalId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_RemoveResourcePermissionRequest.mapFields(
        FxStruct_pick(["ResourceId", "PrincipalId"]),
      ),
      query: Schemas_RemoveResourcePermissionRequest.mapFields(
        FxStruct_pick(["PrincipalType"]),
      ).pipe(
        FxSchema_encodeKeys({
          PrincipalType: "type",
        }),
      ),
      headers: Schemas_RemoveResourcePermissionRequest.mapFields(
        FxStruct_pick(["AuthenticationToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AuthenticationToken: "Authentication",
        }),
      ),
    },
    input: Schemas_RemoveResourcePermissionRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      workDocsErrorFailedDependencyException,
      workDocsErrorServiceUnavailableException,
      workDocsErrorUnauthorizedOperationException,
      workDocsErrorUnauthorizedResourceAccessException,
    ],
  }) as const;

const restoreDocumentVersionsOperation = () =>
  ({
    name: "RestoreDocumentVersions",
    method: "POST",
    path: "/api/v1/documentVersions/restore/:DocumentId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_RestoreDocumentVersionsRequest.mapFields(
        FxStruct_pick(["DocumentId"]),
      ),
      headers: Schemas_RestoreDocumentVersionsRequest.mapFields(
        FxStruct_pick(["AuthenticationToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AuthenticationToken: "Authentication",
        }),
      ),
    },
    input: Schemas_RestoreDocumentVersionsRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      workDocsErrorConcurrentModificationException,
      workDocsErrorConflictingOperationException,
      workDocsErrorEntityNotExistsException,
      workDocsErrorFailedDependencyException,
      workDocsErrorInvalidOperationException,
      workDocsErrorProhibitedStateException,
      workDocsErrorUnauthorizedOperationException,
      workDocsErrorUnauthorizedResourceAccessException,
    ],
  }) as const;

const searchResourcesOperation = () =>
  ({
    name: "SearchResources",
    method: "POST",
    path: "/api/v1/search",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_SearchResourcesRequest.mapFields(
        FxStruct_pick(["AuthenticationToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AuthenticationToken: "Authentication",
        }),
      ),
      payload: Schemas_SearchResourcesRequest.mapFields(
        FxStruct_pick([
          "OrderBy",
          "Filters",
          "QueryScopes",
          "AdditionalResponseFields",
          "QueryText",
          "OrganizationId",
          "Limit",
          "Marker",
        ]),
      ),
    },
    input: Schemas_SearchResourcesRequest,
    output: Schemas_SearchResourcesResponseContent,
    errors: [
      workDocsErrorInvalidArgumentException,
      workDocsErrorServiceUnavailableException,
      workDocsErrorUnauthorizedOperationException,
      workDocsErrorUnauthorizedResourceAccessException,
    ],
  }) as const;

const updateDocumentOperation = () =>
  ({
    name: "UpdateDocument",
    method: "PATCH",
    path: "/api/v1/documents/:DocumentId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateDocumentRequest.mapFields(
        FxStruct_pick(["DocumentId"]),
      ),
      headers: Schemas_UpdateDocumentRequest.mapFields(
        FxStruct_pick(["AuthenticationToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AuthenticationToken: "Authentication",
        }),
      ),
      payload: Schemas_UpdateDocumentRequest.mapFields(
        FxStruct_pick(["ResourceState", "ParentFolderId", "Name"]),
      ),
    },
    input: Schemas_UpdateDocumentRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      workDocsErrorConcurrentModificationException,
      workDocsErrorConflictingOperationException,
      workDocsErrorEntityAlreadyExistsException,
      workDocsErrorEntityNotExistsException,
      workDocsErrorFailedDependencyException,
      workDocsErrorLimitExceededException,
      workDocsErrorProhibitedStateException,
      workDocsErrorServiceUnavailableException,
      workDocsErrorUnauthorizedOperationException,
      workDocsErrorUnauthorizedResourceAccessException,
    ],
  }) as const;

const updateDocumentVersionOperation = () =>
  ({
    name: "UpdateDocumentVersion",
    method: "PATCH",
    path: "/api/v1/documents/:DocumentId/versions/:VersionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateDocumentVersionRequest.mapFields(
        FxStruct_pick(["VersionId", "DocumentId"]),
      ),
      headers: Schemas_UpdateDocumentVersionRequest.mapFields(
        FxStruct_pick(["AuthenticationToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AuthenticationToken: "Authentication",
        }),
      ),
      payload: Schemas_UpdateDocumentVersionRequest.mapFields(
        FxStruct_pick(["VersionStatus"]),
      ),
    },
    input: Schemas_UpdateDocumentVersionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      workDocsErrorConcurrentModificationException,
      workDocsErrorEntityNotExistsException,
      workDocsErrorFailedDependencyException,
      workDocsErrorInvalidOperationException,
      workDocsErrorProhibitedStateException,
      workDocsErrorServiceUnavailableException,
      workDocsErrorUnauthorizedOperationException,
      workDocsErrorUnauthorizedResourceAccessException,
    ],
  }) as const;

const updateFolderOperation = () =>
  ({
    name: "UpdateFolder",
    method: "PATCH",
    path: "/api/v1/folders/:FolderId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateFolderRequest.mapFields(
        FxStruct_pick(["FolderId"]),
      ),
      headers: Schemas_UpdateFolderRequest.mapFields(
        FxStruct_pick(["AuthenticationToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AuthenticationToken: "Authentication",
        }),
      ),
      payload: Schemas_UpdateFolderRequest.mapFields(
        FxStruct_pick(["ResourceState", "ParentFolderId", "Name"]),
      ),
    },
    input: Schemas_UpdateFolderRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      workDocsErrorConcurrentModificationException,
      workDocsErrorConflictingOperationException,
      workDocsErrorEntityAlreadyExistsException,
      workDocsErrorEntityNotExistsException,
      workDocsErrorFailedDependencyException,
      workDocsErrorLimitExceededException,
      workDocsErrorProhibitedStateException,
      workDocsErrorServiceUnavailableException,
      workDocsErrorUnauthorizedOperationException,
      workDocsErrorUnauthorizedResourceAccessException,
    ],
  }) as const;

const updateUserOperation = () =>
  ({
    name: "UpdateUser",
    method: "PATCH",
    path: "/api/v1/users/:UserId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateUserRequest.mapFields(FxStruct_pick(["UserId"])),
      headers: Schemas_UpdateUserRequest.mapFields(
        FxStruct_pick(["AuthenticationToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          AuthenticationToken: "Authentication",
        }),
      ),
      payload: Schemas_UpdateUserRequest.mapFields(
        FxStruct_pick([
          "Locale",
          "Type",
          "StorageRule",
          "GrantPoweruserPrivileges",
          "TimeZoneId",
          "GivenName",
          "Surname",
        ]),
      ),
    },
    input: Schemas_UpdateUserRequest,
    output: Schemas_UpdateUserResponseContent,
    errors: [
      workDocsErrorDeactivatingLastSystemUserException,
      workDocsErrorEntityNotExistsException,
      workDocsErrorFailedDependencyException,
      workDocsErrorIllegalUserStateException,
      workDocsErrorInvalidArgumentException,
      workDocsErrorProhibitedStateException,
      workDocsErrorServiceUnavailableException,
      workDocsErrorUnauthorizedOperationException,
      workDocsErrorUnauthorizedResourceAccessException,
    ],
  }) as const;

/** Aborts the upload of the specified document version that was previously initiated by InitiateDocumentVersionUpload. The client should make this call only when it no longer intends to upload the document version, or fails to do so. Success means AWS accepted the request. */
export const makeAbortDocumentVersionUpload = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workDocsService)(abortDocumentVersionUploadOperation()),
  );

/** Activates the specified user. Only active users can access Amazon WorkDocs. */
export const makeActivateUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workDocsService)(activateUserOperation()),
  );

/** Creates a set of permissions for the specified folder or document. The resource permissions are overwritten if the principals already have different permissions. */
export const makeAddResourcePermissions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workDocsService)(addResourcePermissionsOperation()),
  );

/** Adds a new comment to the specified document version. */
export const makeCreateComment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workDocsService)(createCommentOperation()),
  );

/** Adds one or more custom properties to the specified resource (a folder, document, or version). Success means AWS accepted the request. */
export const makeCreateCustomMetadata = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workDocsService)(createCustomMetadataOperation()),
  );

/** Creates a folder with the specified name and parent folder. */
export const makeCreateFolder = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workDocsService)(createFolderOperation()),
  );

/** Adds the specified list of labels to the given resource (a document or folder) Success means AWS accepted the request. */
export const makeCreateLabels = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workDocsService)(createLabelsOperation()),
  );

/** Configure Amazon WorkDocs to use Amazon SNS notifications. The endpoint receives a confirmation message, and must confirm the subscription. */
export const makeCreateNotificationSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workDocsService)(
      createNotificationSubscriptionOperation(),
    ),
  );

/** Creates a user in a Simple AD or Microsoft AD directory. The status of a newly created user is "ACTIVE". New users can access Amazon WorkDocs. */
export const makeCreateUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workDocsService)(createUserOperation()),
  );

/** Deactivates the specified user, which revokes the user's access to Amazon WorkDocs. Success means AWS accepted the request. */
export const makeDeactivateUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workDocsService)(deactivateUserOperation()),
  );

/** Deletes the specified comment from the document version. Success means AWS accepted the request. */
export const makeDeleteComment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workDocsService)(deleteCommentOperation()),
  );

/** Deletes custom metadata from the specified resource. Success means AWS accepted the request. */
export const makeDeleteCustomMetadata = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workDocsService)(deleteCustomMetadataOperation()),
  );

/** Permanently deletes the specified document and its associated metadata. Success means AWS accepted the request. */
export const makeDeleteDocument = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workDocsService)(deleteDocumentOperation()),
  );

/** Deletes a specific version of a document. Success means AWS accepted the request. */
export const makeDeleteDocumentVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workDocsService)(deleteDocumentVersionOperation()),
  );

/** Permanently deletes the specified folder and its contents. Success means AWS accepted the request. */
export const makeDeleteFolder = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workDocsService)(deleteFolderOperation()),
  );

/** Deletes the contents of the specified folder. Success means AWS accepted the request. */
export const makeDeleteFolderContents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workDocsService)(deleteFolderContentsOperation()),
  );

/** Deletes the specified list of labels from a resource. Success means AWS accepted the request. */
export const makeDeleteLabels = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workDocsService)(deleteLabelsOperation()),
  );

/** Deletes the specified subscription from the specified organization. Success means AWS accepted the request. */
export const makeDeleteNotificationSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workDocsService)(
      deleteNotificationSubscriptionOperation(),
    ),
  );

/** Deletes the specified user from a Simple AD or Microsoft AD directory. Success means AWS accepted the request. */
export const makeDeleteUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workDocsService)(deleteUserOperation()),
  );

/** Describes the user activities in a specified time period. This call returns one page. Use describeActivitiesPages to read subsequent pages. */
export const makeDescribeActivities = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workDocsService)(describeActivitiesOperation()),
  );

/** List all the comments for the specified document version. This call returns one page. Use describeCommentsPages to read subsequent pages. */
export const makeDescribeComments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workDocsService)(describeCommentsOperation()),
  );

/** Retrieves the document versions for the specified document. This call returns one page. Use describeDocumentVersionsPages to read subsequent pages. */
export const makeDescribeDocumentVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workDocsService)(describeDocumentVersionsOperation()),
  );

/** Describes the contents of the specified folder, including its documents and subfolders. This call returns one page. Use describeFolderContentsPages to read subsequent pages. */
export const makeDescribeFolderContents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workDocsService)(describeFolderContentsOperation()),
  );

/** Describes the groups specified by the query. Groups are defined by the underlying Active Directory. This call returns one page. Use describeGroupsPages to read subsequent pages. */
export const makeDescribeGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workDocsService)(describeGroupsOperation()),
  );

/** Lists the specified notification subscriptions. This call returns one page. Use describeNotificationSubscriptionsPages to read subsequent pages. */
export const makeDescribeNotificationSubscriptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workDocsService)(
      describeNotificationSubscriptionsOperation(),
    ),
  );

/** Describes the permissions of a specified resource. This call returns one page. Use describeResourcePermissionsPages to read subsequent pages. */
export const makeDescribeResourcePermissions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workDocsService)(describeResourcePermissionsOperation()),
  );

/** Describes the current user's special folders; the RootFolder and the RecycleBin. RootFolder is the root of user's files and folders and RecycleBin is the root of recycled items. This is not a valid action for SigV4 (administrative API) clients. This call returns one page. Use describeRootFoldersPages to read subsequent pages. */
export const makeDescribeRootFolders = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workDocsService)(describeRootFoldersOperation()),
  );

/** Describes the specified users. You can describe all users or filter the results (for example, by status or organization). This call returns one page. Use describeUsersPages to read subsequent pages. */
export const makeDescribeUsers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workDocsService)(describeUsersOperation()),
  );

/** Retrieves details of the current user for whom the authentication token was generated. This is not a valid action for SigV4 (administrative API) clients. */
export const makeGetCurrentUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workDocsService)(getCurrentUserOperation()),
  );

/** Retrieves details of a document. */
export const makeGetDocument = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workDocsService)(getDocumentOperation()),
  );

/** Retrieves the path information (the hierarchy from the root folder) for the requested document. */
export const makeGetDocumentPath = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workDocsService)(getDocumentPathOperation()),
  );

/** Retrieves version metadata for the specified document. */
export const makeGetDocumentVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workDocsService)(getDocumentVersionOperation()),
  );

/** Retrieves the metadata of the specified folder. */
export const makeGetFolder = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workDocsService)(getFolderOperation()),
  );

/** Retrieves the path information (the hierarchy from the root folder) for the specified folder. */
export const makeGetFolderPath = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workDocsService)(getFolderPathOperation()),
  );

/** Retrieves a collection of resources, including folders and documents. The only CollectionType supported is SHARED_WITH_ME. */
export const makeGetResources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workDocsService)(getResourcesOperation()),
  );

/** Creates a new document object and version object. */
export const makeInitiateDocumentVersionUpload = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workDocsService)(
      initiateDocumentVersionUploadOperation(),
    ),
  );

/** Removes all the permissions from the specified resource. Success means AWS accepted the request. */
export const makeRemoveAllResourcePermissions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workDocsService)(removeAllResourcePermissionsOperation()),
  );

/** Removes the permission for the specified principal from the specified resource. Success means AWS accepted the request. */
export const makeRemoveResourcePermission = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workDocsService)(removeResourcePermissionOperation()),
  );

/** Recovers a deleted version of an Amazon WorkDocs document. Success means AWS accepted the request. */
export const makeRestoreDocumentVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workDocsService)(restoreDocumentVersionsOperation()),
  );

/** Searches metadata and the content of folders, documents, document versions, and comments. This call returns one page. Use searchResourcesPages to read subsequent pages. */
export const makeSearchResources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workDocsService)(searchResourcesOperation()),
  );

/** Updates the specified attributes of a document. The user must have access to both the document and its parent folder, if applicable. Success means AWS accepted the request. */
export const makeUpdateDocument = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workDocsService)(updateDocumentOperation()),
  );

/** Changes the status of the document version to ACTIVE. Success means AWS accepted the request. */
export const makeUpdateDocumentVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workDocsService)(updateDocumentVersionOperation()),
  );

/** Updates the specified attributes of the specified folder. The user must have access to both the folder and its parent folder, if applicable. Success means AWS accepted the request. */
export const makeUpdateFolder = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workDocsService)(updateFolderOperation()),
  );

/** Updates the specified attributes of the specified user, and grants or revokes administrative privileges to the Amazon WorkDocs site. */
export const makeUpdateUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workDocsService)(updateUserOperation()),
  );

/** The makeWorkDocsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeWorkDocsClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(workDocsService);
    const bindOperationPages = aws.bindOperationPages(workDocsService);
    const describeActivitiesOperationDefinition = describeActivitiesOperation();
    const describeCommentsOperationDefinition = describeCommentsOperation();
    const describeDocumentVersionsOperationDefinition =
      describeDocumentVersionsOperation();
    const describeFolderContentsOperationDefinition =
      describeFolderContentsOperation();
    const describeGroupsOperationDefinition = describeGroupsOperation();
    const describeNotificationSubscriptionsOperationDefinition =
      describeNotificationSubscriptionsOperation();
    const describeResourcePermissionsOperationDefinition =
      describeResourcePermissionsOperation();
    const describeRootFoldersOperationDefinition =
      describeRootFoldersOperation();
    const describeUsersOperationDefinition = describeUsersOperation();
    const searchResourcesOperationDefinition = searchResourcesOperation();
    return {
      /** Aborts the upload of the specified document version that was previously initiated by InitiateDocumentVersionUpload. The client should make this call only when it no longer intends to upload the document version, or fails to do so. Success means AWS accepted the request. */
      abortDocumentVersionUpload: bindOperation(
        abortDocumentVersionUploadOperation(),
      ),
      /** Activates the specified user. Only active users can access Amazon WorkDocs. */
      activateUser: bindOperation(activateUserOperation()),
      /** Creates a set of permissions for the specified folder or document. The resource permissions are overwritten if the principals already have different permissions. */
      addResourcePermissions: bindOperation(addResourcePermissionsOperation()),
      /** Adds a new comment to the specified document version. */
      createComment: bindOperation(createCommentOperation()),
      /** Adds one or more custom properties to the specified resource (a folder, document, or version). Success means AWS accepted the request. */
      createCustomMetadata: bindOperation(createCustomMetadataOperation()),
      /** Creates a folder with the specified name and parent folder. */
      createFolder: bindOperation(createFolderOperation()),
      /** Adds the specified list of labels to the given resource (a document or folder) Success means AWS accepted the request. */
      createLabels: bindOperation(createLabelsOperation()),
      /** Configure Amazon WorkDocs to use Amazon SNS notifications. The endpoint receives a confirmation message, and must confirm the subscription. */
      createNotificationSubscription: bindOperation(
        createNotificationSubscriptionOperation(),
      ),
      /** Creates a user in a Simple AD or Microsoft AD directory. The status of a newly created user is "ACTIVE". New users can access Amazon WorkDocs. */
      createUser: bindOperation(createUserOperation()),
      /** Deactivates the specified user, which revokes the user's access to Amazon WorkDocs. Success means AWS accepted the request. */
      deactivateUser: bindOperation(deactivateUserOperation()),
      /** Deletes the specified comment from the document version. Success means AWS accepted the request. */
      deleteComment: bindOperation(deleteCommentOperation()),
      /** Deletes custom metadata from the specified resource. Success means AWS accepted the request. */
      deleteCustomMetadata: bindOperation(deleteCustomMetadataOperation()),
      /** Permanently deletes the specified document and its associated metadata. Success means AWS accepted the request. */
      deleteDocument: bindOperation(deleteDocumentOperation()),
      /** Deletes a specific version of a document. Success means AWS accepted the request. */
      deleteDocumentVersion: bindOperation(deleteDocumentVersionOperation()),
      /** Permanently deletes the specified folder and its contents. Success means AWS accepted the request. */
      deleteFolder: bindOperation(deleteFolderOperation()),
      /** Deletes the contents of the specified folder. Success means AWS accepted the request. */
      deleteFolderContents: bindOperation(deleteFolderContentsOperation()),
      /** Deletes the specified list of labels from a resource. Success means AWS accepted the request. */
      deleteLabels: bindOperation(deleteLabelsOperation()),
      /** Deletes the specified subscription from the specified organization. Success means AWS accepted the request. */
      deleteNotificationSubscription: bindOperation(
        deleteNotificationSubscriptionOperation(),
      ),
      /** Deletes the specified user from a Simple AD or Microsoft AD directory. Success means AWS accepted the request. */
      deleteUser: bindOperation(deleteUserOperation()),
      /** Describes the user activities in a specified time period. This call returns one page. Use describeActivitiesPages to read subsequent pages. */
      describeActivities: bindOperation(describeActivitiesOperationDefinition),
      /** List all the comments for the specified document version. This call returns one page. Use describeCommentsPages to read subsequent pages. */
      describeComments: bindOperation(describeCommentsOperationDefinition),
      /** Retrieves the document versions for the specified document. This call returns one page. Use describeDocumentVersionsPages to read subsequent pages. */
      describeDocumentVersions: bindOperation(
        describeDocumentVersionsOperationDefinition,
      ),
      /** Describes the contents of the specified folder, including its documents and subfolders. This call returns one page. Use describeFolderContentsPages to read subsequent pages. */
      describeFolderContents: bindOperation(
        describeFolderContentsOperationDefinition,
      ),
      /** Describes the groups specified by the query. Groups are defined by the underlying Active Directory. This call returns one page. Use describeGroupsPages to read subsequent pages. */
      describeGroups: bindOperation(describeGroupsOperationDefinition),
      /** Lists the specified notification subscriptions. This call returns one page. Use describeNotificationSubscriptionsPages to read subsequent pages. */
      describeNotificationSubscriptions: bindOperation(
        describeNotificationSubscriptionsOperationDefinition,
      ),
      /** Describes the permissions of a specified resource. This call returns one page. Use describeResourcePermissionsPages to read subsequent pages. */
      describeResourcePermissions: bindOperation(
        describeResourcePermissionsOperationDefinition,
      ),
      /** Describes the current user's special folders; the RootFolder and the RecycleBin. RootFolder is the root of user's files and folders and RecycleBin is the root of recycled items. This is not a valid action for SigV4 (administrative API) clients. This call returns one page. Use describeRootFoldersPages to read subsequent pages. */
      describeRootFolders: bindOperation(
        describeRootFoldersOperationDefinition,
      ),
      /** Describes the specified users. You can describe all users or filter the results (for example, by status or organization). This call returns one page. Use describeUsersPages to read subsequent pages. */
      describeUsers: bindOperation(describeUsersOperationDefinition),
      /** Retrieves details of the current user for whom the authentication token was generated. This is not a valid action for SigV4 (administrative API) clients. */
      getCurrentUser: bindOperation(getCurrentUserOperation()),
      /** Retrieves details of a document. */
      getDocument: bindOperation(getDocumentOperation()),
      /** Retrieves the path information (the hierarchy from the root folder) for the requested document. */
      getDocumentPath: bindOperation(getDocumentPathOperation()),
      /** Retrieves version metadata for the specified document. */
      getDocumentVersion: bindOperation(getDocumentVersionOperation()),
      /** Retrieves the metadata of the specified folder. */
      getFolder: bindOperation(getFolderOperation()),
      /** Retrieves the path information (the hierarchy from the root folder) for the specified folder. */
      getFolderPath: bindOperation(getFolderPathOperation()),
      /** Retrieves a collection of resources, including folders and documents. The only CollectionType supported is SHARED_WITH_ME. */
      getResources: bindOperation(getResourcesOperation()),
      /** Creates a new document object and version object. */
      initiateDocumentVersionUpload: bindOperation(
        initiateDocumentVersionUploadOperation(),
      ),
      /** Removes all the permissions from the specified resource. Success means AWS accepted the request. */
      removeAllResourcePermissions: bindOperation(
        removeAllResourcePermissionsOperation(),
      ),
      /** Removes the permission for the specified principal from the specified resource. Success means AWS accepted the request. */
      removeResourcePermission: bindOperation(
        removeResourcePermissionOperation(),
      ),
      /** Recovers a deleted version of an Amazon WorkDocs document. Success means AWS accepted the request. */
      restoreDocumentVersions: bindOperation(
        restoreDocumentVersionsOperation(),
      ),
      /** Searches metadata and the content of folders, documents, document versions, and comments. This call returns one page. Use searchResourcesPages to read subsequent pages. */
      searchResources: bindOperation(searchResourcesOperationDefinition),
      /** Updates the specified attributes of a document. The user must have access to both the document and its parent folder, if applicable. Success means AWS accepted the request. */
      updateDocument: bindOperation(updateDocumentOperation()),
      /** Changes the status of the document version to ACTIVE. Success means AWS accepted the request. */
      updateDocumentVersion: bindOperation(updateDocumentVersionOperation()),
      /** Updates the specified attributes of the specified folder. The user must have access to both the folder and its parent folder, if applicable. Success means AWS accepted the request. */
      updateFolder: bindOperation(updateFolderOperation()),
      /** Updates the specified attributes of the specified user, and grants or revokes administrative privileges to the Amazon WorkDocs site. */
      updateUser: bindOperation(updateUserOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeActivitiesPages: bindOperationPages(
        describeActivitiesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeCommentsPages: bindOperationPages(
        describeCommentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeDocumentVersionsPages: bindOperationPages(
        describeDocumentVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeFolderContentsPages: bindOperationPages(
        describeFolderContentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeGroupsPages: bindOperationPages(
        describeGroupsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeNotificationSubscriptionsPages: bindOperationPages(
        describeNotificationSubscriptionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeResourcePermissionsPages: bindOperationPages(
        describeResourcePermissionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeRootFoldersPages: bindOperationPages(
        describeRootFoldersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeUsersPages: bindOperationPages(describeUsersOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      searchResourcesPages: bindOperationPages(
        searchResourcesOperationDefinition,
      ),
    };
  },
);
