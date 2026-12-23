import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
import {
  AcceptAgreementApprovalInput,
  AcceptAgreementCancellationRequestInput,
  AcceptAgreementCancellationRequestOutput,
  AcceptAgreementPaymentRequestInput,
  AcceptAgreementPaymentRequestOutput,
  AcceptAgreementRequestInput,
  AcceptAgreementRequestOutput,
  AccessDeniedException,
  BatchCreateBillingAdjustmentRequestInput,
  BatchCreateBillingAdjustmentRequestOutput,
  CancelAgreementCancellationRequestInput,
  CancelAgreementCancellationRequestOutput,
  CancelAgreementInput,
  CancelAgreementPaymentRequestInput,
  CancelAgreementPaymentRequestOutput,
  CancelAgreementRequestInput,
  ConflictException,
  CreateAgreementRequestInput,
  CreateAgreementRequestOutput,
  DescribeAgreementInput,
  DescribeAgreementOutput,
  GetAgreementApprovalInput,
  GetAgreementApprovalOutput,
  GetAgreementCancellationRequestInput,
  GetAgreementCancellationRequestOutput,
  GetAgreementContactsInput,
  GetAgreementContactsOutput,
  GetAgreementEntitlementsInput,
  GetAgreementEntitlementsOutput,
  GetAgreementPaymentRequestInput,
  GetAgreementPaymentRequestOutput,
  GetAgreementRequestApprovalPlansInput,
  GetAgreementRequestApprovalPlansOutput,
  GetAgreementRequestInput,
  GetAgreementRequestOutput,
  GetAgreementRequestTermsInput,
  GetAgreementRequestTermsOutput,
  GetAgreementTermsInput,
  GetAgreementTermsOutput,
  GetBillingAdjustmentRequestInput,
  GetBillingAdjustmentRequestOutput,
  InternalServerException,
  ListAgreementApprovalsInput,
  ListAgreementApprovalsOutput,
  ListAgreementCancellationRequestsInput,
  ListAgreementCancellationRequestsOutput,
  ListAgreementChargesInput,
  ListAgreementChargesOutput,
  ListAgreementInvoiceLineItemsInput,
  ListAgreementInvoiceLineItemsOutput,
  ListAgreementPaymentRequestsInput,
  ListAgreementPaymentRequestsOutput,
  ListAgreementRequestsInput,
  ListAgreementRequestsOutput,
  ListBillingAdjustmentRequestsInput,
  ListBillingAdjustmentRequestsOutput,
  RejectAgreementApprovalInput,
  RejectAgreementCancellationRequestInput,
  RejectAgreementCancellationRequestOutput,
  RejectAgreementPaymentRequestInput,
  RejectAgreementPaymentRequestOutput,
  ResourceNotFoundException,
  SearchAgreementsInput,
  SearchAgreementsOutput,
  SendAgreementCancellationRequestInput,
  SendAgreementCancellationRequestOutput,
  SendAgreementPaymentRequestInput,
  SendAgreementPaymentRequestOutput,
  ServiceQuotaExceededException,
  StartAgreementApprovalsInput,
  StartAgreementApprovalsOutput,
  ThrottlingException,
  UpdatePurchaseOrdersInput,
  ValidationException,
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
  schema: ValidationException,
};

const marketplaceAgreementErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const marketplaceAgreementErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const marketplaceAgreementErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const marketplaceAgreementErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const marketplaceAgreementErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: InternalServerException,
};

const marketplaceAgreementErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const acceptAgreementApprovalOperation = () =>
  ({
    name: "AcceptAgreementApproval",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSMPCommerceService_v20200301.AcceptAgreementApproval",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: AcceptAgreementApprovalInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: AcceptAgreementApprovalInput,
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
      payload: AcceptAgreementCancellationRequestInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: AcceptAgreementCancellationRequestInput,
    output: AcceptAgreementCancellationRequestOutput,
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
      payload: AcceptAgreementPaymentRequestInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: AcceptAgreementPaymentRequestInput,
    output: AcceptAgreementPaymentRequestOutput,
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
      payload: AcceptAgreementRequestInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: AcceptAgreementRequestInput,
    output: AcceptAgreementRequestOutput,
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
      payload: BatchCreateBillingAdjustmentRequestInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: BatchCreateBillingAdjustmentRequestInput,
    output: BatchCreateBillingAdjustmentRequestOutput,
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
      payload: CancelAgreementInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CancelAgreementInput,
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
      payload: CancelAgreementCancellationRequestInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CancelAgreementCancellationRequestInput,
    output: CancelAgreementCancellationRequestOutput,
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
      payload: CancelAgreementPaymentRequestInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CancelAgreementPaymentRequestInput,
    output: CancelAgreementPaymentRequestOutput,
    errors: [
      marketplaceAgreementErrorValidationException,
      marketplaceAgreementErrorAccessDeniedException,
      marketplaceAgreementErrorResourceNotFoundException,
      marketplaceAgreementErrorConflictException,
      marketplaceAgreementErrorThrottlingException,
      marketplaceAgreementErrorInternalServerException,
    ],
  }) as const;

const cancelAgreementRequestOperation = () =>
  ({
    name: "CancelAgreementRequest",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSMPCommerceService_v20200301.CancelAgreementRequest",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: CancelAgreementRequestInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CancelAgreementRequestInput,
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
      payload: CreateAgreementRequestInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateAgreementRequestInput,
    output: CreateAgreementRequestOutput,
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
      payload: DescribeAgreementInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeAgreementInput,
    output: DescribeAgreementOutput,
    errors: [
      marketplaceAgreementErrorValidationException,
      marketplaceAgreementErrorAccessDeniedException,
      marketplaceAgreementErrorResourceNotFoundException,
      marketplaceAgreementErrorThrottlingException,
      marketplaceAgreementErrorInternalServerException,
    ],
  }) as const;

const getAgreementApprovalOperation = () =>
  ({
    name: "GetAgreementApproval",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSMPCommerceService_v20200301.GetAgreementApproval",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetAgreementApprovalInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetAgreementApprovalInput,
    output: GetAgreementApprovalOutput,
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
      payload: GetAgreementCancellationRequestInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetAgreementCancellationRequestInput,
    output: GetAgreementCancellationRequestOutput,
    errors: [
      marketplaceAgreementErrorValidationException,
      marketplaceAgreementErrorAccessDeniedException,
      marketplaceAgreementErrorResourceNotFoundException,
      marketplaceAgreementErrorThrottlingException,
      marketplaceAgreementErrorInternalServerException,
    ],
  }) as const;

const getAgreementContactsOperation = () =>
  ({
    name: "GetAgreementContacts",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSMPCommerceService_v20200301.GetAgreementContacts",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetAgreementContactsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetAgreementContactsInput,
    output: GetAgreementContactsOutput,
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
      payload: GetAgreementEntitlementsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetAgreementEntitlementsInput,
    output: GetAgreementEntitlementsOutput,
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
      payload: GetAgreementPaymentRequestInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetAgreementPaymentRequestInput,
    output: GetAgreementPaymentRequestOutput,
    errors: [
      marketplaceAgreementErrorValidationException,
      marketplaceAgreementErrorAccessDeniedException,
      marketplaceAgreementErrorResourceNotFoundException,
      marketplaceAgreementErrorThrottlingException,
      marketplaceAgreementErrorInternalServerException,
    ],
  }) as const;

const getAgreementRequestOperation = () =>
  ({
    name: "GetAgreementRequest",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSMPCommerceService_v20200301.GetAgreementRequest",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetAgreementRequestInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetAgreementRequestInput,
    output: GetAgreementRequestOutput,
    errors: [
      marketplaceAgreementErrorValidationException,
      marketplaceAgreementErrorAccessDeniedException,
      marketplaceAgreementErrorResourceNotFoundException,
      marketplaceAgreementErrorThrottlingException,
      marketplaceAgreementErrorInternalServerException,
    ],
  }) as const;

const getAgreementRequestApprovalPlansOperation = () =>
  ({
    name: "GetAgreementRequestApprovalPlans",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSMPCommerceService_v20200301.GetAgreementRequestApprovalPlans",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: GetAgreementRequestApprovalPlansInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetAgreementRequestApprovalPlansInput,
    output: GetAgreementRequestApprovalPlansOutput,
    errors: [
      marketplaceAgreementErrorValidationException,
      marketplaceAgreementErrorAccessDeniedException,
      marketplaceAgreementErrorResourceNotFoundException,
      marketplaceAgreementErrorThrottlingException,
      marketplaceAgreementErrorInternalServerException,
    ],
  }) as const;

const getAgreementRequestTermsOperation = () =>
  ({
    name: "GetAgreementRequestTerms",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSMPCommerceService_v20200301.GetAgreementRequestTerms",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: GetAgreementRequestTermsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetAgreementRequestTermsInput,
    output: GetAgreementRequestTermsOutput,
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
      payload: GetAgreementTermsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetAgreementTermsInput,
    output: GetAgreementTermsOutput,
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
      payload: GetBillingAdjustmentRequestInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetBillingAdjustmentRequestInput,
    output: GetBillingAdjustmentRequestOutput,
    errors: [
      marketplaceAgreementErrorValidationException,
      marketplaceAgreementErrorAccessDeniedException,
      marketplaceAgreementErrorResourceNotFoundException,
      marketplaceAgreementErrorThrottlingException,
      marketplaceAgreementErrorInternalServerException,
    ],
  }) as const;

const listAgreementApprovalsOperation = () =>
  ({
    name: "ListAgreementApprovals",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSMPCommerceService_v20200301.ListAgreementApprovals",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: ListAgreementApprovalsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListAgreementApprovalsInput,
    output: ListAgreementApprovalsOutput,
    errors: [
      marketplaceAgreementErrorValidationException,
      marketplaceAgreementErrorAccessDeniedException,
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
      payload: ListAgreementCancellationRequestsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListAgreementCancellationRequestsInput,
    output: ListAgreementCancellationRequestsOutput,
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
      payload: ListAgreementChargesInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListAgreementChargesInput,
    output: ListAgreementChargesOutput,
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
      payload: ListAgreementInvoiceLineItemsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListAgreementInvoiceLineItemsInput,
    output: ListAgreementInvoiceLineItemsOutput,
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
      payload: ListAgreementPaymentRequestsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListAgreementPaymentRequestsInput,
    output: ListAgreementPaymentRequestsOutput,
    errors: [
      marketplaceAgreementErrorValidationException,
      marketplaceAgreementErrorAccessDeniedException,
      marketplaceAgreementErrorThrottlingException,
      marketplaceAgreementErrorInternalServerException,
    ],
  }) as const;

const listAgreementRequestsOperation = () =>
  ({
    name: "ListAgreementRequests",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSMPCommerceService_v20200301.ListAgreementRequests",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: ListAgreementRequestsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListAgreementRequestsInput,
    output: ListAgreementRequestsOutput,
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
      payload: ListBillingAdjustmentRequestsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListBillingAdjustmentRequestsInput,
    output: ListBillingAdjustmentRequestsOutput,
    errors: [
      marketplaceAgreementErrorValidationException,
      marketplaceAgreementErrorAccessDeniedException,
      marketplaceAgreementErrorThrottlingException,
      marketplaceAgreementErrorInternalServerException,
    ],
  }) as const;

const rejectAgreementApprovalOperation = () =>
  ({
    name: "RejectAgreementApproval",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSMPCommerceService_v20200301.RejectAgreementApproval",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: RejectAgreementApprovalInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: RejectAgreementApprovalInput,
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
      payload: RejectAgreementCancellationRequestInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: RejectAgreementCancellationRequestInput,
    output: RejectAgreementCancellationRequestOutput,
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
      payload: RejectAgreementPaymentRequestInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: RejectAgreementPaymentRequestInput,
    output: RejectAgreementPaymentRequestOutput,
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
      payload: SearchAgreementsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: SearchAgreementsInput,
    output: SearchAgreementsOutput,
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
      payload: SendAgreementCancellationRequestInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: SendAgreementCancellationRequestInput,
    output: SendAgreementCancellationRequestOutput,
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
      payload: SendAgreementPaymentRequestInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: SendAgreementPaymentRequestInput,
    output: SendAgreementPaymentRequestOutput,
    errors: [
      marketplaceAgreementErrorValidationException,
      marketplaceAgreementErrorAccessDeniedException,
      marketplaceAgreementErrorResourceNotFoundException,
      marketplaceAgreementErrorConflictException,
      marketplaceAgreementErrorThrottlingException,
      marketplaceAgreementErrorInternalServerException,
    ],
  }) as const;

const startAgreementApprovalsOperation = () =>
  ({
    name: "StartAgreementApprovals",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSMPCommerceService_v20200301.StartAgreementApprovals",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: StartAgreementApprovalsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: StartAgreementApprovalsInput,
    output: StartAgreementApprovalsOutput,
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
      payload: UpdatePurchaseOrdersInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdatePurchaseOrdersInput,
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

/** Allows the management account or a delegated administrator of the buyer's AWS organization to approve an agreement approval that is in PENDING_APPROVAL status, as the organization administrator approver or on behalf of another approver. Once every level is approved, the agreement approval transitions to APPROVED status. You can optionally provide purchase order references and a note. Success means AWS accepted the request. */
export const makeAcceptAgreementApproval = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      acceptAgreementApprovalOperation(),
    ),
  );

/** Allows buyers (acceptors) to accept a cancellation request that is in PENDING_APPROVAL status. Once accepted, the cancellation request transitions to APPROVED status and the agreement cancellation will be processed. */
export const makeAcceptAgreementCancellationRequest = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      acceptAgreementCancellationRequestOperation(),
    ),
  );

/** Allows buyers (acceptors) to accept a payment request that is in PENDING_APPROVAL status. Once accepted, the payment request transitions to APPROVED status and the charge will be processed. Buyers can optionally provide a purchase order reference for their internal tracking. */
export const makeAcceptAgreementPaymentRequest = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      acceptAgreementPaymentRequestOperation(),
    ),
  );

/** Accepts an agreement request to finalize the agreement. The acceptor can optionally provide purchase orders to associate with the agreement charges. */
export const makeAcceptAgreementRequest = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      acceptAgreementRequestOperation(),
    ),
  );

/** Allows sellers (proposers) to submit billing adjustment requests for one or more invoices within an agreement. Each entry in the batch specifies an invoice and the adjustment amount. The operation returns successfully created adjustment request IDs and any errors for entries that failed to process. */
export const makeBatchCreateBillingAdjustmentRequest = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      batchCreateBillingAdjustmentRequestOperation(),
    ),
  );

/** Allows an acceptor to cancel an active agreement. Not all agreements are eligible for cancellation. Use the error response to determine why a cancellation request was rejected. Success means AWS accepted the request. */
export const makeCancelAgreement = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(cancelAgreementOperation()),
  );

/** Allows sellers (proposers) to withdraw an existing agreement cancellation request that is in a pending state. Once cancelled, the cancellation request transitions to CANCELLED status and can no longer be approved or rejected by the buyer. */
export const makeCancelAgreementCancellationRequest = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      cancelAgreementCancellationRequestOperation(),
    ),
  );

/** Allows sellers (proposers) to cancel a payment request that is in PENDING_APPROVAL status. Once cancelled, the payment request transitions to CANCELLED status and can no longer be accepted or rejected by the buyer. */
export const makeCancelAgreementPaymentRequest = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      cancelAgreementPaymentRequestOperation(),
    ),
  );

/** Allows buyers (acceptors) to cancel an agreement request that is in PENDING_APPROVAL status, or in APPROVED status when no agreement has been created from it. Once cancelled, the agreement request transitions to CANCELLED status and its open agreement approvals are cancelled. Success means AWS accepted the request. */
export const makeCancelAgreementRequest = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      cancelAgreementRequestOperation(),
    ),
  );

/** Creates an agreement request that acts as a quote for the terms you want to accept. The agreement request captures the requested terms, calculates charges, and returns a summary. Use AcceptAgreementRequest with the returned agreementRequestId to finalize the agreement. */
export const makeCreateAgreementRequest = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      createAgreementRequestOperation(),
    ),
  );

/** Provides details about an agreement, such as the proposer, acceptor, start date, and end date. */
export const makeDescribeAgreement = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      describeAgreementOperation(),
    ),
  );

/** Retrieves detailed information about a specific agreement approval, including its approval levels, the approvers at each level, and the decision of each approver. The acceptor, or the management account or a delegated administrator of the acceptor's AWS organization, can call this operation. */
export const makeGetAgreementApproval = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      getAgreementApprovalOperation(),
    ),
  );

/** Retrieves detailed information about a specific agreement cancellation request. Both sellers (proposers) and buyers (acceptors) can use this operation to view cancellation requests associated with their agreements. */
export const makeGetAgreementCancellationRequest = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      getAgreementCancellationRequestOperation(),
    ),
  );

/** Obtains details about the acceptor's contact information for an active agreement that you participate in as the proposer, acceptor, or manufacturer. */
export const makeGetAgreementContacts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      getAgreementContactsOperation(),
    ),
  );

/** Obtains details about the entitlements of an agreement. This call returns one page. Use getAgreementEntitlementsPages to read subsequent pages. */
export const makeGetAgreementEntitlements = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      getAgreementEntitlementsOperation(),
    ),
  );

/** Retrieves detailed information about a specific payment request. Both sellers (proposers) and buyers (acceptors) can use this operation to view payment requests associated with their agreements. The response includes the current status, charge details, timestamps, and the charge ID if the request has been approved. */
export const makeGetAgreementPaymentRequest = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      getAgreementPaymentRequestOperation(),
    ),
  );

/** Retrieves detailed information about a specific agreement request, including its status, intent, approval requirement, and charges. The acceptor, or the management account or a delegated administrator of the acceptor's AWS organization, can call this operation. */
export const makeGetAgreementRequest = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      getAgreementRequestOperation(),
    ),
  );

/** Retrieves the approval plans that apply to an agreement request. The acceptor, or the management account or a delegated administrator of the acceptor's AWS organization, can call this operation. Each approval plan lists its approval levels and the approvers at each level. Pass the planReference of an approval plan to StartAgreementApprovals to start an agreement approval for it. This call returns one page. Use getAgreementRequestApprovalPlansPages to read subsequent pages. */
export const makeGetAgreementRequestApprovalPlans = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      getAgreementRequestApprovalPlansOperation(),
    ),
  );

/** Retrieves the terms proposed for an agreement request, such as pricing, legal, and renewal terms. The acceptor, or the management account or a delegated administrator of the acceptor's AWS organization, can call this operation. This operation is similar to GetAgreementTerms, but it takes an agreementRequestId instead of an agreementId. This call returns one page. Use getAgreementRequestTermsPages to read subsequent pages. */
export const makeGetAgreementRequestTerms = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      getAgreementRequestTermsOperation(),
    ),
  );

/** Obtains details about the terms in an agreement that you participated in as proposer or acceptor. This call returns one page. Use getAgreementTermsPages to read subsequent pages. */
export const makeGetAgreementTerms = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      getAgreementTermsOperation(),
    ),
  );

/** Retrieves detailed information about a specific billing adjustment request. Sellers (proposers) can use this operation to view the status and details of a billing adjustment request they submitted. */
export const makeGetBillingAdjustmentRequest = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      getBillingAdjustmentRequestOperation(),
    ),
  );

/** Lists agreement approvals available to you as a buyer. Use REQUESTER as the partyType to list the agreement approvals that your account started. Use AWS_ORGANIZATION_ADMIN to list the agreement approvals in your AWS organization, if your account is the management account or a delegated administrator of the organization. You can filter the results by agreement request, approval type, and status. This call returns one page. Use listAgreementApprovalsPages to read subsequent pages. */
export const makeListAgreementApprovals = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      listAgreementApprovalsOperation(),
    ),
  );

/** Lists agreement cancellation requests available to you as a seller or buyer. Both sellers (proposers) and buyers (acceptors) can use this operation to find cancellation requests by specifying their party type and applying optional filters. This call returns one page. Use listAgreementCancellationRequestsPages to read subsequent pages. */
export const makeListAgreementCancellationRequests = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      listAgreementCancellationRequestsOperation(),
    ),
  );

/** Allows acceptors to view charges and purchase orders that are associated with an agreement. The response includes details about all charges regardless of whether a purchase order is linked to each charge. This call returns one page. Use listAgreementChargesPages to read subsequent pages. */
export const makeListAgreementCharges = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      listAgreementChargesOperation(),
    ),
  );

/** Allows sellers (proposers) to retrieve aggregated billing data from AWS Marketplace agreements using flexible grouping. Supports invoice-level aggregation with filtering by billing period, invoice type, and issued date. This call returns one page. Use listAgreementInvoiceLineItemsPages to read subsequent pages. */
export const makeListAgreementInvoiceLineItems = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      listAgreementInvoiceLineItemsOperation(),
    ),
  );

/** Lists payment requests available to you as a seller or buyer. Both sellers (proposers) and buyers (acceptors) can use this operation to find payment requests by specifying their party type and applying optional parameters. This call returns one page. Use listAgreementPaymentRequestsPages to read subsequent pages. */
export const makeListAgreementPaymentRequests = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      listAgreementPaymentRequestsOperation(),
    ),
  );

/** Lists agreement requests available to you as a buyer (acceptor). You can filter the results by catalog, status, and resourceId. This call returns one page. Use listAgreementRequestsPages to read subsequent pages. */
export const makeListAgreementRequests = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      listAgreementRequestsOperation(),
    ),
  );

/** Lists billing adjustment requests for a specific agreement. Sellers (proposers) can use this operation to view all billing adjustment requests associated with an agreement. This call returns one page. Use listBillingAdjustmentRequestsPages to read subsequent pages. */
export const makeListBillingAdjustmentRequests = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      listBillingAdjustmentRequestsOperation(),
    ),
  );

/** Allows the management account or a delegated administrator of the buyer's AWS organization to reject an agreement approval that is in PENDING_APPROVAL status, as the organization administrator approver or on behalf of another approver. Once rejected, the agreement approval and its agreement request transition to REJECTED status. You must provide a reason for the rejection. Success means AWS accepted the request. */
export const makeRejectAgreementApproval = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      rejectAgreementApprovalOperation(),
    ),
  );

/** Allows buyers (acceptors) to reject a cancellation request that is in PENDING_APPROVAL status. Once rejected, the cancellation request transitions to REJECTED status and the agreement remains active. Buyers must provide a reason for the rejection. */
export const makeRejectAgreementCancellationRequest = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      rejectAgreementCancellationRequestOperation(),
    ),
  );

/** Allows buyers (acceptors) to reject a payment request that is in PENDING_APPROVAL status. Once rejected, the payment request transitions to REJECTED status and cannot be accepted. Buyers can optionally provide a reason for the rejection. */
export const makeRejectAgreementPaymentRequest = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      rejectAgreementPaymentRequestOperation(),
    ),
  );

/** Searches across all agreements that a proposer or an acceptor has in AWS Marketplace. The search returns a list of agreements with basic agreement information. This call returns one page. Use searchAgreementsPages to read subsequent pages. */
export const makeSearchAgreements = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(searchAgreementsOperation()),
  );

/** Allows sellers (proposers) to submit a cancellation request for an active agreement. The cancellation request is created in PENDING_APPROVAL status, at which point the buyer can review it. */
export const makeSendAgreementCancellationRequest = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      sendAgreementCancellationRequestOperation(),
    ),
  );

/** Allows sellers (proposers) to submit a payment request to buyers (acceptors) for a specific charge amount for an agreement that includes a VariablePaymentTerm. The payment request is created in PENDING_APPROVAL status, at which point the buyer can accept or reject it. */
export const makeSendAgreementPaymentRequest = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      sendAgreementPaymentRequestOperation(),
    ),
  );

/** Allows buyers (acceptors) to start the approvals that their organization requires for an agreement request. You start one agreement approval for each approval plan that you specify. Use GetAgreementRequestApprovalPlans to retrieve the approval plans of the agreement request. Once the agreement approvals start, the agreement request transitions to PENDING_APPROVAL status. */
export const makeStartAgreementApprovals = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      startAgreementApprovalsOperation(),
    ),
  );

/** Allows acceptors to associate purchase orders with agreement charges after an agreement is created. Success means AWS accepted the request. */
export const makeUpdatePurchaseOrders = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(marketplaceAgreementService)(
      updatePurchaseOrdersOperation(),
    ),
  );

/** The makeMarketplaceAgreementClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeMarketplaceAgreementClient = /* @__PURE__ */ map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(marketplaceAgreementService);
    const bindOperationPages = aws.bindOperationPages(
      marketplaceAgreementService,
    );
    const getAgreementEntitlementsOperationDefinition =
      getAgreementEntitlementsOperation();
    const getAgreementRequestApprovalPlansOperationDefinition =
      getAgreementRequestApprovalPlansOperation();
    const getAgreementRequestTermsOperationDefinition =
      getAgreementRequestTermsOperation();
    const getAgreementTermsOperationDefinition = getAgreementTermsOperation();
    const listAgreementApprovalsOperationDefinition =
      listAgreementApprovalsOperation();
    const listAgreementCancellationRequestsOperationDefinition =
      listAgreementCancellationRequestsOperation();
    const listAgreementChargesOperationDefinition =
      listAgreementChargesOperation();
    const listAgreementInvoiceLineItemsOperationDefinition =
      listAgreementInvoiceLineItemsOperation();
    const listAgreementPaymentRequestsOperationDefinition =
      listAgreementPaymentRequestsOperation();
    const listAgreementRequestsOperationDefinition =
      listAgreementRequestsOperation();
    const listBillingAdjustmentRequestsOperationDefinition =
      listBillingAdjustmentRequestsOperation();
    const searchAgreementsOperationDefinition = searchAgreementsOperation();
    return {
      /** Allows the management account or a delegated administrator of the buyer's AWS organization to approve an agreement approval that is in PENDING_APPROVAL status, as the organization administrator approver or on behalf of another approver. Once every level is approved, the agreement approval transitions to APPROVED status. You can optionally provide purchase order references and a note. Success means AWS accepted the request. */
      acceptAgreementApproval: bindOperation(
        acceptAgreementApprovalOperation(),
      ),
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
      /** Allows buyers (acceptors) to cancel an agreement request that is in PENDING_APPROVAL status, or in APPROVED status when no agreement has been created from it. Once cancelled, the agreement request transitions to CANCELLED status and its open agreement approvals are cancelled. Success means AWS accepted the request. */
      cancelAgreementRequest: bindOperation(cancelAgreementRequestOperation()),
      /** Creates an agreement request that acts as a quote for the terms you want to accept. The agreement request captures the requested terms, calculates charges, and returns a summary. Use AcceptAgreementRequest with the returned agreementRequestId to finalize the agreement. */
      createAgreementRequest: bindOperation(createAgreementRequestOperation()),
      /** Provides details about an agreement, such as the proposer, acceptor, start date, and end date. */
      describeAgreement: bindOperation(describeAgreementOperation()),
      /** Retrieves detailed information about a specific agreement approval, including its approval levels, the approvers at each level, and the decision of each approver. The acceptor, or the management account or a delegated administrator of the acceptor's AWS organization, can call this operation. */
      getAgreementApproval: bindOperation(getAgreementApprovalOperation()),
      /** Retrieves detailed information about a specific agreement cancellation request. Both sellers (proposers) and buyers (acceptors) can use this operation to view cancellation requests associated with their agreements. */
      getAgreementCancellationRequest: bindOperation(
        getAgreementCancellationRequestOperation(),
      ),
      /** Obtains details about the acceptor's contact information for an active agreement that you participate in as the proposer, acceptor, or manufacturer. */
      getAgreementContacts: bindOperation(getAgreementContactsOperation()),
      /** Obtains details about the entitlements of an agreement. This call returns one page. Use getAgreementEntitlementsPages to read subsequent pages. */
      getAgreementEntitlements: bindOperation(
        getAgreementEntitlementsOperationDefinition,
      ),
      /** Retrieves detailed information about a specific payment request. Both sellers (proposers) and buyers (acceptors) can use this operation to view payment requests associated with their agreements. The response includes the current status, charge details, timestamps, and the charge ID if the request has been approved. */
      getAgreementPaymentRequest: bindOperation(
        getAgreementPaymentRequestOperation(),
      ),
      /** Retrieves detailed information about a specific agreement request, including its status, intent, approval requirement, and charges. The acceptor, or the management account or a delegated administrator of the acceptor's AWS organization, can call this operation. */
      getAgreementRequest: bindOperation(getAgreementRequestOperation()),
      /** Retrieves the approval plans that apply to an agreement request. The acceptor, or the management account or a delegated administrator of the acceptor's AWS organization, can call this operation. Each approval plan lists its approval levels and the approvers at each level. Pass the planReference of an approval plan to StartAgreementApprovals to start an agreement approval for it. This call returns one page. Use getAgreementRequestApprovalPlansPages to read subsequent pages. */
      getAgreementRequestApprovalPlans: bindOperation(
        getAgreementRequestApprovalPlansOperationDefinition,
      ),
      /** Retrieves the terms proposed for an agreement request, such as pricing, legal, and renewal terms. The acceptor, or the management account or a delegated administrator of the acceptor's AWS organization, can call this operation. This operation is similar to GetAgreementTerms, but it takes an agreementRequestId instead of an agreementId. This call returns one page. Use getAgreementRequestTermsPages to read subsequent pages. */
      getAgreementRequestTerms: bindOperation(
        getAgreementRequestTermsOperationDefinition,
      ),
      /** Obtains details about the terms in an agreement that you participated in as proposer or acceptor. This call returns one page. Use getAgreementTermsPages to read subsequent pages. */
      getAgreementTerms: bindOperation(getAgreementTermsOperationDefinition),
      /** Retrieves detailed information about a specific billing adjustment request. Sellers (proposers) can use this operation to view the status and details of a billing adjustment request they submitted. */
      getBillingAdjustmentRequest: bindOperation(
        getBillingAdjustmentRequestOperation(),
      ),
      /** Lists agreement approvals available to you as a buyer. Use REQUESTER as the partyType to list the agreement approvals that your account started. Use AWS_ORGANIZATION_ADMIN to list the agreement approvals in your AWS organization, if your account is the management account or a delegated administrator of the organization. You can filter the results by agreement request, approval type, and status. This call returns one page. Use listAgreementApprovalsPages to read subsequent pages. */
      listAgreementApprovals: bindOperation(
        listAgreementApprovalsOperationDefinition,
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
      /** Lists agreement requests available to you as a buyer (acceptor). You can filter the results by catalog, status, and resourceId. This call returns one page. Use listAgreementRequestsPages to read subsequent pages. */
      listAgreementRequests: bindOperation(
        listAgreementRequestsOperationDefinition,
      ),
      /** Lists billing adjustment requests for a specific agreement. Sellers (proposers) can use this operation to view all billing adjustment requests associated with an agreement. This call returns one page. Use listBillingAdjustmentRequestsPages to read subsequent pages. */
      listBillingAdjustmentRequests: bindOperation(
        listBillingAdjustmentRequestsOperationDefinition,
      ),
      /** Allows the management account or a delegated administrator of the buyer's AWS organization to reject an agreement approval that is in PENDING_APPROVAL status, as the organization administrator approver or on behalf of another approver. Once rejected, the agreement approval and its agreement request transition to REJECTED status. You must provide a reason for the rejection. Success means AWS accepted the request. */
      rejectAgreementApproval: bindOperation(
        rejectAgreementApprovalOperation(),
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
      /** Allows buyers (acceptors) to start the approvals that their organization requires for an agreement request. You start one agreement approval for each approval plan that you specify. Use GetAgreementRequestApprovalPlans to retrieve the approval plans of the agreement request. Once the agreement approvals start, the agreement request transitions to PENDING_APPROVAL status. */
      startAgreementApprovals: bindOperation(
        startAgreementApprovalsOperation(),
      ),
      /** Allows acceptors to associate purchase orders with agreement charges after an agreement is created. Success means AWS accepted the request. */
      updatePurchaseOrders: bindOperation(updatePurchaseOrdersOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getAgreementEntitlementsPages: bindOperationPages(
        getAgreementEntitlementsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getAgreementRequestApprovalPlansPages: bindOperationPages(
        getAgreementRequestApprovalPlansOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getAgreementRequestTermsPages: bindOperationPages(
        getAgreementRequestTermsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getAgreementTermsPages: bindOperationPages(
        getAgreementTermsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAgreementApprovalsPages: bindOperationPages(
        listAgreementApprovalsOperationDefinition,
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
      listAgreementRequestsPages: bindOperationPages(
        listAgreementRequestsOperationDefinition,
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
