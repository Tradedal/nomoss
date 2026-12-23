import { awsCborPayload } from "@nomoss/aws-sdk-core/cbor-codecs";
import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import {
  AccessDeniedException,
  ConflictException,
  CreateMarketplaceRevenueShareAllocationInput,
  CreateMarketplaceRevenueShareAllocationOutput,
  CreateMarketplaceRevenueShareInput,
  CreateMarketplaceRevenueShareOutput,
  CreateRevenueAttributionInput,
  CreateRevenueAttributionOutput,
  GetMarketplaceRevenueShareAllocationInput,
  GetMarketplaceRevenueShareAllocationOutput,
  GetMarketplaceRevenueShareInput,
  GetMarketplaceRevenueShareOutput,
  GetRevenueAttributionAllocationInput,
  GetRevenueAttributionAllocationOutput,
  GetRevenueAttributionAllocationsTaskInput,
  GetRevenueAttributionAllocationsTaskOutput,
  GetRevenueAttributionInput,
  GetRevenueAttributionOutput,
  InternalServerException,
  ListMarketplaceRevenueShareAllocationsInput,
  ListMarketplaceRevenueShareAllocationsOutput,
  ListMarketplaceRevenueSharesInput,
  ListMarketplaceRevenueSharesOutput,
  ListRevenueAttributionAllocationsInput,
  ListRevenueAttributionAllocationsOutput,
  ListRevenueAttributionsInput,
  ListRevenueAttributionsOutput,
  ListTagsForResourceInput,
  ListTagsForResourceOutput,
  ResourceNotFoundException,
  ServiceQuotaExceededException,
  StartRevenueAttributionAllocationsTaskInput,
  StartRevenueAttributionAllocationsTaskOutput,
  TagResourceInput,
  ThrottlingException,
  UntagResourceInput,
  UpdateMarketplaceRevenueShareAllocationInput,
  UpdateMarketplaceRevenueShareAllocationOutput,
  UpdateMarketplaceRevenueShareInput,
  UpdateMarketplaceRevenueShareOutput,
  UpdateRevenueAttributionInput,
  UpdateRevenueAttributionOutput,
  ValidationException,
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
  schema: ValidationException,
};

const partnerCentralRevenueMeasurementErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const partnerCentralRevenueMeasurementErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const partnerCentralRevenueMeasurementErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const partnerCentralRevenueMeasurementErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const partnerCentralRevenueMeasurementErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {},
  schema: ThrottlingException,
};

const partnerCentralRevenueMeasurementErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: InternalServerException,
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
      payload: awsCborPayload(CreateMarketplaceRevenueShareInput),
    },
    input: CreateMarketplaceRevenueShareInput,
    output: awsCborPayload(CreateMarketplaceRevenueShareOutput),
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
      payload: awsCborPayload(CreateMarketplaceRevenueShareAllocationInput),
    },
    input: CreateMarketplaceRevenueShareAllocationInput,
    output: awsCborPayload(CreateMarketplaceRevenueShareAllocationOutput),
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
    requestFields: { payload: awsCborPayload(CreateRevenueAttributionInput) },
    input: CreateRevenueAttributionInput,
    output: awsCborPayload(CreateRevenueAttributionOutput),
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
    requestFields: { payload: awsCborPayload(GetMarketplaceRevenueShareInput) },
    input: GetMarketplaceRevenueShareInput,
    output: awsCborPayload(GetMarketplaceRevenueShareOutput),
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
      payload: awsCborPayload(GetMarketplaceRevenueShareAllocationInput),
    },
    input: GetMarketplaceRevenueShareAllocationInput,
    output: awsCborPayload(GetMarketplaceRevenueShareAllocationOutput),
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
    requestFields: { payload: awsCborPayload(GetRevenueAttributionInput) },
    input: GetRevenueAttributionInput,
    output: awsCborPayload(GetRevenueAttributionOutput),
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
      payload: awsCborPayload(GetRevenueAttributionAllocationInput),
    },
    input: GetRevenueAttributionAllocationInput,
    output: awsCborPayload(GetRevenueAttributionAllocationOutput),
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
      payload: awsCborPayload(GetRevenueAttributionAllocationsTaskInput),
    },
    input: GetRevenueAttributionAllocationsTaskInput,
    output: awsCborPayload(GetRevenueAttributionAllocationsTaskOutput),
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
      payload: awsCborPayload(ListMarketplaceRevenueShareAllocationsInput),
    },
    input: ListMarketplaceRevenueShareAllocationsInput,
    output: awsCborPayload(ListMarketplaceRevenueShareAllocationsOutput),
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
      payload: awsCborPayload(ListMarketplaceRevenueSharesInput),
    },
    input: ListMarketplaceRevenueSharesInput,
    output: awsCborPayload(ListMarketplaceRevenueSharesOutput),
    errors: [
      partnerCentralRevenueMeasurementErrorValidationException,
      partnerCentralRevenueMeasurementErrorAccessDeniedException,
      partnerCentralRevenueMeasurementErrorResourceNotFoundException,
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
      payload: awsCborPayload(ListRevenueAttributionAllocationsInput),
    },
    input: ListRevenueAttributionAllocationsInput,
    output: awsCborPayload(ListRevenueAttributionAllocationsOutput),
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
    requestFields: { payload: awsCborPayload(ListRevenueAttributionsInput) },
    input: ListRevenueAttributionsInput,
    output: awsCborPayload(ListRevenueAttributionsOutput),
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
    requestFields: { payload: awsCborPayload(ListTagsForResourceInput) },
    input: ListTagsForResourceInput,
    output: awsCborPayload(ListTagsForResourceOutput),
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
      payload: awsCborPayload(StartRevenueAttributionAllocationsTaskInput),
    },
    input: StartRevenueAttributionAllocationsTaskInput,
    output: awsCborPayload(StartRevenueAttributionAllocationsTaskOutput),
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
    requestFields: { payload: awsCborPayload(TagResourceInput) },
    input: TagResourceInput,
    output: Empty(200),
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
    requestFields: { payload: awsCborPayload(UntagResourceInput) },
    input: UntagResourceInput,
    output: Empty(200),
    errors: [
      partnerCentralRevenueMeasurementErrorValidationException,
      partnerCentralRevenueMeasurementErrorAccessDeniedException,
      partnerCentralRevenueMeasurementErrorResourceNotFoundException,
      partnerCentralRevenueMeasurementErrorConflictException,
      partnerCentralRevenueMeasurementErrorThrottlingException,
      partnerCentralRevenueMeasurementErrorInternalServerException,
    ],
  }) as const;

const updateMarketplaceRevenueShareOperation = () =>
  ({
    name: "UpdateMarketplaceRevenueShare",
    method: "POST",
    path: "/service/PartnerCentralRevenueMeasurement/operation/UpdateMarketplaceRevenueShare",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: awsCborPayload(UpdateMarketplaceRevenueShareInput),
    },
    input: UpdateMarketplaceRevenueShareInput,
    output: awsCborPayload(UpdateMarketplaceRevenueShareOutput),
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
      payload: awsCborPayload(UpdateMarketplaceRevenueShareAllocationInput),
    },
    input: UpdateMarketplaceRevenueShareAllocationInput,
    output: awsCborPayload(UpdateMarketplaceRevenueShareAllocationOutput),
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
    requestFields: { payload: awsCborPayload(UpdateRevenueAttributionInput) },
    input: UpdateRevenueAttributionInput,
    output: awsCborPayload(UpdateRevenueAttributionOutput),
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
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralRevenueMeasurementService)(
      createMarketplaceRevenueShareOperation(),
    ),
  );

/** Creates a new allocation under the specified marketplace revenue share. */
export const makeCreateMarketplaceRevenueShareAllocation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralRevenueMeasurementService)(
      createMarketplaceRevenueShareAllocationOperation(),
    ),
  );

/** Creates a new revenue attribution record in the specified catalog. */
export const makeCreateRevenueAttribution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralRevenueMeasurementService)(
      createRevenueAttributionOperation(),
    ),
  );

/** Retrieves the details of a specific marketplace revenue share. */
export const makeGetMarketplaceRevenueShare = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralRevenueMeasurementService)(
      getMarketplaceRevenueShareOperation(),
    ),
  );

/** Retrieves the details of a specific marketplace revenue share allocation. */
export const makeGetMarketplaceRevenueShareAllocation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralRevenueMeasurementService)(
      getMarketplaceRevenueShareAllocationOperation(),
    ),
  );

/** Retrieves the details of a specific revenue attribution. */
export const makeGetRevenueAttribution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralRevenueMeasurementService)(
      getRevenueAttributionOperation(),
    ),
  );

/** Retrieves a single allocation by its RevenueAttributionAllocationId. Supports optional point-in-time version queries. */
export const makeGetRevenueAttributionAllocation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralRevenueMeasurementService)(
      getRevenueAttributionAllocationOperation(),
    ),
  );

/** Retrieves the current status of a previously submitted allocations task. When COMPLETE, includes the latest revision. When FAILED, includes error details. */
export const makeGetRevenueAttributionAllocationsTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralRevenueMeasurementService)(
      getRevenueAttributionAllocationsTaskOperation(),
    ),
  );

/** Returns a paginated list of allocations under a marketplace revenue share, with optional filtering by status and effective date range. Supports historical reads at a specific share revision. This call returns one page. Use listMarketplaceRevenueShareAllocationsPages to read subsequent pages. */
export const makeListMarketplaceRevenueShareAllocations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralRevenueMeasurementService)(
      listMarketplaceRevenueShareAllocationsOperation(),
    ),
  );

/** Returns a paginated list of marketplace revenue shares with optional filters. This call returns one page. Use listMarketplaceRevenueSharesPages to read subsequent pages. */
export const makeListMarketplaceRevenueShares = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralRevenueMeasurementService)(
      listMarketplaceRevenueSharesOperation(),
    ),
  );

/** Returns a paginated list of committed allocations with support for filtering by entity, customer, status, or date range. This call returns one page. Use listRevenueAttributionAllocationsPages to read subsequent pages. */
export const makeListRevenueAttributionAllocations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralRevenueMeasurementService)(
      listRevenueAttributionAllocationsOperation(),
    ),
  );

/** Returns a paginated list of revenue attributions with optional filters. This call returns one page. Use listRevenueAttributionsPages to read subsequent pages. */
export const makeListRevenueAttributions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralRevenueMeasurementService)(
      listRevenueAttributionsOperation(),
    ),
  );

/** Returns the tags associated with the specified resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralRevenueMeasurementService)(
      listTagsForResourceOperation(),
    ),
  );

/** Submits a batch of up to 250 allocation changes (CREATE and/or UPDATE) for asynchronous processing. Returns a TaskId for tracking. */
export const makeStartRevenueAttributionAllocationsTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralRevenueMeasurementService)(
      startRevenueAttributionAllocationsTaskOperation(),
    ),
  );

/** Adds or overwrites one or more tags for the specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralRevenueMeasurementService)(
      tagResourceOperation(),
    ),
  );

/** Removes one or more tags from the specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralRevenueMeasurementService)(
      untagResourceOperation(),
    ),
  );

/** Replaces the products of a marketplace revenue share. The request carries the complete desired set of products and their typed account lists; a product not listed is removed and its account lists cleared, and an empty Products list closes the marketplace revenue share. Closing is one-way. */
export const makeUpdateMarketplaceRevenueShare = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralRevenueMeasurementService)(
      updateMarketplaceRevenueShareOperation(),
    ),
  );

/** Updates an existing marketplace revenue share allocation. Supports modifying the revenue share percentage and status only, with time-based mutability rules. */
export const makeUpdateMarketplaceRevenueShareAllocation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralRevenueMeasurementService)(
      updateMarketplaceRevenueShareAllocationOperation(),
    ),
  );

/** Updates an existing revenue attribution record. */
export const makeUpdateRevenueAttribution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralRevenueMeasurementService)(
      updateRevenueAttributionOperation(),
    ),
  );

/** The makePartnerCentralRevenueMeasurementClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makePartnerCentralRevenueMeasurementClient = /* @__PURE__ */ map(
  AwsClient,
  (aws) => {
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
      /** Creates a new allocation under the specified marketplace revenue share. */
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
      /** Replaces the products of a marketplace revenue share. The request carries the complete desired set of products and their typed account lists; a product not listed is removed and its account lists cleared, and an empty Products list closes the marketplace revenue share. Closing is one-way. */
      updateMarketplaceRevenueShare: bindOperation(
        updateMarketplaceRevenueShareOperation(),
      ),
      /** Updates an existing marketplace revenue share allocation. Supports modifying the revenue share percentage and status only, with time-based mutability rules. */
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
  },
);
