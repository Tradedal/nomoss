import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import {
  awsHttpBlobRequest,
  awsJsonPayloadText,
} from "@nomoss/aws-sdk-core/json-codecs";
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
  optionalKey as FxSchema_optionalKey,
  toCodecStringTree as FxSchema_toCodecStringTree,
  Uint8Array as FxSchema_Uint8Array,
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
  AbortMultipartUploadInput as Schemas_AbortMultipartUploadInput,
  AbortVaultLockInput as Schemas_AbortVaultLockInput,
  AddTagsToVaultInput as Schemas_AddTagsToVaultInput,
  CompleteMultipartUploadInput as Schemas_CompleteMultipartUploadInput,
  CompleteVaultLockInput as Schemas_CompleteVaultLockInput,
  CreateVaultInput as Schemas_CreateVaultInput,
  DeleteArchiveInput as Schemas_DeleteArchiveInput,
  DeleteVaultAccessPolicyInput as Schemas_DeleteVaultAccessPolicyInput,
  DeleteVaultInput as Schemas_DeleteVaultInput,
  DeleteVaultNotificationsInput as Schemas_DeleteVaultNotificationsInput,
  DescribeJobInput as Schemas_DescribeJobInput,
  DescribeJobResponseContent as Schemas_DescribeJobResponseContent,
  DescribeVaultInput as Schemas_DescribeVaultInput,
  DescribeVaultResponseContent as Schemas_DescribeVaultResponseContent,
  GetDataRetrievalPolicyInput as Schemas_GetDataRetrievalPolicyInput,
  GetDataRetrievalPolicyResponseContent as Schemas_GetDataRetrievalPolicyResponseContent,
  GetJobOutputInput as Schemas_GetJobOutputInput,
  GetJobOutputOutput as Schemas_GetJobOutputOutput,
  GetVaultAccessPolicyInput as Schemas_GetVaultAccessPolicyInput,
  GetVaultLockInput as Schemas_GetVaultLockInput,
  GetVaultLockResponseContent as Schemas_GetVaultLockResponseContent,
  GetVaultNotificationsInput as Schemas_GetVaultNotificationsInput,
  InitiateJobInput as Schemas_InitiateJobInput,
  InitiateMultipartUploadInput as Schemas_InitiateMultipartUploadInput,
  InitiateVaultLockInput as Schemas_InitiateVaultLockInput,
  InsufficientCapacityException as Schemas_InsufficientCapacityException,
  InvalidParameterValueException as Schemas_InvalidParameterValueException,
  LimitExceededException as Schemas_LimitExceededException,
  ListJobsInput as Schemas_ListJobsInput,
  ListJobsResponseContent as Schemas_ListJobsResponseContent,
  ListMultipartUploadsInput as Schemas_ListMultipartUploadsInput,
  ListMultipartUploadsResponseContent as Schemas_ListMultipartUploadsResponseContent,
  ListPartsInput as Schemas_ListPartsInput,
  ListPartsResponseContent as Schemas_ListPartsResponseContent,
  ListProvisionedCapacityInput as Schemas_ListProvisionedCapacityInput,
  ListProvisionedCapacityResponseContent as Schemas_ListProvisionedCapacityResponseContent,
  ListTagsForVaultInput as Schemas_ListTagsForVaultInput,
  ListTagsForVaultResponseContent as Schemas_ListTagsForVaultResponseContent,
  ListVaultsInput as Schemas_ListVaultsInput,
  ListVaultsResponseContent as Schemas_ListVaultsResponseContent,
  MissingParameterValueException as Schemas_MissingParameterValueException,
  NoLongerSupportedException as Schemas_NoLongerSupportedException,
  PolicyEnforcedException as Schemas_PolicyEnforcedException,
  PurchaseProvisionedCapacityInput as Schemas_PurchaseProvisionedCapacityInput,
  RemoveTagsFromVaultInput as Schemas_RemoveTagsFromVaultInput,
  RequestTimeoutException as Schemas_RequestTimeoutException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceUnavailableException as Schemas_ServiceUnavailableException,
  SetDataRetrievalPolicyInput as Schemas_SetDataRetrievalPolicyInput,
  SetVaultAccessPolicyInput as Schemas_SetVaultAccessPolicyInput,
  SetVaultNotificationsInput as Schemas_SetVaultNotificationsInput,
  UploadArchiveInput as Schemas_UploadArchiveInput,
  UploadMultipartPartInput as Schemas_UploadMultipartPartInput,
  VaultAccessPolicy1 as Schemas_VaultAccessPolicy1,
  VaultNotificationConfig1 as Schemas_VaultNotificationConfig1,
} from "./schemas.js";

export const glacierService: AwsServiceDefinition = {
  service: "com.amazonaws.glacier#Glacier",
  version: "2012-06-01",
  protocol: "restJson1",
  signingName: "glacier",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://glacier.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://glacier.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://glacier.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://glacier.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://glacier.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://glacier.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://glacier-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://glacier.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://glacier-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://glacier-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://glacier-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://glacier-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://glacier-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://glacier.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://glacier.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://glacier.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://glacier.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://glacier.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://glacier.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://glacier-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://glacier-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://glacier-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://glacier-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://glacier-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://glacier-fips.{region}.api.amazonwebservices.eu",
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

const glacierErrorInvalidParameterValueException = {
  name: "InvalidParameterValueException",
  retryable: null,
  schema: Schemas_InvalidParameterValueException,
};

const glacierErrorMissingParameterValueException = {
  name: "MissingParameterValueException",
  retryable: null,
  schema: Schemas_MissingParameterValueException,
};

const glacierErrorNoLongerSupportedException = {
  name: "NoLongerSupportedException",
  retryable: null,
  schema: Schemas_NoLongerSupportedException,
};

const glacierErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const glacierErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: null,
  schema: Schemas_ServiceUnavailableException,
};

const glacierErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const glacierErrorInsufficientCapacityException = {
  name: "InsufficientCapacityException",
  retryable: null,
  schema: Schemas_InsufficientCapacityException,
};

const glacierErrorPolicyEnforcedException = {
  name: "PolicyEnforcedException",
  retryable: null,
  schema: Schemas_PolicyEnforcedException,
};

const glacierErrorRequestTimeoutException = {
  name: "RequestTimeoutException",
  retryable: null,
  schema: Schemas_RequestTimeoutException,
};

const abortMultipartUploadOperation = () =>
  ({
    name: "AbortMultipartUpload",
    method: "DELETE",
    path: "/:accountId/vaults/:vaultName/multipart-uploads/:uploadId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_AbortMultipartUploadInput.mapFields(
        FxStruct_pick(["accountId", "vaultName", "uploadId"]),
      ),
    },
    input: Schemas_AbortMultipartUploadInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      glacierErrorInvalidParameterValueException,
      glacierErrorMissingParameterValueException,
      glacierErrorNoLongerSupportedException,
      glacierErrorResourceNotFoundException,
      glacierErrorServiceUnavailableException,
    ],
  }) as const;

const abortVaultLockOperation = () =>
  ({
    name: "AbortVaultLock",
    method: "DELETE",
    path: "/:accountId/vaults/:vaultName/lock-policy",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_AbortVaultLockInput.mapFields(
        FxStruct_pick(["accountId", "vaultName"]),
      ),
    },
    input: Schemas_AbortVaultLockInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      glacierErrorInvalidParameterValueException,
      glacierErrorMissingParameterValueException,
      glacierErrorNoLongerSupportedException,
      glacierErrorResourceNotFoundException,
      glacierErrorServiceUnavailableException,
    ],
  }) as const;

const addTagsToVaultOperation = () =>
  ({
    name: "AddTagsToVault",
    method: "POST",
    path: "/:accountId/vaults/:vaultName/tags?operation=add",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_AddTagsToVaultInput.mapFields(
        FxStruct_pick(["accountId", "vaultName"]),
      ),
      payload: Schemas_AddTagsToVaultInput.mapFields(FxStruct_pick(["Tags"])),
    },
    input: Schemas_AddTagsToVaultInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      glacierErrorInvalidParameterValueException,
      glacierErrorLimitExceededException,
      glacierErrorMissingParameterValueException,
      glacierErrorNoLongerSupportedException,
      glacierErrorResourceNotFoundException,
      glacierErrorServiceUnavailableException,
    ],
  }) as const;

const completeMultipartUploadOperation = () =>
  ({
    name: "CompleteMultipartUpload",
    method: "POST",
    path: "/:accountId/vaults/:vaultName/multipart-uploads/:uploadId",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CompleteMultipartUploadInput.mapFields(
        FxStruct_pick(["accountId", "vaultName", "uploadId"]),
      ),
      headers: Schemas_CompleteMultipartUploadInput.mapFields(
        FxStruct_pick(["checksum", "archiveSize"]),
      ).pipe(
        FxSchema_encodeKeys({
          checksum: "x-amz-sha256-tree-hash",
          archiveSize: "x-amz-archive-size",
        }),
      ),
    },
    input: Schemas_CompleteMultipartUploadInput,
    output: HttpApiSchema_Empty(201),
    errors: [
      glacierErrorInvalidParameterValueException,
      glacierErrorMissingParameterValueException,
      glacierErrorNoLongerSupportedException,
      glacierErrorResourceNotFoundException,
      glacierErrorServiceUnavailableException,
    ],
  }) as const;

const completeVaultLockOperation = () =>
  ({
    name: "CompleteVaultLock",
    method: "POST",
    path: "/:accountId/vaults/:vaultName/lock-policy/:lockId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_CompleteVaultLockInput.mapFields(
        FxStruct_pick(["lockId", "accountId", "vaultName"]),
      ),
    },
    input: Schemas_CompleteVaultLockInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      glacierErrorInvalidParameterValueException,
      glacierErrorMissingParameterValueException,
      glacierErrorNoLongerSupportedException,
      glacierErrorResourceNotFoundException,
      glacierErrorServiceUnavailableException,
    ],
  }) as const;

const createVaultOperation = () =>
  ({
    name: "CreateVault",
    method: "PUT",
    path: "/:accountId/vaults/:vaultName",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateVaultInput.mapFields(
        FxStruct_pick(["accountId", "vaultName"]),
      ),
    },
    input: Schemas_CreateVaultInput,
    output: HttpApiSchema_Empty(201),
    errors: [
      glacierErrorInvalidParameterValueException,
      glacierErrorLimitExceededException,
      glacierErrorMissingParameterValueException,
      glacierErrorNoLongerSupportedException,
      glacierErrorServiceUnavailableException,
    ],
  }) as const;

const deleteArchiveOperation = () =>
  ({
    name: "DeleteArchive",
    method: "DELETE",
    path: "/:accountId/vaults/:vaultName/archives/:archiveId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteArchiveInput.mapFields(
        FxStruct_pick(["accountId", "vaultName", "archiveId"]),
      ),
    },
    input: Schemas_DeleteArchiveInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      glacierErrorInvalidParameterValueException,
      glacierErrorMissingParameterValueException,
      glacierErrorNoLongerSupportedException,
      glacierErrorResourceNotFoundException,
      glacierErrorServiceUnavailableException,
    ],
  }) as const;

const deleteVaultOperation = () =>
  ({
    name: "DeleteVault",
    method: "DELETE",
    path: "/:accountId/vaults/:vaultName",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteVaultInput.mapFields(
        FxStruct_pick(["accountId", "vaultName"]),
      ),
    },
    input: Schemas_DeleteVaultInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      glacierErrorInvalidParameterValueException,
      glacierErrorMissingParameterValueException,
      glacierErrorNoLongerSupportedException,
      glacierErrorResourceNotFoundException,
      glacierErrorServiceUnavailableException,
    ],
  }) as const;

const deleteVaultAccessPolicyOperation = () =>
  ({
    name: "DeleteVaultAccessPolicy",
    method: "DELETE",
    path: "/:accountId/vaults/:vaultName/access-policy",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteVaultAccessPolicyInput.mapFields(
        FxStruct_pick(["accountId", "vaultName"]),
      ),
    },
    input: Schemas_DeleteVaultAccessPolicyInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      glacierErrorInvalidParameterValueException,
      glacierErrorMissingParameterValueException,
      glacierErrorNoLongerSupportedException,
      glacierErrorResourceNotFoundException,
      glacierErrorServiceUnavailableException,
    ],
  }) as const;

const deleteVaultNotificationsOperation = () =>
  ({
    name: "DeleteVaultNotifications",
    method: "DELETE",
    path: "/:accountId/vaults/:vaultName/notification-configuration",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteVaultNotificationsInput.mapFields(
        FxStruct_pick(["accountId", "vaultName"]),
      ),
    },
    input: Schemas_DeleteVaultNotificationsInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      glacierErrorInvalidParameterValueException,
      glacierErrorMissingParameterValueException,
      glacierErrorNoLongerSupportedException,
      glacierErrorResourceNotFoundException,
      glacierErrorServiceUnavailableException,
    ],
  }) as const;

const describeJobOperation = () =>
  ({
    name: "DescribeJob",
    method: "GET",
    path: "/:accountId/vaults/:vaultName/jobs/:jobId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeJobInput.mapFields(
        FxStruct_pick(["accountId", "jobId", "vaultName"]),
      ),
    },
    input: Schemas_DescribeJobInput,
    output: Schemas_DescribeJobResponseContent,
    errors: [
      glacierErrorInvalidParameterValueException,
      glacierErrorMissingParameterValueException,
      glacierErrorNoLongerSupportedException,
      glacierErrorResourceNotFoundException,
      glacierErrorServiceUnavailableException,
    ],
  }) as const;

const describeVaultOperation = () =>
  ({
    name: "DescribeVault",
    method: "GET",
    path: "/:accountId/vaults/:vaultName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeVaultInput.mapFields(
        FxStruct_pick(["accountId", "vaultName"]),
      ),
    },
    input: Schemas_DescribeVaultInput,
    output: Schemas_DescribeVaultResponseContent,
    errors: [
      glacierErrorInvalidParameterValueException,
      glacierErrorMissingParameterValueException,
      glacierErrorNoLongerSupportedException,
      glacierErrorResourceNotFoundException,
      glacierErrorServiceUnavailableException,
    ],
  }) as const;

const getDataRetrievalPolicyOperation = () =>
  ({
    name: "GetDataRetrievalPolicy",
    method: "GET",
    path: "/:accountId/policies/data-retrieval",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDataRetrievalPolicyInput.mapFields(
        FxStruct_pick(["accountId"]),
      ),
    },
    input: Schemas_GetDataRetrievalPolicyInput,
    output: Schemas_GetDataRetrievalPolicyResponseContent,
    errors: [
      glacierErrorInvalidParameterValueException,
      glacierErrorMissingParameterValueException,
      glacierErrorNoLongerSupportedException,
      glacierErrorServiceUnavailableException,
    ],
  }) as const;

const getJobOutputOperation = () =>
  ({
    name: "GetJobOutput",
    method: "GET",
    path: "/:accountId/vaults/:vaultName/jobs/:jobId/output",
    rest: {
      status: 200,
      responseCode: "status",
    },
    requestFields: {
      params: Schemas_GetJobOutputInput.mapFields(
        FxStruct_pick(["accountId", "jobId", "vaultName"]),
      ),
      headers: Schemas_GetJobOutputInput.mapFields(
        FxStruct_pick(["range"]),
      ).pipe(
        FxSchema_encodeKeys({
          range: "Range",
        }),
      ),
    },
    input: Schemas_GetJobOutputInput,
    output: HttpApiSchema_WithHeaders(
      HttpApiSchema_StreamUint8Array({
        contentType: "application/octet-stream",
      }),
      FxSchema_toCodecStringTree(
        Schemas_GetJobOutputOutput.mapFields(
          FxStruct_pick([
            "checksum",
            "contentRange",
            "acceptRanges",
            "contentType",
            "archiveDescription",
          ]),
        ).pipe(
          FxSchema_encodeKeys({
            checksum: "x-amz-sha256-tree-hash",
            contentRange: "content-range",
            acceptRanges: "accept-ranges",
            contentType: "content-type",
            archiveDescription: "x-amz-archive-description",
          }),
        ),
      ),
    ),
    errors: [
      glacierErrorInvalidParameterValueException,
      glacierErrorMissingParameterValueException,
      glacierErrorNoLongerSupportedException,
      glacierErrorResourceNotFoundException,
      glacierErrorServiceUnavailableException,
    ],
  }) as const;

const getVaultAccessPolicyOperation = () =>
  ({
    name: "GetVaultAccessPolicy",
    method: "GET",
    path: "/:accountId/vaults/:vaultName/access-policy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetVaultAccessPolicyInput.mapFields(
        FxStruct_pick(["accountId", "vaultName"]),
      ),
    },
    input: Schemas_GetVaultAccessPolicyInput,
    output: Schemas_VaultAccessPolicy1,
    errors: [
      glacierErrorInvalidParameterValueException,
      glacierErrorMissingParameterValueException,
      glacierErrorNoLongerSupportedException,
      glacierErrorResourceNotFoundException,
      glacierErrorServiceUnavailableException,
    ],
  }) as const;

const getVaultLockOperation = () =>
  ({
    name: "GetVaultLock",
    method: "GET",
    path: "/:accountId/vaults/:vaultName/lock-policy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetVaultLockInput.mapFields(
        FxStruct_pick(["accountId", "vaultName"]),
      ),
    },
    input: Schemas_GetVaultLockInput,
    output: Schemas_GetVaultLockResponseContent,
    errors: [
      glacierErrorInvalidParameterValueException,
      glacierErrorMissingParameterValueException,
      glacierErrorNoLongerSupportedException,
      glacierErrorResourceNotFoundException,
      glacierErrorServiceUnavailableException,
    ],
  }) as const;

const getVaultNotificationsOperation = () =>
  ({
    name: "GetVaultNotifications",
    method: "GET",
    path: "/:accountId/vaults/:vaultName/notification-configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetVaultNotificationsInput.mapFields(
        FxStruct_pick(["accountId", "vaultName"]),
      ),
    },
    input: Schemas_GetVaultNotificationsInput,
    output: Schemas_VaultNotificationConfig1,
    errors: [
      glacierErrorInvalidParameterValueException,
      glacierErrorMissingParameterValueException,
      glacierErrorNoLongerSupportedException,
      glacierErrorResourceNotFoundException,
      glacierErrorServiceUnavailableException,
    ],
  }) as const;

const initiateJobOperation = () =>
  ({
    name: "InitiateJob",
    method: "POST",
    path: "/:accountId/vaults/:vaultName/jobs",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_InitiateJobInput.mapFields(
        FxStruct_pick(["accountId", "vaultName"]),
      ),
      payload: Schemas_InitiateJobInput.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(Schemas_InitiateJobInput.fields.jobParameters),
          {
            encode: FxSchemaGetter_transform((value) => value.jobParameters),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_InitiateJobInput,
    output: HttpApiSchema_Empty(202),
    errors: [
      glacierErrorInsufficientCapacityException,
      glacierErrorInvalidParameterValueException,
      glacierErrorMissingParameterValueException,
      glacierErrorNoLongerSupportedException,
      glacierErrorPolicyEnforcedException,
      glacierErrorResourceNotFoundException,
      glacierErrorServiceUnavailableException,
    ],
  }) as const;

const initiateMultipartUploadOperation = () =>
  ({
    name: "InitiateMultipartUpload",
    method: "POST",
    path: "/:accountId/vaults/:vaultName/multipart-uploads",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_InitiateMultipartUploadInput.mapFields(
        FxStruct_pick(["accountId", "vaultName"]),
      ),
      headers: Schemas_InitiateMultipartUploadInput.mapFields(
        FxStruct_pick(["archiveDescription", "partSize"]),
      ).pipe(
        FxSchema_encodeKeys({
          archiveDescription: "x-amz-archive-description",
          partSize: "x-amz-part-size",
        }),
      ),
    },
    input: Schemas_InitiateMultipartUploadInput,
    output: HttpApiSchema_Empty(201),
    errors: [
      glacierErrorInvalidParameterValueException,
      glacierErrorMissingParameterValueException,
      glacierErrorNoLongerSupportedException,
      glacierErrorResourceNotFoundException,
      glacierErrorServiceUnavailableException,
    ],
  }) as const;

const initiateVaultLockOperation = () =>
  ({
    name: "InitiateVaultLock",
    method: "POST",
    path: "/:accountId/vaults/:vaultName/lock-policy",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_InitiateVaultLockInput.mapFields(
        FxStruct_pick(["accountId", "vaultName"]),
      ),
      payload: Schemas_InitiateVaultLockInput.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(Schemas_InitiateVaultLockInput.fields.policy),
          {
            encode: FxSchemaGetter_transform((value) => value.policy),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_InitiateVaultLockInput,
    output: HttpApiSchema_Empty(201),
    errors: [
      glacierErrorInvalidParameterValueException,
      glacierErrorMissingParameterValueException,
      glacierErrorNoLongerSupportedException,
      glacierErrorResourceNotFoundException,
      glacierErrorServiceUnavailableException,
    ],
  }) as const;

const listJobsOperation = () =>
  ({
    name: "ListJobs",
    method: "GET",
    path: "/:accountId/vaults/:vaultName/jobs",
    pagination: {
      inputToken: "marker",
      outputToken: "Marker",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListJobsInput.mapFields(
        FxStruct_pick(["accountId", "vaultName"]),
      ),
      query: Schemas_ListJobsInput.mapFields(
        FxStruct_pick(["statuscode", "marker", "limit", "completed"]),
      ),
    },
    input: Schemas_ListJobsInput,
    output: Schemas_ListJobsResponseContent,
    errors: [
      glacierErrorInvalidParameterValueException,
      glacierErrorMissingParameterValueException,
      glacierErrorNoLongerSupportedException,
      glacierErrorResourceNotFoundException,
      glacierErrorServiceUnavailableException,
    ],
  }) as const;

const listMultipartUploadsOperation = () =>
  ({
    name: "ListMultipartUploads",
    method: "GET",
    path: "/:accountId/vaults/:vaultName/multipart-uploads",
    pagination: {
      inputToken: "marker",
      outputToken: "Marker",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListMultipartUploadsInput.mapFields(
        FxStruct_pick(["accountId", "vaultName"]),
      ),
      query: Schemas_ListMultipartUploadsInput.mapFields(
        FxStruct_pick(["marker", "limit"]),
      ),
    },
    input: Schemas_ListMultipartUploadsInput,
    output: Schemas_ListMultipartUploadsResponseContent,
    errors: [
      glacierErrorInvalidParameterValueException,
      glacierErrorMissingParameterValueException,
      glacierErrorNoLongerSupportedException,
      glacierErrorResourceNotFoundException,
      glacierErrorServiceUnavailableException,
    ],
  }) as const;

const listPartsOperation = () =>
  ({
    name: "ListParts",
    method: "GET",
    path: "/:accountId/vaults/:vaultName/multipart-uploads/:uploadId",
    pagination: {
      inputToken: "marker",
      outputToken: "Marker",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListPartsInput.mapFields(
        FxStruct_pick(["accountId", "vaultName", "uploadId"]),
      ),
      query: Schemas_ListPartsInput.mapFields(
        FxStruct_pick(["marker", "limit"]),
      ),
    },
    input: Schemas_ListPartsInput,
    output: Schemas_ListPartsResponseContent,
    errors: [
      glacierErrorInvalidParameterValueException,
      glacierErrorMissingParameterValueException,
      glacierErrorNoLongerSupportedException,
      glacierErrorResourceNotFoundException,
      glacierErrorServiceUnavailableException,
    ],
  }) as const;

const listProvisionedCapacityOperation = () =>
  ({
    name: "ListProvisionedCapacity",
    method: "GET",
    path: "/:accountId/provisioned-capacity",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListProvisionedCapacityInput.mapFields(
        FxStruct_pick(["accountId"]),
      ),
    },
    input: Schemas_ListProvisionedCapacityInput,
    output: Schemas_ListProvisionedCapacityResponseContent,
    errors: [
      glacierErrorInvalidParameterValueException,
      glacierErrorMissingParameterValueException,
      glacierErrorNoLongerSupportedException,
      glacierErrorServiceUnavailableException,
    ],
  }) as const;

const listTagsForVaultOperation = () =>
  ({
    name: "ListTagsForVault",
    method: "GET",
    path: "/:accountId/vaults/:vaultName/tags",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTagsForVaultInput.mapFields(
        FxStruct_pick(["accountId", "vaultName"]),
      ),
    },
    input: Schemas_ListTagsForVaultInput,
    output: Schemas_ListTagsForVaultResponseContent,
    errors: [
      glacierErrorInvalidParameterValueException,
      glacierErrorMissingParameterValueException,
      glacierErrorNoLongerSupportedException,
      glacierErrorResourceNotFoundException,
      glacierErrorServiceUnavailableException,
    ],
  }) as const;

const listVaultsOperation = () =>
  ({
    name: "ListVaults",
    method: "GET",
    path: "/:accountId/vaults",
    pagination: {
      inputToken: "marker",
      outputToken: "Marker",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListVaultsInput.mapFields(FxStruct_pick(["accountId"])),
      query: Schemas_ListVaultsInput.mapFields(
        FxStruct_pick(["marker", "limit"]),
      ),
    },
    input: Schemas_ListVaultsInput,
    output: Schemas_ListVaultsResponseContent,
    errors: [
      glacierErrorInvalidParameterValueException,
      glacierErrorMissingParameterValueException,
      glacierErrorNoLongerSupportedException,
      glacierErrorResourceNotFoundException,
      glacierErrorServiceUnavailableException,
    ],
  }) as const;

const purchaseProvisionedCapacityOperation = () =>
  ({
    name: "PurchaseProvisionedCapacity",
    method: "POST",
    path: "/:accountId/provisioned-capacity",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_PurchaseProvisionedCapacityInput.mapFields(
        FxStruct_pick(["accountId"]),
      ),
    },
    input: Schemas_PurchaseProvisionedCapacityInput,
    output: HttpApiSchema_Empty(201),
    errors: [
      glacierErrorInvalidParameterValueException,
      glacierErrorLimitExceededException,
      glacierErrorMissingParameterValueException,
      glacierErrorNoLongerSupportedException,
      glacierErrorServiceUnavailableException,
    ],
  }) as const;

const removeTagsFromVaultOperation = () =>
  ({
    name: "RemoveTagsFromVault",
    method: "POST",
    path: "/:accountId/vaults/:vaultName/tags?operation=remove",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_RemoveTagsFromVaultInput.mapFields(
        FxStruct_pick(["accountId", "vaultName"]),
      ),
      payload: Schemas_RemoveTagsFromVaultInput.mapFields(
        FxStruct_pick(["TagKeys"]),
      ),
    },
    input: Schemas_RemoveTagsFromVaultInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      glacierErrorInvalidParameterValueException,
      glacierErrorMissingParameterValueException,
      glacierErrorNoLongerSupportedException,
      glacierErrorResourceNotFoundException,
      glacierErrorServiceUnavailableException,
    ],
  }) as const;

const setDataRetrievalPolicyOperation = () =>
  ({
    name: "SetDataRetrievalPolicy",
    method: "PUT",
    path: "/:accountId/policies/data-retrieval",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_SetDataRetrievalPolicyInput.mapFields(
        FxStruct_pick(["accountId"]),
      ),
      payload: Schemas_SetDataRetrievalPolicyInput.mapFields(
        FxStruct_pick(["Policy"]),
      ),
    },
    input: Schemas_SetDataRetrievalPolicyInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      glacierErrorInvalidParameterValueException,
      glacierErrorMissingParameterValueException,
      glacierErrorNoLongerSupportedException,
      glacierErrorServiceUnavailableException,
    ],
  }) as const;

const setVaultAccessPolicyOperation = () =>
  ({
    name: "SetVaultAccessPolicy",
    method: "PUT",
    path: "/:accountId/vaults/:vaultName/access-policy",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_SetVaultAccessPolicyInput.mapFields(
        FxStruct_pick(["accountId", "vaultName"]),
      ),
      payload: Schemas_SetVaultAccessPolicyInput.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(Schemas_SetVaultAccessPolicyInput.fields.policy),
          {
            encode: FxSchemaGetter_transform((value) => value.policy),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_SetVaultAccessPolicyInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      glacierErrorInvalidParameterValueException,
      glacierErrorMissingParameterValueException,
      glacierErrorNoLongerSupportedException,
      glacierErrorResourceNotFoundException,
      glacierErrorServiceUnavailableException,
    ],
  }) as const;

const setVaultNotificationsOperation = () =>
  ({
    name: "SetVaultNotifications",
    method: "PUT",
    path: "/:accountId/vaults/:vaultName/notification-configuration",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_SetVaultNotificationsInput.mapFields(
        FxStruct_pick(["accountId", "vaultName"]),
      ),
      payload: Schemas_SetVaultNotificationsInput.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_SetVaultNotificationsInput.fields.vaultNotificationConfig,
          ),
          {
            encode: FxSchemaGetter_transform(
              (value) => value.vaultNotificationConfig,
            ),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_SetVaultNotificationsInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      glacierErrorInvalidParameterValueException,
      glacierErrorMissingParameterValueException,
      glacierErrorNoLongerSupportedException,
      glacierErrorResourceNotFoundException,
      glacierErrorServiceUnavailableException,
    ],
  }) as const;

const uploadArchiveOperation = () =>
  ({
    name: "UploadArchive",
    method: "POST",
    path: "/:accountId/vaults/:vaultName/archives",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_UploadArchiveInput.mapFields(
        FxStruct_pick(["accountId", "vaultName"]),
      ),
      headers: Schemas_UploadArchiveInput.mapFields(
        FxStruct_pick(["archiveDescription", "checksum"]),
      ).pipe(
        FxSchema_encodeKeys({
          archiveDescription: "x-amz-archive-description",
          checksum: "x-amz-sha256-tree-hash",
        }),
      ),
      payload: awsHttpBlobRequest(
        Schemas_UploadArchiveInput.mapFields(
          FxStruct_assign({ body: FxSchema_optionalKey(FxSchema_Uint8Array) }),
        ),
        (value) => value.body,
        "application/octet-stream",
      ),
      streamPayload: {
        member: "body",
        input: Schemas_UploadArchiveInput,
        schema: HttpApiSchema_StreamUint8Array({
          contentType: "application/octet-stream",
        }),
      },
    },
    input: Schemas_UploadArchiveInput,
    output: HttpApiSchema_Empty(201),
    errors: [
      glacierErrorInvalidParameterValueException,
      glacierErrorMissingParameterValueException,
      glacierErrorNoLongerSupportedException,
      glacierErrorRequestTimeoutException,
      glacierErrorResourceNotFoundException,
      glacierErrorServiceUnavailableException,
    ],
  }) as const;

const uploadMultipartPartOperation = () =>
  ({
    name: "UploadMultipartPart",
    method: "PUT",
    path: "/:accountId/vaults/:vaultName/multipart-uploads/:uploadId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_UploadMultipartPartInput.mapFields(
        FxStruct_pick(["accountId", "vaultName", "uploadId"]),
      ),
      headers: Schemas_UploadMultipartPartInput.mapFields(
        FxStruct_pick(["checksum", "range"]),
      ).pipe(
        FxSchema_encodeKeys({
          checksum: "x-amz-sha256-tree-hash",
          range: "Content-Range",
        }),
      ),
      payload: awsHttpBlobRequest(
        Schemas_UploadMultipartPartInput.mapFields(
          FxStruct_assign({ body: FxSchema_optionalKey(FxSchema_Uint8Array) }),
        ),
        (value) => value.body,
        "application/octet-stream",
      ),
      streamPayload: {
        member: "body",
        input: Schemas_UploadMultipartPartInput,
        schema: HttpApiSchema_StreamUint8Array({
          contentType: "application/octet-stream",
        }),
      },
    },
    input: Schemas_UploadMultipartPartInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      glacierErrorInvalidParameterValueException,
      glacierErrorMissingParameterValueException,
      glacierErrorNoLongerSupportedException,
      glacierErrorRequestTimeoutException,
      glacierErrorResourceNotFoundException,
      glacierErrorServiceUnavailableException,
    ],
  }) as const;

/** This operation aborts a multipart upload identified by the upload ID. Success means AWS accepted the request. */
export const makeAbortMultipartUpload = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(glacierService)(abortMultipartUploadOperation()),
  );

/** This operation aborts the vault locking process if the vault lock is not in the Locked state. If the vault lock is in the Locked state when this operation is requested, the operation returns an AccessDeniedException error. Aborting the vault locking process removes the vault lock policy from the specified vault. Success means AWS accepted the request. */
export const makeAbortVaultLock = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(glacierService)(abortVaultLockOperation()),
  );

/** This operation adds the specified tags to a vault. Each tag is composed of a key and a value. Each vault can have up to 10 tags. If your request would cause the tag limit for the vault to be exceeded, the operation throws the LimitExceededException error. If a tag already exists on the vault under a specified key, the existing key value will be overwritten. For more information about tags, see Tagging Amazon Glacier Resources. Success means AWS accepted the request. */
export const makeAddTagsToVault = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(glacierService)(addTagsToVaultOperation()),
  );

/** You call this operation to inform Amazon Glacier (Glacier) that all the archive parts have been uploaded and that Glacier can now assemble the archive from the uploaded parts. After assembling and saving the archive to the vault, Glacier returns the URI path of the newly created archive resource. Using the URI path, you can then access the archive. After you upload an archive, you should save the archive ID returned to retrieve the archive at a later point. You can also get the vault inventory to obtain a list of archive IDs in a vault. For more information, see InitiateJob. Success means AWS accepted the request. */
export const makeCompleteMultipartUpload = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(glacierService)(completeMultipartUploadOperation()),
  );

/** This operation completes the vault locking process by transitioning the vault lock from the InProgress state to the Locked state, which causes the vault lock policy to become unchangeable. A vault lock is put into the InProgress state by calling InitiateVaultLock. You can obtain the state of the vault lock by calling GetVaultLock. For more information about the vault locking process, Amazon Glacier Vault Lock. Success means AWS accepted the request. */
export const makeCompleteVaultLock = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(glacierService)(completeVaultLockOperation()),
  );

/** This operation creates a new vault with the specified name. The name of the vault must be unique within a region for an AWS account. You can create up to 1,000 vaults per account. If you need to create more vaults, contact Amazon Glacier. Success means AWS accepted the request. */
export const makeCreateVault = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(glacierService)(createVaultOperation()),
  );

/** This operation deletes an archive from a vault. Subsequent requests to initiate a retrieval of this archive will fail. Archive retrievals that are in progress for this archive ID may or may not succeed according to the following scenarios: Success means AWS accepted the request. */
export const makeDeleteArchive = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(glacierService)(deleteArchiveOperation()),
  );

/** This operation deletes a vault. Amazon Glacier will delete a vault only if there are no archives in the vault as of the last inventory and there have been no writes to the vault since the last inventory. If either of these conditions is not satisfied, the vault deletion fails (that is, the vault is not removed) and Amazon Glacier returns an error. You can use DescribeVault to return the number of archives in a vault, and you can use Initiate a Job (POST jobs) to initiate a new inventory retrieval for a vault. The inventory contains the archive IDs you use to delete archives using Delete Archive (DELETE archive). Success means AWS accepted the request. */
export const makeDeleteVault = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(glacierService)(deleteVaultOperation()),
  );

/** This operation deletes the access policy associated with the specified vault. The operation is eventually consistent; that is, it might take some time for Amazon Glacier to completely remove the access policy, and you might still see the effect of the policy for a short time after you send the delete request. Success means AWS accepted the request. */
export const makeDeleteVaultAccessPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(glacierService)(deleteVaultAccessPolicyOperation()),
  );

/** This operation deletes the notification configuration set for a vault. The operation is eventually consistent; that is, it might take some time for Amazon Glacier to completely disable the notifications and you might still receive some notifications for a short time after you send the delete request. Success means AWS accepted the request. */
export const makeDeleteVaultNotifications = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(glacierService)(deleteVaultNotificationsOperation()),
  );

/** This operation returns information about a job you previously initiated, including the job initiation date, the user who initiated the job, the job status code/message and the Amazon SNS topic to notify after Amazon Glacier (Glacier) completes the job. For more information about initiating a job, see InitiateJob. */
export const makeDescribeJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(glacierService)(describeJobOperation()),
  );

/** This operation returns information about a vault, including the vault's Amazon Resource Name (ARN), the date the vault was created, the number of archives it contains, and the total size of all the archives in the vault. The number of archives and their total size are as of the last inventory generation. This means that if you add or remove an archive from a vault, and then immediately use Describe Vault, the change in contents will not be immediately reflected. If you want to retrieve the latest inventory of the vault, use InitiateJob. Amazon Glacier generates vault inventories approximately daily. For more information, see Downloading a Vault Inventory in Amazon Glacier. */
export const makeDescribeVault = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(glacierService)(describeVaultOperation()),
  );

/** This operation returns the current data retrieval policy for the account and region specified in the GET request. For more information about data retrieval policies, see Amazon Glacier Data Retrieval Policies. */
export const makeGetDataRetrievalPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(glacierService)(getDataRetrievalPolicyOperation()),
  );

/** This operation downloads the output of the job you initiated using InitiateJob. Depending on the job type you specified when you initiated the job, the output will be either the content of an archive or a vault inventory. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
export const makeGetJobOutput = () =>
  FxEffect_map(AwsClient, (aws) =>
    FxFunction_flow(
      aws.bindStreamingOperation(glacierService)(getJobOutputOperation()),
      FxEffect_map((response) =>
        FxStruct_assign(response.headers, { body: response.body }),
      ),
    ),
  );

/** This operation retrieves the access-policy subresource set on the vault; for more information on setting this subresource, see Set Vault Access Policy (PUT access-policy). If there is no access policy set on the vault, the operation returns a 404 Not found error. For more information about vault access policies, see Amazon Glacier Access Control with Vault Access Policies. */
export const makeGetVaultAccessPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(glacierService)(getVaultAccessPolicyOperation()),
  );

/** This operation retrieves the following attributes from the lock-policy subresource set on the specified vault: */
export const makeGetVaultLock = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(glacierService)(getVaultLockOperation()),
  );

/** This operation retrieves the notification-configuration subresource of the specified vault. */
export const makeGetVaultNotifications = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(glacierService)(getVaultNotificationsOperation()),
  );

/** This operation initiates a job of the specified type, which can be a select, an archival retrieval, or a vault retrieval. For more information about using this operation, see the documentation for the underlying REST API Initiate a Job. Success means AWS accepted the request. */
export const makeInitiateJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(glacierService)(initiateJobOperation()),
  );

/** This operation initiates a multipart upload. Amazon Glacier creates a multipart upload resource and returns its ID in the response. The multipart upload ID is used in subsequent requests to upload parts of an archive (see UploadMultipartPart). Success means AWS accepted the request. */
export const makeInitiateMultipartUpload = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(glacierService)(initiateMultipartUploadOperation()),
  );

/** This operation initiates the vault locking process by doing the following: Success means AWS accepted the request. */
export const makeInitiateVaultLock = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(glacierService)(initiateVaultLockOperation()),
  );

/** This operation lists jobs for a vault, including jobs that are in-progress and jobs that have recently finished. The List Job operation returns a list of these jobs sorted by job initiation time. This call returns one page. Use listJobsPages to read subsequent pages. */
export const makeListJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(glacierService)(listJobsOperation()),
  );

/** This operation lists in-progress multipart uploads for the specified vault. An in-progress multipart upload is a multipart upload that has been initiated by an InitiateMultipartUpload request, but has not yet been completed or aborted. The list returned in the List Multipart Upload response has no guaranteed order. This call returns one page. Use listMultipartUploadsPages to read subsequent pages. */
export const makeListMultipartUploads = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(glacierService)(listMultipartUploadsOperation()),
  );

/** This operation lists the parts of an archive that have been uploaded in a specific multipart upload. You can make this request at any time during an in-progress multipart upload before you complete the upload (see CompleteMultipartUpload. List Parts returns an error for completed uploads. The list returned in the List Parts response is sorted by part range. This call returns one page. Use listPartsPages to read subsequent pages. */
export const makeListParts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(glacierService)(listPartsOperation()),
  );

/** This operation lists the provisioned capacity units for the specified AWS account. */
export const makeListProvisionedCapacity = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(glacierService)(listProvisionedCapacityOperation()),
  );

/** This operation lists all the tags attached to a vault. The operation returns an empty map if there are no tags. For more information about tags, see Tagging Amazon Glacier Resources. */
export const makeListTagsForVault = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(glacierService)(listTagsForVaultOperation()),
  );

/** This operation lists all vaults owned by the calling user's account. The list returned in the response is ASCII-sorted by vault name. This call returns one page. Use listVaultsPages to read subsequent pages. */
export const makeListVaults = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(glacierService)(listVaultsOperation()),
  );

/** This operation purchases a provisioned capacity unit for an AWS account. Success means AWS accepted the request. */
export const makePurchaseProvisionedCapacity = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(glacierService)(purchaseProvisionedCapacityOperation()),
  );

/** This operation removes one or more tags from the set of tags attached to a vault. For more information about tags, see Tagging Amazon Glacier Resources. This operation is idempotent. The operation will be successful, even if there are no tags attached to the vault. Success means AWS accepted the request. */
export const makeRemoveTagsFromVault = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(glacierService)(removeTagsFromVaultOperation()),
  );

/** This operation sets and then enacts a data retrieval policy in the region specified in the PUT request. You can set one policy per region for an AWS account. The policy is enacted within a few minutes of a successful PUT operation. Success means AWS accepted the request. */
export const makeSetDataRetrievalPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(glacierService)(setDataRetrievalPolicyOperation()),
  );

/** This operation configures an access policy for a vault and will overwrite an existing policy. To configure a vault access policy, send a PUT request to the access-policy subresource of the vault. An access policy is specific to a vault and is also called a vault subresource. You can set one access policy per vault and the policy can be up to 20 KB in size. For more information about vault access policies, see Amazon Glacier Access Control with Vault Access Policies. Success means AWS accepted the request. */
export const makeSetVaultAccessPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(glacierService)(setVaultAccessPolicyOperation()),
  );

/** This operation configures notifications that will be sent when specific events happen to a vault. By default, you don't get any notifications. Success means AWS accepted the request. */
export const makeSetVaultNotifications = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(glacierService)(setVaultNotificationsOperation()),
  );

/** This operation adds an archive to a vault. This is a synchronous operation, and for a successful upload, your data is durably persisted. Amazon Glacier returns the archive ID in the x-amz-archive-id header of the response. Success means AWS accepted the request. */
export const makeUploadArchive = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(glacierService)(uploadArchiveOperation()),
  );

/** This operation uploads a part of an archive. You can upload archive parts in any order. You can also upload them in parallel. You can upload up to 10,000 parts for a multipart upload. Success means AWS accepted the request. */
export const makeUploadMultipartPart = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(glacierService)(uploadMultipartPartOperation()),
  );

/** The makeGlacierClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeGlacierClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(glacierService);
    const bindStreamingOperation = aws.bindStreamingOperation(glacierService);
    const bindOperationPages = aws.bindOperationPages(glacierService);
    const listJobsOperationDefinition = listJobsOperation();
    const listMultipartUploadsOperationDefinition =
      listMultipartUploadsOperation();
    const listPartsOperationDefinition = listPartsOperation();
    const listVaultsOperationDefinition = listVaultsOperation();
    return {
      /** This operation aborts a multipart upload identified by the upload ID. Success means AWS accepted the request. */
      abortMultipartUpload: bindOperation(abortMultipartUploadOperation()),
      /** This operation aborts the vault locking process if the vault lock is not in the Locked state. If the vault lock is in the Locked state when this operation is requested, the operation returns an AccessDeniedException error. Aborting the vault locking process removes the vault lock policy from the specified vault. Success means AWS accepted the request. */
      abortVaultLock: bindOperation(abortVaultLockOperation()),
      /** This operation adds the specified tags to a vault. Each tag is composed of a key and a value. Each vault can have up to 10 tags. If your request would cause the tag limit for the vault to be exceeded, the operation throws the LimitExceededException error. If a tag already exists on the vault under a specified key, the existing key value will be overwritten. For more information about tags, see Tagging Amazon Glacier Resources. Success means AWS accepted the request. */
      addTagsToVault: bindOperation(addTagsToVaultOperation()),
      /** You call this operation to inform Amazon Glacier (Glacier) that all the archive parts have been uploaded and that Glacier can now assemble the archive from the uploaded parts. After assembling and saving the archive to the vault, Glacier returns the URI path of the newly created archive resource. Using the URI path, you can then access the archive. After you upload an archive, you should save the archive ID returned to retrieve the archive at a later point. You can also get the vault inventory to obtain a list of archive IDs in a vault. For more information, see InitiateJob. Success means AWS accepted the request. */
      completeMultipartUpload: bindOperation(
        completeMultipartUploadOperation(),
      ),
      /** This operation completes the vault locking process by transitioning the vault lock from the InProgress state to the Locked state, which causes the vault lock policy to become unchangeable. A vault lock is put into the InProgress state by calling InitiateVaultLock. You can obtain the state of the vault lock by calling GetVaultLock. For more information about the vault locking process, Amazon Glacier Vault Lock. Success means AWS accepted the request. */
      completeVaultLock: bindOperation(completeVaultLockOperation()),
      /** This operation creates a new vault with the specified name. The name of the vault must be unique within a region for an AWS account. You can create up to 1,000 vaults per account. If you need to create more vaults, contact Amazon Glacier. Success means AWS accepted the request. */
      createVault: bindOperation(createVaultOperation()),
      /** This operation deletes an archive from a vault. Subsequent requests to initiate a retrieval of this archive will fail. Archive retrievals that are in progress for this archive ID may or may not succeed according to the following scenarios: Success means AWS accepted the request. */
      deleteArchive: bindOperation(deleteArchiveOperation()),
      /** This operation deletes a vault. Amazon Glacier will delete a vault only if there are no archives in the vault as of the last inventory and there have been no writes to the vault since the last inventory. If either of these conditions is not satisfied, the vault deletion fails (that is, the vault is not removed) and Amazon Glacier returns an error. You can use DescribeVault to return the number of archives in a vault, and you can use Initiate a Job (POST jobs) to initiate a new inventory retrieval for a vault. The inventory contains the archive IDs you use to delete archives using Delete Archive (DELETE archive). Success means AWS accepted the request. */
      deleteVault: bindOperation(deleteVaultOperation()),
      /** This operation deletes the access policy associated with the specified vault. The operation is eventually consistent; that is, it might take some time for Amazon Glacier to completely remove the access policy, and you might still see the effect of the policy for a short time after you send the delete request. Success means AWS accepted the request. */
      deleteVaultAccessPolicy: bindOperation(
        deleteVaultAccessPolicyOperation(),
      ),
      /** This operation deletes the notification configuration set for a vault. The operation is eventually consistent; that is, it might take some time for Amazon Glacier to completely disable the notifications and you might still receive some notifications for a short time after you send the delete request. Success means AWS accepted the request. */
      deleteVaultNotifications: bindOperation(
        deleteVaultNotificationsOperation(),
      ),
      /** This operation returns information about a job you previously initiated, including the job initiation date, the user who initiated the job, the job status code/message and the Amazon SNS topic to notify after Amazon Glacier (Glacier) completes the job. For more information about initiating a job, see InitiateJob. */
      describeJob: bindOperation(describeJobOperation()),
      /** This operation returns information about a vault, including the vault's Amazon Resource Name (ARN), the date the vault was created, the number of archives it contains, and the total size of all the archives in the vault. The number of archives and their total size are as of the last inventory generation. This means that if you add or remove an archive from a vault, and then immediately use Describe Vault, the change in contents will not be immediately reflected. If you want to retrieve the latest inventory of the vault, use InitiateJob. Amazon Glacier generates vault inventories approximately daily. For more information, see Downloading a Vault Inventory in Amazon Glacier. */
      describeVault: bindOperation(describeVaultOperation()),
      /** This operation returns the current data retrieval policy for the account and region specified in the GET request. For more information about data retrieval policies, see Amazon Glacier Data Retrieval Policies. */
      getDataRetrievalPolicy: bindOperation(getDataRetrievalPolicyOperation()),
      /** This operation downloads the output of the job you initiated using InitiateJob. Depending on the job type you specified when you initiated the job, the output will be either the content of an archive or a vault inventory. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
      getJobOutput: FxFunction_flow(
        bindStreamingOperation(getJobOutputOperation()),
        FxEffect_map((response) =>
          FxStruct_assign(response.headers, { body: response.body }),
        ),
      ),
      /** This operation retrieves the access-policy subresource set on the vault; for more information on setting this subresource, see Set Vault Access Policy (PUT access-policy). If there is no access policy set on the vault, the operation returns a 404 Not found error. For more information about vault access policies, see Amazon Glacier Access Control with Vault Access Policies. */
      getVaultAccessPolicy: bindOperation(getVaultAccessPolicyOperation()),
      /** This operation retrieves the following attributes from the lock-policy subresource set on the specified vault: */
      getVaultLock: bindOperation(getVaultLockOperation()),
      /** This operation retrieves the notification-configuration subresource of the specified vault. */
      getVaultNotifications: bindOperation(getVaultNotificationsOperation()),
      /** This operation initiates a job of the specified type, which can be a select, an archival retrieval, or a vault retrieval. For more information about using this operation, see the documentation for the underlying REST API Initiate a Job. Success means AWS accepted the request. */
      initiateJob: bindOperation(initiateJobOperation()),
      /** This operation initiates a multipart upload. Amazon Glacier creates a multipart upload resource and returns its ID in the response. The multipart upload ID is used in subsequent requests to upload parts of an archive (see UploadMultipartPart). Success means AWS accepted the request. */
      initiateMultipartUpload: bindOperation(
        initiateMultipartUploadOperation(),
      ),
      /** This operation initiates the vault locking process by doing the following: Success means AWS accepted the request. */
      initiateVaultLock: bindOperation(initiateVaultLockOperation()),
      /** This operation lists jobs for a vault, including jobs that are in-progress and jobs that have recently finished. The List Job operation returns a list of these jobs sorted by job initiation time. This call returns one page. Use listJobsPages to read subsequent pages. */
      listJobs: bindOperation(listJobsOperationDefinition),
      /** This operation lists in-progress multipart uploads for the specified vault. An in-progress multipart upload is a multipart upload that has been initiated by an InitiateMultipartUpload request, but has not yet been completed or aborted. The list returned in the List Multipart Upload response has no guaranteed order. This call returns one page. Use listMultipartUploadsPages to read subsequent pages. */
      listMultipartUploads: bindOperation(
        listMultipartUploadsOperationDefinition,
      ),
      /** This operation lists the parts of an archive that have been uploaded in a specific multipart upload. You can make this request at any time during an in-progress multipart upload before you complete the upload (see CompleteMultipartUpload. List Parts returns an error for completed uploads. The list returned in the List Parts response is sorted by part range. This call returns one page. Use listPartsPages to read subsequent pages. */
      listParts: bindOperation(listPartsOperationDefinition),
      /** This operation lists the provisioned capacity units for the specified AWS account. */
      listProvisionedCapacity: bindOperation(
        listProvisionedCapacityOperation(),
      ),
      /** This operation lists all the tags attached to a vault. The operation returns an empty map if there are no tags. For more information about tags, see Tagging Amazon Glacier Resources. */
      listTagsForVault: bindOperation(listTagsForVaultOperation()),
      /** This operation lists all vaults owned by the calling user's account. The list returned in the response is ASCII-sorted by vault name. This call returns one page. Use listVaultsPages to read subsequent pages. */
      listVaults: bindOperation(listVaultsOperationDefinition),
      /** This operation purchases a provisioned capacity unit for an AWS account. Success means AWS accepted the request. */
      purchaseProvisionedCapacity: bindOperation(
        purchaseProvisionedCapacityOperation(),
      ),
      /** This operation removes one or more tags from the set of tags attached to a vault. For more information about tags, see Tagging Amazon Glacier Resources. This operation is idempotent. The operation will be successful, even if there are no tags attached to the vault. Success means AWS accepted the request. */
      removeTagsFromVault: bindOperation(removeTagsFromVaultOperation()),
      /** This operation sets and then enacts a data retrieval policy in the region specified in the PUT request. You can set one policy per region for an AWS account. The policy is enacted within a few minutes of a successful PUT operation. Success means AWS accepted the request. */
      setDataRetrievalPolicy: bindOperation(setDataRetrievalPolicyOperation()),
      /** This operation configures an access policy for a vault and will overwrite an existing policy. To configure a vault access policy, send a PUT request to the access-policy subresource of the vault. An access policy is specific to a vault and is also called a vault subresource. You can set one access policy per vault and the policy can be up to 20 KB in size. For more information about vault access policies, see Amazon Glacier Access Control with Vault Access Policies. Success means AWS accepted the request. */
      setVaultAccessPolicy: bindOperation(setVaultAccessPolicyOperation()),
      /** This operation configures notifications that will be sent when specific events happen to a vault. By default, you don't get any notifications. Success means AWS accepted the request. */
      setVaultNotifications: bindOperation(setVaultNotificationsOperation()),
      /** This operation adds an archive to a vault. This is a synchronous operation, and for a successful upload, your data is durably persisted. Amazon Glacier returns the archive ID in the x-amz-archive-id header of the response. Success means AWS accepted the request. */
      uploadArchive: bindOperation(uploadArchiveOperation()),
      /** This operation uploads a part of an archive. You can upload archive parts in any order. You can also upload them in parallel. You can upload up to 10,000 parts for a multipart upload. Success means AWS accepted the request. */
      uploadMultipartPart: bindOperation(uploadMultipartPartOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listJobsPages: bindOperationPages(listJobsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMultipartUploadsPages: bindOperationPages(
        listMultipartUploadsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPartsPages: bindOperationPages(listPartsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listVaultsPages: bindOperationPages(listVaultsOperationDefinition),
    };
  },
);
