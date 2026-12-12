import { awsHttpApiClient as AwsClient } from "@nomoss/aws-sdk-core";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import * as FxEffect from "effect/Effect";
import * as HttpApiSchema from "effect/http-api/HttpApiSchema";
import * as Schemas from "./schemas.js";

export const storageGatewayService: AwsServiceDefinition = {
  service: "com.amazonaws.storagegateway#StorageGateway_20130630",
  version: "2013-06-30",
  protocol: "awsJson1_1",
  signingName: "storagegateway",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://storagegateway.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://storagegateway.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://storagegateway.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://storagegateway.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://storagegateway.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://storagegateway.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://storagegateway-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://storagegateway-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://storagegateway-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://storagegateway-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://storagegateway-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://storagegateway-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://storagegateway.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://storagegateway.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://storagegateway.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://storagegateway.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://storagegateway.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://storagegateway.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://storagegateway-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://storagegateway-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://storagegateway-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://storagegateway-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://storagegateway-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://storagegateway-fips.{region}.api.amazonwebservices.eu",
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

const storageGatewayErrorInvalidGatewayRequestException = {
  name: "InvalidGatewayRequestException",
  retryable: null,
  schema: Schemas.InvalidGatewayRequestException,
};

const storageGatewayErrorInternalServerError = {
  name: "InternalServerError",
  retryable: null,
  schema: Schemas.InternalServerError,
};

const storageGatewayErrorServiceUnavailableError = {
  name: "ServiceUnavailableError",
  retryable: null,
  schema: Schemas.ServiceUnavailableError,
};

const activateGatewayOperation = () =>
  ({
    name: "ActivateGateway",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.ActivateGateway",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ActivateGatewayInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ActivateGatewayInput,
    output: Schemas.ActivateGatewayOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const addCacheOperation = () =>
  ({
    name: "AddCache",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.AddCache",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.AddCacheInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AddCacheInput,
    output: Schemas.AddCacheOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const addTagsToResourceOperation = () =>
  ({
    name: "AddTagsToResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.AddTagsToResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.AddTagsToResourceInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AddTagsToResourceInput,
    output: Schemas.AddTagsToResourceOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const addUploadBufferOperation = () =>
  ({
    name: "AddUploadBuffer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.AddUploadBuffer",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.AddUploadBufferInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AddUploadBufferInput,
    output: Schemas.AddUploadBufferOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const addWorkingStorageOperation = () =>
  ({
    name: "AddWorkingStorage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.AddWorkingStorage",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.AddWorkingStorageInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AddWorkingStorageInput,
    output: Schemas.AddWorkingStorageOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const assignTapePoolOperation = () =>
  ({
    name: "AssignTapePool",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.AssignTapePool",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.AssignTapePoolInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AssignTapePoolInput,
    output: Schemas.AssignTapePoolOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const associateFileSystemOperation = () =>
  ({
    name: "AssociateFileSystem",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.AssociateFileSystem",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.AssociateFileSystemInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AssociateFileSystemInput,
    output: Schemas.AssociateFileSystemOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const attachVolumeOperation = () =>
  ({
    name: "AttachVolume",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.AttachVolume",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.AttachVolumeInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AttachVolumeInput,
    output: Schemas.AttachVolumeOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const cancelArchivalOperation = () =>
  ({
    name: "CancelArchival",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.CancelArchival",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CancelArchivalInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CancelArchivalInput,
    output: Schemas.CancelArchivalOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const cancelCacheReportOperation = () =>
  ({
    name: "CancelCacheReport",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.CancelCacheReport",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CancelCacheReportInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CancelCacheReportInput,
    output: Schemas.CancelCacheReportOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const cancelRetrievalOperation = () =>
  ({
    name: "CancelRetrieval",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.CancelRetrieval",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CancelRetrievalInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CancelRetrievalInput,
    output: Schemas.CancelRetrievalOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const createCachediSCSIVolumeOperation = () =>
  ({
    name: "CreateCachediSCSIVolume",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.CreateCachediSCSIVolume",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateCachediSCSIVolumeInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateCachediSCSIVolumeInput,
    output: Schemas.CreateCachediSCSIVolumeOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const createNFSFileShareOperation = () =>
  ({
    name: "CreateNFSFileShare",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.CreateNFSFileShare",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateNFSFileShareInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateNFSFileShareInput,
    output: Schemas.CreateNFSFileShareOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const createSMBFileShareOperation = () =>
  ({
    name: "CreateSMBFileShare",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.CreateSMBFileShare",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateSMBFileShareInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateSMBFileShareInput,
    output: Schemas.CreateSMBFileShareOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const createSnapshotOperation = () =>
  ({
    name: "CreateSnapshot",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.CreateSnapshot",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateSnapshotInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateSnapshotInput,
    output: Schemas.CreateSnapshotOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
      storageGatewayErrorServiceUnavailableError,
    ],
  }) as const;

const createSnapshotFromVolumeRecoveryPointOperation = () =>
  ({
    name: "CreateSnapshotFromVolumeRecoveryPoint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "StorageGateway_20130630.CreateSnapshotFromVolumeRecoveryPoint",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateSnapshotFromVolumeRecoveryPointInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateSnapshotFromVolumeRecoveryPointInput,
    output: Schemas.CreateSnapshotFromVolumeRecoveryPointOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
      storageGatewayErrorServiceUnavailableError,
    ],
  }) as const;

const createStorediSCSIVolumeOperation = () =>
  ({
    name: "CreateStorediSCSIVolume",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.CreateStorediSCSIVolume",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateStorediSCSIVolumeInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateStorediSCSIVolumeInput,
    output: Schemas.CreateStorediSCSIVolumeOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const createTapePoolOperation = () =>
  ({
    name: "CreateTapePool",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.CreateTapePool",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateTapePoolInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateTapePoolInput,
    output: Schemas.CreateTapePoolOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const createTapeWithBarcodeOperation = () =>
  ({
    name: "CreateTapeWithBarcode",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.CreateTapeWithBarcode",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateTapeWithBarcodeInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateTapeWithBarcodeInput,
    output: Schemas.CreateTapeWithBarcodeOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const createTapesOperation = () =>
  ({
    name: "CreateTapes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.CreateTapes",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateTapesInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateTapesInput,
    output: Schemas.CreateTapesOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const deleteAutomaticTapeCreationPolicyOperation = () =>
  ({
    name: "DeleteAutomaticTapeCreationPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "StorageGateway_20130630.DeleteAutomaticTapeCreationPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteAutomaticTapeCreationPolicyInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteAutomaticTapeCreationPolicyInput,
    output: Schemas.DeleteAutomaticTapeCreationPolicyOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const deleteBandwidthRateLimitOperation = () =>
  ({
    name: "DeleteBandwidthRateLimit",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.DeleteBandwidthRateLimit",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteBandwidthRateLimitInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteBandwidthRateLimitInput,
    output: Schemas.DeleteBandwidthRateLimitOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const deleteCacheReportOperation = () =>
  ({
    name: "DeleteCacheReport",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.DeleteCacheReport",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteCacheReportInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteCacheReportInput,
    output: Schemas.DeleteCacheReportOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const deleteChapCredentialsOperation = () =>
  ({
    name: "DeleteChapCredentials",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.DeleteChapCredentials",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteChapCredentialsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteChapCredentialsInput,
    output: Schemas.DeleteChapCredentialsOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const deleteFileShareOperation = () =>
  ({
    name: "DeleteFileShare",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.DeleteFileShare",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteFileShareInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteFileShareInput,
    output: Schemas.DeleteFileShareOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const deleteGatewayOperation = () =>
  ({
    name: "DeleteGateway",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.DeleteGateway",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteGatewayInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteGatewayInput,
    output: Schemas.DeleteGatewayOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const deleteSnapshotScheduleOperation = () =>
  ({
    name: "DeleteSnapshotSchedule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.DeleteSnapshotSchedule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteSnapshotScheduleInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteSnapshotScheduleInput,
    output: Schemas.DeleteSnapshotScheduleOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const deleteTapeOperation = () =>
  ({
    name: "DeleteTape",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.DeleteTape",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteTapeInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteTapeInput,
    output: Schemas.DeleteTapeOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const deleteTapeArchiveOperation = () =>
  ({
    name: "DeleteTapeArchive",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.DeleteTapeArchive",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteTapeArchiveInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteTapeArchiveInput,
    output: Schemas.DeleteTapeArchiveOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const deleteTapePoolOperation = () =>
  ({
    name: "DeleteTapePool",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.DeleteTapePool",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteTapePoolInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteTapePoolInput,
    output: Schemas.DeleteTapePoolOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const deleteVolumeOperation = () =>
  ({
    name: "DeleteVolume",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.DeleteVolume",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteVolumeInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteVolumeInput,
    output: Schemas.DeleteVolumeOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const describeAvailabilityMonitorTestOperation = () =>
  ({
    name: "DescribeAvailabilityMonitorTest",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.DescribeAvailabilityMonitorTest",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeAvailabilityMonitorTestInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeAvailabilityMonitorTestInput,
    output: Schemas.DescribeAvailabilityMonitorTestOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const describeBandwidthRateLimitOperation = () =>
  ({
    name: "DescribeBandwidthRateLimit",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.DescribeBandwidthRateLimit",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeBandwidthRateLimitInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeBandwidthRateLimitInput,
    output: Schemas.DescribeBandwidthRateLimitOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const describeBandwidthRateLimitScheduleOperation = () =>
  ({
    name: "DescribeBandwidthRateLimitSchedule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "StorageGateway_20130630.DescribeBandwidthRateLimitSchedule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeBandwidthRateLimitScheduleInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeBandwidthRateLimitScheduleInput,
    output: Schemas.DescribeBandwidthRateLimitScheduleOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const describeCacheOperation = () =>
  ({
    name: "DescribeCache",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.DescribeCache",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeCacheInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeCacheInput,
    output: Schemas.DescribeCacheOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const describeCacheReportOperation = () =>
  ({
    name: "DescribeCacheReport",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.DescribeCacheReport",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeCacheReportInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeCacheReportInput,
    output: Schemas.DescribeCacheReportOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const describeCachediSCSIVolumesOperation = () =>
  ({
    name: "DescribeCachediSCSIVolumes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.DescribeCachediSCSIVolumes",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeCachediSCSIVolumesInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeCachediSCSIVolumesInput,
    output: Schemas.DescribeCachediSCSIVolumesOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const describeChapCredentialsOperation = () =>
  ({
    name: "DescribeChapCredentials",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.DescribeChapCredentials",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeChapCredentialsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeChapCredentialsInput,
    output: Schemas.DescribeChapCredentialsOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const describeFileSystemAssociationsOperation = () =>
  ({
    name: "DescribeFileSystemAssociations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.DescribeFileSystemAssociations",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeFileSystemAssociationsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeFileSystemAssociationsInput,
    output: Schemas.DescribeFileSystemAssociationsOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const describeGatewayInformationOperation = () =>
  ({
    name: "DescribeGatewayInformation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.DescribeGatewayInformation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeGatewayInformationInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeGatewayInformationInput,
    output: Schemas.DescribeGatewayInformationOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const describeMaintenanceStartTimeOperation = () =>
  ({
    name: "DescribeMaintenanceStartTime",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.DescribeMaintenanceStartTime",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeMaintenanceStartTimeInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeMaintenanceStartTimeInput,
    output: Schemas.DescribeMaintenanceStartTimeOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const describeNFSFileSharesOperation = () =>
  ({
    name: "DescribeNFSFileShares",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.DescribeNFSFileShares",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeNFSFileSharesInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeNFSFileSharesInput,
    output: Schemas.DescribeNFSFileSharesOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const describeSMBFileSharesOperation = () =>
  ({
    name: "DescribeSMBFileShares",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.DescribeSMBFileShares",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeSMBFileSharesInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeSMBFileSharesInput,
    output: Schemas.DescribeSMBFileSharesOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const describeSMBSettingsOperation = () =>
  ({
    name: "DescribeSMBSettings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.DescribeSMBSettings",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeSMBSettingsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeSMBSettingsInput,
    output: Schemas.DescribeSMBSettingsOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const describeSnapshotScheduleOperation = () =>
  ({
    name: "DescribeSnapshotSchedule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.DescribeSnapshotSchedule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeSnapshotScheduleInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeSnapshotScheduleInput,
    output: Schemas.DescribeSnapshotScheduleOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const describeStorediSCSIVolumesOperation = () =>
  ({
    name: "DescribeStorediSCSIVolumes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.DescribeStorediSCSIVolumes",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeStorediSCSIVolumesInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeStorediSCSIVolumesInput,
    output: Schemas.DescribeStorediSCSIVolumesOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const describeTapeArchivesOperation = () =>
  ({
    name: "DescribeTapeArchives",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.DescribeTapeArchives",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: Schemas.DescribeTapeArchivesInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeTapeArchivesInput,
    output: Schemas.DescribeTapeArchivesOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const describeTapeRecoveryPointsOperation = () =>
  ({
    name: "DescribeTapeRecoveryPoints",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.DescribeTapeRecoveryPoints",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: Schemas.DescribeTapeRecoveryPointsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeTapeRecoveryPointsInput,
    output: Schemas.DescribeTapeRecoveryPointsOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const describeTapesOperation = () =>
  ({
    name: "DescribeTapes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.DescribeTapes",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: Schemas.DescribeTapesInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeTapesInput,
    output: Schemas.DescribeTapesOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const describeUploadBufferOperation = () =>
  ({
    name: "DescribeUploadBuffer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.DescribeUploadBuffer",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeUploadBufferInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeUploadBufferInput,
    output: Schemas.DescribeUploadBufferOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const describeVTLDevicesOperation = () =>
  ({
    name: "DescribeVTLDevices",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.DescribeVTLDevices",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: Schemas.DescribeVTLDevicesInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeVTLDevicesInput,
    output: Schemas.DescribeVTLDevicesOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const describeWorkingStorageOperation = () =>
  ({
    name: "DescribeWorkingStorage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.DescribeWorkingStorage",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeWorkingStorageInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeWorkingStorageInput,
    output: Schemas.DescribeWorkingStorageOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const detachVolumeOperation = () =>
  ({
    name: "DetachVolume",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.DetachVolume",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DetachVolumeInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DetachVolumeInput,
    output: Schemas.DetachVolumeOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const disableGatewayOperation = () =>
  ({
    name: "DisableGateway",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.DisableGateway",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DisableGatewayInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DisableGatewayInput,
    output: Schemas.DisableGatewayOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const disassociateFileSystemOperation = () =>
  ({
    name: "DisassociateFileSystem",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.DisassociateFileSystem",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DisassociateFileSystemInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DisassociateFileSystemInput,
    output: Schemas.DisassociateFileSystemOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const evictFilesFailingUploadOperation = () =>
  ({
    name: "EvictFilesFailingUpload",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.EvictFilesFailingUpload",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.EvictFilesFailingUploadInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.EvictFilesFailingUploadInput,
    output: Schemas.EvictFilesFailingUploadOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const joinDomainOperation = () =>
  ({
    name: "JoinDomain",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.JoinDomain",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.JoinDomainInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.JoinDomainInput,
    output: Schemas.JoinDomainOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const listAutomaticTapeCreationPoliciesOperation = () =>
  ({
    name: "ListAutomaticTapeCreationPolicies",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "StorageGateway_20130630.ListAutomaticTapeCreationPolicies",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ListAutomaticTapeCreationPoliciesInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListAutomaticTapeCreationPoliciesInput,
    output: Schemas.ListAutomaticTapeCreationPoliciesOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const listCacheReportsOperation = () =>
  ({
    name: "ListCacheReports",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.ListCacheReports",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: Schemas.ListCacheReportsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListCacheReportsInput,
    output: Schemas.ListCacheReportsOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const listFileSharesOperation = () =>
  ({
    name: "ListFileShares",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.ListFileShares",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    requestFields: {
      payload: Schemas.ListFileSharesInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListFileSharesInput,
    output: Schemas.ListFileSharesOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const listFileSystemAssociationsOperation = () =>
  ({
    name: "ListFileSystemAssociations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.ListFileSystemAssociations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    requestFields: {
      payload: Schemas.ListFileSystemAssociationsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListFileSystemAssociationsInput,
    output: Schemas.ListFileSystemAssociationsOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const listGatewaysOperation = () =>
  ({
    name: "ListGateways",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.ListGateways",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: Schemas.ListGatewaysInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListGatewaysInput,
    output: Schemas.ListGatewaysOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const listLocalDisksOperation = () =>
  ({
    name: "ListLocalDisks",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.ListLocalDisks",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ListLocalDisksInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListLocalDisksInput,
    output: Schemas.ListLocalDisksOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.ListTagsForResource",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: Schemas.ListTagsForResourceInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListTagsForResourceInput,
    output: Schemas.ListTagsForResourceOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const listTapePoolsOperation = () =>
  ({
    name: "ListTapePools",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.ListTapePools",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: Schemas.ListTapePoolsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListTapePoolsInput,
    output: Schemas.ListTapePoolsOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const listTapesOperation = () =>
  ({
    name: "ListTapes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.ListTapes",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: Schemas.ListTapesInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListTapesInput,
    output: Schemas.ListTapesOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const listVolumeInitiatorsOperation = () =>
  ({
    name: "ListVolumeInitiators",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.ListVolumeInitiators",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ListVolumeInitiatorsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListVolumeInitiatorsInput,
    output: Schemas.ListVolumeInitiatorsOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const listVolumeRecoveryPointsOperation = () =>
  ({
    name: "ListVolumeRecoveryPoints",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.ListVolumeRecoveryPoints",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ListVolumeRecoveryPointsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListVolumeRecoveryPointsInput,
    output: Schemas.ListVolumeRecoveryPointsOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const listVolumesOperation = () =>
  ({
    name: "ListVolumes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.ListVolumes",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: Schemas.ListVolumesInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListVolumesInput,
    output: Schemas.ListVolumesOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const notifyWhenUploadedOperation = () =>
  ({
    name: "NotifyWhenUploaded",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.NotifyWhenUploaded",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.NotifyWhenUploadedInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.NotifyWhenUploadedInput,
    output: Schemas.NotifyWhenUploadedOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const refreshCacheOperation = () =>
  ({
    name: "RefreshCache",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.RefreshCache",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.RefreshCacheInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.RefreshCacheInput,
    output: Schemas.RefreshCacheOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const removeTagsFromResourceOperation = () =>
  ({
    name: "RemoveTagsFromResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.RemoveTagsFromResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.RemoveTagsFromResourceInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.RemoveTagsFromResourceInput,
    output: Schemas.RemoveTagsFromResourceOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const resetCacheOperation = () =>
  ({
    name: "ResetCache",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.ResetCache",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ResetCacheInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ResetCacheInput,
    output: Schemas.ResetCacheOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const retrieveTapeArchiveOperation = () =>
  ({
    name: "RetrieveTapeArchive",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.RetrieveTapeArchive",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.RetrieveTapeArchiveInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.RetrieveTapeArchiveInput,
    output: Schemas.RetrieveTapeArchiveOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const retrieveTapeRecoveryPointOperation = () =>
  ({
    name: "RetrieveTapeRecoveryPoint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.RetrieveTapeRecoveryPoint",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.RetrieveTapeRecoveryPointInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.RetrieveTapeRecoveryPointInput,
    output: Schemas.RetrieveTapeRecoveryPointOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const setLocalConsolePasswordOperation = () =>
  ({
    name: "SetLocalConsolePassword",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.SetLocalConsolePassword",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.SetLocalConsolePasswordInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.SetLocalConsolePasswordInput,
    output: Schemas.SetLocalConsolePasswordOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const setSMBGuestPasswordOperation = () =>
  ({
    name: "SetSMBGuestPassword",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.SetSMBGuestPassword",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.SetSMBGuestPasswordInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.SetSMBGuestPasswordInput,
    output: Schemas.SetSMBGuestPasswordOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const shutdownGatewayOperation = () =>
  ({
    name: "ShutdownGateway",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.ShutdownGateway",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ShutdownGatewayInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ShutdownGatewayInput,
    output: Schemas.ShutdownGatewayOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const startAvailabilityMonitorTestOperation = () =>
  ({
    name: "StartAvailabilityMonitorTest",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.StartAvailabilityMonitorTest",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.StartAvailabilityMonitorTestInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.StartAvailabilityMonitorTestInput,
    output: Schemas.StartAvailabilityMonitorTestOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const startCacheReportOperation = () =>
  ({
    name: "StartCacheReport",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.StartCacheReport",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.StartCacheReportInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.StartCacheReportInput,
    output: Schemas.StartCacheReportOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const startGatewayOperation = () =>
  ({
    name: "StartGateway",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.StartGateway",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.StartGatewayInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.StartGatewayInput,
    output: Schemas.StartGatewayOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const updateAutomaticTapeCreationPolicyOperation = () =>
  ({
    name: "UpdateAutomaticTapeCreationPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "StorageGateway_20130630.UpdateAutomaticTapeCreationPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateAutomaticTapeCreationPolicyInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateAutomaticTapeCreationPolicyInput,
    output: Schemas.UpdateAutomaticTapeCreationPolicyOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const updateBandwidthRateLimitOperation = () =>
  ({
    name: "UpdateBandwidthRateLimit",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.UpdateBandwidthRateLimit",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateBandwidthRateLimitInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateBandwidthRateLimitInput,
    output: Schemas.UpdateBandwidthRateLimitOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const updateBandwidthRateLimitScheduleOperation = () =>
  ({
    name: "UpdateBandwidthRateLimitSchedule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "StorageGateway_20130630.UpdateBandwidthRateLimitSchedule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateBandwidthRateLimitScheduleInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateBandwidthRateLimitScheduleInput,
    output: Schemas.UpdateBandwidthRateLimitScheduleOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const updateChapCredentialsOperation = () =>
  ({
    name: "UpdateChapCredentials",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.UpdateChapCredentials",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateChapCredentialsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateChapCredentialsInput,
    output: Schemas.UpdateChapCredentialsOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const updateFileSystemAssociationOperation = () =>
  ({
    name: "UpdateFileSystemAssociation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.UpdateFileSystemAssociation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateFileSystemAssociationInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateFileSystemAssociationInput,
    output: Schemas.UpdateFileSystemAssociationOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const updateGatewayInformationOperation = () =>
  ({
    name: "UpdateGatewayInformation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.UpdateGatewayInformation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateGatewayInformationInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateGatewayInformationInput,
    output: Schemas.UpdateGatewayInformationOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const updateGatewaySoftwareNowOperation = () =>
  ({
    name: "UpdateGatewaySoftwareNow",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.UpdateGatewaySoftwareNow",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateGatewaySoftwareNowInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateGatewaySoftwareNowInput,
    output: Schemas.UpdateGatewaySoftwareNowOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const updateMaintenanceStartTimeOperation = () =>
  ({
    name: "UpdateMaintenanceStartTime",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.UpdateMaintenanceStartTime",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateMaintenanceStartTimeInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateMaintenanceStartTimeInput,
    output: Schemas.UpdateMaintenanceStartTimeOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const updateNFSFileShareOperation = () =>
  ({
    name: "UpdateNFSFileShare",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.UpdateNFSFileShare",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateNFSFileShareInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateNFSFileShareInput,
    output: Schemas.UpdateNFSFileShareOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const updateSMBFileShareOperation = () =>
  ({
    name: "UpdateSMBFileShare",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.UpdateSMBFileShare",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateSMBFileShareInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateSMBFileShareInput,
    output: Schemas.UpdateSMBFileShareOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const updateSMBFileShareVisibilityOperation = () =>
  ({
    name: "UpdateSMBFileShareVisibility",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.UpdateSMBFileShareVisibility",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateSMBFileShareVisibilityInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateSMBFileShareVisibilityInput,
    output: Schemas.UpdateSMBFileShareVisibilityOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const updateSMBLocalGroupsOperation = () =>
  ({
    name: "UpdateSMBLocalGroups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.UpdateSMBLocalGroups",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateSMBLocalGroupsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateSMBLocalGroupsInput,
    output: Schemas.UpdateSMBLocalGroupsOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const updateSMBSecurityStrategyOperation = () =>
  ({
    name: "UpdateSMBSecurityStrategy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.UpdateSMBSecurityStrategy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateSMBSecurityStrategyInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateSMBSecurityStrategyInput,
    output: Schemas.UpdateSMBSecurityStrategyOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const updateSnapshotScheduleOperation = () =>
  ({
    name: "UpdateSnapshotSchedule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.UpdateSnapshotSchedule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateSnapshotScheduleInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateSnapshotScheduleInput,
    output: Schemas.UpdateSnapshotScheduleOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

const updateVTLDeviceTypeOperation = () =>
  ({
    name: "UpdateVTLDeviceType",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StorageGateway_20130630.UpdateVTLDeviceType",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateVTLDeviceTypeInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateVTLDeviceTypeInput,
    output: Schemas.UpdateVTLDeviceTypeOutput,
    errors: [
      storageGatewayErrorInvalidGatewayRequestException,
      storageGatewayErrorInternalServerError,
    ],
  }) as const;

/** Activates the gateway you previously deployed on your host. In the activation process, you specify information such as the Amazon Web Services Region that you want to use for storing snapshots or tapes, the time zone for scheduled snapshots the gateway snapshot schedule window, an activation key, and a name for your gateway. The activation process also associates your gateway with your account. For more information, see UpdateGatewayInformation. */
export const makeActivateGateway = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(activateGatewayOperation()),
  );

/** Configures one or more gateway local disks as cache for a gateway. This operation is only supported in the cached volume, tape, and file gateway type (see How Storage Gateway works (architecture). */
export const makeAddCache = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(addCacheOperation()),
  );

/** Adds one or more tags to the specified resource. You use tags to add metadata to resources, which you can use to categorize these resources. For example, you can categorize resources by purpose, owner, environment, or team. Each tag consists of a key and a value, which you define. You can add tags to the following Storage Gateway resources: */
export const makeAddTagsToResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(addTagsToResourceOperation()),
  );

/** Configures one or more gateway local disks as upload buffer for a specified gateway. This operation is supported for the stored volume, cached volume, and tape gateway types. */
export const makeAddUploadBuffer = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(addUploadBufferOperation()),
  );

/** Configures one or more gateway local disks as working storage for a gateway. This operation is only supported in the stored volume gateway type. This operation is deprecated in cached volume API version 20120630. Use AddUploadBuffer instead. */
export const makeAddWorkingStorage = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(addWorkingStorageOperation()),
  );

/** Assigns a tape to a tape pool for archiving. The tape assigned to a pool is archived in the S3 storage class that is associated with the pool. When you use your backup application to eject the tape, the tape is archived directly into the S3 storage class (S3 Glacier or S3 Glacier Deep Archive) that corresponds to the pool. */
export const makeAssignTapePool = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(assignTapePoolOperation()),
  );

/** Associate an Amazon FSx file system with the FSx File Gateway. After the association process is complete, the file shares on the Amazon FSx file system are available for access through the gateway. This operation only supports the FSx File Gateway type. */
export const makeAssociateFileSystem = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(associateFileSystemOperation()),
  );

/** Connects a volume to an iSCSI connection and then attaches the volume to the specified gateway. Detaching and attaching a volume enables you to recover your data from one gateway to a different gateway without creating a snapshot. It also makes it easier to move your volumes from an on-premises gateway to a gateway hosted on an Amazon EC2 instance. */
export const makeAttachVolume = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(attachVolumeOperation()),
  );

/** Cancels archiving of a virtual tape to the virtual tape shelf (VTS) after the archiving process is initiated. This operation is only supported in the tape gateway type. */
export const makeCancelArchival = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(cancelArchivalOperation()),
  );

/** Cancels generation of a specified cache report. You can use this operation to manually cancel an IN-PROGRESS report for any reason. This action changes the report status from IN-PROGRESS to CANCELLED. You can only cancel in-progress reports. If the the report you attempt to cancel is in FAILED, ERROR, or COMPLETED state, the cancel operation returns an error. */
export const makeCancelCacheReport = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(cancelCacheReportOperation()),
  );

/** Cancels retrieval of a virtual tape from the virtual tape shelf (VTS) to a gateway after the retrieval process is initiated. The virtual tape is returned to the VTS. This operation is only supported in the tape gateway type. */
export const makeCancelRetrieval = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(cancelRetrievalOperation()),
  );

/** Creates a cached volume on a specified cached volume gateway. This operation is only supported in the cached volume gateway type. */
export const makeCreateCachediSCSIVolume = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(
      createCachediSCSIVolumeOperation(),
    ),
  );

/** Creates a Network File System (NFS) file share on an existing S3 File Gateway. In Storage Gateway, a file share is a file system mount point backed by Amazon S3 cloud storage. Storage Gateway exposes file shares using an NFS interface. This operation is only supported for S3 File Gateways. */
export const makeCreateNFSFileShare = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(createNFSFileShareOperation()),
  );

/** Creates a Server Message Block (SMB) file share on an existing S3 File Gateway. In Storage Gateway, a file share is a file system mount point backed by Amazon S3 cloud storage. Storage Gateway exposes file shares using an SMB interface. This operation is only supported for S3 File Gateways. */
export const makeCreateSMBFileShare = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(createSMBFileShareOperation()),
  );

/** Initiates a snapshot of a volume. */
export const makeCreateSnapshot = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(createSnapshotOperation()),
  );

/** Initiates a snapshot of a gateway from a volume recovery point. This operation is only supported in the cached volume gateway type. */
export const makeCreateSnapshotFromVolumeRecoveryPoint = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(
      createSnapshotFromVolumeRecoveryPointOperation(),
    ),
  );

/** Creates a volume on a specified gateway. This operation is only supported in the stored volume gateway type. */
export const makeCreateStorediSCSIVolume = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(
      createStorediSCSIVolumeOperation(),
    ),
  );

/** Creates a new custom tape pool. You can use custom tape pool to enable tape retention lock on tapes that are archived in the custom pool. */
export const makeCreateTapePool = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(createTapePoolOperation()),
  );

/** Creates a virtual tape by using your own barcode. You write data to the virtual tape and then archive the tape. A barcode is unique and cannot be reused if it has already been used on a tape. This applies to barcodes used on deleted tapes. This operation is only supported in the tape gateway type. */
export const makeCreateTapeWithBarcode = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(createTapeWithBarcodeOperation()),
  );

/** Creates one or more virtual tapes. You write data to the virtual tapes and then archive the tapes. This operation is only supported in the tape gateway type. */
export const makeCreateTapes = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(createTapesOperation()),
  );

/** Deletes the automatic tape creation policy of a gateway. If you delete this policy, new virtual tapes must be created manually. Use the Amazon Resource Name (ARN) of the gateway in your request to remove the policy. */
export const makeDeleteAutomaticTapeCreationPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(
      deleteAutomaticTapeCreationPolicyOperation(),
    ),
  );

/** Deletes the bandwidth rate limits of a gateway. You can delete either the upload and download bandwidth rate limit, or you can delete both. If you delete only one of the limits, the other limit remains unchanged. To specify which gateway to work with, use the Amazon Resource Name (ARN) of the gateway in your request. This operation is supported only for the stored volume, cached volume, and tape gateway types. */
export const makeDeleteBandwidthRateLimit = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(
      deleteBandwidthRateLimitOperation(),
    ),
  );

/** Deletes the specified cache report and any associated tags from the Storage Gateway database. You can only delete completed reports. If the status of the report you attempt to delete still IN-PROGRESS, the delete operation returns an error. You can use CancelCacheReport to cancel an IN-PROGRESS report. */
export const makeDeleteCacheReport = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(deleteCacheReportOperation()),
  );

/** Deletes Challenge-Handshake Authentication Protocol (CHAP) credentials for a specified iSCSI target and initiator pair. This operation is supported in volume and tape gateway types. */
export const makeDeleteChapCredentials = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(deleteChapCredentialsOperation()),
  );

/** Deletes a file share from an S3 File Gateway. This operation is only supported for S3 File Gateways. */
export const makeDeleteFileShare = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(deleteFileShareOperation()),
  );

/** Deletes a gateway. To specify which gateway to delete, use the Amazon Resource Name (ARN) of the gateway in your request. The operation deletes the gateway; however, it does not delete the gateway virtual machine (VM) from your host computer. */
export const makeDeleteGateway = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(deleteGatewayOperation()),
  );

/** Deletes a snapshot of a volume. */
export const makeDeleteSnapshotSchedule = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(deleteSnapshotScheduleOperation()),
  );

/** Deletes the specified virtual tape. This operation is only supported in the tape gateway type. */
export const makeDeleteTape = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(deleteTapeOperation()),
  );

/** Deletes the specified virtual tape from the virtual tape shelf (VTS). This operation is only supported in the tape gateway type. */
export const makeDeleteTapeArchive = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(deleteTapeArchiveOperation()),
  );

/** Delete a custom tape pool. A custom tape pool can only be deleted if there are no tapes in the pool and if there are no automatic tape creation policies that reference the custom tape pool. */
export const makeDeleteTapePool = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(deleteTapePoolOperation()),
  );

/** Deletes the specified storage volume that you previously created using the CreateCachediSCSIVolume or CreateStorediSCSIVolume API. This operation is only supported in the cached volume and stored volume types. For stored volume gateways, the local disk that was configured as the storage volume is not deleted. You can reuse the local disk to create another storage volume. */
export const makeDeleteVolume = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(deleteVolumeOperation()),
  );

/** Returns information about the most recent high availability monitoring test that was performed on the host in a cluster. If a test isn't performed, the status and start time in the response would be null. */
export const makeDescribeAvailabilityMonitorTest = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(
      describeAvailabilityMonitorTestOperation(),
    ),
  );

/** Returns the bandwidth rate limits of a gateway. By default, these limits are not set, which means no bandwidth rate limiting is in effect. This operation is supported only for the stored volume, cached volume, and tape gateway types. To describe bandwidth rate limits for S3 file gateways, use DescribeBandwidthRateLimitSchedule. */
export const makeDescribeBandwidthRateLimit = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(
      describeBandwidthRateLimitOperation(),
    ),
  );

/** Returns information about the bandwidth rate limit schedule of a gateway. By default, gateways do not have bandwidth rate limit schedules, which means no bandwidth rate limiting is in effect. This operation is supported only for volume, tape and S3 file gateways. FSx file gateways do not support bandwidth rate limits. */
export const makeDescribeBandwidthRateLimitSchedule = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(
      describeBandwidthRateLimitScheduleOperation(),
    ),
  );

/** Returns information about the cache of a gateway. This operation is only supported in the cached volume, tape, and file gateway types. */
export const makeDescribeCache = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(describeCacheOperation()),
  );

/** Returns information about the specified cache report, including completion status and generation progress. */
export const makeDescribeCacheReport = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(describeCacheReportOperation()),
  );

/** Returns a description of the gateway volumes specified in the request. This operation is only supported in the cached volume gateway types. */
export const makeDescribeCachediSCSIVolumes = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(
      describeCachediSCSIVolumesOperation(),
    ),
  );

/** Returns an array of Challenge-Handshake Authentication Protocol (CHAP) credentials information for a specified iSCSI target, one for each target-initiator pair. This operation is supported in the volume and tape gateway types. */
export const makeDescribeChapCredentials = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(
      describeChapCredentialsOperation(),
    ),
  );

/** Gets the file system association information. This operation is only supported for FSx File Gateways. */
export const makeDescribeFileSystemAssociations = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(
      describeFileSystemAssociationsOperation(),
    ),
  );

/** Returns metadata about a gateway such as its name, network interfaces, time zone, status, and software version. To specify which gateway to describe, use the Amazon Resource Name (ARN) of the gateway in your request. */
export const makeDescribeGatewayInformation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(
      describeGatewayInformationOperation(),
    ),
  );

/** Returns your gateway's maintenance window schedule information, with values for monthly or weekly cadence, specific day and time to begin maintenance, and which types of updates to apply. Time values returned are for the gateway's time zone. */
export const makeDescribeMaintenanceStartTime = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(
      describeMaintenanceStartTimeOperation(),
    ),
  );

/** Gets a description for one or more Network File System (NFS) file shares from an S3 File Gateway. This operation is only supported for S3 File Gateways. */
export const makeDescribeNFSFileShares = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(describeNFSFileSharesOperation()),
  );

/** Gets a description for one or more Server Message Block (SMB) file shares from a S3 File Gateway. This operation is only supported for S3 File Gateways. */
export const makeDescribeSMBFileShares = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(describeSMBFileSharesOperation()),
  );

/** Gets a description of a Server Message Block (SMB) file share settings from a file gateway. This operation is only supported for file gateways. */
export const makeDescribeSMBSettings = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(describeSMBSettingsOperation()),
  );

/** Describes the snapshot schedule for the specified gateway volume. The snapshot schedule information includes intervals at which snapshots are automatically initiated on the volume. This operation is only supported in the cached volume and stored volume types. */
export const makeDescribeSnapshotSchedule = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(
      describeSnapshotScheduleOperation(),
    ),
  );

/** Returns the description of the gateway volumes specified in the request. The list of gateway volumes in the request must be from one gateway. In the response, Storage Gateway returns volume information sorted by volume ARNs. This operation is only supported in stored volume gateway type. */
export const makeDescribeStorediSCSIVolumes = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(
      describeStorediSCSIVolumesOperation(),
    ),
  );

/** Returns a description of specified virtual tapes in the virtual tape shelf (VTS). This operation is only supported in the tape gateway type. This call returns one page. Use describeTapeArchivesPages to read subsequent pages. */
export const makeDescribeTapeArchives = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(describeTapeArchivesOperation()),
  );

/** Returns a list of virtual tape recovery points that are available for the specified tape gateway. This call returns one page. Use describeTapeRecoveryPointsPages to read subsequent pages. */
export const makeDescribeTapeRecoveryPoints = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(
      describeTapeRecoveryPointsOperation(),
    ),
  );

/** Returns a description of virtual tapes that correspond to the specified Amazon Resource Names (ARNs). If TapeARN is not specified, returns a description of the virtual tapes associated with the specified gateway. This operation is only supported for the tape gateway type. This call returns one page. Use describeTapesPages to read subsequent pages. */
export const makeDescribeTapes = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(describeTapesOperation()),
  );

/** Returns information about the upload buffer of a gateway. This operation is supported for the stored volume, cached volume, and tape gateway types. */
export const makeDescribeUploadBuffer = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(describeUploadBufferOperation()),
  );

/** Returns a description of virtual tape library (VTL) devices for the specified tape gateway. In the response, Storage Gateway returns VTL device information. This call returns one page. Use describeVTLDevicesPages to read subsequent pages. */
export const makeDescribeVTLDevices = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(describeVTLDevicesOperation()),
  );

/** Returns information about the working storage of a gateway. This operation is only supported in the stored volumes gateway type. This operation is deprecated in cached volumes API version (20120630). Use DescribeUploadBuffer instead. */
export const makeDescribeWorkingStorage = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(describeWorkingStorageOperation()),
  );

/** Disconnects a volume from an iSCSI connection and then detaches the volume from the specified gateway. Detaching and attaching a volume enables you to recover your data from one gateway to a different gateway without creating a snapshot. It also makes it easier to move your volumes from an on-premises gateway to a gateway hosted on an Amazon EC2 instance. This operation is only supported in the volume gateway type. */
export const makeDetachVolume = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(detachVolumeOperation()),
  );

/** Disables a tape gateway when the gateway is no longer functioning. For example, if your gateway VM is damaged, you can disable the gateway so you can recover virtual tapes. */
export const makeDisableGateway = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(disableGatewayOperation()),
  );

/** Disassociates an Amazon FSx file system from the specified gateway. After the disassociation process finishes, the gateway can no longer access the Amazon FSx file system. This operation is only supported in the FSx File Gateway type. */
export const makeDisassociateFileSystem = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(disassociateFileSystemOperation()),
  );

/** Starts a process that cleans the specified file share's cache of file entries that are failing upload to Amazon S3. This API operation reports success if the request is received with valid arguments, and there are no other cache clean operations currently in-progress for the specified file share. After a successful request, the cache clean operation occurs asynchronously and reports progress using CloudWatch logs and notifications. */
export const makeEvictFilesFailingUpload = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(
      evictFilesFailingUploadOperation(),
    ),
  );

/** Adds a file gateway to an Active Directory domain. This operation is only supported for file gateways that support the SMB file protocol. */
export const makeJoinDomain = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(joinDomainOperation()),
  );

/** Lists the automatic tape creation policies for a gateway. If there are no automatic tape creation policies for the gateway, it returns an empty list. */
export const makeListAutomaticTapeCreationPolicies = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(
      listAutomaticTapeCreationPoliciesOperation(),
    ),
  );

/** Returns a list of existing cache reports for all file shares associated with your Amazon Web Services account. This list includes all information provided by the DescribeCacheReport action, such as report name, status, completion progress, start time, end time, filters, and tags. This call returns one page. Use listCacheReportsPages to read subsequent pages. */
export const makeListCacheReports = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(listCacheReportsOperation()),
  );

/** Gets a list of the file shares for a specific S3 File Gateway, or the list of file shares that belong to the calling Amazon Web Services account. This operation is only supported for S3 File Gateways. This call returns one page. Use listFileSharesPages to read subsequent pages. */
export const makeListFileShares = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(listFileSharesOperation()),
  );

/** Gets a list of FileSystemAssociationSummary objects. Each object contains a summary of a file system association. This operation is only supported for FSx File Gateways. This call returns one page. Use listFileSystemAssociationsPages to read subsequent pages. */
export const makeListFileSystemAssociations = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(
      listFileSystemAssociationsOperation(),
    ),
  );

/** Lists gateways owned by an Amazon Web Services account in an Amazon Web Services Region specified in the request. The returned list is ordered by gateway Amazon Resource Name (ARN). This call returns one page. Use listGatewaysPages to read subsequent pages. */
export const makeListGateways = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(listGatewaysOperation()),
  );

/** Returns a list of the gateway's local disks. To specify which gateway to describe, you use the Amazon Resource Name (ARN) of the gateway in the body of the request. */
export const makeListLocalDisks = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(listLocalDisksOperation()),
  );

/** Lists the tags that have been added to the specified resource. This operation is supported in storage gateways of all types. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
export const makeListTagsForResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(listTagsForResourceOperation()),
  );

/** Lists custom tape pools. You specify custom tape pools to list by specifying one or more custom tape pool Amazon Resource Names (ARNs). If you don't specify a custom tape pool ARN, the operation lists all custom tape pools. This call returns one page. Use listTapePoolsPages to read subsequent pages. */
export const makeListTapePools = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(listTapePoolsOperation()),
  );

/** Lists virtual tapes in your virtual tape library (VTL) and your virtual tape shelf (VTS). You specify the tapes to list by specifying one or more tape Amazon Resource Names (ARNs). If you don't specify a tape ARN, the operation lists all virtual tapes in both your VTL and VTS. This call returns one page. Use listTapesPages to read subsequent pages. */
export const makeListTapes = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(listTapesOperation()),
  );

/** Lists iSCSI initiators that are connected to a volume. You can use this operation to determine whether a volume is being used or not. This operation is only supported in the cached volume and stored volume gateway types. */
export const makeListVolumeInitiators = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(listVolumeInitiatorsOperation()),
  );

/** Lists the recovery points for a specified gateway. This operation is only supported in the cached volume gateway type. */
export const makeListVolumeRecoveryPoints = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(
      listVolumeRecoveryPointsOperation(),
    ),
  );

/** Lists the iSCSI stored volumes of a gateway. Results are sorted by volume ARN. The response includes only the volume ARNs. If you want additional volume information, use the DescribeStorediSCSIVolumes or the DescribeCachediSCSIVolumes API. This call returns one page. Use listVolumesPages to read subsequent pages. */
export const makeListVolumes = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(listVolumesOperation()),
  );

/** Sends you notification through Amazon EventBridge when all files written to your file share have been uploaded to Amazon S3. */
export const makeNotifyWhenUploaded = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(notifyWhenUploadedOperation()),
  );

/** Refreshes the cached inventory of objects for the specified file share. This operation finds objects in the Amazon S3 bucket that were added, removed, or replaced since the gateway last listed the bucket's contents and cached the results. This operation does not import files into the S3 File Gateway cache storage. It only updates the cached inventory to reflect changes in the inventory of the objects in the S3 bucket. This operation is only supported in the S3 File Gateway types. */
export const makeRefreshCache = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(refreshCacheOperation()),
  );

/** Removes one or more tags from the specified resource. This operation is supported in storage gateways of all types. */
export const makeRemoveTagsFromResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(removeTagsFromResourceOperation()),
  );

/** Resets all cache disks that have encountered an error and makes the disks available for reconfiguration as cache storage. If your cache disk encounters an error, the gateway prevents read and write operations on virtual tapes in the gateway. For example, an error can occur when a disk is corrupted or removed from the gateway. When a cache is reset, the gateway loses its cache storage. At this point, you can reconfigure the disks as cache disks. This operation is only supported in the cached volume and tape types. */
export const makeResetCache = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(resetCacheOperation()),
  );

/** Retrieves an archived virtual tape from the virtual tape shelf (VTS) to a tape gateway. Virtual tapes archived in the VTS are not associated with any gateway. However after a tape is retrieved, it is associated with a gateway, even though it is also listed in the VTS, that is, archive. This operation is only supported in the tape gateway type. */
export const makeRetrieveTapeArchive = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(retrieveTapeArchiveOperation()),
  );

/** Retrieves the recovery point for the specified virtual tape. This operation is only supported in the tape gateway type. */
export const makeRetrieveTapeRecoveryPoint = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(
      retrieveTapeRecoveryPointOperation(),
    ),
  );

/** Sets the password for your VM local console. When you log in to the local console for the first time, you log in to the VM with the default credentials. We recommend that you set a new password. You don't need to know the default password to set a new password. */
export const makeSetLocalConsolePassword = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(
      setLocalConsolePasswordOperation(),
    ),
  );

/** Sets the password for the guest user smbguest. The smbguest user is the user when the authentication method for the file share is set to GuestAccess. This operation only supported for S3 File Gateways */
export const makeSetSMBGuestPassword = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(setSMBGuestPasswordOperation()),
  );

/** Shuts down a Tape Gateway or Volume Gateway. To specify which gateway to shut down, use the Amazon Resource Name (ARN) of the gateway in the body of your request. */
export const makeShutdownGateway = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(shutdownGatewayOperation()),
  );

/** Start a test that verifies that the specified gateway is configured for High Availability monitoring in your host environment. This request only initiates the test and that a successful response only indicates that the test was started. It doesn't indicate that the test passed. For the status of the test, invoke the DescribeAvailabilityMonitorTest API. */
export const makeStartAvailabilityMonitorTest = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(
      startAvailabilityMonitorTestOperation(),
    ),
  );

/** Starts generating a report of the file metadata currently cached by an S3 File Gateway for a specific file share. You can use this report to identify and resolve issues if you have files failing upload from your gateway to Amazon S3. The report is a CSV file containing a list of files which match the set of filter parameters you specify in the request. */
export const makeStartCacheReport = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(startCacheReportOperation()),
  );

/** Starts a gateway that you previously shut down (see ShutdownGateway). After the gateway starts, you can then make other API calls, your applications can read from or write to the gateway's storage volumes and you will be able to take snapshot backups. */
export const makeStartGateway = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(startGatewayOperation()),
  );

/** Updates the automatic tape creation policy of a gateway. Use this to update the policy with a new set of automatic tape creation rules. This is only supported for tape gateways. */
export const makeUpdateAutomaticTapeCreationPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(
      updateAutomaticTapeCreationPolicyOperation(),
    ),
  );

/** Updates the bandwidth rate limits of a gateway. You can update both the upload and download bandwidth rate limit or specify only one of the two. If you don't set a bandwidth rate limit, the existing rate limit remains. This operation is supported only for the stored volume, cached volume, and tape gateway types. To update bandwidth rate limits for S3 file gateways, use UpdateBandwidthRateLimitSchedule. */
export const makeUpdateBandwidthRateLimit = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(
      updateBandwidthRateLimitOperation(),
    ),
  );

/** Updates the bandwidth rate limit schedule for a specified gateway. By default, gateways do not have bandwidth rate limit schedules, which means no bandwidth rate limiting is in effect. Use this to initiate or update a gateway's bandwidth rate limit schedule. This operation is supported for volume, tape, and S3 file gateways. S3 file gateways support bandwidth rate limits for upload only. FSx file gateways do not support bandwidth rate limits. */
export const makeUpdateBandwidthRateLimitSchedule = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(
      updateBandwidthRateLimitScheduleOperation(),
    ),
  );

/** Updates the Challenge-Handshake Authentication Protocol (CHAP) credentials for a specified iSCSI target. By default, a gateway does not have CHAP enabled; however, for added security, you might use it. This operation is supported in the volume and tape gateway types. */
export const makeUpdateChapCredentials = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(updateChapCredentialsOperation()),
  );

/** Updates a file system association. This operation is only supported in the FSx File Gateways. */
export const makeUpdateFileSystemAssociation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(
      updateFileSystemAssociationOperation(),
    ),
  );

/** Updates a gateway's metadata, which includes the gateway's name, time zone, and metadata cache size. To specify which gateway to update, use the Amazon Resource Name (ARN) of the gateway in your request. */
export const makeUpdateGatewayInformation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(
      updateGatewayInformationOperation(),
    ),
  );

/** Updates the gateway virtual machine (VM) software. The request immediately triggers the software update. */
export const makeUpdateGatewaySoftwareNow = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(
      updateGatewaySoftwareNowOperation(),
    ),
  );

/** Updates a gateway's maintenance window schedule, with settings for monthly or weekly cadence, specific day and time to begin maintenance, and which types of updates to apply. Time configuration uses the gateway's time zone. You can pass values for a complete maintenance schedule, or update policy, or both. Previous values will persist for whichever setting you choose not to modify. If an incomplete or invalid maintenance schedule is passed, the entire request will be rejected with an error and no changes will occur. */
export const makeUpdateMaintenanceStartTime = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(
      updateMaintenanceStartTimeOperation(),
    ),
  );

/** Updates a Network File System (NFS) file share. This operation is only supported in S3 File Gateways. */
export const makeUpdateNFSFileShare = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(updateNFSFileShareOperation()),
  );

/** Updates a Server Message Block (SMB) file share. This operation is only supported for S3 File Gateways. */
export const makeUpdateSMBFileShare = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(updateSMBFileShareOperation()),
  );

/** Controls whether the shares on an S3 File Gateway are visible in a net view or browse list. The operation is only supported for S3 File Gateways. */
export const makeUpdateSMBFileShareVisibility = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(
      updateSMBFileShareVisibilityOperation(),
    ),
  );

/** Updates the list of Active Directory users and groups that have special permissions for SMB file shares on the gateway. */
export const makeUpdateSMBLocalGroups = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(updateSMBLocalGroupsOperation()),
  );

/** Updates the SMB security strategy level for an Amazon S3 file gateway. This action is only supported for Amazon S3 file gateways. */
export const makeUpdateSMBSecurityStrategy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(
      updateSMBSecurityStrategyOperation(),
    ),
  );

/** Updates a snapshot schedule configured for a gateway volume. This operation is only supported in the cached volume and stored volume gateway types. */
export const makeUpdateSnapshotSchedule = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(updateSnapshotScheduleOperation()),
  );

/** Updates the type of medium changer in a tape gateway. When you activate a tape gateway, you select a medium changer type for the tape gateway. This operation enables you to select a different type of medium changer after a tape gateway is activated. This operation is only supported in the tape gateway type. */
export const makeUpdateVTLDeviceType = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(storageGatewayService)(updateVTLDeviceTypeOperation()),
  );

/** The makeStorageGatewayClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeStorageGatewayClient = /* @__PURE__ */ FxEffect.map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(storageGatewayService);
    const bindOperationPages = aws.bindOperationPages(storageGatewayService);
    const describeTapeArchivesOperationDefinition =
      describeTapeArchivesOperation();
    const describeTapeRecoveryPointsOperationDefinition =
      describeTapeRecoveryPointsOperation();
    const describeTapesOperationDefinition = describeTapesOperation();
    const describeVTLDevicesOperationDefinition = describeVTLDevicesOperation();
    const listCacheReportsOperationDefinition = listCacheReportsOperation();
    const listFileSharesOperationDefinition = listFileSharesOperation();
    const listFileSystemAssociationsOperationDefinition =
      listFileSystemAssociationsOperation();
    const listGatewaysOperationDefinition = listGatewaysOperation();
    const listTagsForResourceOperationDefinition =
      listTagsForResourceOperation();
    const listTapePoolsOperationDefinition = listTapePoolsOperation();
    const listTapesOperationDefinition = listTapesOperation();
    const listVolumesOperationDefinition = listVolumesOperation();
    return {
      /** Activates the gateway you previously deployed on your host. In the activation process, you specify information such as the Amazon Web Services Region that you want to use for storing snapshots or tapes, the time zone for scheduled snapshots the gateway snapshot schedule window, an activation key, and a name for your gateway. The activation process also associates your gateway with your account. For more information, see UpdateGatewayInformation. */
      activateGateway: bindOperation(activateGatewayOperation()),
      /** Configures one or more gateway local disks as cache for a gateway. This operation is only supported in the cached volume, tape, and file gateway type (see How Storage Gateway works (architecture). */
      addCache: bindOperation(addCacheOperation()),
      /** Adds one or more tags to the specified resource. You use tags to add metadata to resources, which you can use to categorize these resources. For example, you can categorize resources by purpose, owner, environment, or team. Each tag consists of a key and a value, which you define. You can add tags to the following Storage Gateway resources: */
      addTagsToResource: bindOperation(addTagsToResourceOperation()),
      /** Configures one or more gateway local disks as upload buffer for a specified gateway. This operation is supported for the stored volume, cached volume, and tape gateway types. */
      addUploadBuffer: bindOperation(addUploadBufferOperation()),
      /** Configures one or more gateway local disks as working storage for a gateway. This operation is only supported in the stored volume gateway type. This operation is deprecated in cached volume API version 20120630. Use AddUploadBuffer instead. */
      addWorkingStorage: bindOperation(addWorkingStorageOperation()),
      /** Assigns a tape to a tape pool for archiving. The tape assigned to a pool is archived in the S3 storage class that is associated with the pool. When you use your backup application to eject the tape, the tape is archived directly into the S3 storage class (S3 Glacier or S3 Glacier Deep Archive) that corresponds to the pool. */
      assignTapePool: bindOperation(assignTapePoolOperation()),
      /** Associate an Amazon FSx file system with the FSx File Gateway. After the association process is complete, the file shares on the Amazon FSx file system are available for access through the gateway. This operation only supports the FSx File Gateway type. */
      associateFileSystem: bindOperation(associateFileSystemOperation()),
      /** Connects a volume to an iSCSI connection and then attaches the volume to the specified gateway. Detaching and attaching a volume enables you to recover your data from one gateway to a different gateway without creating a snapshot. It also makes it easier to move your volumes from an on-premises gateway to a gateway hosted on an Amazon EC2 instance. */
      attachVolume: bindOperation(attachVolumeOperation()),
      /** Cancels archiving of a virtual tape to the virtual tape shelf (VTS) after the archiving process is initiated. This operation is only supported in the tape gateway type. */
      cancelArchival: bindOperation(cancelArchivalOperation()),
      /** Cancels generation of a specified cache report. You can use this operation to manually cancel an IN-PROGRESS report for any reason. This action changes the report status from IN-PROGRESS to CANCELLED. You can only cancel in-progress reports. If the the report you attempt to cancel is in FAILED, ERROR, or COMPLETED state, the cancel operation returns an error. */
      cancelCacheReport: bindOperation(cancelCacheReportOperation()),
      /** Cancels retrieval of a virtual tape from the virtual tape shelf (VTS) to a gateway after the retrieval process is initiated. The virtual tape is returned to the VTS. This operation is only supported in the tape gateway type. */
      cancelRetrieval: bindOperation(cancelRetrievalOperation()),
      /** Creates a cached volume on a specified cached volume gateway. This operation is only supported in the cached volume gateway type. */
      createCachediSCSIVolume: bindOperation(
        createCachediSCSIVolumeOperation(),
      ),
      /** Creates a Network File System (NFS) file share on an existing S3 File Gateway. In Storage Gateway, a file share is a file system mount point backed by Amazon S3 cloud storage. Storage Gateway exposes file shares using an NFS interface. This operation is only supported for S3 File Gateways. */
      createNFSFileShare: bindOperation(createNFSFileShareOperation()),
      /** Creates a Server Message Block (SMB) file share on an existing S3 File Gateway. In Storage Gateway, a file share is a file system mount point backed by Amazon S3 cloud storage. Storage Gateway exposes file shares using an SMB interface. This operation is only supported for S3 File Gateways. */
      createSMBFileShare: bindOperation(createSMBFileShareOperation()),
      /** Initiates a snapshot of a volume. */
      createSnapshot: bindOperation(createSnapshotOperation()),
      /** Initiates a snapshot of a gateway from a volume recovery point. This operation is only supported in the cached volume gateway type. */
      createSnapshotFromVolumeRecoveryPoint: bindOperation(
        createSnapshotFromVolumeRecoveryPointOperation(),
      ),
      /** Creates a volume on a specified gateway. This operation is only supported in the stored volume gateway type. */
      createStorediSCSIVolume: bindOperation(
        createStorediSCSIVolumeOperation(),
      ),
      /** Creates a new custom tape pool. You can use custom tape pool to enable tape retention lock on tapes that are archived in the custom pool. */
      createTapePool: bindOperation(createTapePoolOperation()),
      /** Creates a virtual tape by using your own barcode. You write data to the virtual tape and then archive the tape. A barcode is unique and cannot be reused if it has already been used on a tape. This applies to barcodes used on deleted tapes. This operation is only supported in the tape gateway type. */
      createTapeWithBarcode: bindOperation(createTapeWithBarcodeOperation()),
      /** Creates one or more virtual tapes. You write data to the virtual tapes and then archive the tapes. This operation is only supported in the tape gateway type. */
      createTapes: bindOperation(createTapesOperation()),
      /** Deletes the automatic tape creation policy of a gateway. If you delete this policy, new virtual tapes must be created manually. Use the Amazon Resource Name (ARN) of the gateway in your request to remove the policy. */
      deleteAutomaticTapeCreationPolicy: bindOperation(
        deleteAutomaticTapeCreationPolicyOperation(),
      ),
      /** Deletes the bandwidth rate limits of a gateway. You can delete either the upload and download bandwidth rate limit, or you can delete both. If you delete only one of the limits, the other limit remains unchanged. To specify which gateway to work with, use the Amazon Resource Name (ARN) of the gateway in your request. This operation is supported only for the stored volume, cached volume, and tape gateway types. */
      deleteBandwidthRateLimit: bindOperation(
        deleteBandwidthRateLimitOperation(),
      ),
      /** Deletes the specified cache report and any associated tags from the Storage Gateway database. You can only delete completed reports. If the status of the report you attempt to delete still IN-PROGRESS, the delete operation returns an error. You can use CancelCacheReport to cancel an IN-PROGRESS report. */
      deleteCacheReport: bindOperation(deleteCacheReportOperation()),
      /** Deletes Challenge-Handshake Authentication Protocol (CHAP) credentials for a specified iSCSI target and initiator pair. This operation is supported in volume and tape gateway types. */
      deleteChapCredentials: bindOperation(deleteChapCredentialsOperation()),
      /** Deletes a file share from an S3 File Gateway. This operation is only supported for S3 File Gateways. */
      deleteFileShare: bindOperation(deleteFileShareOperation()),
      /** Deletes a gateway. To specify which gateway to delete, use the Amazon Resource Name (ARN) of the gateway in your request. The operation deletes the gateway; however, it does not delete the gateway virtual machine (VM) from your host computer. */
      deleteGateway: bindOperation(deleteGatewayOperation()),
      /** Deletes a snapshot of a volume. */
      deleteSnapshotSchedule: bindOperation(deleteSnapshotScheduleOperation()),
      /** Deletes the specified virtual tape. This operation is only supported in the tape gateway type. */
      deleteTape: bindOperation(deleteTapeOperation()),
      /** Deletes the specified virtual tape from the virtual tape shelf (VTS). This operation is only supported in the tape gateway type. */
      deleteTapeArchive: bindOperation(deleteTapeArchiveOperation()),
      /** Delete a custom tape pool. A custom tape pool can only be deleted if there are no tapes in the pool and if there are no automatic tape creation policies that reference the custom tape pool. */
      deleteTapePool: bindOperation(deleteTapePoolOperation()),
      /** Deletes the specified storage volume that you previously created using the CreateCachediSCSIVolume or CreateStorediSCSIVolume API. This operation is only supported in the cached volume and stored volume types. For stored volume gateways, the local disk that was configured as the storage volume is not deleted. You can reuse the local disk to create another storage volume. */
      deleteVolume: bindOperation(deleteVolumeOperation()),
      /** Returns information about the most recent high availability monitoring test that was performed on the host in a cluster. If a test isn't performed, the status and start time in the response would be null. */
      describeAvailabilityMonitorTest: bindOperation(
        describeAvailabilityMonitorTestOperation(),
      ),
      /** Returns the bandwidth rate limits of a gateway. By default, these limits are not set, which means no bandwidth rate limiting is in effect. This operation is supported only for the stored volume, cached volume, and tape gateway types. To describe bandwidth rate limits for S3 file gateways, use DescribeBandwidthRateLimitSchedule. */
      describeBandwidthRateLimit: bindOperation(
        describeBandwidthRateLimitOperation(),
      ),
      /** Returns information about the bandwidth rate limit schedule of a gateway. By default, gateways do not have bandwidth rate limit schedules, which means no bandwidth rate limiting is in effect. This operation is supported only for volume, tape and S3 file gateways. FSx file gateways do not support bandwidth rate limits. */
      describeBandwidthRateLimitSchedule: bindOperation(
        describeBandwidthRateLimitScheduleOperation(),
      ),
      /** Returns information about the cache of a gateway. This operation is only supported in the cached volume, tape, and file gateway types. */
      describeCache: bindOperation(describeCacheOperation()),
      /** Returns information about the specified cache report, including completion status and generation progress. */
      describeCacheReport: bindOperation(describeCacheReportOperation()),
      /** Returns a description of the gateway volumes specified in the request. This operation is only supported in the cached volume gateway types. */
      describeCachediSCSIVolumes: bindOperation(
        describeCachediSCSIVolumesOperation(),
      ),
      /** Returns an array of Challenge-Handshake Authentication Protocol (CHAP) credentials information for a specified iSCSI target, one for each target-initiator pair. This operation is supported in the volume and tape gateway types. */
      describeChapCredentials: bindOperation(
        describeChapCredentialsOperation(),
      ),
      /** Gets the file system association information. This operation is only supported for FSx File Gateways. */
      describeFileSystemAssociations: bindOperation(
        describeFileSystemAssociationsOperation(),
      ),
      /** Returns metadata about a gateway such as its name, network interfaces, time zone, status, and software version. To specify which gateway to describe, use the Amazon Resource Name (ARN) of the gateway in your request. */
      describeGatewayInformation: bindOperation(
        describeGatewayInformationOperation(),
      ),
      /** Returns your gateway's maintenance window schedule information, with values for monthly or weekly cadence, specific day and time to begin maintenance, and which types of updates to apply. Time values returned are for the gateway's time zone. */
      describeMaintenanceStartTime: bindOperation(
        describeMaintenanceStartTimeOperation(),
      ),
      /** Gets a description for one or more Network File System (NFS) file shares from an S3 File Gateway. This operation is only supported for S3 File Gateways. */
      describeNFSFileShares: bindOperation(describeNFSFileSharesOperation()),
      /** Gets a description for one or more Server Message Block (SMB) file shares from a S3 File Gateway. This operation is only supported for S3 File Gateways. */
      describeSMBFileShares: bindOperation(describeSMBFileSharesOperation()),
      /** Gets a description of a Server Message Block (SMB) file share settings from a file gateway. This operation is only supported for file gateways. */
      describeSMBSettings: bindOperation(describeSMBSettingsOperation()),
      /** Describes the snapshot schedule for the specified gateway volume. The snapshot schedule information includes intervals at which snapshots are automatically initiated on the volume. This operation is only supported in the cached volume and stored volume types. */
      describeSnapshotSchedule: bindOperation(
        describeSnapshotScheduleOperation(),
      ),
      /** Returns the description of the gateway volumes specified in the request. The list of gateway volumes in the request must be from one gateway. In the response, Storage Gateway returns volume information sorted by volume ARNs. This operation is only supported in stored volume gateway type. */
      describeStorediSCSIVolumes: bindOperation(
        describeStorediSCSIVolumesOperation(),
      ),
      /** Returns a description of specified virtual tapes in the virtual tape shelf (VTS). This operation is only supported in the tape gateway type. This call returns one page. Use describeTapeArchivesPages to read subsequent pages. */
      describeTapeArchives: bindOperation(
        describeTapeArchivesOperationDefinition,
      ),
      /** Returns a list of virtual tape recovery points that are available for the specified tape gateway. This call returns one page. Use describeTapeRecoveryPointsPages to read subsequent pages. */
      describeTapeRecoveryPoints: bindOperation(
        describeTapeRecoveryPointsOperationDefinition,
      ),
      /** Returns a description of virtual tapes that correspond to the specified Amazon Resource Names (ARNs). If TapeARN is not specified, returns a description of the virtual tapes associated with the specified gateway. This operation is only supported for the tape gateway type. This call returns one page. Use describeTapesPages to read subsequent pages. */
      describeTapes: bindOperation(describeTapesOperationDefinition),
      /** Returns information about the upload buffer of a gateway. This operation is supported for the stored volume, cached volume, and tape gateway types. */
      describeUploadBuffer: bindOperation(describeUploadBufferOperation()),
      /** Returns a description of virtual tape library (VTL) devices for the specified tape gateway. In the response, Storage Gateway returns VTL device information. This call returns one page. Use describeVTLDevicesPages to read subsequent pages. */
      describeVTLDevices: bindOperation(describeVTLDevicesOperationDefinition),
      /** Returns information about the working storage of a gateway. This operation is only supported in the stored volumes gateway type. This operation is deprecated in cached volumes API version (20120630). Use DescribeUploadBuffer instead. */
      describeWorkingStorage: bindOperation(describeWorkingStorageOperation()),
      /** Disconnects a volume from an iSCSI connection and then detaches the volume from the specified gateway. Detaching and attaching a volume enables you to recover your data from one gateway to a different gateway without creating a snapshot. It also makes it easier to move your volumes from an on-premises gateway to a gateway hosted on an Amazon EC2 instance. This operation is only supported in the volume gateway type. */
      detachVolume: bindOperation(detachVolumeOperation()),
      /** Disables a tape gateway when the gateway is no longer functioning. For example, if your gateway VM is damaged, you can disable the gateway so you can recover virtual tapes. */
      disableGateway: bindOperation(disableGatewayOperation()),
      /** Disassociates an Amazon FSx file system from the specified gateway. After the disassociation process finishes, the gateway can no longer access the Amazon FSx file system. This operation is only supported in the FSx File Gateway type. */
      disassociateFileSystem: bindOperation(disassociateFileSystemOperation()),
      /** Starts a process that cleans the specified file share's cache of file entries that are failing upload to Amazon S3. This API operation reports success if the request is received with valid arguments, and there are no other cache clean operations currently in-progress for the specified file share. After a successful request, the cache clean operation occurs asynchronously and reports progress using CloudWatch logs and notifications. */
      evictFilesFailingUpload: bindOperation(
        evictFilesFailingUploadOperation(),
      ),
      /** Adds a file gateway to an Active Directory domain. This operation is only supported for file gateways that support the SMB file protocol. */
      joinDomain: bindOperation(joinDomainOperation()),
      /** Lists the automatic tape creation policies for a gateway. If there are no automatic tape creation policies for the gateway, it returns an empty list. */
      listAutomaticTapeCreationPolicies: bindOperation(
        listAutomaticTapeCreationPoliciesOperation(),
      ),
      /** Returns a list of existing cache reports for all file shares associated with your Amazon Web Services account. This list includes all information provided by the DescribeCacheReport action, such as report name, status, completion progress, start time, end time, filters, and tags. This call returns one page. Use listCacheReportsPages to read subsequent pages. */
      listCacheReports: bindOperation(listCacheReportsOperationDefinition),
      /** Gets a list of the file shares for a specific S3 File Gateway, or the list of file shares that belong to the calling Amazon Web Services account. This operation is only supported for S3 File Gateways. This call returns one page. Use listFileSharesPages to read subsequent pages. */
      listFileShares: bindOperation(listFileSharesOperationDefinition),
      /** Gets a list of FileSystemAssociationSummary objects. Each object contains a summary of a file system association. This operation is only supported for FSx File Gateways. This call returns one page. Use listFileSystemAssociationsPages to read subsequent pages. */
      listFileSystemAssociations: bindOperation(
        listFileSystemAssociationsOperationDefinition,
      ),
      /** Lists gateways owned by an Amazon Web Services account in an Amazon Web Services Region specified in the request. The returned list is ordered by gateway Amazon Resource Name (ARN). This call returns one page. Use listGatewaysPages to read subsequent pages. */
      listGateways: bindOperation(listGatewaysOperationDefinition),
      /** Returns a list of the gateway's local disks. To specify which gateway to describe, you use the Amazon Resource Name (ARN) of the gateway in the body of the request. */
      listLocalDisks: bindOperation(listLocalDisksOperation()),
      /** Lists the tags that have been added to the specified resource. This operation is supported in storage gateways of all types. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
      listTagsForResource: bindOperation(
        listTagsForResourceOperationDefinition,
      ),
      /** Lists custom tape pools. You specify custom tape pools to list by specifying one or more custom tape pool Amazon Resource Names (ARNs). If you don't specify a custom tape pool ARN, the operation lists all custom tape pools. This call returns one page. Use listTapePoolsPages to read subsequent pages. */
      listTapePools: bindOperation(listTapePoolsOperationDefinition),
      /** Lists virtual tapes in your virtual tape library (VTL) and your virtual tape shelf (VTS). You specify the tapes to list by specifying one or more tape Amazon Resource Names (ARNs). If you don't specify a tape ARN, the operation lists all virtual tapes in both your VTL and VTS. This call returns one page. Use listTapesPages to read subsequent pages. */
      listTapes: bindOperation(listTapesOperationDefinition),
      /** Lists iSCSI initiators that are connected to a volume. You can use this operation to determine whether a volume is being used or not. This operation is only supported in the cached volume and stored volume gateway types. */
      listVolumeInitiators: bindOperation(listVolumeInitiatorsOperation()),
      /** Lists the recovery points for a specified gateway. This operation is only supported in the cached volume gateway type. */
      listVolumeRecoveryPoints: bindOperation(
        listVolumeRecoveryPointsOperation(),
      ),
      /** Lists the iSCSI stored volumes of a gateway. Results are sorted by volume ARN. The response includes only the volume ARNs. If you want additional volume information, use the DescribeStorediSCSIVolumes or the DescribeCachediSCSIVolumes API. This call returns one page. Use listVolumesPages to read subsequent pages. */
      listVolumes: bindOperation(listVolumesOperationDefinition),
      /** Sends you notification through Amazon EventBridge when all files written to your file share have been uploaded to Amazon S3. */
      notifyWhenUploaded: bindOperation(notifyWhenUploadedOperation()),
      /** Refreshes the cached inventory of objects for the specified file share. This operation finds objects in the Amazon S3 bucket that were added, removed, or replaced since the gateway last listed the bucket's contents and cached the results. This operation does not import files into the S3 File Gateway cache storage. It only updates the cached inventory to reflect changes in the inventory of the objects in the S3 bucket. This operation is only supported in the S3 File Gateway types. */
      refreshCache: bindOperation(refreshCacheOperation()),
      /** Removes one or more tags from the specified resource. This operation is supported in storage gateways of all types. */
      removeTagsFromResource: bindOperation(removeTagsFromResourceOperation()),
      /** Resets all cache disks that have encountered an error and makes the disks available for reconfiguration as cache storage. If your cache disk encounters an error, the gateway prevents read and write operations on virtual tapes in the gateway. For example, an error can occur when a disk is corrupted or removed from the gateway. When a cache is reset, the gateway loses its cache storage. At this point, you can reconfigure the disks as cache disks. This operation is only supported in the cached volume and tape types. */
      resetCache: bindOperation(resetCacheOperation()),
      /** Retrieves an archived virtual tape from the virtual tape shelf (VTS) to a tape gateway. Virtual tapes archived in the VTS are not associated with any gateway. However after a tape is retrieved, it is associated with a gateway, even though it is also listed in the VTS, that is, archive. This operation is only supported in the tape gateway type. */
      retrieveTapeArchive: bindOperation(retrieveTapeArchiveOperation()),
      /** Retrieves the recovery point for the specified virtual tape. This operation is only supported in the tape gateway type. */
      retrieveTapeRecoveryPoint: bindOperation(
        retrieveTapeRecoveryPointOperation(),
      ),
      /** Sets the password for your VM local console. When you log in to the local console for the first time, you log in to the VM with the default credentials. We recommend that you set a new password. You don't need to know the default password to set a new password. */
      setLocalConsolePassword: bindOperation(
        setLocalConsolePasswordOperation(),
      ),
      /** Sets the password for the guest user smbguest. The smbguest user is the user when the authentication method for the file share is set to GuestAccess. This operation only supported for S3 File Gateways */
      setSMBGuestPassword: bindOperation(setSMBGuestPasswordOperation()),
      /** Shuts down a Tape Gateway or Volume Gateway. To specify which gateway to shut down, use the Amazon Resource Name (ARN) of the gateway in the body of your request. */
      shutdownGateway: bindOperation(shutdownGatewayOperation()),
      /** Start a test that verifies that the specified gateway is configured for High Availability monitoring in your host environment. This request only initiates the test and that a successful response only indicates that the test was started. It doesn't indicate that the test passed. For the status of the test, invoke the DescribeAvailabilityMonitorTest API. */
      startAvailabilityMonitorTest: bindOperation(
        startAvailabilityMonitorTestOperation(),
      ),
      /** Starts generating a report of the file metadata currently cached by an S3 File Gateway for a specific file share. You can use this report to identify and resolve issues if you have files failing upload from your gateway to Amazon S3. The report is a CSV file containing a list of files which match the set of filter parameters you specify in the request. */
      startCacheReport: bindOperation(startCacheReportOperation()),
      /** Starts a gateway that you previously shut down (see ShutdownGateway). After the gateway starts, you can then make other API calls, your applications can read from or write to the gateway's storage volumes and you will be able to take snapshot backups. */
      startGateway: bindOperation(startGatewayOperation()),
      /** Updates the automatic tape creation policy of a gateway. Use this to update the policy with a new set of automatic tape creation rules. This is only supported for tape gateways. */
      updateAutomaticTapeCreationPolicy: bindOperation(
        updateAutomaticTapeCreationPolicyOperation(),
      ),
      /** Updates the bandwidth rate limits of a gateway. You can update both the upload and download bandwidth rate limit or specify only one of the two. If you don't set a bandwidth rate limit, the existing rate limit remains. This operation is supported only for the stored volume, cached volume, and tape gateway types. To update bandwidth rate limits for S3 file gateways, use UpdateBandwidthRateLimitSchedule. */
      updateBandwidthRateLimit: bindOperation(
        updateBandwidthRateLimitOperation(),
      ),
      /** Updates the bandwidth rate limit schedule for a specified gateway. By default, gateways do not have bandwidth rate limit schedules, which means no bandwidth rate limiting is in effect. Use this to initiate or update a gateway's bandwidth rate limit schedule. This operation is supported for volume, tape, and S3 file gateways. S3 file gateways support bandwidth rate limits for upload only. FSx file gateways do not support bandwidth rate limits. */
      updateBandwidthRateLimitSchedule: bindOperation(
        updateBandwidthRateLimitScheduleOperation(),
      ),
      /** Updates the Challenge-Handshake Authentication Protocol (CHAP) credentials for a specified iSCSI target. By default, a gateway does not have CHAP enabled; however, for added security, you might use it. This operation is supported in the volume and tape gateway types. */
      updateChapCredentials: bindOperation(updateChapCredentialsOperation()),
      /** Updates a file system association. This operation is only supported in the FSx File Gateways. */
      updateFileSystemAssociation: bindOperation(
        updateFileSystemAssociationOperation(),
      ),
      /** Updates a gateway's metadata, which includes the gateway's name, time zone, and metadata cache size. To specify which gateway to update, use the Amazon Resource Name (ARN) of the gateway in your request. */
      updateGatewayInformation: bindOperation(
        updateGatewayInformationOperation(),
      ),
      /** Updates the gateway virtual machine (VM) software. The request immediately triggers the software update. */
      updateGatewaySoftwareNow: bindOperation(
        updateGatewaySoftwareNowOperation(),
      ),
      /** Updates a gateway's maintenance window schedule, with settings for monthly or weekly cadence, specific day and time to begin maintenance, and which types of updates to apply. Time configuration uses the gateway's time zone. You can pass values for a complete maintenance schedule, or update policy, or both. Previous values will persist for whichever setting you choose not to modify. If an incomplete or invalid maintenance schedule is passed, the entire request will be rejected with an error and no changes will occur. */
      updateMaintenanceStartTime: bindOperation(
        updateMaintenanceStartTimeOperation(),
      ),
      /** Updates a Network File System (NFS) file share. This operation is only supported in S3 File Gateways. */
      updateNFSFileShare: bindOperation(updateNFSFileShareOperation()),
      /** Updates a Server Message Block (SMB) file share. This operation is only supported for S3 File Gateways. */
      updateSMBFileShare: bindOperation(updateSMBFileShareOperation()),
      /** Controls whether the shares on an S3 File Gateway are visible in a net view or browse list. The operation is only supported for S3 File Gateways. */
      updateSMBFileShareVisibility: bindOperation(
        updateSMBFileShareVisibilityOperation(),
      ),
      /** Updates the list of Active Directory users and groups that have special permissions for SMB file shares on the gateway. */
      updateSMBLocalGroups: bindOperation(updateSMBLocalGroupsOperation()),
      /** Updates the SMB security strategy level for an Amazon S3 file gateway. This action is only supported for Amazon S3 file gateways. */
      updateSMBSecurityStrategy: bindOperation(
        updateSMBSecurityStrategyOperation(),
      ),
      /** Updates a snapshot schedule configured for a gateway volume. This operation is only supported in the cached volume and stored volume gateway types. */
      updateSnapshotSchedule: bindOperation(updateSnapshotScheduleOperation()),
      /** Updates the type of medium changer in a tape gateway. When you activate a tape gateway, you select a medium changer type for the tape gateway. This operation enables you to select a different type of medium changer after a tape gateway is activated. This operation is only supported in the tape gateway type. */
      updateVTLDeviceType: bindOperation(updateVTLDeviceTypeOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeTapeArchivesPages: bindOperationPages(
        describeTapeArchivesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeTapeRecoveryPointsPages: bindOperationPages(
        describeTapeRecoveryPointsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeTapesPages: bindOperationPages(describeTapesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeVTLDevicesPages: bindOperationPages(
        describeVTLDevicesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCacheReportsPages: bindOperationPages(
        listCacheReportsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFileSharesPages: bindOperationPages(
        listFileSharesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFileSystemAssociationsPages: bindOperationPages(
        listFileSystemAssociationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listGatewaysPages: bindOperationPages(listGatewaysOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTagsForResourcePages: bindOperationPages(
        listTagsForResourceOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTapePoolsPages: bindOperationPages(listTapePoolsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTapesPages: bindOperationPages(listTapesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listVolumesPages: bindOperationPages(listVolumesOperationDefinition),
    };
  },
);
