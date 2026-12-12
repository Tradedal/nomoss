import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  AssociateContractRequest as Schemas_AssociateContractRequest,
  AssociateSourceViewsRequest as Schemas_AssociateSourceViewsRequest,
  AssociateSourceViewsResponse as Schemas_AssociateSourceViewsResponse,
  BillingViewHealthStatusException as Schemas_BillingViewHealthStatusException,
  CancelContractualInvestmentAttestationRequest as Schemas_CancelContractualInvestmentAttestationRequest,
  ConflictException as Schemas_ConflictException,
  CreateBillingViewRequest as Schemas_CreateBillingViewRequest,
  CreateBillingViewResponse as Schemas_CreateBillingViewResponse,
  CreateContractualInvestmentAttestationRequest as Schemas_CreateContractualInvestmentAttestationRequest,
  CreateContractualInvestmentAttestationResponse as Schemas_CreateContractualInvestmentAttestationResponse,
  DeleteBillingViewRequest as Schemas_DeleteBillingViewRequest,
  DeleteBillingViewResponse as Schemas_DeleteBillingViewResponse,
  DisassociateContractRequest as Schemas_DisassociateContractRequest,
  DisassociateSourceViewsRequest as Schemas_DisassociateSourceViewsRequest,
  DisassociateSourceViewsResponse as Schemas_DisassociateSourceViewsResponse,
  GetBillingPreferencesRequest as Schemas_GetBillingPreferencesRequest,
  GetBillingPreferencesResponse as Schemas_GetBillingPreferencesResponse,
  GetBillingViewRequest as Schemas_GetBillingViewRequest,
  GetBillingViewResponse as Schemas_GetBillingViewResponse,
  GetContractInformationRequest as Schemas_GetContractInformationRequest,
  GetContractInformationResponse as Schemas_GetContractInformationResponse,
  GetCreditAllocationHistoryRequest as Schemas_GetCreditAllocationHistoryRequest,
  GetCreditAllocationHistoryResponse as Schemas_GetCreditAllocationHistoryResponse,
  GetCreditsRequest as Schemas_GetCreditsRequest,
  GetCreditsResponse as Schemas_GetCreditsResponse,
  GetEnterpriseSupportChargeSummaryRequest as Schemas_GetEnterpriseSupportChargeSummaryRequest,
  GetEnterpriseSupportChargeSummaryResponse as Schemas_GetEnterpriseSupportChargeSummaryResponse,
  GetEnterpriseSupportContractDetailsRequest as Schemas_GetEnterpriseSupportContractDetailsRequest,
  GetEnterpriseSupportContractDetailsResponse as Schemas_GetEnterpriseSupportContractDetailsResponse,
  GetResourcePolicyRequest as Schemas_GetResourcePolicyRequest,
  GetResourcePolicyResponse as Schemas_GetResourcePolicyResponse,
  InternalServerException as Schemas_InternalServerException,
  ListBillingViewSegmentsRequest as Schemas_ListBillingViewSegmentsRequest,
  ListBillingViewSegmentsResponse as Schemas_ListBillingViewSegmentsResponse,
  ListBillingViewsRequest as Schemas_ListBillingViewsRequest,
  ListBillingViewsResponse as Schemas_ListBillingViewsResponse,
  ListBusinessSupportAccountChargesRequest as Schemas_ListBusinessSupportAccountChargesRequest,
  ListBusinessSupportAccountChargesResponse as Schemas_ListBusinessSupportAccountChargesResponse,
  ListBusinessSupportSubscriptionHistoryRequest as Schemas_ListBusinessSupportSubscriptionHistoryRequest,
  ListBusinessSupportSubscriptionHistoryResponse as Schemas_ListBusinessSupportSubscriptionHistoryResponse,
  ListContractsRequest as Schemas_ListContractsRequest,
  ListContractsResponse as Schemas_ListContractsResponse,
  ListContractualInvestmentAttestationsRequest as Schemas_ListContractualInvestmentAttestationsRequest,
  ListContractualInvestmentAttestationsResponse as Schemas_ListContractualInvestmentAttestationsResponse,
  ListContractualInvestmentSummariesRequest as Schemas_ListContractualInvestmentSummariesRequest,
  ListContractualInvestmentSummariesResponse as Schemas_ListContractualInvestmentSummariesResponse,
  ListContractualInvestmentsRequest as Schemas_ListContractualInvestmentsRequest,
  ListContractualInvestmentsResponse as Schemas_ListContractualInvestmentsResponse,
  ListEnterpriseSupportLinkedAccountChargesRequest as Schemas_ListEnterpriseSupportLinkedAccountChargesRequest,
  ListEnterpriseSupportLinkedAccountChargesResponse as Schemas_ListEnterpriseSupportLinkedAccountChargesResponse,
  ListSourceViewsForBillingViewRequest as Schemas_ListSourceViewsForBillingViewRequest,
  ListSourceViewsForBillingViewResponse as Schemas_ListSourceViewsForBillingViewResponse,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  RedeemCreditsRequest as Schemas_RedeemCreditsRequest,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateBillingPreferencesRequest as Schemas_UpdateBillingPreferencesRequest,
  UpdateBillingViewRequest as Schemas_UpdateBillingViewRequest,
  UpdateBillingViewResponse as Schemas_UpdateBillingViewResponse,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const billingService: AwsServiceDefinition = {
  service: "com.amazonaws.billing#AWSBilling",
  version: "2023-09-07",
  protocol: "awsJson1_0",
  signingName: "billing",
  routes: {
    standard: [
      {
        locations: ["aws"],
        url: "https://billing.us-east-1.api.aws",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1"],
        url: "https://billing.{region}.api.aws",
      },
      {
        locations: ["us-gov-west-1"],
        url: "https://billing.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://billing.us-gov-west-1.amazonaws.com",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://billing.cn-northwest-1.amazonaws.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://billing.{region}.amazonaws.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://billing.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://billing.us-iso-east-1.c2s.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://billing.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://billing.us-isob-east-1.sc2s.sgov.gov",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://billing.us-isof-south-1.csp.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://billing.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://billing.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://billing-fips.us-east-1.amazonaws.com",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1", "us-gov-west-1"],
        url: "https://billing-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://billing-fips.us-gov-west-1.amazonaws.com",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://billing-fips.cn-northwest-1.amazonaws.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://billing-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://billing-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://billing-fips.us-iso-east-1.c2s.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://billing-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://billing-fips.us-isob-east-1.sc2s.sgov.gov",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://billing-fips.us-isof-south-1.csp.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://billing-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://billing-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws"],
        url: "https://billing.us-east-1.api.aws",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1", "us-gov-west-1"],
        url: "https://billing.{region}.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://billing.us-gov-west-1.api.aws",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://billing.cn-northwest-1.api.amazonwebservices.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://billing.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://billing.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://billing.us-iso-east-1.api.aws.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://billing.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://billing.us-isob-east-1.api.aws.scloud",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://billing.us-isof-south-1.api.aws.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://billing.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://billing.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws"],
        url: "https://billing-fips.us-east-1.api.aws",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1", "us-gov-west-1"],
        url: "https://billing-fips.{region}.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://billing-fips.us-gov-west-1.api.aws",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://billing-fips.cn-northwest-1.api.amazonwebservices.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://billing-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://billing-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://billing-fips.us-iso-east-1.api.aws.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://billing-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://billing-fips.us-isob-east-1.api.aws.scloud",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://billing-fips.us-isof-south-1.api.aws.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://billing-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://billing-fips.{region}.api.amazonwebservices.eu",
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

const billingErrorValidationException = {
  name: "ValidationException",
  code: "BillingValidation",
  retryable: null,
  schema: Schemas_ValidationException,
};

const billingErrorAccessDeniedException = {
  name: "AccessDeniedException",
  code: "BillingAccessDenied",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const billingErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  code: "BillingResourceNotFound",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const billingErrorConflictException = {
  name: "ConflictException",
  code: "BillingConflict",
  retryable: null,
  schema: Schemas_ConflictException,
};

const billingErrorThrottlingException = {
  name: "ThrottlingException",
  code: "BillingThrottling",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const billingErrorInternalServerException = {
  name: "InternalServerException",
  code: "BillingInternalServer",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const billingErrorBillingViewHealthStatusException = {
  name: "BillingViewHealthStatusException",
  retryable: null,
  schema: Schemas_BillingViewHealthStatusException,
};

const billingErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  code: "BillingServiceQuotaExceeded",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const associateContractOperation = () =>
  ({
    name: "AssociateContract",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBilling.AssociateContract",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_AssociateContractRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_AssociateContractRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      billingErrorValidationException,
      billingErrorAccessDeniedException,
      billingErrorResourceNotFoundException,
      billingErrorConflictException,
      billingErrorThrottlingException,
      billingErrorInternalServerException,
    ],
  }) as const;

const associateSourceViewsOperation = () =>
  ({
    name: "AssociateSourceViews",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBilling.AssociateSourceViews",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_AssociateSourceViewsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_AssociateSourceViewsRequest,
    output: Schemas_AssociateSourceViewsResponse,
    errors: [
      billingErrorBillingViewHealthStatusException,
      billingErrorValidationException,
      billingErrorServiceQuotaExceededException,
      billingErrorAccessDeniedException,
      billingErrorResourceNotFoundException,
      billingErrorConflictException,
      billingErrorThrottlingException,
      billingErrorInternalServerException,
    ],
  }) as const;

const cancelContractualInvestmentAttestationOperation = () =>
  ({
    name: "CancelContractualInvestmentAttestation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBilling.CancelContractualInvestmentAttestation",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CancelContractualInvestmentAttestationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CancelContractualInvestmentAttestationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      billingErrorValidationException,
      billingErrorAccessDeniedException,
      billingErrorResourceNotFoundException,
      billingErrorConflictException,
      billingErrorThrottlingException,
      billingErrorInternalServerException,
    ],
  }) as const;

const createBillingViewOperation = () =>
  ({
    name: "CreateBillingView",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBilling.CreateBillingView",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_CreateBillingViewRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateBillingViewRequest,
    output: Schemas_CreateBillingViewResponse,
    errors: [
      billingErrorBillingViewHealthStatusException,
      billingErrorValidationException,
      billingErrorServiceQuotaExceededException,
      billingErrorAccessDeniedException,
      billingErrorResourceNotFoundException,
      billingErrorConflictException,
      billingErrorThrottlingException,
      billingErrorInternalServerException,
    ],
  }) as const;

const createContractualInvestmentAttestationOperation = () =>
  ({
    name: "CreateContractualInvestmentAttestation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBilling.CreateContractualInvestmentAttestation",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_CreateContractualInvestmentAttestationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateContractualInvestmentAttestationRequest,
    output: Schemas_CreateContractualInvestmentAttestationResponse,
    errors: [
      billingErrorValidationException,
      billingErrorAccessDeniedException,
      billingErrorResourceNotFoundException,
      billingErrorConflictException,
      billingErrorThrottlingException,
      billingErrorInternalServerException,
    ],
  }) as const;

const deleteBillingViewOperation = () =>
  ({
    name: "DeleteBillingView",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBilling.DeleteBillingView",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteBillingViewRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteBillingViewRequest,
    output: Schemas_DeleteBillingViewResponse,
    errors: [
      billingErrorValidationException,
      billingErrorAccessDeniedException,
      billingErrorConflictException,
      billingErrorThrottlingException,
      billingErrorInternalServerException,
    ],
  }) as const;

const disassociateContractOperation = () =>
  ({
    name: "DisassociateContract",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBilling.DisassociateContract",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DisassociateContractRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DisassociateContractRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      billingErrorValidationException,
      billingErrorAccessDeniedException,
      billingErrorResourceNotFoundException,
      billingErrorThrottlingException,
      billingErrorInternalServerException,
    ],
  }) as const;

const disassociateSourceViewsOperation = () =>
  ({
    name: "DisassociateSourceViews",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBilling.DisassociateSourceViews",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DisassociateSourceViewsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DisassociateSourceViewsRequest,
    output: Schemas_DisassociateSourceViewsResponse,
    errors: [
      billingErrorBillingViewHealthStatusException,
      billingErrorValidationException,
      billingErrorAccessDeniedException,
      billingErrorResourceNotFoundException,
      billingErrorConflictException,
      billingErrorThrottlingException,
      billingErrorInternalServerException,
    ],
  }) as const;

const getBillingPreferencesOperation = () =>
  ({
    name: "GetBillingPreferences",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBilling.GetBillingPreferences",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetBillingPreferencesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetBillingPreferencesRequest,
    output: Schemas_GetBillingPreferencesResponse,
    errors: [
      billingErrorValidationException,
      billingErrorAccessDeniedException,
      billingErrorThrottlingException,
      billingErrorInternalServerException,
    ],
  }) as const;

const getBillingViewOperation = () =>
  ({
    name: "GetBillingView",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBilling.GetBillingView",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetBillingViewRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetBillingViewRequest,
    output: Schemas_GetBillingViewResponse,
    errors: [
      billingErrorValidationException,
      billingErrorAccessDeniedException,
      billingErrorResourceNotFoundException,
      billingErrorThrottlingException,
      billingErrorInternalServerException,
    ],
  }) as const;

const getContractInformationOperation = () =>
  ({
    name: "GetContractInformation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBilling.GetContractInformation",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetContractInformationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetContractInformationRequest,
    output: Schemas_GetContractInformationResponse,
    errors: [
      billingErrorValidationException,
      billingErrorAccessDeniedException,
      billingErrorResourceNotFoundException,
      billingErrorThrottlingException,
      billingErrorInternalServerException,
    ],
  }) as const;

const getCreditAllocationHistoryOperation = () =>
  ({
    name: "GetCreditAllocationHistory",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBilling.GetCreditAllocationHistory",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_GetCreditAllocationHistoryRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetCreditAllocationHistoryRequest,
    output: Schemas_GetCreditAllocationHistoryResponse,
    errors: [
      billingErrorValidationException,
      billingErrorAccessDeniedException,
      billingErrorThrottlingException,
      billingErrorInternalServerException,
    ],
  }) as const;

const getCreditsOperation = () =>
  ({
    name: "GetCredits",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBilling.GetCredits",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetCreditsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetCreditsRequest,
    output: Schemas_GetCreditsResponse,
    errors: [
      billingErrorValidationException,
      billingErrorAccessDeniedException,
      billingErrorThrottlingException,
      billingErrorInternalServerException,
    ],
  }) as const;

const getEnterpriseSupportChargeSummaryOperation = () =>
  ({
    name: "GetEnterpriseSupportChargeSummary",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBilling.GetEnterpriseSupportChargeSummary",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetEnterpriseSupportChargeSummaryRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetEnterpriseSupportChargeSummaryRequest,
    output: Schemas_GetEnterpriseSupportChargeSummaryResponse,
    errors: [
      billingErrorValidationException,
      billingErrorAccessDeniedException,
      billingErrorResourceNotFoundException,
      billingErrorThrottlingException,
      billingErrorInternalServerException,
    ],
  }) as const;

const getEnterpriseSupportContractDetailsOperation = () =>
  ({
    name: "GetEnterpriseSupportContractDetails",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBilling.GetEnterpriseSupportContractDetails",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetEnterpriseSupportContractDetailsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetEnterpriseSupportContractDetailsRequest,
    output: Schemas_GetEnterpriseSupportContractDetailsResponse,
    errors: [
      billingErrorValidationException,
      billingErrorAccessDeniedException,
      billingErrorResourceNotFoundException,
      billingErrorThrottlingException,
      billingErrorInternalServerException,
    ],
  }) as const;

const getResourcePolicyOperation = () =>
  ({
    name: "GetResourcePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBilling.GetResourcePolicy",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetResourcePolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetResourcePolicyRequest,
    output: Schemas_GetResourcePolicyResponse,
    errors: [
      billingErrorValidationException,
      billingErrorAccessDeniedException,
      billingErrorResourceNotFoundException,
      billingErrorThrottlingException,
      billingErrorInternalServerException,
    ],
  }) as const;

const listBillingViewSegmentsOperation = () =>
  ({
    name: "ListBillingViewSegments",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBilling.ListBillingViewSegments",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListBillingViewSegmentsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListBillingViewSegmentsRequest,
    output: Schemas_ListBillingViewSegmentsResponse,
    errors: [
      billingErrorBillingViewHealthStatusException,
      billingErrorValidationException,
      billingErrorAccessDeniedException,
      billingErrorResourceNotFoundException,
      billingErrorThrottlingException,
      billingErrorInternalServerException,
    ],
  }) as const;

const listBillingViewsOperation = () =>
  ({
    name: "ListBillingViews",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBilling.ListBillingViews",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListBillingViewsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListBillingViewsRequest,
    output: Schemas_ListBillingViewsResponse,
    errors: [
      billingErrorValidationException,
      billingErrorAccessDeniedException,
      billingErrorThrottlingException,
      billingErrorInternalServerException,
    ],
  }) as const;

const listBusinessSupportAccountChargesOperation = () =>
  ({
    name: "ListBusinessSupportAccountCharges",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBilling.ListBusinessSupportAccountCharges",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListBusinessSupportAccountChargesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListBusinessSupportAccountChargesRequest,
    output: Schemas_ListBusinessSupportAccountChargesResponse,
    errors: [
      billingErrorValidationException,
      billingErrorAccessDeniedException,
      billingErrorResourceNotFoundException,
      billingErrorThrottlingException,
      billingErrorInternalServerException,
    ],
  }) as const;

const listBusinessSupportSubscriptionHistoryOperation = () =>
  ({
    name: "ListBusinessSupportSubscriptionHistory",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBilling.ListBusinessSupportSubscriptionHistory",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListBusinessSupportSubscriptionHistoryRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListBusinessSupportSubscriptionHistoryRequest,
    output: Schemas_ListBusinessSupportSubscriptionHistoryResponse,
    errors: [
      billingErrorValidationException,
      billingErrorAccessDeniedException,
      billingErrorResourceNotFoundException,
      billingErrorThrottlingException,
      billingErrorInternalServerException,
    ],
  }) as const;

const listContractsOperation = () =>
  ({
    name: "ListContracts",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBilling.ListContracts",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListContractsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListContractsRequest,
    output: Schemas_ListContractsResponse,
    errors: [
      billingErrorValidationException,
      billingErrorAccessDeniedException,
      billingErrorThrottlingException,
      billingErrorInternalServerException,
    ],
  }) as const;

const listContractualInvestmentAttestationsOperation = () =>
  ({
    name: "ListContractualInvestmentAttestations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBilling.ListContractualInvestmentAttestations",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListContractualInvestmentAttestationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListContractualInvestmentAttestationsRequest,
    output: Schemas_ListContractualInvestmentAttestationsResponse,
    errors: [
      billingErrorValidationException,
      billingErrorAccessDeniedException,
      billingErrorResourceNotFoundException,
      billingErrorThrottlingException,
      billingErrorInternalServerException,
    ],
  }) as const;

const listContractualInvestmentSummariesOperation = () =>
  ({
    name: "ListContractualInvestmentSummaries",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBilling.ListContractualInvestmentSummaries",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListContractualInvestmentSummariesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListContractualInvestmentSummariesRequest,
    output: Schemas_ListContractualInvestmentSummariesResponse,
    errors: [
      billingErrorValidationException,
      billingErrorAccessDeniedException,
      billingErrorResourceNotFoundException,
      billingErrorThrottlingException,
      billingErrorInternalServerException,
    ],
  }) as const;

const listContractualInvestmentsOperation = () =>
  ({
    name: "ListContractualInvestments",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBilling.ListContractualInvestments",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListContractualInvestmentsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListContractualInvestmentsRequest,
    output: Schemas_ListContractualInvestmentsResponse,
    errors: [
      billingErrorValidationException,
      billingErrorAccessDeniedException,
      billingErrorResourceNotFoundException,
      billingErrorThrottlingException,
      billingErrorInternalServerException,
    ],
  }) as const;

const listEnterpriseSupportLinkedAccountChargesOperation = () =>
  ({
    name: "ListEnterpriseSupportLinkedAccountCharges",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBilling.ListEnterpriseSupportLinkedAccountCharges",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListEnterpriseSupportLinkedAccountChargesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListEnterpriseSupportLinkedAccountChargesRequest,
    output: Schemas_ListEnterpriseSupportLinkedAccountChargesResponse,
    errors: [
      billingErrorValidationException,
      billingErrorAccessDeniedException,
      billingErrorResourceNotFoundException,
      billingErrorThrottlingException,
      billingErrorInternalServerException,
    ],
  }) as const;

const listSourceViewsForBillingViewOperation = () =>
  ({
    name: "ListSourceViewsForBillingView",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBilling.ListSourceViewsForBillingView",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListSourceViewsForBillingViewRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListSourceViewsForBillingViewRequest,
    output: Schemas_ListSourceViewsForBillingViewResponse,
    errors: [
      billingErrorValidationException,
      billingErrorAccessDeniedException,
      billingErrorResourceNotFoundException,
      billingErrorThrottlingException,
      billingErrorInternalServerException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBilling.ListTagsForResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_ListTagsForResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponse,
    errors: [
      billingErrorValidationException,
      billingErrorAccessDeniedException,
      billingErrorResourceNotFoundException,
      billingErrorThrottlingException,
      billingErrorInternalServerException,
    ],
  }) as const;

const redeemCreditsOperation = () =>
  ({
    name: "RedeemCredits",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBilling.RedeemCredits",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_RedeemCreditsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_RedeemCreditsRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      billingErrorValidationException,
      billingErrorAccessDeniedException,
      billingErrorThrottlingException,
      billingErrorInternalServerException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBilling.TagResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_TagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_TagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      billingErrorValidationException,
      billingErrorAccessDeniedException,
      billingErrorResourceNotFoundException,
      billingErrorThrottlingException,
      billingErrorInternalServerException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBilling.UntagResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UntagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      billingErrorValidationException,
      billingErrorAccessDeniedException,
      billingErrorResourceNotFoundException,
      billingErrorThrottlingException,
      billingErrorInternalServerException,
    ],
  }) as const;

const updateBillingPreferencesOperation = () =>
  ({
    name: "UpdateBillingPreferences",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBilling.UpdateBillingPreferences",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateBillingPreferencesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateBillingPreferencesRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      billingErrorValidationException,
      billingErrorAccessDeniedException,
      billingErrorThrottlingException,
      billingErrorInternalServerException,
    ],
  }) as const;

const updateBillingViewOperation = () =>
  ({
    name: "UpdateBillingView",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBilling.UpdateBillingView",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateBillingViewRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateBillingViewRequest,
    output: Schemas_UpdateBillingViewResponse,
    errors: [
      billingErrorBillingViewHealthStatusException,
      billingErrorValidationException,
      billingErrorServiceQuotaExceededException,
      billingErrorAccessDeniedException,
      billingErrorResourceNotFoundException,
      billingErrorConflictException,
      billingErrorThrottlingException,
      billingErrorInternalServerException,
    ],
  }) as const;

/** Private Pricing contracts let eligible payer accounts manage private pricing agreements with Amazon Web Services. This operation associates a private pricing contract with the caller's Amazon Web Services account. The caller must be a payer (management) account listed on the contract. This operation is idempotent, so retrying a request that already succeeded is safe. Success means AWS accepted the request. */
export const makeAssociateContract = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(associateContractOperation()),
  );

/** Associates one or more source billing views with an existing billing view. This allows creating aggregate billing views that combine data from multiple sources. */
export const makeAssociateSourceViews = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(associateSourceViewsOperation()),
  );

/** Cancels a contractual investment attestation. This operation is idempotent, so retrying is safe. You can cancel an attestation only while it is still pending (its isCancellable value is true). Success means AWS accepted the request. */
export const makeCancelContractualInvestmentAttestation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(
      cancelContractualInvestmentAttestationOperation(),
    ),
  );

/** Creates a billing view with the specified billing view attributes. */
export const makeCreateBillingView = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(createBillingViewOperation()),
  );

/** Creates an attestation that claims an investment award for a completed milestone or outcome within a private pricing contract. Supply a clientToken to make the request idempotent so a safe retry does not create a duplicate attestation. This operation starts an asynchronous review and returns an attestationId while the attestation is pending. */
export const makeCreateContractualInvestmentAttestation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(
      createContractualInvestmentAttestationOperation(),
    ),
  );

/** Deletes the specified billing view. */
export const makeDeleteBillingView = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(deleteBillingViewOperation()),
  );

/** Removes the association between a private pricing contract and your Amazon Web Services account. The account must have been associated with the contract previously. This operation is idempotent, so retrying is safe. Success means AWS accepted the request. */
export const makeDisassociateContract = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(disassociateContractOperation()),
  );

/** Removes the association between one or more source billing views and an existing billing view. This allows modifying the composition of aggregate billing views. */
export const makeDisassociateSourceViews = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(disassociateSourceViewsOperation()),
  );

/** Retrieves billing preferences for the specified feature. Each feature controls a distinct billing capability: which accounts can share Reserved Instances or credits, whether billing alerts are enabled, the historical record of sharing changes, and per-credit options. */
export const makeGetBillingPreferences = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(getBillingPreferencesOperation()),
  );

/** Returns the metadata associated to the specified billing view ARN. */
export const makeGetBillingView = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(getBillingViewOperation()),
  );

/** Returns information about a specific private pricing contract, including its term (duration), eligible payer accounts, investment accounts, and legal entities. This operation is read-only. */
export const makeGetContractInformation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(getContractInformationOperation()),
  );

/** Returns the per-billing-month allocation history for credits applied to an Amazon Web Services account's bills. Traverses the consolidated billing family to capture cross-account credit applications. Supports pagination and optional filtering to a single credit. This call returns one page. Use getCreditAllocationHistoryPages to read subsequent pages. */
export const makeGetCreditAllocationHistory = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(getCreditAllocationHistoryOperation()),
  );

/** Returns the list of Amazon Web Services account credits for the specified account. Each credit includes its identifier, type, monetary amounts, applicable products, expiration, sharing configuration, and current enabled status. */
export const makeGetCredits = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(getCreditsOperation()),
  );

/** Returns a summary of Enterprise Support data aggregated across all accounts in the Enterprise Support profile. */
export const makeGetEnterpriseSupportChargeSummary = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(
      getEnterpriseSupportChargeSummaryOperation(),
    ),
  );

/** Returns Enterprise Support contract details. */
export const makeGetEnterpriseSupportContractDetails = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(
      getEnterpriseSupportContractDetailsOperation(),
    ),
  );

/** Returns the resource-based policy document attached to the resource in JSON format. */
export const makeGetResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(getResourcePolicyOperation()),
  );

/** Lists the segments of a billing view over a given time period. Each segment identifies the billing domain (PRO_FORMA or BILLABLE) and the account relationships that apply during its time range. This call returns one page. Use listBillingViewSegmentsPages to read subsequent pages. */
export const makeListBillingViewSegments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(listBillingViewSegmentsOperation()),
  );

/** Lists the billing views available for a given time period. This call returns one page. Use listBillingViewsPages to read subsequent pages. */
export const makeListBillingViews = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(listBillingViewsOperation()),
  );

/** Returns Business Support charges broken down at the linked account level for a given billing month. This call returns one page. Use listBusinessSupportAccountChargesPages to read subsequent pages. */
export const makeListBusinessSupportAccountCharges = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(
      listBusinessSupportAccountChargesOperation(),
    ),
  );

/** Returns the history of Business Support subscription contracts across accounts. This call returns one page. Use listBusinessSupportSubscriptionHistoryPages to read subsequent pages. */
export const makeListBusinessSupportSubscriptionHistory = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(
      listBusinessSupportSubscriptionHistoryOperation(),
    ),
  );

/** Lists the private pricing contracts that your Amazon Web Services account is an eligible payer account of. This operation is read-only and paginated. This call returns one page. Use listContractsPages to read subsequent pages. */
export const makeListContracts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(listContractsOperation()),
  );

/** Lists the investment attestations submitted under a specific private pricing contract. Use this operation to track attestation status, including the terminal statuses DISBURSED, REJECTED, and CANCELLED. This operation is read-only and paginated. This call returns one page. Use listContractualInvestmentAttestationsPages to read subsequent pages. */
export const makeListContractualInvestmentAttestations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(
      listContractualInvestmentAttestationsOperation(),
    ),
  );

/** Lists the investment summaries within a specific private pricing contract. This operation is read-only and paginated. This call returns one page. Use listContractualInvestmentSummariesPages to read subsequent pages. */
export const makeListContractualInvestmentSummaries = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(
      listContractualInvestmentSummariesOperation(),
    ),
  );

/** Lists the investments within a specific investment summary. This operation is read-only and paginated. This call returns one page. Use listContractualInvestmentsPages to read subsequent pages. */
export const makeListContractualInvestments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(listContractualInvestmentsOperation()),
  );

/** Returns Support-eligible spend broken down at linked account level. This call returns one page. Use listEnterpriseSupportLinkedAccountChargesPages to read subsequent pages. */
export const makeListEnterpriseSupportLinkedAccountCharges = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(
      listEnterpriseSupportLinkedAccountChargesOperation(),
    ),
  );

/** Lists the source views (managed Amazon Web Services billing views) associated with the billing view. This call returns one page. Use listSourceViewsForBillingViewPages to read subsequent pages. */
export const makeListSourceViewsForBillingView = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(listSourceViewsForBillingViewOperation()),
  );

/** Lists tags associated with the billing view resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(listTagsForResourceOperation()),
  );

/** Redeems an Amazon Web Services promotional credit code on behalf of the calling account. On success, a new credit is added to the account's credit ledger with the amount, validity period, and applicable products defined by the promotion. The credit is then automatically applied to subsequent bills according to the standard credit application order. Success means AWS accepted the request. */
export const makeRedeemCredits = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(redeemCreditsOperation()),
  );

/** An API operation for adding one or more tags (key-value pairs) to a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(tagResourceOperation()),
  );

/** Removes one or more tags from a resource. Specify only tag keys in your request. Don't specify the value. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(untagResourceOperation()),
  );

/** Updates billing preferences for the specified feature. Each feature targets a distinct billing capability and has its own set of supported keys. The action sets the value for each provided key; keys not present in the request are unchanged. Success means AWS accepted the request. */
export const makeUpdateBillingPreferences = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(updateBillingPreferencesOperation()),
  );

/** An API to update the attributes of the billing view. */
export const makeUpdateBillingView = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(updateBillingViewOperation()),
  );

/** The makeBillingClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeBillingClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(billingService);
    const bindOperationPages = aws.bindOperationPages(billingService);
    const getCreditAllocationHistoryOperationDefinition =
      getCreditAllocationHistoryOperation();
    const listBillingViewSegmentsOperationDefinition =
      listBillingViewSegmentsOperation();
    const listBillingViewsOperationDefinition = listBillingViewsOperation();
    const listBusinessSupportAccountChargesOperationDefinition =
      listBusinessSupportAccountChargesOperation();
    const listBusinessSupportSubscriptionHistoryOperationDefinition =
      listBusinessSupportSubscriptionHistoryOperation();
    const listContractsOperationDefinition = listContractsOperation();
    const listContractualInvestmentAttestationsOperationDefinition =
      listContractualInvestmentAttestationsOperation();
    const listContractualInvestmentSummariesOperationDefinition =
      listContractualInvestmentSummariesOperation();
    const listContractualInvestmentsOperationDefinition =
      listContractualInvestmentsOperation();
    const listEnterpriseSupportLinkedAccountChargesOperationDefinition =
      listEnterpriseSupportLinkedAccountChargesOperation();
    const listSourceViewsForBillingViewOperationDefinition =
      listSourceViewsForBillingViewOperation();
    return {
      /** Private Pricing contracts let eligible payer accounts manage private pricing agreements with Amazon Web Services. This operation associates a private pricing contract with the caller's Amazon Web Services account. The caller must be a payer (management) account listed on the contract. This operation is idempotent, so retrying a request that already succeeded is safe. Success means AWS accepted the request. */
      associateContract: bindOperation(associateContractOperation()),
      /** Associates one or more source billing views with an existing billing view. This allows creating aggregate billing views that combine data from multiple sources. */
      associateSourceViews: bindOperation(associateSourceViewsOperation()),
      /** Cancels a contractual investment attestation. This operation is idempotent, so retrying is safe. You can cancel an attestation only while it is still pending (its isCancellable value is true). Success means AWS accepted the request. */
      cancelContractualInvestmentAttestation: bindOperation(
        cancelContractualInvestmentAttestationOperation(),
      ),
      /** Creates a billing view with the specified billing view attributes. */
      createBillingView: bindOperation(createBillingViewOperation()),
      /** Creates an attestation that claims an investment award for a completed milestone or outcome within a private pricing contract. Supply a clientToken to make the request idempotent so a safe retry does not create a duplicate attestation. This operation starts an asynchronous review and returns an attestationId while the attestation is pending. */
      createContractualInvestmentAttestation: bindOperation(
        createContractualInvestmentAttestationOperation(),
      ),
      /** Deletes the specified billing view. */
      deleteBillingView: bindOperation(deleteBillingViewOperation()),
      /** Removes the association between a private pricing contract and your Amazon Web Services account. The account must have been associated with the contract previously. This operation is idempotent, so retrying is safe. Success means AWS accepted the request. */
      disassociateContract: bindOperation(disassociateContractOperation()),
      /** Removes the association between one or more source billing views and an existing billing view. This allows modifying the composition of aggregate billing views. */
      disassociateSourceViews: bindOperation(
        disassociateSourceViewsOperation(),
      ),
      /** Retrieves billing preferences for the specified feature. Each feature controls a distinct billing capability: which accounts can share Reserved Instances or credits, whether billing alerts are enabled, the historical record of sharing changes, and per-credit options. */
      getBillingPreferences: bindOperation(getBillingPreferencesOperation()),
      /** Returns the metadata associated to the specified billing view ARN. */
      getBillingView: bindOperation(getBillingViewOperation()),
      /** Returns information about a specific private pricing contract, including its term (duration), eligible payer accounts, investment accounts, and legal entities. This operation is read-only. */
      getContractInformation: bindOperation(getContractInformationOperation()),
      /** Returns the per-billing-month allocation history for credits applied to an Amazon Web Services account's bills. Traverses the consolidated billing family to capture cross-account credit applications. Supports pagination and optional filtering to a single credit. This call returns one page. Use getCreditAllocationHistoryPages to read subsequent pages. */
      getCreditAllocationHistory: bindOperation(
        getCreditAllocationHistoryOperationDefinition,
      ),
      /** Returns the list of Amazon Web Services account credits for the specified account. Each credit includes its identifier, type, monetary amounts, applicable products, expiration, sharing configuration, and current enabled status. */
      getCredits: bindOperation(getCreditsOperation()),
      /** Returns a summary of Enterprise Support data aggregated across all accounts in the Enterprise Support profile. */
      getEnterpriseSupportChargeSummary: bindOperation(
        getEnterpriseSupportChargeSummaryOperation(),
      ),
      /** Returns Enterprise Support contract details. */
      getEnterpriseSupportContractDetails: bindOperation(
        getEnterpriseSupportContractDetailsOperation(),
      ),
      /** Returns the resource-based policy document attached to the resource in JSON format. */
      getResourcePolicy: bindOperation(getResourcePolicyOperation()),
      /** Lists the segments of a billing view over a given time period. Each segment identifies the billing domain (PRO_FORMA or BILLABLE) and the account relationships that apply during its time range. This call returns one page. Use listBillingViewSegmentsPages to read subsequent pages. */
      listBillingViewSegments: bindOperation(
        listBillingViewSegmentsOperationDefinition,
      ),
      /** Lists the billing views available for a given time period. This call returns one page. Use listBillingViewsPages to read subsequent pages. */
      listBillingViews: bindOperation(listBillingViewsOperationDefinition),
      /** Returns Business Support charges broken down at the linked account level for a given billing month. This call returns one page. Use listBusinessSupportAccountChargesPages to read subsequent pages. */
      listBusinessSupportAccountCharges: bindOperation(
        listBusinessSupportAccountChargesOperationDefinition,
      ),
      /** Returns the history of Business Support subscription contracts across accounts. This call returns one page. Use listBusinessSupportSubscriptionHistoryPages to read subsequent pages. */
      listBusinessSupportSubscriptionHistory: bindOperation(
        listBusinessSupportSubscriptionHistoryOperationDefinition,
      ),
      /** Lists the private pricing contracts that your Amazon Web Services account is an eligible payer account of. This operation is read-only and paginated. This call returns one page. Use listContractsPages to read subsequent pages. */
      listContracts: bindOperation(listContractsOperationDefinition),
      /** Lists the investment attestations submitted under a specific private pricing contract. Use this operation to track attestation status, including the terminal statuses DISBURSED, REJECTED, and CANCELLED. This operation is read-only and paginated. This call returns one page. Use listContractualInvestmentAttestationsPages to read subsequent pages. */
      listContractualInvestmentAttestations: bindOperation(
        listContractualInvestmentAttestationsOperationDefinition,
      ),
      /** Lists the investment summaries within a specific private pricing contract. This operation is read-only and paginated. This call returns one page. Use listContractualInvestmentSummariesPages to read subsequent pages. */
      listContractualInvestmentSummaries: bindOperation(
        listContractualInvestmentSummariesOperationDefinition,
      ),
      /** Lists the investments within a specific investment summary. This operation is read-only and paginated. This call returns one page. Use listContractualInvestmentsPages to read subsequent pages. */
      listContractualInvestments: bindOperation(
        listContractualInvestmentsOperationDefinition,
      ),
      /** Returns Support-eligible spend broken down at linked account level. This call returns one page. Use listEnterpriseSupportLinkedAccountChargesPages to read subsequent pages. */
      listEnterpriseSupportLinkedAccountCharges: bindOperation(
        listEnterpriseSupportLinkedAccountChargesOperationDefinition,
      ),
      /** Lists the source views (managed Amazon Web Services billing views) associated with the billing view. This call returns one page. Use listSourceViewsForBillingViewPages to read subsequent pages. */
      listSourceViewsForBillingView: bindOperation(
        listSourceViewsForBillingViewOperationDefinition,
      ),
      /** Lists tags associated with the billing view resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Redeems an Amazon Web Services promotional credit code on behalf of the calling account. On success, a new credit is added to the account's credit ledger with the amount, validity period, and applicable products defined by the promotion. The credit is then automatically applied to subsequent bills according to the standard credit application order. Success means AWS accepted the request. */
      redeemCredits: bindOperation(redeemCreditsOperation()),
      /** An API operation for adding one or more tags (key-value pairs) to a resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes one or more tags from a resource. Specify only tag keys in your request. Don't specify the value. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates billing preferences for the specified feature. Each feature targets a distinct billing capability and has its own set of supported keys. The action sets the value for each provided key; keys not present in the request are unchanged. Success means AWS accepted the request. */
      updateBillingPreferences: bindOperation(
        updateBillingPreferencesOperation(),
      ),
      /** An API to update the attributes of the billing view. */
      updateBillingView: bindOperation(updateBillingViewOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getCreditAllocationHistoryPages: bindOperationPages(
        getCreditAllocationHistoryOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBillingViewSegmentsPages: bindOperationPages(
        listBillingViewSegmentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBillingViewsPages: bindOperationPages(
        listBillingViewsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBusinessSupportAccountChargesPages: bindOperationPages(
        listBusinessSupportAccountChargesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBusinessSupportSubscriptionHistoryPages: bindOperationPages(
        listBusinessSupportSubscriptionHistoryOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listContractsPages: bindOperationPages(listContractsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listContractualInvestmentAttestationsPages: bindOperationPages(
        listContractualInvestmentAttestationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listContractualInvestmentSummariesPages: bindOperationPages(
        listContractualInvestmentSummariesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listContractualInvestmentsPages: bindOperationPages(
        listContractualInvestmentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEnterpriseSupportLinkedAccountChargesPages: bindOperationPages(
        listEnterpriseSupportLinkedAccountChargesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSourceViewsForBillingViewPages: bindOperationPages(
        listSourceViewsForBillingViewOperationDefinition,
      ),
    };
  },
);
