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
  AddKeyReplicationRegionsInput,
  AddKeyReplicationRegionsOutput,
  AssociateMpaTeamInput,
  AssociateMpaTeamOutput,
  ConflictException,
  CreateAliasInput,
  CreateAliasOutput,
  CreateKeyInput,
  CreateKeyOutput,
  DeleteAliasInput,
  DeleteKeyInput,
  DeleteKeyOutput,
  DeleteResourcePolicyInput,
  DisableDefaultKeyReplicationRegionsInput,
  DisableDefaultKeyReplicationRegionsOutput,
  DisassociateMpaTeamInput,
  DisassociateMpaTeamOutput,
  EnableDefaultKeyReplicationRegionsInput,
  EnableDefaultKeyReplicationRegionsOutput,
  ExportKeyInput,
  ExportKeyOutput,
  GetAliasInput,
  GetAliasOutput,
  GetCertificateSigningRequestInput,
  GetCertificateSigningRequestOutput,
  GetDefaultKeyReplicationRegionsInput,
  GetDefaultKeyReplicationRegionsOutput,
  GetKeyInput,
  GetKeyOutput,
  GetMpaTeamAssociationInput,
  GetMpaTeamAssociationOutput,
  GetParametersForExportInput,
  GetParametersForExportOutput,
  GetParametersForImportInput,
  GetParametersForImportOutput,
  GetPublicKeyCertificateInput,
  GetPublicKeyCertificateOutput,
  GetResourcePolicyInput,
  GetResourcePolicyOutput,
  ImportKeyInput,
  ImportKeyOutput,
  InternalServerException,
  ListAliasesInput,
  ListAliasesOutput,
  ListKeysInput,
  ListKeysOutput,
  ListTagsForResourceInput,
  ListTagsForResourceOutput,
  PublicPolicyException,
  PutResourcePolicyInput,
  PutResourcePolicyOutput,
  RemoveKeyReplicationRegionsInput,
  RemoveKeyReplicationRegionsOutput,
  ResourceNotFoundException,
  RestoreKeyInput,
  RestoreKeyOutput,
  ServiceQuotaExceededException,
  ServiceUnavailableException,
  StartKeyUsageInput,
  StartKeyUsageOutput,
  StopKeyUsageInput,
  StopKeyUsageOutput,
  TagResourceInput,
  ThrottlingException,
  UntagResourceInput,
  UpdateAliasInput,
  UpdateAliasOutput,
  ValidationException,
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
  schema: ValidationException,
};

const paymentCryptographyErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const paymentCryptographyErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const paymentCryptographyErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const paymentCryptographyErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const paymentCryptographyErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const paymentCryptographyErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: InternalServerException,
};

const paymentCryptographyErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: null,
  schema: ServiceUnavailableException,
};

const paymentCryptographyErrorPublicPolicyException = {
  name: "PublicPolicyException",
  retryable: null,
  schema: PublicPolicyException,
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
      payload: AddKeyReplicationRegionsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: AddKeyReplicationRegionsInput,
    output: AddKeyReplicationRegionsOutput,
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
      payload: AssociateMpaTeamInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: AssociateMpaTeamInput,
    output: AssociateMpaTeamOutput,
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
      payload: CreateAliasInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateAliasInput,
    output: CreateAliasOutput,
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
      payload: CreateKeyInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateKeyInput,
    output: CreateKeyOutput,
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
      payload: DeleteAliasInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteAliasInput,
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
      payload: DeleteKeyInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteKeyInput,
    output: DeleteKeyOutput,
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
      payload: DeleteResourcePolicyInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteResourcePolicyInput,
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
      payload: DisableDefaultKeyReplicationRegionsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DisableDefaultKeyReplicationRegionsInput,
    output: DisableDefaultKeyReplicationRegionsOutput,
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
      payload: DisassociateMpaTeamInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DisassociateMpaTeamInput,
    output: DisassociateMpaTeamOutput,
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
      payload: EnableDefaultKeyReplicationRegionsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: EnableDefaultKeyReplicationRegionsInput,
    output: EnableDefaultKeyReplicationRegionsOutput,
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
      payload: ExportKeyInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ExportKeyInput,
    output: ExportKeyOutput,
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
      payload: GetAliasInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetAliasInput,
    output: GetAliasOutput,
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
      payload: GetCertificateSigningRequestInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetCertificateSigningRequestInput,
    output: GetCertificateSigningRequestOutput,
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
      payload: GetDefaultKeyReplicationRegionsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetDefaultKeyReplicationRegionsInput,
    output: GetDefaultKeyReplicationRegionsOutput,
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
      payload: GetKeyInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetKeyInput,
    output: GetKeyOutput,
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
      payload: GetMpaTeamAssociationInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetMpaTeamAssociationInput,
    output: GetMpaTeamAssociationOutput,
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
      payload: GetParametersForExportInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetParametersForExportInput,
    output: GetParametersForExportOutput,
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
      payload: GetParametersForImportInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetParametersForImportInput,
    output: GetParametersForImportOutput,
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
      payload: GetPublicKeyCertificateInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetPublicKeyCertificateInput,
    output: GetPublicKeyCertificateOutput,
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
      payload: GetResourcePolicyInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetResourcePolicyInput,
    output: GetResourcePolicyOutput,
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
      payload: ImportKeyInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ImportKeyInput,
    output: ImportKeyOutput,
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
      payload: ListAliasesInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListAliasesInput,
    output: ListAliasesOutput,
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
      payload: ListKeysInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListKeysInput,
    output: ListKeysOutput,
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
      payload: ListTagsForResourceInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListTagsForResourceInput,
    output: ListTagsForResourceOutput,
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
      payload: PutResourcePolicyInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: PutResourcePolicyInput,
    output: PutResourcePolicyOutput,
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
      payload: RemoveKeyReplicationRegionsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: RemoveKeyReplicationRegionsInput,
    output: RemoveKeyReplicationRegionsOutput,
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
      payload: RestoreKeyInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: RestoreKeyInput,
    output: RestoreKeyOutput,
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
      payload: StartKeyUsageInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: StartKeyUsageInput,
    output: StartKeyUsageOutput,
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
      payload: StopKeyUsageInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: StopKeyUsageInput,
    output: StopKeyUsageOutput,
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
      payload: TagResourceInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: TagResourceInput,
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
      payload: UntagResourceInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UntagResourceInput,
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
      payload: UpdateAliasInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateAliasInput,
    output: UpdateAliasOutput,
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
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(
      addKeyReplicationRegionsOperation(),
    ),
  );

/** Associates a Multi-Party Approval (MPA) team with a protected operation. For more information, see Multi-Party Approval in the Amazon Web Services Payment Cryptography User Guide. */
export const makeAssociateMpaTeam = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(associateMpaTeamOperation()),
  );

/** Creates an alias, or a friendly name, for an Amazon Web Services Payment Cryptography key. You can use an alias to identify a key in the console and when you call cryptographic operations such as EncryptData or DecryptData. */
export const makeCreateAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(createAliasOperation()),
  );

/** Creates an Amazon Web Services Payment Cryptography key, a logical representation of a cryptographic key, that is unique in your account and Amazon Web Services Region. You use keys for cryptographic functions such as encryption and decryption. */
export const makeCreateKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(createKeyOperation()),
  );

/** Deletes the alias, but doesn't affect the underlying key. Success means AWS accepted the request. */
export const makeDeleteAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(deleteAliasOperation()),
  );

/** Deletes the key material and metadata associated with Amazon Web Services Payment Cryptography key. */
export const makeDeleteKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(deleteKeyOperation()),
  );

/** Removes the resource-based policy attached to an Amazon Web Services Payment Cryptography key. Success means AWS accepted the request. */
export const makeDeleteResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(
      deleteResourcePolicyOperation(),
    ),
  );

/** Disables Multi-Region key replication settings for the specified Amazon Web Services Regions in your Amazon Web Services account, preventing new keys from being automatically replicated to those regions. */
export const makeDisableDefaultKeyReplicationRegions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(
      disableDefaultKeyReplicationRegionsOperation(),
    ),
  );

/** Removes the association between a Multi-Party Approval (MPA) team and a protected operation. */
export const makeDisassociateMpaTeam = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(
      disassociateMpaTeamOperation(),
    ),
  );

/** Enables Multi-Region key replication settings for your Amazon Web Services account, causing new keys to be automatically replicated to the specified Amazon Web Services Regions when created. */
export const makeEnableDefaultKeyReplicationRegions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(
      enableDefaultKeyReplicationRegionsOperation(),
    ),
  );

/** Exports a key from Amazon Web Services Payment Cryptography. */
export const makeExportKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(exportKeyOperation()),
  );

/** Gets the Amazon Web Services Payment Cryptography key associated with the alias. */
export const makeGetAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(getAliasOperation()),
  );

/** Creates a certificate signing request (CSR) from a key pair. */
export const makeGetCertificateSigningRequest = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(
      getCertificateSigningRequestOperation(),
    ),
  );

/** Retrieves the list of Amazon Web Services Regions where Multi-Region key replication is currently enabled for your Amazon Web Services account. */
export const makeGetDefaultKeyReplicationRegions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(
      getDefaultKeyReplicationRegionsOperation(),
    ),
  );

/** Gets the key metadata for an Amazon Web Services Payment Cryptography key, including the immutable and mutable attributes specified when the key was created. Returns key metadata including attributes, state, and timestamps, but does not return the actual cryptographic key material. */
export const makeGetKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(getKeyOperation()),
  );

/** Returns the Multi-Party Approval (MPA) team association for a protected operation. */
export const makeGetMpaTeamAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(
      getMpaTeamAssociationOperation(),
    ),
  );

/** Gets the export token and the signing key certificate to initiate a TR-34 key export from Amazon Web Services Payment Cryptography. */
export const makeGetParametersForExport = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(
      getParametersForExportOperation(),
    ),
  );

/** Gets the import token and the wrapping key certificate in PEM format (base64 encoded) to initiate a TR-34 WrappedKeyBlock or a RSA WrappedKeyCryptogram import into Amazon Web Services Payment Cryptography. */
export const makeGetParametersForImport = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(
      getParametersForImportOperation(),
    ),
  );

/** Gets the public key certificate of the asymmetric key pair that exists within Amazon Web Services Payment Cryptography. */
export const makeGetPublicKeyCertificate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(
      getPublicKeyCertificateOperation(),
    ),
  );

/** Returns the resource-based policy attached to an Amazon Web Services Payment Cryptography key. */
export const makeGetResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(getResourcePolicyOperation()),
  );

/** Imports symmetric keys and public key certificates in PEM format (base64 encoded) into Amazon Web Services Payment Cryptography. */
export const makeImportKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(importKeyOperation()),
  );

/** Lists the aliases for all keys in the caller's Amazon Web Services account and Amazon Web Services Region. You can filter the aliases by keyARN. For more information, see Using aliases in the Amazon Web Services Payment Cryptography User Guide. This call returns one page. Use listAliasesPages to read subsequent pages. */
export const makeListAliases = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(listAliasesOperation()),
  );

/** Lists the keys in the caller's Amazon Web Services account and Amazon Web Services Region. You can filter the list of keys. This call returns one page. Use listKeysPages to read subsequent pages. */
export const makeListKeys = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(listKeysOperation()),
  );

/** Lists the tags for an Amazon Web Services resource. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(
      listTagsForResourceOperation(),
    ),
  );

/** Attaches or replaces a resource-based policy on an Amazon Web Services Payment Cryptography key. A resource-based policy can grant cross-account access to your key. */
export const makePutResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(putResourcePolicyOperation()),
  );

/** Removes Replication Regions from an existing Amazon Web Services Payment Cryptography key, disabling the key's availability for cryptographic operations in the specified Amazon Web Services Regions. */
export const makeRemoveKeyReplicationRegions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(
      removeKeyReplicationRegionsOperation(),
    ),
  );

/** Cancels a scheduled key deletion during the waiting period. Use this operation to restore a Key that is scheduled for deletion. */
export const makeRestoreKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(restoreKeyOperation()),
  );

/** Enables an Amazon Web Services Payment Cryptography key, which makes it active for cryptographic operations within Amazon Web Services Payment Cryptography */
export const makeStartKeyUsage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(startKeyUsageOperation()),
  );

/** Disables an Amazon Web Services Payment Cryptography key, which makes it inactive within Amazon Web Services Payment Cryptography. */
export const makeStopKeyUsage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(stopKeyUsageOperation()),
  );

/** Adds or edits tags on an Amazon Web Services Payment Cryptography key. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(tagResourceOperation()),
  );

/** Deletes a tag from an Amazon Web Services Payment Cryptography key. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(untagResourceOperation()),
  );

/** Associates an existing Amazon Web Services Payment Cryptography alias with a different key. Each alias is associated with only one Amazon Web Services Payment Cryptography key at a time, although a key can have multiple aliases. The alias and the Amazon Web Services Payment Cryptography key must be in the same Amazon Web Services account and Amazon Web Services Region */
export const makeUpdateAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentCryptographyService)(updateAliasOperation()),
  );

/** The makePaymentCryptographyClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makePaymentCryptographyClient = /* @__PURE__ */ map(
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
