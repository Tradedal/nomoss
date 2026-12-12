import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AcceptAgreementCancellationRequestInput as Schemas_AcceptAgreementCancellationRequestInput,
  AcceptAgreementCancellationRequestOutput as Schemas_AcceptAgreementCancellationRequestOutput,
  AcceptAgreementPaymentRequestInput as Schemas_AcceptAgreementPaymentRequestInput,
  AcceptAgreementPaymentRequestOutput as Schemas_AcceptAgreementPaymentRequestOutput,
  AcceptAgreementRequestInput as Schemas_AcceptAgreementRequestInput,
  AcceptAgreementRequestOutput as Schemas_AcceptAgreementRequestOutput,
  AccessDeniedException as Schemas_AccessDeniedException,
  BatchCreateBillingAdjustmentRequestInput as Schemas_BatchCreateBillingAdjustmentRequestInput,
  BatchCreateBillingAdjustmentRequestOutput as Schemas_BatchCreateBillingAdjustmentRequestOutput,
  CancelAgreementCancellationRequestInput as Schemas_CancelAgreementCancellationRequestInput,
  CancelAgreementCancellationRequestOutput as Schemas_CancelAgreementCancellationRequestOutput,
  CancelAgreementInput as Schemas_CancelAgreementInput,
  CancelAgreementPaymentRequestInput as Schemas_CancelAgreementPaymentRequestInput,
  CancelAgreementPaymentRequestOutput as Schemas_CancelAgreementPaymentRequestOutput,
  ConflictException as Schemas_ConflictException,
  CreateAgreementRequestInput as Schemas_CreateAgreementRequestInput,
  CreateAgreementRequestOutput as Schemas_CreateAgreementRequestOutput,
  DescribeAgreementInput as Schemas_DescribeAgreementInput,
  DescribeAgreementOutput as Schemas_DescribeAgreementOutput,
  GetAgreementCancellationRequestInput as Schemas_GetAgreementCancellationRequestInput,
  GetAgreementCancellationRequestOutput as Schemas_GetAgreementCancellationRequestOutput,
  GetAgreementEntitlementsInput as Schemas_GetAgreementEntitlementsInput,
  GetAgreementEntitlementsOutput as Schemas_GetAgreementEntitlementsOutput,
  GetAgreementPaymentRequestInput as Schemas_GetAgreementPaymentRequestInput,
  GetAgreementPaymentRequestOutput as Schemas_GetAgreementPaymentRequestOutput,
  GetAgreementTermsInput as Schemas_GetAgreementTermsInput,
  GetAgreementTermsOutput as Schemas_GetAgreementTermsOutput,
  GetBillingAdjustmentRequestInput as Schemas_GetBillingAdjustmentRequestInput,
  GetBillingAdjustmentRequestOutput as Schemas_GetBillingAdjustmentRequestOutput,
  InternalServerException as Schemas_InternalServerException,
  ListAgreementCancellationRequestsInput as Schemas_ListAgreementCancellationRequestsInput,
  ListAgreementCancellationRequestsOutput as Schemas_ListAgreementCancellationRequestsOutput,
  ListAgreementChargesInput as Schemas_ListAgreementChargesInput,
  ListAgreementChargesOutput as Schemas_ListAgreementChargesOutput,
  ListAgreementInvoiceLineItemsInput as Schemas_ListAgreementInvoiceLineItemsInput,
  ListAgreementInvoiceLineItemsOutput as Schemas_ListAgreementInvoiceLineItemsOutput,
  ListAgreementPaymentRequestsInput as Schemas_ListAgreementPaymentRequestsInput,
  ListAgreementPaymentRequestsOutput as Schemas_ListAgreementPaymentRequestsOutput,
  ListBillingAdjustmentRequestsInput as Schemas_ListBillingAdjustmentRequestsInput,
  ListBillingAdjustmentRequestsOutput as Schemas_ListBillingAdjustmentRequestsOutput,
  RejectAgreementCancellationRequestInput as Schemas_RejectAgreementCancellationRequestInput,
  RejectAgreementCancellationRequestOutput as Schemas_RejectAgreementCancellationRequestOutput,
  RejectAgreementPaymentRequestInput as Schemas_RejectAgreementPaymentRequestInput,
  RejectAgreementPaymentRequestOutput as Schemas_RejectAgreementPaymentRequestOutput,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  SearchAgreementsInput as Schemas_SearchAgreementsInput,
  SearchAgreementsOutput as Schemas_SearchAgreementsOutput,
  SendAgreementCancellationRequestInput as Schemas_SendAgreementCancellationRequestInput,
  SendAgreementCancellationRequestOutput as Schemas_SendAgreementCancellationRequestOutput,
  SendAgreementPaymentRequestInput as Schemas_SendAgreementPaymentRequestInput,
  SendAgreementPaymentRequestOutput as Schemas_SendAgreementPaymentRequestOutput,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  ThrottlingException as Schemas_ThrottlingException,
  UpdatePurchaseOrdersInput as Schemas_UpdatePurchaseOrdersInput,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const marketplaceAgreementService: AwsServiceDefinition = {
  service: "com.amazonaws.marketplaceagreement#AWSMPCommerceService_v20200301",
  version: "2020-03-01",
  protocol: "awsJson1_0",
  signingName: "aws-marketplace",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://agreement-marketplace.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://agreement-marketplace.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://agreement-marketplace.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://agreement-marketplace.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://agreement-marketplace.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://agreement-marketplace.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://agreement-marketplace-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://agreement-marketplace-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://agreement-marketplace-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://agreement-marketplace-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://agreement-marketplace-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://agreement-marketplace-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://agreement-marketplace.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://agreement-marketplace.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://agreement-marketplace.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://agreement-marketplace.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://agreement-marketplace.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://agreement-marketplace.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://agreement-marketplace-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://agreement-marketplace-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://agreement-marketplace-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://agreement-marketplace-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://agreement-marketplace-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://agreement-marketplace-fips.{region}.api.amazonwebservices.eu",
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

const marketplaceAgreementErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const marketplaceAgreementErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const marketplaceAgreementErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const marketplaceAgreementErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const marketplaceAgreementErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const marketplaceAgreementErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const marketplaceAgreementErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const acceptAgreementCancellationRequestOperation = () =>
  ({
    name: "AcceptAgreementCancellationRequest",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSMPCommerceService_v20200301.AcceptAgreementCancellationRequest",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_AcceptAgreementCancellationRequestInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_AcceptAgreementCancellationRequestInput,
    output: Schemas_AcceptAgreementCancellationRequestOutput,
    errors: [
      marketplaceAgreementErrorValidationException,
      marketplaceAgreementErrorAccessDeniedException,
      marketplaceAgreementErrorResourceNotFoundException,
      marketplaceAgreementErrorConflictException,
      marketplaceAgreementErrorThrottlingException,
      marketplaceAgreementErrorInternalServerException,
    ],
  }) as const;

const acceptAgreementPaymentRequestOperation = () =>
  ({
    name: "AcceptAgreementPaymentRequest",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSMPCommerceService_v20200301.AcceptAgreementPaymentRequest",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_AcceptAgreementPaymentRequestInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_AcceptAgreementPaymentRequestInput,
    output: Schemas_AcceptAgreementPaymentRequestOutput,
    errors: [
      marketplaceAgreementErrorValidationException,
      marketplaceAgreementErrorAccessDeniedException,
      marketplaceAgreementErrorResourceNotFoundException,
      marketplaceAgreementErrorConflictException,
      marketplaceAgreementErrorThrottlingException,
      marketplaceAgreementErrorInternalServerException,
    ],
  }) as const;

const acceptAgreementRequestOperation = () =>
  ({
    name: "AcceptAgreementRequest",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSMPCommerceService_v20200301.AcceptAgreementRequest",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_AcceptAgreementRequestInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_AcceptAgreementRequestInput,
    output: Schemas_AcceptAgreementRequestOutput,
    errors: [
      marketplaceAgreementErrorValidationException,
      marketplaceAgreementErrorAccessDeniedException,
      marketplaceAgreementErrorResourceNotFoundException,
      marketplaceAgreementErrorConflictException,
      marketplaceAgreementErrorThrottlingException,
      marketplaceAgreementErrorInternalServerException,
    ],
  }) as const;

const batchCreateBillingAdjustmentRequestOperation = () =>
  ({
    name: "BatchCreateBillingAdjustmentRequest",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSMPCommerceService_v20200301.BatchCreateBillingAdjustmentRequest",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_BatchCreateBillingAdjustmentRequestInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_BatchCreateBillingAdjustmentRequestInput,
    output: Schemas_BatchCreateBillingAdjustmentRequestOutput,
    errors: [
      marketplaceAgreementErrorValidationException,
      marketplaceAgreementErrorAccessDeniedException,
      marketplaceAgreementErrorConflictException,
      marketplaceAgreementErrorThrottlingException,
      marketplaceAgreementErrorInternalServerException,
    ],
  }) as const;

const cancelAgreementOperation = () =>
  ({
    name: "CancelAgreement",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSMPCommerceService_v20200301.CancelAgreement",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CancelAgreementInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CancelAgreementInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      marketplaceAgreementErrorValidationException,
      marketplaceAgreementErrorAccessDeniedException,
      marketplaceAgreementErrorResourceNotFoundException,
      marketplaceAgreementErrorConflictException,
      marketplaceAgreementErrorThrottlingException,
      marketplaceAgreementErrorInternalServerException,
    ],
  }) as const;

const cancelAgreementCancellationRequestOperation = () =>
  ({
    name: "CancelAgreementCancellationRequest",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSMPCommerceService_v20200301.CancelAgreementCancellationRequest",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CancelAgreementCancellationRequestInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CancelAgreementCancellationRequestInput,
    output: Schemas_CancelAgreementCancellationRequestOutput,
    errors: [
      marketplaceAgreementErrorValidationException,
      marketplaceAgreementErrorAccessDeniedException,
      marketplaceAgreementErrorResourceNotFoundException,
      marketplaceAgreementErrorConflictException,
      marketplaceAgreementErrorThrottlingException,
      marketplaceAgreementErrorInternalServerException,
    ],
  }) as const;

const cancelAgreementPaymentRequestOperation = () =>
  ({
    name: "CancelAgreementPaymentRequest",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSMPCommerceService_v20200301.CancelAgreementPaymentRequest",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CancelAgreementPaymentRequestInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CancelAgreementPaymentRequestInput,
    output: Schemas_CancelAgreementPaymentRequestOutput,
    errors: [
      marketplaceAgreementErrorValidationException,
      marketplaceAgreementErrorAccessDeniedException,
      marketplaceAgreementErrorResourceNotFoundException,
      marketplaceAgreementErrorConflictException,
      marketplaceAgreementErrorThrottlingException,
      marketplaceAgreementErrorInternalServerException,
    ],
  }) as const;

const createAgreementRequestOperation = () =>
  ({
    name: "CreateAgreementRequest",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSMPCommerceService_v20200301.CreateAgreementRequest",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_CreateAgreementRequestInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateAgreementRequestInput,
    output: Schemas_CreateAgreementRequestOutput,
    errors: [
      marketplaceAgreementErrorValidationException,
      marketplaceAgreementErrorServiceQuotaExceededException,
      marketplaceAgreementErrorAccessDeniedException,
      marketplaceAgreementErrorResourceNotFoundException,
      marketplaceAgreementErrorConflictException,
      marketplaceAgreementErrorThrottlingException,
      marketplaceAgreementErrorInternalServerException,
    ],
  }) as const;

const describeAgreementOperation = () =>
  ({
    name: "DescribeAgreement",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSMPCommerceService_v20200301.DescribeAgreement",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DescribeAgreementInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeAgreementInput,
    output: Schemas_DescribeAgreementOutput,
    errors: [
      marketplaceAgreementErrorValidationException,
      marketplaceAgreementErrorAccessDeniedException,
      marketplaceAgreementErrorResourceNotFoundException,
      marketplaceAgreementErrorThrottlingException,
      marketplaceAgreementErrorInternalServerException,
    ],
  }) as const;

const getAgreementCancellationRequestOperation = () =>
  ({
    name: "GetAgreementCancellationRequest",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSMPCommerceService_v20200301.GetAgreementCancellationRequest",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetAgreementCancellationRequestInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetAgreementCancellationRequestInput,
    output: Schemas_GetAgreementCancellationRequestOutput,
    errors: [
      marketplaceAgreementErrorValidationException,
      marketplaceAgreementErrorAccessDeniedException,
      marketplaceAgreementErrorResourceNotFoundException,
      marketplaceAgreementErrorThrottlingException,
      marketplaceAgreementErrorInternalServerException,
    ],
  }) as const;

const getAgreementEntitlementsOperation = () =>
  ({
    name: "GetAgreementEntitlements",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSMPCommerceService_v20200301.GetAgreementEntitlements",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_GetAgreementEntitlementsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetAgreementEntitlementsInput,
    output: Schemas_GetAgreementEntitlementsOutput,
    errors: [
      marketplaceAgreementErrorValidationException,
      marketplaceAgreementErrorAccessDeniedException,
      marketplaceAgreementErrorResourceNotFoundException,
      marketplaceAgreementErrorThrottlingException,
      marketplaceAgreementErrorInternalServerException,
    ],
  }) as const;

const getAgreementPaymentRequestOperation = () =>
  ({
    name: "GetAgreementPaymentRequest",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSMPCommerceService_v20200301.GetAgreementPaymentRequest",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetAgreementPaymentRequestInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetAgreementPaymentRequestInput,
    output: Schemas_GetAgreementPaymentRequestOutput,
    errors: [
      marketplaceAgreementErrorValidationException,
      marketplaceAgreementErrorAccessDeniedException,
      marketplaceAgreementErrorResourceNotFoundException,
      marketplaceAgreementErrorThrottlingException,
      marketplaceAgreementErrorInternalServerException,
    ],
  }) as const;

const getAgreementTermsOperation = () =>
  ({
    name: "GetAgreementTerms",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSMPCommerceService_v20200301.GetAgreementTerms",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_GetAgreementTermsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetAgreementTermsInput,
    output: Schemas_GetAgreementTermsOutput,
    errors: [
      marketplaceAgreementErrorValidationException,
      marketplaceAgreementErrorAccessDeniedException,
      marketplaceAgreementErrorResourceNotFoundException,
      marketplaceAgreementErrorThrottlingException,
      marketplaceAgreementErrorInternalServerException,
    ],
  }) as const;

const getBillingAdjustmentRequestOperation = () =>
  ({
    name: "GetBillingAdjustmentRequest",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSMPCommerceService_v20200301.GetBillingAdjustmentRequest",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetBillingAdjustmentRequestInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetBillingAdjustmentRequestInput,
    output: Schemas_GetBillingAdjustmentRequestOutput,
    errors: [
      marketplaceAgreementErrorValidationException,
      marketplaceAgreementErrorAccessDeniedException,
      marketplaceAgreementErrorResourceNotFoundException,
      marketplaceAgreementErrorThrottlingException,
      marketplaceAgreementErrorInternalServerException,
    ],
  }) as const;

const listAgreementCancellationRequestsOperation = () =>
  ({
    name: "ListAgreementCancellationRequests",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSMPCommerceService_v20200301.ListAgreementCancellationRequests",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListAgreementCancellationRequestsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListAgreementCancellationRequestsInput,
    output: Schemas_ListAgreementCancellationRequestsOutput,
    errors: [
      marketplaceAgreementErrorValidationException,
      marketplaceAgreementErrorAccessDeniedException,
      marketplaceAgreementErrorThrottlingException,
      marketplaceAgreementErrorInternalServerException,
    ],
  }) as const;

const listAgreementChargesOperation = () =>
  ({
    name: "ListAgreementCharges",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSMPCommerceService_v20200301.ListAgreementCharges",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListAgreementChargesInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListAgreementChargesInput,
    output: Schemas_ListAgreementChargesOutput,
    errors: [
      marketplaceAgreementErrorValidationException,
      marketplaceAgreementErrorAccessDeniedException,
      marketplaceAgreementErrorThrottlingException,
      marketplaceAgreementErrorInternalServerException,
    ],
  }) as const;

const listAgreementInvoiceLineItemsOperation = () =>
  ({
    name: "ListAgreementInvoiceLineItems",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSMPCommerceService_v20200301.ListAgreementInvoiceLineItems",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListAgreementInvoiceLineItemsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListAgreementInvoiceLineItemsInput,
    output: Schemas_ListAgreementInvoiceLineItemsOutput,
    errors: [
      marketplaceAgreementErrorValidationException,
      marketplaceAgreementErrorAccessDeniedException,
      marketplaceAgreementErrorResourceNotFoundException,
      marketplaceAgreementErrorThrottlingException,
      marketplaceAgreementErrorInternalServerException,
    ],
  }) as const;

const listAgreementPaymentRequestsOperation = () =>
  ({
    name: "ListAgreementPaymentRequests",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSMPCommerceService_v20200301.ListAgreementPaymentRequests",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListAgreementPaymentRequestsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListAgreementPaymentRequestsInput,
    output: Schemas_ListAgreementPaymentRequestsOutput,
    errors: [
      marketplaceAgreementErrorValidationException,
      marketplaceAgreementErrorAccessDeniedException,
      marketplaceAgreementErrorThrottlingException,
      marketplaceAgreementErrorInternalServerException,
    ],
  }) as const;

const listBillingAdjustmentRequestsOperation = () =>
  ({
    name: "ListBillingAdjustmentRequests",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSMPCommerceService_v20200301.ListBillingAdjustmentRequests",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListBillingAdjustmentRequestsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListBillingAdjustmentRequestsInput,
    output: Schemas_ListBillingAdjustmentRequestsOutput,
    errors: [
      marketplaceAgreementErrorValidationException,
      marketplaceAgreementErrorAccessDeniedException,
      marketplaceAgreementErrorThrottlingException,
      marketplaceAgreementErrorInternalServerException,
    ],
  }) as const;

const rejectAgreementCancellationRequestOperation = () =>
  ({
    name: "RejectAgreementCancellationRequest",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSMPCommerceService_v20200301.RejectAgreementCancellationRequest",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_RejectAgreementCancellationRequestInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_RejectAgreementCancellationRequestInput,
    output: Schemas_RejectAgreementCancellationRequestOutput,
    errors: [
      marketplaceAgreementErrorValidationException,
      marketplaceAgreementErrorAccessDeniedException,
      marketplaceAgreementErrorResourceNotFoundException,
      marketplaceAgreementErrorConflictException,
      marketplaceAgreementErrorThrottlingException,
      marketplaceAgreementErrorInternalServerException,
    ],
  }) as const;

const rejectAgreementPaymentRequestOperation = () =>
  ({
    name: "RejectAgreementPaymentRequest",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSMPCommerceService_v20200301.RejectAgreementPaymentRequest",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_RejectAgreementPaymentRequestInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_RejectAgreementPaymentRequestInput,
    output: Schemas_RejectAgreementPaymentRequestOutput,
    errors: [
      marketplaceAgreementErrorValidationException,
      marketplaceAgreementErrorAccessDeniedException,
      marketplaceAgreementErrorResourceNotFoundException,
      marketplaceAgreementErrorConflictException,
      marketplaceAgreementErrorThrottlingException,
      marketplaceAgreementErrorInternalServerException,
    ],
  }) as const;

const searchAgreementsOperation = () =>
  ({
    name: "SearchAgreements",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSMPCommerceService_v20200301.SearchAgreements",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_SearchAgreementsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_SearchAgreementsInput,
    output: Schemas_SearchAgreementsOutput,
    errors: [
      marketplaceAgreementErrorValidationException,
      marketplaceAgreementErrorAccessDeniedException,
      marketplaceAgreementErrorThrottlingException,
      marketplaceAgreementErrorInternalServerException,
    ],
  }) as const;

const sendAgreementCancellationRequestOperation = () =>
  ({
    name: "SendAgreementCancellationRequest",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSMPCommerceService_v20200301.SendAgreementCancellationRequest",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_SendAgreementCancellationRequestInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_SendAgreementCancellationRequestInput,
    output: Schemas_SendAgreementCancellationRequestOutput,
    errors: [
      marketplaceAgreementErrorValidationException,
      marketplaceAgreementErrorAccessDeniedException,
      marketplaceAgreementErrorResourceNotFoundException,
      marketplaceAgreementErrorConflictException,
      marketplaceAgreementErrorThrottlingException,
      marketplaceAgreementErrorInternalServerException,
    ],
  }) as const;

const sendAgreementPaymentRequestOperation = () =>
  ({
    name: "SendAgreementPaymentRequest",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSMPCommerceService_v20200301.SendAgreementPaymentRequest",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_SendAgreementPaymentRequestInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_SendAgreementPaymentRequestInput,
    output: Schemas_SendAgreementPaymentRequestOutput,
    errors: [
      marketplaceAgreementErrorValidationException,
      marketplaceAgreementErrorAccessDeniedException,
      marketplaceAgreementErrorResourceNotFoundException,
      marketplaceAgreementErrorConflictException,
      marketplaceAgreementErrorThrottlingException,
      marketplaceAgreementErrorInternalServerException,
    ],
  }) as const;

const updatePurchaseOrdersOperation = () =>
  ({
    name: "UpdatePurchaseOrders",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSMPCommerceService_v20200301.UpdatePurchaseOrders",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdatePurchaseOrdersInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdatePurchaseOrdersInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      marketplaceAgreementErrorValidationException,
      marketplaceAgreementErrorAccessDeniedException,
      marketplaceAgreementErrorResourceNotFoundException,
      marketplaceAgreementErrorConflictException,
      marketplaceAgreementErrorThrottlingException,
      marketplaceAgreementErrorInternalServerException,
    ],
  }) as const;

/** Allows buyers (acceptors) to accept a cancellation request that is in PENDING_APPROVAL status. Once accepted, the cancellation request transitions to APPROVED status and the agreement cancellation will be processed. */
export const makeAcceptAgreementCancellationRequest = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      acceptAgreementCancellationRequestOperation(),
    ),
  );

/** Allows buyers (acceptors) to accept a payment request that is in PENDING_APPROVAL status. Once accepted, the payment request transitions to APPROVED status and the charge will be processed. Buyers can optionally provide a purchase order reference for their internal tracking. */
export const makeAcceptAgreementPaymentRequest = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      acceptAgreementPaymentRequestOperation(),
    ),
  );

/** Accepts an agreement request to finalize the agreement. The acceptor can optionally provide purchase orders to associate with the agreement charges. */
export const makeAcceptAgreementRequest = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      acceptAgreementRequestOperation(),
    ),
  );

/** Allows sellers (proposers) to submit billing adjustment requests for one or more invoices within an agreement. Each entry in the batch specifies an invoice and the adjustment amount. The operation returns successfully created adjustment request IDs and any errors for entries that failed to process. */
export const makeBatchCreateBillingAdjustmentRequest = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      batchCreateBillingAdjustmentRequestOperation(),
    ),
  );

/** Allows an acceptor to cancel an active agreement. Not all agreements are eligible for cancellation. Use the error response to determine why a cancellation request was rejected. Success means AWS accepted the request. */
export const makeCancelAgreement = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(cancelAgreementOperation()),
  );

/** Allows sellers (proposers) to withdraw an existing agreement cancellation request that is in a pending state. Once cancelled, the cancellation request transitions to CANCELLED status and can no longer be approved or rejected by the buyer. */
export const makeCancelAgreementCancellationRequest = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      cancelAgreementCancellationRequestOperation(),
    ),
  );

/** Allows sellers (proposers) to cancel a payment request that is in PENDING_APPROVAL status. Once cancelled, the payment request transitions to CANCELLED status and can no longer be accepted or rejected by the buyer. */
export const makeCancelAgreementPaymentRequest = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      cancelAgreementPaymentRequestOperation(),
    ),
  );

/** Creates an agreement request that acts as a quote for the terms you want to accept. The agreement request captures the requested terms, calculates charges, and returns a summary. Use AcceptAgreementRequest with the returned agreementRequestId to finalize the agreement. */
export const makeCreateAgreementRequest = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      createAgreementRequestOperation(),
    ),
  );

/** Provides details about an agreement, such as the proposer, acceptor, start date, and end date. */
export const makeDescribeAgreement = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      describeAgreementOperation(),
    ),
  );

/** Retrieves detailed information about a specific agreement cancellation request. Both sellers (proposers) and buyers (acceptors) can use this operation to view cancellation requests associated with their agreements. */
export const makeGetAgreementCancellationRequest = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      getAgreementCancellationRequestOperation(),
    ),
  );

/** Obtains details about the entitlements of an agreement. This call returns one page. Use getAgreementEntitlementsPages to read subsequent pages. */
export const makeGetAgreementEntitlements = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      getAgreementEntitlementsOperation(),
    ),
  );

/** Retrieves detailed information about a specific payment request. Both sellers (proposers) and buyers (acceptors) can use this operation to view payment requests associated with their agreements. The response includes the current status, charge details, timestamps, and the charge ID if the request has been approved. */
export const makeGetAgreementPaymentRequest = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      getAgreementPaymentRequestOperation(),
    ),
  );

/** Obtains details about the terms in an agreement that you participated in as proposer or acceptor. This call returns one page. Use getAgreementTermsPages to read subsequent pages. */
export const makeGetAgreementTerms = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      getAgreementTermsOperation(),
    ),
  );

/** Retrieves detailed information about a specific billing adjustment request. Sellers (proposers) can use this operation to view the status and details of a billing adjustment request they submitted. */
export const makeGetBillingAdjustmentRequest = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      getBillingAdjustmentRequestOperation(),
    ),
  );

/** Lists agreement cancellation requests available to you as a seller or buyer. Both sellers (proposers) and buyers (acceptors) can use this operation to find cancellation requests by specifying their party type and applying optional filters. This call returns one page. Use listAgreementCancellationRequestsPages to read subsequent pages. */
export const makeListAgreementCancellationRequests = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      listAgreementCancellationRequestsOperation(),
    ),
  );

/** Allows acceptors to view charges and purchase orders that are associated with an agreement. The response includes details about all charges regardless of whether a purchase order is linked to each charge. This call returns one page. Use listAgreementChargesPages to read subsequent pages. */
export const makeListAgreementCharges = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      listAgreementChargesOperation(),
    ),
  );

/** Allows sellers (proposers) to retrieve aggregated billing data from AWS Marketplace agreements using flexible grouping. Supports invoice-level aggregation with filtering by billing period, invoice type, and issued date. This call returns one page. Use listAgreementInvoiceLineItemsPages to read subsequent pages. */
export const makeListAgreementInvoiceLineItems = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      listAgreementInvoiceLineItemsOperation(),
    ),
  );

/** Lists payment requests available to you as a seller or buyer. Both sellers (proposers) and buyers (acceptors) can use this operation to find payment requests by specifying their party type and applying optional parameters. This call returns one page. Use listAgreementPaymentRequestsPages to read subsequent pages. */
export const makeListAgreementPaymentRequests = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      listAgreementPaymentRequestsOperation(),
    ),
  );

/** Lists billing adjustment requests for a specific agreement. Sellers (proposers) can use this operation to view all billing adjustment requests associated with an agreement. This call returns one page. Use listBillingAdjustmentRequestsPages to read subsequent pages. */
export const makeListBillingAdjustmentRequests = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      listBillingAdjustmentRequestsOperation(),
    ),
  );

/** Allows buyers (acceptors) to reject a cancellation request that is in PENDING_APPROVAL status. Once rejected, the cancellation request transitions to REJECTED status and the agreement remains active. Buyers must provide a reason for the rejection. */
export const makeRejectAgreementCancellationRequest = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      rejectAgreementCancellationRequestOperation(),
    ),
  );

/** Allows buyers (acceptors) to reject a payment request that is in PENDING_APPROVAL status. Once rejected, the payment request transitions to REJECTED status and cannot be accepted. Buyers can optionally provide a reason for the rejection. */
export const makeRejectAgreementPaymentRequest = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      rejectAgreementPaymentRequestOperation(),
    ),
  );

/** Searches across all agreements that a proposer or an acceptor has in AWS Marketplace. The search returns a list of agreements with basic agreement information. This call returns one page. Use searchAgreementsPages to read subsequent pages. */
export const makeSearchAgreements = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(searchAgreementsOperation()),
  );

/** Allows sellers (proposers) to submit a cancellation request for an active agreement. The cancellation request is created in PENDING_APPROVAL status, at which point the buyer can review it. */
export const makeSendAgreementCancellationRequest = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      sendAgreementCancellationRequestOperation(),
    ),
  );

/** Allows sellers (proposers) to submit a payment request to buyers (acceptors) for a specific charge amount for an agreement that includes a VariablePaymentTerm. The payment request is created in PENDING_APPROVAL status, at which point the buyer can accept or reject it. */
export const makeSendAgreementPaymentRequest = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      sendAgreementPaymentRequestOperation(),
    ),
  );

/** Allows acceptors to associate purchase orders with agreement charges after an agreement is created. Success means AWS accepted the request. */
export const makeUpdatePurchaseOrders = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      updatePurchaseOrdersOperation(),
    ),
  );

/** The makeMarketplaceAgreementClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeMarketplaceAgreementClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(marketplaceAgreementService);
    const bindOperationPages = aws.bindOperationPages(
      marketplaceAgreementService,
    );
    const getAgreementEntitlementsOperationDefinition =
      getAgreementEntitlementsOperation();
    const getAgreementTermsOperationDefinition = getAgreementTermsOperation();
    const listAgreementCancellationRequestsOperationDefinition =
      listAgreementCancellationRequestsOperation();
    const listAgreementChargesOperationDefinition =
      listAgreementChargesOperation();
    const listAgreementInvoiceLineItemsOperationDefinition =
      listAgreementInvoiceLineItemsOperation();
    const listAgreementPaymentRequestsOperationDefinition =
      listAgreementPaymentRequestsOperation();
    const listBillingAdjustmentRequestsOperationDefinition =
      listBillingAdjustmentRequestsOperation();
    const searchAgreementsOperationDefinition = searchAgreementsOperation();
    return {
      /** Allows buyers (acceptors) to accept a cancellation request that is in PENDING_APPROVAL status. Once accepted, the cancellation request transitions to APPROVED status and the agreement cancellation will be processed. */
      acceptAgreementCancellationRequest: bindOperation(
        acceptAgreementCancellationRequestOperation(),
      ),
      /** Allows buyers (acceptors) to accept a payment request that is in PENDING_APPROVAL status. Once accepted, the payment request transitions to APPROVED status and the charge will be processed. Buyers can optionally provide a purchase order reference for their internal tracking. */
      acceptAgreementPaymentRequest: bindOperation(
        acceptAgreementPaymentRequestOperation(),
      ),
      /** Accepts an agreement request to finalize the agreement. The acceptor can optionally provide purchase orders to associate with the agreement charges. */
      acceptAgreementRequest: bindOperation(acceptAgreementRequestOperation()),
      /** Allows sellers (proposers) to submit billing adjustment requests for one or more invoices within an agreement. Each entry in the batch specifies an invoice and the adjustment amount. The operation returns successfully created adjustment request IDs and any errors for entries that failed to process. */
      batchCreateBillingAdjustmentRequest: bindOperation(
        batchCreateBillingAdjustmentRequestOperation(),
      ),
      /** Allows an acceptor to cancel an active agreement. Not all agreements are eligible for cancellation. Use the error response to determine why a cancellation request was rejected. Success means AWS accepted the request. */
      cancelAgreement: bindOperation(cancelAgreementOperation()),
      /** Allows sellers (proposers) to withdraw an existing agreement cancellation request that is in a pending state. Once cancelled, the cancellation request transitions to CANCELLED status and can no longer be approved or rejected by the buyer. */
      cancelAgreementCancellationRequest: bindOperation(
        cancelAgreementCancellationRequestOperation(),
      ),
      /** Allows sellers (proposers) to cancel a payment request that is in PENDING_APPROVAL status. Once cancelled, the payment request transitions to CANCELLED status and can no longer be accepted or rejected by the buyer. */
      cancelAgreementPaymentRequest: bindOperation(
        cancelAgreementPaymentRequestOperation(),
      ),
      /** Creates an agreement request that acts as a quote for the terms you want to accept. The agreement request captures the requested terms, calculates charges, and returns a summary. Use AcceptAgreementRequest with the returned agreementRequestId to finalize the agreement. */
      createAgreementRequest: bindOperation(createAgreementRequestOperation()),
      /** Provides details about an agreement, such as the proposer, acceptor, start date, and end date. */
      describeAgreement: bindOperation(describeAgreementOperation()),
      /** Retrieves detailed information about a specific agreement cancellation request. Both sellers (proposers) and buyers (acceptors) can use this operation to view cancellation requests associated with their agreements. */
      getAgreementCancellationRequest: bindOperation(
        getAgreementCancellationRequestOperation(),
      ),
      /** Obtains details about the entitlements of an agreement. This call returns one page. Use getAgreementEntitlementsPages to read subsequent pages. */
      getAgreementEntitlements: bindOperation(
        getAgreementEntitlementsOperationDefinition,
      ),
      /** Retrieves detailed information about a specific payment request. Both sellers (proposers) and buyers (acceptors) can use this operation to view payment requests associated with their agreements. The response includes the current status, charge details, timestamps, and the charge ID if the request has been approved. */
      getAgreementPaymentRequest: bindOperation(
        getAgreementPaymentRequestOperation(),
      ),
      /** Obtains details about the terms in an agreement that you participated in as proposer or acceptor. This call returns one page. Use getAgreementTermsPages to read subsequent pages. */
      getAgreementTerms: bindOperation(getAgreementTermsOperationDefinition),
      /** Retrieves detailed information about a specific billing adjustment request. Sellers (proposers) can use this operation to view the status and details of a billing adjustment request they submitted. */
      getBillingAdjustmentRequest: bindOperation(
        getBillingAdjustmentRequestOperation(),
      ),
      /** Lists agreement cancellation requests available to you as a seller or buyer. Both sellers (proposers) and buyers (acceptors) can use this operation to find cancellation requests by specifying their party type and applying optional filters. This call returns one page. Use listAgreementCancellationRequestsPages to read subsequent pages. */
      listAgreementCancellationRequests: bindOperation(
        listAgreementCancellationRequestsOperationDefinition,
      ),
      /** Allows acceptors to view charges and purchase orders that are associated with an agreement. The response includes details about all charges regardless of whether a purchase order is linked to each charge. This call returns one page. Use listAgreementChargesPages to read subsequent pages. */
      listAgreementCharges: bindOperation(
        listAgreementChargesOperationDefinition,
      ),
      /** Allows sellers (proposers) to retrieve aggregated billing data from AWS Marketplace agreements using flexible grouping. Supports invoice-level aggregation with filtering by billing period, invoice type, and issued date. This call returns one page. Use listAgreementInvoiceLineItemsPages to read subsequent pages. */
      listAgreementInvoiceLineItems: bindOperation(
        listAgreementInvoiceLineItemsOperationDefinition,
      ),
      /** Lists payment requests available to you as a seller or buyer. Both sellers (proposers) and buyers (acceptors) can use this operation to find payment requests by specifying their party type and applying optional parameters. This call returns one page. Use listAgreementPaymentRequestsPages to read subsequent pages. */
      listAgreementPaymentRequests: bindOperation(
        listAgreementPaymentRequestsOperationDefinition,
      ),
      /** Lists billing adjustment requests for a specific agreement. Sellers (proposers) can use this operation to view all billing adjustment requests associated with an agreement. This call returns one page. Use listBillingAdjustmentRequestsPages to read subsequent pages. */
      listBillingAdjustmentRequests: bindOperation(
        listBillingAdjustmentRequestsOperationDefinition,
      ),
      /** Allows buyers (acceptors) to reject a cancellation request that is in PENDING_APPROVAL status. Once rejected, the cancellation request transitions to REJECTED status and the agreement remains active. Buyers must provide a reason for the rejection. */
      rejectAgreementCancellationRequest: bindOperation(
        rejectAgreementCancellationRequestOperation(),
      ),
      /** Allows buyers (acceptors) to reject a payment request that is in PENDING_APPROVAL status. Once rejected, the payment request transitions to REJECTED status and cannot be accepted. Buyers can optionally provide a reason for the rejection. */
      rejectAgreementPaymentRequest: bindOperation(
        rejectAgreementPaymentRequestOperation(),
      ),
      /** Searches across all agreements that a proposer or an acceptor has in AWS Marketplace. The search returns a list of agreements with basic agreement information. This call returns one page. Use searchAgreementsPages to read subsequent pages. */
      searchAgreements: bindOperation(searchAgreementsOperationDefinition),
      /** Allows sellers (proposers) to submit a cancellation request for an active agreement. The cancellation request is created in PENDING_APPROVAL status, at which point the buyer can review it. */
      sendAgreementCancellationRequest: bindOperation(
        sendAgreementCancellationRequestOperation(),
      ),
      /** Allows sellers (proposers) to submit a payment request to buyers (acceptors) for a specific charge amount for an agreement that includes a VariablePaymentTerm. The payment request is created in PENDING_APPROVAL status, at which point the buyer can accept or reject it. */
      sendAgreementPaymentRequest: bindOperation(
        sendAgreementPaymentRequestOperation(),
      ),
      /** Allows acceptors to associate purchase orders with agreement charges after an agreement is created. Success means AWS accepted the request. */
      updatePurchaseOrders: bindOperation(updatePurchaseOrdersOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getAgreementEntitlementsPages: bindOperationPages(
        getAgreementEntitlementsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getAgreementTermsPages: bindOperationPages(
        getAgreementTermsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAgreementCancellationRequestsPages: bindOperationPages(
        listAgreementCancellationRequestsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAgreementChargesPages: bindOperationPages(
        listAgreementChargesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAgreementInvoiceLineItemsPages: bindOperationPages(
        listAgreementInvoiceLineItemsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAgreementPaymentRequestsPages: bindOperationPages(
        listAgreementPaymentRequestsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBillingAdjustmentRequestsPages: bindOperationPages(
        listBillingAdjustmentRequestsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      searchAgreementsPages: bindOperationPages(
        searchAgreementsOperationDefinition,
      ),
    };
  },
);
