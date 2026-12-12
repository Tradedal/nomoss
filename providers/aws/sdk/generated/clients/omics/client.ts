import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsHttpBlobRequest } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { flow as FxFunction_flow } from "effect/Function";
import {
  Empty as HttpApiSchema_Empty,
  StreamUint8Array as HttpApiSchema_StreamUint8Array,
} from "effect/http-api/HttpApiSchema";
import {
  encodeKeys as FxSchema_encodeKeys,
  Uint8Array as FxSchema_Uint8Array,
} from "effect/Schema";
import {
  assign as FxStruct_assign,
  pick as FxStruct_pick,
} from "effect/Struct";
import {
  AbortMultipartReadSetUploadRequest as Schemas_AbortMultipartReadSetUploadRequest,
  AcceptShareRequest as Schemas_AcceptShareRequest,
  AcceptShareResponseContent as Schemas_AcceptShareResponseContent,
  AccessDeniedException as Schemas_AccessDeniedException,
  BatchDeleteReadSetRequest as Schemas_BatchDeleteReadSetRequest,
  BatchDeleteReadSetResponseContent as Schemas_BatchDeleteReadSetResponseContent,
  CancelAnnotationImportRequest as Schemas_CancelAnnotationImportRequest,
  CancelRunBatchRequest as Schemas_CancelRunBatchRequest,
  CancelRunRequest as Schemas_CancelRunRequest,
  CancelVariantImportRequest as Schemas_CancelVariantImportRequest,
  CompleteMultipartReadSetUploadRequest as Schemas_CompleteMultipartReadSetUploadRequest,
  CompleteMultipartReadSetUploadResponseContent as Schemas_CompleteMultipartReadSetUploadResponseContent,
  ConflictException as Schemas_ConflictException,
  CreateAnnotationStoreRequest as Schemas_CreateAnnotationStoreRequest,
  CreateAnnotationStoreResponseContent as Schemas_CreateAnnotationStoreResponseContent,
  CreateAnnotationStoreVersionRequest as Schemas_CreateAnnotationStoreVersionRequest,
  CreateAnnotationStoreVersionResponseContent as Schemas_CreateAnnotationStoreVersionResponseContent,
  CreateConfigurationRequest as Schemas_CreateConfigurationRequest,
  CreateConfigurationResponseContent as Schemas_CreateConfigurationResponseContent,
  CreateMultipartReadSetUploadRequest as Schemas_CreateMultipartReadSetUploadRequest,
  CreateMultipartReadSetUploadResponseContent as Schemas_CreateMultipartReadSetUploadResponseContent,
  CreateReferenceStoreRequest as Schemas_CreateReferenceStoreRequest,
  CreateReferenceStoreResponseContent as Schemas_CreateReferenceStoreResponseContent,
  CreateRunCacheRequest as Schemas_CreateRunCacheRequest,
  CreateRunCacheResponseContent as Schemas_CreateRunCacheResponseContent,
  CreateRunGroupRequest as Schemas_CreateRunGroupRequest,
  CreateRunGroupResponseContent as Schemas_CreateRunGroupResponseContent,
  CreateSequenceStoreRequest as Schemas_CreateSequenceStoreRequest,
  CreateSequenceStoreResponseContent as Schemas_CreateSequenceStoreResponseContent,
  CreateShareRequest as Schemas_CreateShareRequest,
  CreateShareResponseContent as Schemas_CreateShareResponseContent,
  CreateVariantStoreRequest as Schemas_CreateVariantStoreRequest,
  CreateVariantStoreResponseContent as Schemas_CreateVariantStoreResponseContent,
  CreateWorkflowRequest as Schemas_CreateWorkflowRequest,
  CreateWorkflowResponseContent as Schemas_CreateWorkflowResponseContent,
  CreateWorkflowVersionRequest as Schemas_CreateWorkflowVersionRequest,
  CreateWorkflowVersionResponseContent as Schemas_CreateWorkflowVersionResponseContent,
  DeleteAnnotationStoreRequest as Schemas_DeleteAnnotationStoreRequest,
  DeleteAnnotationStoreResponseContent as Schemas_DeleteAnnotationStoreResponseContent,
  DeleteAnnotationStoreVersionsRequest as Schemas_DeleteAnnotationStoreVersionsRequest,
  DeleteAnnotationStoreVersionsResponseContent as Schemas_DeleteAnnotationStoreVersionsResponseContent,
  DeleteBatchRequest as Schemas_DeleteBatchRequest,
  DeleteConfigurationRequest as Schemas_DeleteConfigurationRequest,
  DeleteReferenceRequest as Schemas_DeleteReferenceRequest,
  DeleteReferenceStoreRequest as Schemas_DeleteReferenceStoreRequest,
  DeleteRunBatchRequest as Schemas_DeleteRunBatchRequest,
  DeleteRunCacheRequest as Schemas_DeleteRunCacheRequest,
  DeleteRunGroupRequest as Schemas_DeleteRunGroupRequest,
  DeleteRunRequest as Schemas_DeleteRunRequest,
  DeleteS3AccessPolicyRequest as Schemas_DeleteS3AccessPolicyRequest,
  DeleteSequenceStoreRequest as Schemas_DeleteSequenceStoreRequest,
  DeleteShareRequest as Schemas_DeleteShareRequest,
  DeleteShareResponseContent as Schemas_DeleteShareResponseContent,
  DeleteVariantStoreRequest as Schemas_DeleteVariantStoreRequest,
  DeleteVariantStoreResponseContent as Schemas_DeleteVariantStoreResponseContent,
  DeleteWorkflowRequest as Schemas_DeleteWorkflowRequest,
  DeleteWorkflowVersionRequest as Schemas_DeleteWorkflowVersionRequest,
  GetAnnotationImportJobResponseContent as Schemas_GetAnnotationImportJobResponseContent,
  GetAnnotationImportRequest as Schemas_GetAnnotationImportRequest,
  GetAnnotationStoreRequest as Schemas_GetAnnotationStoreRequest,
  GetAnnotationStoreResponseContent as Schemas_GetAnnotationStoreResponseContent,
  GetAnnotationStoreVersionRequest as Schemas_GetAnnotationStoreVersionRequest,
  GetAnnotationStoreVersionResponseContent as Schemas_GetAnnotationStoreVersionResponseContent,
  GetBatchRequest as Schemas_GetBatchRequest,
  GetBatchResponseContent as Schemas_GetBatchResponseContent,
  GetConfigurationRequest as Schemas_GetConfigurationRequest,
  GetConfigurationResponseContent as Schemas_GetConfigurationResponseContent,
  GetReadSetActivationJobRequest as Schemas_GetReadSetActivationJobRequest,
  GetReadSetActivationJobResponseContent as Schemas_GetReadSetActivationJobResponseContent,
  GetReadSetExportJobRequest as Schemas_GetReadSetExportJobRequest,
  GetReadSetExportJobResponseContent as Schemas_GetReadSetExportJobResponseContent,
  GetReadSetImportJobRequest as Schemas_GetReadSetImportJobRequest,
  GetReadSetImportJobResponseContent as Schemas_GetReadSetImportJobResponseContent,
  GetReadSetMetadataRequest as Schemas_GetReadSetMetadataRequest,
  GetReadSetMetadataResponseContent as Schemas_GetReadSetMetadataResponseContent,
  GetReadSetRequest as Schemas_GetReadSetRequest,
  GetReferenceImportJobRequest as Schemas_GetReferenceImportJobRequest,
  GetReferenceImportJobResponseContent as Schemas_GetReferenceImportJobResponseContent,
  GetReferenceMetadataRequest as Schemas_GetReferenceMetadataRequest,
  GetReferenceMetadataResponseContent as Schemas_GetReferenceMetadataResponseContent,
  GetReferenceRequest as Schemas_GetReferenceRequest,
  GetReferenceStoreRequest as Schemas_GetReferenceStoreRequest,
  GetReferenceStoreResponseContent as Schemas_GetReferenceStoreResponseContent,
  GetRunCacheRequest as Schemas_GetRunCacheRequest,
  GetRunCacheResponseContent as Schemas_GetRunCacheResponseContent,
  GetRunGroupRequest as Schemas_GetRunGroupRequest,
  GetRunGroupResponseContent as Schemas_GetRunGroupResponseContent,
  GetRunRequest as Schemas_GetRunRequest,
  GetRunResponseContent as Schemas_GetRunResponseContent,
  GetRunTaskRequest as Schemas_GetRunTaskRequest,
  GetRunTaskResponseContent as Schemas_GetRunTaskResponseContent,
  GetS3AccessPolicyRequest as Schemas_GetS3AccessPolicyRequest,
  GetS3AccessPolicyResponseContent as Schemas_GetS3AccessPolicyResponseContent,
  GetSequenceStoreRequest as Schemas_GetSequenceStoreRequest,
  GetSequenceStoreResponseContent as Schemas_GetSequenceStoreResponseContent,
  GetShareRequest as Schemas_GetShareRequest,
  GetShareResponseContent as Schemas_GetShareResponseContent,
  GetVariantImportJobResponseContent as Schemas_GetVariantImportJobResponseContent,
  GetVariantImportRequest as Schemas_GetVariantImportRequest,
  GetVariantStoreRequest as Schemas_GetVariantStoreRequest,
  GetVariantStoreResponseContent as Schemas_GetVariantStoreResponseContent,
  GetWorkflowRequest as Schemas_GetWorkflowRequest,
  GetWorkflowResponseContent as Schemas_GetWorkflowResponseContent,
  GetWorkflowVersionRequest as Schemas_GetWorkflowVersionRequest,
  GetWorkflowVersionResponseContent as Schemas_GetWorkflowVersionResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListAnnotationImportJobsRequest as Schemas_ListAnnotationImportJobsRequest,
  ListAnnotationImportJobsResponseContent as Schemas_ListAnnotationImportJobsResponseContent,
  ListAnnotationStoresRequest as Schemas_ListAnnotationStoresRequest,
  ListAnnotationStoresResponseContent as Schemas_ListAnnotationStoresResponseContent,
  ListAnnotationStoreVersionsRequest as Schemas_ListAnnotationStoreVersionsRequest,
  ListAnnotationStoreVersionsResponseContent as Schemas_ListAnnotationStoreVersionsResponseContent,
  ListBatchRequest as Schemas_ListBatchRequest,
  ListBatchResponseContent as Schemas_ListBatchResponseContent,
  ListConfigurationsRequest as Schemas_ListConfigurationsRequest,
  ListConfigurationsResponseContent as Schemas_ListConfigurationsResponseContent,
  ListMultipartReadSetUploadsRequest as Schemas_ListMultipartReadSetUploadsRequest,
  ListMultipartReadSetUploadsResponseContent as Schemas_ListMultipartReadSetUploadsResponseContent,
  ListReadSetActivationJobsRequest as Schemas_ListReadSetActivationJobsRequest,
  ListReadSetActivationJobsResponseContent as Schemas_ListReadSetActivationJobsResponseContent,
  ListReadSetExportJobsRequest as Schemas_ListReadSetExportJobsRequest,
  ListReadSetExportJobsResponseContent as Schemas_ListReadSetExportJobsResponseContent,
  ListReadSetImportJobsRequest as Schemas_ListReadSetImportJobsRequest,
  ListReadSetImportJobsResponseContent as Schemas_ListReadSetImportJobsResponseContent,
  ListReadSetsRequest as Schemas_ListReadSetsRequest,
  ListReadSetsResponseContent as Schemas_ListReadSetsResponseContent,
  ListReadSetUploadPartsRequest as Schemas_ListReadSetUploadPartsRequest,
  ListReadSetUploadPartsResponseContent as Schemas_ListReadSetUploadPartsResponseContent,
  ListReferenceImportJobsRequest as Schemas_ListReferenceImportJobsRequest,
  ListReferenceImportJobsResponseContent as Schemas_ListReferenceImportJobsResponseContent,
  ListReferenceStoresRequest as Schemas_ListReferenceStoresRequest,
  ListReferenceStoresResponseContent as Schemas_ListReferenceStoresResponseContent,
  ListReferencesRequest as Schemas_ListReferencesRequest,
  ListReferencesResponseContent as Schemas_ListReferencesResponseContent,
  ListRunCachesRequest as Schemas_ListRunCachesRequest,
  ListRunCachesResponseContent as Schemas_ListRunCachesResponseContent,
  ListRunGroupsRequest as Schemas_ListRunGroupsRequest,
  ListRunGroupsResponseContent as Schemas_ListRunGroupsResponseContent,
  ListRunsInBatchRequest as Schemas_ListRunsInBatchRequest,
  ListRunsInBatchResponseContent as Schemas_ListRunsInBatchResponseContent,
  ListRunsRequest as Schemas_ListRunsRequest,
  ListRunsResponseContent as Schemas_ListRunsResponseContent,
  ListRunTasksRequest as Schemas_ListRunTasksRequest,
  ListRunTasksResponseContent as Schemas_ListRunTasksResponseContent,
  ListSequenceStoresRequest as Schemas_ListSequenceStoresRequest,
  ListSequenceStoresResponseContent as Schemas_ListSequenceStoresResponseContent,
  ListSharesRequest as Schemas_ListSharesRequest,
  ListSharesResponseContent as Schemas_ListSharesResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ListVariantImportJobsRequest as Schemas_ListVariantImportJobsRequest,
  ListVariantImportJobsResponseContent as Schemas_ListVariantImportJobsResponseContent,
  ListVariantStoresRequest as Schemas_ListVariantStoresRequest,
  ListVariantStoresResponseContent as Schemas_ListVariantStoresResponseContent,
  ListWorkflowsRequest as Schemas_ListWorkflowsRequest,
  ListWorkflowsResponseContent as Schemas_ListWorkflowsResponseContent,
  ListWorkflowVersionsRequest as Schemas_ListWorkflowVersionsRequest,
  ListWorkflowVersionsResponseContent as Schemas_ListWorkflowVersionsResponseContent,
  NotSupportedOperationException as Schemas_NotSupportedOperationException,
  PutS3AccessPolicyRequest as Schemas_PutS3AccessPolicyRequest,
  PutS3AccessPolicyResponseContent as Schemas_PutS3AccessPolicyResponseContent,
  RangeNotSatisfiableException as Schemas_RangeNotSatisfiableException,
  RequestTimeoutException as Schemas_RequestTimeoutException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartAnnotationImportJobResponseContent as Schemas_StartAnnotationImportJobResponseContent,
  StartAnnotationImportRequest as Schemas_StartAnnotationImportRequest,
  StartReadSetActivationJobRequest as Schemas_StartReadSetActivationJobRequest,
  StartReadSetActivationJobResponseContent as Schemas_StartReadSetActivationJobResponseContent,
  StartReadSetExportJobRequest as Schemas_StartReadSetExportJobRequest,
  StartReadSetExportJobResponseContent as Schemas_StartReadSetExportJobResponseContent,
  StartReadSetImportJobRequest as Schemas_StartReadSetImportJobRequest,
  StartReadSetImportJobResponseContent as Schemas_StartReadSetImportJobResponseContent,
  StartReferenceImportJobRequest as Schemas_StartReferenceImportJobRequest,
  StartReferenceImportJobResponseContent as Schemas_StartReferenceImportJobResponseContent,
  StartRunBatchRequest as Schemas_StartRunBatchRequest,
  StartRunBatchResponseContent as Schemas_StartRunBatchResponseContent,
  StartRunRequest as Schemas_StartRunRequest,
  StartRunResponseContent as Schemas_StartRunResponseContent,
  StartVariantImportJobResponseContent as Schemas_StartVariantImportJobResponseContent,
  StartVariantImportRequest as Schemas_StartVariantImportRequest,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateAnnotationStoreRequest as Schemas_UpdateAnnotationStoreRequest,
  UpdateAnnotationStoreResponseContent as Schemas_UpdateAnnotationStoreResponseContent,
  UpdateAnnotationStoreVersionRequest as Schemas_UpdateAnnotationStoreVersionRequest,
  UpdateAnnotationStoreVersionResponseContent as Schemas_UpdateAnnotationStoreVersionResponseContent,
  UpdateRunCacheRequest as Schemas_UpdateRunCacheRequest,
  UpdateRunGroupRequest as Schemas_UpdateRunGroupRequest,
  UpdateSequenceStoreRequest as Schemas_UpdateSequenceStoreRequest,
  UpdateSequenceStoreResponseContent as Schemas_UpdateSequenceStoreResponseContent,
  UpdateVariantStoreRequest as Schemas_UpdateVariantStoreRequest,
  UpdateVariantStoreResponseContent as Schemas_UpdateVariantStoreResponseContent,
  UpdateWorkflowRequest as Schemas_UpdateWorkflowRequest,
  UpdateWorkflowVersionRequest as Schemas_UpdateWorkflowVersionRequest,
  UploadReadSetPartRequest as Schemas_UploadReadSetPartRequest,
  UploadReadSetPartResponseContent as Schemas_UploadReadSetPartResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const omicsService: AwsServiceDefinition = {
  service: "com.amazonaws.omics#Omics",
  version: "2022-11-28",
  protocol: "restJson1",
  signingName: "omics",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://omics.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://omics.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://omics.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://omics.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://omics.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://omics.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://omics-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://omics-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://omics-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://omics-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://omics-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://omics-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://omics.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://omics.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://omics.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://omics.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://omics.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://omics.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://omics-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://omics-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://omics-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://omics-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://omics-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://omics-fips.{region}.api.amazonwebservices.eu",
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

const omicsErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const omicsErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const omicsErrorNotSupportedOperationException = {
  name: "NotSupportedOperationException",
  retryable: null,
  schema: Schemas_NotSupportedOperationException,
};

const omicsErrorRequestTimeoutException = {
  name: "RequestTimeoutException",
  retryable: null,
  schema: Schemas_RequestTimeoutException,
};

const omicsErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const omicsErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const omicsErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_ThrottlingException,
};

const omicsErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const omicsErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const omicsErrorRangeNotSatisfiableException = {
  name: "RangeNotSatisfiableException",
  retryable: {},
  schema: Schemas_RangeNotSatisfiableException,
};

const abortMultipartReadSetUploadOperation = () =>
  ({
    hostPrefix: "control-storage-",
    name: "AbortMultipartReadSetUpload",
    method: "DELETE",
    path: "/sequencestore/:sequenceStoreId/upload/:uploadId/abort",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AbortMultipartReadSetUploadRequest.mapFields(
        FxStruct_pick(["uploadId", "sequenceStoreId"]),
      ),
    },
    input: Schemas_AbortMultipartReadSetUploadRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorInternalServerException,
      omicsErrorNotSupportedOperationException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const acceptShareOperation = () =>
  ({
    hostPrefix: "analytics-",
    name: "AcceptShare",
    method: "POST",
    path: "/share/:shareId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AcceptShareRequest.mapFields(FxStruct_pick(["shareId"])),
    },
    input: Schemas_AcceptShareRequest,
    output: Schemas_AcceptShareResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorConflictException,
      omicsErrorInternalServerException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const batchDeleteReadSetOperation = () =>
  ({
    hostPrefix: "control-storage-",
    name: "BatchDeleteReadSet",
    method: "POST",
    path: "/sequencestore/:sequenceStoreId/readset/batch/delete",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchDeleteReadSetRequest.mapFields(
        FxStruct_pick(["sequenceStoreId"]),
      ),
      payload: Schemas_BatchDeleteReadSetRequest.mapFields(
        FxStruct_pick(["ids"]),
      ),
    },
    input: Schemas_BatchDeleteReadSetRequest,
    output: Schemas_BatchDeleteReadSetResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const cancelAnnotationImportJobOperation = () =>
  ({
    hostPrefix: "analytics-",
    name: "CancelAnnotationImportJob",
    method: "DELETE",
    path: "/import/annotation/:jobId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CancelAnnotationImportRequest.mapFields(
        FxStruct_pick(["jobId"]),
      ),
    },
    input: Schemas_CancelAnnotationImportRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorInternalServerException,
      omicsErrorResourceNotFoundException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const cancelRunOperation = () =>
  ({
    hostPrefix: "workflows-",
    name: "CancelRun",
    method: "POST",
    path: "/run/:id/cancel",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_CancelRunRequest.mapFields(FxStruct_pick(["id"])),
    },
    input: Schemas_CancelRunRequest,
    output: HttpApiSchema_Empty(202),
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorConflictException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const cancelRunBatchOperation = () =>
  ({
    hostPrefix: "workflows-",
    name: "CancelRunBatch",
    method: "POST",
    path: "/runBatch/cancel",
    rest: {
      status: 202,
    },
    requestFields: {
      payload: Schemas_CancelRunBatchRequest.mapFields(
        FxStruct_pick(["batchId"]),
      ),
    },
    input: Schemas_CancelRunBatchRequest,
    output: HttpApiSchema_Empty(202),
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorConflictException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const cancelVariantImportJobOperation = () =>
  ({
    hostPrefix: "analytics-",
    name: "CancelVariantImportJob",
    method: "DELETE",
    path: "/import/variant/:jobId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CancelVariantImportRequest.mapFields(
        FxStruct_pick(["jobId"]),
      ),
    },
    input: Schemas_CancelVariantImportRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorInternalServerException,
      omicsErrorResourceNotFoundException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const completeMultipartReadSetUploadOperation = () =>
  ({
    hostPrefix: "storage-",
    name: "CompleteMultipartReadSetUpload",
    method: "POST",
    path: "/sequencestore/:sequenceStoreId/upload/:uploadId/complete",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CompleteMultipartReadSetUploadRequest.mapFields(
        FxStruct_pick(["uploadId", "sequenceStoreId"]),
      ),
      payload: Schemas_CompleteMultipartReadSetUploadRequest.mapFields(
        FxStruct_pick(["parts"]),
      ),
    },
    input: Schemas_CompleteMultipartReadSetUploadRequest,
    output: Schemas_CompleteMultipartReadSetUploadResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorInternalServerException,
      omicsErrorNotSupportedOperationException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const createAnnotationStoreOperation = () =>
  ({
    hostPrefix: "analytics-",
    name: "CreateAnnotationStore",
    method: "POST",
    path: "/annotationStore",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateAnnotationStoreRequest.mapFields(
        FxStruct_pick([
          "reference",
          "storeFormat",
          "name",
          "storeOptions",
          "description",
          "sseConfig",
          "versionName",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateAnnotationStoreRequest,
    output: Schemas_CreateAnnotationStoreResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorConflictException,
      omicsErrorInternalServerException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const createAnnotationStoreVersionOperation = () =>
  ({
    hostPrefix: "analytics-",
    name: "CreateAnnotationStoreVersion",
    method: "POST",
    path: "/annotationStore/:name/version",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateAnnotationStoreVersionRequest.mapFields(
        FxStruct_pick(["name"]),
      ),
      payload: Schemas_CreateAnnotationStoreVersionRequest.mapFields(
        FxStruct_pick(["versionOptions", "description", "versionName", "tags"]),
      ),
    },
    input: Schemas_CreateAnnotationStoreVersionRequest,
    output: Schemas_CreateAnnotationStoreVersionResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorConflictException,
      omicsErrorInternalServerException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const createConfigurationOperation = () =>
  ({
    hostPrefix: "workflows-",
    name: "CreateConfiguration",
    method: "POST",
    path: "/configuration",
    idempotencyTokens: ["requestId"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateConfigurationRequest.mapFields(
        FxStruct_pick([
          "runConfigurations",
          "requestId",
          "name",
          "description",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateConfigurationRequest,
    output: Schemas_CreateConfigurationResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorConflictException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const createMultipartReadSetUploadOperation = () =>
  ({
    hostPrefix: "control-storage-",
    name: "CreateMultipartReadSetUpload",
    method: "POST",
    path: "/sequencestore/:sequenceStoreId/upload",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateMultipartReadSetUploadRequest.mapFields(
        FxStruct_pick(["sequenceStoreId"]),
      ),
      payload: Schemas_CreateMultipartReadSetUploadRequest.mapFields(
        FxStruct_pick([
          "sourceFileType",
          "sampleId",
          "clientToken",
          "name",
          "referenceArn",
          "description",
          "subjectId",
          "generatedFrom",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateMultipartReadSetUploadRequest,
    output: Schemas_CreateMultipartReadSetUploadResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorInternalServerException,
      omicsErrorNotSupportedOperationException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const createReferenceStoreOperation = () =>
  ({
    hostPrefix: "control-storage-",
    name: "CreateReferenceStore",
    method: "POST",
    path: "/referencestore",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateReferenceStoreRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "name",
          "description",
          "sseConfig",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateReferenceStoreRequest,
    output: Schemas_CreateReferenceStoreResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const createRunCacheOperation = () =>
  ({
    hostPrefix: "workflows-",
    name: "CreateRunCache",
    method: "POST",
    path: "/runCache",
    idempotencyTokens: ["requestId"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateRunCacheRequest.mapFields(
        FxStruct_pick([
          "cacheBucketOwnerId",
          "requestId",
          "cacheS3Location",
          "name",
          "description",
          "cacheBehavior",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateRunCacheRequest,
    output: Schemas_CreateRunCacheResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorConflictException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const createRunGroupOperation = () =>
  ({
    hostPrefix: "workflows-",
    name: "CreateRunGroup",
    method: "POST",
    path: "/runGroup",
    idempotencyTokens: ["requestId"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateRunGroupRequest.mapFields(
        FxStruct_pick([
          "maxGpus",
          "maxRuns",
          "requestId",
          "maxCpus",
          "name",
          "maxDuration",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateRunGroupRequest,
    output: Schemas_CreateRunGroupResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorConflictException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const createSequenceStoreOperation = () =>
  ({
    hostPrefix: "control-storage-",
    name: "CreateSequenceStore",
    method: "POST",
    path: "/sequencestore",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateSequenceStoreRequest.mapFields(
        FxStruct_pick([
          "s3AccessConfig",
          "clientToken",
          "name",
          "description",
          "sseConfig",
          "fallbackLocation",
          "tags",
          "eTagAlgorithmFamily",
          "propagatedSetLevelTags",
        ]),
      ),
    },
    input: Schemas_CreateSequenceStoreRequest,
    output: Schemas_CreateSequenceStoreResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const createShareOperation = () =>
  ({
    hostPrefix: "analytics-",
    name: "CreateShare",
    method: "POST",
    path: "/share",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateShareRequest.mapFields(
        FxStruct_pick(["resourceArn", "shareName", "principalSubscriber"]),
      ),
    },
    input: Schemas_CreateShareRequest,
    output: Schemas_CreateShareResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorConflictException,
      omicsErrorInternalServerException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const createVariantStoreOperation = () =>
  ({
    hostPrefix: "analytics-",
    name: "CreateVariantStore",
    method: "POST",
    path: "/variantStore",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateVariantStoreRequest.mapFields(
        FxStruct_pick([
          "reference",
          "name",
          "description",
          "sseConfig",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateVariantStoreRequest,
    output: Schemas_CreateVariantStoreResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorConflictException,
      omicsErrorInternalServerException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const createWorkflowOperation = () =>
  ({
    hostPrefix: "workflows-",
    name: "CreateWorkflow",
    method: "POST",
    path: "/workflow",
    idempotencyTokens: ["requestId"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateWorkflowRequest.mapFields(
        FxStruct_pick([
          "containerRegistryMapUri",
          "description",
          "containerRegistryMap",
          "main",
          "storageCapacity",
          "definitionUri",
          "parameterTemplatePath",
          "tags",
          "readmeMarkdown",
          "definitionRepository",
          "workflowBucketOwnerId",
          "engine",
          "requestId",
          "name",
          "accelerators",
          "storageType",
          "readmePath",
          "definitionZip",
          "parameterTemplate",
          "readmeUri",
        ]),
      ),
    },
    input: Schemas_CreateWorkflowRequest,
    output: Schemas_CreateWorkflowResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorConflictException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const createWorkflowVersionOperation = () =>
  ({
    hostPrefix: "workflows-",
    name: "CreateWorkflowVersion",
    method: "POST",
    path: "/workflow/:workflowId/version",
    idempotencyTokens: ["requestId"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateWorkflowVersionRequest.mapFields(
        FxStruct_pick(["workflowId"]),
      ),
      payload: Schemas_CreateWorkflowVersionRequest.mapFields(
        FxStruct_pick([
          "containerRegistryMapUri",
          "description",
          "containerRegistryMap",
          "main",
          "storageCapacity",
          "versionName",
          "definitionUri",
          "parameterTemplatePath",
          "tags",
          "readmeMarkdown",
          "workflowBucketOwnerId",
          "definitionRepository",
          "engine",
          "requestId",
          "accelerators",
          "storageType",
          "readmePath",
          "definitionZip",
          "parameterTemplate",
          "readmeUri",
        ]),
      ),
    },
    input: Schemas_CreateWorkflowVersionRequest,
    output: Schemas_CreateWorkflowVersionResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorConflictException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const deleteAnnotationStoreOperation = () =>
  ({
    hostPrefix: "analytics-",
    name: "DeleteAnnotationStore",
    method: "DELETE",
    path: "/annotationStore/:name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteAnnotationStoreRequest.mapFields(
        FxStruct_pick(["name"]),
      ),
      query: Schemas_DeleteAnnotationStoreRequest.mapFields(
        FxStruct_pick(["force"]),
      ),
    },
    input: Schemas_DeleteAnnotationStoreRequest,
    output: Schemas_DeleteAnnotationStoreResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorConflictException,
      omicsErrorInternalServerException,
      omicsErrorResourceNotFoundException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const deleteAnnotationStoreVersionsOperation = () =>
  ({
    hostPrefix: "analytics-",
    name: "DeleteAnnotationStoreVersions",
    method: "POST",
    path: "/annotationStore/:name/versions/delete",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteAnnotationStoreVersionsRequest.mapFields(
        FxStruct_pick(["name"]),
      ),
      query: Schemas_DeleteAnnotationStoreVersionsRequest.mapFields(
        FxStruct_pick(["force"]),
      ),
      payload: Schemas_DeleteAnnotationStoreVersionsRequest.mapFields(
        FxStruct_pick(["versions"]),
      ),
    },
    input: Schemas_DeleteAnnotationStoreVersionsRequest,
    output: Schemas_DeleteAnnotationStoreVersionsResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorConflictException,
      omicsErrorInternalServerException,
      omicsErrorResourceNotFoundException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const deleteBatchOperation = () =>
  ({
    hostPrefix: "workflows-",
    name: "DeleteBatch",
    method: "DELETE",
    path: "/runBatch/:batchId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteBatchRequest.mapFields(FxStruct_pick(["batchId"])),
    },
    input: Schemas_DeleteBatchRequest,
    output: HttpApiSchema_Empty(202),
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorConflictException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const deleteConfigurationOperation = () =>
  ({
    hostPrefix: "workflows-",
    name: "DeleteConfiguration",
    method: "DELETE",
    path: "/configuration/:name",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteConfigurationRequest.mapFields(
        FxStruct_pick(["name"]),
      ),
    },
    input: Schemas_DeleteConfigurationRequest,
    output: HttpApiSchema_Empty(202),
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorConflictException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const deleteReferenceOperation = () =>
  ({
    hostPrefix: "control-storage-",
    name: "DeleteReference",
    method: "DELETE",
    path: "/referencestore/:referenceStoreId/reference/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteReferenceRequest.mapFields(
        FxStruct_pick(["referenceStoreId", "id"]),
      ),
    },
    input: Schemas_DeleteReferenceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorConflictException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const deleteReferenceStoreOperation = () =>
  ({
    hostPrefix: "control-storage-",
    name: "DeleteReferenceStore",
    method: "DELETE",
    path: "/referencestore/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteReferenceStoreRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
    },
    input: Schemas_DeleteReferenceStoreRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorConflictException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const deleteRunOperation = () =>
  ({
    hostPrefix: "workflows-",
    name: "DeleteRun",
    method: "DELETE",
    path: "/run/:id",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteRunRequest.mapFields(FxStruct_pick(["id"])),
    },
    input: Schemas_DeleteRunRequest,
    output: HttpApiSchema_Empty(202),
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorConflictException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const deleteRunBatchOperation = () =>
  ({
    hostPrefix: "workflows-",
    name: "DeleteRunBatch",
    method: "POST",
    path: "/runBatch/delete",
    rest: {
      status: 202,
    },
    requestFields: {
      payload: Schemas_DeleteRunBatchRequest.mapFields(
        FxStruct_pick(["batchId"]),
      ),
    },
    input: Schemas_DeleteRunBatchRequest,
    output: HttpApiSchema_Empty(202),
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorConflictException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const deleteRunCacheOperation = () =>
  ({
    hostPrefix: "workflows-",
    name: "DeleteRunCache",
    method: "DELETE",
    path: "/runCache/:id",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteRunCacheRequest.mapFields(FxStruct_pick(["id"])),
    },
    input: Schemas_DeleteRunCacheRequest,
    output: HttpApiSchema_Empty(202),
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorConflictException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const deleteRunGroupOperation = () =>
  ({
    hostPrefix: "workflows-",
    name: "DeleteRunGroup",
    method: "DELETE",
    path: "/runGroup/:id",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteRunGroupRequest.mapFields(FxStruct_pick(["id"])),
    },
    input: Schemas_DeleteRunGroupRequest,
    output: HttpApiSchema_Empty(202),
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorConflictException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const deleteS3AccessPolicyOperation = () =>
  ({
    hostPrefix: "control-storage-",
    name: "DeleteS3AccessPolicy",
    method: "DELETE",
    path: "/s3accesspolicy/:s3AccessPointArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteS3AccessPolicyRequest.mapFields(
        FxStruct_pick(["s3AccessPointArn"]),
      ),
    },
    input: Schemas_DeleteS3AccessPolicyRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorInternalServerException,
      omicsErrorNotSupportedOperationException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const deleteSequenceStoreOperation = () =>
  ({
    hostPrefix: "control-storage-",
    name: "DeleteSequenceStore",
    method: "DELETE",
    path: "/sequencestore/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteSequenceStoreRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
    },
    input: Schemas_DeleteSequenceStoreRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorConflictException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const deleteShareOperation = () =>
  ({
    hostPrefix: "analytics-",
    name: "DeleteShare",
    method: "DELETE",
    path: "/share/:shareId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteShareRequest.mapFields(FxStruct_pick(["shareId"])),
    },
    input: Schemas_DeleteShareRequest,
    output: Schemas_DeleteShareResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorConflictException,
      omicsErrorInternalServerException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const deleteVariantStoreOperation = () =>
  ({
    hostPrefix: "analytics-",
    name: "DeleteVariantStore",
    method: "DELETE",
    path: "/variantStore/:name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteVariantStoreRequest.mapFields(
        FxStruct_pick(["name"]),
      ),
      query: Schemas_DeleteVariantStoreRequest.mapFields(
        FxStruct_pick(["force"]),
      ),
    },
    input: Schemas_DeleteVariantStoreRequest,
    output: Schemas_DeleteVariantStoreResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorConflictException,
      omicsErrorInternalServerException,
      omicsErrorResourceNotFoundException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const deleteWorkflowOperation = () =>
  ({
    hostPrefix: "workflows-",
    name: "DeleteWorkflow",
    method: "DELETE",
    path: "/workflow/:id",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteWorkflowRequest.mapFields(FxStruct_pick(["id"])),
    },
    input: Schemas_DeleteWorkflowRequest,
    output: HttpApiSchema_Empty(202),
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorConflictException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const deleteWorkflowVersionOperation = () =>
  ({
    hostPrefix: "workflows-",
    name: "DeleteWorkflowVersion",
    method: "DELETE",
    path: "/workflow/:workflowId/version/:versionName",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteWorkflowVersionRequest.mapFields(
        FxStruct_pick(["versionName", "workflowId"]),
      ),
    },
    input: Schemas_DeleteWorkflowVersionRequest,
    output: HttpApiSchema_Empty(202),
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorConflictException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const getAnnotationImportJobOperation = () =>
  ({
    hostPrefix: "analytics-",
    name: "GetAnnotationImportJob",
    method: "GET",
    path: "/import/annotation/:jobId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAnnotationImportRequest.mapFields(
        FxStruct_pick(["jobId"]),
      ),
    },
    input: Schemas_GetAnnotationImportRequest,
    output: Schemas_GetAnnotationImportJobResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorInternalServerException,
      omicsErrorResourceNotFoundException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const getAnnotationStoreOperation = () =>
  ({
    hostPrefix: "analytics-",
    name: "GetAnnotationStore",
    method: "GET",
    path: "/annotationStore/:name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAnnotationStoreRequest.mapFields(
        FxStruct_pick(["name"]),
      ),
    },
    input: Schemas_GetAnnotationStoreRequest,
    output: Schemas_GetAnnotationStoreResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorInternalServerException,
      omicsErrorResourceNotFoundException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const getAnnotationStoreVersionOperation = () =>
  ({
    hostPrefix: "analytics-",
    name: "GetAnnotationStoreVersion",
    method: "GET",
    path: "/annotationStore/:name/version/:versionName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAnnotationStoreVersionRequest.mapFields(
        FxStruct_pick(["name", "versionName"]),
      ),
    },
    input: Schemas_GetAnnotationStoreVersionRequest,
    output: Schemas_GetAnnotationStoreVersionResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorInternalServerException,
      omicsErrorResourceNotFoundException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const getBatchOperation = () =>
  ({
    hostPrefix: "workflows-",
    name: "GetBatch",
    method: "GET",
    path: "/runBatch/:batchId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetBatchRequest.mapFields(FxStruct_pick(["batchId"])),
    },
    input: Schemas_GetBatchRequest,
    output: Schemas_GetBatchResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const getConfigurationOperation = () =>
  ({
    hostPrefix: "workflows-",
    name: "GetConfiguration",
    method: "GET",
    path: "/configuration/:name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetConfigurationRequest.mapFields(
        FxStruct_pick(["name"]),
      ),
    },
    input: Schemas_GetConfigurationRequest,
    output: Schemas_GetConfigurationResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorConflictException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const getReadSetOperation = () =>
  ({
    hostPrefix: "storage-",
    name: "GetReadSet",
    method: "GET",
    path: "/sequencestore/:sequenceStoreId/readset/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetReadSetRequest.mapFields(
        FxStruct_pick(["id", "sequenceStoreId"]),
      ),
      query: Schemas_GetReadSetRequest.mapFields(
        FxStruct_pick(["file", "partNumber"]),
      ),
    },
    input: Schemas_GetReadSetRequest,
    output: HttpApiSchema_StreamUint8Array({
      contentType: "application/octet-stream",
    }),
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorConflictException,
      omicsErrorInternalServerException,
      omicsErrorRangeNotSatisfiableException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const getReadSetActivationJobOperation = () =>
  ({
    hostPrefix: "control-storage-",
    name: "GetReadSetActivationJob",
    method: "GET",
    path: "/sequencestore/:sequenceStoreId/activationjob/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetReadSetActivationJobRequest.mapFields(
        FxStruct_pick(["id", "sequenceStoreId"]),
      ),
    },
    input: Schemas_GetReadSetActivationJobRequest,
    output: Schemas_GetReadSetActivationJobResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const getReadSetExportJobOperation = () =>
  ({
    hostPrefix: "control-storage-",
    name: "GetReadSetExportJob",
    method: "GET",
    path: "/sequencestore/:sequenceStoreId/exportjob/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetReadSetExportJobRequest.mapFields(
        FxStruct_pick(["id", "sequenceStoreId"]),
      ),
    },
    input: Schemas_GetReadSetExportJobRequest,
    output: Schemas_GetReadSetExportJobResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const getReadSetImportJobOperation = () =>
  ({
    hostPrefix: "control-storage-",
    name: "GetReadSetImportJob",
    method: "GET",
    path: "/sequencestore/:sequenceStoreId/importjob/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetReadSetImportJobRequest.mapFields(
        FxStruct_pick(["id", "sequenceStoreId"]),
      ),
    },
    input: Schemas_GetReadSetImportJobRequest,
    output: Schemas_GetReadSetImportJobResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const getReadSetMetadataOperation = () =>
  ({
    hostPrefix: "control-storage-",
    name: "GetReadSetMetadata",
    method: "GET",
    path: "/sequencestore/:sequenceStoreId/readset/:id/metadata",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetReadSetMetadataRequest.mapFields(
        FxStruct_pick(["id", "sequenceStoreId"]),
      ),
    },
    input: Schemas_GetReadSetMetadataRequest,
    output: Schemas_GetReadSetMetadataResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const getReferenceOperation = () =>
  ({
    hostPrefix: "storage-",
    name: "GetReference",
    method: "GET",
    path: "/referencestore/:referenceStoreId/reference/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetReferenceRequest.mapFields(
        FxStruct_pick(["referenceStoreId", "id"]),
      ),
      query: Schemas_GetReferenceRequest.mapFields(
        FxStruct_pick(["file", "partNumber"]),
      ),
      headers: Schemas_GetReferenceRequest.mapFields(
        FxStruct_pick(["range"]),
      ).pipe(
        FxSchema_encodeKeys({
          range: "Range",
        }),
      ),
    },
    input: Schemas_GetReferenceRequest,
    output: HttpApiSchema_StreamUint8Array({
      contentType: "application/octet-stream",
    }),
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorInternalServerException,
      omicsErrorRangeNotSatisfiableException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const getReferenceImportJobOperation = () =>
  ({
    hostPrefix: "control-storage-",
    name: "GetReferenceImportJob",
    method: "GET",
    path: "/referencestore/:referenceStoreId/importjob/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetReferenceImportJobRequest.mapFields(
        FxStruct_pick(["referenceStoreId", "id"]),
      ),
    },
    input: Schemas_GetReferenceImportJobRequest,
    output: Schemas_GetReferenceImportJobResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const getReferenceMetadataOperation = () =>
  ({
    hostPrefix: "control-storage-",
    name: "GetReferenceMetadata",
    method: "GET",
    path: "/referencestore/:referenceStoreId/reference/:id/metadata",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetReferenceMetadataRequest.mapFields(
        FxStruct_pick(["referenceStoreId", "id"]),
      ),
    },
    input: Schemas_GetReferenceMetadataRequest,
    output: Schemas_GetReferenceMetadataResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const getReferenceStoreOperation = () =>
  ({
    hostPrefix: "control-storage-",
    name: "GetReferenceStore",
    method: "GET",
    path: "/referencestore/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetReferenceStoreRequest.mapFields(FxStruct_pick(["id"])),
    },
    input: Schemas_GetReferenceStoreRequest,
    output: Schemas_GetReferenceStoreResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const getRunOperation = () =>
  ({
    hostPrefix: "workflows-",
    name: "GetRun",
    method: "GET",
    path: "/run/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetRunRequest.mapFields(FxStruct_pick(["id"])),
      query: Schemas_GetRunRequest.mapFields(FxStruct_pick(["export"])),
    },
    input: Schemas_GetRunRequest,
    output: Schemas_GetRunResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorConflictException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const getRunCacheOperation = () =>
  ({
    hostPrefix: "workflows-",
    name: "GetRunCache",
    method: "GET",
    path: "/runCache/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetRunCacheRequest.mapFields(FxStruct_pick(["id"])),
    },
    input: Schemas_GetRunCacheRequest,
    output: Schemas_GetRunCacheResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorConflictException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const getRunGroupOperation = () =>
  ({
    hostPrefix: "workflows-",
    name: "GetRunGroup",
    method: "GET",
    path: "/runGroup/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetRunGroupRequest.mapFields(FxStruct_pick(["id"])),
    },
    input: Schemas_GetRunGroupRequest,
    output: Schemas_GetRunGroupResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorConflictException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const getRunTaskOperation = () =>
  ({
    hostPrefix: "workflows-",
    name: "GetRunTask",
    method: "GET",
    path: "/run/:id/task/:taskId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetRunTaskRequest.mapFields(
        FxStruct_pick(["id", "taskId"]),
      ),
    },
    input: Schemas_GetRunTaskRequest,
    output: Schemas_GetRunTaskResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorConflictException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const getS3AccessPolicyOperation = () =>
  ({
    hostPrefix: "control-storage-",
    name: "GetS3AccessPolicy",
    method: "GET",
    path: "/s3accesspolicy/:s3AccessPointArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetS3AccessPolicyRequest.mapFields(
        FxStruct_pick(["s3AccessPointArn"]),
      ),
    },
    input: Schemas_GetS3AccessPolicyRequest,
    output: Schemas_GetS3AccessPolicyResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorInternalServerException,
      omicsErrorNotSupportedOperationException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const getSequenceStoreOperation = () =>
  ({
    hostPrefix: "control-storage-",
    name: "GetSequenceStore",
    method: "GET",
    path: "/sequencestore/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSequenceStoreRequest.mapFields(FxStruct_pick(["id"])),
    },
    input: Schemas_GetSequenceStoreRequest,
    output: Schemas_GetSequenceStoreResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const getShareOperation = () =>
  ({
    hostPrefix: "analytics-",
    name: "GetShare",
    method: "GET",
    path: "/share/:shareId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetShareRequest.mapFields(FxStruct_pick(["shareId"])),
    },
    input: Schemas_GetShareRequest,
    output: Schemas_GetShareResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorConflictException,
      omicsErrorInternalServerException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const getVariantImportJobOperation = () =>
  ({
    hostPrefix: "analytics-",
    name: "GetVariantImportJob",
    method: "GET",
    path: "/import/variant/:jobId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetVariantImportRequest.mapFields(
        FxStruct_pick(["jobId"]),
      ),
    },
    input: Schemas_GetVariantImportRequest,
    output: Schemas_GetVariantImportJobResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorInternalServerException,
      omicsErrorResourceNotFoundException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const getVariantStoreOperation = () =>
  ({
    hostPrefix: "analytics-",
    name: "GetVariantStore",
    method: "GET",
    path: "/variantStore/:name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetVariantStoreRequest.mapFields(FxStruct_pick(["name"])),
    },
    input: Schemas_GetVariantStoreRequest,
    output: Schemas_GetVariantStoreResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorInternalServerException,
      omicsErrorResourceNotFoundException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const getWorkflowOperation = () =>
  ({
    hostPrefix: "workflows-",
    name: "GetWorkflow",
    method: "GET",
    path: "/workflow/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetWorkflowRequest.mapFields(FxStruct_pick(["id"])),
      query: Schemas_GetWorkflowRequest.mapFields(
        FxStruct_pick(["workflowOwnerId", "type", "export"]),
      ),
    },
    input: Schemas_GetWorkflowRequest,
    output: Schemas_GetWorkflowResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorConflictException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const getWorkflowVersionOperation = () =>
  ({
    hostPrefix: "workflows-",
    name: "GetWorkflowVersion",
    method: "GET",
    path: "/workflow/:workflowId/version/:versionName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetWorkflowVersionRequest.mapFields(
        FxStruct_pick(["versionName", "workflowId"]),
      ),
      query: Schemas_GetWorkflowVersionRequest.mapFields(
        FxStruct_pick(["workflowOwnerId", "type", "export"]),
      ),
    },
    input: Schemas_GetWorkflowVersionRequest,
    output: Schemas_GetWorkflowVersionResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorConflictException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const listAnnotationImportJobsOperation = () =>
  ({
    hostPrefix: "analytics-",
    name: "ListAnnotationImportJobs",
    method: "POST",
    path: "/import/annotations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListAnnotationImportJobsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
      payload: Schemas_ListAnnotationImportJobsRequest.mapFields(
        FxStruct_pick(["filter", "ids"]),
      ),
    },
    input: Schemas_ListAnnotationImportJobsRequest,
    output: Schemas_ListAnnotationImportJobsResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorInternalServerException,
      omicsErrorResourceNotFoundException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const listAnnotationStoreVersionsOperation = () =>
  ({
    hostPrefix: "analytics-",
    name: "ListAnnotationStoreVersions",
    method: "POST",
    path: "/annotationStore/:name/versions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListAnnotationStoreVersionsRequest.mapFields(
        FxStruct_pick(["name"]),
      ),
      query: Schemas_ListAnnotationStoreVersionsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
      payload: Schemas_ListAnnotationStoreVersionsRequest.mapFields(
        FxStruct_pick(["filter"]),
      ),
    },
    input: Schemas_ListAnnotationStoreVersionsRequest,
    output: Schemas_ListAnnotationStoreVersionsResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorInternalServerException,
      omicsErrorResourceNotFoundException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const listAnnotationStoresOperation = () =>
  ({
    hostPrefix: "analytics-",
    name: "ListAnnotationStores",
    method: "POST",
    path: "/annotationStores",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListAnnotationStoresRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
      payload: Schemas_ListAnnotationStoresRequest.mapFields(
        FxStruct_pick(["filter", "ids"]),
      ),
    },
    input: Schemas_ListAnnotationStoresRequest,
    output: Schemas_ListAnnotationStoresResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorInternalServerException,
      omicsErrorResourceNotFoundException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const listBatchOperation = () =>
  ({
    hostPrefix: "workflows-",
    name: "ListBatch",
    method: "GET",
    path: "/runBatch",
    pagination: {
      inputToken: "startingToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListBatchRequest.mapFields(
        FxStruct_pick([
          "startingToken",
          "maxItems",
          "name",
          "runGroupId",
          "status",
        ]),
      ),
    },
    input: Schemas_ListBatchRequest,
    output: Schemas_ListBatchResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const listConfigurationsOperation = () =>
  ({
    hostPrefix: "workflows-",
    name: "ListConfigurations",
    method: "GET",
    path: "/configuration",
    pagination: {
      inputToken: "startingToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListConfigurationsRequest.mapFields(
        FxStruct_pick(["startingToken", "maxResults"]),
      ),
    },
    input: Schemas_ListConfigurationsRequest,
    output: Schemas_ListConfigurationsResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorConflictException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const listMultipartReadSetUploadsOperation = () =>
  ({
    hostPrefix: "control-storage-",
    name: "ListMultipartReadSetUploads",
    method: "POST",
    path: "/sequencestore/:sequenceStoreId/uploads",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListMultipartReadSetUploadsRequest.mapFields(
        FxStruct_pick(["sequenceStoreId"]),
      ),
      query: Schemas_ListMultipartReadSetUploadsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListMultipartReadSetUploadsRequest,
    output: Schemas_ListMultipartReadSetUploadsResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorInternalServerException,
      omicsErrorNotSupportedOperationException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const listReadSetActivationJobsOperation = () =>
  ({
    hostPrefix: "control-storage-",
    name: "ListReadSetActivationJobs",
    method: "POST",
    path: "/sequencestore/:sequenceStoreId/activationjobs",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListReadSetActivationJobsRequest.mapFields(
        FxStruct_pick(["sequenceStoreId"]),
      ),
      query: Schemas_ListReadSetActivationJobsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
      payload: Schemas_ListReadSetActivationJobsRequest.mapFields(
        FxStruct_pick(["filter"]),
      ),
    },
    input: Schemas_ListReadSetActivationJobsRequest,
    output: Schemas_ListReadSetActivationJobsResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const listReadSetExportJobsOperation = () =>
  ({
    hostPrefix: "control-storage-",
    name: "ListReadSetExportJobs",
    method: "POST",
    path: "/sequencestore/:sequenceStoreId/exportjobs",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListReadSetExportJobsRequest.mapFields(
        FxStruct_pick(["sequenceStoreId"]),
      ),
      query: Schemas_ListReadSetExportJobsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
      payload: Schemas_ListReadSetExportJobsRequest.mapFields(
        FxStruct_pick(["filter"]),
      ),
    },
    input: Schemas_ListReadSetExportJobsRequest,
    output: Schemas_ListReadSetExportJobsResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const listReadSetImportJobsOperation = () =>
  ({
    hostPrefix: "control-storage-",
    name: "ListReadSetImportJobs",
    method: "POST",
    path: "/sequencestore/:sequenceStoreId/importjobs",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListReadSetImportJobsRequest.mapFields(
        FxStruct_pick(["sequenceStoreId"]),
      ),
      query: Schemas_ListReadSetImportJobsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
      payload: Schemas_ListReadSetImportJobsRequest.mapFields(
        FxStruct_pick(["filter"]),
      ),
    },
    input: Schemas_ListReadSetImportJobsRequest,
    output: Schemas_ListReadSetImportJobsResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const listReadSetUploadPartsOperation = () =>
  ({
    hostPrefix: "control-storage-",
    name: "ListReadSetUploadParts",
    method: "POST",
    path: "/sequencestore/:sequenceStoreId/upload/:uploadId/parts",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListReadSetUploadPartsRequest.mapFields(
        FxStruct_pick(["uploadId", "sequenceStoreId"]),
      ),
      query: Schemas_ListReadSetUploadPartsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
      payload: Schemas_ListReadSetUploadPartsRequest.mapFields(
        FxStruct_pick(["filter", "partSource"]),
      ),
    },
    input: Schemas_ListReadSetUploadPartsRequest,
    output: Schemas_ListReadSetUploadPartsResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorInternalServerException,
      omicsErrorNotSupportedOperationException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const listReadSetsOperation = () =>
  ({
    hostPrefix: "control-storage-",
    name: "ListReadSets",
    method: "POST",
    path: "/sequencestore/:sequenceStoreId/readsets",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListReadSetsRequest.mapFields(
        FxStruct_pick(["sequenceStoreId"]),
      ),
      query: Schemas_ListReadSetsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
      payload: Schemas_ListReadSetsRequest.mapFields(FxStruct_pick(["filter"])),
    },
    input: Schemas_ListReadSetsRequest,
    output: Schemas_ListReadSetsResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const listReferenceImportJobsOperation = () =>
  ({
    hostPrefix: "control-storage-",
    name: "ListReferenceImportJobs",
    method: "POST",
    path: "/referencestore/:referenceStoreId/importjobs",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListReferenceImportJobsRequest.mapFields(
        FxStruct_pick(["referenceStoreId"]),
      ),
      query: Schemas_ListReferenceImportJobsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
      payload: Schemas_ListReferenceImportJobsRequest.mapFields(
        FxStruct_pick(["filter"]),
      ),
    },
    input: Schemas_ListReferenceImportJobsRequest,
    output: Schemas_ListReferenceImportJobsResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const listReferenceStoresOperation = () =>
  ({
    hostPrefix: "control-storage-",
    name: "ListReferenceStores",
    method: "POST",
    path: "/referencestores",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListReferenceStoresRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
      payload: Schemas_ListReferenceStoresRequest.mapFields(
        FxStruct_pick(["filter"]),
      ),
    },
    input: Schemas_ListReferenceStoresRequest,
    output: Schemas_ListReferenceStoresResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const listReferencesOperation = () =>
  ({
    hostPrefix: "control-storage-",
    name: "ListReferences",
    method: "POST",
    path: "/referencestore/:referenceStoreId/references",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListReferencesRequest.mapFields(
        FxStruct_pick(["referenceStoreId"]),
      ),
      query: Schemas_ListReferencesRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
      payload: Schemas_ListReferencesRequest.mapFields(
        FxStruct_pick(["filter"]),
      ),
    },
    input: Schemas_ListReferencesRequest,
    output: Schemas_ListReferencesResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const listRunCachesOperation = () =>
  ({
    hostPrefix: "workflows-",
    name: "ListRunCaches",
    method: "GET",
    path: "/runCache",
    pagination: {
      inputToken: "startingToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListRunCachesRequest.mapFields(
        FxStruct_pick(["startingToken", "maxResults"]),
      ),
    },
    input: Schemas_ListRunCachesRequest,
    output: Schemas_ListRunCachesResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorConflictException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const listRunGroupsOperation = () =>
  ({
    hostPrefix: "workflows-",
    name: "ListRunGroups",
    method: "GET",
    path: "/runGroup",
    pagination: {
      inputToken: "startingToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListRunGroupsRequest.mapFields(
        FxStruct_pick(["startingToken", "maxResults", "name"]),
      ),
    },
    input: Schemas_ListRunGroupsRequest,
    output: Schemas_ListRunGroupsResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorConflictException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const listRunTasksOperation = () =>
  ({
    hostPrefix: "workflows-",
    name: "ListRunTasks",
    method: "GET",
    path: "/run/:id/task",
    pagination: {
      inputToken: "startingToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListRunTasksRequest.mapFields(FxStruct_pick(["id"])),
      query: Schemas_ListRunTasksRequest.mapFields(
        FxStruct_pick(["startingToken", "maxResults", "status"]),
      ),
    },
    input: Schemas_ListRunTasksRequest,
    output: Schemas_ListRunTasksResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorConflictException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const listRunsOperation = () =>
  ({
    hostPrefix: "workflows-",
    name: "ListRuns",
    method: "GET",
    path: "/run",
    pagination: {
      inputToken: "startingToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListRunsRequest.mapFields(
        FxStruct_pick([
          "startingToken",
          "maxResults",
          "name",
          "batchId",
          "runGroupId",
          "status",
        ]),
      ),
    },
    input: Schemas_ListRunsRequest,
    output: Schemas_ListRunsResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorConflictException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const listRunsInBatchOperation = () =>
  ({
    hostPrefix: "workflows-",
    name: "ListRunsInBatch",
    method: "GET",
    path: "/runBatch/:batchId/run",
    pagination: {
      inputToken: "startingToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListRunsInBatchRequest.mapFields(
        FxStruct_pick(["batchId"]),
      ),
      query: Schemas_ListRunsInBatchRequest.mapFields(
        FxStruct_pick([
          "startingToken",
          "maxItems",
          "submissionStatus",
          "runSettingId",
          "runId",
        ]),
      ),
    },
    input: Schemas_ListRunsInBatchRequest,
    output: Schemas_ListRunsInBatchResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorConflictException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const listSequenceStoresOperation = () =>
  ({
    hostPrefix: "control-storage-",
    name: "ListSequenceStores",
    method: "POST",
    path: "/sequencestores",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListSequenceStoresRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
      payload: Schemas_ListSequenceStoresRequest.mapFields(
        FxStruct_pick(["filter"]),
      ),
    },
    input: Schemas_ListSequenceStoresRequest,
    output: Schemas_ListSequenceStoresResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const listSharesOperation = () =>
  ({
    hostPrefix: "analytics-",
    name: "ListShares",
    method: "POST",
    path: "/shares",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListSharesRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
      payload: Schemas_ListSharesRequest.mapFields(
        FxStruct_pick(["filter", "resourceOwner"]),
      ),
    },
    input: Schemas_ListSharesRequest,
    output: Schemas_ListSharesResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorConflictException,
      omicsErrorInternalServerException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    hostPrefix: "tags-",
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
      omicsErrorAccessDeniedException,
      omicsErrorConflictException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const listVariantImportJobsOperation = () =>
  ({
    hostPrefix: "analytics-",
    name: "ListVariantImportJobs",
    method: "POST",
    path: "/import/variants",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListVariantImportJobsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
      payload: Schemas_ListVariantImportJobsRequest.mapFields(
        FxStruct_pick(["filter", "ids"]),
      ),
    },
    input: Schemas_ListVariantImportJobsRequest,
    output: Schemas_ListVariantImportJobsResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorInternalServerException,
      omicsErrorResourceNotFoundException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const listVariantStoresOperation = () =>
  ({
    hostPrefix: "analytics-",
    name: "ListVariantStores",
    method: "POST",
    path: "/variantStores",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListVariantStoresRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
      payload: Schemas_ListVariantStoresRequest.mapFields(
        FxStruct_pick(["filter", "ids"]),
      ),
    },
    input: Schemas_ListVariantStoresRequest,
    output: Schemas_ListVariantStoresResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorInternalServerException,
      omicsErrorResourceNotFoundException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const listWorkflowVersionsOperation = () =>
  ({
    hostPrefix: "workflows-",
    name: "ListWorkflowVersions",
    method: "GET",
    path: "/workflow/:workflowId/version",
    pagination: {
      inputToken: "startingToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListWorkflowVersionsRequest.mapFields(
        FxStruct_pick(["workflowId"]),
      ),
      query: Schemas_ListWorkflowVersionsRequest.mapFields(
        FxStruct_pick([
          "workflowOwnerId",
          "startingToken",
          "maxResults",
          "type",
        ]),
      ),
    },
    input: Schemas_ListWorkflowVersionsRequest,
    output: Schemas_ListWorkflowVersionsResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorConflictException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const listWorkflowsOperation = () =>
  ({
    hostPrefix: "workflows-",
    name: "ListWorkflows",
    method: "GET",
    path: "/workflow",
    pagination: {
      inputToken: "startingToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListWorkflowsRequest.mapFields(
        FxStruct_pick(["startingToken", "maxResults", "name", "type"]),
      ),
    },
    input: Schemas_ListWorkflowsRequest,
    output: Schemas_ListWorkflowsResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorConflictException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const putS3AccessPolicyOperation = () =>
  ({
    hostPrefix: "control-storage-",
    name: "PutS3AccessPolicy",
    method: "PUT",
    path: "/s3accesspolicy/:s3AccessPointArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutS3AccessPolicyRequest.mapFields(
        FxStruct_pick(["s3AccessPointArn"]),
      ),
      payload: Schemas_PutS3AccessPolicyRequest.mapFields(
        FxStruct_pick(["s3AccessPolicy"]),
      ),
    },
    input: Schemas_PutS3AccessPolicyRequest,
    output: Schemas_PutS3AccessPolicyResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorInternalServerException,
      omicsErrorNotSupportedOperationException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const startAnnotationImportJobOperation = () =>
  ({
    hostPrefix: "analytics-",
    name: "StartAnnotationImportJob",
    method: "POST",
    path: "/import/annotation",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartAnnotationImportRequest.mapFields(
        FxStruct_pick([
          "roleArn",
          "destinationName",
          "runLeftNormalization",
          "formatOptions",
          "annotationFields",
          "versionName",
          "items",
        ]),
      ),
    },
    input: Schemas_StartAnnotationImportRequest,
    output: Schemas_StartAnnotationImportJobResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorInternalServerException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const startReadSetActivationJobOperation = () =>
  ({
    hostPrefix: "control-storage-",
    name: "StartReadSetActivationJob",
    method: "POST",
    path: "/sequencestore/:sequenceStoreId/activationjob",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartReadSetActivationJobRequest.mapFields(
        FxStruct_pick(["sequenceStoreId"]),
      ),
      payload: Schemas_StartReadSetActivationJobRequest.mapFields(
        FxStruct_pick(["sources", "clientToken"]),
      ),
    },
    input: Schemas_StartReadSetActivationJobRequest,
    output: Schemas_StartReadSetActivationJobResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const startReadSetExportJobOperation = () =>
  ({
    hostPrefix: "control-storage-",
    name: "StartReadSetExportJob",
    method: "POST",
    path: "/sequencestore/:sequenceStoreId/exportjob",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartReadSetExportJobRequest.mapFields(
        FxStruct_pick(["sequenceStoreId"]),
      ),
      payload: Schemas_StartReadSetExportJobRequest.mapFields(
        FxStruct_pick(["sources", "roleArn", "clientToken", "destination"]),
      ),
    },
    input: Schemas_StartReadSetExportJobRequest,
    output: Schemas_StartReadSetExportJobResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const startReadSetImportJobOperation = () =>
  ({
    hostPrefix: "control-storage-",
    name: "StartReadSetImportJob",
    method: "POST",
    path: "/sequencestore/:sequenceStoreId/importjob",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartReadSetImportJobRequest.mapFields(
        FxStruct_pick(["sequenceStoreId"]),
      ),
      payload: Schemas_StartReadSetImportJobRequest.mapFields(
        FxStruct_pick(["sources", "roleArn", "clientToken"]),
      ),
    },
    input: Schemas_StartReadSetImportJobRequest,
    output: Schemas_StartReadSetImportJobResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const startReferenceImportJobOperation = () =>
  ({
    hostPrefix: "control-storage-",
    name: "StartReferenceImportJob",
    method: "POST",
    path: "/referencestore/:referenceStoreId/importjob",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartReferenceImportJobRequest.mapFields(
        FxStruct_pick(["referenceStoreId"]),
      ),
      payload: Schemas_StartReferenceImportJobRequest.mapFields(
        FxStruct_pick(["sources", "roleArn", "clientToken"]),
      ),
    },
    input: Schemas_StartReferenceImportJobRequest,
    output: Schemas_StartReferenceImportJobResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const startRunOperation = () =>
  ({
    hostPrefix: "workflows-",
    name: "StartRun",
    method: "POST",
    path: "/run",
    idempotencyTokens: ["requestId"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_StartRunRequest.mapFields(
        FxStruct_pick([
          "outputUri",
          "sessionPolicy",
          "cacheId",
          "outputUriPrefixMode",
          "logLevel",
          "roleArn",
          "requestId",
          "networkingMode",
          "workflowType",
          "runGroupId",
          "scratchStorageMode",
          "cacheBehavior",
          "workflowOwnerId",
          "retentionMode",
          "configurationName",
          "storageCapacity",
          "priority",
          "tags",
          "workflowVersionName",
          "name",
          "storageType",
          "engineSettings",
          "runId",
          "parameters",
          "workflowId",
        ]),
      ),
    },
    input: Schemas_StartRunRequest,
    output: Schemas_StartRunResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorConflictException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const startRunBatchOperation = () =>
  ({
    hostPrefix: "workflows-",
    name: "StartRunBatch",
    method: "POST",
    path: "/runBatch",
    idempotencyTokens: ["requestId"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_StartRunBatchRequest.mapFields(
        FxStruct_pick([
          "batchName",
          "defaultRunSetting",
          "batchRunSettings",
          "requestId",
          "tags",
        ]),
      ),
    },
    input: Schemas_StartRunBatchRequest,
    output: Schemas_StartRunBatchResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorConflictException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const startVariantImportJobOperation = () =>
  ({
    hostPrefix: "analytics-",
    name: "StartVariantImportJob",
    method: "POST",
    path: "/import/variant",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartVariantImportRequest.mapFields(
        FxStruct_pick([
          "roleArn",
          "destinationName",
          "runLeftNormalization",
          "annotationFields",
          "items",
        ]),
      ),
    },
    input: Schemas_StartVariantImportRequest,
    output: Schemas_StartVariantImportJobResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorInternalServerException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    hostPrefix: "tags-",
    name: "TagResource",
    method: "POST",
    path: "/tags/:resourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorConflictException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    hostPrefix: "tags-",
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:resourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorConflictException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const updateAnnotationStoreOperation = () =>
  ({
    hostPrefix: "analytics-",
    name: "UpdateAnnotationStore",
    method: "POST",
    path: "/annotationStore/:name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateAnnotationStoreRequest.mapFields(
        FxStruct_pick(["name"]),
      ),
      payload: Schemas_UpdateAnnotationStoreRequest.mapFields(
        FxStruct_pick(["description"]),
      ),
    },
    input: Schemas_UpdateAnnotationStoreRequest,
    output: Schemas_UpdateAnnotationStoreResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorInternalServerException,
      omicsErrorResourceNotFoundException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const updateAnnotationStoreVersionOperation = () =>
  ({
    hostPrefix: "analytics-",
    name: "UpdateAnnotationStoreVersion",
    method: "POST",
    path: "/annotationStore/:name/version/:versionName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateAnnotationStoreVersionRequest.mapFields(
        FxStruct_pick(["name", "versionName"]),
      ),
      payload: Schemas_UpdateAnnotationStoreVersionRequest.mapFields(
        FxStruct_pick(["description"]),
      ),
    },
    input: Schemas_UpdateAnnotationStoreVersionRequest,
    output: Schemas_UpdateAnnotationStoreVersionResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorInternalServerException,
      omicsErrorResourceNotFoundException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const updateRunCacheOperation = () =>
  ({
    hostPrefix: "workflows-",
    name: "UpdateRunCache",
    method: "POST",
    path: "/runCache/:id",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateRunCacheRequest.mapFields(FxStruct_pick(["id"])),
      payload: Schemas_UpdateRunCacheRequest.mapFields(
        FxStruct_pick(["name", "description", "cacheBehavior"]),
      ),
    },
    input: Schemas_UpdateRunCacheRequest,
    output: HttpApiSchema_Empty(202),
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorConflictException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const updateRunGroupOperation = () =>
  ({
    hostPrefix: "workflows-",
    name: "UpdateRunGroup",
    method: "POST",
    path: "/runGroup/:id",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateRunGroupRequest.mapFields(FxStruct_pick(["id"])),
      payload: Schemas_UpdateRunGroupRequest.mapFields(
        FxStruct_pick(["maxGpus", "maxRuns", "maxCpus", "name", "maxDuration"]),
      ),
    },
    input: Schemas_UpdateRunGroupRequest,
    output: HttpApiSchema_Empty(202),
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorConflictException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const updateSequenceStoreOperation = () =>
  ({
    hostPrefix: "control-storage-",
    name: "UpdateSequenceStore",
    method: "PATCH",
    path: "/sequencestore/:id",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateSequenceStoreRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
      payload: Schemas_UpdateSequenceStoreRequest.mapFields(
        FxStruct_pick([
          "s3AccessConfig",
          "clientToken",
          "name",
          "description",
          "fallbackLocation",
          "propagatedSetLevelTags",
        ]),
      ),
    },
    input: Schemas_UpdateSequenceStoreRequest,
    output: Schemas_UpdateSequenceStoreResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorConflictException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const updateVariantStoreOperation = () =>
  ({
    hostPrefix: "analytics-",
    name: "UpdateVariantStore",
    method: "POST",
    path: "/variantStore/:name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateVariantStoreRequest.mapFields(
        FxStruct_pick(["name"]),
      ),
      payload: Schemas_UpdateVariantStoreRequest.mapFields(
        FxStruct_pick(["description"]),
      ),
    },
    input: Schemas_UpdateVariantStoreRequest,
    output: Schemas_UpdateVariantStoreResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorInternalServerException,
      omicsErrorResourceNotFoundException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const updateWorkflowOperation = () =>
  ({
    hostPrefix: "workflows-",
    name: "UpdateWorkflow",
    method: "POST",
    path: "/workflow/:id",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateWorkflowRequest.mapFields(FxStruct_pick(["id"])),
      payload: Schemas_UpdateWorkflowRequest.mapFields(
        FxStruct_pick([
          "name",
          "description",
          "storageType",
          "storageCapacity",
          "readmeMarkdown",
        ]),
      ),
    },
    input: Schemas_UpdateWorkflowRequest,
    output: HttpApiSchema_Empty(202),
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorConflictException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const updateWorkflowVersionOperation = () =>
  ({
    hostPrefix: "workflows-",
    name: "UpdateWorkflowVersion",
    method: "POST",
    path: "/workflow/:workflowId/version/:versionName",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateWorkflowVersionRequest.mapFields(
        FxStruct_pick(["versionName", "workflowId"]),
      ),
      payload: Schemas_UpdateWorkflowVersionRequest.mapFields(
        FxStruct_pick([
          "description",
          "storageType",
          "storageCapacity",
          "readmeMarkdown",
        ]),
      ),
    },
    input: Schemas_UpdateWorkflowVersionRequest,
    output: HttpApiSchema_Empty(202),
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorConflictException,
      omicsErrorInternalServerException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

const uploadReadSetPartOperation = () =>
  ({
    hostPrefix: "storage-",
    name: "UploadReadSetPart",
    unsignedPayload: true,
    method: "PUT",
    path: "/sequencestore/:sequenceStoreId/upload/:uploadId/part",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UploadReadSetPartRequest.mapFields(
        FxStruct_pick(["uploadId", "sequenceStoreId"]),
      ),
      query: Schemas_UploadReadSetPartRequest.mapFields(
        FxStruct_pick(["partSource", "partNumber"]),
      ),
      payload: awsHttpBlobRequest(
        Schemas_UploadReadSetPartRequest.mapFields(
          FxStruct_assign({ payload: FxSchema_Uint8Array }),
        ),
        (value) => value.payload,
        "application/octet-stream",
      ),
      streamPayload: {
        member: "payload",
        input: Schemas_UploadReadSetPartRequest,
        schema: HttpApiSchema_StreamUint8Array({
          contentType: "application/octet-stream",
        }),
      },
    },
    input: Schemas_UploadReadSetPartRequest,
    output: Schemas_UploadReadSetPartResponseContent,
    errors: [
      omicsErrorAccessDeniedException,
      omicsErrorInternalServerException,
      omicsErrorNotSupportedOperationException,
      omicsErrorRequestTimeoutException,
      omicsErrorResourceNotFoundException,
      omicsErrorServiceQuotaExceededException,
      omicsErrorThrottlingException,
      omicsErrorValidationException,
    ],
  }) as const;

/** Stops a multipart read set upload into a sequence store and returns a response with no body if the operation is successful. To confirm that a multipart read set upload has been stopped, use the ListMultipartReadSetUploads API operation to view all active multipart read set uploads. Success means AWS accepted the request. */
export const makeAbortMultipartReadSetUpload = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(abortMultipartReadSetUploadOperation()),
  );

/** Accept a resource share request. */
export const makeAcceptShare = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(acceptShareOperation()),
  );

/** Deletes one or more read sets. If the operation is successful, it returns a response with no body. If there is an error with deleting one of the read sets, the operation returns an error list. If the operation successfully deletes only a subset of files, it will return an error list for the remaining files that fail to be deleted. There is a limit of 100 read sets that can be deleted in each BatchDeleteReadSet API call. */
export const makeBatchDeleteReadSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(batchDeleteReadSetOperation()),
  );

/** Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. Success means AWS accepted the request. */
export const makeCancelAnnotationImportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(cancelAnnotationImportJobOperation()),
  );

/** Cancels a run using its ID and returns a response with no body if the operation is successful. To confirm that the run has been cancelled, use the ListRuns API operation to check that it is no longer listed. Success means AWS accepted the request. */
export const makeCancelRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(cancelRunOperation()),
  );

/** Cancels all runs within a specified batch. This operation prevents not-yet-submitted runs from starting and submits CancelRun requests for runs that have already started. Success means AWS accepted the request. */
export const makeCancelRunBatch = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(cancelRunBatchOperation()),
  );

/** Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. Success means AWS accepted the request. */
export const makeCancelVariantImportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(cancelVariantImportJobOperation()),
  );

/** Completes a multipart read set upload into a sequence store after you have initiated the upload process with CreateMultipartReadSetUpload and uploaded all read set parts using UploadReadSetPart. You must specify the parts you uploaded using the parts parameter. If the operation is successful, it returns the read set ID(s) of the uploaded read set(s). */
export const makeCompleteMultipartReadSetUpload = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(completeMultipartReadSetUploadOperation()),
  );

/** Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. */
export const makeCreateAnnotationStore = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(createAnnotationStoreOperation()),
  );

/** Creates a new version of an annotation store. */
export const makeCreateAnnotationStoreVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(createAnnotationStoreVersionOperation()),
  );

/** Create a new configuration. */
export const makeCreateConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(createConfigurationOperation()),
  );

/** Initiates a multipart read set upload for uploading partitioned source files into a sequence store. You can directly import source files from an EC2 instance and other local compute, or from an S3 bucket. To separate these source files into parts, use the split operation. Each part cannot be larger than 100 MB. If the operation is successful, it provides an uploadId which is required by the UploadReadSetPart API operation to upload parts into a sequence store. */
export const makeCreateMultipartReadSetUpload = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(createMultipartReadSetUploadOperation()),
  );

/** Creates a reference store and returns metadata in JSON format. Reference stores are used to store reference genomes in FASTA format. A reference store is created when the first reference genome is imported. To import additional reference genomes from an Amazon S3 bucket, use the StartReferenceImportJob API operation. */
export const makeCreateReferenceStore = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(createReferenceStoreOperation()),
  );

/** Creates a run cache to store and reference task outputs from completed private runs. Specify an Amazon S3 location where Amazon Web Services HealthOmics saves the cached data. This data must be immediately accessible and not in an archived state. You can save intermediate task files to a run cache if they are declared as task outputs in the workflow definition file. */
export const makeCreateRunCache = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(createRunCacheOperation()),
  );

/** Creates a run group to limit the compute resources for the runs that are added to the group. Returns an ARN, ID, and tags for the run group. */
export const makeCreateRunGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(createRunGroupOperation()),
  );

/** Creates a sequence store and returns its metadata. Sequence stores are used to store sequence data files called read sets that are saved in FASTQ, BAM, uBAM, or CRAM formats. For aligned formats (BAM and CRAM), a sequence store can only use one reference genome. For unaligned formats (FASTQ and uBAM), a reference genome is not required. You can create multiple sequence stores per region per account. */
export const makeCreateSequenceStore = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(createSequenceStoreOperation()),
  );

/** Creates a cross-account shared resource. The resource owner makes an offer to share the resource with the principal subscriber (an Amazon Web Services user with a different account than the resource owner). */
export const makeCreateShare = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(createShareOperation()),
  );

/** Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. */
export const makeCreateVariantStore = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(createVariantStoreOperation()),
  );

/** Creates a private workflow. Before you create a private workflow, you must create and configure these required resources: */
export const makeCreateWorkflow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(createWorkflowOperation()),
  );

/** Creates a new workflow version for the workflow that you specify with the workflowId parameter. */
export const makeCreateWorkflowVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(createWorkflowVersionOperation()),
  );

/** Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. */
export const makeDeleteAnnotationStore = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(deleteAnnotationStoreOperation()),
  );

/** Deletes one or multiple versions of an annotation store. */
export const makeDeleteAnnotationStoreVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(deleteAnnotationStoreVersionsOperation()),
  );

/** Deletes a run batch resource and its associated metadata. This operation does not delete the individual workflow runs. To delete the runs, call DeleteRunBatch before calling DeleteBatch. Success means AWS accepted the request. */
export const makeDeleteBatch = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(deleteBatchOperation()),
  );

/** Delete an existing configuration. Success means AWS accepted the request. */
export const makeDeleteConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(deleteConfigurationOperation()),
  );

/** Deletes a reference genome and returns a response with no body if the operation is successful. The read set associated with the reference genome must first be deleted before deleting the reference genome. After the reference genome is deleted, you can delete the reference store using the DeleteReferenceStore API operation. Success means AWS accepted the request. */
export const makeDeleteReference = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(deleteReferenceOperation()),
  );

/** Deletes a reference store and returns a response with no body if the operation is successful. You can only delete a reference store when it does not contain any reference genomes. To empty a reference store, use DeleteReference. Success means AWS accepted the request. */
export const makeDeleteReferenceStore = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(deleteReferenceStoreOperation()),
  );

/** Deletes a run and returns a response with no body if the operation is successful. You can only delete a run that has reached a COMPLETED, FAILED, or CANCELLED stage. A completed run has delivered an output, or was cancelled and resulted in no output. When you delete a run, only the metadata associated with the run is deleted. The run outputs remain in Amazon S3 and logs remain in CloudWatch. Success means AWS accepted the request. */
export const makeDeleteRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(deleteRunOperation()),
  );

/** Deletes the individual workflow runs within a batch. This operation is separate from DeleteBatch, which removes the batch metadata. Success means AWS accepted the request. */
export const makeDeleteRunBatch = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(deleteRunBatchOperation()),
  );

/** Deletes a run cache and returns a response with no body if the operation is successful. This action removes the cache metadata stored in the service account, but does not delete the data in Amazon S3. You can access the cache data in Amazon S3, for inspection or to troubleshoot issues. You can remove old cache data using standard S3 Delete operations. Success means AWS accepted the request. */
export const makeDeleteRunCache = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(deleteRunCacheOperation()),
  );

/** Deletes a run group and returns a response with no body if the operation is successful. Success means AWS accepted the request. */
export const makeDeleteRunGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(deleteRunGroupOperation()),
  );

/** Deletes an access policy for the specified store. Success means AWS accepted the request. */
export const makeDeleteS3AccessPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(deleteS3AccessPolicyOperation()),
  );

/** Deletes a sequence store and returns a response with no body if the operation is successful. You can only delete a sequence store when it does not contain any read sets. Success means AWS accepted the request. */
export const makeDeleteSequenceStore = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(deleteSequenceStoreOperation()),
  );

/** Deletes a resource share. If you are the resource owner, the subscriber will no longer have access to the shared resource. If you are the subscriber, this operation deletes your access to the share. */
export const makeDeleteShare = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(deleteShareOperation()),
  );

/** Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. */
export const makeDeleteVariantStore = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(deleteVariantStoreOperation()),
  );

/** Deletes a workflow by specifying its ID. This operation returns a response with no body if the deletion is successful. Success means AWS accepted the request. */
export const makeDeleteWorkflow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(deleteWorkflowOperation()),
  );

/** Deletes a workflow version. Deleting a workflow version doesn't affect any ongoing runs that are using the workflow version. Success means AWS accepted the request. */
export const makeDeleteWorkflowVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(deleteWorkflowVersionOperation()),
  );

/** Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. */
export const makeGetAnnotationImportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(getAnnotationImportJobOperation()),
  );

/** Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. */
export const makeGetAnnotationStore = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(getAnnotationStoreOperation()),
  );

/** Retrieves the metadata for an annotation store version. */
export const makeGetAnnotationStoreVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(getAnnotationStoreVersionOperation()),
  );

/** Retrieves details and current status for a specific run batch, including submission progress and run execution counts. */
export const makeGetBatch = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(getBatchOperation()),
  );

/** Retrieve configuration details for specified name. */
export const makeGetConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(getConfigurationOperation()),
  );

/** Retrieves detailed information from parts of a read set and returns the read set in the same format that it was uploaded. You must have read sets uploaded to your sequence store in order to run this operation. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
export const makeGetReadSet = () =>
  FxEffect_map(AwsClient, (aws) =>
    FxFunction_flow(
      aws.bindStreamingOperation(omicsService)(getReadSetOperation()),
      FxEffect_map((response) => ({ payload: response })),
    ),
  );

/** Returns detailed information about the status of a read set activation job in JSON format. */
export const makeGetReadSetActivationJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(getReadSetActivationJobOperation()),
  );

/** Retrieves status information about a read set export job and returns the data in JSON format. Use this operation to actively monitor the progress of an export job. */
export const makeGetReadSetExportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(getReadSetExportJobOperation()),
  );

/** Gets detailed and status information about a read set import job and returns the data in JSON format. */
export const makeGetReadSetImportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(getReadSetImportJobOperation()),
  );

/** Retrieves the metadata for a read set from a sequence store in JSON format. This operation does not return tags. To retrieve the list of tags for a read set, use the ListTagsForResource API operation. */
export const makeGetReadSetMetadata = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(getReadSetMetadataOperation()),
  );

/** Downloads parts of data from a reference genome and returns the reference file in the same format that it was uploaded. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
export const makeGetReference = () =>
  FxEffect_map(AwsClient, (aws) =>
    FxFunction_flow(
      aws.bindStreamingOperation(omicsService)(getReferenceOperation()),
      FxEffect_map((response) => ({ payload: response })),
    ),
  );

/** Monitors the status of a reference import job. This operation can be called after calling the StartReferenceImportJob operation. */
export const makeGetReferenceImportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(getReferenceImportJobOperation()),
  );

/** Retrieves metadata for a reference genome. This operation returns the number of parts, part size, and MD5 of an entire file. This operation does not return tags. To retrieve the list of tags for a read set, use the ListTagsForResource API operation. */
export const makeGetReferenceMetadata = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(getReferenceMetadataOperation()),
  );

/** Gets information about a reference store. */
export const makeGetReferenceStore = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(getReferenceStoreOperation()),
  );

/** Gets detailed information about a specific run using its ID. */
export const makeGetRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(getRunOperation()),
  );

/** Retrieves detailed information about the specified run cache using its ID. */
export const makeGetRunCache = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(getRunCacheOperation()),
  );

/** Gets information about a run group and returns its metadata. */
export const makeGetRunGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(getRunGroupOperation()),
  );

/** Gets detailed information about a run task using its ID. */
export const makeGetRunTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(getRunTaskOperation()),
  );

/** Retrieves details about an access policy on a given store. */
export const makeGetS3AccessPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(getS3AccessPolicyOperation()),
  );

/** Retrieves metadata for a sequence store using its ID and returns it in JSON format. */
export const makeGetSequenceStore = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(getSequenceStoreOperation()),
  );

/** Retrieves the metadata for the specified resource share. */
export const makeGetShare = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(getShareOperation()),
  );

/** Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. */
export const makeGetVariantImportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(getVariantImportJobOperation()),
  );

/** Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. */
export const makeGetVariantStore = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(getVariantStoreOperation()),
  );

/** Gets all information about a workflow using its ID. */
export const makeGetWorkflow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(getWorkflowOperation()),
  );

/** Gets information about a workflow version. For more information, see Workflow versioning in Amazon Web Services HealthOmics in the Amazon Web Services HealthOmics User Guide. */
export const makeGetWorkflowVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(getWorkflowVersionOperation()),
  );

/** Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. This call returns one page. Use listAnnotationImportJobsPages to read subsequent pages. */
export const makeListAnnotationImportJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(listAnnotationImportJobsOperation()),
  );

/** Lists the versions of an annotation store. This call returns one page. Use listAnnotationStoreVersionsPages to read subsequent pages. */
export const makeListAnnotationStoreVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(listAnnotationStoreVersionsOperation()),
  );

/** Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. This call returns one page. Use listAnnotationStoresPages to read subsequent pages. */
export const makeListAnnotationStores = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(listAnnotationStoresOperation()),
  );

/** Returns a list of run batches in your account, with optional filtering by status, name, or run group. Results are paginated. Only one filter per call is supported. This call returns one page. Use listBatchPages to read subsequent pages. */
export const makeListBatch = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(listBatchOperation()),
  );

/** List all configurations for the account. This call returns one page. Use listConfigurationsPages to read subsequent pages. */
export const makeListConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(listConfigurationsOperation()),
  );

/** Lists in-progress multipart read set uploads for a sequence store and returns it in a JSON formatted output. Multipart read set uploads are initiated by the CreateMultipartReadSetUploads API operation. This operation returns a response with no body when the upload is complete. This call returns one page. Use listMultipartReadSetUploadsPages to read subsequent pages. */
export const makeListMultipartReadSetUploads = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(listMultipartReadSetUploadsOperation()),
  );

/** Retrieves a list of read set activation jobs and returns the metadata in a JSON formatted output. To extract metadata from a read set activation job, use the GetReadSetActivationJob API operation. This call returns one page. Use listReadSetActivationJobsPages to read subsequent pages. */
export const makeListReadSetActivationJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(listReadSetActivationJobsOperation()),
  );

/** Retrieves a list of read set export jobs in a JSON formatted response. This API operation is used to check the status of a read set export job initiated by the StartReadSetExportJob API operation. This call returns one page. Use listReadSetExportJobsPages to read subsequent pages. */
export const makeListReadSetExportJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(listReadSetExportJobsOperation()),
  );

/** Retrieves a list of read set import jobs and returns the data in JSON format. This call returns one page. Use listReadSetImportJobsPages to read subsequent pages. */
export const makeListReadSetImportJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(listReadSetImportJobsOperation()),
  );

/** Lists all parts in a multipart read set upload for a sequence store and returns the metadata in a JSON formatted output. This call returns one page. Use listReadSetUploadPartsPages to read subsequent pages. */
export const makeListReadSetUploadParts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(listReadSetUploadPartsOperation()),
  );

/** Retrieves a list of read sets from a sequence store ID and returns the metadata in JSON format. This call returns one page. Use listReadSetsPages to read subsequent pages. */
export const makeListReadSets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(listReadSetsOperation()),
  );

/** Retrieves the metadata of one or more reference import jobs for a reference store. This call returns one page. Use listReferenceImportJobsPages to read subsequent pages. */
export const makeListReferenceImportJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(listReferenceImportJobsOperation()),
  );

/** Retrieves a list of reference stores linked to your account and returns their metadata in JSON format. This call returns one page. Use listReferenceStoresPages to read subsequent pages. */
export const makeListReferenceStores = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(listReferenceStoresOperation()),
  );

/** Retrieves the metadata of one or more reference genomes in a reference store. This call returns one page. Use listReferencesPages to read subsequent pages. */
export const makeListReferences = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(listReferencesOperation()),
  );

/** Retrieves a list of your run caches and the metadata for each cache. This call returns one page. Use listRunCachesPages to read subsequent pages. */
export const makeListRunCaches = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(listRunCachesOperation()),
  );

/** Retrieves a list of all run groups and returns the metadata for each run group. This call returns one page. Use listRunGroupsPages to read subsequent pages. */
export const makeListRunGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(listRunGroupsOperation()),
  );

/** Returns a list of tasks and status information within their specified run. Use this operation to monitor runs and to identify which specific tasks have failed. This call returns one page. Use listRunTasksPages to read subsequent pages. */
export const makeListRunTasks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(listRunTasksOperation()),
  );

/** Retrieves a list of runs and returns each run's metadata and status. This call returns one page. Use listRunsPages to read subsequent pages. */
export const makeListRuns = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(listRunsOperation()),
  );

/** Returns a paginated list of individual workflow runs within a specific batch. Use this operation to map each runSettingId to its HealthOmics-generated runId, and to check the submission status of each run. Only one filter per call is supported. This call returns one page. Use listRunsInBatchPages to read subsequent pages. */
export const makeListRunsInBatch = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(listRunsInBatchOperation()),
  );

/** Retrieves a list of sequence stores and returns each sequence store's metadata. This call returns one page. Use listSequenceStoresPages to read subsequent pages. */
export const makeListSequenceStores = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(listSequenceStoresOperation()),
  );

/** Retrieves the resource shares associated with an account. Use the filter parameter to retrieve a specific subset of the shares. This call returns one page. Use listSharesPages to read subsequent pages. */
export const makeListShares = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(listSharesOperation()),
  );

/** Retrieves a list of tags for a resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(listTagsForResourceOperation()),
  );

/** Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. This call returns one page. Use listVariantImportJobsPages to read subsequent pages. */
export const makeListVariantImportJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(listVariantImportJobsOperation()),
  );

/** Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. This call returns one page. Use listVariantStoresPages to read subsequent pages. */
export const makeListVariantStores = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(listVariantStoresOperation()),
  );

/** Lists the workflow versions for the specified workflow. For more information, see Workflow versioning in Amazon Web Services HealthOmics in the Amazon Web Services HealthOmics User Guide. This call returns one page. Use listWorkflowVersionsPages to read subsequent pages. */
export const makeListWorkflowVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(listWorkflowVersionsOperation()),
  );

/** Retrieves a list of existing workflows. You can filter for specific workflows by their name and type. Using the type parameter, specify PRIVATE to retrieve a list of private workflows or specify READY2RUN for a list of all Ready2Run workflows. If you do not specify the type of workflow, this operation returns a list of existing workflows. This call returns one page. Use listWorkflowsPages to read subsequent pages. */
export const makeListWorkflows = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(listWorkflowsOperation()),
  );

/** Adds an access policy to the specified store. */
export const makePutS3AccessPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(putS3AccessPolicyOperation()),
  );

/** Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. */
export const makeStartAnnotationImportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(startAnnotationImportJobOperation()),
  );

/** Activates an archived read set and returns its metadata in a JSON formatted output. Amazon Web Services HealthOmics automatically archives unused read sets after 30 days. To monitor the status of your read set activation job, use the GetReadSetActivationJob operation. */
export const makeStartReadSetActivationJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(startReadSetActivationJobOperation()),
  );

/** Starts a read set export job. When the export job is finished, the read set is exported to an Amazon S3 bucket which can be retrieved using the GetReadSetExportJob API operation. */
export const makeStartReadSetExportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(startReadSetExportJobOperation()),
  );

/** Imports a read set from the sequence store. Read set import jobs support a maximum of 100 read sets of different types. Monitor the progress of your read set import job by calling the GetReadSetImportJob API operation. */
export const makeStartReadSetImportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(startReadSetImportJobOperation()),
  );

/** Imports a reference genome from Amazon S3 into a specified reference store. You can have multiple reference genomes in a reference store. You can only import reference genomes one at a time into each reference store. Monitor the status of your reference import job by using the GetReferenceImportJob API operation. */
export const makeStartReferenceImportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(startReferenceImportJobOperation()),
  );

/** Starts a new run and returns details about the run, or duplicates an existing run. A run is a single invocation of a workflow. If you provide request IDs, Amazon Web Services HealthOmics identifies duplicate requests and starts the run only once. Monitor the progress of the run by calling the GetRun API operation. */
export const makeStartRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(startRunOperation()),
  );

/** Starts a batch of workflow runs. You can group up to 100,000 runs into a single batch that share a common configuration defined in defaultRunSetting. Per-run overrides can be provided either inline via inlineSettings (up to 100 runs) or via a JSON file stored in Amazon S3 via s3UriSettings (up to 100,000 runs). */
export const makeStartRunBatch = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(startRunBatchOperation()),
  );

/** Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. */
export const makeStartVariantImportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(startVariantImportJobOperation()),
  );

/** Tags a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(tagResourceOperation()),
  );

/** Removes tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(untagResourceOperation()),
  );

/** Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. */
export const makeUpdateAnnotationStore = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(updateAnnotationStoreOperation()),
  );

/** Updates the description of an annotation store version. */
export const makeUpdateAnnotationStoreVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(updateAnnotationStoreVersionOperation()),
  );

/** Updates a run cache using its ID and returns a response with no body if the operation is successful. You can update the run cache description, name, or the default run cache behavior with CACHE_ON_FAILURE or CACHE_ALWAYS. To confirm that your run cache settings have been properly updated, use the GetRunCache API operation. Success means AWS accepted the request. */
export const makeUpdateRunCache = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(updateRunCacheOperation()),
  );

/** Updates the settings of a run group and returns a response with no body if the operation is successful. Success means AWS accepted the request. */
export const makeUpdateRunGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(updateRunGroupOperation()),
  );

/** Update one or more parameters for the sequence store. */
export const makeUpdateSequenceStore = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(updateSequenceStoreOperation()),
  );

/** Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. */
export const makeUpdateVariantStore = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(updateVariantStoreOperation()),
  );

/** Updates information about a workflow. Success means AWS accepted the request. */
export const makeUpdateWorkflow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(updateWorkflowOperation()),
  );

/** Updates information about the workflow version. For more information, see Workflow versioning in Amazon Web Services HealthOmics in the Amazon Web Services HealthOmics User Guide. Success means AWS accepted the request. */
export const makeUpdateWorkflowVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(updateWorkflowVersionOperation()),
  );

/** Uploads a specific part of a read set into a sequence store. When you a upload a read set part with a part number that already exists, the new part replaces the existing one. This operation returns a JSON formatted response containing a string identifier that is used to confirm that parts are being added to the intended upload. */
export const makeUploadReadSetPart = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(omicsService)(uploadReadSetPartOperation()),
  );

/** The makeOmicsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeOmicsClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(omicsService);
    const bindStreamingOperation = aws.bindStreamingOperation(omicsService);
    const bindOperationPages = aws.bindOperationPages(omicsService);
    const listAnnotationImportJobsOperationDefinition =
      listAnnotationImportJobsOperation();
    const listAnnotationStoreVersionsOperationDefinition =
      listAnnotationStoreVersionsOperation();
    const listAnnotationStoresOperationDefinition =
      listAnnotationStoresOperation();
    const listBatchOperationDefinition = listBatchOperation();
    const listConfigurationsOperationDefinition = listConfigurationsOperation();
    const listMultipartReadSetUploadsOperationDefinition =
      listMultipartReadSetUploadsOperation();
    const listReadSetActivationJobsOperationDefinition =
      listReadSetActivationJobsOperation();
    const listReadSetExportJobsOperationDefinition =
      listReadSetExportJobsOperation();
    const listReadSetImportJobsOperationDefinition =
      listReadSetImportJobsOperation();
    const listReadSetUploadPartsOperationDefinition =
      listReadSetUploadPartsOperation();
    const listReadSetsOperationDefinition = listReadSetsOperation();
    const listReferenceImportJobsOperationDefinition =
      listReferenceImportJobsOperation();
    const listReferenceStoresOperationDefinition =
      listReferenceStoresOperation();
    const listReferencesOperationDefinition = listReferencesOperation();
    const listRunCachesOperationDefinition = listRunCachesOperation();
    const listRunGroupsOperationDefinition = listRunGroupsOperation();
    const listRunTasksOperationDefinition = listRunTasksOperation();
    const listRunsOperationDefinition = listRunsOperation();
    const listRunsInBatchOperationDefinition = listRunsInBatchOperation();
    const listSequenceStoresOperationDefinition = listSequenceStoresOperation();
    const listSharesOperationDefinition = listSharesOperation();
    const listVariantImportJobsOperationDefinition =
      listVariantImportJobsOperation();
    const listVariantStoresOperationDefinition = listVariantStoresOperation();
    const listWorkflowVersionsOperationDefinition =
      listWorkflowVersionsOperation();
    const listWorkflowsOperationDefinition = listWorkflowsOperation();
    return {
      /** Stops a multipart read set upload into a sequence store and returns a response with no body if the operation is successful. To confirm that a multipart read set upload has been stopped, use the ListMultipartReadSetUploads API operation to view all active multipart read set uploads. Success means AWS accepted the request. */
      abortMultipartReadSetUpload: bindOperation(
        abortMultipartReadSetUploadOperation(),
      ),
      /** Accept a resource share request. */
      acceptShare: bindOperation(acceptShareOperation()),
      /** Deletes one or more read sets. If the operation is successful, it returns a response with no body. If there is an error with deleting one of the read sets, the operation returns an error list. If the operation successfully deletes only a subset of files, it will return an error list for the remaining files that fail to be deleted. There is a limit of 100 read sets that can be deleted in each BatchDeleteReadSet API call. */
      batchDeleteReadSet: bindOperation(batchDeleteReadSetOperation()),
      /** Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. Success means AWS accepted the request. */
      cancelAnnotationImportJob: bindOperation(
        cancelAnnotationImportJobOperation(),
      ),
      /** Cancels a run using its ID and returns a response with no body if the operation is successful. To confirm that the run has been cancelled, use the ListRuns API operation to check that it is no longer listed. Success means AWS accepted the request. */
      cancelRun: bindOperation(cancelRunOperation()),
      /** Cancels all runs within a specified batch. This operation prevents not-yet-submitted runs from starting and submits CancelRun requests for runs that have already started. Success means AWS accepted the request. */
      cancelRunBatch: bindOperation(cancelRunBatchOperation()),
      /** Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. Success means AWS accepted the request. */
      cancelVariantImportJob: bindOperation(cancelVariantImportJobOperation()),
      /** Completes a multipart read set upload into a sequence store after you have initiated the upload process with CreateMultipartReadSetUpload and uploaded all read set parts using UploadReadSetPart. You must specify the parts you uploaded using the parts parameter. If the operation is successful, it returns the read set ID(s) of the uploaded read set(s). */
      completeMultipartReadSetUpload: bindOperation(
        completeMultipartReadSetUploadOperation(),
      ),
      /** Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. */
      createAnnotationStore: bindOperation(createAnnotationStoreOperation()),
      /** Creates a new version of an annotation store. */
      createAnnotationStoreVersion: bindOperation(
        createAnnotationStoreVersionOperation(),
      ),
      /** Create a new configuration. */
      createConfiguration: bindOperation(createConfigurationOperation()),
      /** Initiates a multipart read set upload for uploading partitioned source files into a sequence store. You can directly import source files from an EC2 instance and other local compute, or from an S3 bucket. To separate these source files into parts, use the split operation. Each part cannot be larger than 100 MB. If the operation is successful, it provides an uploadId which is required by the UploadReadSetPart API operation to upload parts into a sequence store. */
      createMultipartReadSetUpload: bindOperation(
        createMultipartReadSetUploadOperation(),
      ),
      /** Creates a reference store and returns metadata in JSON format. Reference stores are used to store reference genomes in FASTA format. A reference store is created when the first reference genome is imported. To import additional reference genomes from an Amazon S3 bucket, use the StartReferenceImportJob API operation. */
      createReferenceStore: bindOperation(createReferenceStoreOperation()),
      /** Creates a run cache to store and reference task outputs from completed private runs. Specify an Amazon S3 location where Amazon Web Services HealthOmics saves the cached data. This data must be immediately accessible and not in an archived state. You can save intermediate task files to a run cache if they are declared as task outputs in the workflow definition file. */
      createRunCache: bindOperation(createRunCacheOperation()),
      /** Creates a run group to limit the compute resources for the runs that are added to the group. Returns an ARN, ID, and tags for the run group. */
      createRunGroup: bindOperation(createRunGroupOperation()),
      /** Creates a sequence store and returns its metadata. Sequence stores are used to store sequence data files called read sets that are saved in FASTQ, BAM, uBAM, or CRAM formats. For aligned formats (BAM and CRAM), a sequence store can only use one reference genome. For unaligned formats (FASTQ and uBAM), a reference genome is not required. You can create multiple sequence stores per region per account. */
      createSequenceStore: bindOperation(createSequenceStoreOperation()),
      /** Creates a cross-account shared resource. The resource owner makes an offer to share the resource with the principal subscriber (an Amazon Web Services user with a different account than the resource owner). */
      createShare: bindOperation(createShareOperation()),
      /** Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. */
      createVariantStore: bindOperation(createVariantStoreOperation()),
      /** Creates a private workflow. Before you create a private workflow, you must create and configure these required resources: */
      createWorkflow: bindOperation(createWorkflowOperation()),
      /** Creates a new workflow version for the workflow that you specify with the workflowId parameter. */
      createWorkflowVersion: bindOperation(createWorkflowVersionOperation()),
      /** Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. */
      deleteAnnotationStore: bindOperation(deleteAnnotationStoreOperation()),
      /** Deletes one or multiple versions of an annotation store. */
      deleteAnnotationStoreVersions: bindOperation(
        deleteAnnotationStoreVersionsOperation(),
      ),
      /** Deletes a run batch resource and its associated metadata. This operation does not delete the individual workflow runs. To delete the runs, call DeleteRunBatch before calling DeleteBatch. Success means AWS accepted the request. */
      deleteBatch: bindOperation(deleteBatchOperation()),
      /** Delete an existing configuration. Success means AWS accepted the request. */
      deleteConfiguration: bindOperation(deleteConfigurationOperation()),
      /** Deletes a reference genome and returns a response with no body if the operation is successful. The read set associated with the reference genome must first be deleted before deleting the reference genome. After the reference genome is deleted, you can delete the reference store using the DeleteReferenceStore API operation. Success means AWS accepted the request. */
      deleteReference: bindOperation(deleteReferenceOperation()),
      /** Deletes a reference store and returns a response with no body if the operation is successful. You can only delete a reference store when it does not contain any reference genomes. To empty a reference store, use DeleteReference. Success means AWS accepted the request. */
      deleteReferenceStore: bindOperation(deleteReferenceStoreOperation()),
      /** Deletes a run and returns a response with no body if the operation is successful. You can only delete a run that has reached a COMPLETED, FAILED, or CANCELLED stage. A completed run has delivered an output, or was cancelled and resulted in no output. When you delete a run, only the metadata associated with the run is deleted. The run outputs remain in Amazon S3 and logs remain in CloudWatch. Success means AWS accepted the request. */
      deleteRun: bindOperation(deleteRunOperation()),
      /** Deletes the individual workflow runs within a batch. This operation is separate from DeleteBatch, which removes the batch metadata. Success means AWS accepted the request. */
      deleteRunBatch: bindOperation(deleteRunBatchOperation()),
      /** Deletes a run cache and returns a response with no body if the operation is successful. This action removes the cache metadata stored in the service account, but does not delete the data in Amazon S3. You can access the cache data in Amazon S3, for inspection or to troubleshoot issues. You can remove old cache data using standard S3 Delete operations. Success means AWS accepted the request. */
      deleteRunCache: bindOperation(deleteRunCacheOperation()),
      /** Deletes a run group and returns a response with no body if the operation is successful. Success means AWS accepted the request. */
      deleteRunGroup: bindOperation(deleteRunGroupOperation()),
      /** Deletes an access policy for the specified store. Success means AWS accepted the request. */
      deleteS3AccessPolicy: bindOperation(deleteS3AccessPolicyOperation()),
      /** Deletes a sequence store and returns a response with no body if the operation is successful. You can only delete a sequence store when it does not contain any read sets. Success means AWS accepted the request. */
      deleteSequenceStore: bindOperation(deleteSequenceStoreOperation()),
      /** Deletes a resource share. If you are the resource owner, the subscriber will no longer have access to the shared resource. If you are the subscriber, this operation deletes your access to the share. */
      deleteShare: bindOperation(deleteShareOperation()),
      /** Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. */
      deleteVariantStore: bindOperation(deleteVariantStoreOperation()),
      /** Deletes a workflow by specifying its ID. This operation returns a response with no body if the deletion is successful. Success means AWS accepted the request. */
      deleteWorkflow: bindOperation(deleteWorkflowOperation()),
      /** Deletes a workflow version. Deleting a workflow version doesn't affect any ongoing runs that are using the workflow version. Success means AWS accepted the request. */
      deleteWorkflowVersion: bindOperation(deleteWorkflowVersionOperation()),
      /** Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. */
      getAnnotationImportJob: bindOperation(getAnnotationImportJobOperation()),
      /** Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. */
      getAnnotationStore: bindOperation(getAnnotationStoreOperation()),
      /** Retrieves the metadata for an annotation store version. */
      getAnnotationStoreVersion: bindOperation(
        getAnnotationStoreVersionOperation(),
      ),
      /** Retrieves details and current status for a specific run batch, including submission progress and run execution counts. */
      getBatch: bindOperation(getBatchOperation()),
      /** Retrieve configuration details for specified name. */
      getConfiguration: bindOperation(getConfigurationOperation()),
      /** Retrieves detailed information from parts of a read set and returns the read set in the same format that it was uploaded. You must have read sets uploaded to your sequence store in order to run this operation. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
      getReadSet: FxFunction_flow(
        bindStreamingOperation(getReadSetOperation()),
        FxEffect_map((response) => ({ payload: response })),
      ),
      /** Returns detailed information about the status of a read set activation job in JSON format. */
      getReadSetActivationJob: bindOperation(
        getReadSetActivationJobOperation(),
      ),
      /** Retrieves status information about a read set export job and returns the data in JSON format. Use this operation to actively monitor the progress of an export job. */
      getReadSetExportJob: bindOperation(getReadSetExportJobOperation()),
      /** Gets detailed and status information about a read set import job and returns the data in JSON format. */
      getReadSetImportJob: bindOperation(getReadSetImportJobOperation()),
      /** Retrieves the metadata for a read set from a sequence store in JSON format. This operation does not return tags. To retrieve the list of tags for a read set, use the ListTagsForResource API operation. */
      getReadSetMetadata: bindOperation(getReadSetMetadataOperation()),
      /** Downloads parts of data from a reference genome and returns the reference file in the same format that it was uploaded. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
      getReference: FxFunction_flow(
        bindStreamingOperation(getReferenceOperation()),
        FxEffect_map((response) => ({ payload: response })),
      ),
      /** Monitors the status of a reference import job. This operation can be called after calling the StartReferenceImportJob operation. */
      getReferenceImportJob: bindOperation(getReferenceImportJobOperation()),
      /** Retrieves metadata for a reference genome. This operation returns the number of parts, part size, and MD5 of an entire file. This operation does not return tags. To retrieve the list of tags for a read set, use the ListTagsForResource API operation. */
      getReferenceMetadata: bindOperation(getReferenceMetadataOperation()),
      /** Gets information about a reference store. */
      getReferenceStore: bindOperation(getReferenceStoreOperation()),
      /** Gets detailed information about a specific run using its ID. */
      getRun: bindOperation(getRunOperation()),
      /** Retrieves detailed information about the specified run cache using its ID. */
      getRunCache: bindOperation(getRunCacheOperation()),
      /** Gets information about a run group and returns its metadata. */
      getRunGroup: bindOperation(getRunGroupOperation()),
      /** Gets detailed information about a run task using its ID. */
      getRunTask: bindOperation(getRunTaskOperation()),
      /** Retrieves details about an access policy on a given store. */
      getS3AccessPolicy: bindOperation(getS3AccessPolicyOperation()),
      /** Retrieves metadata for a sequence store using its ID and returns it in JSON format. */
      getSequenceStore: bindOperation(getSequenceStoreOperation()),
      /** Retrieves the metadata for the specified resource share. */
      getShare: bindOperation(getShareOperation()),
      /** Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. */
      getVariantImportJob: bindOperation(getVariantImportJobOperation()),
      /** Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. */
      getVariantStore: bindOperation(getVariantStoreOperation()),
      /** Gets all information about a workflow using its ID. */
      getWorkflow: bindOperation(getWorkflowOperation()),
      /** Gets information about a workflow version. For more information, see Workflow versioning in Amazon Web Services HealthOmics in the Amazon Web Services HealthOmics User Guide. */
      getWorkflowVersion: bindOperation(getWorkflowVersionOperation()),
      /** Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. This call returns one page. Use listAnnotationImportJobsPages to read subsequent pages. */
      listAnnotationImportJobs: bindOperation(
        listAnnotationImportJobsOperationDefinition,
      ),
      /** Lists the versions of an annotation store. This call returns one page. Use listAnnotationStoreVersionsPages to read subsequent pages. */
      listAnnotationStoreVersions: bindOperation(
        listAnnotationStoreVersionsOperationDefinition,
      ),
      /** Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. This call returns one page. Use listAnnotationStoresPages to read subsequent pages. */
      listAnnotationStores: bindOperation(
        listAnnotationStoresOperationDefinition,
      ),
      /** Returns a list of run batches in your account, with optional filtering by status, name, or run group. Results are paginated. Only one filter per call is supported. This call returns one page. Use listBatchPages to read subsequent pages. */
      listBatch: bindOperation(listBatchOperationDefinition),
      /** List all configurations for the account. This call returns one page. Use listConfigurationsPages to read subsequent pages. */
      listConfigurations: bindOperation(listConfigurationsOperationDefinition),
      /** Lists in-progress multipart read set uploads for a sequence store and returns it in a JSON formatted output. Multipart read set uploads are initiated by the CreateMultipartReadSetUploads API operation. This operation returns a response with no body when the upload is complete. This call returns one page. Use listMultipartReadSetUploadsPages to read subsequent pages. */
      listMultipartReadSetUploads: bindOperation(
        listMultipartReadSetUploadsOperationDefinition,
      ),
      /** Retrieves a list of read set activation jobs and returns the metadata in a JSON formatted output. To extract metadata from a read set activation job, use the GetReadSetActivationJob API operation. This call returns one page. Use listReadSetActivationJobsPages to read subsequent pages. */
      listReadSetActivationJobs: bindOperation(
        listReadSetActivationJobsOperationDefinition,
      ),
      /** Retrieves a list of read set export jobs in a JSON formatted response. This API operation is used to check the status of a read set export job initiated by the StartReadSetExportJob API operation. This call returns one page. Use listReadSetExportJobsPages to read subsequent pages. */
      listReadSetExportJobs: bindOperation(
        listReadSetExportJobsOperationDefinition,
      ),
      /** Retrieves a list of read set import jobs and returns the data in JSON format. This call returns one page. Use listReadSetImportJobsPages to read subsequent pages. */
      listReadSetImportJobs: bindOperation(
        listReadSetImportJobsOperationDefinition,
      ),
      /** Lists all parts in a multipart read set upload for a sequence store and returns the metadata in a JSON formatted output. This call returns one page. Use listReadSetUploadPartsPages to read subsequent pages. */
      listReadSetUploadParts: bindOperation(
        listReadSetUploadPartsOperationDefinition,
      ),
      /** Retrieves a list of read sets from a sequence store ID and returns the metadata in JSON format. This call returns one page. Use listReadSetsPages to read subsequent pages. */
      listReadSets: bindOperation(listReadSetsOperationDefinition),
      /** Retrieves the metadata of one or more reference import jobs for a reference store. This call returns one page. Use listReferenceImportJobsPages to read subsequent pages. */
      listReferenceImportJobs: bindOperation(
        listReferenceImportJobsOperationDefinition,
      ),
      /** Retrieves a list of reference stores linked to your account and returns their metadata in JSON format. This call returns one page. Use listReferenceStoresPages to read subsequent pages. */
      listReferenceStores: bindOperation(
        listReferenceStoresOperationDefinition,
      ),
      /** Retrieves the metadata of one or more reference genomes in a reference store. This call returns one page. Use listReferencesPages to read subsequent pages. */
      listReferences: bindOperation(listReferencesOperationDefinition),
      /** Retrieves a list of your run caches and the metadata for each cache. This call returns one page. Use listRunCachesPages to read subsequent pages. */
      listRunCaches: bindOperation(listRunCachesOperationDefinition),
      /** Retrieves a list of all run groups and returns the metadata for each run group. This call returns one page. Use listRunGroupsPages to read subsequent pages. */
      listRunGroups: bindOperation(listRunGroupsOperationDefinition),
      /** Returns a list of tasks and status information within their specified run. Use this operation to monitor runs and to identify which specific tasks have failed. This call returns one page. Use listRunTasksPages to read subsequent pages. */
      listRunTasks: bindOperation(listRunTasksOperationDefinition),
      /** Retrieves a list of runs and returns each run's metadata and status. This call returns one page. Use listRunsPages to read subsequent pages. */
      listRuns: bindOperation(listRunsOperationDefinition),
      /** Returns a paginated list of individual workflow runs within a specific batch. Use this operation to map each runSettingId to its HealthOmics-generated runId, and to check the submission status of each run. Only one filter per call is supported. This call returns one page. Use listRunsInBatchPages to read subsequent pages. */
      listRunsInBatch: bindOperation(listRunsInBatchOperationDefinition),
      /** Retrieves a list of sequence stores and returns each sequence store's metadata. This call returns one page. Use listSequenceStoresPages to read subsequent pages. */
      listSequenceStores: bindOperation(listSequenceStoresOperationDefinition),
      /** Retrieves the resource shares associated with an account. Use the filter parameter to retrieve a specific subset of the shares. This call returns one page. Use listSharesPages to read subsequent pages. */
      listShares: bindOperation(listSharesOperationDefinition),
      /** Retrieves a list of tags for a resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. This call returns one page. Use listVariantImportJobsPages to read subsequent pages. */
      listVariantImportJobs: bindOperation(
        listVariantImportJobsOperationDefinition,
      ),
      /** Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. This call returns one page. Use listVariantStoresPages to read subsequent pages. */
      listVariantStores: bindOperation(listVariantStoresOperationDefinition),
      /** Lists the workflow versions for the specified workflow. For more information, see Workflow versioning in Amazon Web Services HealthOmics in the Amazon Web Services HealthOmics User Guide. This call returns one page. Use listWorkflowVersionsPages to read subsequent pages. */
      listWorkflowVersions: bindOperation(
        listWorkflowVersionsOperationDefinition,
      ),
      /** Retrieves a list of existing workflows. You can filter for specific workflows by their name and type. Using the type parameter, specify PRIVATE to retrieve a list of private workflows or specify READY2RUN for a list of all Ready2Run workflows. If you do not specify the type of workflow, this operation returns a list of existing workflows. This call returns one page. Use listWorkflowsPages to read subsequent pages. */
      listWorkflows: bindOperation(listWorkflowsOperationDefinition),
      /** Adds an access policy to the specified store. */
      putS3AccessPolicy: bindOperation(putS3AccessPolicyOperation()),
      /** Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. */
      startAnnotationImportJob: bindOperation(
        startAnnotationImportJobOperation(),
      ),
      /** Activates an archived read set and returns its metadata in a JSON formatted output. Amazon Web Services HealthOmics automatically archives unused read sets after 30 days. To monitor the status of your read set activation job, use the GetReadSetActivationJob operation. */
      startReadSetActivationJob: bindOperation(
        startReadSetActivationJobOperation(),
      ),
      /** Starts a read set export job. When the export job is finished, the read set is exported to an Amazon S3 bucket which can be retrieved using the GetReadSetExportJob API operation. */
      startReadSetExportJob: bindOperation(startReadSetExportJobOperation()),
      /** Imports a read set from the sequence store. Read set import jobs support a maximum of 100 read sets of different types. Monitor the progress of your read set import job by calling the GetReadSetImportJob API operation. */
      startReadSetImportJob: bindOperation(startReadSetImportJobOperation()),
      /** Imports a reference genome from Amazon S3 into a specified reference store. You can have multiple reference genomes in a reference store. You can only import reference genomes one at a time into each reference store. Monitor the status of your reference import job by using the GetReferenceImportJob API operation. */
      startReferenceImportJob: bindOperation(
        startReferenceImportJobOperation(),
      ),
      /** Starts a new run and returns details about the run, or duplicates an existing run. A run is a single invocation of a workflow. If you provide request IDs, Amazon Web Services HealthOmics identifies duplicate requests and starts the run only once. Monitor the progress of the run by calling the GetRun API operation. */
      startRun: bindOperation(startRunOperation()),
      /** Starts a batch of workflow runs. You can group up to 100,000 runs into a single batch that share a common configuration defined in defaultRunSetting. Per-run overrides can be provided either inline via inlineSettings (up to 100 runs) or via a JSON file stored in Amazon S3 via s3UriSettings (up to 100,000 runs). */
      startRunBatch: bindOperation(startRunBatchOperation()),
      /** Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. */
      startVariantImportJob: bindOperation(startVariantImportJobOperation()),
      /** Tags a resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes tags from a resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. */
      updateAnnotationStore: bindOperation(updateAnnotationStoreOperation()),
      /** Updates the description of an annotation store version. */
      updateAnnotationStoreVersion: bindOperation(
        updateAnnotationStoreVersionOperation(),
      ),
      /** Updates a run cache using its ID and returns a response with no body if the operation is successful. You can update the run cache description, name, or the default run cache behavior with CACHE_ON_FAILURE or CACHE_ALWAYS. To confirm that your run cache settings have been properly updated, use the GetRunCache API operation. Success means AWS accepted the request. */
      updateRunCache: bindOperation(updateRunCacheOperation()),
      /** Updates the settings of a run group and returns a response with no body if the operation is successful. Success means AWS accepted the request. */
      updateRunGroup: bindOperation(updateRunGroupOperation()),
      /** Update one or more parameters for the sequence store. */
      updateSequenceStore: bindOperation(updateSequenceStoreOperation()),
      /** Amazon Web Services HealthOmics variant stores and annotation stores are no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services HealthOmics variant store and annotation store availability change. */
      updateVariantStore: bindOperation(updateVariantStoreOperation()),
      /** Updates information about a workflow. Success means AWS accepted the request. */
      updateWorkflow: bindOperation(updateWorkflowOperation()),
      /** Updates information about the workflow version. For more information, see Workflow versioning in Amazon Web Services HealthOmics in the Amazon Web Services HealthOmics User Guide. Success means AWS accepted the request. */
      updateWorkflowVersion: bindOperation(updateWorkflowVersionOperation()),
      /** Uploads a specific part of a read set into a sequence store. When you a upload a read set part with a part number that already exists, the new part replaces the existing one. This operation returns a JSON formatted response containing a string identifier that is used to confirm that parts are being added to the intended upload. */
      uploadReadSetPart: bindOperation(uploadReadSetPartOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAnnotationImportJobsPages: bindOperationPages(
        listAnnotationImportJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAnnotationStoreVersionsPages: bindOperationPages(
        listAnnotationStoreVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAnnotationStoresPages: bindOperationPages(
        listAnnotationStoresOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBatchPages: bindOperationPages(listBatchOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listConfigurationsPages: bindOperationPages(
        listConfigurationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMultipartReadSetUploadsPages: bindOperationPages(
        listMultipartReadSetUploadsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listReadSetActivationJobsPages: bindOperationPages(
        listReadSetActivationJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listReadSetExportJobsPages: bindOperationPages(
        listReadSetExportJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listReadSetImportJobsPages: bindOperationPages(
        listReadSetImportJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listReadSetUploadPartsPages: bindOperationPages(
        listReadSetUploadPartsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listReadSetsPages: bindOperationPages(listReadSetsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listReferenceImportJobsPages: bindOperationPages(
        listReferenceImportJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listReferenceStoresPages: bindOperationPages(
        listReferenceStoresOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listReferencesPages: bindOperationPages(
        listReferencesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRunCachesPages: bindOperationPages(listRunCachesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRunGroupsPages: bindOperationPages(listRunGroupsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRunTasksPages: bindOperationPages(listRunTasksOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRunsPages: bindOperationPages(listRunsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRunsInBatchPages: bindOperationPages(
        listRunsInBatchOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSequenceStoresPages: bindOperationPages(
        listSequenceStoresOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSharesPages: bindOperationPages(listSharesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listVariantImportJobsPages: bindOperationPages(
        listVariantImportJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listVariantStoresPages: bindOperationPages(
        listVariantStoresOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listWorkflowVersionsPages: bindOperationPages(
        listWorkflowVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listWorkflowsPages: bindOperationPages(listWorkflowsOperationDefinition),
    };
  },
);
