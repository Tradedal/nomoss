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
  BatchCreateCampaignAssetRequest,
  BatchCreateCampaignAssetResponse,
  ConflictException,
  CreateCampaignRequest,
  CreateCampaignResponse,
  CreateSocialConnectionAuthorizationUrlRequest,
  CreateSocialConnectionAuthorizationUrlResponse,
  DeactivateCampaignAssetRequest,
  DeactivateCampaignAssetResponse,
  DeleteCampaignAssetRequest,
  DeleteCampaignRequest,
  DeleteSocialConnectionRequest,
  GetCampaignAssetActivationTaskRequest,
  GetCampaignAssetActivationTaskResponse,
  GetCampaignAssetExportTaskRequest,
  GetCampaignAssetExportTaskResponse,
  GetCampaignAssetRequest,
  GetCampaignAssetResponse,
  GetCampaignRequest,
  GetCampaignResponse,
  GetCampaignTemplateRequest,
  GetCampaignTemplateResponse,
  InternalServerException,
  ListCampaignAssetsRequest,
  ListCampaignAssetsResponse,
  ListCampaignsRequest,
  ListCampaignsResponse,
  ListSocialConnectionsRequest,
  ListSocialConnectionsResponse,
  ListTagsForResourceRequest,
  ListTagsForResourceResponse,
  ResourceNotFoundException,
  SearchCampaignTemplatesRequest,
  SearchCampaignTemplatesResponse,
  ServiceQuotaExceededException,
  StartCampaignAssetActivationTaskRequest,
  StartCampaignAssetActivationTaskResponse,
  StartCampaignAssetExportTaskRequest,
  StartCampaignAssetExportTaskResponse,
  TagResourceRequest,
  TagResourceResponse,
  ThrottlingException,
  UntagResourceRequest,
  UntagResourceResponse,
  UpdateCampaignAssetRequest,
  UpdateCampaignAssetResponse,
  UpdateCampaignRequest,
  UpdateCampaignResponse,
  ValidationException,
} from "./schemas.js";

export const partnerCentralMarketingService: AwsServiceDefinition = {
  service: "com.amazonaws.partnercentralmarketing#AWSPartnerDemandGenerator",
  version: "2026-05-31",
  protocol: "rpcv2Cbor",
  signingName: "partnercentral-marketing",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://partnercentral-marketing.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://partnercentral-marketing.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://partnercentral-marketing.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://partnercentral-marketing.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://partnercentral-marketing.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://partnercentral-marketing.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://partnercentral-marketing-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://partnercentral-marketing-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://partnercentral-marketing-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://partnercentral-marketing-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://partnercentral-marketing-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://partnercentral-marketing-fips.{region}.api.amazonwebservices.eu",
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
      },
    ],
  },
};

const partnerCentralMarketingErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const partnerCentralMarketingErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const partnerCentralMarketingErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const partnerCentralMarketingErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const partnerCentralMarketingErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: ThrottlingException,
};

const partnerCentralMarketingErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: InternalServerException,
};

const partnerCentralMarketingErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const batchCreateCampaignAssetOperation = () =>
  ({
    name: "BatchCreateCampaignAsset",
    method: "POST",
    path: "/service/AWSPartnerDemandGenerator/operation/BatchCreateCampaignAsset",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(BatchCreateCampaignAssetRequest) },
    input: BatchCreateCampaignAssetRequest,
    output: awsCborPayload(BatchCreateCampaignAssetResponse),
    errors: [
      partnerCentralMarketingErrorValidationException,
      partnerCentralMarketingErrorAccessDeniedException,
      partnerCentralMarketingErrorResourceNotFoundException,
      partnerCentralMarketingErrorConflictException,
      partnerCentralMarketingErrorThrottlingException,
      partnerCentralMarketingErrorInternalServerException,
    ],
  }) as const;

const createCampaignOperation = () =>
  ({
    name: "CreateCampaign",
    method: "POST",
    path: "/service/AWSPartnerDemandGenerator/operation/CreateCampaign",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: { payload: awsCborPayload(CreateCampaignRequest) },
    input: CreateCampaignRequest,
    output: awsCborPayload(CreateCampaignResponse),
    errors: [
      partnerCentralMarketingErrorValidationException,
      partnerCentralMarketingErrorServiceQuotaExceededException,
      partnerCentralMarketingErrorAccessDeniedException,
      partnerCentralMarketingErrorResourceNotFoundException,
      partnerCentralMarketingErrorConflictException,
      partnerCentralMarketingErrorThrottlingException,
      partnerCentralMarketingErrorInternalServerException,
    ],
  }) as const;

const createSocialConnectionAuthorizationUrlOperation = () =>
  ({
    name: "CreateSocialConnectionAuthorizationUrl",
    method: "POST",
    path: "/service/AWSPartnerDemandGenerator/operation/CreateSocialConnectionAuthorizationUrl",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: {
      payload: awsCborPayload(CreateSocialConnectionAuthorizationUrlRequest),
    },
    input: CreateSocialConnectionAuthorizationUrlRequest,
    output: awsCborPayload(CreateSocialConnectionAuthorizationUrlResponse),
    errors: [
      partnerCentralMarketingErrorValidationException,
      partnerCentralMarketingErrorAccessDeniedException,
      partnerCentralMarketingErrorThrottlingException,
      partnerCentralMarketingErrorInternalServerException,
    ],
  }) as const;

const deactivateCampaignAssetOperation = () =>
  ({
    name: "DeactivateCampaignAsset",
    method: "POST",
    path: "/service/AWSPartnerDemandGenerator/operation/DeactivateCampaignAsset",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(DeactivateCampaignAssetRequest) },
    input: DeactivateCampaignAssetRequest,
    output: awsCborPayload(DeactivateCampaignAssetResponse),
    errors: [
      partnerCentralMarketingErrorValidationException,
      partnerCentralMarketingErrorAccessDeniedException,
      partnerCentralMarketingErrorResourceNotFoundException,
      partnerCentralMarketingErrorConflictException,
      partnerCentralMarketingErrorThrottlingException,
      partnerCentralMarketingErrorInternalServerException,
    ],
  }) as const;

const deleteCampaignOperation = () =>
  ({
    name: "DeleteCampaign",
    method: "POST",
    path: "/service/AWSPartnerDemandGenerator/operation/DeleteCampaign",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(DeleteCampaignRequest) },
    input: DeleteCampaignRequest,
    output: Empty(200),
    errors: [
      partnerCentralMarketingErrorValidationException,
      partnerCentralMarketingErrorAccessDeniedException,
      partnerCentralMarketingErrorResourceNotFoundException,
      partnerCentralMarketingErrorConflictException,
      partnerCentralMarketingErrorThrottlingException,
      partnerCentralMarketingErrorInternalServerException,
    ],
  }) as const;

const deleteCampaignAssetOperation = () =>
  ({
    name: "DeleteCampaignAsset",
    method: "POST",
    path: "/service/AWSPartnerDemandGenerator/operation/DeleteCampaignAsset",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(DeleteCampaignAssetRequest) },
    input: DeleteCampaignAssetRequest,
    output: Empty(200),
    errors: [
      partnerCentralMarketingErrorValidationException,
      partnerCentralMarketingErrorAccessDeniedException,
      partnerCentralMarketingErrorResourceNotFoundException,
      partnerCentralMarketingErrorConflictException,
      partnerCentralMarketingErrorThrottlingException,
      partnerCentralMarketingErrorInternalServerException,
    ],
  }) as const;

const deleteSocialConnectionOperation = () =>
  ({
    name: "DeleteSocialConnection",
    method: "POST",
    path: "/service/AWSPartnerDemandGenerator/operation/DeleteSocialConnection",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: { payload: awsCborPayload(DeleteSocialConnectionRequest) },
    input: DeleteSocialConnectionRequest,
    output: Empty(200),
    errors: [
      partnerCentralMarketingErrorValidationException,
      partnerCentralMarketingErrorAccessDeniedException,
      partnerCentralMarketingErrorThrottlingException,
      partnerCentralMarketingErrorInternalServerException,
    ],
  }) as const;

const getCampaignOperation = () =>
  ({
    name: "GetCampaign",
    method: "POST",
    path: "/service/AWSPartnerDemandGenerator/operation/GetCampaign",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(GetCampaignRequest) },
    input: GetCampaignRequest,
    output: awsCborPayload(GetCampaignResponse),
    errors: [
      partnerCentralMarketingErrorValidationException,
      partnerCentralMarketingErrorAccessDeniedException,
      partnerCentralMarketingErrorResourceNotFoundException,
      partnerCentralMarketingErrorThrottlingException,
      partnerCentralMarketingErrorInternalServerException,
    ],
  }) as const;

const getCampaignAssetOperation = () =>
  ({
    name: "GetCampaignAsset",
    method: "POST",
    path: "/service/AWSPartnerDemandGenerator/operation/GetCampaignAsset",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(GetCampaignAssetRequest) },
    input: GetCampaignAssetRequest,
    output: awsCborPayload(GetCampaignAssetResponse),
    errors: [
      partnerCentralMarketingErrorValidationException,
      partnerCentralMarketingErrorAccessDeniedException,
      partnerCentralMarketingErrorResourceNotFoundException,
      partnerCentralMarketingErrorThrottlingException,
      partnerCentralMarketingErrorInternalServerException,
    ],
  }) as const;

const getCampaignAssetActivationTaskOperation = () =>
  ({
    name: "GetCampaignAssetActivationTask",
    method: "POST",
    path: "/service/AWSPartnerDemandGenerator/operation/GetCampaignAssetActivationTask",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: {
      payload: awsCborPayload(GetCampaignAssetActivationTaskRequest),
    },
    input: GetCampaignAssetActivationTaskRequest,
    output: awsCborPayload(GetCampaignAssetActivationTaskResponse),
    errors: [
      partnerCentralMarketingErrorValidationException,
      partnerCentralMarketingErrorAccessDeniedException,
      partnerCentralMarketingErrorResourceNotFoundException,
      partnerCentralMarketingErrorThrottlingException,
      partnerCentralMarketingErrorInternalServerException,
    ],
  }) as const;

const getCampaignAssetExportTaskOperation = () =>
  ({
    name: "GetCampaignAssetExportTask",
    method: "POST",
    path: "/service/AWSPartnerDemandGenerator/operation/GetCampaignAssetExportTask",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: {
      payload: awsCborPayload(GetCampaignAssetExportTaskRequest),
    },
    input: GetCampaignAssetExportTaskRequest,
    output: awsCborPayload(GetCampaignAssetExportTaskResponse),
    errors: [
      partnerCentralMarketingErrorValidationException,
      partnerCentralMarketingErrorAccessDeniedException,
      partnerCentralMarketingErrorResourceNotFoundException,
      partnerCentralMarketingErrorThrottlingException,
      partnerCentralMarketingErrorInternalServerException,
    ],
  }) as const;

const getCampaignTemplateOperation = () =>
  ({
    name: "GetCampaignTemplate",
    method: "POST",
    path: "/service/AWSPartnerDemandGenerator/operation/GetCampaignTemplate",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(GetCampaignTemplateRequest) },
    input: GetCampaignTemplateRequest,
    output: awsCborPayload(GetCampaignTemplateResponse),
    errors: [
      partnerCentralMarketingErrorValidationException,
      partnerCentralMarketingErrorAccessDeniedException,
      partnerCentralMarketingErrorResourceNotFoundException,
      partnerCentralMarketingErrorThrottlingException,
      partnerCentralMarketingErrorInternalServerException,
    ],
  }) as const;

const listCampaignAssetsOperation = () =>
  ({
    name: "ListCampaignAssets",
    method: "POST",
    path: "/service/AWSPartnerDemandGenerator/operation/ListCampaignAssets",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: { payload: awsCborPayload(ListCampaignAssetsRequest) },
    input: ListCampaignAssetsRequest,
    output: awsCborPayload(ListCampaignAssetsResponse),
    errors: [
      partnerCentralMarketingErrorValidationException,
      partnerCentralMarketingErrorAccessDeniedException,
      partnerCentralMarketingErrorResourceNotFoundException,
      partnerCentralMarketingErrorThrottlingException,
      partnerCentralMarketingErrorInternalServerException,
    ],
  }) as const;

const listCampaignsOperation = () =>
  ({
    name: "ListCampaigns",
    method: "POST",
    path: "/service/AWSPartnerDemandGenerator/operation/ListCampaigns",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: { payload: awsCborPayload(ListCampaignsRequest) },
    input: ListCampaignsRequest,
    output: awsCborPayload(ListCampaignsResponse),
    errors: [
      partnerCentralMarketingErrorValidationException,
      partnerCentralMarketingErrorAccessDeniedException,
      partnerCentralMarketingErrorThrottlingException,
      partnerCentralMarketingErrorInternalServerException,
    ],
  }) as const;

const listSocialConnectionsOperation = () =>
  ({
    name: "ListSocialConnections",
    method: "POST",
    path: "/service/AWSPartnerDemandGenerator/operation/ListSocialConnections",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: { payload: awsCborPayload(ListSocialConnectionsRequest) },
    input: ListSocialConnectionsRequest,
    output: awsCborPayload(ListSocialConnectionsResponse),
    errors: [
      partnerCentralMarketingErrorValidationException,
      partnerCentralMarketingErrorAccessDeniedException,
      partnerCentralMarketingErrorThrottlingException,
      partnerCentralMarketingErrorInternalServerException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/service/AWSPartnerDemandGenerator/operation/ListTagsForResource",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(ListTagsForResourceRequest) },
    input: ListTagsForResourceRequest,
    output: awsCborPayload(ListTagsForResourceResponse),
    errors: [
      partnerCentralMarketingErrorValidationException,
      partnerCentralMarketingErrorAccessDeniedException,
      partnerCentralMarketingErrorResourceNotFoundException,
      partnerCentralMarketingErrorThrottlingException,
      partnerCentralMarketingErrorInternalServerException,
    ],
  }) as const;

const searchCampaignTemplatesOperation = () =>
  ({
    name: "SearchCampaignTemplates",
    method: "POST",
    path: "/service/AWSPartnerDemandGenerator/operation/SearchCampaignTemplates",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: { payload: awsCborPayload(SearchCampaignTemplatesRequest) },
    input: SearchCampaignTemplatesRequest,
    output: awsCborPayload(SearchCampaignTemplatesResponse),
    errors: [
      partnerCentralMarketingErrorValidationException,
      partnerCentralMarketingErrorAccessDeniedException,
      partnerCentralMarketingErrorThrottlingException,
      partnerCentralMarketingErrorInternalServerException,
    ],
  }) as const;

const startCampaignAssetActivationTaskOperation = () =>
  ({
    name: "StartCampaignAssetActivationTask",
    method: "POST",
    path: "/service/AWSPartnerDemandGenerator/operation/StartCampaignAssetActivationTask",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: awsCborPayload(StartCampaignAssetActivationTaskRequest),
    },
    input: StartCampaignAssetActivationTaskRequest,
    output: awsCborPayload(StartCampaignAssetActivationTaskResponse),
    errors: [
      partnerCentralMarketingErrorValidationException,
      partnerCentralMarketingErrorAccessDeniedException,
      partnerCentralMarketingErrorResourceNotFoundException,
      partnerCentralMarketingErrorConflictException,
      partnerCentralMarketingErrorThrottlingException,
      partnerCentralMarketingErrorInternalServerException,
    ],
  }) as const;

const startCampaignAssetExportTaskOperation = () =>
  ({
    name: "StartCampaignAssetExportTask",
    method: "POST",
    path: "/service/AWSPartnerDemandGenerator/operation/StartCampaignAssetExportTask",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: awsCborPayload(StartCampaignAssetExportTaskRequest),
    },
    input: StartCampaignAssetExportTaskRequest,
    output: awsCborPayload(StartCampaignAssetExportTaskResponse),
    errors: [
      partnerCentralMarketingErrorValidationException,
      partnerCentralMarketingErrorAccessDeniedException,
      partnerCentralMarketingErrorResourceNotFoundException,
      partnerCentralMarketingErrorThrottlingException,
      partnerCentralMarketingErrorInternalServerException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/service/AWSPartnerDemandGenerator/operation/TagResource",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(TagResourceRequest) },
    input: TagResourceRequest,
    output: awsCborPayload(TagResourceResponse),
    errors: [
      partnerCentralMarketingErrorValidationException,
      partnerCentralMarketingErrorServiceQuotaExceededException,
      partnerCentralMarketingErrorAccessDeniedException,
      partnerCentralMarketingErrorResourceNotFoundException,
      partnerCentralMarketingErrorConflictException,
      partnerCentralMarketingErrorThrottlingException,
      partnerCentralMarketingErrorInternalServerException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/service/AWSPartnerDemandGenerator/operation/UntagResource",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(UntagResourceRequest) },
    input: UntagResourceRequest,
    output: awsCborPayload(UntagResourceResponse),
    errors: [
      partnerCentralMarketingErrorValidationException,
      partnerCentralMarketingErrorAccessDeniedException,
      partnerCentralMarketingErrorResourceNotFoundException,
      partnerCentralMarketingErrorConflictException,
      partnerCentralMarketingErrorThrottlingException,
      partnerCentralMarketingErrorInternalServerException,
    ],
  }) as const;

const updateCampaignOperation = () =>
  ({
    name: "UpdateCampaign",
    method: "POST",
    path: "/service/AWSPartnerDemandGenerator/operation/UpdateCampaign",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: { payload: awsCborPayload(UpdateCampaignRequest) },
    input: UpdateCampaignRequest,
    output: awsCborPayload(UpdateCampaignResponse),
    errors: [
      partnerCentralMarketingErrorValidationException,
      partnerCentralMarketingErrorAccessDeniedException,
      partnerCentralMarketingErrorResourceNotFoundException,
      partnerCentralMarketingErrorConflictException,
      partnerCentralMarketingErrorThrottlingException,
      partnerCentralMarketingErrorInternalServerException,
    ],
  }) as const;

const updateCampaignAssetOperation = () =>
  ({
    name: "UpdateCampaignAsset",
    method: "POST",
    path: "/service/AWSPartnerDemandGenerator/operation/UpdateCampaignAsset",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: { payload: awsCborPayload(UpdateCampaignAssetRequest) },
    input: UpdateCampaignAssetRequest,
    output: awsCborPayload(UpdateCampaignAssetResponse),
    errors: [
      partnerCentralMarketingErrorValidationException,
      partnerCentralMarketingErrorAccessDeniedException,
      partnerCentralMarketingErrorResourceNotFoundException,
      partnerCentralMarketingErrorConflictException,
      partnerCentralMarketingErrorThrottlingException,
      partnerCentralMarketingErrorInternalServerException,
    ],
  }) as const;

/** Instantiates one or more of the campaign template's blueprints as assets of this campaign. The only asset-create operation: DG-038 deleted the singular CreateCampaignAsset, and AWS Batch Operations makes exposing a singular alongside a batch optional ("which MAY actually be exposed in addition"). It also replaced kit instantiation -- CreateCampaign creates zero assets, so this is the only path by which an asset comes into existence. Errors here are whole-request only, and nothing is written when one is thrown. Per-entry failures ride in the response's `Errors` list with a 200. ServiceQuotaExceededException is deliberately absent: a campaign holds at most one asset per blueprint (I-15), so the ceiling is the size of the bound kit and a request of unique valid entries cannot exceed it. */
export const makeBatchCreateCampaignAsset = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralMarketingService)(
      batchCreateCampaignAssetOperation(),
    ),
  );

/** Creates a new marketing campaign. Returns the identity of the new campaign, not the campaign. Growing a response is backward compatible and shrinking one is not, and the caller's next step is a `GetCampaign` anyway — a write that supplies an audience cannot report its scan verdict, because that is decided after it commits. */
export const makeCreateCampaign = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralMarketingService)(
      createCampaignOperation(),
    ),
  );

/** Creates a single-use URL the partner visits to authorize publishing on a platform. Serves a first connect, connecting a further account, and re-authorizing an expired one: consenting with an account that is already connected re-authorizes that connection and keeps its id; any other account adds a connection. Poll ListSocialConnections for the outcome. Deliberately not idempotent and takes no client token: every call must mint a fresh single-use URL, so replaying a cached response would hand back a dead one. */
export const makeCreateSocialConnectionAuthorizationUrl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralMarketingService)(
      createSocialConnectionAuthorizationUrlOperation(),
    ),
  );

/** Stops a live campaign asset: an email's scheduled send is withdrawn, a social post is removed before it publishes. On a completed campaign, it also removes a published document, banner or landing page. Synchronous, and safe to repeat. Does not delete the asset record, so a stopped email or social post can be started again. Not every asset can be stopped, and the reasons differ in kind. An email that has begun sending **cannot** be recalled: the send is gone. A document, a banner or a landing page is **refused** with `ASSET_NOT_DEACTIVATABLE` until the campaign has completed (the UTC date is after its `EndOn`). Until then the partner fixes one in place by updating it and activating it again, which keeps its URL, so every email that already linked to it keeps working. Once the campaign has completed, the removal is permanent, because a completed campaign can't activate anything again: - A document's published PDF is deleted. Its URL stops serving within about a minute (the CDN revalidates), and `PublicUrl` is no longer returned. Anything that linked to it, such as a landing page's download button or a sent email, reaches an error page. The export still contains the document. - A banner's or landing page's published object is taken down at the delivery platform, and the images the partner put on it are deleted. A landing page stops capturing leads, and its `PublicUrl` is no longer returned. A partner site that embedded a banner shows nothing there. The platform's own CDN can keep serving a copy a visitor already cached, which collects nothing. A landing page and a document it links to can be removed in either order. */
export const makeDeactivateCampaignAsset = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralMarketingService)(
      deactivateCampaignAssetOperation(),
    ),
  );

/** Permanently deletes a campaign, its assets and their stored files. A hard delete with no undo: the campaign leaves ListCampaigns and every read of it returns ResourceNotFoundException. Its tags are removed with it. Refused with ConflictException while the campaign has a live asset (`CAMPAIGN_HAS_ACTIVE_ASSETS`), because deleting the record would orphan what the delivery platform still serves or sends: deactivate those assets first. Also refused while an activation task is running (`CAMPAIGN_ACTIVATION_IN_PROGRESS`). A completed campaign can be deleted. Idempotent in effect: deleting a campaign that is already gone returns ResourceNotFoundException, and nothing is left behind by a retry. Success means AWS accepted the request. */
export const makeDeleteCampaign = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralMarketingService)(
      deleteCampaignOperation(),
    ),
  );

/** Permanently deletes a campaign asset. Success means AWS accepted the request. */
export const makeDeleteCampaignAsset = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralMarketingService)(
      deleteCampaignAssetOperation(),
    ),
  );

/** Revokes and deletes one social connection; other connections on the same platform are untouched. Idempotent: deleting an unknown or already-deleted connection succeeds rather than returning a not-found error. Success means AWS accepted the request. */
export const makeDeleteSocialConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralMarketingService)(
      deleteSocialConnectionOperation(),
    ),
  );

/** Retrieves a campaign by its identifier. */
export const makeGetCampaign = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralMarketingService)(getCampaignOperation()),
  );

/** Retrieves an asset by its identifier. */
export const makeGetCampaignAsset = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralMarketingService)(
      getCampaignAssetOperation(),
    ),
  );

/** Reads a campaign's current activation task. Keyed on the **campaign**, with no task identifier, because a campaign has at most one activation task: runs are serialised, so there is no collection to address into. The caller always holds the task id anyway, because Start returned it — the id is a correlation value, not an address. Returns the campaign's most recent task. A new task overwrites the previous one, so this is not a history: the durable per-asset record is on the assets themselves. Returns ResourceNotFoundException when the campaign has never had a task, or when its last one has expired. */
export const makeGetCampaignAssetActivationTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralMarketingService)(
      getCampaignAssetActivationTaskOperation(),
    ),
  );

/** Retrieves a campaign asset export task by its identifier, reporting its status and, when the task is COMPLETED, a freshly minted short-lived presigned URL for downloading the ZIP archive. The download URL is minted on each call and is valid for at most 15 minutes; clients should download promptly rather than caching it. When the task has FAILED, FailureReason explains why. Poll this operation (roughly every 2-5 seconds) until the task reaches a terminal state. */
export const makeGetCampaignAssetExportTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralMarketingService)(
      getCampaignAssetExportTaskOperation(),
    ),
  );

/** Retrieves full detail of one campaign template, including its ordered asset templates with their field schema and layout previews. */
export const makeGetCampaignTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralMarketingService)(
      getCampaignTemplateOperation(),
    ),
  );

/** Lists assets for a campaign with pagination. This call returns one page. Use listCampaignAssetsPages to read subsequent pages. */
export const makeListCampaignAssets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralMarketingService)(
      listCampaignAssetsOperation(),
    ),
  );

/** Lists campaigns with optional filters and pagination. This call returns one page. Use listCampaignsPages to read subsequent pages. */
export const makeListCampaigns = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralMarketingService)(listCampaignsOperation()),
  );

/** Lists the partner's social connections, optionally filtered by platform. This call returns one page. Use listSocialConnectionsPages to read subsequent pages. */
export const makeListSocialConnections = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralMarketingService)(
      listSocialConnectionsOperation(),
    ),
  );

/** Lists the tags applied to a Partner Central Marketing resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralMarketingService)(
      listTagsForResourceOperation(),
    ),
  );

/** Searches and browses the AWS-authored campaign template catalog. With no SearchText it returns the whole catalog in the default order, so browse and keyword search share one shape; GetCampaignTemplate reads one template. This call returns one page. Use searchCampaignTemplatesPages to read subsequent pages. */
export const makeSearchCampaignTemplates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralMarketingService)(
      searchCampaignTemplatesOperation(),
    ),
  );

/** Activates 1–25 of a campaign's assets as one ordered unit, and returns a task to poll. Takes a **list** because the service owns the ordering. Assets link to one another by URL — an email's call-to-action carries the landing page's URL, the landing page's download field carries the document's — and a URL does not exist until the asset it points at is activated. Those edges are derived by the service from the campaign's pinned template, so reconstructing and topologically sorting them is work the service has already done, and getting it wrong arms an email with a dead link. Name every asset you want live and the service sequences them; "activate everything" is the list with every id in it, which ListCampaignAssets already gave you. Asynchronous, because activating an asset installs or arms behaviour that runs later and an email activation bulk-loads its audience into the delivery platform. Everything decidable **without** a write to the delivery platform is evaluated before this returns; everything else lands on the task. A refusal that applies to one asset does not fail the request: that asset is on the task already FAILED, with its reason, and the rest run. A refusal that applies to the whole request — a malformed list, an unknown campaign, another task already running on this campaign, this service's service-linked role being deleted (ConflictException `SERVICE_LINKED_ROLE_DELETION_IN_PROGRESS`), a campaign setting an asset in the request needs (ValidationException `CAMPAIGN_INCOMPLETE`), a campaign sender that no longer passes `CreateCampaign`'s sender rules while the request names an email (ValidationException with no `FieldList`, whose message ends with one `Reason: ` token per failed rule: `PATTERN_MISMATCH`, `SENDER_DOMAIN_NOT_ALLIANCE_LEAD`, or `SENDER_DOMAIN_DKIM_MISSING` and/or `SENDER_DOMAIN_DMARC_MISSING`) — is thrown, and nothing starts. One task runs on a campaign at a time. A second concurrent call is refused with ConflictException / CAMPAIGN_ACTIVATION_IN_PROGRESS, whose `ResourceId` names the task already holding the campaign. Two tasks over *disjoint* asset sets are refused too: the guard is deliberately campaign-wide, because overlapping runs made the per-asset status misleading rather than merely contended. */
export const makeStartCampaignAssetActivationTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralMarketingService)(
      startCampaignAssetActivationTaskOperation(),
    ),
  );

/** Starts an asynchronous task that packages a campaign's assets into a single downloadable ZIP archive. Fire-and-return: the campaign is validated (it must exist and not be cancelled), a task record is persisted, an asynchronous execution is started, and the task id is returned with status IN_PROGRESS. This operation does not inspect assets — all resolution, exclusion, and failure are determined by the execution and surfaced only by GetCampaignAssetExportTask. Every campaign is exportable, including one never activated, because renderable assets are composed on demand at export time rather than requiring finished, launched deliverables. */
export const makeStartCampaignAssetExportTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralMarketingService)(
      startCampaignAssetExportTaskOperation(),
    ),
  );

/** Adds or replaces tags on a Partner Central Marketing resource. Idempotent: applying a tag that is already present with the same value is a no-op, and supplying a key that already exists replaces its value. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralMarketingService)(tagResourceOperation()),
  );

/** Removes tags from a Partner Central Marketing resource. Idempotent: removing a key that is not present succeeds. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralMarketingService)(untagResourceOperation()),
  );

/** Edits a campaign in place. Partial update: an omitted field is left unchanged, which is the standard meaning of an `Update` verb — a full replacement would be a `Put`. Change-only, with no way to clear a field back to empty, because the campaign's file members cannot round-trip: they are written as an `s3://` reference and read back as a URL or as metadata, so a replacement payload could not resend an unchanged recipient list without re-uploading it. Refused while an activation task runs (`CAMPAIGN_ACTIVATION_IN_PROGRESS`) and once the campaign is completed (`CAMPAIGN_COMPLETED`, the UTC date is after its `EndOn`). Last-writer-wins, with no concurrency token: this is low-contention metadata owned by one partner. */
export const makeUpdateCampaign = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralMarketingService)(
      updateCampaignOperation(),
    ),
  );

/** Updates an asset's field values, layout or send time. Refused with `ConflictException` while the campaign's running activation task still owns the asset (`ASSET_START_IN_PROGRESS`), and for a live email or social post (`ASSET_ALREADY_ACTIVE`): deactivate it first. */
export const makeUpdateCampaignAsset = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralMarketingService)(
      updateCampaignAssetOperation(),
    ),
  );

/** The makePartnerCentralMarketingClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makePartnerCentralMarketingClient = /* @__PURE__ */ map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(partnerCentralMarketingService);
    const bindOperationPages = aws.bindOperationPages(
      partnerCentralMarketingService,
    );
    const listCampaignAssetsOperationDefinition = listCampaignAssetsOperation();
    const listCampaignsOperationDefinition = listCampaignsOperation();
    const listSocialConnectionsOperationDefinition =
      listSocialConnectionsOperation();
    const searchCampaignTemplatesOperationDefinition =
      searchCampaignTemplatesOperation();
    return {
      /** Instantiates one or more of the campaign template's blueprints as assets of this campaign. The only asset-create operation: DG-038 deleted the singular CreateCampaignAsset, and AWS Batch Operations makes exposing a singular alongside a batch optional ("which MAY actually be exposed in addition"). It also replaced kit instantiation -- CreateCampaign creates zero assets, so this is the only path by which an asset comes into existence. Errors here are whole-request only, and nothing is written when one is thrown. Per-entry failures ride in the response's `Errors` list with a 200. ServiceQuotaExceededException is deliberately absent: a campaign holds at most one asset per blueprint (I-15), so the ceiling is the size of the bound kit and a request of unique valid entries cannot exceed it. */
      batchCreateCampaignAsset: bindOperation(
        batchCreateCampaignAssetOperation(),
      ),
      /** Creates a new marketing campaign. Returns the identity of the new campaign, not the campaign. Growing a response is backward compatible and shrinking one is not, and the caller's next step is a `GetCampaign` anyway — a write that supplies an audience cannot report its scan verdict, because that is decided after it commits. */
      createCampaign: bindOperation(createCampaignOperation()),
      /** Creates a single-use URL the partner visits to authorize publishing on a platform. Serves a first connect, connecting a further account, and re-authorizing an expired one: consenting with an account that is already connected re-authorizes that connection and keeps its id; any other account adds a connection. Poll ListSocialConnections for the outcome. Deliberately not idempotent and takes no client token: every call must mint a fresh single-use URL, so replaying a cached response would hand back a dead one. */
      createSocialConnectionAuthorizationUrl: bindOperation(
        createSocialConnectionAuthorizationUrlOperation(),
      ),
      /** Stops a live campaign asset: an email's scheduled send is withdrawn, a social post is removed before it publishes. On a completed campaign, it also removes a published document, banner or landing page. Synchronous, and safe to repeat. Does not delete the asset record, so a stopped email or social post can be started again. Not every asset can be stopped, and the reasons differ in kind. An email that has begun sending **cannot** be recalled: the send is gone. A document, a banner or a landing page is **refused** with `ASSET_NOT_DEACTIVATABLE` until the campaign has completed (the UTC date is after its `EndOn`). Until then the partner fixes one in place by updating it and activating it again, which keeps its URL, so every email that already linked to it keeps working. Once the campaign has completed, the removal is permanent, because a completed campaign can't activate anything again: - A document's published PDF is deleted. Its URL stops serving within about a minute (the CDN revalidates), and `PublicUrl` is no longer returned. Anything that linked to it, such as a landing page's download button or a sent email, reaches an error page. The export still contains the document. - A banner's or landing page's published object is taken down at the delivery platform, and the images the partner put on it are deleted. A landing page stops capturing leads, and its `PublicUrl` is no longer returned. A partner site that embedded a banner shows nothing there. The platform's own CDN can keep serving a copy a visitor already cached, which collects nothing. A landing page and a document it links to can be removed in either order. */
      deactivateCampaignAsset: bindOperation(
        deactivateCampaignAssetOperation(),
      ),
      /** Permanently deletes a campaign, its assets and their stored files. A hard delete with no undo: the campaign leaves ListCampaigns and every read of it returns ResourceNotFoundException. Its tags are removed with it. Refused with ConflictException while the campaign has a live asset (`CAMPAIGN_HAS_ACTIVE_ASSETS`), because deleting the record would orphan what the delivery platform still serves or sends: deactivate those assets first. Also refused while an activation task is running (`CAMPAIGN_ACTIVATION_IN_PROGRESS`). A completed campaign can be deleted. Idempotent in effect: deleting a campaign that is already gone returns ResourceNotFoundException, and nothing is left behind by a retry. Success means AWS accepted the request. */
      deleteCampaign: bindOperation(deleteCampaignOperation()),
      /** Permanently deletes a campaign asset. Success means AWS accepted the request. */
      deleteCampaignAsset: bindOperation(deleteCampaignAssetOperation()),
      /** Revokes and deletes one social connection; other connections on the same platform are untouched. Idempotent: deleting an unknown or already-deleted connection succeeds rather than returning a not-found error. Success means AWS accepted the request. */
      deleteSocialConnection: bindOperation(deleteSocialConnectionOperation()),
      /** Retrieves a campaign by its identifier. */
      getCampaign: bindOperation(getCampaignOperation()),
      /** Retrieves an asset by its identifier. */
      getCampaignAsset: bindOperation(getCampaignAssetOperation()),
      /** Reads a campaign's current activation task. Keyed on the **campaign**, with no task identifier, because a campaign has at most one activation task: runs are serialised, so there is no collection to address into. The caller always holds the task id anyway, because Start returned it — the id is a correlation value, not an address. Returns the campaign's most recent task. A new task overwrites the previous one, so this is not a history: the durable per-asset record is on the assets themselves. Returns ResourceNotFoundException when the campaign has never had a task, or when its last one has expired. */
      getCampaignAssetActivationTask: bindOperation(
        getCampaignAssetActivationTaskOperation(),
      ),
      /** Retrieves a campaign asset export task by its identifier, reporting its status and, when the task is COMPLETED, a freshly minted short-lived presigned URL for downloading the ZIP archive. The download URL is minted on each call and is valid for at most 15 minutes; clients should download promptly rather than caching it. When the task has FAILED, FailureReason explains why. Poll this operation (roughly every 2-5 seconds) until the task reaches a terminal state. */
      getCampaignAssetExportTask: bindOperation(
        getCampaignAssetExportTaskOperation(),
      ),
      /** Retrieves full detail of one campaign template, including its ordered asset templates with their field schema and layout previews. */
      getCampaignTemplate: bindOperation(getCampaignTemplateOperation()),
      /** Lists assets for a campaign with pagination. This call returns one page. Use listCampaignAssetsPages to read subsequent pages. */
      listCampaignAssets: bindOperation(listCampaignAssetsOperationDefinition),
      /** Lists campaigns with optional filters and pagination. This call returns one page. Use listCampaignsPages to read subsequent pages. */
      listCampaigns: bindOperation(listCampaignsOperationDefinition),
      /** Lists the partner's social connections, optionally filtered by platform. This call returns one page. Use listSocialConnectionsPages to read subsequent pages. */
      listSocialConnections: bindOperation(
        listSocialConnectionsOperationDefinition,
      ),
      /** Lists the tags applied to a Partner Central Marketing resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Searches and browses the AWS-authored campaign template catalog. With no SearchText it returns the whole catalog in the default order, so browse and keyword search share one shape; GetCampaignTemplate reads one template. This call returns one page. Use searchCampaignTemplatesPages to read subsequent pages. */
      searchCampaignTemplates: bindOperation(
        searchCampaignTemplatesOperationDefinition,
      ),
      /** Activates 1–25 of a campaign's assets as one ordered unit, and returns a task to poll. Takes a **list** because the service owns the ordering. Assets link to one another by URL — an email's call-to-action carries the landing page's URL, the landing page's download field carries the document's — and a URL does not exist until the asset it points at is activated. Those edges are derived by the service from the campaign's pinned template, so reconstructing and topologically sorting them is work the service has already done, and getting it wrong arms an email with a dead link. Name every asset you want live and the service sequences them; "activate everything" is the list with every id in it, which ListCampaignAssets already gave you. Asynchronous, because activating an asset installs or arms behaviour that runs later and an email activation bulk-loads its audience into the delivery platform. Everything decidable **without** a write to the delivery platform is evaluated before this returns; everything else lands on the task. A refusal that applies to one asset does not fail the request: that asset is on the task already FAILED, with its reason, and the rest run. A refusal that applies to the whole request — a malformed list, an unknown campaign, another task already running on this campaign, this service's service-linked role being deleted (ConflictException `SERVICE_LINKED_ROLE_DELETION_IN_PROGRESS`), a campaign setting an asset in the request needs (ValidationException `CAMPAIGN_INCOMPLETE`), a campaign sender that no longer passes `CreateCampaign`'s sender rules while the request names an email (ValidationException with no `FieldList`, whose message ends with one `Reason: ` token per failed rule: `PATTERN_MISMATCH`, `SENDER_DOMAIN_NOT_ALLIANCE_LEAD`, or `SENDER_DOMAIN_DKIM_MISSING` and/or `SENDER_DOMAIN_DMARC_MISSING`) — is thrown, and nothing starts. One task runs on a campaign at a time. A second concurrent call is refused with ConflictException / CAMPAIGN_ACTIVATION_IN_PROGRESS, whose `ResourceId` names the task already holding the campaign. Two tasks over *disjoint* asset sets are refused too: the guard is deliberately campaign-wide, because overlapping runs made the per-asset status misleading rather than merely contended. */
      startCampaignAssetActivationTask: bindOperation(
        startCampaignAssetActivationTaskOperation(),
      ),
      /** Starts an asynchronous task that packages a campaign's assets into a single downloadable ZIP archive. Fire-and-return: the campaign is validated (it must exist and not be cancelled), a task record is persisted, an asynchronous execution is started, and the task id is returned with status IN_PROGRESS. This operation does not inspect assets — all resolution, exclusion, and failure are determined by the execution and surfaced only by GetCampaignAssetExportTask. Every campaign is exportable, including one never activated, because renderable assets are composed on demand at export time rather than requiring finished, launched deliverables. */
      startCampaignAssetExportTask: bindOperation(
        startCampaignAssetExportTaskOperation(),
      ),
      /** Adds or replaces tags on a Partner Central Marketing resource. Idempotent: applying a tag that is already present with the same value is a no-op, and supplying a key that already exists replaces its value. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes tags from a Partner Central Marketing resource. Idempotent: removing a key that is not present succeeds. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Edits a campaign in place. Partial update: an omitted field is left unchanged, which is the standard meaning of an `Update` verb — a full replacement would be a `Put`. Change-only, with no way to clear a field back to empty, because the campaign's file members cannot round-trip: they are written as an `s3://` reference and read back as a URL or as metadata, so a replacement payload could not resend an unchanged recipient list without re-uploading it. Refused while an activation task runs (`CAMPAIGN_ACTIVATION_IN_PROGRESS`) and once the campaign is completed (`CAMPAIGN_COMPLETED`, the UTC date is after its `EndOn`). Last-writer-wins, with no concurrency token: this is low-contention metadata owned by one partner. */
      updateCampaign: bindOperation(updateCampaignOperation()),
      /** Updates an asset's field values, layout or send time. Refused with `ConflictException` while the campaign's running activation task still owns the asset (`ASSET_START_IN_PROGRESS`), and for a live email or social post (`ASSET_ALREADY_ACTIVE`): deactivate it first. */
      updateCampaignAsset: bindOperation(updateCampaignAssetOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCampaignAssetsPages: bindOperationPages(
        listCampaignAssetsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCampaignsPages: bindOperationPages(listCampaignsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSocialConnectionsPages: bindOperationPages(
        listSocialConnectionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      searchCampaignTemplatesPages: bindOperationPages(
        searchCampaignTemplatesOperationDefinition,
      ),
    };
  },
);
