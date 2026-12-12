import { awsCborPayload } from "@nomoss/aws-sdk-core/cbor-codecs";
import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  ConflictException as Schemas_ConflictException,
  CreateMarketplaceRevenueShareAllocationInput as Schemas_CreateMarketplaceRevenueShareAllocationInput,
  CreateMarketplaceRevenueShareAllocationOutput as Schemas_CreateMarketplaceRevenueShareAllocationOutput,
  CreateMarketplaceRevenueShareInput as Schemas_CreateMarketplaceRevenueShareInput,
  CreateMarketplaceRevenueShareOutput as Schemas_CreateMarketplaceRevenueShareOutput,
  CreateRevenueAttributionInput as Schemas_CreateRevenueAttributionInput,
  CreateRevenueAttributionOutput as Schemas_CreateRevenueAttributionOutput,
  GetMarketplaceRevenueShareAllocationInput as Schemas_GetMarketplaceRevenueShareAllocationInput,
  GetMarketplaceRevenueShareAllocationOutput as Schemas_GetMarketplaceRevenueShareAllocationOutput,
  GetMarketplaceRevenueShareInput as Schemas_GetMarketplaceRevenueShareInput,
  GetMarketplaceRevenueShareOutput as Schemas_GetMarketplaceRevenueShareOutput,
  GetRevenueAttributionAllocationInput as Schemas_GetRevenueAttributionAllocationInput,
  GetRevenueAttributionAllocationOutput as Schemas_GetRevenueAttributionAllocationOutput,
  GetRevenueAttributionAllocationsTaskInput as Schemas_GetRevenueAttributionAllocationsTaskInput,
  GetRevenueAttributionAllocationsTaskOutput as Schemas_GetRevenueAttributionAllocationsTaskOutput,
  GetRevenueAttributionInput as Schemas_GetRevenueAttributionInput,
  GetRevenueAttributionOutput as Schemas_GetRevenueAttributionOutput,
  InternalServerException as Schemas_InternalServerException,
  ListMarketplaceRevenueShareAllocationsInput as Schemas_ListMarketplaceRevenueShareAllocationsInput,
  ListMarketplaceRevenueShareAllocationsOutput as Schemas_ListMarketplaceRevenueShareAllocationsOutput,
  ListMarketplaceRevenueSharesInput as Schemas_ListMarketplaceRevenueSharesInput,
  ListMarketplaceRevenueSharesOutput as Schemas_ListMarketplaceRevenueSharesOutput,
  ListRevenueAttributionAllocationsInput as Schemas_ListRevenueAttributionAllocationsInput,
  ListRevenueAttributionAllocationsOutput as Schemas_ListRevenueAttributionAllocationsOutput,
  ListRevenueAttributionsInput as Schemas_ListRevenueAttributionsInput,
  ListRevenueAttributionsOutput as Schemas_ListRevenueAttributionsOutput,
  ListTagsForResourceInput as Schemas_ListTagsForResourceInput,
  ListTagsForResourceOutput as Schemas_ListTagsForResourceOutput,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartRevenueAttributionAllocationsTaskInput as Schemas_StartRevenueAttributionAllocationsTaskInput,
  StartRevenueAttributionAllocationsTaskOutput as Schemas_StartRevenueAttributionAllocationsTaskOutput,
  TagResourceInput as Schemas_TagResourceInput,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceInput as Schemas_UntagResourceInput,
  UpdateMarketplaceRevenueShareAllocationInput as Schemas_UpdateMarketplaceRevenueShareAllocationInput,
  UpdateMarketplaceRevenueShareAllocationOutput as Schemas_UpdateMarketplaceRevenueShareAllocationOutput,
  UpdateRevenueAttributionInput as Schemas_UpdateRevenueAttributionInput,
  UpdateRevenueAttributionOutput as Schemas_UpdateRevenueAttributionOutput,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const partnerCentralRevenueMeasurementService: AwsServiceDefinition = {
  service:
    "com.amazonaws.partnercentralrevenuemeasurement#PartnerCentralRevenueMeasurement",
  version: "2022-07-26",
  protocol: "rpcv2Cbor",
  signingName: "partnercentral",
  routes: {
    standard: [
      {
        locations: ["aws"],
        url: "https://partnercentral-prm.global.api.aws",
        authScheme: "sigv4a",
        signingRegionSet: ["*"],
      },
      {
        locations: ["aws-us-gov"],
        url: "https://partnercentral-prm.us-gov.api.aws",
        authScheme: "sigv4a",
        signingRegionSet: ["*"],
      },
      {
        locations: ["aws-cn"],
        url: "https://partnercentral-prm.global.api.amazonwebservices.com.cn",
        authScheme: "sigv4a",
        signingRegionSet: ["*"],
      },
      {
        locations: ["aws-iso"],
        url: "https://partnercentral-prm.global.api.aws.ic.gov",
        authScheme: "sigv4a",
        signingRegionSet: ["*"],
      },
      {
        locations: ["aws-iso-b"],
        url: "https://partnercentral-prm.global.api.aws.scloud",
        authScheme: "sigv4a",
        signingRegionSet: ["*"],
      },
      {
        locations: ["aws-iso-f"],
        url: "https://partnercentral-prm.global.api.aws.hci.ic.gov",
        authScheme: "sigv4a",
        signingRegionSet: ["*"],
      },
      {
        locations: ["aws-eusc"],
        url: "https://partnercentral-prm.global.api.amazonwebservices.eu",
        authScheme: "sigv4a",
        signingRegionSet: ["*"],
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://partnercentral-prm-fips.global.api.aws",
        authScheme: "sigv4a",
        signingRegionSet: ["*"],
      },
      {
        locations: ["aws-us-gov"],
        url: "https://partnercentral-prm-fips.us-gov.api.aws",
        authScheme: "sigv4a",
        signingRegionSet: ["*"],
      },
      {
        locations: ["aws-cn"],
        url: "https://partnercentral-prm-fips.global.api.amazonwebservices.com.cn",
        authScheme: "sigv4a",
        signingRegionSet: ["*"],
      },
      {
        locations: ["aws-iso"],
        url: "https://partnercentral-prm-fips.global.api.aws.ic.gov",
        authScheme: "sigv4a",
        signingRegionSet: ["*"],
      },
      {
        locations: ["aws-iso-b"],
        url: "https://partnercentral-prm-fips.global.api.aws.scloud",
        authScheme: "sigv4a",
        signingRegionSet: ["*"],
      },
      {
        locations: ["aws-iso-f"],
        url: "https://partnercentral-prm-fips.global.api.aws.hci.ic.gov",
        authScheme: "sigv4a",
        signingRegionSet: ["*"],
      },
      {
        locations: ["aws-eusc"],
        url: "https://partnercentral-prm-fips.global.api.amazonwebservices.eu",
        authScheme: "sigv4a",
        signingRegionSet: ["*"],
      },
    ],
    dualStack: [],
    fipsDualStack: [],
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
        authScheme: "sigv4a",
        signingRegionSet: ["*"],
      },
    ],
  },
};

const partnerCentralRevenueMeasurementErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const partnerCentralRevenueMeasurementErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const partnerCentralRevenueMeasurementErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const partnerCentralRevenueMeasurementErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const partnerCentralRevenueMeasurementErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const partnerCentralRevenueMeasurementErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {},
  schema: Schemas_ThrottlingException,
};

const partnerCentralRevenueMeasurementErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const createMarketplaceRevenueShareOperation = () =>
  ({
    name: "CreateMarketplaceRevenueShare",
    method: "POST",
    path: "/service/PartnerCentralRevenueMeasurement/operation/CreateMarketplaceRevenueShare",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: awsCborPayload(Schemas_CreateMarketplaceRevenueShareInput),
    },
    input: Schemas_CreateMarketplaceRevenueShareInput,
    output: awsCborPayload(Schemas_CreateMarketplaceRevenueShareOutput),
    errors: [
      partnerCentralRevenueMeasurementErrorValidationException,
      partnerCentralRevenueMeasurementErrorServiceQuotaExceededException,
      partnerCentralRevenueMeasurementErrorAccessDeniedException,
      partnerCentralRevenueMeasurementErrorResourceNotFoundException,
      partnerCentralRevenueMeasurementErrorConflictException,
      partnerCentralRevenueMeasurementErrorThrottlingException,
      partnerCentralRevenueMeasurementErrorInternalServerException,
    ],
  }) as const;

const createMarketplaceRevenueShareAllocationOperation = () =>
  ({
    name: "CreateMarketplaceRevenueShareAllocation",
    method: "POST",
    path: "/service/PartnerCentralRevenueMeasurement/operation/CreateMarketplaceRevenueShareAllocation",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: awsCborPayload(
        Schemas_CreateMarketplaceRevenueShareAllocationInput,
      ),
    },
    input: Schemas_CreateMarketplaceRevenueShareAllocationInput,
    output: awsCborPayload(
      Schemas_CreateMarketplaceRevenueShareAllocationOutput,
    ),
    errors: [
      partnerCentralRevenueMeasurementErrorValidationException,
      partnerCentralRevenueMeasurementErrorAccessDeniedException,
      partnerCentralRevenueMeasurementErrorResourceNotFoundException,
      partnerCentralRevenueMeasurementErrorConflictException,
      partnerCentralRevenueMeasurementErrorThrottlingException,
      partnerCentralRevenueMeasurementErrorInternalServerException,
    ],
  }) as const;

const createRevenueAttributionOperation = () =>
  ({
    name: "CreateRevenueAttribution",
    method: "POST",
    path: "/service/PartnerCentralRevenueMeasurement/operation/CreateRevenueAttribution",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: awsCborPayload(Schemas_CreateRevenueAttributionInput),
    },
    input: Schemas_CreateRevenueAttributionInput,
    output: awsCborPayload(Schemas_CreateRevenueAttributionOutput),
    errors: [
      partnerCentralRevenueMeasurementErrorValidationException,
      partnerCentralRevenueMeasurementErrorServiceQuotaExceededException,
      partnerCentralRevenueMeasurementErrorAccessDeniedException,
      partnerCentralRevenueMeasurementErrorResourceNotFoundException,
      partnerCentralRevenueMeasurementErrorConflictException,
      partnerCentralRevenueMeasurementErrorThrottlingException,
      partnerCentralRevenueMeasurementErrorInternalServerException,
    ],
  }) as const;

const getMarketplaceRevenueShareOperation = () =>
  ({
    name: "GetMarketplaceRevenueShare",
    method: "POST",
    path: "/service/PartnerCentralRevenueMeasurement/operation/GetMarketplaceRevenueShare",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: {
      payload: awsCborPayload(Schemas_GetMarketplaceRevenueShareInput),
    },
    input: Schemas_GetMarketplaceRevenueShareInput,
    output: awsCborPayload(Schemas_GetMarketplaceRevenueShareOutput),
    errors: [
      partnerCentralRevenueMeasurementErrorValidationException,
      partnerCentralRevenueMeasurementErrorAccessDeniedException,
      partnerCentralRevenueMeasurementErrorResourceNotFoundException,
      partnerCentralRevenueMeasurementErrorConflictException,
      partnerCentralRevenueMeasurementErrorThrottlingException,
      partnerCentralRevenueMeasurementErrorInternalServerException,
    ],
  }) as const;

const getMarketplaceRevenueShareAllocationOperation = () =>
  ({
    name: "GetMarketplaceRevenueShareAllocation",
    method: "POST",
    path: "/service/PartnerCentralRevenueMeasurement/operation/GetMarketplaceRevenueShareAllocation",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: {
      payload: awsCborPayload(
        Schemas_GetMarketplaceRevenueShareAllocationInput,
      ),
    },
    input: Schemas_GetMarketplaceRevenueShareAllocationInput,
    output: awsCborPayload(Schemas_GetMarketplaceRevenueShareAllocationOutput),
    errors: [
      partnerCentralRevenueMeasurementErrorValidationException,
      partnerCentralRevenueMeasurementErrorAccessDeniedException,
      partnerCentralRevenueMeasurementErrorResourceNotFoundException,
      partnerCentralRevenueMeasurementErrorThrottlingException,
      partnerCentralRevenueMeasurementErrorInternalServerException,
    ],
  }) as const;

const getRevenueAttributionOperation = () =>
  ({
    name: "GetRevenueAttribution",
    method: "POST",
    path: "/service/PartnerCentralRevenueMeasurement/operation/GetRevenueAttribution",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: {
      payload: awsCborPayload(Schemas_GetRevenueAttributionInput),
    },
    input: Schemas_GetRevenueAttributionInput,
    output: awsCborPayload(Schemas_GetRevenueAttributionOutput),
    errors: [
      partnerCentralRevenueMeasurementErrorValidationException,
      partnerCentralRevenueMeasurementErrorAccessDeniedException,
      partnerCentralRevenueMeasurementErrorResourceNotFoundException,
      partnerCentralRevenueMeasurementErrorThrottlingException,
      partnerCentralRevenueMeasurementErrorInternalServerException,
    ],
  }) as const;

const getRevenueAttributionAllocationOperation = () =>
  ({
    name: "GetRevenueAttributionAllocation",
    method: "POST",
    path: "/service/PartnerCentralRevenueMeasurement/operation/GetRevenueAttributionAllocation",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: {
      payload: awsCborPayload(Schemas_GetRevenueAttributionAllocationInput),
    },
    input: Schemas_GetRevenueAttributionAllocationInput,
    output: awsCborPayload(Schemas_GetRevenueAttributionAllocationOutput),
    errors: [
      partnerCentralRevenueMeasurementErrorValidationException,
      partnerCentralRevenueMeasurementErrorAccessDeniedException,
      partnerCentralRevenueMeasurementErrorResourceNotFoundException,
      partnerCentralRevenueMeasurementErrorThrottlingException,
      partnerCentralRevenueMeasurementErrorInternalServerException,
    ],
  }) as const;

const getRevenueAttributionAllocationsTaskOperation = () =>
  ({
    name: "GetRevenueAttributionAllocationsTask",
    method: "POST",
    path: "/service/PartnerCentralRevenueMeasurement/operation/GetRevenueAttributionAllocationsTask",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: {
      payload: awsCborPayload(
        Schemas_GetRevenueAttributionAllocationsTaskInput,
      ),
    },
    input: Schemas_GetRevenueAttributionAllocationsTaskInput,
    output: awsCborPayload(Schemas_GetRevenueAttributionAllocationsTaskOutput),
    errors: [
      partnerCentralRevenueMeasurementErrorValidationException,
      partnerCentralRevenueMeasurementErrorAccessDeniedException,
      partnerCentralRevenueMeasurementErrorResourceNotFoundException,
      partnerCentralRevenueMeasurementErrorThrottlingException,
      partnerCentralRevenueMeasurementErrorInternalServerException,
    ],
  }) as const;

const listMarketplaceRevenueShareAllocationsOperation = () =>
  ({
    name: "ListMarketplaceRevenueShareAllocations",
    method: "POST",
    path: "/service/PartnerCentralRevenueMeasurement/operation/ListMarketplaceRevenueShareAllocations",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: awsCborPayload(
        Schemas_ListMarketplaceRevenueShareAllocationsInput,
      ),
    },
    input: Schemas_ListMarketplaceRevenueShareAllocationsInput,
    output: awsCborPayload(
      Schemas_ListMarketplaceRevenueShareAllocationsOutput,
    ),
    errors: [
      partnerCentralRevenueMeasurementErrorValidationException,
      partnerCentralRevenueMeasurementErrorAccessDeniedException,
      partnerCentralRevenueMeasurementErrorResourceNotFoundException,
      partnerCentralRevenueMeasurementErrorThrottlingException,
      partnerCentralRevenueMeasurementErrorInternalServerException,
    ],
  }) as const;

const listMarketplaceRevenueSharesOperation = () =>
  ({
    name: "ListMarketplaceRevenueShares",
    method: "POST",
    path: "/service/PartnerCentralRevenueMeasurement/operation/ListMarketplaceRevenueShares",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: awsCborPayload(Schemas_ListMarketplaceRevenueSharesInput),
    },
    input: Schemas_ListMarketplaceRevenueSharesInput,
    output: awsCborPayload(Schemas_ListMarketplaceRevenueSharesOutput),
    errors: [
      partnerCentralRevenueMeasurementErrorValidationException,
      partnerCentralRevenueMeasurementErrorAccessDeniedException,
      partnerCentralRevenueMeasurementErrorThrottlingException,
      partnerCentralRevenueMeasurementErrorInternalServerException,
    ],
  }) as const;

const listRevenueAttributionAllocationsOperation = () =>
  ({
    name: "ListRevenueAttributionAllocations",
    method: "POST",
    path: "/service/PartnerCentralRevenueMeasurement/operation/ListRevenueAttributionAllocations",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: awsCborPayload(Schemas_ListRevenueAttributionAllocationsInput),
    },
    input: Schemas_ListRevenueAttributionAllocationsInput,
    output: awsCborPayload(Schemas_ListRevenueAttributionAllocationsOutput),
    errors: [
      partnerCentralRevenueMeasurementErrorValidationException,
      partnerCentralRevenueMeasurementErrorAccessDeniedException,
      partnerCentralRevenueMeasurementErrorResourceNotFoundException,
      partnerCentralRevenueMeasurementErrorThrottlingException,
      partnerCentralRevenueMeasurementErrorInternalServerException,
    ],
  }) as const;

const listRevenueAttributionsOperation = () =>
  ({
    name: "ListRevenueAttributions",
    method: "POST",
    path: "/service/PartnerCentralRevenueMeasurement/operation/ListRevenueAttributions",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: awsCborPayload(Schemas_ListRevenueAttributionsInput),
    },
    input: Schemas_ListRevenueAttributionsInput,
    output: awsCborPayload(Schemas_ListRevenueAttributionsOutput),
    errors: [
      partnerCentralRevenueMeasurementErrorValidationException,
      partnerCentralRevenueMeasurementErrorAccessDeniedException,
      partnerCentralRevenueMeasurementErrorResourceNotFoundException,
      partnerCentralRevenueMeasurementErrorThrottlingException,
      partnerCentralRevenueMeasurementErrorInternalServerException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/service/PartnerCentralRevenueMeasurement/operation/ListTagsForResource",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: {
      payload: awsCborPayload(Schemas_ListTagsForResourceInput),
    },
    input: Schemas_ListTagsForResourceInput,
    output: awsCborPayload(Schemas_ListTagsForResourceOutput),
    errors: [
      partnerCentralRevenueMeasurementErrorValidationException,
      partnerCentralRevenueMeasurementErrorAccessDeniedException,
      partnerCentralRevenueMeasurementErrorResourceNotFoundException,
      partnerCentralRevenueMeasurementErrorThrottlingException,
      partnerCentralRevenueMeasurementErrorInternalServerException,
    ],
  }) as const;

const startRevenueAttributionAllocationsTaskOperation = () =>
  ({
    name: "StartRevenueAttributionAllocationsTask",
    method: "POST",
    path: "/service/PartnerCentralRevenueMeasurement/operation/StartRevenueAttributionAllocationsTask",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: awsCborPayload(
        Schemas_StartRevenueAttributionAllocationsTaskInput,
      ),
    },
    input: Schemas_StartRevenueAttributionAllocationsTaskInput,
    output: awsCborPayload(
      Schemas_StartRevenueAttributionAllocationsTaskOutput,
    ),
    errors: [
      partnerCentralRevenueMeasurementErrorValidationException,
      partnerCentralRevenueMeasurementErrorAccessDeniedException,
      partnerCentralRevenueMeasurementErrorResourceNotFoundException,
      partnerCentralRevenueMeasurementErrorConflictException,
      partnerCentralRevenueMeasurementErrorThrottlingException,
      partnerCentralRevenueMeasurementErrorInternalServerException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/service/PartnerCentralRevenueMeasurement/operation/TagResource",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(Schemas_TagResourceInput) },
    input: Schemas_TagResourceInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      partnerCentralRevenueMeasurementErrorValidationException,
      partnerCentralRevenueMeasurementErrorAccessDeniedException,
      partnerCentralRevenueMeasurementErrorResourceNotFoundException,
      partnerCentralRevenueMeasurementErrorConflictException,
      partnerCentralRevenueMeasurementErrorThrottlingException,
      partnerCentralRevenueMeasurementErrorInternalServerException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/service/PartnerCentralRevenueMeasurement/operation/UntagResource",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(Schemas_UntagResourceInput) },
    input: Schemas_UntagResourceInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      partnerCentralRevenueMeasurementErrorValidationException,
      partnerCentralRevenueMeasurementErrorAccessDeniedException,
      partnerCentralRevenueMeasurementErrorResourceNotFoundException,
      partnerCentralRevenueMeasurementErrorConflictException,
      partnerCentralRevenueMeasurementErrorThrottlingException,
      partnerCentralRevenueMeasurementErrorInternalServerException,
    ],
  }) as const;

const updateMarketplaceRevenueShareAllocationOperation = () =>
  ({
    name: "UpdateMarketplaceRevenueShareAllocation",
    method: "POST",
    path: "/service/PartnerCentralRevenueMeasurement/operation/UpdateMarketplaceRevenueShareAllocation",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: awsCborPayload(
        Schemas_UpdateMarketplaceRevenueShareAllocationInput,
      ),
    },
    input: Schemas_UpdateMarketplaceRevenueShareAllocationInput,
    output: awsCborPayload(
      Schemas_UpdateMarketplaceRevenueShareAllocationOutput,
    ),
    errors: [
      partnerCentralRevenueMeasurementErrorValidationException,
      partnerCentralRevenueMeasurementErrorAccessDeniedException,
      partnerCentralRevenueMeasurementErrorResourceNotFoundException,
      partnerCentralRevenueMeasurementErrorConflictException,
      partnerCentralRevenueMeasurementErrorThrottlingException,
      partnerCentralRevenueMeasurementErrorInternalServerException,
    ],
  }) as const;

const updateRevenueAttributionOperation = () =>
  ({
    name: "UpdateRevenueAttribution",
    method: "POST",
    path: "/service/PartnerCentralRevenueMeasurement/operation/UpdateRevenueAttribution",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: awsCborPayload(Schemas_UpdateRevenueAttributionInput),
    },
    input: Schemas_UpdateRevenueAttributionInput,
    output: awsCborPayload(Schemas_UpdateRevenueAttributionOutput),
    errors: [
      partnerCentralRevenueMeasurementErrorValidationException,
      partnerCentralRevenueMeasurementErrorAccessDeniedException,
      partnerCentralRevenueMeasurementErrorResourceNotFoundException,
      partnerCentralRevenueMeasurementErrorConflictException,
      partnerCentralRevenueMeasurementErrorThrottlingException,
      partnerCentralRevenueMeasurementErrorInternalServerException,
    ],
  }) as const;

/** Creates a new marketplace revenue share resource in the specified catalog. */
export const makeCreateMarketplaceRevenueShare = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralRevenueMeasurementService)(
      createMarketplaceRevenueShareOperation(),
    ),
  );

/** Creates a new marketplace revenue share allocation for the specified product. */
export const makeCreateMarketplaceRevenueShareAllocation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralRevenueMeasurementService)(
      createMarketplaceRevenueShareAllocationOperation(),
    ),
  );

/** Creates a new revenue attribution record in the specified catalog. */
export const makeCreateRevenueAttribution = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralRevenueMeasurementService)(
      createRevenueAttributionOperation(),
    ),
  );

/** Retrieves the details of a specific marketplace revenue share. */
export const makeGetMarketplaceRevenueShare = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralRevenueMeasurementService)(
      getMarketplaceRevenueShareOperation(),
    ),
  );

/** Retrieves the details of a specific marketplace revenue share allocation. */
export const makeGetMarketplaceRevenueShareAllocation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralRevenueMeasurementService)(
      getMarketplaceRevenueShareAllocationOperation(),
    ),
  );

/** Retrieves the details of a specific revenue attribution. */
export const makeGetRevenueAttribution = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralRevenueMeasurementService)(
      getRevenueAttributionOperation(),
    ),
  );

/** Retrieves a single allocation by its RevenueAttributionAllocationId. Supports optional point-in-time version queries. */
export const makeGetRevenueAttributionAllocation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralRevenueMeasurementService)(
      getRevenueAttributionAllocationOperation(),
    ),
  );

/** Retrieves the current status of a previously submitted allocations task. When COMPLETE, includes the latest revision. When FAILED, includes error details. */
export const makeGetRevenueAttributionAllocationsTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralRevenueMeasurementService)(
      getRevenueAttributionAllocationsTaskOperation(),
    ),
  );

/** Returns a paginated list of allocations under a marketplace revenue share, with optional filtering by status and effective date range. Supports historical reads at a specific share revision. This call returns one page. Use listMarketplaceRevenueShareAllocationsPages to read subsequent pages. */
export const makeListMarketplaceRevenueShareAllocations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralRevenueMeasurementService)(
      listMarketplaceRevenueShareAllocationsOperation(),
    ),
  );

/** Returns a paginated list of marketplace revenue shares with optional filters. This call returns one page. Use listMarketplaceRevenueSharesPages to read subsequent pages. */
export const makeListMarketplaceRevenueShares = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralRevenueMeasurementService)(
      listMarketplaceRevenueSharesOperation(),
    ),
  );

/** Returns a paginated list of committed allocations with support for filtering by entity, customer, status, or date range. This call returns one page. Use listRevenueAttributionAllocationsPages to read subsequent pages. */
export const makeListRevenueAttributionAllocations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralRevenueMeasurementService)(
      listRevenueAttributionAllocationsOperation(),
    ),
  );

/** Returns a paginated list of revenue attributions with optional filters. This call returns one page. Use listRevenueAttributionsPages to read subsequent pages. */
export const makeListRevenueAttributions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralRevenueMeasurementService)(
      listRevenueAttributionsOperation(),
    ),
  );

/** Returns the tags associated with the specified resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralRevenueMeasurementService)(
      listTagsForResourceOperation(),
    ),
  );

/** Submits a batch of up to 250 allocation changes (CREATE and/or UPDATE) for asynchronous processing. Returns a TaskId for tracking. */
export const makeStartRevenueAttributionAllocationsTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralRevenueMeasurementService)(
      startRevenueAttributionAllocationsTaskOperation(),
    ),
  );

/** Adds or overwrites one or more tags for the specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralRevenueMeasurementService)(
      tagResourceOperation(),
    ),
  );

/** Removes one or more tags from the specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralRevenueMeasurementService)(
      untagResourceOperation(),
    ),
  );

/** Updates an existing marketplace revenue share allocation. Supports modifying effective dates, revenue share percentage, and status with time-based mutability rules. */
export const makeUpdateMarketplaceRevenueShareAllocation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralRevenueMeasurementService)(
      updateMarketplaceRevenueShareAllocationOperation(),
    ),
  );

/** Updates an existing revenue attribution record. */
export const makeUpdateRevenueAttribution = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralRevenueMeasurementService)(
      updateRevenueAttributionOperation(),
    ),
  );

/** The makePartnerCentralRevenueMeasurementClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makePartnerCentralRevenueMeasurementClient =
  /* @__PURE__ */ FxEffect_map(AwsClient, (aws) => {
    const bindOperation = aws.bindOperation(
      partnerCentralRevenueMeasurementService,
    );
    const bindOperationPages = aws.bindOperationPages(
      partnerCentralRevenueMeasurementService,
    );
    const listMarketplaceRevenueShareAllocationsOperationDefinition =
      listMarketplaceRevenueShareAllocationsOperation();
    const listMarketplaceRevenueSharesOperationDefinition =
      listMarketplaceRevenueSharesOperation();
    const listRevenueAttributionAllocationsOperationDefinition =
      listRevenueAttributionAllocationsOperation();
    const listRevenueAttributionsOperationDefinition =
      listRevenueAttributionsOperation();
    return {
      /** Creates a new marketplace revenue share resource in the specified catalog. */
      createMarketplaceRevenueShare: bindOperation(
        createMarketplaceRevenueShareOperation(),
      ),
      /** Creates a new marketplace revenue share allocation for the specified product. */
      createMarketplaceRevenueShareAllocation: bindOperation(
        createMarketplaceRevenueShareAllocationOperation(),
      ),
      /** Creates a new revenue attribution record in the specified catalog. */
      createRevenueAttribution: bindOperation(
        createRevenueAttributionOperation(),
      ),
      /** Retrieves the details of a specific marketplace revenue share. */
      getMarketplaceRevenueShare: bindOperation(
        getMarketplaceRevenueShareOperation(),
      ),
      /** Retrieves the details of a specific marketplace revenue share allocation. */
      getMarketplaceRevenueShareAllocation: bindOperation(
        getMarketplaceRevenueShareAllocationOperation(),
      ),
      /** Retrieves the details of a specific revenue attribution. */
      getRevenueAttribution: bindOperation(getRevenueAttributionOperation()),
      /** Retrieves a single allocation by its RevenueAttributionAllocationId. Supports optional point-in-time version queries. */
      getRevenueAttributionAllocation: bindOperation(
        getRevenueAttributionAllocationOperation(),
      ),
      /** Retrieves the current status of a previously submitted allocations task. When COMPLETE, includes the latest revision. When FAILED, includes error details. */
      getRevenueAttributionAllocationsTask: bindOperation(
        getRevenueAttributionAllocationsTaskOperation(),
      ),
      /** Returns a paginated list of allocations under a marketplace revenue share, with optional filtering by status and effective date range. Supports historical reads at a specific share revision. This call returns one page. Use listMarketplaceRevenueShareAllocationsPages to read subsequent pages. */
      listMarketplaceRevenueShareAllocations: bindOperation(
        listMarketplaceRevenueShareAllocationsOperationDefinition,
      ),
      /** Returns a paginated list of marketplace revenue shares with optional filters. This call returns one page. Use listMarketplaceRevenueSharesPages to read subsequent pages. */
      listMarketplaceRevenueShares: bindOperation(
        listMarketplaceRevenueSharesOperationDefinition,
      ),
      /** Returns a paginated list of committed allocations with support for filtering by entity, customer, status, or date range. This call returns one page. Use listRevenueAttributionAllocationsPages to read subsequent pages. */
      listRevenueAttributionAllocations: bindOperation(
        listRevenueAttributionAllocationsOperationDefinition,
      ),
      /** Returns a paginated list of revenue attributions with optional filters. This call returns one page. Use listRevenueAttributionsPages to read subsequent pages. */
      listRevenueAttributions: bindOperation(
        listRevenueAttributionsOperationDefinition,
      ),
      /** Returns the tags associated with the specified resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Submits a batch of up to 250 allocation changes (CREATE and/or UPDATE) for asynchronous processing. Returns a TaskId for tracking. */
      startRevenueAttributionAllocationsTask: bindOperation(
        startRevenueAttributionAllocationsTaskOperation(),
      ),
      /** Adds or overwrites one or more tags for the specified resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes one or more tags from the specified resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates an existing marketplace revenue share allocation. Supports modifying effective dates, revenue share percentage, and status with time-based mutability rules. */
      updateMarketplaceRevenueShareAllocation: bindOperation(
        updateMarketplaceRevenueShareAllocationOperation(),
      ),
      /** Updates an existing revenue attribution record. */
      updateRevenueAttribution: bindOperation(
        updateRevenueAttributionOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMarketplaceRevenueShareAllocationsPages: bindOperationPages(
        listMarketplaceRevenueShareAllocationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMarketplaceRevenueSharesPages: bindOperationPages(
        listMarketplaceRevenueSharesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRevenueAttributionAllocationsPages: bindOperationPages(
        listRevenueAttributionAllocationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRevenueAttributionsPages: bindOperationPages(
        listRevenueAttributionsOperationDefinition,
      ),
    };
  });
