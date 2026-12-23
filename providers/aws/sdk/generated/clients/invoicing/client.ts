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
  BatchGetInvoiceProfileRequest,
  BatchGetInvoiceProfileResponse,
  ConflictException,
  CreateInvoiceUnitRequest,
  CreateInvoiceUnitResponse,
  CreateProcurementPortalPreferenceRequest,
  CreateProcurementPortalPreferenceResponse,
  DeleteInvoiceUnitRequest,
  DeleteInvoiceUnitResponse,
  DeleteProcurementPortalPreferenceRequest,
  DeleteProcurementPortalPreferenceResponse,
  GetEinvoiceDocumentRequest,
  GetEinvoiceDocumentResponse,
  GetInvoicePDFRequest,
  GetInvoicePDFResponse,
  GetInvoiceUnitRequest,
  GetInvoiceUnitResponse,
  GetProcurementPortalPreferenceRequest,
  GetProcurementPortalPreferenceResponse,
  InternalServerException,
  ListInvoiceSummariesRequest,
  ListInvoiceSummariesResponse,
  ListInvoiceUnitsRequest,
  ListInvoiceUnitsResponse,
  ListProcurementPortalPreferencesRequest,
  ListProcurementPortalPreferencesResponse,
  ListProcurementPortalSuppliersRequest,
  ListProcurementPortalSuppliersResponse,
  ListProcurementPortalsRequest,
  ListProcurementPortalsResponse,
  ListTagsForResourceRequest,
  ListTagsForResourceResponse,
  PutProcurementPortalPreferenceRequest,
  PutProcurementPortalPreferenceResponse,
  ResourceNotFoundException,
  SendProcurementPortalValidationRequest,
  SendProcurementPortalValidationResponse,
  ServiceQuotaExceededException,
  TagResourceRequest,
  ThrottlingException,
  UntagResourceRequest,
  UpdateInvoiceUnitRequest,
  UpdateInvoiceUnitResponse,
  UpdateProcurementPortalPreferenceStatusRequest,
  UpdateProcurementPortalPreferenceStatusResponse,
  ValidationException,
  VerifyProcurementPortalValidationRequest,
  VerifyProcurementPortalValidationResponse,
} from "./schemas.js";

export const invoicingService: AwsServiceDefinition = {
  service: "com.amazonaws.invoicing#Invoicing",
  version: "2024-12-01",
  protocol: "awsJson1_0",
  signingName: "invoicing",
  routes: {
    standard: [
      {
        locations: ["aws"],
        url: "https://invoicing.us-east-1.api.aws",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1", "us-gov-west-1"],
        url: "https://invoicing.{region}.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://invoicing.us-gov-west-1.api.aws",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://invoicing.cn-northwest-1.api.amazonwebservices.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://invoicing.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://invoicing.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://invoicing.us-iso-east-1.api.aws.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://invoicing.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://invoicing.us-isob-east-1.api.aws.scloud",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://invoicing.us-isof-south-1.api.aws.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://invoicing.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://invoicing.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://invoicing-fips.us-east-1.api.aws",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1", "us-gov-west-1"],
        url: "https://invoicing-fips.{region}.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://invoicing-fips.us-gov-west-1.api.aws",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://invoicing-fips.cn-northwest-1.api.amazonwebservices.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://invoicing-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://invoicing-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://invoicing-fips.us-iso-east-1.api.aws.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://invoicing-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://invoicing-fips.us-isob-east-1.api.aws.scloud",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://invoicing-fips.us-isof-south-1.api.aws.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://invoicing-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://invoicing-fips.{region}.api.amazonwebservices.eu",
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

const invoicingErrorValidationException = {
  name: "ValidationException",
  code: "InvoicingValidation",
  retryable: null,
  schema: ValidationException,
};

const invoicingErrorAccessDeniedException = {
  name: "AccessDeniedException",
  code: "InvoicingAccessDenied",
  retryable: null,
  schema: AccessDeniedException,
};

const invoicingErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  code: "InvoicingResourceNotFound",
  retryable: null,
  schema: ResourceNotFoundException,
};

const invoicingErrorThrottlingException = {
  name: "ThrottlingException",
  code: "InvoicingThrottling",
  retryable: null,
  schema: ThrottlingException,
};

const invoicingErrorInternalServerException = {
  name: "InternalServerException",
  code: "InvoicingInternalServer",
  retryable: null,
  schema: InternalServerException,
};

const invoicingErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  code: "InvoicingServiceQuotaExceeded",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const invoicingErrorConflictException = {
  name: "ConflictException",
  code: "InvoicingConflict",
  retryable: null,
  schema: ConflictException,
};

const batchGetInvoiceProfileOperation = () =>
  ({
    name: "BatchGetInvoiceProfile",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Invoicing.BatchGetInvoiceProfile",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: BatchGetInvoiceProfileRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: BatchGetInvoiceProfileRequest,
    output: BatchGetInvoiceProfileResponse,
    errors: [
      invoicingErrorValidationException,
      invoicingErrorAccessDeniedException,
      invoicingErrorResourceNotFoundException,
      invoicingErrorThrottlingException,
      invoicingErrorInternalServerException,
    ],
  }) as const;

const createInvoiceUnitOperation = () =>
  ({
    name: "CreateInvoiceUnit",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Invoicing.CreateInvoiceUnit",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: CreateInvoiceUnitRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateInvoiceUnitRequest,
    output: CreateInvoiceUnitResponse,
    errors: [
      invoicingErrorValidationException,
      invoicingErrorAccessDeniedException,
      invoicingErrorThrottlingException,
      invoicingErrorInternalServerException,
    ],
  }) as const;

const createProcurementPortalPreferenceOperation = () =>
  ({
    name: "CreateProcurementPortalPreference",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Invoicing.CreateProcurementPortalPreference",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: CreateProcurementPortalPreferenceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateProcurementPortalPreferenceRequest,
    output: CreateProcurementPortalPreferenceResponse,
    errors: [
      invoicingErrorValidationException,
      invoicingErrorServiceQuotaExceededException,
      invoicingErrorAccessDeniedException,
      invoicingErrorConflictException,
      invoicingErrorThrottlingException,
      invoicingErrorInternalServerException,
    ],
  }) as const;

const deleteInvoiceUnitOperation = () =>
  ({
    name: "DeleteInvoiceUnit",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Invoicing.DeleteInvoiceUnit",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: DeleteInvoiceUnitRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteInvoiceUnitRequest,
    output: DeleteInvoiceUnitResponse,
    errors: [
      invoicingErrorValidationException,
      invoicingErrorAccessDeniedException,
      invoicingErrorResourceNotFoundException,
      invoicingErrorThrottlingException,
      invoicingErrorInternalServerException,
    ],
  }) as const;

const deleteProcurementPortalPreferenceOperation = () =>
  ({
    name: "DeleteProcurementPortalPreference",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Invoicing.DeleteProcurementPortalPreference",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: DeleteProcurementPortalPreferenceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteProcurementPortalPreferenceRequest,
    output: DeleteProcurementPortalPreferenceResponse,
    errors: [
      invoicingErrorValidationException,
      invoicingErrorServiceQuotaExceededException,
      invoicingErrorAccessDeniedException,
      invoicingErrorResourceNotFoundException,
      invoicingErrorConflictException,
      invoicingErrorThrottlingException,
      invoicingErrorInternalServerException,
    ],
  }) as const;

const getEinvoiceDocumentOperation = () =>
  ({
    name: "GetEinvoiceDocument",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Invoicing.GetEinvoiceDocument",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetEinvoiceDocumentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetEinvoiceDocumentRequest,
    output: GetEinvoiceDocumentResponse,
    errors: [
      invoicingErrorValidationException,
      invoicingErrorAccessDeniedException,
      invoicingErrorResourceNotFoundException,
      invoicingErrorThrottlingException,
      invoicingErrorInternalServerException,
    ],
  }) as const;

const getInvoicePDFOperation = () =>
  ({
    name: "GetInvoicePDF",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Invoicing.GetInvoicePDF",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetInvoicePDFRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetInvoicePDFRequest,
    output: GetInvoicePDFResponse,
    errors: [
      invoicingErrorValidationException,
      invoicingErrorAccessDeniedException,
      invoicingErrorResourceNotFoundException,
      invoicingErrorThrottlingException,
      invoicingErrorInternalServerException,
    ],
  }) as const;

const getInvoiceUnitOperation = () =>
  ({
    name: "GetInvoiceUnit",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Invoicing.GetInvoiceUnit",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetInvoiceUnitRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetInvoiceUnitRequest,
    output: GetInvoiceUnitResponse,
    errors: [
      invoicingErrorValidationException,
      invoicingErrorAccessDeniedException,
      invoicingErrorResourceNotFoundException,
      invoicingErrorThrottlingException,
      invoicingErrorInternalServerException,
    ],
  }) as const;

const getProcurementPortalPreferenceOperation = () =>
  ({
    name: "GetProcurementPortalPreference",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Invoicing.GetProcurementPortalPreference",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetProcurementPortalPreferenceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetProcurementPortalPreferenceRequest,
    output: GetProcurementPortalPreferenceResponse,
    errors: [
      invoicingErrorValidationException,
      invoicingErrorServiceQuotaExceededException,
      invoicingErrorAccessDeniedException,
      invoicingErrorResourceNotFoundException,
      invoicingErrorConflictException,
      invoicingErrorThrottlingException,
      invoicingErrorInternalServerException,
    ],
  }) as const;

const listInvoiceSummariesOperation = () =>
  ({
    name: "ListInvoiceSummaries",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Invoicing.ListInvoiceSummaries",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListInvoiceSummariesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListInvoiceSummariesRequest,
    output: ListInvoiceSummariesResponse,
    errors: [
      invoicingErrorValidationException,
      invoicingErrorAccessDeniedException,
      invoicingErrorResourceNotFoundException,
      invoicingErrorThrottlingException,
      invoicingErrorInternalServerException,
    ],
  }) as const;

const listInvoiceUnitsOperation = () =>
  ({
    name: "ListInvoiceUnits",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Invoicing.ListInvoiceUnits",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListInvoiceUnitsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListInvoiceUnitsRequest,
    output: ListInvoiceUnitsResponse,
    errors: [
      invoicingErrorValidationException,
      invoicingErrorAccessDeniedException,
      invoicingErrorThrottlingException,
      invoicingErrorInternalServerException,
    ],
  }) as const;

const listProcurementPortalPreferencesOperation = () =>
  ({
    name: "ListProcurementPortalPreferences",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Invoicing.ListProcurementPortalPreferences",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListProcurementPortalPreferencesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListProcurementPortalPreferencesRequest,
    output: ListProcurementPortalPreferencesResponse,
    errors: [
      invoicingErrorValidationException,
      invoicingErrorServiceQuotaExceededException,
      invoicingErrorAccessDeniedException,
      invoicingErrorConflictException,
      invoicingErrorThrottlingException,
      invoicingErrorInternalServerException,
    ],
  }) as const;

const listProcurementPortalSuppliersOperation = () =>
  ({
    name: "ListProcurementPortalSuppliers",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Invoicing.ListProcurementPortalSuppliers",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListProcurementPortalSuppliersRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListProcurementPortalSuppliersRequest,
    output: ListProcurementPortalSuppliersResponse,
    errors: [
      invoicingErrorValidationException,
      invoicingErrorAccessDeniedException,
      invoicingErrorResourceNotFoundException,
      invoicingErrorThrottlingException,
      invoicingErrorInternalServerException,
    ],
  }) as const;

const listProcurementPortalsOperation = () =>
  ({
    name: "ListProcurementPortals",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Invoicing.ListProcurementPortals",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListProcurementPortalsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListProcurementPortalsRequest,
    output: ListProcurementPortalsResponse,
    errors: [
      invoicingErrorValidationException,
      invoicingErrorAccessDeniedException,
      invoicingErrorThrottlingException,
      invoicingErrorInternalServerException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Invoicing.ListTagsForResource",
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
      invoicingErrorValidationException,
      invoicingErrorAccessDeniedException,
      invoicingErrorResourceNotFoundException,
      invoicingErrorThrottlingException,
      invoicingErrorInternalServerException,
    ],
  }) as const;

const putProcurementPortalPreferenceOperation = () =>
  ({
    name: "PutProcurementPortalPreference",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Invoicing.PutProcurementPortalPreference",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: PutProcurementPortalPreferenceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: PutProcurementPortalPreferenceRequest,
    output: PutProcurementPortalPreferenceResponse,
    errors: [
      invoicingErrorValidationException,
      invoicingErrorServiceQuotaExceededException,
      invoicingErrorAccessDeniedException,
      invoicingErrorResourceNotFoundException,
      invoicingErrorConflictException,
      invoicingErrorThrottlingException,
      invoicingErrorInternalServerException,
    ],
  }) as const;

const sendProcurementPortalValidationOperation = () =>
  ({
    name: "SendProcurementPortalValidation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Invoicing.SendProcurementPortalValidation",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: SendProcurementPortalValidationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: SendProcurementPortalValidationRequest,
    output: SendProcurementPortalValidationResponse,
    errors: [
      invoicingErrorValidationException,
      invoicingErrorAccessDeniedException,
      invoicingErrorResourceNotFoundException,
      invoicingErrorThrottlingException,
      invoicingErrorInternalServerException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Invoicing.TagResource",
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
      invoicingErrorValidationException,
      invoicingErrorServiceQuotaExceededException,
      invoicingErrorAccessDeniedException,
      invoicingErrorResourceNotFoundException,
      invoicingErrorThrottlingException,
      invoicingErrorInternalServerException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Invoicing.UntagResource",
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
      invoicingErrorValidationException,
      invoicingErrorAccessDeniedException,
      invoicingErrorResourceNotFoundException,
      invoicingErrorThrottlingException,
      invoicingErrorInternalServerException,
    ],
  }) as const;

const updateInvoiceUnitOperation = () =>
  ({
    name: "UpdateInvoiceUnit",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Invoicing.UpdateInvoiceUnit",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: UpdateInvoiceUnitRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateInvoiceUnitRequest,
    output: UpdateInvoiceUnitResponse,
    errors: [
      invoicingErrorValidationException,
      invoicingErrorAccessDeniedException,
      invoicingErrorResourceNotFoundException,
      invoicingErrorThrottlingException,
      invoicingErrorInternalServerException,
    ],
  }) as const;

const updateProcurementPortalPreferenceStatusOperation = () =>
  ({
    name: "UpdateProcurementPortalPreferenceStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Invoicing.UpdateProcurementPortalPreferenceStatus",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: UpdateProcurementPortalPreferenceStatusRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateProcurementPortalPreferenceStatusRequest,
    output: UpdateProcurementPortalPreferenceStatusResponse,
    errors: [
      invoicingErrorValidationException,
      invoicingErrorServiceQuotaExceededException,
      invoicingErrorAccessDeniedException,
      invoicingErrorResourceNotFoundException,
      invoicingErrorConflictException,
      invoicingErrorThrottlingException,
      invoicingErrorInternalServerException,
    ],
  }) as const;

const verifyProcurementPortalValidationOperation = () =>
  ({
    name: "VerifyProcurementPortalValidation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Invoicing.VerifyProcurementPortalValidation",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: VerifyProcurementPortalValidationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: VerifyProcurementPortalValidationRequest,
    output: VerifyProcurementPortalValidationResponse,
    errors: [
      invoicingErrorValidationException,
      invoicingErrorAccessDeniedException,
      invoicingErrorResourceNotFoundException,
      invoicingErrorThrottlingException,
      invoicingErrorInternalServerException,
    ],
  }) as const;

/** This gets the invoice profile associated with a set of accounts. The accounts must be linked accounts under the requester management account organization. */
export const makeBatchGetInvoiceProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(invoicingService)(batchGetInvoiceProfileOperation()),
  );

/** This creates a new invoice unit with the provided definition. */
export const makeCreateInvoiceUnit = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(invoicingService)(createInvoiceUnitOperation()),
  );

/** This feature API is subject to changing at any time. For more information, see the Amazon Web Services Service Terms (Betas and Previews). */
export const makeCreateProcurementPortalPreference = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(invoicingService)(
      createProcurementPortalPreferenceOperation(),
    ),
  );

/** This deletes an invoice unit with the provided invoice unit ARN. */
export const makeDeleteInvoiceUnit = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(invoicingService)(deleteInvoiceUnitOperation()),
  );

/** This feature API is subject to changing at any time. For more information, see the Amazon Web Services Service Terms (Betas and Previews). */
export const makeDeleteProcurementPortalPreference = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(invoicingService)(
      deleteProcurementPortalPreferenceOperation(),
    ),
  );

/** This feature API is subject to changing at any time. For more information, see the Amazon Web Services Service Terms (Betas and Previews). */
export const makeGetEinvoiceDocument = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(invoicingService)(getEinvoiceDocumentOperation()),
  );

/** Returns a URL to download the invoice document and supplemental documents associated with an invoice. The URLs are pre-signed and have expiration time. For special cases like Brazil, where Amazon Web Services generated invoice identifiers and government provided identifiers do not match, use the Amazon Web Services generated invoice identifier when making API requests. To grant IAM permission to use this operation, the caller needs the invoicing:GetInvoicePDF policy action. */
export const makeGetInvoicePDF = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(invoicingService)(getInvoicePDFOperation()),
  );

/** This retrieves the invoice unit definition. */
export const makeGetInvoiceUnit = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(invoicingService)(getInvoiceUnitOperation()),
  );

/** This feature API is subject to changing at any time. For more information, see the Amazon Web Services Service Terms (Betas and Previews). */
export const makeGetProcurementPortalPreference = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(invoicingService)(
      getProcurementPortalPreferenceOperation(),
    ),
  );

/** Retrieves your invoice details programmatically, without line item details. This call returns one page. Use listInvoiceSummariesPages to read subsequent pages. */
export const makeListInvoiceSummaries = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(invoicingService)(listInvoiceSummariesOperation()),
  );

/** This fetches a list of all invoice unit definitions for a given account, as of the provided AsOf date. This call returns one page. Use listInvoiceUnitsPages to read subsequent pages. */
export const makeListInvoiceUnits = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(invoicingService)(listInvoiceUnitsOperation()),
  );

/** This feature API is subject to changing at any time. For more information, see the Amazon Web Services Service Terms (Betas and Previews). This call returns one page. Use listProcurementPortalPreferencesPages to read subsequent pages. */
export const makeListProcurementPortalPreferences = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(invoicingService)(
      listProcurementPortalPreferencesOperation(),
    ),
  );

/** Returns the allowlisted suppliers for a specified procurement portal, including supplier identifiers and associated metadata. Use this operation to select a supplier identifier for every portal except Coupa. For faster, more reliable responses, use pagination. This call returns one page. Use listProcurementPortalSuppliersPages to read subsequent pages. */
export const makeListProcurementPortalSuppliers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(invoicingService)(
      listProcurementPortalSuppliersOperation(),
    ),
  );

/** Returns the Amazon Web Services-supported procurement portals for e-invoice delivery and purchase order retrieval. Each entry includes the portal identifier, name, and default feature configurations, which define the supported document and attachment types. For faster, more reliable responses, use pagination. This call returns one page. Use listProcurementPortalsPages to read subsequent pages. */
export const makeListProcurementPortals = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(invoicingService)(listProcurementPortalsOperation()),
  );

/** Lists the tags for a resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(invoicingService)(listTagsForResourceOperation()),
  );

/** This feature API is subject to changing at any time. For more information, see the Amazon Web Services Service Terms (Betas and Previews). */
export const makePutProcurementPortalPreference = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(invoicingService)(
      putProcurementPortalPreferenceOperation(),
    ),
  );

/** This feature API is subject to changing at any time. For more information, see the Amazon Web Services Service Terms (Betas and Previews). */
export const makeSendProcurementPortalValidation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(invoicingService)(
      sendProcurementPortalValidationOperation(),
    ),
  );

/** Adds a tag to a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(invoicingService)(tagResourceOperation()),
  );

/** Removes a tag from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(invoicingService)(untagResourceOperation()),
  );

/** You can update the invoice unit configuration at any time, and Amazon Web Services will use the latest configuration at the end of the month. */
export const makeUpdateInvoiceUnit = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(invoicingService)(updateInvoiceUnitOperation()),
  );

/** This feature API is subject to changing at any time. For more information, see the Amazon Web Services Service Terms (Betas and Previews). */
export const makeUpdateProcurementPortalPreferenceStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(invoicingService)(
      updateProcurementPortalPreferenceStatusOperation(),
    ),
  );

/** This feature API is subject to changing at any time. For more information, see the Amazon Web Services Service Terms (Betas and Previews). */
export const makeVerifyProcurementPortalValidation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(invoicingService)(
      verifyProcurementPortalValidationOperation(),
    ),
  );

/** The makeInvoicingClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeInvoicingClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(invoicingService);
  const bindOperationPages = aws.bindOperationPages(invoicingService);
  const listInvoiceSummariesOperationDefinition =
    listInvoiceSummariesOperation();
  const listInvoiceUnitsOperationDefinition = listInvoiceUnitsOperation();
  const listProcurementPortalPreferencesOperationDefinition =
    listProcurementPortalPreferencesOperation();
  const listProcurementPortalSuppliersOperationDefinition =
    listProcurementPortalSuppliersOperation();
  const listProcurementPortalsOperationDefinition =
    listProcurementPortalsOperation();
  return {
    /** This gets the invoice profile associated with a set of accounts. The accounts must be linked accounts under the requester management account organization. */
    batchGetInvoiceProfile: bindOperation(batchGetInvoiceProfileOperation()),
    /** This creates a new invoice unit with the provided definition. */
    createInvoiceUnit: bindOperation(createInvoiceUnitOperation()),
    /** This feature API is subject to changing at any time. For more information, see the Amazon Web Services Service Terms (Betas and Previews). */
    createProcurementPortalPreference: bindOperation(
      createProcurementPortalPreferenceOperation(),
    ),
    /** This deletes an invoice unit with the provided invoice unit ARN. */
    deleteInvoiceUnit: bindOperation(deleteInvoiceUnitOperation()),
    /** This feature API is subject to changing at any time. For more information, see the Amazon Web Services Service Terms (Betas and Previews). */
    deleteProcurementPortalPreference: bindOperation(
      deleteProcurementPortalPreferenceOperation(),
    ),
    /** This feature API is subject to changing at any time. For more information, see the Amazon Web Services Service Terms (Betas and Previews). */
    getEinvoiceDocument: bindOperation(getEinvoiceDocumentOperation()),
    /** Returns a URL to download the invoice document and supplemental documents associated with an invoice. The URLs are pre-signed and have expiration time. For special cases like Brazil, where Amazon Web Services generated invoice identifiers and government provided identifiers do not match, use the Amazon Web Services generated invoice identifier when making API requests. To grant IAM permission to use this operation, the caller needs the invoicing:GetInvoicePDF policy action. */
    getInvoicePDF: bindOperation(getInvoicePDFOperation()),
    /** This retrieves the invoice unit definition. */
    getInvoiceUnit: bindOperation(getInvoiceUnitOperation()),
    /** This feature API is subject to changing at any time. For more information, see the Amazon Web Services Service Terms (Betas and Previews). */
    getProcurementPortalPreference: bindOperation(
      getProcurementPortalPreferenceOperation(),
    ),
    /** Retrieves your invoice details programmatically, without line item details. This call returns one page. Use listInvoiceSummariesPages to read subsequent pages. */
    listInvoiceSummaries: bindOperation(
      listInvoiceSummariesOperationDefinition,
    ),
    /** This fetches a list of all invoice unit definitions for a given account, as of the provided AsOf date. This call returns one page. Use listInvoiceUnitsPages to read subsequent pages. */
    listInvoiceUnits: bindOperation(listInvoiceUnitsOperationDefinition),
    /** This feature API is subject to changing at any time. For more information, see the Amazon Web Services Service Terms (Betas and Previews). This call returns one page. Use listProcurementPortalPreferencesPages to read subsequent pages. */
    listProcurementPortalPreferences: bindOperation(
      listProcurementPortalPreferencesOperationDefinition,
    ),
    /** Returns the allowlisted suppliers for a specified procurement portal, including supplier identifiers and associated metadata. Use this operation to select a supplier identifier for every portal except Coupa. For faster, more reliable responses, use pagination. This call returns one page. Use listProcurementPortalSuppliersPages to read subsequent pages. */
    listProcurementPortalSuppliers: bindOperation(
      listProcurementPortalSuppliersOperationDefinition,
    ),
    /** Returns the Amazon Web Services-supported procurement portals for e-invoice delivery and purchase order retrieval. Each entry includes the portal identifier, name, and default feature configurations, which define the supported document and attachment types. For faster, more reliable responses, use pagination. This call returns one page. Use listProcurementPortalsPages to read subsequent pages. */
    listProcurementPortals: bindOperation(
      listProcurementPortalsOperationDefinition,
    ),
    /** Lists the tags for a resource. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** This feature API is subject to changing at any time. For more information, see the Amazon Web Services Service Terms (Betas and Previews). */
    putProcurementPortalPreference: bindOperation(
      putProcurementPortalPreferenceOperation(),
    ),
    /** This feature API is subject to changing at any time. For more information, see the Amazon Web Services Service Terms (Betas and Previews). */
    sendProcurementPortalValidation: bindOperation(
      sendProcurementPortalValidationOperation(),
    ),
    /** Adds a tag to a resource. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Removes a tag from a resource. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** You can update the invoice unit configuration at any time, and Amazon Web Services will use the latest configuration at the end of the month. */
    updateInvoiceUnit: bindOperation(updateInvoiceUnitOperation()),
    /** This feature API is subject to changing at any time. For more information, see the Amazon Web Services Service Terms (Betas and Previews). */
    updateProcurementPortalPreferenceStatus: bindOperation(
      updateProcurementPortalPreferenceStatusOperation(),
    ),
    /** This feature API is subject to changing at any time. For more information, see the Amazon Web Services Service Terms (Betas and Previews). */
    verifyProcurementPortalValidation: bindOperation(
      verifyProcurementPortalValidationOperation(),
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listInvoiceSummariesPages: bindOperationPages(
      listInvoiceSummariesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listInvoiceUnitsPages: bindOperationPages(
      listInvoiceUnitsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listProcurementPortalPreferencesPages: bindOperationPages(
      listProcurementPortalPreferencesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listProcurementPortalSuppliersPages: bindOperationPages(
      listProcurementPortalSuppliersOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listProcurementPortalsPages: bindOperationPages(
      listProcurementPortalsOperationDefinition,
    ),
  };
});
