import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
import {
  AccessDeniedException,
  AssociateContractRequest,
  AssociateSourceViewsRequest,
  AssociateSourceViewsResponse,
  BillingViewHealthStatusException,
  CancelContractualInvestmentAttestationRequest,
  ConflictException,
  CreateBillingViewRequest,
  CreateBillingViewResponse,
  CreateContractualInvestmentAttestationRequest,
  CreateContractualInvestmentAttestationResponse,
  DeleteBillingViewRequest,
  DeleteBillingViewResponse,
  DisassociateContractRequest,
  DisassociateSourceViewsRequest,
  DisassociateSourceViewsResponse,
  GetBillingPreferencesRequest,
  GetBillingPreferencesResponse,
  GetBillingViewRequest,
  GetBillingViewResponse,
  GetContractInformationRequest,
  GetContractInformationResponse,
  GetCreditAllocationHistoryRequest,
  GetCreditAllocationHistoryResponse,
  GetCreditsRequest,
  GetCreditsResponse,
  GetEnterpriseSupportChargeSummaryRequest,
  GetEnterpriseSupportChargeSummaryResponse,
  GetEnterpriseSupportContractDetailsRequest,
  GetEnterpriseSupportContractDetailsResponse,
  GetResourcePolicyRequest,
  GetResourcePolicyResponse,
  InternalServerException,
  ListBillingViewSegmentsRequest,
  ListBillingViewSegmentsResponse,
  ListBillingViewsRequest,
  ListBillingViewsResponse,
  ListBusinessSupportAccountChargesRequest,
  ListBusinessSupportAccountChargesResponse,
  ListBusinessSupportSubscriptionHistoryRequest,
  ListBusinessSupportSubscriptionHistoryResponse,
  ListContractsRequest,
  ListContractsResponse,
  ListContractualInvestmentAttestationsRequest,
  ListContractualInvestmentAttestationsResponse,
  ListContractualInvestmentSummariesRequest,
  ListContractualInvestmentSummariesResponse,
  ListContractualInvestmentsRequest,
  ListContractualInvestmentsResponse,
  ListEnterpriseSupportLinkedAccountChargesRequest,
  ListEnterpriseSupportLinkedAccountChargesResponse,
  ListSourceViewsForBillingViewRequest,
  ListSourceViewsForBillingViewResponse,
  ListTagsForResourceRequest,
  ListTagsForResourceResponse,
  RedeemCreditsRequest,
  ResourceNotFoundException,
  ServiceQuotaExceededException,
  SplitCreditRequest,
  SplitCreditResponse,
  TagResourceRequest,
  ThrottlingException,
  TransferCreditRequest,
  TransferCreditResponse,
  UntagResourceRequest,
  UpdateBillingPreferencesRequest,
  UpdateBillingViewRequest,
  UpdateBillingViewResponse,
  ValidationException,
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
  schema: ValidationException,
};

const billingErrorAccessDeniedException = {
  name: "AccessDeniedException",
  code: "BillingAccessDenied",
  retryable: null,
  schema: AccessDeniedException,
};

const billingErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  code: "BillingResourceNotFound",
  retryable: null,
  schema: ResourceNotFoundException,
};

const billingErrorConflictException = {
  name: "ConflictException",
  code: "BillingConflict",
  retryable: null,
  schema: ConflictException,
};

const billingErrorThrottlingException = {
  name: "ThrottlingException",
  code: "BillingThrottling",
  retryable: null,
  schema: ThrottlingException,
};

const billingErrorInternalServerException = {
  name: "InternalServerException",
  code: "BillingInternalServer",
  retryable: null,
  schema: InternalServerException,
};

const billingErrorBillingViewHealthStatusException = {
  name: "BillingViewHealthStatusException",
  retryable: null,
  schema: BillingViewHealthStatusException,
};

const billingErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  code: "BillingServiceQuotaExceeded",
  retryable: null,
  schema: ServiceQuotaExceededException,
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
      payload: AssociateContractRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: AssociateContractRequest,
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
      payload: AssociateSourceViewsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: AssociateSourceViewsRequest,
    output: AssociateSourceViewsResponse,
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
      payload: CancelContractualInvestmentAttestationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CancelContractualInvestmentAttestationRequest,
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
      payload: CreateBillingViewRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateBillingViewRequest,
    output: CreateBillingViewResponse,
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
      payload: CreateContractualInvestmentAttestationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateContractualInvestmentAttestationRequest,
    output: CreateContractualInvestmentAttestationResponse,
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
      payload: DeleteBillingViewRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteBillingViewRequest,
    output: DeleteBillingViewResponse,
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
      payload: DisassociateContractRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DisassociateContractRequest,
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
      payload: DisassociateSourceViewsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DisassociateSourceViewsRequest,
    output: DisassociateSourceViewsResponse,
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
      payload: GetBillingPreferencesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetBillingPreferencesRequest,
    output: GetBillingPreferencesResponse,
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
      payload: GetBillingViewRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetBillingViewRequest,
    output: GetBillingViewResponse,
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
      payload: GetContractInformationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetContractInformationRequest,
    output: GetContractInformationResponse,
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
      payload: GetCreditAllocationHistoryRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetCreditAllocationHistoryRequest,
    output: GetCreditAllocationHistoryResponse,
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
      payload: GetCreditsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetCreditsRequest,
    output: GetCreditsResponse,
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
      payload: GetEnterpriseSupportChargeSummaryRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetEnterpriseSupportChargeSummaryRequest,
    output: GetEnterpriseSupportChargeSummaryResponse,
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
      payload: GetEnterpriseSupportContractDetailsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetEnterpriseSupportContractDetailsRequest,
    output: GetEnterpriseSupportContractDetailsResponse,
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
      payload: GetResourcePolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetResourcePolicyRequest,
    output: GetResourcePolicyResponse,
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
      payload: ListBillingViewSegmentsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListBillingViewSegmentsRequest,
    output: ListBillingViewSegmentsResponse,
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
      payload: ListBillingViewsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListBillingViewsRequest,
    output: ListBillingViewsResponse,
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
      payload: ListBusinessSupportAccountChargesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListBusinessSupportAccountChargesRequest,
    output: ListBusinessSupportAccountChargesResponse,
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
      payload: ListBusinessSupportSubscriptionHistoryRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListBusinessSupportSubscriptionHistoryRequest,
    output: ListBusinessSupportSubscriptionHistoryResponse,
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
      payload: ListContractsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListContractsRequest,
    output: ListContractsResponse,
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
      payload: ListContractualInvestmentAttestationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListContractualInvestmentAttestationsRequest,
    output: ListContractualInvestmentAttestationsResponse,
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
      payload: ListContractualInvestmentSummariesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListContractualInvestmentSummariesRequest,
    output: ListContractualInvestmentSummariesResponse,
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
      payload: ListContractualInvestmentsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListContractualInvestmentsRequest,
    output: ListContractualInvestmentsResponse,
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
      payload: ListEnterpriseSupportLinkedAccountChargesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListEnterpriseSupportLinkedAccountChargesRequest,
    output: ListEnterpriseSupportLinkedAccountChargesResponse,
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
      payload: ListSourceViewsForBillingViewRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListSourceViewsForBillingViewRequest,
    output: ListSourceViewsForBillingViewResponse,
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
      payload: ListTagsForResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponse,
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
      payload: RedeemCreditsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: RedeemCreditsRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      billingErrorValidationException,
      billingErrorAccessDeniedException,
      billingErrorThrottlingException,
      billingErrorInternalServerException,
    ],
  }) as const;

const splitCreditOperation = () =>
  ({
    name: "SplitCredit",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBilling.SplitCredit",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: SplitCreditRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: SplitCreditRequest,
    output: SplitCreditResponse,
    errors: [
      billingErrorValidationException,
      billingErrorServiceQuotaExceededException,
      billingErrorAccessDeniedException,
      billingErrorResourceNotFoundException,
      billingErrorConflictException,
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
      payload: TagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: TagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      billingErrorValidationException,
      billingErrorServiceQuotaExceededException,
      billingErrorAccessDeniedException,
      billingErrorResourceNotFoundException,
      billingErrorThrottlingException,
      billingErrorInternalServerException,
    ],
  }) as const;

const transferCreditOperation = () =>
  ({
    name: "TransferCredit",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBilling.TransferCredit",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: TransferCreditRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: TransferCreditRequest,
    output: TransferCreditResponse,
    errors: [
      billingErrorValidationException,
      billingErrorServiceQuotaExceededException,
      billingErrorAccessDeniedException,
      billingErrorResourceNotFoundException,
      billingErrorConflictException,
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
      payload: UntagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UntagResourceRequest,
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
      payload: UpdateBillingPreferencesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateBillingPreferencesRequest,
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
      payload: UpdateBillingViewRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateBillingViewRequest,
    output: UpdateBillingViewResponse,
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
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(associateContractOperation()),
  );

/** Associates one or more source billing views with an existing billing view. This allows creating aggregate billing views that combine data from multiple sources. */
export const makeAssociateSourceViews = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(associateSourceViewsOperation()),
  );

/** Cancels a contractual investment attestation. This operation is idempotent, so retrying is safe. You can cancel an attestation only while it is still pending (its isCancellable value is true). Success means AWS accepted the request. */
export const makeCancelContractualInvestmentAttestation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(
      cancelContractualInvestmentAttestationOperation(),
    ),
  );

/** Creates a billing view with the specified billing view attributes. */
export const makeCreateBillingView = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(createBillingViewOperation()),
  );

/** Creates an attestation that claims an investment award for a completed milestone or outcome within a private pricing contract. Supply a clientToken to make the request idempotent so a safe retry does not create a duplicate attestation. This operation starts an asynchronous review and returns an attestationId while the attestation is pending. */
export const makeCreateContractualInvestmentAttestation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(
      createContractualInvestmentAttestationOperation(),
    ),
  );

/** Deletes the specified billing view. */
export const makeDeleteBillingView = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(deleteBillingViewOperation()),
  );

/** Removes the association between a private pricing contract and your Amazon Web Services account. The account must have been associated with the contract previously. This operation is idempotent, so retrying is safe. Success means AWS accepted the request. */
export const makeDisassociateContract = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(disassociateContractOperation()),
  );

/** Removes the association between one or more source billing views and an existing billing view. This allows modifying the composition of aggregate billing views. */
export const makeDisassociateSourceViews = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(disassociateSourceViewsOperation()),
  );

/** Retrieves billing preferences for the specified feature. Each feature controls a distinct billing capability: which accounts can share Reserved Instances or credits, whether billing alerts are enabled, the historical record of sharing changes, per-credit options, and which accounts an individual Reserved Instance or Savings Plan is shared with. */
export const makeGetBillingPreferences = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(getBillingPreferencesOperation()),
  );

/** Returns the metadata associated to the specified billing view ARN. */
export const makeGetBillingView = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(getBillingViewOperation()),
  );

/** Returns information about a specific private pricing contract, including its term (duration), eligible payer accounts, investment accounts, and legal entities. This operation is read-only. */
export const makeGetContractInformation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(getContractInformationOperation()),
  );

/** Returns the per-billing-month allocation history for credits applied to an Amazon Web Services account's bills. Traverses the consolidated billing family to capture cross-account credit applications. Supports pagination and optional filtering to a single credit. This call returns one page. Use getCreditAllocationHistoryPages to read subsequent pages. */
export const makeGetCreditAllocationHistory = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(getCreditAllocationHistoryOperation()),
  );

/** Returns the list of Amazon Web Services account credits for the specified account. Each credit includes its identifier, type, monetary amounts, applicable products, expiration, sharing configuration, and current enabled status. */
export const makeGetCredits = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(getCreditsOperation()),
  );

/** Returns a summary of Enterprise Support data aggregated across all accounts in the Enterprise Support profile. */
export const makeGetEnterpriseSupportChargeSummary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(
      getEnterpriseSupportChargeSummaryOperation(),
    ),
  );

/** Returns Enterprise Support contract details. */
export const makeGetEnterpriseSupportContractDetails = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(
      getEnterpriseSupportContractDetailsOperation(),
    ),
  );

/** Returns the resource-based policy document attached to the resource in JSON format. */
export const makeGetResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(getResourcePolicyOperation()),
  );

/** Lists the segments of a billing view over a given time period. Each segment identifies the billing domain (PRO_FORMA or BILLABLE) and the account relationships that apply during its time range. This call returns one page. Use listBillingViewSegmentsPages to read subsequent pages. */
export const makeListBillingViewSegments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(listBillingViewSegmentsOperation()),
  );

/** Lists the billing views available for a given time period. This call returns one page. Use listBillingViewsPages to read subsequent pages. */
export const makeListBillingViews = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(listBillingViewsOperation()),
  );

/** Returns Business Support charges broken down at the linked account level for a given billing month. This call returns one page. Use listBusinessSupportAccountChargesPages to read subsequent pages. */
export const makeListBusinessSupportAccountCharges = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(
      listBusinessSupportAccountChargesOperation(),
    ),
  );

/** Returns the history of Business Support subscription contracts across accounts. This call returns one page. Use listBusinessSupportSubscriptionHistoryPages to read subsequent pages. */
export const makeListBusinessSupportSubscriptionHistory = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(
      listBusinessSupportSubscriptionHistoryOperation(),
    ),
  );

/** Lists the private pricing contracts that your Amazon Web Services account is an eligible payer account of. This operation is read-only and paginated. This call returns one page. Use listContractsPages to read subsequent pages. */
export const makeListContracts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(listContractsOperation()),
  );

/** Lists the investment attestations submitted under a specific private pricing contract. Use this operation to track attestation status, including the terminal statuses DISBURSED, REJECTED, and CANCELLED. This operation is read-only and paginated. This call returns one page. Use listContractualInvestmentAttestationsPages to read subsequent pages. */
export const makeListContractualInvestmentAttestations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(
      listContractualInvestmentAttestationsOperation(),
    ),
  );

/** Lists the investment summaries within a specific private pricing contract. This operation is read-only and paginated. This call returns one page. Use listContractualInvestmentSummariesPages to read subsequent pages. */
export const makeListContractualInvestmentSummaries = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(
      listContractualInvestmentSummariesOperation(),
    ),
  );

/** Lists the investments within a specific investment summary. This operation is read-only and paginated. This call returns one page. Use listContractualInvestmentsPages to read subsequent pages. */
export const makeListContractualInvestments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(listContractualInvestmentsOperation()),
  );

/** Returns Support-eligible spend broken down at linked account level. This call returns one page. Use listEnterpriseSupportLinkedAccountChargesPages to read subsequent pages. */
export const makeListEnterpriseSupportLinkedAccountCharges = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(
      listEnterpriseSupportLinkedAccountChargesOperation(),
    ),
  );

/** Lists the source views (managed Amazon Web Services billing views) associated with the billing view. This call returns one page. Use listSourceViewsForBillingViewPages to read subsequent pages. */
export const makeListSourceViewsForBillingView = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(listSourceViewsForBillingViewOperation()),
  );

/** Lists tags associated with the billing view resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(listTagsForResourceOperation()),
  );

/** Redeems an Amazon Web Services promotional credit code on behalf of the calling account. On success, a new credit is added to the account's credit ledger with the amount, validity period, and applicable products defined by the promotion. The credit is then automatically applied to subsequent bills according to the standard credit application order. Success means AWS accepted the request. */
export const makeRedeemCredits = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(redeemCreditsOperation()),
  );

/** Splits the available balance of a credit into 2 to 99 new credits in the same account, and cancels the original credit. The new credits keep the original credit's end date and applicable products. */
export const makeSplitCredit = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(splitCreditOperation()),
  );

/** An API operation for adding one or more tags (key-value pairs) to a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(tagResourceOperation()),
  );

/** Moves a credit to another account in the same consolidated billing family. The credit keeps its ID, balance, end date, and applicable products. Only the account that owns the credit changes. */
export const makeTransferCredit = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(transferCreditOperation()),
  );

/** Removes one or more tags from a resource. Specify only tag keys in your request. Don't specify the value. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(untagResourceOperation()),
  );

/** Updates billing preferences for the specified feature. Each feature targets a distinct billing capability and has its own set of supported keys. The action sets the value for each provided key; keys not present in the request are unchanged. Success means AWS accepted the request. */
export const makeUpdateBillingPreferences = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(updateBillingPreferencesOperation()),
  );

/** An API to update the attributes of the billing view. */
export const makeUpdateBillingView = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingService)(updateBillingViewOperation()),
  );

/** The makeBillingClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeBillingClient = /* @__PURE__ */ map(AwsClient, (aws) => {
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
    disassociateSourceViews: bindOperation(disassociateSourceViewsOperation()),
    /** Retrieves billing preferences for the specified feature. Each feature controls a distinct billing capability: which accounts can share Reserved Instances or credits, whether billing alerts are enabled, the historical record of sharing changes, per-credit options, and which accounts an individual Reserved Instance or Savings Plan is shared with. */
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
    /** Splits the available balance of a credit into 2 to 99 new credits in the same account, and cancels the original credit. The new credits keep the original credit's end date and applicable products. */
    splitCredit: bindOperation(splitCreditOperation()),
    /** An API operation for adding one or more tags (key-value pairs) to a resource. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Moves a credit to another account in the same consolidated billing family. The credit keeps its ID, balance, end date, and applicable products. Only the account that owns the credit changes. */
    transferCredit: bindOperation(transferCreditOperation()),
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
});
