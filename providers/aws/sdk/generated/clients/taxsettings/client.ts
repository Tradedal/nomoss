import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import { pick } from "effect/Struct";
import {
  AccessDeniedException,
  AttachmentUploadException,
  BatchDeleteTaxRegistrationRequest,
  BatchDeleteTaxRegistrationResponseContent,
  BatchGetTaxExemptionsRequest,
  BatchGetTaxExemptionsResponseContent,
  BatchPutTaxRegistrationRequest,
  BatchPutTaxRegistrationResponseContent,
  CaseCreationLimitExceededException,
  ConflictException,
  DeleteSupplementalTaxRegistrationRequest,
  DeleteTaxRegistrationRequest,
  GetTaxExemptionTypesRequest,
  GetTaxExemptionTypesResponseContent,
  GetTaxInheritanceRequest,
  GetTaxInheritanceResponseContent,
  GetTaxRegistrationDocumentRequest,
  GetTaxRegistrationDocumentResponseContent,
  GetTaxRegistrationRequest,
  GetTaxRegistrationResponseContent,
  InternalServerException,
  ListSupplementalTaxRegistrationsRequest,
  ListSupplementalTaxRegistrationsResponseContent,
  ListTaxExemptionsRequest,
  ListTaxExemptionsResponseContent,
  ListTaxRegistrationsRequest,
  ListTaxRegistrationsResponseContent,
  PutSupplementalTaxRegistrationRequest,
  PutSupplementalTaxRegistrationResponseContent,
  PutTaxExemptionRequest,
  PutTaxExemptionResponseContent,
  PutTaxInheritanceRequest,
  PutTaxRegistrationRequest,
  PutTaxRegistrationResponseContent,
  ResourceNotFoundException,
  ValidationException,
} from "./schemas.js";

export const taxSettingsService: AwsServiceDefinition = {
  service: "com.amazonaws.taxsettings#TaxSettings",
  version: "2018-05-10",
  protocol: "restJson1",
  signingName: "tax",
  routes: {
    standard: [
      {
        locations: ["aws"],
        url: "https://tax.us-east-1.amazonaws.com",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1", "us-gov-west-1"],
        url: "https://tax.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://tax.us-gov-west-1.amazonaws.com",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://tax.cn-northwest-1.amazonaws.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://tax.{region}.amazonaws.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://tax.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://tax.us-iso-east-1.c2s.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://tax.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://tax.us-isob-east-1.sc2s.sgov.gov",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://tax.us-isof-south-1.csp.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://tax.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://tax.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://tax-fips.us-east-1.amazonaws.com",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1", "us-gov-west-1"],
        url: "https://tax-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://tax-fips.us-gov-west-1.amazonaws.com",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://tax-fips.cn-northwest-1.amazonaws.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://tax-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://tax-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://tax-fips.us-iso-east-1.c2s.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://tax-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://tax-fips.us-isob-east-1.sc2s.sgov.gov",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://tax-fips.us-isof-south-1.csp.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://tax-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://tax-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws"],
        url: "https://tax.us-east-1.api.aws",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1", "us-gov-west-1"],
        url: "https://tax.{region}.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://tax.us-gov-west-1.api.aws",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://tax.cn-northwest-1.api.amazonwebservices.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://tax.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://tax.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://tax.us-iso-east-1.api.aws.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://tax.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://tax.us-isob-east-1.api.aws.scloud",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://tax.us-isof-south-1.api.aws.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://tax.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://tax.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws"],
        url: "https://tax-fips.us-east-1.api.aws",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1", "us-gov-west-1"],
        url: "https://tax-fips.{region}.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://tax-fips.us-gov-west-1.api.aws",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://tax-fips.cn-northwest-1.api.amazonwebservices.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://tax-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://tax-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://tax-fips.us-iso-east-1.api.aws.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://tax-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://tax-fips.us-isob-east-1.api.aws.scloud",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://tax-fips.us-isof-south-1.api.aws.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://tax-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://tax-fips.{region}.api.amazonwebservices.eu",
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

const taxSettingsErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const taxSettingsErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: InternalServerException,
};

const taxSettingsErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const taxSettingsErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const taxSettingsErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const taxSettingsErrorAttachmentUploadException = {
  name: "AttachmentUploadException",
  retryable: null,
  schema: AttachmentUploadException,
};

const taxSettingsErrorCaseCreationLimitExceededException = {
  name: "CaseCreationLimitExceededException",
  retryable: null,
  schema: CaseCreationLimitExceededException,
};

const batchDeleteTaxRegistrationOperation = () =>
  ({
    name: "BatchDeleteTaxRegistration",
    method: "POST",
    path: "/BatchDeleteTaxRegistration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchDeleteTaxRegistrationRequest.mapFields(
        pick(["accountIds"]),
      ),
    },
    input: BatchDeleteTaxRegistrationRequest,
    output: BatchDeleteTaxRegistrationResponseContent,
    errors: [
      taxSettingsErrorConflictException,
      taxSettingsErrorInternalServerException,
      taxSettingsErrorValidationException,
    ],
  }) as const;

const batchGetTaxExemptionsOperation = () =>
  ({
    name: "BatchGetTaxExemptions",
    method: "POST",
    path: "/BatchGetTaxExemptions",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchGetTaxExemptionsRequest.mapFields(pick(["accountIds"])),
    },
    input: BatchGetTaxExemptionsRequest,
    output: BatchGetTaxExemptionsResponseContent,
    errors: [
      taxSettingsErrorInternalServerException,
      taxSettingsErrorResourceNotFoundException,
      taxSettingsErrorValidationException,
    ],
  }) as const;

const batchPutTaxRegistrationOperation = () =>
  ({
    name: "BatchPutTaxRegistration",
    method: "POST",
    path: "/BatchPutTaxRegistration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchPutTaxRegistrationRequest.mapFields(
        pick(["accountIds", "taxRegistrationEntry"]),
      ),
    },
    input: BatchPutTaxRegistrationRequest,
    output: BatchPutTaxRegistrationResponseContent,
    errors: [
      taxSettingsErrorConflictException,
      taxSettingsErrorInternalServerException,
      taxSettingsErrorValidationException,
    ],
  }) as const;

const deleteSupplementalTaxRegistrationOperation = () =>
  ({
    name: "DeleteSupplementalTaxRegistration",
    method: "POST",
    path: "/DeleteSupplementalTaxRegistration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DeleteSupplementalTaxRegistrationRequest.mapFields(
        pick(["authorityId"]),
      ),
    },
    input: DeleteSupplementalTaxRegistrationRequest,
    output: Empty(200),
    errors: [
      taxSettingsErrorConflictException,
      taxSettingsErrorInternalServerException,
      taxSettingsErrorResourceNotFoundException,
      taxSettingsErrorValidationException,
    ],
  }) as const;

const deleteTaxRegistrationOperation = () =>
  ({
    name: "DeleteTaxRegistration",
    method: "POST",
    path: "/DeleteTaxRegistration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DeleteTaxRegistrationRequest.mapFields(pick(["accountId"])),
    },
    input: DeleteTaxRegistrationRequest,
    output: Empty(200),
    errors: [
      taxSettingsErrorConflictException,
      taxSettingsErrorInternalServerException,
      taxSettingsErrorResourceNotFoundException,
      taxSettingsErrorValidationException,
    ],
  }) as const;

const getTaxExemptionTypesOperation = () =>
  ({
    name: "GetTaxExemptionTypes",
    method: "POST",
    path: "/GetTaxExemptionTypes",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: GetTaxExemptionTypesRequest,
    output: GetTaxExemptionTypesResponseContent,
    errors: [
      taxSettingsErrorInternalServerException,
      taxSettingsErrorResourceNotFoundException,
      taxSettingsErrorValidationException,
    ],
  }) as const;

const getTaxInheritanceOperation = () =>
  ({
    name: "GetTaxInheritance",
    method: "POST",
    path: "/GetTaxInheritance",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: GetTaxInheritanceRequest,
    output: GetTaxInheritanceResponseContent,
    errors: [
      taxSettingsErrorInternalServerException,
      taxSettingsErrorResourceNotFoundException,
      taxSettingsErrorValidationException,
    ],
  }) as const;

const getTaxRegistrationOperation = () =>
  ({
    name: "GetTaxRegistration",
    method: "POST",
    path: "/GetTaxRegistration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetTaxRegistrationRequest.mapFields(pick(["accountId"])),
    },
    input: GetTaxRegistrationRequest,
    output: GetTaxRegistrationResponseContent,
    errors: [
      taxSettingsErrorInternalServerException,
      taxSettingsErrorResourceNotFoundException,
      taxSettingsErrorValidationException,
    ],
  }) as const;

const getTaxRegistrationDocumentOperation = () =>
  ({
    name: "GetTaxRegistrationDocument",
    method: "POST",
    path: "/GetTaxRegistrationDocument",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetTaxRegistrationDocumentRequest.mapFields(
        pick(["destinationS3Location", "taxDocumentMetadata"]),
      ),
    },
    input: GetTaxRegistrationDocumentRequest,
    output: GetTaxRegistrationDocumentResponseContent,
    errors: [
      taxSettingsErrorInternalServerException,
      taxSettingsErrorValidationException,
    ],
  }) as const;

const listSupplementalTaxRegistrationsOperation = () =>
  ({
    name: "ListSupplementalTaxRegistrations",
    method: "POST",
    path: "/ListSupplementalTaxRegistrations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListSupplementalTaxRegistrationsRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListSupplementalTaxRegistrationsRequest,
    output: ListSupplementalTaxRegistrationsResponseContent,
    errors: [
      taxSettingsErrorInternalServerException,
      taxSettingsErrorResourceNotFoundException,
      taxSettingsErrorValidationException,
    ],
  }) as const;

const listTaxExemptionsOperation = () =>
  ({
    name: "ListTaxExemptions",
    method: "POST",
    path: "/ListTaxExemptions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListTaxExemptionsRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListTaxExemptionsRequest,
    output: ListTaxExemptionsResponseContent,
    errors: [
      taxSettingsErrorInternalServerException,
      taxSettingsErrorResourceNotFoundException,
      taxSettingsErrorValidationException,
    ],
  }) as const;

const listTaxRegistrationsOperation = () =>
  ({
    name: "ListTaxRegistrations",
    method: "POST",
    path: "/ListTaxRegistrations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListTaxRegistrationsRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListTaxRegistrationsRequest,
    output: ListTaxRegistrationsResponseContent,
    errors: [
      taxSettingsErrorInternalServerException,
      taxSettingsErrorResourceNotFoundException,
      taxSettingsErrorValidationException,
    ],
  }) as const;

const putSupplementalTaxRegistrationOperation = () =>
  ({
    name: "PutSupplementalTaxRegistration",
    method: "POST",
    path: "/PutSupplementalTaxRegistration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: PutSupplementalTaxRegistrationRequest.mapFields(
        pick(["taxRegistrationEntry"]),
      ),
    },
    input: PutSupplementalTaxRegistrationRequest,
    output: PutSupplementalTaxRegistrationResponseContent,
    errors: [
      taxSettingsErrorConflictException,
      taxSettingsErrorInternalServerException,
      taxSettingsErrorValidationException,
    ],
  }) as const;

const putTaxExemptionOperation = () =>
  ({
    name: "PutTaxExemption",
    method: "POST",
    path: "/PutTaxExemption",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: PutTaxExemptionRequest.mapFields(
        pick([
          "exemptionCertificate",
          "accountIds",
          "authority",
          "exemptionType",
        ]),
      ),
    },
    input: PutTaxExemptionRequest,
    output: PutTaxExemptionResponseContent,
    errors: [
      taxSettingsErrorAccessDeniedException,
      taxSettingsErrorAttachmentUploadException,
      taxSettingsErrorCaseCreationLimitExceededException,
      taxSettingsErrorInternalServerException,
      taxSettingsErrorResourceNotFoundException,
      taxSettingsErrorValidationException,
    ],
  }) as const;

const putTaxInheritanceOperation = () =>
  ({
    name: "PutTaxInheritance",
    method: "POST",
    path: "/PutTaxInheritance",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: PutTaxInheritanceRequest.mapFields(pick(["heritageStatus"])),
    },
    input: PutTaxInheritanceRequest,
    output: Empty(200),
    errors: [
      taxSettingsErrorConflictException,
      taxSettingsErrorInternalServerException,
      taxSettingsErrorResourceNotFoundException,
      taxSettingsErrorValidationException,
    ],
  }) as const;

const putTaxRegistrationOperation = () =>
  ({
    name: "PutTaxRegistration",
    method: "POST",
    path: "/PutTaxRegistration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: PutTaxRegistrationRequest.mapFields(
        pick(["accountId", "taxRegistrationEntry"]),
      ),
    },
    input: PutTaxRegistrationRequest,
    output: PutTaxRegistrationResponseContent,
    errors: [
      taxSettingsErrorConflictException,
      taxSettingsErrorInternalServerException,
      taxSettingsErrorValidationException,
    ],
  }) as const;

/** Deletes tax registration for multiple accounts in batch. This can be used to delete tax registrations for up to five accounts in one batch. */
export const makeBatchDeleteTaxRegistration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(taxSettingsService)(
      batchDeleteTaxRegistrationOperation(),
    ),
  );

/** Get the active tax exemptions for a given list of accounts. The IAM action is tax:GetExemptions. */
export const makeBatchGetTaxExemptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(taxSettingsService)(batchGetTaxExemptionsOperation()),
  );

/** Adds or updates tax registration for multiple accounts in batch. This can be used to add or update tax registrations for up to five accounts in one batch. You can't set a TRN if there's a pending TRN. You'll need to delete the pending TRN first. */
export const makeBatchPutTaxRegistration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(taxSettingsService)(batchPutTaxRegistrationOperation()),
  );

/** Deletes a supplemental tax registration for a single account. Success means AWS accepted the request. */
export const makeDeleteSupplementalTaxRegistration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(taxSettingsService)(
      deleteSupplementalTaxRegistrationOperation(),
    ),
  );

/** Deletes tax registration for a single account. Success means AWS accepted the request. */
export const makeDeleteTaxRegistration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(taxSettingsService)(deleteTaxRegistrationOperation()),
  );

/** Get supported tax exemption types. The IAM action is tax:GetExemptions. */
export const makeGetTaxExemptionTypes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(taxSettingsService)(getTaxExemptionTypesOperation()),
  );

/** The get account tax inheritance status. */
export const makeGetTaxInheritance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(taxSettingsService)(getTaxInheritanceOperation()),
  );

/** Retrieves tax registration for a single account. */
export const makeGetTaxRegistration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(taxSettingsService)(getTaxRegistrationOperation()),
  );

/** Downloads your tax documents to the Amazon S3 bucket that you specify in your request. */
export const makeGetTaxRegistrationDocument = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(taxSettingsService)(
      getTaxRegistrationDocumentOperation(),
    ),
  );

/** Retrieves supplemental tax registrations for a single account. This call returns one page. Use listSupplementalTaxRegistrationsPages to read subsequent pages. */
export const makeListSupplementalTaxRegistrations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(taxSettingsService)(
      listSupplementalTaxRegistrationsOperation(),
    ),
  );

/** Retrieves the tax exemption of accounts listed in a consolidated billing family. The IAM action is tax:GetExemptions. This call returns one page. Use listTaxExemptionsPages to read subsequent pages. */
export const makeListTaxExemptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(taxSettingsService)(listTaxExemptionsOperation()),
  );

/** Retrieves the tax registration of accounts listed in a consolidated billing family. This can be used to retrieve up to 100 accounts' tax registrations in one call (default 50). This call returns one page. Use listTaxRegistrationsPages to read subsequent pages. */
export const makeListTaxRegistrations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(taxSettingsService)(listTaxRegistrationsOperation()),
  );

/** Stores supplemental tax registration for a single account. */
export const makePutSupplementalTaxRegistration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(taxSettingsService)(
      putSupplementalTaxRegistrationOperation(),
    ),
  );

/** Adds the tax exemption for a single account or all accounts listed in a consolidated billing family. The IAM action is tax:UpdateExemptions. */
export const makePutTaxExemption = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(taxSettingsService)(putTaxExemptionOperation()),
  );

/** The updated tax inheritance status. Success means AWS accepted the request. */
export const makePutTaxInheritance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(taxSettingsService)(putTaxInheritanceOperation()),
  );

/** Adds or updates tax registration for a single account. You can't set a TRN if there's a pending TRN. You'll need to delete the pending TRN first. */
export const makePutTaxRegistration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(taxSettingsService)(putTaxRegistrationOperation()),
  );

/** The makeTaxSettingsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeTaxSettingsClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(taxSettingsService);
  const bindOperationPages = aws.bindOperationPages(taxSettingsService);
  const listSupplementalTaxRegistrationsOperationDefinition =
    listSupplementalTaxRegistrationsOperation();
  const listTaxExemptionsOperationDefinition = listTaxExemptionsOperation();
  const listTaxRegistrationsOperationDefinition =
    listTaxRegistrationsOperation();
  return {
    /** Deletes tax registration for multiple accounts in batch. This can be used to delete tax registrations for up to five accounts in one batch. */
    batchDeleteTaxRegistration: bindOperation(
      batchDeleteTaxRegistrationOperation(),
    ),
    /** Get the active tax exemptions for a given list of accounts. The IAM action is tax:GetExemptions. */
    batchGetTaxExemptions: bindOperation(batchGetTaxExemptionsOperation()),
    /** Adds or updates tax registration for multiple accounts in batch. This can be used to add or update tax registrations for up to five accounts in one batch. You can't set a TRN if there's a pending TRN. You'll need to delete the pending TRN first. */
    batchPutTaxRegistration: bindOperation(batchPutTaxRegistrationOperation()),
    /** Deletes a supplemental tax registration for a single account. Success means AWS accepted the request. */
    deleteSupplementalTaxRegistration: bindOperation(
      deleteSupplementalTaxRegistrationOperation(),
    ),
    /** Deletes tax registration for a single account. Success means AWS accepted the request. */
    deleteTaxRegistration: bindOperation(deleteTaxRegistrationOperation()),
    /** Get supported tax exemption types. The IAM action is tax:GetExemptions. */
    getTaxExemptionTypes: bindOperation(getTaxExemptionTypesOperation()),
    /** The get account tax inheritance status. */
    getTaxInheritance: bindOperation(getTaxInheritanceOperation()),
    /** Retrieves tax registration for a single account. */
    getTaxRegistration: bindOperation(getTaxRegistrationOperation()),
    /** Downloads your tax documents to the Amazon S3 bucket that you specify in your request. */
    getTaxRegistrationDocument: bindOperation(
      getTaxRegistrationDocumentOperation(),
    ),
    /** Retrieves supplemental tax registrations for a single account. This call returns one page. Use listSupplementalTaxRegistrationsPages to read subsequent pages. */
    listSupplementalTaxRegistrations: bindOperation(
      listSupplementalTaxRegistrationsOperationDefinition,
    ),
    /** Retrieves the tax exemption of accounts listed in a consolidated billing family. The IAM action is tax:GetExemptions. This call returns one page. Use listTaxExemptionsPages to read subsequent pages. */
    listTaxExemptions: bindOperation(listTaxExemptionsOperationDefinition),
    /** Retrieves the tax registration of accounts listed in a consolidated billing family. This can be used to retrieve up to 100 accounts' tax registrations in one call (default 50). This call returns one page. Use listTaxRegistrationsPages to read subsequent pages. */
    listTaxRegistrations: bindOperation(
      listTaxRegistrationsOperationDefinition,
    ),
    /** Stores supplemental tax registration for a single account. */
    putSupplementalTaxRegistration: bindOperation(
      putSupplementalTaxRegistrationOperation(),
    ),
    /** Adds the tax exemption for a single account or all accounts listed in a consolidated billing family. The IAM action is tax:UpdateExemptions. */
    putTaxExemption: bindOperation(putTaxExemptionOperation()),
    /** The updated tax inheritance status. Success means AWS accepted the request. */
    putTaxInheritance: bindOperation(putTaxInheritanceOperation()),
    /** Adds or updates tax registration for a single account. You can't set a TRN if there's a pending TRN. You'll need to delete the pending TRN first. */
    putTaxRegistration: bindOperation(putTaxRegistrationOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSupplementalTaxRegistrationsPages: bindOperationPages(
      listSupplementalTaxRegistrationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTaxExemptionsPages: bindOperationPages(
      listTaxExemptionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTaxRegistrationsPages: bindOperationPages(
      listTaxRegistrationsOperationDefinition,
    ),
  };
});
