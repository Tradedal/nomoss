import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  AttachmentUploadException as Schemas_AttachmentUploadException,
  BatchDeleteTaxRegistrationRequest as Schemas_BatchDeleteTaxRegistrationRequest,
  BatchDeleteTaxRegistrationResponseContent as Schemas_BatchDeleteTaxRegistrationResponseContent,
  BatchGetTaxExemptionsRequest as Schemas_BatchGetTaxExemptionsRequest,
  BatchGetTaxExemptionsResponseContent as Schemas_BatchGetTaxExemptionsResponseContent,
  BatchPutTaxRegistrationRequest as Schemas_BatchPutTaxRegistrationRequest,
  BatchPutTaxRegistrationResponseContent as Schemas_BatchPutTaxRegistrationResponseContent,
  CaseCreationLimitExceededException as Schemas_CaseCreationLimitExceededException,
  ConflictException as Schemas_ConflictException,
  DeleteSupplementalTaxRegistrationRequest as Schemas_DeleteSupplementalTaxRegistrationRequest,
  DeleteTaxRegistrationRequest as Schemas_DeleteTaxRegistrationRequest,
  GetTaxExemptionTypesRequest as Schemas_GetTaxExemptionTypesRequest,
  GetTaxExemptionTypesResponseContent as Schemas_GetTaxExemptionTypesResponseContent,
  GetTaxInheritanceRequest as Schemas_GetTaxInheritanceRequest,
  GetTaxInheritanceResponseContent as Schemas_GetTaxInheritanceResponseContent,
  GetTaxRegistrationDocumentRequest as Schemas_GetTaxRegistrationDocumentRequest,
  GetTaxRegistrationDocumentResponseContent as Schemas_GetTaxRegistrationDocumentResponseContent,
  GetTaxRegistrationRequest as Schemas_GetTaxRegistrationRequest,
  GetTaxRegistrationResponseContent as Schemas_GetTaxRegistrationResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListSupplementalTaxRegistrationsRequest as Schemas_ListSupplementalTaxRegistrationsRequest,
  ListSupplementalTaxRegistrationsResponseContent as Schemas_ListSupplementalTaxRegistrationsResponseContent,
  ListTaxExemptionsRequest as Schemas_ListTaxExemptionsRequest,
  ListTaxExemptionsResponseContent as Schemas_ListTaxExemptionsResponseContent,
  ListTaxRegistrationsRequest as Schemas_ListTaxRegistrationsRequest,
  ListTaxRegistrationsResponseContent as Schemas_ListTaxRegistrationsResponseContent,
  PutSupplementalTaxRegistrationRequest as Schemas_PutSupplementalTaxRegistrationRequest,
  PutSupplementalTaxRegistrationResponseContent as Schemas_PutSupplementalTaxRegistrationResponseContent,
  PutTaxExemptionRequest as Schemas_PutTaxExemptionRequest,
  PutTaxExemptionResponseContent as Schemas_PutTaxExemptionResponseContent,
  PutTaxInheritanceRequest as Schemas_PutTaxInheritanceRequest,
  PutTaxRegistrationRequest as Schemas_PutTaxRegistrationRequest,
  PutTaxRegistrationResponseContent as Schemas_PutTaxRegistrationResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ValidationException as Schemas_ValidationException,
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
  schema: Schemas_ConflictException,
};

const taxSettingsErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const taxSettingsErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const taxSettingsErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const taxSettingsErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const taxSettingsErrorAttachmentUploadException = {
  name: "AttachmentUploadException",
  retryable: null,
  schema: Schemas_AttachmentUploadException,
};

const taxSettingsErrorCaseCreationLimitExceededException = {
  name: "CaseCreationLimitExceededException",
  retryable: null,
  schema: Schemas_CaseCreationLimitExceededException,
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
      payload: Schemas_BatchDeleteTaxRegistrationRequest.mapFields(
        FxStruct_pick(["accountIds"]),
      ),
    },
    input: Schemas_BatchDeleteTaxRegistrationRequest,
    output: Schemas_BatchDeleteTaxRegistrationResponseContent,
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
      payload: Schemas_BatchGetTaxExemptionsRequest.mapFields(
        FxStruct_pick(["accountIds"]),
      ),
    },
    input: Schemas_BatchGetTaxExemptionsRequest,
    output: Schemas_BatchGetTaxExemptionsResponseContent,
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
      payload: Schemas_BatchPutTaxRegistrationRequest.mapFields(
        FxStruct_pick(["accountIds", "taxRegistrationEntry"]),
      ),
    },
    input: Schemas_BatchPutTaxRegistrationRequest,
    output: Schemas_BatchPutTaxRegistrationResponseContent,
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
      payload: Schemas_DeleteSupplementalTaxRegistrationRequest.mapFields(
        FxStruct_pick(["authorityId"]),
      ),
    },
    input: Schemas_DeleteSupplementalTaxRegistrationRequest,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_DeleteTaxRegistrationRequest.mapFields(
        FxStruct_pick(["accountId"]),
      ),
    },
    input: Schemas_DeleteTaxRegistrationRequest,
    output: HttpApiSchema_Empty(200),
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
    input: Schemas_GetTaxExemptionTypesRequest,
    output: Schemas_GetTaxExemptionTypesResponseContent,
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
    input: Schemas_GetTaxInheritanceRequest,
    output: Schemas_GetTaxInheritanceResponseContent,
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
      payload: Schemas_GetTaxRegistrationRequest.mapFields(
        FxStruct_pick(["accountId"]),
      ),
    },
    input: Schemas_GetTaxRegistrationRequest,
    output: Schemas_GetTaxRegistrationResponseContent,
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
      payload: Schemas_GetTaxRegistrationDocumentRequest.mapFields(
        FxStruct_pick(["destinationS3Location", "taxDocumentMetadata"]),
      ),
    },
    input: Schemas_GetTaxRegistrationDocumentRequest,
    output: Schemas_GetTaxRegistrationDocumentResponseContent,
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
      payload: Schemas_ListSupplementalTaxRegistrationsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListSupplementalTaxRegistrationsRequest,
    output: Schemas_ListSupplementalTaxRegistrationsResponseContent,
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
      payload: Schemas_ListTaxExemptionsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListTaxExemptionsRequest,
    output: Schemas_ListTaxExemptionsResponseContent,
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
      payload: Schemas_ListTaxRegistrationsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListTaxRegistrationsRequest,
    output: Schemas_ListTaxRegistrationsResponseContent,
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
      payload: Schemas_PutSupplementalTaxRegistrationRequest.mapFields(
        FxStruct_pick(["taxRegistrationEntry"]),
      ),
    },
    input: Schemas_PutSupplementalTaxRegistrationRequest,
    output: Schemas_PutSupplementalTaxRegistrationResponseContent,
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
      payload: Schemas_PutTaxExemptionRequest.mapFields(
        FxStruct_pick([
          "exemptionCertificate",
          "accountIds",
          "authority",
          "exemptionType",
        ]),
      ),
    },
    input: Schemas_PutTaxExemptionRequest,
    output: Schemas_PutTaxExemptionResponseContent,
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
      payload: Schemas_PutTaxInheritanceRequest.mapFields(
        FxStruct_pick(["heritageStatus"]),
      ),
    },
    input: Schemas_PutTaxInheritanceRequest,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_PutTaxRegistrationRequest.mapFields(
        FxStruct_pick(["accountId", "taxRegistrationEntry"]),
      ),
    },
    input: Schemas_PutTaxRegistrationRequest,
    output: Schemas_PutTaxRegistrationResponseContent,
    errors: [
      taxSettingsErrorConflictException,
      taxSettingsErrorInternalServerException,
      taxSettingsErrorValidationException,
    ],
  }) as const;

/** Deletes tax registration for multiple accounts in batch. This can be used to delete tax registrations for up to five accounts in one batch. */
export const makeBatchDeleteTaxRegistration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(taxSettingsService)(
      batchDeleteTaxRegistrationOperation(),
    ),
  );

/** Get the active tax exemptions for a given list of accounts. The IAM action is tax:GetExemptions. */
export const makeBatchGetTaxExemptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(taxSettingsService)(batchGetTaxExemptionsOperation()),
  );

/** Adds or updates tax registration for multiple accounts in batch. This can be used to add or update tax registrations for up to five accounts in one batch. You can't set a TRN if there's a pending TRN. You'll need to delete the pending TRN first. */
export const makeBatchPutTaxRegistration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(taxSettingsService)(batchPutTaxRegistrationOperation()),
  );

/** Deletes a supplemental tax registration for a single account. Success means AWS accepted the request. */
export const makeDeleteSupplementalTaxRegistration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(taxSettingsService)(
      deleteSupplementalTaxRegistrationOperation(),
    ),
  );

/** Deletes tax registration for a single account. Success means AWS accepted the request. */
export const makeDeleteTaxRegistration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(taxSettingsService)(deleteTaxRegistrationOperation()),
  );

/** Get supported tax exemption types. The IAM action is tax:GetExemptions. */
export const makeGetTaxExemptionTypes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(taxSettingsService)(getTaxExemptionTypesOperation()),
  );

/** The get account tax inheritance status. */
export const makeGetTaxInheritance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(taxSettingsService)(getTaxInheritanceOperation()),
  );

/** Retrieves tax registration for a single account. */
export const makeGetTaxRegistration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(taxSettingsService)(getTaxRegistrationOperation()),
  );

/** Downloads your tax documents to the Amazon S3 bucket that you specify in your request. */
export const makeGetTaxRegistrationDocument = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(taxSettingsService)(
      getTaxRegistrationDocumentOperation(),
    ),
  );

/** Retrieves supplemental tax registrations for a single account. This call returns one page. Use listSupplementalTaxRegistrationsPages to read subsequent pages. */
export const makeListSupplementalTaxRegistrations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(taxSettingsService)(
      listSupplementalTaxRegistrationsOperation(),
    ),
  );

/** Retrieves the tax exemption of accounts listed in a consolidated billing family. The IAM action is tax:GetExemptions. This call returns one page. Use listTaxExemptionsPages to read subsequent pages. */
export const makeListTaxExemptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(taxSettingsService)(listTaxExemptionsOperation()),
  );

/** Retrieves the tax registration of accounts listed in a consolidated billing family. This can be used to retrieve up to 100 accounts' tax registrations in one call (default 50). This call returns one page. Use listTaxRegistrationsPages to read subsequent pages. */
export const makeListTaxRegistrations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(taxSettingsService)(listTaxRegistrationsOperation()),
  );

/** Stores supplemental tax registration for a single account. */
export const makePutSupplementalTaxRegistration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(taxSettingsService)(
      putSupplementalTaxRegistrationOperation(),
    ),
  );

/** Adds the tax exemption for a single account or all accounts listed in a consolidated billing family. The IAM action is tax:UpdateExemptions. */
export const makePutTaxExemption = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(taxSettingsService)(putTaxExemptionOperation()),
  );

/** The updated tax inheritance status. Success means AWS accepted the request. */
export const makePutTaxInheritance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(taxSettingsService)(putTaxInheritanceOperation()),
  );

/** Adds or updates tax registration for a single account. You can't set a TRN if there's a pending TRN. You'll need to delete the pending TRN first. */
export const makePutTaxRegistration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(taxSettingsService)(putTaxRegistrationOperation()),
  );

/** The makeTaxSettingsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeTaxSettingsClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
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
      batchPutTaxRegistration: bindOperation(
        batchPutTaxRegistrationOperation(),
      ),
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
  },
);
