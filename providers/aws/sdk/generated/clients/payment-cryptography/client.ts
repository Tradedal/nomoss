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
  AddKeyReplicationRegionsInput as Schemas_AddKeyReplicationRegionsInput,
  AddKeyReplicationRegionsOutput as Schemas_AddKeyReplicationRegionsOutput,
  AssociateMpaTeamInput as Schemas_AssociateMpaTeamInput,
  AssociateMpaTeamOutput as Schemas_AssociateMpaTeamOutput,
  ConflictException as Schemas_ConflictException,
  CreateAliasInput as Schemas_CreateAliasInput,
  CreateAliasOutput as Schemas_CreateAliasOutput,
  CreateKeyInput as Schemas_CreateKeyInput,
  CreateKeyOutput as Schemas_CreateKeyOutput,
  DeleteAliasInput as Schemas_DeleteAliasInput,
  DeleteKeyInput as Schemas_DeleteKeyInput,
  DeleteKeyOutput as Schemas_DeleteKeyOutput,
  DeleteResourcePolicyInput as Schemas_DeleteResourcePolicyInput,
  DisableDefaultKeyReplicationRegionsInput as Schemas_DisableDefaultKeyReplicationRegionsInput,
  DisableDefaultKeyReplicationRegionsOutput as Schemas_DisableDefaultKeyReplicationRegionsOutput,
  DisassociateMpaTeamInput as Schemas_DisassociateMpaTeamInput,
  DisassociateMpaTeamOutput as Schemas_DisassociateMpaTeamOutput,
  EnableDefaultKeyReplicationRegionsInput as Schemas_EnableDefaultKeyReplicationRegionsInput,
  EnableDefaultKeyReplicationRegionsOutput as Schemas_EnableDefaultKeyReplicationRegionsOutput,
  ExportKeyInput as Schemas_ExportKeyInput,
  ExportKeyOutput as Schemas_ExportKeyOutput,
  GetAliasInput as Schemas_GetAliasInput,
  GetAliasOutput as Schemas_GetAliasOutput,
  GetCertificateSigningRequestInput as Schemas_GetCertificateSigningRequestInput,
  GetCertificateSigningRequestOutput as Schemas_GetCertificateSigningRequestOutput,
  GetDefaultKeyReplicationRegionsInput as Schemas_GetDefaultKeyReplicationRegionsInput,
  GetDefaultKeyReplicationRegionsOutput as Schemas_GetDefaultKeyReplicationRegionsOutput,
  GetKeyInput as Schemas_GetKeyInput,
  GetKeyOutput as Schemas_GetKeyOutput,
  GetMpaTeamAssociationInput as Schemas_GetMpaTeamAssociationInput,
  GetMpaTeamAssociationOutput as Schemas_GetMpaTeamAssociationOutput,
  GetParametersForExportInput as Schemas_GetParametersForExportInput,
  GetParametersForExportOutput as Schemas_GetParametersForExportOutput,
  GetParametersForImportInput as Schemas_GetParametersForImportInput,
  GetParametersForImportOutput as Schemas_GetParametersForImportOutput,
  GetPublicKeyCertificateInput as Schemas_GetPublicKeyCertificateInput,
  GetPublicKeyCertificateOutput as Schemas_GetPublicKeyCertificateOutput,
  GetResourcePolicyInput as Schemas_GetResourcePolicyInput,
  GetResourcePolicyOutput as Schemas_GetResourcePolicyOutput,
  ImportKeyInput as Schemas_ImportKeyInput,
  ImportKeyOutput as Schemas_ImportKeyOutput,
  InternalServerException as Schemas_InternalServerException,
  ListAliasesInput as Schemas_ListAliasesInput,
  ListAliasesOutput as Schemas_ListAliasesOutput,
  ListKeysInput as Schemas_ListKeysInput,
  ListKeysOutput as Schemas_ListKeysOutput,
  ListTagsForResourceInput as Schemas_ListTagsForResourceInput,
  ListTagsForResourceOutput as Schemas_ListTagsForResourceOutput,
  PublicPolicyException as Schemas_PublicPolicyException,
  PutResourcePolicyInput as Schemas_PutResourcePolicyInput,
  PutResourcePolicyOutput as Schemas_PutResourcePolicyOutput,
  RemoveKeyReplicationRegionsInput as Schemas_RemoveKeyReplicationRegionsInput,
  RemoveKeyReplicationRegionsOutput as Schemas_RemoveKeyReplicationRegionsOutput,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  RestoreKeyInput as Schemas_RestoreKeyInput,
  RestoreKeyOutput as Schemas_RestoreKeyOutput,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  ServiceUnavailableException as Schemas_ServiceUnavailableException,
  StartKeyUsageInput as Schemas_StartKeyUsageInput,
  StartKeyUsageOutput as Schemas_StartKeyUsageOutput,
  StopKeyUsageInput as Schemas_StopKeyUsageInput,
  StopKeyUsageOutput as Schemas_StopKeyUsageOutput,
  TagResourceInput as Schemas_TagResourceInput,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceInput as Schemas_UntagResourceInput,
  UpdateAliasInput as Schemas_UpdateAliasInput,
  UpdateAliasOutput as Schemas_UpdateAliasOutput,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const paymentCryptographyService: AwsServiceDefinition = {
  service: "com.amazonaws.paymentcryptography#PaymentCryptographyControlPlane",
  version: "2021-09-14",
  protocol: "awsJson1_0",
  signingName: "payment-cryptography",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://controlplane.payment-cryptography.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://controlplane.payment-cryptography.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://controlplane.payment-cryptography.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://controlplane.payment-cryptography.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://controlplane.payment-cryptography.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://controlplane.payment-cryptography.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://controlplane.payment-cryptography-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://controlplane.payment-cryptography-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://controlplane.payment-cryptography-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://controlplane.payment-cryptography-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://controlplane.payment-cryptography-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://controlplane.payment-cryptography-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://controlplane.payment-cryptography.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://controlplane.payment-cryptography.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://controlplane.payment-cryptography.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://controlplane.payment-cryptography.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://controlplane.payment-cryptography.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://controlplane.payment-cryptography.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://controlplane.payment-cryptography-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://controlplane.payment-cryptography-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://controlplane.payment-cryptography-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://controlplane.payment-cryptography-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://controlplane.payment-cryptography-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://controlplane.payment-cryptography-fips.{region}.api.amazonwebservices.eu",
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

const paymentCryptographyErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const paymentCryptographyErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const paymentCryptographyErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const paymentCryptographyErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const paymentCryptographyErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const paymentCryptographyErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const paymentCryptographyErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const paymentCryptographyErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: null,
  schema: Schemas_ServiceUnavailableException,
};

const paymentCryptographyErrorPublicPolicyException = {
  name: "PublicPolicyException",
  retryable: null,
  schema: Schemas_PublicPolicyException,
};

const addKeyReplicationRegionsOperation = () =>
  ({
    name: "AddKeyReplicationRegions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "PaymentCryptographyControlPlane.AddKeyReplicationRegions",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_AddKeyReplicationRegionsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_AddKeyReplicationRegionsInput,
    output: Schemas_AddKeyReplicationRegionsOutput,
    errors: [
      paymentCryptographyErrorValidationException,
      paymentCryptographyErrorServiceQuotaExceededException,
      paymentCryptographyErrorAccessDeniedException,
      paymentCryptographyErrorResourceNotFoundException,
      paymentCryptographyErrorConflictException,
      paymentCryptographyErrorThrottlingException,
      paymentCryptographyErrorInternalServerException,
    ],
  }) as const;

const associateMpaTeamOperation = () =>
  ({
    name: "AssociateMpaTeam",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PaymentCryptographyControlPlane.AssociateMpaTeam",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_AssociateMpaTeamInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_AssociateMpaTeamInput,
    output: Schemas_AssociateMpaTeamOutput,
    errors: [
      paymentCryptographyErrorValidationException,
      paymentCryptographyErrorServiceQuotaExceededException,
      paymentCryptographyErrorAccessDeniedException,
      paymentCryptographyErrorResourceNotFoundException,
      paymentCryptographyErrorConflictException,
      paymentCryptographyErrorThrottlingException,
      paymentCryptographyErrorInternalServerException,
      paymentCryptographyErrorServiceUnavailableException,
    ],
  }) as const;

const createAliasOperation = () =>
  ({
    name: "CreateAlias",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PaymentCryptographyControlPlane.CreateAlias",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CreateAliasInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateAliasInput,
    output: Schemas_CreateAliasOutput,
    errors: [
      paymentCryptographyErrorValidationException,
      paymentCryptographyErrorServiceQuotaExceededException,
      paymentCryptographyErrorAccessDeniedException,
      paymentCryptographyErrorResourceNotFoundException,
      paymentCryptographyErrorConflictException,
      paymentCryptographyErrorThrottlingException,
      paymentCryptographyErrorInternalServerException,
      paymentCryptographyErrorServiceUnavailableException,
    ],
  }) as const;

const createKeyOperation = () =>
  ({
    name: "CreateKey",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PaymentCryptographyControlPlane.CreateKey",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CreateKeyInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateKeyInput,
    output: Schemas_CreateKeyOutput,
    errors: [
      paymentCryptographyErrorValidationException,
      paymentCryptographyErrorServiceQuotaExceededException,
      paymentCryptographyErrorAccessDeniedException,
      paymentCryptographyErrorResourceNotFoundException,
      paymentCryptographyErrorConflictException,
      paymentCryptographyErrorThrottlingException,
      paymentCryptographyErrorInternalServerException,
      paymentCryptographyErrorServiceUnavailableException,
    ],
  }) as const;

const deleteAliasOperation = () =>
  ({
    name: "DeleteAlias",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PaymentCryptographyControlPlane.DeleteAlias",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteAliasInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteAliasInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      paymentCryptographyErrorValidationException,
      paymentCryptographyErrorAccessDeniedException,
      paymentCryptographyErrorResourceNotFoundException,
      paymentCryptographyErrorConflictException,
      paymentCryptographyErrorThrottlingException,
      paymentCryptographyErrorInternalServerException,
      paymentCryptographyErrorServiceUnavailableException,
    ],
  }) as const;

const deleteKeyOperation = () =>
  ({
    name: "DeleteKey",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PaymentCryptographyControlPlane.DeleteKey",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteKeyInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteKeyInput,
    output: Schemas_DeleteKeyOutput,
    errors: [
      paymentCryptographyErrorValidationException,
      paymentCryptographyErrorAccessDeniedException,
      paymentCryptographyErrorResourceNotFoundException,
      paymentCryptographyErrorConflictException,
      paymentCryptographyErrorThrottlingException,
      paymentCryptographyErrorInternalServerException,
      paymentCryptographyErrorServiceUnavailableException,
    ],
  }) as const;

const deleteResourcePolicyOperation = () =>
  ({
    name: "DeleteResourcePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PaymentCryptographyControlPlane.DeleteResourcePolicy",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteResourcePolicyInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteResourcePolicyInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      paymentCryptographyErrorValidationException,
      paymentCryptographyErrorAccessDeniedException,
      paymentCryptographyErrorResourceNotFoundException,
      paymentCryptographyErrorConflictException,
      paymentCryptographyErrorThrottlingException,
      paymentCryptographyErrorInternalServerException,
      paymentCryptographyErrorServiceUnavailableException,
    ],
  }) as const;

const disableDefaultKeyReplicationRegionsOperation = () =>
  ({
    name: "DisableDefaultKeyReplicationRegions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "PaymentCryptographyControlPlane.DisableDefaultKeyReplicationRegions",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DisableDefaultKeyReplicationRegionsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DisableDefaultKeyReplicationRegionsInput,
    output: Schemas_DisableDefaultKeyReplicationRegionsOutput,
    errors: [
      paymentCryptographyErrorValidationException,
      paymentCryptographyErrorServiceQuotaExceededException,
      paymentCryptographyErrorAccessDeniedException,
      paymentCryptographyErrorResourceNotFoundException,
      paymentCryptographyErrorConflictException,
      paymentCryptographyErrorThrottlingException,
      paymentCryptographyErrorInternalServerException,
    ],
  }) as const;

const disassociateMpaTeamOperation = () =>
  ({
    name: "DisassociateMpaTeam",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PaymentCryptographyControlPlane.DisassociateMpaTeam",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DisassociateMpaTeamInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DisassociateMpaTeamInput,
    output: Schemas_DisassociateMpaTeamOutput,
    errors: [
      paymentCryptographyErrorValidationException,
      paymentCryptographyErrorServiceQuotaExceededException,
      paymentCryptographyErrorAccessDeniedException,
      paymentCryptographyErrorResourceNotFoundException,
      paymentCryptographyErrorConflictException,
      paymentCryptographyErrorThrottlingException,
      paymentCryptographyErrorInternalServerException,
      paymentCryptographyErrorServiceUnavailableException,
    ],
  }) as const;

const enableDefaultKeyReplicationRegionsOperation = () =>
  ({
    name: "EnableDefaultKeyReplicationRegions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "PaymentCryptographyControlPlane.EnableDefaultKeyReplicationRegions",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_EnableDefaultKeyReplicationRegionsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_EnableDefaultKeyReplicationRegionsInput,
    output: Schemas_EnableDefaultKeyReplicationRegionsOutput,
    errors: [
      paymentCryptographyErrorValidationException,
      paymentCryptographyErrorServiceQuotaExceededException,
      paymentCryptographyErrorAccessDeniedException,
      paymentCryptographyErrorResourceNotFoundException,
      paymentCryptographyErrorConflictException,
      paymentCryptographyErrorThrottlingException,
      paymentCryptographyErrorInternalServerException,
    ],
  }) as const;

const exportKeyOperation = () =>
  ({
    name: "ExportKey",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PaymentCryptographyControlPlane.ExportKey",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_ExportKeyInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ExportKeyInput,
    output: Schemas_ExportKeyOutput,
    errors: [
      paymentCryptographyErrorValidationException,
      paymentCryptographyErrorAccessDeniedException,
      paymentCryptographyErrorResourceNotFoundException,
      paymentCryptographyErrorConflictException,
      paymentCryptographyErrorThrottlingException,
      paymentCryptographyErrorInternalServerException,
      paymentCryptographyErrorServiceUnavailableException,
    ],
  }) as const;

const getAliasOperation = () =>
  ({
    name: "GetAlias",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PaymentCryptographyControlPlane.GetAlias",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetAliasInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetAliasInput,
    output: Schemas_GetAliasOutput,
    errors: [
      paymentCryptographyErrorValidationException,
      paymentCryptographyErrorAccessDeniedException,
      paymentCryptographyErrorResourceNotFoundException,
      paymentCryptographyErrorThrottlingException,
      paymentCryptographyErrorInternalServerException,
      paymentCryptographyErrorServiceUnavailableException,
    ],
  }) as const;

const getCertificateSigningRequestOperation = () =>
  ({
    name: "GetCertificateSigningRequest",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "PaymentCryptographyControlPlane.GetCertificateSigningRequest",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetCertificateSigningRequestInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetCertificateSigningRequestInput,
    output: Schemas_GetCertificateSigningRequestOutput,
    errors: [
      paymentCryptographyErrorValidationException,
      paymentCryptographyErrorAccessDeniedException,
      paymentCryptographyErrorResourceNotFoundException,
      paymentCryptographyErrorThrottlingException,
      paymentCryptographyErrorInternalServerException,
      paymentCryptographyErrorServiceUnavailableException,
    ],
  }) as const;

const getDefaultKeyReplicationRegionsOperation = () =>
  ({
    name: "GetDefaultKeyReplicationRegions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "PaymentCryptographyControlPlane.GetDefaultKeyReplicationRegions",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetDefaultKeyReplicationRegionsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetDefaultKeyReplicationRegionsInput,
    output: Schemas_GetDefaultKeyReplicationRegionsOutput,
    errors: [
      paymentCryptographyErrorValidationException,
      paymentCryptographyErrorServiceQuotaExceededException,
      paymentCryptographyErrorAccessDeniedException,
      paymentCryptographyErrorResourceNotFoundException,
      paymentCryptographyErrorConflictException,
      paymentCryptographyErrorThrottlingException,
      paymentCryptographyErrorInternalServerException,
    ],
  }) as const;

const getKeyOperation = () =>
  ({
    name: "GetKey",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PaymentCryptographyControlPlane.GetKey",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetKeyInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetKeyInput,
    output: Schemas_GetKeyOutput,
    errors: [
      paymentCryptographyErrorValidationException,
      paymentCryptographyErrorAccessDeniedException,
      paymentCryptographyErrorResourceNotFoundException,
      paymentCryptographyErrorThrottlingException,
      paymentCryptographyErrorInternalServerException,
      paymentCryptographyErrorServiceUnavailableException,
    ],
  }) as const;

const getMpaTeamAssociationOperation = () =>
  ({
    name: "GetMpaTeamAssociation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PaymentCryptographyControlPlane.GetMpaTeamAssociation",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetMpaTeamAssociationInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetMpaTeamAssociationInput,
    output: Schemas_GetMpaTeamAssociationOutput,
    errors: [
      paymentCryptographyErrorValidationException,
      paymentCryptographyErrorServiceQuotaExceededException,
      paymentCryptographyErrorAccessDeniedException,
      paymentCryptographyErrorResourceNotFoundException,
      paymentCryptographyErrorConflictException,
      paymentCryptographyErrorThrottlingException,
      paymentCryptographyErrorInternalServerException,
      paymentCryptographyErrorServiceUnavailableException,
    ],
  }) as const;

const getParametersForExportOperation = () =>
  ({
    name: "GetParametersForExport",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PaymentCryptographyControlPlane.GetParametersForExport",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetParametersForExportInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetParametersForExportInput,
    output: Schemas_GetParametersForExportOutput,
    errors: [
      paymentCryptographyErrorValidationException,
      paymentCryptographyErrorServiceQuotaExceededException,
      paymentCryptographyErrorAccessDeniedException,
      paymentCryptographyErrorResourceNotFoundException,
      paymentCryptographyErrorConflictException,
      paymentCryptographyErrorThrottlingException,
      paymentCryptographyErrorInternalServerException,
      paymentCryptographyErrorServiceUnavailableException,
    ],
  }) as const;

const getParametersForImportOperation = () =>
  ({
    name: "GetParametersForImport",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PaymentCryptographyControlPlane.GetParametersForImport",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetParametersForImportInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetParametersForImportInput,
    output: Schemas_GetParametersForImportOutput,
    errors: [
      paymentCryptographyErrorValidationException,
      paymentCryptographyErrorServiceQuotaExceededException,
      paymentCryptographyErrorAccessDeniedException,
      paymentCryptographyErrorResourceNotFoundException,
      paymentCryptographyErrorConflictException,
      paymentCryptographyErrorThrottlingException,
      paymentCryptographyErrorInternalServerException,
      paymentCryptographyErrorServiceUnavailableException,
    ],
  }) as const;

const getPublicKeyCertificateOperation = () =>
  ({
    name: "GetPublicKeyCertificate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PaymentCryptographyControlPlane.GetPublicKeyCertificate",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetPublicKeyCertificateInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetPublicKeyCertificateInput,
    output: Schemas_GetPublicKeyCertificateOutput,
    errors: [
      paymentCryptographyErrorValidationException,
      paymentCryptographyErrorAccessDeniedException,
      paymentCryptographyErrorResourceNotFoundException,
      paymentCryptographyErrorThrottlingException,
      paymentCryptographyErrorInternalServerException,
      paymentCryptographyErrorServiceUnavailableException,
    ],
  }) as const;

const getResourcePolicyOperation = () =>
  ({
    name: "GetResourcePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PaymentCryptographyControlPlane.GetResourcePolicy",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetResourcePolicyInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetResourcePolicyInput,
    output: Schemas_GetResourcePolicyOutput,
    errors: [
      paymentCryptographyErrorValidationException,
      paymentCryptographyErrorAccessDeniedException,
      paymentCryptographyErrorResourceNotFoundException,
      paymentCryptographyErrorThrottlingException,
      paymentCryptographyErrorInternalServerException,
      paymentCryptographyErrorServiceUnavailableException,
    ],
  }) as const;

const importKeyOperation = () =>
  ({
    name: "ImportKey",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PaymentCryptographyControlPlane.ImportKey",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_ImportKeyInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ImportKeyInput,
    output: Schemas_ImportKeyOutput,
    errors: [
      paymentCryptographyErrorValidationException,
      paymentCryptographyErrorServiceQuotaExceededException,
      paymentCryptographyErrorAccessDeniedException,
      paymentCryptographyErrorResourceNotFoundException,
      paymentCryptographyErrorConflictException,
      paymentCryptographyErrorThrottlingException,
      paymentCryptographyErrorInternalServerException,
      paymentCryptographyErrorServiceUnavailableException,
    ],
  }) as const;

const listAliasesOperation = () =>
  ({
    name: "ListAliases",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PaymentCryptographyControlPlane.ListAliases",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListAliasesInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListAliasesInput,
    output: Schemas_ListAliasesOutput,
    errors: [
      paymentCryptographyErrorValidationException,
      paymentCryptographyErrorAccessDeniedException,
      paymentCryptographyErrorResourceNotFoundException,
      paymentCryptographyErrorThrottlingException,
      paymentCryptographyErrorInternalServerException,
      paymentCryptographyErrorServiceUnavailableException,
    ],
  }) as const;

const listKeysOperation = () =>
  ({
    name: "ListKeys",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PaymentCryptographyControlPlane.ListKeys",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListKeysInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListKeysInput,
    output: Schemas_ListKeysOutput,
    errors: [
      paymentCryptographyErrorValidationException,
      paymentCryptographyErrorAccessDeniedException,
      paymentCryptographyErrorResourceNotFoundException,
      paymentCryptographyErrorThrottlingException,
      paymentCryptographyErrorInternalServerException,
      paymentCryptographyErrorServiceUnavailableException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PaymentCryptographyControlPlane.ListTagsForResource",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListTagsForResourceInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListTagsForResourceInput,
    output: Schemas_ListTagsForResourceOutput,
    errors: [
      paymentCryptographyErrorValidationException,
      paymentCryptographyErrorAccessDeniedException,
      paymentCryptographyErrorResourceNotFoundException,
      paymentCryptographyErrorThrottlingException,
      paymentCryptographyErrorInternalServerException,
      paymentCryptographyErrorServiceUnavailableException,
    ],
  }) as const;

const putResourcePolicyOperation = () =>
  ({
    name: "PutResourcePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PaymentCryptographyControlPlane.PutResourcePolicy",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_PutResourcePolicyInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_PutResourcePolicyInput,
    output: Schemas_PutResourcePolicyOutput,
    errors: [
      paymentCryptographyErrorPublicPolicyException,
      paymentCryptographyErrorValidationException,
      paymentCryptographyErrorServiceQuotaExceededException,
      paymentCryptographyErrorAccessDeniedException,
      paymentCryptographyErrorResourceNotFoundException,
      paymentCryptographyErrorConflictException,
      paymentCryptographyErrorThrottlingException,
      paymentCryptographyErrorInternalServerException,
      paymentCryptographyErrorServiceUnavailableException,
    ],
  }) as const;

const removeKeyReplicationRegionsOperation = () =>
  ({
    name: "RemoveKeyReplicationRegions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "PaymentCryptographyControlPlane.RemoveKeyReplicationRegions",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_RemoveKeyReplicationRegionsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_RemoveKeyReplicationRegionsInput,
    output: Schemas_RemoveKeyReplicationRegionsOutput,
    errors: [
      paymentCryptographyErrorValidationException,
      paymentCryptographyErrorServiceQuotaExceededException,
      paymentCryptographyErrorAccessDeniedException,
      paymentCryptographyErrorResourceNotFoundException,
      paymentCryptographyErrorConflictException,
      paymentCryptographyErrorThrottlingException,
      paymentCryptographyErrorInternalServerException,
    ],
  }) as const;

const restoreKeyOperation = () =>
  ({
    name: "RestoreKey",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PaymentCryptographyControlPlane.RestoreKey",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_RestoreKeyInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_RestoreKeyInput,
    output: Schemas_RestoreKeyOutput,
    errors: [
      paymentCryptographyErrorValidationException,
      paymentCryptographyErrorServiceQuotaExceededException,
      paymentCryptographyErrorAccessDeniedException,
      paymentCryptographyErrorResourceNotFoundException,
      paymentCryptographyErrorConflictException,
      paymentCryptographyErrorThrottlingException,
      paymentCryptographyErrorInternalServerException,
      paymentCryptographyErrorServiceUnavailableException,
    ],
  }) as const;

const startKeyUsageOperation = () =>
  ({
    name: "StartKeyUsage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PaymentCryptographyControlPlane.StartKeyUsage",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_StartKeyUsageInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_StartKeyUsageInput,
    output: Schemas_StartKeyUsageOutput,
    errors: [
      paymentCryptographyErrorValidationException,
      paymentCryptographyErrorServiceQuotaExceededException,
      paymentCryptographyErrorAccessDeniedException,
      paymentCryptographyErrorResourceNotFoundException,
      paymentCryptographyErrorConflictException,
      paymentCryptographyErrorThrottlingException,
      paymentCryptographyErrorInternalServerException,
      paymentCryptographyErrorServiceUnavailableException,
    ],
  }) as const;

const stopKeyUsageOperation = () =>
  ({
    name: "StopKeyUsage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PaymentCryptographyControlPlane.StopKeyUsage",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_StopKeyUsageInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_StopKeyUsageInput,
    output: Schemas_StopKeyUsageOutput,
    errors: [
      paymentCryptographyErrorValidationException,
      paymentCryptographyErrorServiceQuotaExceededException,
      paymentCryptographyErrorAccessDeniedException,
      paymentCryptographyErrorResourceNotFoundException,
      paymentCryptographyErrorConflictException,
      paymentCryptographyErrorThrottlingException,
      paymentCryptographyErrorInternalServerException,
      paymentCryptographyErrorServiceUnavailableException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PaymentCryptographyControlPlane.TagResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_TagResourceInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_TagResourceInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      paymentCryptographyErrorValidationException,
      paymentCryptographyErrorServiceQuotaExceededException,
      paymentCryptographyErrorAccessDeniedException,
      paymentCryptographyErrorResourceNotFoundException,
      paymentCryptographyErrorConflictException,
      paymentCryptographyErrorThrottlingException,
      paymentCryptographyErrorInternalServerException,
      paymentCryptographyErrorServiceUnavailableException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PaymentCryptographyControlPlane.UntagResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UntagResourceInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UntagResourceInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      paymentCryptographyErrorValidationException,
      paymentCryptographyErrorAccessDeniedException,
      paymentCryptographyErrorResourceNotFoundException,
      paymentCryptographyErrorConflictException,
      paymentCryptographyErrorThrottlingException,
      paymentCryptographyErrorInternalServerException,
      paymentCryptographyErrorServiceUnavailableException,
    ],
  }) as const;

const updateAliasOperation = () =>
  ({
    name: "UpdateAlias",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PaymentCryptographyControlPlane.UpdateAlias",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateAliasInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateAliasInput,
    output: Schemas_UpdateAliasOutput,
    errors: [
      paymentCryptographyErrorValidationException,
      paymentCryptographyErrorAccessDeniedException,
      paymentCryptographyErrorResourceNotFoundException,
      paymentCryptographyErrorConflictException,
      paymentCryptographyErrorThrottlingException,
      paymentCryptographyErrorInternalServerException,
      paymentCryptographyErrorServiceUnavailableException,
    ],
  }) as const;

/** Adds replication Amazon Web Services Regions to an existing Amazon Web Services Payment Cryptography key, enabling the key to be used for cryptographic operations in additional Amazon Web Services Regions. */
export const makeAddKeyReplicationRegions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(
      addKeyReplicationRegionsOperation(),
    ),
  );

/** Associates a Multi-Party Approval (MPA) team with a protected operation. For more information, see Multi-Party Approval in the Amazon Web Services Payment Cryptography User Guide. */
export const makeAssociateMpaTeam = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(associateMpaTeamOperation()),
  );

/** Creates an alias, or a friendly name, for an Amazon Web Services Payment Cryptography key. You can use an alias to identify a key in the console and when you call cryptographic operations such as EncryptData or DecryptData. */
export const makeCreateAlias = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(createAliasOperation()),
  );

/** Creates an Amazon Web Services Payment Cryptography key, a logical representation of a cryptographic key, that is unique in your account and Amazon Web Services Region. You use keys for cryptographic functions such as encryption and decryption. */
export const makeCreateKey = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(createKeyOperation()),
  );

/** Deletes the alias, but doesn't affect the underlying key. Success means AWS accepted the request. */
export const makeDeleteAlias = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(deleteAliasOperation()),
  );

/** Deletes the key material and metadata associated with Amazon Web Services Payment Cryptography key. */
export const makeDeleteKey = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(deleteKeyOperation()),
  );

/** Removes the resource-based policy attached to an Amazon Web Services Payment Cryptography key. Success means AWS accepted the request. */
export const makeDeleteResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(
      deleteResourcePolicyOperation(),
    ),
  );

/** Disables Multi-Region key replication settings for the specified Amazon Web Services Regions in your Amazon Web Services account, preventing new keys from being automatically replicated to those regions. */
export const makeDisableDefaultKeyReplicationRegions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(
      disableDefaultKeyReplicationRegionsOperation(),
    ),
  );

/** Removes the association between a Multi-Party Approval (MPA) team and a protected operation. */
export const makeDisassociateMpaTeam = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(
      disassociateMpaTeamOperation(),
    ),
  );

/** Enables Multi-Region key replication settings for your Amazon Web Services account, causing new keys to be automatically replicated to the specified Amazon Web Services Regions when created. */
export const makeEnableDefaultKeyReplicationRegions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(
      enableDefaultKeyReplicationRegionsOperation(),
    ),
  );

/** Exports a key from Amazon Web Services Payment Cryptography. */
export const makeExportKey = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(exportKeyOperation()),
  );

/** Gets the Amazon Web Services Payment Cryptography key associated with the alias. */
export const makeGetAlias = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(getAliasOperation()),
  );

/** Creates a certificate signing request (CSR) from a key pair. */
export const makeGetCertificateSigningRequest = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(
      getCertificateSigningRequestOperation(),
    ),
  );

/** Retrieves the list of Amazon Web Services Regions where Multi-Region key replication is currently enabled for your Amazon Web Services account. */
export const makeGetDefaultKeyReplicationRegions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(
      getDefaultKeyReplicationRegionsOperation(),
    ),
  );

/** Gets the key metadata for an Amazon Web Services Payment Cryptography key, including the immutable and mutable attributes specified when the key was created. Returns key metadata including attributes, state, and timestamps, but does not return the actual cryptographic key material. */
export const makeGetKey = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(getKeyOperation()),
  );

/** Returns the Multi-Party Approval (MPA) team association for a protected operation. */
export const makeGetMpaTeamAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(
      getMpaTeamAssociationOperation(),
    ),
  );

/** Gets the export token and the signing key certificate to initiate a TR-34 key export from Amazon Web Services Payment Cryptography. */
export const makeGetParametersForExport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(
      getParametersForExportOperation(),
    ),
  );

/** Gets the import token and the wrapping key certificate in PEM format (base64 encoded) to initiate a TR-34 WrappedKeyBlock or a RSA WrappedKeyCryptogram import into Amazon Web Services Payment Cryptography. */
export const makeGetParametersForImport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(
      getParametersForImportOperation(),
    ),
  );

/** Gets the public key certificate of the asymmetric key pair that exists within Amazon Web Services Payment Cryptography. */
export const makeGetPublicKeyCertificate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(
      getPublicKeyCertificateOperation(),
    ),
  );

/** Returns the resource-based policy attached to an Amazon Web Services Payment Cryptography key. */
export const makeGetResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(getResourcePolicyOperation()),
  );

/** Imports symmetric keys and public key certificates in PEM format (base64 encoded) into Amazon Web Services Payment Cryptography. */
export const makeImportKey = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(importKeyOperation()),
  );

/** Lists the aliases for all keys in the caller's Amazon Web Services account and Amazon Web Services Region. You can filter the aliases by keyARN. For more information, see Using aliases in the Amazon Web Services Payment Cryptography User Guide. This call returns one page. Use listAliasesPages to read subsequent pages. */
export const makeListAliases = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(listAliasesOperation()),
  );

/** Lists the keys in the caller's Amazon Web Services account and Amazon Web Services Region. You can filter the list of keys. This call returns one page. Use listKeysPages to read subsequent pages. */
export const makeListKeys = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(listKeysOperation()),
  );

/** Lists the tags for an Amazon Web Services resource. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(
      listTagsForResourceOperation(),
    ),
  );

/** Attaches or replaces a resource-based policy on an Amazon Web Services Payment Cryptography key. A resource-based policy can grant cross-account access to your key. */
export const makePutResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(putResourcePolicyOperation()),
  );

/** Removes Replication Regions from an existing Amazon Web Services Payment Cryptography key, disabling the key's availability for cryptographic operations in the specified Amazon Web Services Regions. */
export const makeRemoveKeyReplicationRegions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(
      removeKeyReplicationRegionsOperation(),
    ),
  );

/** Cancels a scheduled key deletion during the waiting period. Use this operation to restore a Key that is scheduled for deletion. */
export const makeRestoreKey = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(restoreKeyOperation()),
  );

/** Enables an Amazon Web Services Payment Cryptography key, which makes it active for cryptographic operations within Amazon Web Services Payment Cryptography */
export const makeStartKeyUsage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(startKeyUsageOperation()),
  );

/** Disables an Amazon Web Services Payment Cryptography key, which makes it inactive within Amazon Web Services Payment Cryptography. */
export const makeStopKeyUsage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(stopKeyUsageOperation()),
  );

/** Adds or edits tags on an Amazon Web Services Payment Cryptography key. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(tagResourceOperation()),
  );

/** Deletes a tag from an Amazon Web Services Payment Cryptography key. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(untagResourceOperation()),
  );

/** Associates an existing Amazon Web Services Payment Cryptography alias with a different key. Each alias is associated with only one Amazon Web Services Payment Cryptography key at a time, although a key can have multiple aliases. The alias and the Amazon Web Services Payment Cryptography key must be in the same Amazon Web Services account and Amazon Web Services Region */
export const makeUpdateAlias = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(updateAliasOperation()),
  );

/** The makePaymentCryptographyClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makePaymentCryptographyClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(paymentCryptographyService);
    const bindOperationPages = aws.bindOperationPages(
      paymentCryptographyService,
    );
    const listAliasesOperationDefinition = listAliasesOperation();
    const listKeysOperationDefinition = listKeysOperation();
    const listTagsForResourceOperationDefinition =
      listTagsForResourceOperation();
    return {
      /** Adds replication Amazon Web Services Regions to an existing Amazon Web Services Payment Cryptography key, enabling the key to be used for cryptographic operations in additional Amazon Web Services Regions. */
      addKeyReplicationRegions: bindOperation(
        addKeyReplicationRegionsOperation(),
      ),
      /** Associates a Multi-Party Approval (MPA) team with a protected operation. For more information, see Multi-Party Approval in the Amazon Web Services Payment Cryptography User Guide. */
      associateMpaTeam: bindOperation(associateMpaTeamOperation()),
      /** Creates an alias, or a friendly name, for an Amazon Web Services Payment Cryptography key. You can use an alias to identify a key in the console and when you call cryptographic operations such as EncryptData or DecryptData. */
      createAlias: bindOperation(createAliasOperation()),
      /** Creates an Amazon Web Services Payment Cryptography key, a logical representation of a cryptographic key, that is unique in your account and Amazon Web Services Region. You use keys for cryptographic functions such as encryption and decryption. */
      createKey: bindOperation(createKeyOperation()),
      /** Deletes the alias, but doesn't affect the underlying key. Success means AWS accepted the request. */
      deleteAlias: bindOperation(deleteAliasOperation()),
      /** Deletes the key material and metadata associated with Amazon Web Services Payment Cryptography key. */
      deleteKey: bindOperation(deleteKeyOperation()),
      /** Removes the resource-based policy attached to an Amazon Web Services Payment Cryptography key. Success means AWS accepted the request. */
      deleteResourcePolicy: bindOperation(deleteResourcePolicyOperation()),
      /** Disables Multi-Region key replication settings for the specified Amazon Web Services Regions in your Amazon Web Services account, preventing new keys from being automatically replicated to those regions. */
      disableDefaultKeyReplicationRegions: bindOperation(
        disableDefaultKeyReplicationRegionsOperation(),
      ),
      /** Removes the association between a Multi-Party Approval (MPA) team and a protected operation. */
      disassociateMpaTeam: bindOperation(disassociateMpaTeamOperation()),
      /** Enables Multi-Region key replication settings for your Amazon Web Services account, causing new keys to be automatically replicated to the specified Amazon Web Services Regions when created. */
      enableDefaultKeyReplicationRegions: bindOperation(
        enableDefaultKeyReplicationRegionsOperation(),
      ),
      /** Exports a key from Amazon Web Services Payment Cryptography. */
      exportKey: bindOperation(exportKeyOperation()),
      /** Gets the Amazon Web Services Payment Cryptography key associated with the alias. */
      getAlias: bindOperation(getAliasOperation()),
      /** Creates a certificate signing request (CSR) from a key pair. */
      getCertificateSigningRequest: bindOperation(
        getCertificateSigningRequestOperation(),
      ),
      /** Retrieves the list of Amazon Web Services Regions where Multi-Region key replication is currently enabled for your Amazon Web Services account. */
      getDefaultKeyReplicationRegions: bindOperation(
        getDefaultKeyReplicationRegionsOperation(),
      ),
      /** Gets the key metadata for an Amazon Web Services Payment Cryptography key, including the immutable and mutable attributes specified when the key was created. Returns key metadata including attributes, state, and timestamps, but does not return the actual cryptographic key material. */
      getKey: bindOperation(getKeyOperation()),
      /** Returns the Multi-Party Approval (MPA) team association for a protected operation. */
      getMpaTeamAssociation: bindOperation(getMpaTeamAssociationOperation()),
      /** Gets the export token and the signing key certificate to initiate a TR-34 key export from Amazon Web Services Payment Cryptography. */
      getParametersForExport: bindOperation(getParametersForExportOperation()),
      /** Gets the import token and the wrapping key certificate in PEM format (base64 encoded) to initiate a TR-34 WrappedKeyBlock or a RSA WrappedKeyCryptogram import into Amazon Web Services Payment Cryptography. */
      getParametersForImport: bindOperation(getParametersForImportOperation()),
      /** Gets the public key certificate of the asymmetric key pair that exists within Amazon Web Services Payment Cryptography. */
      getPublicKeyCertificate: bindOperation(
        getPublicKeyCertificateOperation(),
      ),
      /** Returns the resource-based policy attached to an Amazon Web Services Payment Cryptography key. */
      getResourcePolicy: bindOperation(getResourcePolicyOperation()),
      /** Imports symmetric keys and public key certificates in PEM format (base64 encoded) into Amazon Web Services Payment Cryptography. */
      importKey: bindOperation(importKeyOperation()),
      /** Lists the aliases for all keys in the caller's Amazon Web Services account and Amazon Web Services Region. You can filter the aliases by keyARN. For more information, see Using aliases in the Amazon Web Services Payment Cryptography User Guide. This call returns one page. Use listAliasesPages to read subsequent pages. */
      listAliases: bindOperation(listAliasesOperationDefinition),
      /** Lists the keys in the caller's Amazon Web Services account and Amazon Web Services Region. You can filter the list of keys. This call returns one page. Use listKeysPages to read subsequent pages. */
      listKeys: bindOperation(listKeysOperationDefinition),
      /** Lists the tags for an Amazon Web Services resource. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
      listTagsForResource: bindOperation(
        listTagsForResourceOperationDefinition,
      ),
      /** Attaches or replaces a resource-based policy on an Amazon Web Services Payment Cryptography key. A resource-based policy can grant cross-account access to your key. */
      putResourcePolicy: bindOperation(putResourcePolicyOperation()),
      /** Removes Replication Regions from an existing Amazon Web Services Payment Cryptography key, disabling the key's availability for cryptographic operations in the specified Amazon Web Services Regions. */
      removeKeyReplicationRegions: bindOperation(
        removeKeyReplicationRegionsOperation(),
      ),
      /** Cancels a scheduled key deletion during the waiting period. Use this operation to restore a Key that is scheduled for deletion. */
      restoreKey: bindOperation(restoreKeyOperation()),
      /** Enables an Amazon Web Services Payment Cryptography key, which makes it active for cryptographic operations within Amazon Web Services Payment Cryptography */
      startKeyUsage: bindOperation(startKeyUsageOperation()),
      /** Disables an Amazon Web Services Payment Cryptography key, which makes it inactive within Amazon Web Services Payment Cryptography. */
      stopKeyUsage: bindOperation(stopKeyUsageOperation()),
      /** Adds or edits tags on an Amazon Web Services Payment Cryptography key. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Deletes a tag from an Amazon Web Services Payment Cryptography key. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Associates an existing Amazon Web Services Payment Cryptography alias with a different key. Each alias is associated with only one Amazon Web Services Payment Cryptography key at a time, although a key can have multiple aliases. The alias and the Amazon Web Services Payment Cryptography key must be in the same Amazon Web Services account and Amazon Web Services Region */
      updateAlias: bindOperation(updateAliasOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAliasesPages: bindOperationPages(listAliasesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listKeysPages: bindOperationPages(listKeysOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTagsForResourcePages: bindOperationPages(
        listTagsForResourceOperationDefinition,
      ),
    };
  },
);
