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
  AddFacetToObjectRequest as Schemas_AddFacetToObjectRequest,
  ApplySchemaRequest as Schemas_ApplySchemaRequest,
  ApplySchemaResponseContent as Schemas_ApplySchemaResponseContent,
  AttachObjectRequest as Schemas_AttachObjectRequest,
  AttachObjectResponseContent as Schemas_AttachObjectResponseContent,
  AttachPolicyRequest as Schemas_AttachPolicyRequest,
  AttachToIndexRequest as Schemas_AttachToIndexRequest,
  AttachToIndexResponseContent as Schemas_AttachToIndexResponseContent,
  AttachTypedLinkRequest as Schemas_AttachTypedLinkRequest,
  AttachTypedLinkResponseContent as Schemas_AttachTypedLinkResponseContent,
  BatchReadRequest as Schemas_BatchReadRequest,
  BatchReadResponseContent as Schemas_BatchReadResponseContent,
  BatchWriteException as Schemas_BatchWriteException,
  BatchWriteRequest as Schemas_BatchWriteRequest,
  BatchWriteResponseContent as Schemas_BatchWriteResponseContent,
  CannotListParentOfRootException as Schemas_CannotListParentOfRootException,
  CreateDirectoryRequest as Schemas_CreateDirectoryRequest,
  CreateDirectoryResponseContent as Schemas_CreateDirectoryResponseContent,
  CreateFacetRequest as Schemas_CreateFacetRequest,
  CreateIndexRequest as Schemas_CreateIndexRequest,
  CreateIndexResponseContent as Schemas_CreateIndexResponseContent,
  CreateObjectRequest as Schemas_CreateObjectRequest,
  CreateObjectResponseContent as Schemas_CreateObjectResponseContent,
  CreateSchemaRequest as Schemas_CreateSchemaRequest,
  CreateSchemaResponseContent as Schemas_CreateSchemaResponseContent,
  CreateTypedLinkFacetRequest as Schemas_CreateTypedLinkFacetRequest,
  DeleteDirectoryRequest as Schemas_DeleteDirectoryRequest,
  DeleteDirectoryResponseContent as Schemas_DeleteDirectoryResponseContent,
  DeleteFacetRequest as Schemas_DeleteFacetRequest,
  DeleteObjectRequest as Schemas_DeleteObjectRequest,
  DeleteSchemaRequest as Schemas_DeleteSchemaRequest,
  DeleteSchemaResponseContent as Schemas_DeleteSchemaResponseContent,
  DeleteTypedLinkFacetRequest as Schemas_DeleteTypedLinkFacetRequest,
  DetachFromIndexRequest as Schemas_DetachFromIndexRequest,
  DetachFromIndexResponseContent as Schemas_DetachFromIndexResponseContent,
  DetachObjectRequest as Schemas_DetachObjectRequest,
  DetachObjectResponseContent as Schemas_DetachObjectResponseContent,
  DetachPolicyRequest as Schemas_DetachPolicyRequest,
  DetachTypedLinkRequest as Schemas_DetachTypedLinkRequest,
  DirectoryAlreadyExistsException as Schemas_DirectoryAlreadyExistsException,
  DirectoryDeletedException as Schemas_DirectoryDeletedException,
  DirectoryNotDisabledException as Schemas_DirectoryNotDisabledException,
  DirectoryNotEnabledException as Schemas_DirectoryNotEnabledException,
  DisableDirectoryRequest as Schemas_DisableDirectoryRequest,
  DisableDirectoryResponseContent as Schemas_DisableDirectoryResponseContent,
  EnableDirectoryRequest as Schemas_EnableDirectoryRequest,
  EnableDirectoryResponseContent as Schemas_EnableDirectoryResponseContent,
  FacetAlreadyExistsException as Schemas_FacetAlreadyExistsException,
  FacetInUseException as Schemas_FacetInUseException,
  FacetNotFoundException as Schemas_FacetNotFoundException,
  FacetValidationException as Schemas_FacetValidationException,
  GetAppliedSchemaVersionRequest as Schemas_GetAppliedSchemaVersionRequest,
  GetAppliedSchemaVersionResponseContent as Schemas_GetAppliedSchemaVersionResponseContent,
  GetDirectoryRequest as Schemas_GetDirectoryRequest,
  GetDirectoryResponseContent as Schemas_GetDirectoryResponseContent,
  GetFacetRequest as Schemas_GetFacetRequest,
  GetFacetResponseContent as Schemas_GetFacetResponseContent,
  GetLinkAttributesRequest as Schemas_GetLinkAttributesRequest,
  GetLinkAttributesResponseContent as Schemas_GetLinkAttributesResponseContent,
  GetObjectAttributesRequest as Schemas_GetObjectAttributesRequest,
  GetObjectAttributesResponseContent as Schemas_GetObjectAttributesResponseContent,
  GetObjectInformationRequest as Schemas_GetObjectInformationRequest,
  GetObjectInformationResponseContent as Schemas_GetObjectInformationResponseContent,
  GetSchemaAsJsonRequest as Schemas_GetSchemaAsJsonRequest,
  GetSchemaAsJsonResponseContent as Schemas_GetSchemaAsJsonResponseContent,
  GetTypedLinkFacetInformationRequest as Schemas_GetTypedLinkFacetInformationRequest,
  GetTypedLinkFacetInformationResponseContent as Schemas_GetTypedLinkFacetInformationResponseContent,
  IncompatibleSchemaException as Schemas_IncompatibleSchemaException,
  IndexedAttributeMissingException as Schemas_IndexedAttributeMissingException,
  InternalServiceException as Schemas_InternalServiceException,
  InvalidArnException as Schemas_InvalidArnException,
  InvalidAttachmentException as Schemas_InvalidAttachmentException,
  InvalidFacetUpdateException as Schemas_InvalidFacetUpdateException,
  InvalidNextTokenException as Schemas_InvalidNextTokenException,
  InvalidRuleException as Schemas_InvalidRuleException,
  InvalidSchemaDocException as Schemas_InvalidSchemaDocException,
  InvalidTaggingRequestException as Schemas_InvalidTaggingRequestException,
  LimitExceededException as Schemas_LimitExceededException,
  LinkNameAlreadyInUseException as Schemas_LinkNameAlreadyInUseException,
  ListAppliedSchemaArnsRequest as Schemas_ListAppliedSchemaArnsRequest,
  ListAppliedSchemaArnsResponseContent as Schemas_ListAppliedSchemaArnsResponseContent,
  ListAttachedIndicesRequest as Schemas_ListAttachedIndicesRequest,
  ListAttachedIndicesResponseContent as Schemas_ListAttachedIndicesResponseContent,
  ListDevelopmentSchemaArnsRequest as Schemas_ListDevelopmentSchemaArnsRequest,
  ListDevelopmentSchemaArnsResponseContent as Schemas_ListDevelopmentSchemaArnsResponseContent,
  ListDirectoriesRequest as Schemas_ListDirectoriesRequest,
  ListDirectoriesResponseContent as Schemas_ListDirectoriesResponseContent,
  ListFacetAttributesRequest as Schemas_ListFacetAttributesRequest,
  ListFacetAttributesResponseContent as Schemas_ListFacetAttributesResponseContent,
  ListFacetNamesRequest as Schemas_ListFacetNamesRequest,
  ListFacetNamesResponseContent as Schemas_ListFacetNamesResponseContent,
  ListIncomingTypedLinksRequest as Schemas_ListIncomingTypedLinksRequest,
  ListIncomingTypedLinksResponseContent as Schemas_ListIncomingTypedLinksResponseContent,
  ListIndexRequest as Schemas_ListIndexRequest,
  ListIndexResponseContent as Schemas_ListIndexResponseContent,
  ListManagedSchemaArnsRequest as Schemas_ListManagedSchemaArnsRequest,
  ListManagedSchemaArnsResponseContent as Schemas_ListManagedSchemaArnsResponseContent,
  ListObjectAttributesRequest as Schemas_ListObjectAttributesRequest,
  ListObjectAttributesResponseContent as Schemas_ListObjectAttributesResponseContent,
  ListObjectChildrenRequest as Schemas_ListObjectChildrenRequest,
  ListObjectChildrenResponseContent as Schemas_ListObjectChildrenResponseContent,
  ListObjectParentPathsRequest as Schemas_ListObjectParentPathsRequest,
  ListObjectParentPathsResponseContent as Schemas_ListObjectParentPathsResponseContent,
  ListObjectParentsRequest as Schemas_ListObjectParentsRequest,
  ListObjectParentsResponseContent as Schemas_ListObjectParentsResponseContent,
  ListObjectPoliciesRequest as Schemas_ListObjectPoliciesRequest,
  ListObjectPoliciesResponseContent as Schemas_ListObjectPoliciesResponseContent,
  ListOutgoingTypedLinksRequest as Schemas_ListOutgoingTypedLinksRequest,
  ListOutgoingTypedLinksResponseContent as Schemas_ListOutgoingTypedLinksResponseContent,
  ListPolicyAttachmentsRequest as Schemas_ListPolicyAttachmentsRequest,
  ListPolicyAttachmentsResponseContent as Schemas_ListPolicyAttachmentsResponseContent,
  ListPublishedSchemaArnsRequest as Schemas_ListPublishedSchemaArnsRequest,
  ListPublishedSchemaArnsResponseContent as Schemas_ListPublishedSchemaArnsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ListTypedLinkFacetAttributesRequest as Schemas_ListTypedLinkFacetAttributesRequest,
  ListTypedLinkFacetAttributesResponseContent as Schemas_ListTypedLinkFacetAttributesResponseContent,
  ListTypedLinkFacetNamesRequest as Schemas_ListTypedLinkFacetNamesRequest,
  ListTypedLinkFacetNamesResponseContent as Schemas_ListTypedLinkFacetNamesResponseContent,
  LookupPolicyRequest as Schemas_LookupPolicyRequest,
  LookupPolicyResponseContent as Schemas_LookupPolicyResponseContent,
  NotIndexException as Schemas_NotIndexException,
  NotNodeException as Schemas_NotNodeException,
  NotPolicyException as Schemas_NotPolicyException,
  ObjectAlreadyDetachedException as Schemas_ObjectAlreadyDetachedException,
  ObjectNotDetachedException as Schemas_ObjectNotDetachedException,
  PublishSchemaRequest as Schemas_PublishSchemaRequest,
  PublishSchemaResponseContent as Schemas_PublishSchemaResponseContent,
  PutSchemaFromJsonRequest as Schemas_PutSchemaFromJsonRequest,
  PutSchemaFromJsonResponseContent as Schemas_PutSchemaFromJsonResponseContent,
  RemoveFacetFromObjectRequest as Schemas_RemoveFacetFromObjectRequest,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  RetryableConflictException as Schemas_RetryableConflictException,
  SchemaAlreadyExistsException as Schemas_SchemaAlreadyExistsException,
  SchemaAlreadyPublishedException as Schemas_SchemaAlreadyPublishedException,
  StillContainsLinksException as Schemas_StillContainsLinksException,
  TagResourceRequest as Schemas_TagResourceRequest,
  UnsupportedIndexTypeException as Schemas_UnsupportedIndexTypeException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateFacetRequest as Schemas_UpdateFacetRequest,
  UpdateLinkAttributesRequest as Schemas_UpdateLinkAttributesRequest,
  UpdateObjectAttributesRequest as Schemas_UpdateObjectAttributesRequest,
  UpdateObjectAttributesResponseContent as Schemas_UpdateObjectAttributesResponseContent,
  UpdateSchemaRequest as Schemas_UpdateSchemaRequest,
  UpdateSchemaResponseContent as Schemas_UpdateSchemaResponseContent,
  UpdateTypedLinkFacetRequest as Schemas_UpdateTypedLinkFacetRequest,
  UpgradeAppliedSchemaRequest as Schemas_UpgradeAppliedSchemaRequest,
  UpgradeAppliedSchemaResponseContent as Schemas_UpgradeAppliedSchemaResponseContent,
  UpgradePublishedSchemaRequest as Schemas_UpgradePublishedSchemaRequest,
  UpgradePublishedSchemaResponseContent as Schemas_UpgradePublishedSchemaResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const cloudDirectoryService: AwsServiceDefinition = {
  service: "com.amazonaws.clouddirectory#AmazonCloudDirectory_20170111",
  version: "2017-01-11",
  protocol: "restJson1",
  signingName: "clouddirectory",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://clouddirectory.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://clouddirectory.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://clouddirectory.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://clouddirectory.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://clouddirectory.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://clouddirectory.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://clouddirectory-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://clouddirectory.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://clouddirectory-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://clouddirectory-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://clouddirectory-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://clouddirectory-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://clouddirectory-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://clouddirectory.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://clouddirectory.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://clouddirectory.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://clouddirectory.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://clouddirectory.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://clouddirectory.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://clouddirectory-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://clouddirectory-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://clouddirectory-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://clouddirectory-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://clouddirectory-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://clouddirectory-fips.{region}.api.amazonwebservices.eu",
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

const cloudDirectoryErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const cloudDirectoryErrorDirectoryNotEnabledException = {
  name: "DirectoryNotEnabledException",
  retryable: null,
  schema: Schemas_DirectoryNotEnabledException,
};

const cloudDirectoryErrorFacetValidationException = {
  name: "FacetValidationException",
  retryable: null,
  schema: Schemas_FacetValidationException,
};

const cloudDirectoryErrorInternalServiceException = {
  name: "InternalServiceException",
  retryable: null,
  schema: Schemas_InternalServiceException,
};

const cloudDirectoryErrorInvalidArnException = {
  name: "InvalidArnException",
  retryable: null,
  schema: Schemas_InvalidArnException,
};

const cloudDirectoryErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const cloudDirectoryErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const cloudDirectoryErrorRetryableConflictException = {
  name: "RetryableConflictException",
  retryable: null,
  schema: Schemas_RetryableConflictException,
};

const cloudDirectoryErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const cloudDirectoryErrorInvalidAttachmentException = {
  name: "InvalidAttachmentException",
  retryable: null,
  schema: Schemas_InvalidAttachmentException,
};

const cloudDirectoryErrorSchemaAlreadyExistsException = {
  name: "SchemaAlreadyExistsException",
  retryable: null,
  schema: Schemas_SchemaAlreadyExistsException,
};

const cloudDirectoryErrorLinkNameAlreadyInUseException = {
  name: "LinkNameAlreadyInUseException",
  retryable: null,
  schema: Schemas_LinkNameAlreadyInUseException,
};

const cloudDirectoryErrorNotPolicyException = {
  name: "NotPolicyException",
  retryable: null,
  schema: Schemas_NotPolicyException,
};

const cloudDirectoryErrorIndexedAttributeMissingException = {
  name: "IndexedAttributeMissingException",
  retryable: null,
  schema: Schemas_IndexedAttributeMissingException,
};

const cloudDirectoryErrorNotIndexException = {
  name: "NotIndexException",
  retryable: null,
  schema: Schemas_NotIndexException,
};

const cloudDirectoryErrorBatchWriteException = {
  name: "BatchWriteException",
  retryable: null,
  schema: Schemas_BatchWriteException,
};

const cloudDirectoryErrorDirectoryAlreadyExistsException = {
  name: "DirectoryAlreadyExistsException",
  retryable: null,
  schema: Schemas_DirectoryAlreadyExistsException,
};

const cloudDirectoryErrorFacetAlreadyExistsException = {
  name: "FacetAlreadyExistsException",
  retryable: null,
  schema: Schemas_FacetAlreadyExistsException,
};

const cloudDirectoryErrorInvalidRuleException = {
  name: "InvalidRuleException",
  retryable: null,
  schema: Schemas_InvalidRuleException,
};

const cloudDirectoryErrorUnsupportedIndexTypeException = {
  name: "UnsupportedIndexTypeException",
  retryable: null,
  schema: Schemas_UnsupportedIndexTypeException,
};

const cloudDirectoryErrorDirectoryDeletedException = {
  name: "DirectoryDeletedException",
  retryable: null,
  schema: Schemas_DirectoryDeletedException,
};

const cloudDirectoryErrorDirectoryNotDisabledException = {
  name: "DirectoryNotDisabledException",
  retryable: null,
  schema: Schemas_DirectoryNotDisabledException,
};

const cloudDirectoryErrorFacetInUseException = {
  name: "FacetInUseException",
  retryable: null,
  schema: Schemas_FacetInUseException,
};

const cloudDirectoryErrorFacetNotFoundException = {
  name: "FacetNotFoundException",
  retryable: null,
  schema: Schemas_FacetNotFoundException,
};

const cloudDirectoryErrorObjectNotDetachedException = {
  name: "ObjectNotDetachedException",
  retryable: null,
  schema: Schemas_ObjectNotDetachedException,
};

const cloudDirectoryErrorStillContainsLinksException = {
  name: "StillContainsLinksException",
  retryable: null,
  schema: Schemas_StillContainsLinksException,
};

const cloudDirectoryErrorObjectAlreadyDetachedException = {
  name: "ObjectAlreadyDetachedException",
  retryable: null,
  schema: Schemas_ObjectAlreadyDetachedException,
};

const cloudDirectoryErrorNotNodeException = {
  name: "NotNodeException",
  retryable: null,
  schema: Schemas_NotNodeException,
};

const cloudDirectoryErrorInvalidNextTokenException = {
  name: "InvalidNextTokenException",
  retryable: null,
  schema: Schemas_InvalidNextTokenException,
};

const cloudDirectoryErrorCannotListParentOfRootException = {
  name: "CannotListParentOfRootException",
  retryable: null,
  schema: Schemas_CannotListParentOfRootException,
};

const cloudDirectoryErrorInvalidTaggingRequestException = {
  name: "InvalidTaggingRequestException",
  retryable: null,
  schema: Schemas_InvalidTaggingRequestException,
};

const cloudDirectoryErrorSchemaAlreadyPublishedException = {
  name: "SchemaAlreadyPublishedException",
  retryable: null,
  schema: Schemas_SchemaAlreadyPublishedException,
};

const cloudDirectoryErrorInvalidSchemaDocException = {
  name: "InvalidSchemaDocException",
  retryable: null,
  schema: Schemas_InvalidSchemaDocException,
};

const cloudDirectoryErrorInvalidFacetUpdateException = {
  name: "InvalidFacetUpdateException",
  retryable: null,
  schema: Schemas_InvalidFacetUpdateException,
};

const cloudDirectoryErrorIncompatibleSchemaException = {
  name: "IncompatibleSchemaException",
  retryable: null,
  schema: Schemas_IncompatibleSchemaException,
};

const addFacetToObjectOperation = () =>
  ({
    name: "AddFacetToObject",
    method: "PUT",
    path: "/amazonclouddirectory/2017-01-11/object/facets",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_AddFacetToObjectRequest.mapFields(
        FxStruct_pick(["DirectoryArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          DirectoryArn: "x-amz-data-partition",
        }),
      ),
      payload: Schemas_AddFacetToObjectRequest.mapFields(
        FxStruct_pick([
          "SchemaFacet",
          "ObjectReference",
          "ObjectAttributeList",
        ]),
      ),
    },
    input: Schemas_AddFacetToObjectRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorDirectoryNotEnabledException,
      cloudDirectoryErrorFacetValidationException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const applySchemaOperation = () =>
  ({
    name: "ApplySchema",
    method: "PUT",
    path: "/amazonclouddirectory/2017-01-11/schema/apply",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_ApplySchemaRequest.mapFields(
        FxStruct_pick(["DirectoryArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          DirectoryArn: "x-amz-data-partition",
        }),
      ),
      payload: Schemas_ApplySchemaRequest.mapFields(
        FxStruct_pick(["PublishedSchemaArn"]),
      ),
    },
    input: Schemas_ApplySchemaRequest,
    output: Schemas_ApplySchemaResponseContent,
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorInvalidAttachmentException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorSchemaAlreadyExistsException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const attachObjectOperation = () =>
  ({
    name: "AttachObject",
    method: "PUT",
    path: "/amazonclouddirectory/2017-01-11/object/attach",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_AttachObjectRequest.mapFields(
        FxStruct_pick(["DirectoryArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          DirectoryArn: "x-amz-data-partition",
        }),
      ),
      payload: Schemas_AttachObjectRequest.mapFields(
        FxStruct_pick(["LinkName", "ParentReference", "ChildReference"]),
      ),
    },
    input: Schemas_AttachObjectRequest,
    output: Schemas_AttachObjectResponseContent,
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorDirectoryNotEnabledException,
      cloudDirectoryErrorFacetValidationException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorInvalidAttachmentException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorLinkNameAlreadyInUseException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const attachPolicyOperation = () =>
  ({
    name: "AttachPolicy",
    method: "PUT",
    path: "/amazonclouddirectory/2017-01-11/policy/attach",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_AttachPolicyRequest.mapFields(
        FxStruct_pick(["DirectoryArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          DirectoryArn: "x-amz-data-partition",
        }),
      ),
      payload: Schemas_AttachPolicyRequest.mapFields(
        FxStruct_pick(["ObjectReference", "PolicyReference"]),
      ),
    },
    input: Schemas_AttachPolicyRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorDirectoryNotEnabledException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorNotPolicyException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const attachToIndexOperation = () =>
  ({
    name: "AttachToIndex",
    method: "PUT",
    path: "/amazonclouddirectory/2017-01-11/index/attach",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_AttachToIndexRequest.mapFields(
        FxStruct_pick(["DirectoryArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          DirectoryArn: "x-amz-data-partition",
        }),
      ),
      payload: Schemas_AttachToIndexRequest.mapFields(
        FxStruct_pick(["TargetReference", "IndexReference"]),
      ),
    },
    input: Schemas_AttachToIndexRequest,
    output: Schemas_AttachToIndexResponseContent,
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorDirectoryNotEnabledException,
      cloudDirectoryErrorIndexedAttributeMissingException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorInvalidAttachmentException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorLinkNameAlreadyInUseException,
      cloudDirectoryErrorNotIndexException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const attachTypedLinkOperation = () =>
  ({
    name: "AttachTypedLink",
    method: "PUT",
    path: "/amazonclouddirectory/2017-01-11/typedlink/attach",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_AttachTypedLinkRequest.mapFields(
        FxStruct_pick(["DirectoryArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          DirectoryArn: "x-amz-data-partition",
        }),
      ),
      payload: Schemas_AttachTypedLinkRequest.mapFields(
        FxStruct_pick([
          "TargetObjectReference",
          "Attributes",
          "TypedLinkFacet",
          "SourceObjectReference",
        ]),
      ),
    },
    input: Schemas_AttachTypedLinkRequest,
    output: Schemas_AttachTypedLinkResponseContent,
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorDirectoryNotEnabledException,
      cloudDirectoryErrorFacetValidationException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorInvalidAttachmentException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const batchReadOperation = () =>
  ({
    name: "BatchRead",
    method: "POST",
    path: "/amazonclouddirectory/2017-01-11/batchread",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_BatchReadRequest.mapFields(
        FxStruct_pick(["ConsistencyLevel", "DirectoryArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          ConsistencyLevel: "x-amz-consistency-level",
          DirectoryArn: "x-amz-data-partition",
        }),
      ),
      payload: Schemas_BatchReadRequest.mapFields(
        FxStruct_pick(["Operations"]),
      ),
    },
    input: Schemas_BatchReadRequest,
    output: Schemas_BatchReadResponseContent,
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorDirectoryNotEnabledException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const batchWriteOperation = () =>
  ({
    name: "BatchWrite",
    method: "PUT",
    path: "/amazonclouddirectory/2017-01-11/batchwrite",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_BatchWriteRequest.mapFields(
        FxStruct_pick(["DirectoryArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          DirectoryArn: "x-amz-data-partition",
        }),
      ),
      payload: Schemas_BatchWriteRequest.mapFields(
        FxStruct_pick(["Operations"]),
      ),
    },
    input: Schemas_BatchWriteRequest,
    output: Schemas_BatchWriteResponseContent,
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorBatchWriteException,
      cloudDirectoryErrorDirectoryNotEnabledException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const createDirectoryOperation = () =>
  ({
    name: "CreateDirectory",
    method: "PUT",
    path: "/amazonclouddirectory/2017-01-11/directory/create",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_CreateDirectoryRequest.mapFields(
        FxStruct_pick(["SchemaArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          SchemaArn: "x-amz-data-partition",
        }),
      ),
      payload: Schemas_CreateDirectoryRequest.mapFields(
        FxStruct_pick(["Name"]),
      ),
    },
    input: Schemas_CreateDirectoryRequest,
    output: Schemas_CreateDirectoryResponseContent,
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorDirectoryAlreadyExistsException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const createFacetOperation = () =>
  ({
    name: "CreateFacet",
    method: "PUT",
    path: "/amazonclouddirectory/2017-01-11/facet/create",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_CreateFacetRequest.mapFields(
        FxStruct_pick(["SchemaArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          SchemaArn: "x-amz-data-partition",
        }),
      ),
      payload: Schemas_CreateFacetRequest.mapFields(
        FxStruct_pick(["ObjectType", "Attributes", "FacetStyle", "Name"]),
      ),
    },
    input: Schemas_CreateFacetRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorFacetAlreadyExistsException,
      cloudDirectoryErrorFacetValidationException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorInvalidRuleException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const createIndexOperation = () =>
  ({
    name: "CreateIndex",
    method: "PUT",
    path: "/amazonclouddirectory/2017-01-11/index",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_CreateIndexRequest.mapFields(
        FxStruct_pick(["DirectoryArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          DirectoryArn: "x-amz-data-partition",
        }),
      ),
      payload: Schemas_CreateIndexRequest.mapFields(
        FxStruct_pick([
          "LinkName",
          "ParentReference",
          "IsUnique",
          "OrderedIndexedAttributeList",
        ]),
      ),
    },
    input: Schemas_CreateIndexRequest,
    output: Schemas_CreateIndexResponseContent,
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorDirectoryNotEnabledException,
      cloudDirectoryErrorFacetValidationException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorLinkNameAlreadyInUseException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorUnsupportedIndexTypeException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const createObjectOperation = () =>
  ({
    name: "CreateObject",
    method: "PUT",
    path: "/amazonclouddirectory/2017-01-11/object",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_CreateObjectRequest.mapFields(
        FxStruct_pick(["DirectoryArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          DirectoryArn: "x-amz-data-partition",
        }),
      ),
      payload: Schemas_CreateObjectRequest.mapFields(
        FxStruct_pick([
          "LinkName",
          "ParentReference",
          "SchemaFacets",
          "ObjectAttributeList",
        ]),
      ),
    },
    input: Schemas_CreateObjectRequest,
    output: Schemas_CreateObjectResponseContent,
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorDirectoryNotEnabledException,
      cloudDirectoryErrorFacetValidationException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorLinkNameAlreadyInUseException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorUnsupportedIndexTypeException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const createSchemaOperation = () =>
  ({
    name: "CreateSchema",
    method: "PUT",
    path: "/amazonclouddirectory/2017-01-11/schema/create",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateSchemaRequest.mapFields(FxStruct_pick(["Name"])),
    },
    input: Schemas_CreateSchemaRequest,
    output: Schemas_CreateSchemaResponseContent,
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorSchemaAlreadyExistsException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const createTypedLinkFacetOperation = () =>
  ({
    name: "CreateTypedLinkFacet",
    method: "PUT",
    path: "/amazonclouddirectory/2017-01-11/typedlink/facet/create",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_CreateTypedLinkFacetRequest.mapFields(
        FxStruct_pick(["SchemaArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          SchemaArn: "x-amz-data-partition",
        }),
      ),
      payload: Schemas_CreateTypedLinkFacetRequest.mapFields(
        FxStruct_pick(["Facet"]),
      ),
    },
    input: Schemas_CreateTypedLinkFacetRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorFacetAlreadyExistsException,
      cloudDirectoryErrorFacetValidationException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorInvalidRuleException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const deleteDirectoryOperation = () =>
  ({
    name: "DeleteDirectory",
    method: "PUT",
    path: "/amazonclouddirectory/2017-01-11/directory",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_DeleteDirectoryRequest.mapFields(
        FxStruct_pick(["DirectoryArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          DirectoryArn: "x-amz-data-partition",
        }),
      ),
    },
    input: Schemas_DeleteDirectoryRequest,
    output: Schemas_DeleteDirectoryResponseContent,
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorDirectoryDeletedException,
      cloudDirectoryErrorDirectoryNotDisabledException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const deleteFacetOperation = () =>
  ({
    name: "DeleteFacet",
    method: "PUT",
    path: "/amazonclouddirectory/2017-01-11/facet/delete",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_DeleteFacetRequest.mapFields(
        FxStruct_pick(["SchemaArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          SchemaArn: "x-amz-data-partition",
        }),
      ),
      payload: Schemas_DeleteFacetRequest.mapFields(FxStruct_pick(["Name"])),
    },
    input: Schemas_DeleteFacetRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorFacetInUseException,
      cloudDirectoryErrorFacetNotFoundException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const deleteObjectOperation = () =>
  ({
    name: "DeleteObject",
    method: "PUT",
    path: "/amazonclouddirectory/2017-01-11/object/delete",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_DeleteObjectRequest.mapFields(
        FxStruct_pick(["DirectoryArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          DirectoryArn: "x-amz-data-partition",
        }),
      ),
      payload: Schemas_DeleteObjectRequest.mapFields(
        FxStruct_pick(["ObjectReference"]),
      ),
    },
    input: Schemas_DeleteObjectRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorDirectoryNotEnabledException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorObjectNotDetachedException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const deleteSchemaOperation = () =>
  ({
    name: "DeleteSchema",
    method: "PUT",
    path: "/amazonclouddirectory/2017-01-11/schema",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_DeleteSchemaRequest.mapFields(
        FxStruct_pick(["SchemaArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          SchemaArn: "x-amz-data-partition",
        }),
      ),
    },
    input: Schemas_DeleteSchemaRequest,
    output: Schemas_DeleteSchemaResponseContent,
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorStillContainsLinksException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const deleteTypedLinkFacetOperation = () =>
  ({
    name: "DeleteTypedLinkFacet",
    method: "PUT",
    path: "/amazonclouddirectory/2017-01-11/typedlink/facet/delete",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_DeleteTypedLinkFacetRequest.mapFields(
        FxStruct_pick(["SchemaArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          SchemaArn: "x-amz-data-partition",
        }),
      ),
      payload: Schemas_DeleteTypedLinkFacetRequest.mapFields(
        FxStruct_pick(["Name"]),
      ),
    },
    input: Schemas_DeleteTypedLinkFacetRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorFacetNotFoundException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const detachFromIndexOperation = () =>
  ({
    name: "DetachFromIndex",
    method: "PUT",
    path: "/amazonclouddirectory/2017-01-11/index/detach",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_DetachFromIndexRequest.mapFields(
        FxStruct_pick(["DirectoryArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          DirectoryArn: "x-amz-data-partition",
        }),
      ),
      payload: Schemas_DetachFromIndexRequest.mapFields(
        FxStruct_pick(["TargetReference", "IndexReference"]),
      ),
    },
    input: Schemas_DetachFromIndexRequest,
    output: Schemas_DetachFromIndexResponseContent,
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorDirectoryNotEnabledException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorNotIndexException,
      cloudDirectoryErrorObjectAlreadyDetachedException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const detachObjectOperation = () =>
  ({
    name: "DetachObject",
    method: "PUT",
    path: "/amazonclouddirectory/2017-01-11/object/detach",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_DetachObjectRequest.mapFields(
        FxStruct_pick(["DirectoryArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          DirectoryArn: "x-amz-data-partition",
        }),
      ),
      payload: Schemas_DetachObjectRequest.mapFields(
        FxStruct_pick(["LinkName", "ParentReference"]),
      ),
    },
    input: Schemas_DetachObjectRequest,
    output: Schemas_DetachObjectResponseContent,
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorDirectoryNotEnabledException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorNotNodeException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const detachPolicyOperation = () =>
  ({
    name: "DetachPolicy",
    method: "PUT",
    path: "/amazonclouddirectory/2017-01-11/policy/detach",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_DetachPolicyRequest.mapFields(
        FxStruct_pick(["DirectoryArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          DirectoryArn: "x-amz-data-partition",
        }),
      ),
      payload: Schemas_DetachPolicyRequest.mapFields(
        FxStruct_pick(["ObjectReference", "PolicyReference"]),
      ),
    },
    input: Schemas_DetachPolicyRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorDirectoryNotEnabledException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorNotPolicyException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const detachTypedLinkOperation = () =>
  ({
    name: "DetachTypedLink",
    method: "PUT",
    path: "/amazonclouddirectory/2017-01-11/typedlink/detach",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_DetachTypedLinkRequest.mapFields(
        FxStruct_pick(["DirectoryArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          DirectoryArn: "x-amz-data-partition",
        }),
      ),
      payload: Schemas_DetachTypedLinkRequest.mapFields(
        FxStruct_pick(["TypedLinkSpecifier"]),
      ),
    },
    input: Schemas_DetachTypedLinkRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorDirectoryNotEnabledException,
      cloudDirectoryErrorFacetValidationException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const disableDirectoryOperation = () =>
  ({
    name: "DisableDirectory",
    method: "PUT",
    path: "/amazonclouddirectory/2017-01-11/directory/disable",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_DisableDirectoryRequest.mapFields(
        FxStruct_pick(["DirectoryArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          DirectoryArn: "x-amz-data-partition",
        }),
      ),
    },
    input: Schemas_DisableDirectoryRequest,
    output: Schemas_DisableDirectoryResponseContent,
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorDirectoryDeletedException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const enableDirectoryOperation = () =>
  ({
    name: "EnableDirectory",
    method: "PUT",
    path: "/amazonclouddirectory/2017-01-11/directory/enable",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_EnableDirectoryRequest.mapFields(
        FxStruct_pick(["DirectoryArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          DirectoryArn: "x-amz-data-partition",
        }),
      ),
    },
    input: Schemas_EnableDirectoryRequest,
    output: Schemas_EnableDirectoryResponseContent,
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorDirectoryDeletedException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const getAppliedSchemaVersionOperation = () =>
  ({
    name: "GetAppliedSchemaVersion",
    method: "POST",
    path: "/amazonclouddirectory/2017-01-11/schema/getappliedschema",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetAppliedSchemaVersionRequest.mapFields(
        FxStruct_pick(["SchemaArn"]),
      ),
    },
    input: Schemas_GetAppliedSchemaVersionRequest,
    output: Schemas_GetAppliedSchemaVersionResponseContent,
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const getDirectoryOperation = () =>
  ({
    name: "GetDirectory",
    method: "POST",
    path: "/amazonclouddirectory/2017-01-11/directory/get",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_GetDirectoryRequest.mapFields(
        FxStruct_pick(["DirectoryArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          DirectoryArn: "x-amz-data-partition",
        }),
      ),
    },
    input: Schemas_GetDirectoryRequest,
    output: Schemas_GetDirectoryResponseContent,
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const getFacetOperation = () =>
  ({
    name: "GetFacet",
    method: "POST",
    path: "/amazonclouddirectory/2017-01-11/facet",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_GetFacetRequest.mapFields(
        FxStruct_pick(["SchemaArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          SchemaArn: "x-amz-data-partition",
        }),
      ),
      payload: Schemas_GetFacetRequest.mapFields(FxStruct_pick(["Name"])),
    },
    input: Schemas_GetFacetRequest,
    output: Schemas_GetFacetResponseContent,
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorFacetNotFoundException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const getLinkAttributesOperation = () =>
  ({
    name: "GetLinkAttributes",
    method: "POST",
    path: "/amazonclouddirectory/2017-01-11/typedlink/attributes/get",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_GetLinkAttributesRequest.mapFields(
        FxStruct_pick(["DirectoryArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          DirectoryArn: "x-amz-data-partition",
        }),
      ),
      payload: Schemas_GetLinkAttributesRequest.mapFields(
        FxStruct_pick([
          "ConsistencyLevel",
          "AttributeNames",
          "TypedLinkSpecifier",
        ]),
      ),
    },
    input: Schemas_GetLinkAttributesRequest,
    output: Schemas_GetLinkAttributesResponseContent,
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorDirectoryNotEnabledException,
      cloudDirectoryErrorFacetValidationException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const getObjectAttributesOperation = () =>
  ({
    name: "GetObjectAttributes",
    method: "POST",
    path: "/amazonclouddirectory/2017-01-11/object/attributes/get",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_GetObjectAttributesRequest.mapFields(
        FxStruct_pick(["ConsistencyLevel", "DirectoryArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          ConsistencyLevel: "x-amz-consistency-level",
          DirectoryArn: "x-amz-data-partition",
        }),
      ),
      payload: Schemas_GetObjectAttributesRequest.mapFields(
        FxStruct_pick(["SchemaFacet", "ObjectReference", "AttributeNames"]),
      ),
    },
    input: Schemas_GetObjectAttributesRequest,
    output: Schemas_GetObjectAttributesResponseContent,
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorDirectoryNotEnabledException,
      cloudDirectoryErrorFacetValidationException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const getObjectInformationOperation = () =>
  ({
    name: "GetObjectInformation",
    method: "POST",
    path: "/amazonclouddirectory/2017-01-11/object/information",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_GetObjectInformationRequest.mapFields(
        FxStruct_pick(["ConsistencyLevel", "DirectoryArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          ConsistencyLevel: "x-amz-consistency-level",
          DirectoryArn: "x-amz-data-partition",
        }),
      ),
      payload: Schemas_GetObjectInformationRequest.mapFields(
        FxStruct_pick(["ObjectReference"]),
      ),
    },
    input: Schemas_GetObjectInformationRequest,
    output: Schemas_GetObjectInformationResponseContent,
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorDirectoryNotEnabledException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const getSchemaAsJsonOperation = () =>
  ({
    name: "GetSchemaAsJson",
    method: "POST",
    path: "/amazonclouddirectory/2017-01-11/schema/json",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_GetSchemaAsJsonRequest.mapFields(
        FxStruct_pick(["SchemaArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          SchemaArn: "x-amz-data-partition",
        }),
      ),
    },
    input: Schemas_GetSchemaAsJsonRequest,
    output: Schemas_GetSchemaAsJsonResponseContent,
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const getTypedLinkFacetInformationOperation = () =>
  ({
    name: "GetTypedLinkFacetInformation",
    method: "POST",
    path: "/amazonclouddirectory/2017-01-11/typedlink/facet/get",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_GetTypedLinkFacetInformationRequest.mapFields(
        FxStruct_pick(["SchemaArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          SchemaArn: "x-amz-data-partition",
        }),
      ),
      payload: Schemas_GetTypedLinkFacetInformationRequest.mapFields(
        FxStruct_pick(["Name"]),
      ),
    },
    input: Schemas_GetTypedLinkFacetInformationRequest,
    output: Schemas_GetTypedLinkFacetInformationResponseContent,
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorFacetNotFoundException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorInvalidNextTokenException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const listAppliedSchemaArnsOperation = () =>
  ({
    name: "ListAppliedSchemaArns",
    method: "POST",
    path: "/amazonclouddirectory/2017-01-11/schema/applied",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListAppliedSchemaArnsRequest.mapFields(
        FxStruct_pick(["DirectoryArn", "NextToken", "MaxResults", "SchemaArn"]),
      ),
    },
    input: Schemas_ListAppliedSchemaArnsRequest,
    output: Schemas_ListAppliedSchemaArnsResponseContent,
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorInvalidNextTokenException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const listAttachedIndicesOperation = () =>
  ({
    name: "ListAttachedIndices",
    method: "POST",
    path: "/amazonclouddirectory/2017-01-11/object/indices",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_ListAttachedIndicesRequest.mapFields(
        FxStruct_pick(["ConsistencyLevel", "DirectoryArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          ConsistencyLevel: "x-amz-consistency-level",
          DirectoryArn: "x-amz-data-partition",
        }),
      ),
      payload: Schemas_ListAttachedIndicesRequest.mapFields(
        FxStruct_pick(["TargetReference", "NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListAttachedIndicesRequest,
    output: Schemas_ListAttachedIndicesResponseContent,
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorDirectoryNotEnabledException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const listDevelopmentSchemaArnsOperation = () =>
  ({
    name: "ListDevelopmentSchemaArns",
    method: "POST",
    path: "/amazonclouddirectory/2017-01-11/schema/development",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListDevelopmentSchemaArnsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListDevelopmentSchemaArnsRequest,
    output: Schemas_ListDevelopmentSchemaArnsResponseContent,
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorInvalidNextTokenException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const listDirectoriesOperation = () =>
  ({
    name: "ListDirectories",
    method: "POST",
    path: "/amazonclouddirectory/2017-01-11/directory/list",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListDirectoriesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "state"]),
      ),
    },
    input: Schemas_ListDirectoriesRequest,
    output: Schemas_ListDirectoriesResponseContent,
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorInvalidNextTokenException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const listFacetAttributesOperation = () =>
  ({
    name: "ListFacetAttributes",
    method: "POST",
    path: "/amazonclouddirectory/2017-01-11/facet/attributes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_ListFacetAttributesRequest.mapFields(
        FxStruct_pick(["SchemaArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          SchemaArn: "x-amz-data-partition",
        }),
      ),
      payload: Schemas_ListFacetAttributesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "Name"]),
      ),
    },
    input: Schemas_ListFacetAttributesRequest,
    output: Schemas_ListFacetAttributesResponseContent,
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorFacetNotFoundException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorInvalidNextTokenException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const listFacetNamesOperation = () =>
  ({
    name: "ListFacetNames",
    method: "POST",
    path: "/amazonclouddirectory/2017-01-11/facet/list",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_ListFacetNamesRequest.mapFields(
        FxStruct_pick(["SchemaArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          SchemaArn: "x-amz-data-partition",
        }),
      ),
      payload: Schemas_ListFacetNamesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListFacetNamesRequest,
    output: Schemas_ListFacetNamesResponseContent,
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorInvalidNextTokenException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const listIncomingTypedLinksOperation = () =>
  ({
    name: "ListIncomingTypedLinks",
    method: "POST",
    path: "/amazonclouddirectory/2017-01-11/typedlink/incoming",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_ListIncomingTypedLinksRequest.mapFields(
        FxStruct_pick(["DirectoryArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          DirectoryArn: "x-amz-data-partition",
        }),
      ),
      payload: Schemas_ListIncomingTypedLinksRequest.mapFields(
        FxStruct_pick([
          "ConsistencyLevel",
          "NextToken",
          "ObjectReference",
          "FilterAttributeRanges",
          "MaxResults",
          "FilterTypedLink",
        ]),
      ),
    },
    input: Schemas_ListIncomingTypedLinksRequest,
    output: Schemas_ListIncomingTypedLinksResponseContent,
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorDirectoryNotEnabledException,
      cloudDirectoryErrorFacetValidationException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorInvalidNextTokenException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const listIndexOperation = () =>
  ({
    name: "ListIndex",
    method: "POST",
    path: "/amazonclouddirectory/2017-01-11/index/targets",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_ListIndexRequest.mapFields(
        FxStruct_pick(["ConsistencyLevel", "DirectoryArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          ConsistencyLevel: "x-amz-consistency-level",
          DirectoryArn: "x-amz-data-partition",
        }),
      ),
      payload: Schemas_ListIndexRequest.mapFields(
        FxStruct_pick([
          "RangesOnIndexedValues",
          "NextToken",
          "MaxResults",
          "IndexReference",
        ]),
      ),
    },
    input: Schemas_ListIndexRequest,
    output: Schemas_ListIndexResponseContent,
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorDirectoryNotEnabledException,
      cloudDirectoryErrorFacetValidationException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorInvalidNextTokenException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorNotIndexException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const listManagedSchemaArnsOperation = () =>
  ({
    name: "ListManagedSchemaArns",
    method: "POST",
    path: "/amazonclouddirectory/2017-01-11/schema/managed",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListManagedSchemaArnsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "SchemaArn"]),
      ),
    },
    input: Schemas_ListManagedSchemaArnsRequest,
    output: Schemas_ListManagedSchemaArnsResponseContent,
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorInvalidNextTokenException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const listObjectAttributesOperation = () =>
  ({
    name: "ListObjectAttributes",
    method: "POST",
    path: "/amazonclouddirectory/2017-01-11/object/attributes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_ListObjectAttributesRequest.mapFields(
        FxStruct_pick(["ConsistencyLevel", "DirectoryArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          ConsistencyLevel: "x-amz-consistency-level",
          DirectoryArn: "x-amz-data-partition",
        }),
      ),
      payload: Schemas_ListObjectAttributesRequest.mapFields(
        FxStruct_pick([
          "NextToken",
          "ObjectReference",
          "FacetFilter",
          "MaxResults",
        ]),
      ),
    },
    input: Schemas_ListObjectAttributesRequest,
    output: Schemas_ListObjectAttributesResponseContent,
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorDirectoryNotEnabledException,
      cloudDirectoryErrorFacetValidationException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorInvalidNextTokenException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const listObjectChildrenOperation = () =>
  ({
    name: "ListObjectChildren",
    method: "POST",
    path: "/amazonclouddirectory/2017-01-11/object/children",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_ListObjectChildrenRequest.mapFields(
        FxStruct_pick(["ConsistencyLevel", "DirectoryArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          ConsistencyLevel: "x-amz-consistency-level",
          DirectoryArn: "x-amz-data-partition",
        }),
      ),
      payload: Schemas_ListObjectChildrenRequest.mapFields(
        FxStruct_pick(["NextToken", "ObjectReference", "MaxResults"]),
      ),
    },
    input: Schemas_ListObjectChildrenRequest,
    output: Schemas_ListObjectChildrenResponseContent,
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorDirectoryNotEnabledException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorInvalidNextTokenException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorNotNodeException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const listObjectParentPathsOperation = () =>
  ({
    name: "ListObjectParentPaths",
    method: "POST",
    path: "/amazonclouddirectory/2017-01-11/object/parentpaths",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_ListObjectParentPathsRequest.mapFields(
        FxStruct_pick(["DirectoryArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          DirectoryArn: "x-amz-data-partition",
        }),
      ),
      payload: Schemas_ListObjectParentPathsRequest.mapFields(
        FxStruct_pick(["NextToken", "ObjectReference", "MaxResults"]),
      ),
    },
    input: Schemas_ListObjectParentPathsRequest,
    output: Schemas_ListObjectParentPathsResponseContent,
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorDirectoryNotEnabledException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorInvalidNextTokenException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const listObjectParentsOperation = () =>
  ({
    name: "ListObjectParents",
    method: "POST",
    path: "/amazonclouddirectory/2017-01-11/object/parent",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_ListObjectParentsRequest.mapFields(
        FxStruct_pick(["ConsistencyLevel", "DirectoryArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          ConsistencyLevel: "x-amz-consistency-level",
          DirectoryArn: "x-amz-data-partition",
        }),
      ),
      payload: Schemas_ListObjectParentsRequest.mapFields(
        FxStruct_pick([
          "NextToken",
          "ObjectReference",
          "MaxResults",
          "IncludeAllLinksToEachParent",
        ]),
      ),
    },
    input: Schemas_ListObjectParentsRequest,
    output: Schemas_ListObjectParentsResponseContent,
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorCannotListParentOfRootException,
      cloudDirectoryErrorDirectoryNotEnabledException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorInvalidNextTokenException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const listObjectPoliciesOperation = () =>
  ({
    name: "ListObjectPolicies",
    method: "POST",
    path: "/amazonclouddirectory/2017-01-11/object/policy",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_ListObjectPoliciesRequest.mapFields(
        FxStruct_pick(["ConsistencyLevel", "DirectoryArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          ConsistencyLevel: "x-amz-consistency-level",
          DirectoryArn: "x-amz-data-partition",
        }),
      ),
      payload: Schemas_ListObjectPoliciesRequest.mapFields(
        FxStruct_pick(["NextToken", "ObjectReference", "MaxResults"]),
      ),
    },
    input: Schemas_ListObjectPoliciesRequest,
    output: Schemas_ListObjectPoliciesResponseContent,
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorDirectoryNotEnabledException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorInvalidNextTokenException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const listOutgoingTypedLinksOperation = () =>
  ({
    name: "ListOutgoingTypedLinks",
    method: "POST",
    path: "/amazonclouddirectory/2017-01-11/typedlink/outgoing",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_ListOutgoingTypedLinksRequest.mapFields(
        FxStruct_pick(["DirectoryArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          DirectoryArn: "x-amz-data-partition",
        }),
      ),
      payload: Schemas_ListOutgoingTypedLinksRequest.mapFields(
        FxStruct_pick([
          "ConsistencyLevel",
          "NextToken",
          "ObjectReference",
          "FilterAttributeRanges",
          "MaxResults",
          "FilterTypedLink",
        ]),
      ),
    },
    input: Schemas_ListOutgoingTypedLinksRequest,
    output: Schemas_ListOutgoingTypedLinksResponseContent,
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorDirectoryNotEnabledException,
      cloudDirectoryErrorFacetValidationException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorInvalidNextTokenException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const listPolicyAttachmentsOperation = () =>
  ({
    name: "ListPolicyAttachments",
    method: "POST",
    path: "/amazonclouddirectory/2017-01-11/policy/attachment",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_ListPolicyAttachmentsRequest.mapFields(
        FxStruct_pick(["ConsistencyLevel", "DirectoryArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          ConsistencyLevel: "x-amz-consistency-level",
          DirectoryArn: "x-amz-data-partition",
        }),
      ),
      payload: Schemas_ListPolicyAttachmentsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "PolicyReference"]),
      ),
    },
    input: Schemas_ListPolicyAttachmentsRequest,
    output: Schemas_ListPolicyAttachmentsResponseContent,
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorDirectoryNotEnabledException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorInvalidNextTokenException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorNotPolicyException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const listPublishedSchemaArnsOperation = () =>
  ({
    name: "ListPublishedSchemaArns",
    method: "POST",
    path: "/amazonclouddirectory/2017-01-11/schema/published",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListPublishedSchemaArnsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "SchemaArn"]),
      ),
    },
    input: Schemas_ListPublishedSchemaArnsRequest,
    output: Schemas_ListPublishedSchemaArnsResponseContent,
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorInvalidNextTokenException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/amazonclouddirectory/2017-01-11/tags",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn", "NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorInvalidTaggingRequestException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const listTypedLinkFacetAttributesOperation = () =>
  ({
    name: "ListTypedLinkFacetAttributes",
    method: "POST",
    path: "/amazonclouddirectory/2017-01-11/typedlink/facet/attributes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_ListTypedLinkFacetAttributesRequest.mapFields(
        FxStruct_pick(["SchemaArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          SchemaArn: "x-amz-data-partition",
        }),
      ),
      payload: Schemas_ListTypedLinkFacetAttributesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "Name"]),
      ),
    },
    input: Schemas_ListTypedLinkFacetAttributesRequest,
    output: Schemas_ListTypedLinkFacetAttributesResponseContent,
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorFacetNotFoundException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorInvalidNextTokenException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const listTypedLinkFacetNamesOperation = () =>
  ({
    name: "ListTypedLinkFacetNames",
    method: "POST",
    path: "/amazonclouddirectory/2017-01-11/typedlink/facet/list",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_ListTypedLinkFacetNamesRequest.mapFields(
        FxStruct_pick(["SchemaArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          SchemaArn: "x-amz-data-partition",
        }),
      ),
      payload: Schemas_ListTypedLinkFacetNamesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListTypedLinkFacetNamesRequest,
    output: Schemas_ListTypedLinkFacetNamesResponseContent,
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorInvalidNextTokenException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const lookupPolicyOperation = () =>
  ({
    name: "LookupPolicy",
    method: "POST",
    path: "/amazonclouddirectory/2017-01-11/policy/lookup",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_LookupPolicyRequest.mapFields(
        FxStruct_pick(["DirectoryArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          DirectoryArn: "x-amz-data-partition",
        }),
      ),
      payload: Schemas_LookupPolicyRequest.mapFields(
        FxStruct_pick(["NextToken", "ObjectReference", "MaxResults"]),
      ),
    },
    input: Schemas_LookupPolicyRequest,
    output: Schemas_LookupPolicyResponseContent,
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorDirectoryNotEnabledException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorInvalidNextTokenException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const publishSchemaOperation = () =>
  ({
    name: "PublishSchema",
    method: "PUT",
    path: "/amazonclouddirectory/2017-01-11/schema/publish",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_PublishSchemaRequest.mapFields(
        FxStruct_pick(["DevelopmentSchemaArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          DevelopmentSchemaArn: "x-amz-data-partition",
        }),
      ),
      payload: Schemas_PublishSchemaRequest.mapFields(
        FxStruct_pick(["Version", "MinorVersion", "Name"]),
      ),
    },
    input: Schemas_PublishSchemaRequest,
    output: Schemas_PublishSchemaResponseContent,
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorSchemaAlreadyPublishedException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const putSchemaFromJsonOperation = () =>
  ({
    name: "PutSchemaFromJson",
    method: "PUT",
    path: "/amazonclouddirectory/2017-01-11/schema/json",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_PutSchemaFromJsonRequest.mapFields(
        FxStruct_pick(["SchemaArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          SchemaArn: "x-amz-data-partition",
        }),
      ),
      payload: Schemas_PutSchemaFromJsonRequest.mapFields(
        FxStruct_pick(["Document"]),
      ),
    },
    input: Schemas_PutSchemaFromJsonRequest,
    output: Schemas_PutSchemaFromJsonResponseContent,
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorInvalidRuleException,
      cloudDirectoryErrorInvalidSchemaDocException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const removeFacetFromObjectOperation = () =>
  ({
    name: "RemoveFacetFromObject",
    method: "PUT",
    path: "/amazonclouddirectory/2017-01-11/object/facets/delete",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_RemoveFacetFromObjectRequest.mapFields(
        FxStruct_pick(["DirectoryArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          DirectoryArn: "x-amz-data-partition",
        }),
      ),
      payload: Schemas_RemoveFacetFromObjectRequest.mapFields(
        FxStruct_pick(["SchemaFacet", "ObjectReference"]),
      ),
    },
    input: Schemas_RemoveFacetFromObjectRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorDirectoryNotEnabledException,
      cloudDirectoryErrorFacetValidationException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "PUT",
    path: "/amazonclouddirectory/2017-01-11/tags/add",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn", "Tags"]),
      ),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorInvalidTaggingRequestException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "PUT",
    path: "/amazonclouddirectory/2017-01-11/tags/remove",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn", "TagKeys"]),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorInvalidTaggingRequestException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const updateFacetOperation = () =>
  ({
    name: "UpdateFacet",
    method: "PUT",
    path: "/amazonclouddirectory/2017-01-11/facet",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_UpdateFacetRequest.mapFields(
        FxStruct_pick(["SchemaArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          SchemaArn: "x-amz-data-partition",
        }),
      ),
      payload: Schemas_UpdateFacetRequest.mapFields(
        FxStruct_pick(["ObjectType", "AttributeUpdates", "Name"]),
      ),
    },
    input: Schemas_UpdateFacetRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorFacetNotFoundException,
      cloudDirectoryErrorFacetValidationException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorInvalidFacetUpdateException,
      cloudDirectoryErrorInvalidRuleException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const updateLinkAttributesOperation = () =>
  ({
    name: "UpdateLinkAttributes",
    method: "POST",
    path: "/amazonclouddirectory/2017-01-11/typedlink/attributes/update",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_UpdateLinkAttributesRequest.mapFields(
        FxStruct_pick(["DirectoryArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          DirectoryArn: "x-amz-data-partition",
        }),
      ),
      payload: Schemas_UpdateLinkAttributesRequest.mapFields(
        FxStruct_pick(["TypedLinkSpecifier", "AttributeUpdates"]),
      ),
    },
    input: Schemas_UpdateLinkAttributesRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorDirectoryNotEnabledException,
      cloudDirectoryErrorFacetValidationException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const updateObjectAttributesOperation = () =>
  ({
    name: "UpdateObjectAttributes",
    method: "PUT",
    path: "/amazonclouddirectory/2017-01-11/object/update",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_UpdateObjectAttributesRequest.mapFields(
        FxStruct_pick(["DirectoryArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          DirectoryArn: "x-amz-data-partition",
        }),
      ),
      payload: Schemas_UpdateObjectAttributesRequest.mapFields(
        FxStruct_pick(["ObjectReference", "AttributeUpdates"]),
      ),
    },
    input: Schemas_UpdateObjectAttributesRequest,
    output: Schemas_UpdateObjectAttributesResponseContent,
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorDirectoryNotEnabledException,
      cloudDirectoryErrorFacetValidationException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorLinkNameAlreadyInUseException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const updateSchemaOperation = () =>
  ({
    name: "UpdateSchema",
    method: "PUT",
    path: "/amazonclouddirectory/2017-01-11/schema/update",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_UpdateSchemaRequest.mapFields(
        FxStruct_pick(["SchemaArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          SchemaArn: "x-amz-data-partition",
        }),
      ),
      payload: Schemas_UpdateSchemaRequest.mapFields(FxStruct_pick(["Name"])),
    },
    input: Schemas_UpdateSchemaRequest,
    output: Schemas_UpdateSchemaResponseContent,
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const updateTypedLinkFacetOperation = () =>
  ({
    name: "UpdateTypedLinkFacet",
    method: "PUT",
    path: "/amazonclouddirectory/2017-01-11/typedlink/facet",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_UpdateTypedLinkFacetRequest.mapFields(
        FxStruct_pick(["SchemaArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          SchemaArn: "x-amz-data-partition",
        }),
      ),
      payload: Schemas_UpdateTypedLinkFacetRequest.mapFields(
        FxStruct_pick(["IdentityAttributeOrder", "AttributeUpdates", "Name"]),
      ),
    },
    input: Schemas_UpdateTypedLinkFacetRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorFacetNotFoundException,
      cloudDirectoryErrorFacetValidationException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorInvalidFacetUpdateException,
      cloudDirectoryErrorInvalidRuleException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const upgradeAppliedSchemaOperation = () =>
  ({
    name: "UpgradeAppliedSchema",
    method: "PUT",
    path: "/amazonclouddirectory/2017-01-11/schema/upgradeapplied",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpgradeAppliedSchemaRequest.mapFields(
        FxStruct_pick(["DirectoryArn", "PublishedSchemaArn", "DryRun"]),
      ),
    },
    input: Schemas_UpgradeAppliedSchemaRequest,
    output: Schemas_UpgradeAppliedSchemaResponseContent,
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorIncompatibleSchemaException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorInvalidAttachmentException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorSchemaAlreadyExistsException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

const upgradePublishedSchemaOperation = () =>
  ({
    name: "UpgradePublishedSchema",
    method: "PUT",
    path: "/amazonclouddirectory/2017-01-11/schema/upgradepublished",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpgradePublishedSchemaRequest.mapFields(
        FxStruct_pick([
          "PublishedSchemaArn",
          "DryRun",
          "MinorVersion",
          "DevelopmentSchemaArn",
        ]),
      ),
    },
    input: Schemas_UpgradePublishedSchemaRequest,
    output: Schemas_UpgradePublishedSchemaResponseContent,
    errors: [
      cloudDirectoryErrorAccessDeniedException,
      cloudDirectoryErrorIncompatibleSchemaException,
      cloudDirectoryErrorInternalServiceException,
      cloudDirectoryErrorInvalidArnException,
      cloudDirectoryErrorInvalidAttachmentException,
      cloudDirectoryErrorLimitExceededException,
      cloudDirectoryErrorResourceNotFoundException,
      cloudDirectoryErrorRetryableConflictException,
      cloudDirectoryErrorValidationException,
    ],
  }) as const;

/** Adds a new Facet to an object. An object can have more than one facet applied on it. Success means AWS accepted the request. */
export const makeAddFacetToObject = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(addFacetToObjectOperation()),
  );

/** Copies the input published schema, at the specified version, into the Directory with the same name and version as that of the published schema. */
export const makeApplySchema = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(applySchemaOperation()),
  );

/** Attaches an existing object to another object. An object can be accessed in two ways: */
export const makeAttachObject = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(attachObjectOperation()),
  );

/** Attaches a policy object to a regular object. An object can have a limited number of attached policies. Success means AWS accepted the request. */
export const makeAttachPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(attachPolicyOperation()),
  );

/** Attaches the specified object to the specified index. */
export const makeAttachToIndex = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(attachToIndexOperation()),
  );

/** Attaches a typed link to a specified source and target object. For more information, see Typed Links. */
export const makeAttachTypedLink = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(attachTypedLinkOperation()),
  );

/** Performs all the read operations in a batch. */
export const makeBatchRead = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(batchReadOperation()),
  );

/** Performs all the write operations in a batch. Either all the operations succeed or none. */
export const makeBatchWrite = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(batchWriteOperation()),
  );

/** Creates a Directory by copying the published schema into the directory. A directory cannot be created without a schema. */
export const makeCreateDirectory = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(createDirectoryOperation()),
  );

/** Creates a new Facet in a schema. Facet creation is allowed only in development or applied schemas. Success means AWS accepted the request. */
export const makeCreateFacet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(createFacetOperation()),
  );

/** Creates an index object. See Indexing and search for more information. */
export const makeCreateIndex = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(createIndexOperation()),
  );

/** Creates an object in a Directory. Additionally attaches the object to a parent, if a parent reference and LinkName is specified. An object is simply a collection of Facet attributes. You can also use this API call to create a policy object, if the facet from which you create the object is a policy facet. */
export const makeCreateObject = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(createObjectOperation()),
  );

/** Creates a new schema in a development state. A schema can exist in three phases: */
export const makeCreateSchema = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(createSchemaOperation()),
  );

/** Creates a TypedLinkFacet. For more information, see Typed Links. Success means AWS accepted the request. */
export const makeCreateTypedLinkFacet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(createTypedLinkFacetOperation()),
  );

/** Deletes a directory. Only disabled directories can be deleted. A deleted directory cannot be undone. Exercise extreme caution when deleting directories. */
export const makeDeleteDirectory = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(deleteDirectoryOperation()),
  );

/** Deletes a given Facet. All attributes and Rules that are associated with the facet will be deleted. Only development schema facets are allowed deletion. Success means AWS accepted the request. */
export const makeDeleteFacet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(deleteFacetOperation()),
  );

/** Deletes an object and its associated attributes. Only objects with no children and no parents can be deleted. The maximum number of attributes that can be deleted during an object deletion is 30. For more information, see Amazon Cloud Directory Limits. Success means AWS accepted the request. */
export const makeDeleteObject = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(deleteObjectOperation()),
  );

/** Deletes a given schema. Schemas in a development and published state can only be deleted. */
export const makeDeleteSchema = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(deleteSchemaOperation()),
  );

/** Deletes a TypedLinkFacet. For more information, see Typed Links. Success means AWS accepted the request. */
export const makeDeleteTypedLinkFacet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(deleteTypedLinkFacetOperation()),
  );

/** Detaches the specified object from the specified index. */
export const makeDetachFromIndex = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(detachFromIndexOperation()),
  );

/** Detaches a given object from the parent object. The object that is to be detached from the parent is specified by the link name. */
export const makeDetachObject = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(detachObjectOperation()),
  );

/** Detaches a policy from an object. Success means AWS accepted the request. */
export const makeDetachPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(detachPolicyOperation()),
  );

/** Detaches a typed link from a specified source and target object. For more information, see Typed Links. Success means AWS accepted the request. */
export const makeDetachTypedLink = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(detachTypedLinkOperation()),
  );

/** Disables the specified directory. Disabled directories cannot be read or written to. Only enabled directories can be disabled. Disabled directories may be reenabled. */
export const makeDisableDirectory = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(disableDirectoryOperation()),
  );

/** Enables the specified directory. Only disabled directories can be enabled. Once enabled, the directory can then be read and written to. */
export const makeEnableDirectory = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(enableDirectoryOperation()),
  );

/** Returns current applied schema version ARN, including the minor version in use. */
export const makeGetAppliedSchemaVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(
      getAppliedSchemaVersionOperation(),
    ),
  );

/** Retrieves metadata about a directory. */
export const makeGetDirectory = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(getDirectoryOperation()),
  );

/** Gets details of the Facet, such as facet name, attributes, Rules, or ObjectType. You can call this on all kinds of schema facets -- published, development, or applied. */
export const makeGetFacet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(getFacetOperation()),
  );

/** Retrieves attributes that are associated with a typed link. */
export const makeGetLinkAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(getLinkAttributesOperation()),
  );

/** Retrieves attributes within a facet that are associated with an object. */
export const makeGetObjectAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(getObjectAttributesOperation()),
  );

/** Retrieves metadata about an object. */
export const makeGetObjectInformation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(getObjectInformationOperation()),
  );

/** Retrieves a JSON representation of the schema. See JSON Schema Format for more information. */
export const makeGetSchemaAsJson = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(getSchemaAsJsonOperation()),
  );

/** Returns the identity attribute order for a specific TypedLinkFacet. For more information, see Typed Links. */
export const makeGetTypedLinkFacetInformation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(
      getTypedLinkFacetInformationOperation(),
    ),
  );

/** Lists schema major versions applied to a directory. If SchemaArn is provided, lists the minor version. This call returns one page. Use listAppliedSchemaArnsPages to read subsequent pages. */
export const makeListAppliedSchemaArns = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(listAppliedSchemaArnsOperation()),
  );

/** Lists indices attached to the specified object. This call returns one page. Use listAttachedIndicesPages to read subsequent pages. */
export const makeListAttachedIndices = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(listAttachedIndicesOperation()),
  );

/** Retrieves each Amazon Resource Name (ARN) of schemas in the development state. This call returns one page. Use listDevelopmentSchemaArnsPages to read subsequent pages. */
export const makeListDevelopmentSchemaArns = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(
      listDevelopmentSchemaArnsOperation(),
    ),
  );

/** Lists directories created within an account. This call returns one page. Use listDirectoriesPages to read subsequent pages. */
export const makeListDirectories = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(listDirectoriesOperation()),
  );

/** Retrieves attributes attached to the facet. This call returns one page. Use listFacetAttributesPages to read subsequent pages. */
export const makeListFacetAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(listFacetAttributesOperation()),
  );

/** Retrieves the names of facets that exist in a schema. This call returns one page. Use listFacetNamesPages to read subsequent pages. */
export const makeListFacetNames = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(listFacetNamesOperation()),
  );

/** Returns a paginated list of all the incoming TypedLinkSpecifier information for an object. It also supports filtering by typed link facet and identity attributes. For more information, see Typed Links. */
export const makeListIncomingTypedLinks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(listIncomingTypedLinksOperation()),
  );

/** Lists objects attached to the specified index. This call returns one page. Use listIndexPages to read subsequent pages. */
export const makeListIndex = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(listIndexOperation()),
  );

/** Lists the major version families of each managed schema. If a major version ARN is provided as SchemaArn, the minor version revisions in that family are listed instead. This call returns one page. Use listManagedSchemaArnsPages to read subsequent pages. */
export const makeListManagedSchemaArns = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(listManagedSchemaArnsOperation()),
  );

/** Lists all attributes that are associated with an object. This call returns one page. Use listObjectAttributesPages to read subsequent pages. */
export const makeListObjectAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(listObjectAttributesOperation()),
  );

/** Returns a paginated list of child objects that are associated with a given object. This call returns one page. Use listObjectChildrenPages to read subsequent pages. */
export const makeListObjectChildren = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(listObjectChildrenOperation()),
  );

/** Retrieves all available parent paths for any object type such as node, leaf node, policy node, and index node objects. For more information about objects, see Directory Structure. This call returns one page. Use listObjectParentPathsPages to read subsequent pages. */
export const makeListObjectParentPaths = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(listObjectParentPathsOperation()),
  );

/** Lists parent objects that are associated with a given object in pagination fashion. This call returns one page. Use listObjectParentsPages to read subsequent pages. */
export const makeListObjectParents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(listObjectParentsOperation()),
  );

/** Returns policies attached to an object in pagination fashion. This call returns one page. Use listObjectPoliciesPages to read subsequent pages. */
export const makeListObjectPolicies = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(listObjectPoliciesOperation()),
  );

/** Returns a paginated list of all the outgoing TypedLinkSpecifier information for an object. It also supports filtering by typed link facet and identity attributes. For more information, see Typed Links. */
export const makeListOutgoingTypedLinks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(listOutgoingTypedLinksOperation()),
  );

/** Returns all of the ObjectIdentifiers to which a given policy is attached. This call returns one page. Use listPolicyAttachmentsPages to read subsequent pages. */
export const makeListPolicyAttachments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(listPolicyAttachmentsOperation()),
  );

/** Lists the major version families of each published schema. If a major version ARN is provided as SchemaArn, the minor version revisions in that family are listed instead. This call returns one page. Use listPublishedSchemaArnsPages to read subsequent pages. */
export const makeListPublishedSchemaArns = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(
      listPublishedSchemaArnsOperation(),
    ),
  );

/** Returns tags for a resource. Tagging is currently supported only for directories with a limit of 50 tags per directory. All 50 tags are returned for a given directory with this API call. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(listTagsForResourceOperation()),
  );

/** Returns a paginated list of all attribute definitions for a particular TypedLinkFacet. For more information, see Typed Links. This call returns one page. Use listTypedLinkFacetAttributesPages to read subsequent pages. */
export const makeListTypedLinkFacetAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(
      listTypedLinkFacetAttributesOperation(),
    ),
  );

/** Returns a paginated list of TypedLink facet names for a particular schema. For more information, see Typed Links. This call returns one page. Use listTypedLinkFacetNamesPages to read subsequent pages. */
export const makeListTypedLinkFacetNames = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(
      listTypedLinkFacetNamesOperation(),
    ),
  );

/** Lists all policies from the root of the Directory to the object specified. If there are no policies present, an empty list is returned. If policies are present, and if some objects don't have the policies attached, it returns the ObjectIdentifier for such objects. If policies are present, it returns ObjectIdentifier, policyId, and policyType. Paths that don't lead to the root from the target object are ignored. For more information, see Policies. This call returns one page. Use lookupPolicyPages to read subsequent pages. */
export const makeLookupPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(lookupPolicyOperation()),
  );

/** Publishes a development schema with a major version and a recommended minor version. */
export const makePublishSchema = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(publishSchemaOperation()),
  );

/** Allows a schema to be updated using JSON upload. Only available for development schemas. See JSON Schema Format for more information. */
export const makePutSchemaFromJson = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(putSchemaFromJsonOperation()),
  );

/** Removes the specified facet from the specified object. Success means AWS accepted the request. */
export const makeRemoveFacetFromObject = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(removeFacetFromObjectOperation()),
  );

/** An API operation for adding tags to a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(tagResourceOperation()),
  );

/** An API operation for removing tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(untagResourceOperation()),
  );

/** Does the following: Success means AWS accepted the request. */
export const makeUpdateFacet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(updateFacetOperation()),
  );

/** Updates a given typed link’s attributes. Attributes to be updated must not contribute to the typed link’s identity, as defined by its IdentityAttributeOrder. Success means AWS accepted the request. */
export const makeUpdateLinkAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(updateLinkAttributesOperation()),
  );

/** Updates a given object's attributes. */
export const makeUpdateObjectAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(updateObjectAttributesOperation()),
  );

/** Updates the schema name with a new name. Only development schema names can be updated. */
export const makeUpdateSchema = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(updateSchemaOperation()),
  );

/** Updates a TypedLinkFacet. For more information, see Typed Links. Success means AWS accepted the request. */
export const makeUpdateTypedLinkFacet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(updateTypedLinkFacetOperation()),
  );

/** Upgrades a single directory in-place using the PublishedSchemaArn with schema updates found in MinorVersion. Backwards-compatible minor version upgrades are instantaneously available for readers on all objects in the directory. Note: This is a synchronous API call and upgrades only one schema on a given directory per call. To upgrade multiple directories from one schema, you would need to call this API on each directory. */
export const makeUpgradeAppliedSchema = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(upgradeAppliedSchemaOperation()),
  );

/** Upgrades a published schema under a new minor version revision using the current contents of DevelopmentSchemaArn. */
export const makeUpgradePublishedSchema = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudDirectoryService)(upgradePublishedSchemaOperation()),
  );

/** The makeCloudDirectoryClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCloudDirectoryClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(cloudDirectoryService);
    const bindOperationPages = aws.bindOperationPages(cloudDirectoryService);
    const listAppliedSchemaArnsOperationDefinition =
      listAppliedSchemaArnsOperation();
    const listAttachedIndicesOperationDefinition =
      listAttachedIndicesOperation();
    const listDevelopmentSchemaArnsOperationDefinition =
      listDevelopmentSchemaArnsOperation();
    const listDirectoriesOperationDefinition = listDirectoriesOperation();
    const listFacetAttributesOperationDefinition =
      listFacetAttributesOperation();
    const listFacetNamesOperationDefinition = listFacetNamesOperation();
    const listIndexOperationDefinition = listIndexOperation();
    const listManagedSchemaArnsOperationDefinition =
      listManagedSchemaArnsOperation();
    const listObjectAttributesOperationDefinition =
      listObjectAttributesOperation();
    const listObjectChildrenOperationDefinition = listObjectChildrenOperation();
    const listObjectParentPathsOperationDefinition =
      listObjectParentPathsOperation();
    const listObjectParentsOperationDefinition = listObjectParentsOperation();
    const listObjectPoliciesOperationDefinition = listObjectPoliciesOperation();
    const listPolicyAttachmentsOperationDefinition =
      listPolicyAttachmentsOperation();
    const listPublishedSchemaArnsOperationDefinition =
      listPublishedSchemaArnsOperation();
    const listTagsForResourceOperationDefinition =
      listTagsForResourceOperation();
    const listTypedLinkFacetAttributesOperationDefinition =
      listTypedLinkFacetAttributesOperation();
    const listTypedLinkFacetNamesOperationDefinition =
      listTypedLinkFacetNamesOperation();
    const lookupPolicyOperationDefinition = lookupPolicyOperation();
    return {
      /** Adds a new Facet to an object. An object can have more than one facet applied on it. Success means AWS accepted the request. */
      addFacetToObject: bindOperation(addFacetToObjectOperation()),
      /** Copies the input published schema, at the specified version, into the Directory with the same name and version as that of the published schema. */
      applySchema: bindOperation(applySchemaOperation()),
      /** Attaches an existing object to another object. An object can be accessed in two ways: */
      attachObject: bindOperation(attachObjectOperation()),
      /** Attaches a policy object to a regular object. An object can have a limited number of attached policies. Success means AWS accepted the request. */
      attachPolicy: bindOperation(attachPolicyOperation()),
      /** Attaches the specified object to the specified index. */
      attachToIndex: bindOperation(attachToIndexOperation()),
      /** Attaches a typed link to a specified source and target object. For more information, see Typed Links. */
      attachTypedLink: bindOperation(attachTypedLinkOperation()),
      /** Performs all the read operations in a batch. */
      batchRead: bindOperation(batchReadOperation()),
      /** Performs all the write operations in a batch. Either all the operations succeed or none. */
      batchWrite: bindOperation(batchWriteOperation()),
      /** Creates a Directory by copying the published schema into the directory. A directory cannot be created without a schema. */
      createDirectory: bindOperation(createDirectoryOperation()),
      /** Creates a new Facet in a schema. Facet creation is allowed only in development or applied schemas. Success means AWS accepted the request. */
      createFacet: bindOperation(createFacetOperation()),
      /** Creates an index object. See Indexing and search for more information. */
      createIndex: bindOperation(createIndexOperation()),
      /** Creates an object in a Directory. Additionally attaches the object to a parent, if a parent reference and LinkName is specified. An object is simply a collection of Facet attributes. You can also use this API call to create a policy object, if the facet from which you create the object is a policy facet. */
      createObject: bindOperation(createObjectOperation()),
      /** Creates a new schema in a development state. A schema can exist in three phases: */
      createSchema: bindOperation(createSchemaOperation()),
      /** Creates a TypedLinkFacet. For more information, see Typed Links. Success means AWS accepted the request. */
      createTypedLinkFacet: bindOperation(createTypedLinkFacetOperation()),
      /** Deletes a directory. Only disabled directories can be deleted. A deleted directory cannot be undone. Exercise extreme caution when deleting directories. */
      deleteDirectory: bindOperation(deleteDirectoryOperation()),
      /** Deletes a given Facet. All attributes and Rules that are associated with the facet will be deleted. Only development schema facets are allowed deletion. Success means AWS accepted the request. */
      deleteFacet: bindOperation(deleteFacetOperation()),
      /** Deletes an object and its associated attributes. Only objects with no children and no parents can be deleted. The maximum number of attributes that can be deleted during an object deletion is 30. For more information, see Amazon Cloud Directory Limits. Success means AWS accepted the request. */
      deleteObject: bindOperation(deleteObjectOperation()),
      /** Deletes a given schema. Schemas in a development and published state can only be deleted. */
      deleteSchema: bindOperation(deleteSchemaOperation()),
      /** Deletes a TypedLinkFacet. For more information, see Typed Links. Success means AWS accepted the request. */
      deleteTypedLinkFacet: bindOperation(deleteTypedLinkFacetOperation()),
      /** Detaches the specified object from the specified index. */
      detachFromIndex: bindOperation(detachFromIndexOperation()),
      /** Detaches a given object from the parent object. The object that is to be detached from the parent is specified by the link name. */
      detachObject: bindOperation(detachObjectOperation()),
      /** Detaches a policy from an object. Success means AWS accepted the request. */
      detachPolicy: bindOperation(detachPolicyOperation()),
      /** Detaches a typed link from a specified source and target object. For more information, see Typed Links. Success means AWS accepted the request. */
      detachTypedLink: bindOperation(detachTypedLinkOperation()),
      /** Disables the specified directory. Disabled directories cannot be read or written to. Only enabled directories can be disabled. Disabled directories may be reenabled. */
      disableDirectory: bindOperation(disableDirectoryOperation()),
      /** Enables the specified directory. Only disabled directories can be enabled. Once enabled, the directory can then be read and written to. */
      enableDirectory: bindOperation(enableDirectoryOperation()),
      /** Returns current applied schema version ARN, including the minor version in use. */
      getAppliedSchemaVersion: bindOperation(
        getAppliedSchemaVersionOperation(),
      ),
      /** Retrieves metadata about a directory. */
      getDirectory: bindOperation(getDirectoryOperation()),
      /** Gets details of the Facet, such as facet name, attributes, Rules, or ObjectType. You can call this on all kinds of schema facets -- published, development, or applied. */
      getFacet: bindOperation(getFacetOperation()),
      /** Retrieves attributes that are associated with a typed link. */
      getLinkAttributes: bindOperation(getLinkAttributesOperation()),
      /** Retrieves attributes within a facet that are associated with an object. */
      getObjectAttributes: bindOperation(getObjectAttributesOperation()),
      /** Retrieves metadata about an object. */
      getObjectInformation: bindOperation(getObjectInformationOperation()),
      /** Retrieves a JSON representation of the schema. See JSON Schema Format for more information. */
      getSchemaAsJson: bindOperation(getSchemaAsJsonOperation()),
      /** Returns the identity attribute order for a specific TypedLinkFacet. For more information, see Typed Links. */
      getTypedLinkFacetInformation: bindOperation(
        getTypedLinkFacetInformationOperation(),
      ),
      /** Lists schema major versions applied to a directory. If SchemaArn is provided, lists the minor version. This call returns one page. Use listAppliedSchemaArnsPages to read subsequent pages. */
      listAppliedSchemaArns: bindOperation(
        listAppliedSchemaArnsOperationDefinition,
      ),
      /** Lists indices attached to the specified object. This call returns one page. Use listAttachedIndicesPages to read subsequent pages. */
      listAttachedIndices: bindOperation(
        listAttachedIndicesOperationDefinition,
      ),
      /** Retrieves each Amazon Resource Name (ARN) of schemas in the development state. This call returns one page. Use listDevelopmentSchemaArnsPages to read subsequent pages. */
      listDevelopmentSchemaArns: bindOperation(
        listDevelopmentSchemaArnsOperationDefinition,
      ),
      /** Lists directories created within an account. This call returns one page. Use listDirectoriesPages to read subsequent pages. */
      listDirectories: bindOperation(listDirectoriesOperationDefinition),
      /** Retrieves attributes attached to the facet. This call returns one page. Use listFacetAttributesPages to read subsequent pages. */
      listFacetAttributes: bindOperation(
        listFacetAttributesOperationDefinition,
      ),
      /** Retrieves the names of facets that exist in a schema. This call returns one page. Use listFacetNamesPages to read subsequent pages. */
      listFacetNames: bindOperation(listFacetNamesOperationDefinition),
      /** Returns a paginated list of all the incoming TypedLinkSpecifier information for an object. It also supports filtering by typed link facet and identity attributes. For more information, see Typed Links. */
      listIncomingTypedLinks: bindOperation(listIncomingTypedLinksOperation()),
      /** Lists objects attached to the specified index. This call returns one page. Use listIndexPages to read subsequent pages. */
      listIndex: bindOperation(listIndexOperationDefinition),
      /** Lists the major version families of each managed schema. If a major version ARN is provided as SchemaArn, the minor version revisions in that family are listed instead. This call returns one page. Use listManagedSchemaArnsPages to read subsequent pages. */
      listManagedSchemaArns: bindOperation(
        listManagedSchemaArnsOperationDefinition,
      ),
      /** Lists all attributes that are associated with an object. This call returns one page. Use listObjectAttributesPages to read subsequent pages. */
      listObjectAttributes: bindOperation(
        listObjectAttributesOperationDefinition,
      ),
      /** Returns a paginated list of child objects that are associated with a given object. This call returns one page. Use listObjectChildrenPages to read subsequent pages. */
      listObjectChildren: bindOperation(listObjectChildrenOperationDefinition),
      /** Retrieves all available parent paths for any object type such as node, leaf node, policy node, and index node objects. For more information about objects, see Directory Structure. This call returns one page. Use listObjectParentPathsPages to read subsequent pages. */
      listObjectParentPaths: bindOperation(
        listObjectParentPathsOperationDefinition,
      ),
      /** Lists parent objects that are associated with a given object in pagination fashion. This call returns one page. Use listObjectParentsPages to read subsequent pages. */
      listObjectParents: bindOperation(listObjectParentsOperationDefinition),
      /** Returns policies attached to an object in pagination fashion. This call returns one page. Use listObjectPoliciesPages to read subsequent pages. */
      listObjectPolicies: bindOperation(listObjectPoliciesOperationDefinition),
      /** Returns a paginated list of all the outgoing TypedLinkSpecifier information for an object. It also supports filtering by typed link facet and identity attributes. For more information, see Typed Links. */
      listOutgoingTypedLinks: bindOperation(listOutgoingTypedLinksOperation()),
      /** Returns all of the ObjectIdentifiers to which a given policy is attached. This call returns one page. Use listPolicyAttachmentsPages to read subsequent pages. */
      listPolicyAttachments: bindOperation(
        listPolicyAttachmentsOperationDefinition,
      ),
      /** Lists the major version families of each published schema. If a major version ARN is provided as SchemaArn, the minor version revisions in that family are listed instead. This call returns one page. Use listPublishedSchemaArnsPages to read subsequent pages. */
      listPublishedSchemaArns: bindOperation(
        listPublishedSchemaArnsOperationDefinition,
      ),
      /** Returns tags for a resource. Tagging is currently supported only for directories with a limit of 50 tags per directory. All 50 tags are returned for a given directory with this API call. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
      listTagsForResource: bindOperation(
        listTagsForResourceOperationDefinition,
      ),
      /** Returns a paginated list of all attribute definitions for a particular TypedLinkFacet. For more information, see Typed Links. This call returns one page. Use listTypedLinkFacetAttributesPages to read subsequent pages. */
      listTypedLinkFacetAttributes: bindOperation(
        listTypedLinkFacetAttributesOperationDefinition,
      ),
      /** Returns a paginated list of TypedLink facet names for a particular schema. For more information, see Typed Links. This call returns one page. Use listTypedLinkFacetNamesPages to read subsequent pages. */
      listTypedLinkFacetNames: bindOperation(
        listTypedLinkFacetNamesOperationDefinition,
      ),
      /** Lists all policies from the root of the Directory to the object specified. If there are no policies present, an empty list is returned. If policies are present, and if some objects don't have the policies attached, it returns the ObjectIdentifier for such objects. If policies are present, it returns ObjectIdentifier, policyId, and policyType. Paths that don't lead to the root from the target object are ignored. For more information, see Policies. This call returns one page. Use lookupPolicyPages to read subsequent pages. */
      lookupPolicy: bindOperation(lookupPolicyOperationDefinition),
      /** Publishes a development schema with a major version and a recommended minor version. */
      publishSchema: bindOperation(publishSchemaOperation()),
      /** Allows a schema to be updated using JSON upload. Only available for development schemas. See JSON Schema Format for more information. */
      putSchemaFromJson: bindOperation(putSchemaFromJsonOperation()),
      /** Removes the specified facet from the specified object. Success means AWS accepted the request. */
      removeFacetFromObject: bindOperation(removeFacetFromObjectOperation()),
      /** An API operation for adding tags to a resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** An API operation for removing tags from a resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Does the following: Success means AWS accepted the request. */
      updateFacet: bindOperation(updateFacetOperation()),
      /** Updates a given typed link’s attributes. Attributes to be updated must not contribute to the typed link’s identity, as defined by its IdentityAttributeOrder. Success means AWS accepted the request. */
      updateLinkAttributes: bindOperation(updateLinkAttributesOperation()),
      /** Updates a given object's attributes. */
      updateObjectAttributes: bindOperation(updateObjectAttributesOperation()),
      /** Updates the schema name with a new name. Only development schema names can be updated. */
      updateSchema: bindOperation(updateSchemaOperation()),
      /** Updates a TypedLinkFacet. For more information, see Typed Links. Success means AWS accepted the request. */
      updateTypedLinkFacet: bindOperation(updateTypedLinkFacetOperation()),
      /** Upgrades a single directory in-place using the PublishedSchemaArn with schema updates found in MinorVersion. Backwards-compatible minor version upgrades are instantaneously available for readers on all objects in the directory. Note: This is a synchronous API call and upgrades only one schema on a given directory per call. To upgrade multiple directories from one schema, you would need to call this API on each directory. */
      upgradeAppliedSchema: bindOperation(upgradeAppliedSchemaOperation()),
      /** Upgrades a published schema under a new minor version revision using the current contents of DevelopmentSchemaArn. */
      upgradePublishedSchema: bindOperation(upgradePublishedSchemaOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAppliedSchemaArnsPages: bindOperationPages(
        listAppliedSchemaArnsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAttachedIndicesPages: bindOperationPages(
        listAttachedIndicesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDevelopmentSchemaArnsPages: bindOperationPages(
        listDevelopmentSchemaArnsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDirectoriesPages: bindOperationPages(
        listDirectoriesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFacetAttributesPages: bindOperationPages(
        listFacetAttributesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFacetNamesPages: bindOperationPages(
        listFacetNamesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listIndexPages: bindOperationPages(listIndexOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listManagedSchemaArnsPages: bindOperationPages(
        listManagedSchemaArnsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listObjectAttributesPages: bindOperationPages(
        listObjectAttributesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listObjectChildrenPages: bindOperationPages(
        listObjectChildrenOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listObjectParentPathsPages: bindOperationPages(
        listObjectParentPathsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listObjectParentsPages: bindOperationPages(
        listObjectParentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listObjectPoliciesPages: bindOperationPages(
        listObjectPoliciesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPolicyAttachmentsPages: bindOperationPages(
        listPolicyAttachmentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPublishedSchemaArnsPages: bindOperationPages(
        listPublishedSchemaArnsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTagsForResourcePages: bindOperationPages(
        listTagsForResourceOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTypedLinkFacetAttributesPages: bindOperationPages(
        listTypedLinkFacetAttributesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTypedLinkFacetNamesPages: bindOperationPages(
        listTypedLinkFacetNamesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      lookupPolicyPages: bindOperationPages(lookupPolicyOperationDefinition),
    };
  },
);
